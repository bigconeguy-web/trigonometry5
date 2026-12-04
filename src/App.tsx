import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  FileText,
  ImagePlus,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  RotateCcw,
  SendHorizontal,
  Square,
  Trash2,
  X,
} from 'lucide-react';
import { ConversationSidebar } from './components/ConversationSidebar';
import { ContextDrawer } from './components/ContextDrawer';
import { MarkdownMessage } from './components/MarkdownMessage';
import {
  type AiImageAttachment,
  type AiStyle,
  type ConversationMessage,
  type ConversationThread,
  deriveConversationTitle,
  parseSseLines,
} from './utils/aiChat';

const THREADS_STORAGE_KEY = 'vux_ai_threads_v1';
const ACTIVE_THREAD_STORAGE_KEY = 'vux_ai_active_thread_v1';
const MAX_STORED_THREADS = 40;
const MAX_UPLOAD_BYTES = 4 * 1024 * 1024;

const STARTER_PROMPTS = [
  {
    title: 'Debug or explain code',
    prompt: 'Explain how async/await error handling works in TypeScript with a clean try/catch pattern and common pitfalls.',
  },
  {
    title: 'Break down a complex topic',
    prompt: 'Give me an intuitive breakdown of how transformer attention layers process context step by step.',
  },
  {
    title: 'Draft clear documentation',
    prompt: 'Write a concise README template for a full-stack TypeScript web service with setup and API usage sections.',
  },
  {
    title: 'Compare architectural options',
    prompt: 'Compare Server-Sent Events vs WebSockets for streaming AI responses and when to choose each.',
  },
] as const;

const STYLE_OPTIONS: ReadonlyArray<{ id: AiStyle; label: string }> = [
  { id: 'concise', label: 'Concise' },
  { id: 'balanced', label: 'Balanced' },
  { id: 'detailed', label: 'Detailed' },
];

