import React from 'react';
import { MessageSquarePlus, Search, Trash2, X } from 'lucide-react';
import type { ConversationThread } from '../utils/aiChat';

interface ConversationSidebarProps {
  threads: ConversationThread[];
  activeThreadId: string;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onSelectThread: (id: string) => void;
  onNewChat: () => void;
  onDeleteThread: (id: string) => void;
  isOpenMobile: boolean;
  onCloseMobile: () => void;
  isDesktopCollapsed: boolean;
}

function formatRelativeTime(ts: number): string {
  const diffMin = Math.max(0, Math.floor((Date.now() - ts) / 60000));
  if (diffMin < 1) return 'Just now';
  if (diffMin < 60) return `${diffMin}m`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr}h`;
  const diffDay = Math.floor(diffHr / 24);
  if (diffDay < 7) return `${diffDay}d`;
  return new Date(ts).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
}

export function ConversationSidebar({
  threads,
  activeThreadId,
  searchQuery,
  onSearchChange,
  onSelectThread,
  onNewChat,
  onDeleteThread,
  isOpenMobile,
  onCloseMobile,
  isDesktopCollapsed,
}: ConversationSidebarProps) {
  const query = searchQuery.trim().toLowerCase();
  const filtered = query
    ? threads.filter(
        (t) =>
          t.title.toLowerCase().includes(query) ||
          t.messages.some((m) => m.text.toLowerCase().includes(query))
      )
    : threads;

  const sidebarBody = (
    <div className="flex flex-col h-full w-full bg-[#0d1017] border-r border-white/[0.08]">
      <div className="p-4 flex items-center justify-between gap-2 border-b border-white/[0.06]">
        <button
          type="button"
          onClick={() => {
            onNewChat();
            onCloseMobile();
          }}
          className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
        >
          <MessageSquarePlus className="w-4 h-4" />
          <span>New Chat</span>
        </button>
        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Close conversation sidebar"
          className="md:hidden p-2.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/[0.06] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="px-4 pt-3 pb-2">
        <label htmlFor="conversation-search" className="sr-only">
          Search conversations
        </label>
        <div className="relative">
          <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            id="conversation-search"
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search conversations..."
            className="w-full h-9 pl-8 pr-3 rounded-lg bg-white/[0.04] border border-white/[0.07] text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-sky-400/60"
          />
        </div>
      </div>

      <nav
        aria-label="Conversation history"
        className="flex-1 overflow-y-auto scrollbar-thin px-2.5 py-2 space-y-1"
      >
        {filtered.length === 0 ? (
          <div className="px-3 py-8 text-center text-xs text-slate-500">
            {query ? 'No matching conversations.' : 'Start a new conversation to see history here.'}
          </div>
        ) : (
          filtered.map((thread) => {
            const isActive = thread.id === activeThreadId;
            return (
              <div
                key={thread.id}
                className={`group flex items-center gap-1.5 rounded-lg transition-colors ${
                  isActive
                    ? 'bg-white/[0.08] text-white'
                    : 'text-slate-300 hover:bg-white/[0.04] hover:text-white'
                }`}
              >
                <button
                  type="button"
                  onClick={() => {
                    onSelectThread(thread.id);
                    onCloseMobile();
                  }}
                  className="flex-1 min-w-0 text-left px-3 py-2.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-lg"
                >
                  <div className="text-[13px] font-medium truncate">
                    {thread.title}
                  </div>
                  <div className="mt-0.5 flex items-center gap-1.5 text-[11px] text-slate-500 tabular-nums">
                    <span>{thread.messages.length} msgs</span>
                    <span aria-hidden="true">·</span>
                    <span>{formatRelativeTime(thread.updatedAt)}</span>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => onDeleteThread(thread.id)}
                  aria-label={`Delete conversation ${thread.title}`}
                  className="mr-1.5 p-2 rounded-md text-slate-500 hover:text-rose-400 hover:bg-white/[0.06] opacity-70 md:opacity-0 md:group-hover:opacity-100 focus:opacity-100 transition-opacity cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })
        )}
      </nav>
    </div>
  );

  return (
    <>
      {!isDesktopCollapsed && (
        <aside className="hidden md:block w-[268px] shrink-0 h-full">
          {sidebarBody}
        </aside>
      )}

      {isOpenMobile && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          <div
            className="fixed inset-0 bg-black/65"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-[280px] max-w-[85vw] h-full">
            {sidebarBody}
          </aside>
        </div>
      )}
    </>
  );
}