function createEmptyThread(): ConversationThread {
  return {
    id: `chat_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    title: 'New Conversation',
    style: 'balanced',
    contextTitle: '',
    contextBody: '',
    messages: [],
    updatedAt: Date.now(),
  };
}

function loadStoredThreads(): ConversationThread[] {
  try {
    const raw = localStorage.getItem(THREADS_STORAGE_KEY);
    if (!raw) return [createEmptyThread()];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) return [createEmptyThread()];
    const valid = parsed.filter(
      (item): item is ConversationThread =>
        Boolean(item && typeof item === 'object' && typeof item.id === 'string' && Array.isArray(item.messages))
    );
    return valid.length > 0 ? valid.slice(0, MAX_STORED_THREADS) : [createEmptyThread()];
  } catch {
    return [createEmptyThread()];
  }
}

export default function App() {
  const [threads, setThreads] = useState<ConversationThread[]>(() => loadStoredThreads());
  const [activeThreadId, setActiveThreadId] = useState<string>(() => {
    try {
      const saved = localStorage.getItem(ACTIVE_THREAD_STORAGE_KEY);
      const initial = loadStoredThreads();
      if (saved && initial.some((t) => t.id === saved)) return saved;
      return initial[0].id;
    } catch {
      return loadStoredThreads()[0].id;
    }
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [sidebarOpenMobile, setSidebarOpenMobile] = useState(false);
  const [sidebarCollapsedDesktop, setSidebarCollapsedDesktop] = useState(false);
  const [contextOpen, setContextOpen] = useState(false);

  const [draft, setDraft] = useState('');
  const [pendingImage, setPendingImage] = useState<AiImageAttachment | null>(null);
  const [imageError, setImageError] = useState<string | null>(null);
  const [isStreaming, setIsStreaming] = useState(false);
  const [requestError, setRequestError] = useState<string | null>(null);
  const [copiedMessageId, setCopiedMessageId] = useState<string | null>(null);

  const abortControllerRef = useRef<AbortController | null>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const activeThread = useMemo(
    () => threads.find((t) => t.id === activeThreadId) || threads[0],
    [threads, activeThreadId]
  );

  useEffect(() => {
    try {
      const compact = threads.slice(0, MAX_STORED_THREADS).map((t) => ({
        ...t,
        messages: t.messages.map((m) => ({
          ...m,
          // Keep metadata & text in storage; avoid bloating localStorage with multi-MB images
          image: m.image && m.image.data.length < 250_000 ? m.image : undefined,
        })),
      }));
      localStorage.setItem(THREADS_STORAGE_KEY, JSON.stringify(compact));
    } catch {
      // Ignore storage quota errors
    }
  }, [threads]);

  useEffect(() => {
    if (!activeThread) return;
    try {
      localStorage.setItem(ACTIVE_THREAD_STORAGE_KEY, activeThread.id);
    } catch {
      // Ignore
    }
  }, [activeThread]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: isStreaming ? 'auto' : 'smooth' });
  }, [activeThread?.messages.length, isStreaming]);

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 180)}px`;
  }, [draft]);

  const updateThread = useCallback(
    (threadId: string, updater: (prev: ConversationThread) => ConversationThread) => {
      setThreads((prev) =>
        prev.map((thread) => (thread.id === threadId ? updater(thread) : thread))
      );
    },
    []
  );

  const handleNewChat = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
      setIsStreaming(false);
    }
    setRequestError(null);
    setImageError(null);
    setContextOpen(false);
    // Reuse existing empty thread if already on one
    if (activeThread && activeThread.messages.length === 0 && !activeThread.contextBody.trim()) {
      textareaRef.current?.focus();
      return;
    }
    const fresh = createEmptyThread();
    setThreads((prev) => [fresh, ...prev].slice(0, MAX_STORED_THREADS));
    setActiveThreadId(fresh.id);
    setDraft('');
    setPendingImage(null);
    textareaRef.current?.focus();
  }, [activeThread]);

  const handleSelectThread = useCallback((id: string) => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
      setIsStreaming(false);
    }
    setRequestError(null);
    setActiveThreadId(id);
  }, []);

  const handleDeleteThread = useCallback(
    (id: string) => {
      if (id === activeThreadId && abortControllerRef.current) {
        abortControllerRef.current.abort();
        abortControllerRef.current = null;
        setIsStreaming(false);
      }
      setThreads((prev) => {
        const remaining = prev.filter((t) => t.id !== id);
        if (remaining.length === 0) {
          const fresh = createEmptyThread();
          setActiveThreadId(fresh.id);
          return [fresh];
        }
        if (id === activeThreadId) {
          setActiveThreadId(remaining[0].id);
        }
        return remaining;
      });
    },
    [activeThreadId]
  );

  const handleClearCurrentChat = useCallback(() => {
    if (!activeThread) return;
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
      setIsStreaming(false);
    }
    setRequestError(null);
    updateThread(activeThread.id, (prev) => ({
      ...prev,
      title: 'New Conversation',
      messages: [],
      updatedAt: Date.now(),
    }));
    textareaRef.current?.focus();
  }, [activeThread, updateThread]);

  const streamResponse = useCallback(
    async (threadSnapshot: ConversationThread, messagesToSend: ConversationMessage[]) => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
      const controller = new AbortController();
      abortControllerRef.current = controller;

      const assistantMsgId = `msg_${Date.now()}_model`;
      const placeholderAssistant: ConversationMessage = {
        id: assistantMsgId,
        role: 'model',
        text: '',
        createdAt: Date.now(),
      };

      setRequestError(null);
      setIsStreaming(true);

      updateThread(threadSnapshot.id, (prev) => ({
        ...prev,
        messages: [...messagesToSend, placeholderAssistant],
        updatedAt: Date.now(),
      }));

      try {
        const response = await fetch('/api/ai/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal: controller.signal,
          body: JSON.stringify({
            style: threadSnapshot.style,
            noteContext:
              threadSnapshot.contextTitle.trim() || threadSnapshot.contextBody.trim()
                ? {
                    title: threadSnapshot.contextTitle,
                    body: threadSnapshot.contextBody,
                  }
                : null,
            messages: messagesToSend.map((m) => ({
              role: m.role,
              text: m.text,
              image: m.image,
            })),
          }),
        });

        if (!response.ok) {
          let errMsg = `Request failed (${response.status})`;
          try {
            const errJson = (await response.json()) as { error?: string };
            if (errJson && typeof errJson.error === 'string' && errJson.error.trim()) {
              errMsg = errJson.error;
            }
          } catch {
            // Keep HTTP status fallback
          }
          throw new Error(errMsg);
        }

        if (!response.body) {
          throw new Error('Streaming response body unavailable.');
        }

        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let buffer = '';
        let accumulated = '';

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });
          const parsed = parseSseLines(buffer);
          buffer = parsed.remainder;

          for (const evt of parsed.events) {
            if (evt.error) {
              throw new Error(evt.error);
            }
            if (evt.chunk) {
              accumulated += evt.chunk;
              const nextText = accumulated;
              updateThread(threadSnapshot.id, (prev) => ({
                ...prev,
                messages: prev.messages.map((m) =>
                  m.id === assistantMsgId ? { ...m, text: nextText } : m
                ),
                updatedAt: Date.now(),
              }));
            }
          }
        }

        if (!accumulated.trim()) {
          throw new Error('The assistant returned an empty response.');
        }
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') {
          updateThread(threadSnapshot.id, (prev) => ({
            ...prev,
            messages: prev.messages.filter(
              (m) => !(m.id === assistantMsgId && !m.text.trim())
            ),
          }));
          return;
        }
        const errMessage = err instanceof Error ? err.message : 'Unable to reach AI service.';
        setRequestError(errMessage);
        updateThread(threadSnapshot.id, (prev) => ({
          ...prev,
          messages: prev.messages.filter(
            (m) => !(m.id === assistantMsgId && !m.text.trim())
          ),
        }));
      } finally {
        if (abortControllerRef.current === controller) {
          abortControllerRef.current = null;
        }
        setIsStreaming(false);
      }
    },
    [updateThread]
  );

  const handleSend = useCallback(
    async (overridePrompt?: string) => {
      if (!activeThread || isStreaming) return;
      const text = (overridePrompt !== undefined ? overridePrompt : draft).trim();
      const image = overridePrompt !== undefined ? null : pendingImage;
      if (!text && !image) return;

      const userMsg: ConversationMessage = {
        id: `msg_${Date.now()}_user`,
        role: 'user',
        text,
        createdAt: Date.now(),
        ...(image ? { image } : {}),
      };

      const isFirstTurn = activeThread.messages.length === 0;
      const nextTitle = isFirstTurn ? deriveConversationTitle(text) : activeThread.title;
      const nextMessages = [...activeThread.messages, userMsg];
      const nextThread: ConversationThread = {
        ...activeThread,
        title: nextTitle,
        messages: nextMessages,
        updatedAt: Date.now(),
      };

      updateThread(activeThread.id, () => nextThread);
      if (overridePrompt === undefined) {
        setDraft('');
        setPendingImage(null);
        setImageError(null);
      }

      await streamResponse(nextThread, nextMessages);
    },
    [activeThread, draft, isStreaming, pendingImage, streamResponse, updateThread]
  );

  const handleStop = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
      setIsStreaming(false);
    }
  }, []);

  const handleRegenerate = useCallback(
    async (assistantMsgId: string) => {
      if (!activeThread || isStreaming) return;
      const idx = activeThread.messages.findIndex((m) => m.id === assistantMsgId);
      if (idx <= 0) return;
      const truncated = activeThread.messages.slice(0, idx);
      await streamResponse(activeThread, truncated);
    },
    [activeThread, isStreaming, streamResponse]
  );

  const handleRetryLast = useCallback(async () => {
    if (!activeThread || isStreaming || activeThread.messages.length === 0) return;
    const last = activeThread.messages[activeThread.messages.length - 1];
    const baseMessages =
      last.role === 'model' ? activeThread.messages.slice(0, -1) : activeThread.messages;
    if (baseMessages.length === 0) return;
    await streamResponse(activeThread, baseMessages);
  }, [activeThread, isStreaming, streamResponse]);

  const handleCopyMessage = useCallback(async (msg: ConversationMessage) => {
    try {
      await navigator.clipboard.writeText(msg.text);
      setCopiedMessageId(msg.id);
      window.setTimeout(() => setCopiedMessageId(null), 1600);
    } catch {
      // Clipboard unavailable
    }
  }, []);

  const handleImageFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    const allowed = ['image/png', 'image/jpeg', 'image/webp', 'image/gif'];
    if (!allowed.includes(file.type.toLowerCase())) {
      setImageError('Please select a PNG, JPEG, WebP, or GIF image.');
      return;
    }
    if (file.size > MAX_UPLOAD_BYTES) {
      setImageError('Image must be 4 MB or smaller.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      const commaIdx = result.indexOf(',');
      if (commaIdx < 0) {
        setImageError('Could not read the selected image.');
        return;
      }
      setImageError(null);
      setPendingImage({
        mimeType: file.type.toLowerCase(),
        data: result.slice(commaIdx + 1),
        name: file.name,
      });
    };
    reader.onerror = () => {
      setImageError('Failed to load image file.');
    };
    reader.readAsDataURL(file);
  }, []);

  const hasContext = Boolean(activeThread?.contextTitle.trim() || activeThread?.contextBody.trim());

  return (
    <div className="h-screen w-full flex bg-[#090b10] text-slate-100 overflow-hidden">
      <ConversationSidebar
        threads={threads}
        activeThreadId={activeThread.id}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSelectThread={handleSelectThread}
        onNewChat={handleNewChat}
        onDeleteThread={handleDeleteThread}
        isOpenMobile={sidebarOpenMobile}
        onCloseMobile={() => setSidebarOpenMobile(false)}
        isDesktopCollapsed={sidebarCollapsedDesktop}
      />

      <div className="flex-1 min-w-0 flex flex-col h-full">
        {/* Top Bar */}
        <header className="h-14 shrink-0 px-4 md:px-6 border-b border-white/[0.08] bg-[#090b10] flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpenMobile(true)}
              aria-label="Open conversation sidebar"
              className="md:hidden p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/[0.06] transition-colors cursor-pointer shrink-0"
            >
              <Menu className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setSidebarCollapsedDesktop((v) => !v)}
              aria-label={sidebarCollapsedDesktop ? 'Show conversation sidebar' : 'Hide conversation sidebar'}
              className="hidden md:inline-flex p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/[0.06] transition-colors cursor-pointer shrink-0"
            >
              {sidebarCollapsedDesktop ? (
                <PanelLeftOpen className="w-4 h-4" />
              ) : (
                <PanelLeftClose className="w-4 h-4" />
              )}
            </button>
            <span className="font-display text-lg font-semibold tracking-tight text-white whitespace-nowrap shrink-0">
              Vux AI
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <div
              role="group"
              aria-label="Response style"
              className="hidden sm:flex items-center gap-0.5 p-1 rounded-lg bg-[#11151e] border border-white/[0.07]"
            >
              {STYLE_OPTIONS.map((opt) => {
                const active = activeThread.style === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() =>
                      updateThread(activeThread.id, (prev) => ({ ...prev, style: opt.id }))
                    }
                    className={`px-3 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-sky-500 text-slate-950 font-semibold'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setContextOpen((v) => !v)}
              aria-expanded={contextOpen}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                contextOpen || hasContext
                  ? 'border-sky-400/50 bg-sky-500/10 text-sky-300'
                  : 'border-white/[0.08] bg-white/[0.03] text-slate-300 hover:text-white hover:bg-white/[0.06]'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>{hasContext ? 'Context Added' : 'Context'}</span>
            </button>

            {activeThread.messages.length > 0 && (
              <button
                type="button"
                onClick={handleClearCurrentChat}
                aria-label="Clear current conversation"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/[0.08] bg-white/[0.03] text-xs font-medium text-slate-300 hover:text-white hover:bg-white/[0.06] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Clear</span>
              </button>
            )}
          </div>
        </header>

        <ContextDrawer
          isOpen={contextOpen}
          title={activeThread.contextTitle}
          body={activeThread.contextBody}
          onChangeTitle={(val) =>
            updateThread(activeThread.id, (prev) => ({ ...prev, contextTitle: val }))
          }
          onChangeBody={(val) =>
            updateThread(activeThread.id, (prev) => ({ ...prev, contextBody: val }))
          }
          onClear={() =>
            updateThread(activeThread.id, (prev) => ({
              ...prev,
              contextTitle: '',
              contextBody: '',
            }))
          }
          onClose={() => setContextOpen(false)}
        />

        {/* Chat Stage */}
        <main className="flex-1 overflow-y-auto scrollbar-thin px-4 md:px-6">
          <div className={`max-w-3xl mx-auto ${activeThread.messages.length === 0 ? 'min-h-full flex flex-col justify-center py-8' : 'py-8'}`}>
            {activeThread.messages.length === 0 ? (
              <div className="space-y-8">
                <div className="space-y-3 text-center">
                  <h1
                    className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white"
                    style={{ textWrap: 'balance' }}
                  >
                    Ask anything, write code, or analyze an image.
                  </h1>
                  <p className="text-sm sm:text-[15px] text-slate-400 max-w-xl mx-auto leading-relaxed">
                    Conversations stay organized in your sidebar, with optional reference context and adjustable response depth.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {STARTER_PROMPTS.map((item) => (
                    <button
                      key={item.title}
                      type="button"
                      onClick={() => void handleSend(item.prompt)}
                      className="text-left p-4 rounded-xl bg-[#10141d] hover:bg-[#151a26] border border-white/[0.08] hover:border-white/[0.16] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                    >
                      <div className="text-sm font-semibold text-white">{item.title}</div>
                      <div className="mt-1 text-xs text-slate-400 leading-relaxed line-clamp-2">
                        {item.prompt}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-7">
                {activeThread.messages.map((msg, idx) => {
                  const isUser = msg.role === 'user';
                  const isLastModel =
                    !isUser && idx === activeThread.messages.length - 1;
                  const timeStr = new Date(msg.createdAt).toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit',
                  });

                  if (isUser) {
                    return (
                      <div key={msg.id} className="flex flex-col items-end">
                        <div className="max-w-[85%] sm:max-w-[75%] rounded-2xl bg-[#161b26] border border-white/[0.08] px-4 py-3 text-[15px] leading-relaxed text-slate-100 space-y-2.5">
                          {msg.image && (
                            <img
                              src={`data:${msg.image.mimeType};base64,${msg.image.data}`}
                              alt={msg.image.name || 'Uploaded prompt attachment'}
                              referrerPolicy="no-referrer"
                              className="max-h-64 rounded-lg border border-white/[0.08] object-contain"
                            />
                          )}
                          {msg.text && <p className="whitespace-pre-wrap break-words">{msg.text}</p>}
                        </div>
                        <span className="mt-1.5 text-[11px] text-slate-500 tabular-nums">
                          You · {timeStr}
                        </span>
                      </div>
                    );
                  }

                  return (
                    <article key={msg.id} className="space-y-2.5">
                      <div className="flex items-center gap-2 text-xs text-slate-400 tabular-nums">
                        <span className="font-semibold text-slate-200">Vux AI</span>
                        <span aria-hidden="true">·</span>
                        <span>{timeStr}</span>
                      </div>

                      {msg.text ? (
                        <MarkdownMessage content={msg.text} />
                      ) : (
                        <div className="text-sm text-slate-400">
                          Thinking…
                        </div>
                      )}

                      {msg.text && (!isStreaming || !isLastModel) && (
                        <div className="flex items-center gap-2 pt-1">
                          <button
                            type="button"
                            onClick={() => void handleCopyMessage(msg)}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs text-slate-400 hover:text-white hover:bg-white/[0.06] transition-colors cursor-pointer"
                          >
                            {copiedMessageId === msg.id ? (
                              <Check className="w-3.5 h-3.5 text-emerald-400" />
                            ) : (
                              <Copy className="w-3.5 h-3.5" />
                            )}
                            <span>{copiedMessageId === msg.id ? 'Copied' : 'Copy'}</span>
                          </button>

                          <button
                            type="button"
                            disabled={isStreaming}
                            onClick={() => void handleRegenerate(msg.id)}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs text-slate-400 hover:text-white hover:bg-white/[0.06] disabled:opacity-40 transition-colors cursor-pointer"
                          >
                            <RotateCcw className="w-3.5 h-3.5" />
                            <span>Regenerate</span>
                          </button>
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            )}

            {requestError && (
              <div
                role="alert"
                className="mt-6 rounded-xl border border-rose-500/30 bg-rose-950/30 px-4 py-3 flex items-start justify-between gap-3"
              >
                <div className="flex items-start gap-2.5 text-sm text-rose-200">
                  <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                  <span>{requestError}</span>
                </div>
                <button
                  type="button"
                  onClick={() => void handleRetryLast()}
                  className="px-3 py-1 rounded-md bg-rose-500/20 hover:bg-rose-500/30 text-xs font-semibold text-rose-100 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Retry
                </button>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>
        </main>

        {/* Composer */}
        <footer className="shrink-0 border-t border-white/[0.08] bg-[#090b10] px-4 md:px-6 py-3.5">
          <div className="max-w-3xl mx-auto space-y-2.5">
            {/* Mobile Style Selector */}
            <div
              role="group"
              aria-label="Response style"
              className="flex sm:hidden items-center gap-1 p-1 rounded-lg bg-[#11151e] border border-white/[0.07] w-fit"
            >
              {STYLE_OPTIONS.map((opt) => {
                const active = activeThread.style === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() =>
                      updateThread(activeThread.id, (prev) => ({ ...prev, style: opt.id }))
                    }
                    className={`px-3 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-sky-500 text-slate-950 font-semibold'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            {imageError && (
              <div className="text-xs text-rose-400">{imageError}</div>
            )}

            {pendingImage && (
              <div className="inline-flex items-center gap-2.5 px-3 py-2 rounded-xl bg-[#11151e] border border-white/[0.08]">
                <img
                  src={`data:${pendingImage.mimeType};base64,${pendingImage.data}`}
                  alt={pendingImage.name || 'Selected upload'}
                  referrerPolicy="no-referrer"
                  className="w-10 h-10 rounded-md object-cover border border-white/[0.08]"
                />
                <span className="text-xs text-slate-300 max-w-[180px] truncate">
                  {pendingImage.name || 'Attached image'}
                </span>
                <button
                  type="button"
                  onClick={() => setPendingImage(null)}
                  aria-label="Remove attached image"
                  className="p-1 rounded-md text-slate-400 hover:text-white hover:bg-white/[0.06] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            <form
              onSubmit={(e) => {
                e.preventDefault();
                void handleSend();
              }}
              className="flex items-end gap-2 rounded-2xl bg-[#11151e] border border-white/[0.1] focus-within:border-sky-400/60 p-2.5 transition-colors"
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/png,image/jpeg,image/webp,image/gif"
                onChange={handleImageFileSelect}
                className="hidden"
                aria-label="Upload image attachment"
              />
              <button
                type="button"
                disabled={isStreaming}
                onClick={() => fileInputRef.current?.click()}
                aria-label="Attach image"
                title="Attach image (PNG, JPEG, WebP, GIF)"
                className="p-2.5 rounded-xl text-slate-400 hover:text-white hover:bg-white/[0.06] disabled:opacity-40 transition-colors shrink-0 cursor-pointer"
              >
                <ImagePlus className="w-4 h-4" />
              </button>

              <label htmlFor="ai-prompt-input" className="sr-only">
                Message Vux AI
              </label>
              <textarea
                id="ai-prompt-input"
                ref={textareaRef}
                rows={1}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    void handleSend();
                  }
                }}
                placeholder="Ask Vux AI anything..."
                className="flex-1 min-w-0 bg-transparent text-sm sm:text-[15px] text-slate-100 placeholder:text-slate-500 py-2 px-1 resize-none focus:outline-none max-h-[180px]"
              />

              {isStreaming ? (
                <button
                  type="button"
                  onClick={handleStop}
                  aria-label="Stop generating"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-200 hover:bg-white text-slate-950 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Square className="w-3.5 h-3.5 fill-current" />
                  <span>Stop</span>
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={!draft.trim() && !pendingImage}
                  aria-label="Send message"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 disabled:bg-white/[0.07] disabled:text-slate-500 text-slate-950 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:cursor-not-allowed"
                >
                  <SendHorizontal className="w-3.5 h-3.5" />
                  <span>Send</span>
                </button>
              )}
            </form>
          </div>
        </footer>
      </div>
    </div>
  );
}
