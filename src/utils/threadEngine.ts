export type ThreadRole = 'user' | 'model';
export type ReplyDepth = 'concise' | 'balanced' | 'detailed';

export interface ImageAttachment {
  mimeType: string;
  data: string;
  name?: string;
}

export interface ThreadTurnInput {
  role?: unknown;
  text?: unknown;
  image?: unknown;
}

export interface NormalizedThreadTurn {
  role: ThreadRole;
  text: string;
  image?: ImageAttachment;
}

export interface NoteContextInput {
  title?: unknown;
  body?: unknown;
}

export interface NotebookEntry {
  id: string;
  role: ThreadRole;
  text: string;
  createdAt: number;
  image?: ImageAttachment;
  error?: boolean;
}

export interface NotebookThread {
  id: string;
  title: string;
  style: ReplyDepth;
  contextTitle: string;
  contextBody: string;
  messages: NotebookEntry[];
  updatedAt: number;
}

const MAX_HISTORY_TURNS = 24;
const MAX_MESSAGE_CHARS = 8000;
const MAX_NOTE_CHARS = 6000;
const MAX_IMAGE_BASE64_CHARS = 5_500_000;
const ALLOWED_IMAGE_MIME = new Set(['image/png', 'image/jpeg', 'image/webp', 'image/gif']);

export function normalizeImageAttachment(raw: unknown): ImageAttachment | null {
  if (!raw || typeof raw !== 'object') return null;
  const candidate = raw as { mimeType?: unknown; data?: unknown; name?: unknown };
  const mimeType = typeof candidate.mimeType === 'string' ? candidate.mimeType.trim().toLowerCase() : '';
  if (!ALLOWED_IMAGE_MIME.has(mimeType)) return null;
  if (typeof candidate.data !== 'string') return null;
  const cleanData = candidate.data.replace(/\s+/g, '');
  if (!cleanData || cleanData.length > MAX_IMAGE_BASE64_CHARS) return null;
  if (!/^[A-Za-z0-9+/=]+$/.test(cleanData)) return null;
  const name = typeof candidate.name === 'string' ? candidate.name.trim().slice(0, 120) : undefined;
  return name ? { mimeType, data: cleanData, name } : { mimeType, data: cleanData };
}

export function normalizeMessages(raw: unknown): NormalizedThreadTurn[] {
  if (!Array.isArray(raw)) return [];
  const cleaned: NormalizedThreadTurn[] = [];
  for (const item of raw) {
    if (!item || typeof item !== 'object') continue;
    const turn = item as ThreadTurnInput;
    const role: ThreadRole | null = turn.role === 'model' ? 'model' : turn.role === 'user' ? 'user' : null;
    if (!role) continue;
    const trimmed = typeof turn.text === 'string' ? turn.text.trim().slice(0, MAX_MESSAGE_CHARS) : '';
    const image = role === 'user' ? normalizeImageAttachment(turn.image) : null;
    if (!trimmed && !image) continue;
    cleaned.push(image ? { role, text: trimmed, image } : { role, text: trimmed });
  }
  if (cleaned.length > MAX_HISTORY_TURNS) {
    return cleaned.slice(cleaned.length - MAX_HISTORY_TURNS);
  }
  return cleaned;
}

export function normalizeStyle(raw: unknown): ReplyDepth {
  if (raw === 'concise' || raw === 'balanced' || raw === 'detailed') return raw;
  return 'balanced';
}

export function buildSystemInstruction(style: ReplyDepth, noteContext?: NoteContextInput | null): string {
  const base =
    'You are a clear, accurate, and thoughtful collaborator for Random Project. Never mention AI, language models, or assistants; focus purely on the user notes and questions. Format technical explanations, steps, and code cleanly using Markdown headings, lists, and fenced code blocks with language tags when helpful.';

  const styleGuide =
    style === 'concise'
      ? 'Keep answers brief and direct (around 2-4 sentences or short bullet points unless the user asks for more).'
      : style === 'detailed'
        ? 'Provide thorough, step-by-step explanations with concrete examples and edge cases where helpful.'
        : 'Give balanced, clear answers that are easy to scan without unnecessary filler.';

  let result = `${base} ${styleGuide}`;

  if (noteContext && typeof noteContext === 'object') {
    const title = typeof noteContext.title === 'string' ? noteContext.title.trim().slice(0, 200) : '';
    const body = typeof noteContext.body === 'string' ? noteContext.body.trim().slice(0, MAX_NOTE_CHARS) : '';
    if (title || body) {
      result += `\n\nThe user attached reference context:\nTitle: ${title || 'Reference Note'}\nContent:\n${body || '(empty)'}`;
    }
  }

  return result;
}

export interface ClassifiedApiError {
  status: number;
  message: string;
  retryable: boolean;
}

export function classifyServiceError(err: unknown): ClassifiedApiError {
  const rawMessage = err instanceof Error ? err.message : String(err || 'Unknown service error');
  const upper = rawMessage.toUpperCase();

  if (
    upper.includes('API_KEY_INVALID') ||
    upper.includes('PERMISSION_DENIED') ||
    upper.includes('UNAUTHENTICATED') ||
    upper.includes('403')
  ) {
    return {
      status: 403,
      message: 'Service key rejected or missing permission. Check your secret configuration in Settings > Secrets.',
      retryable: false,
    };
  }

  if (upper.includes('RESOURCE_EXHAUSTED') || upper.includes('429') || upper.includes('QUOTA')) {
    return {
      status: 429,
      message: 'Rate limit or quota reached. Please wait a moment and try again, or verify your key in Settings > Secrets.',
      retryable: false,
    };
  }

  if (upper.includes('NOT_FOUND') || upper.includes('404')) {
    return {
      status: 404,
      message: 'Requested backend resource was not found or is unavailable.',
      retryable: false,
    };
  }

  if (
    upper.includes('503') ||
    upper.includes('502') ||
    upper.includes('500') ||
    upper.includes('UNAVAILABLE') ||
    upper.includes('TIMEOUT') ||
    upper.includes('ECONNRESET')
  ) {
    return {
      status: 503,
      message: 'Service is temporarily busy. Please try again in a few seconds.',
      retryable: true,
    };
  }

  return {
    status: 500,
    message: rawMessage.slice(0, 300) || 'Failed to generate response.',
    retryable: false,
  };
}

export function deriveThreadTitle(firstEntry: string): string {
  const clean = String(firstEntry || '')
    .replace(/\s+/g, ' ')
    .trim();
  if (!clean) return 'Image note';
  if (clean.length <= 46) return clean;
  return `${clean.slice(0, 45).trimEnd()}…`;
}

export interface SseParsedEvent {
  chunk?: string;
  done?: boolean;
  error?: string;
}

export function parseSseLines(buffer: string): { events: SseParsedEvent[]; remainder: string } {
  const normalized = buffer.replace(/\r\n/g, '\n');
  const parts = normalized.split('\n\n');
  const remainder = parts.pop() ?? '';
  const events: SseParsedEvent[] = [];

  for (const frame of parts) {
    const dataLines = frame
      .split('\n')
      .filter((line) => line.startsWith('data:'))
      .map((line) => line.slice(5).trimStart());
    if (dataLines.length === 0) continue;
    const payload = dataLines.join('\n').trim();
    if (!payload) continue;
    try {
      const parsed = JSON.parse(payload) as SseParsedEvent;
      if (parsed && typeof parsed === 'object') {
        events.push(parsed);
      }
    } catch {
      // Ignore malformed partial SSE frame
    }
  }

  return { events, remainder };
}

export type MarkdownInlineSegment =
  | { type: 'text'; value: string }
  | { type: 'bold'; value: string }
  | { type: 'italic'; value: string }
  | { type: 'code'; value: string }
  | { type: 'link'; label: string; href: string };

export type MarkdownBlock =
  | { type: 'heading'; level: 1 | 2 | 3 | 4 | 5 | 6; segments: MarkdownInlineSegment[] }
  | { type: 'paragraph'; segments: MarkdownInlineSegment[] }
  | { type: 'code'; language: string; content: string }
  | { type: 'list'; ordered: boolean; items: MarkdownInlineSegment[][] }
  | { type: 'blockquote'; segments: MarkdownInlineSegment[] }
  | { type: 'hr' };

export function parseInlineMarkdown(text: string): MarkdownInlineSegment[] {
  const segments: MarkdownInlineSegment[] = [];
  const tokenRe = /(`[^`\n]+`|\*\*[^*\n]+\*\*|\*[^*\n]+\*|\[[^\]\n]+\]\(https?:\/\/[^\s)]+\))/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = tokenRe.exec(text)) !== null) {
    if (match.index > lastIndex) {
      segments.push({ type: 'text', value: text.slice(lastIndex, match.index) });
    }
    const token = match[0];
    if (token.startsWith('`') && token.endsWith('`')) {
      segments.push({ type: 'code', value: token.slice(1, -1) });
    } else if (token.startsWith('**') && token.endsWith('**')) {
      segments.push({ type: 'bold', value: token.slice(2, -2) });
    } else if (token.startsWith('*') && token.endsWith('*')) {
      segments.push({ type: 'italic', value: token.slice(1, -1) });
    } else if (token.startsWith('[')) {
      const closeBracket = token.indexOf('](');
      if (closeBracket > 0) {
        const label = token.slice(1, closeBracket);
        const href = token.slice(closeBracket + 2, -1);
        segments.push({ type: 'link', label, href });
      } else {
        segments.push({ type: 'text', value: token });
      }
    }
    lastIndex = tokenRe.lastIndex;
  }

  if (lastIndex < text.length) {
    segments.push({ type: 'text', value: text.slice(lastIndex) });
  }
  return segments.length > 0 ? segments : [{ type: 'text', value: '' }];
}

export function parseMarkdownBlocks(raw: string): MarkdownBlock[] {
  const input = String(raw || '').replace(/\r\n/g, '\n');
  if (!input.trim()) return [];

  const lines = input.split('\n');
  const blocks: MarkdownBlock[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    // Fenced code block (also gracefully renders unclosed streaming fence)
    const fenceMatch = line.match(/^```([a-zA-Z0-9_+-]*)\s*$/);
    if (fenceMatch) {
      const language = (fenceMatch[1] || '').trim();
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !/^```\s*$/.test(lines[i])) {
        codeLines.push(lines[i]);
        i++;
      }
      if (i < lines.length && /^```\s*$/.test(lines[i])) i++;
      blocks.push({ type: 'code', language, content: codeLines.join('\n') });
      continue;
    }

    if (!line.trim()) {
      i++;
      continue;
    }

    // Horizontal rule
    if (/^(-{3,}|\*{3,}|_{3,})\s*$/.test(line.trim())) {
      blocks.push({ type: 'hr' });
      i++;
      continue;
    }

    // Headings
    const headingMatch = line.match(/^(#{1,6})\s+(.+)$/);
    if (headingMatch) {
      const level = headingMatch[1].length as 1 | 2 | 3 | 4 | 5 | 6;
      blocks.push({ type: 'heading', level, segments: parseInlineMarkdown(headingMatch[2].trim()) });
      i++;
      continue;
    }

    // Blockquote
    if (line.startsWith('>')) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].startsWith('>')) {
        quoteLines.push(lines[i].replace(/^>\s?/, ''));
        i++;
      }
      blocks.push({ type: 'blockquote', segments: parseInlineMarkdown(quoteLines.join(' ').trim()) });
      continue;
    }

    // Unordered or ordered list
    const ulMatch = line.match(/^\s*[-*•]\s+(.+)$/);
    const olMatch = line.match(/^\s*\d+[.)]\s+(.+)$/);
    if (ulMatch || olMatch) {
      const ordered = Boolean(olMatch);
      const items: MarkdownInlineSegment[][] = [];
      while (i < lines.length) {
        const cur = lines[i];
        const m = ordered ? cur.match(/^\s*\d+[.)]\s+(.+)$/) : cur.match(/^\s*[-*•]\s+(.+)$/);
        if (!m) break;
        items.push(parseInlineMarkdown(m[1].trim()));
        i++;
      }
      blocks.push({ type: 'list', ordered, items });
      continue;
    }

    // Paragraph (coalesce contiguous plain lines)
    const paraLines: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() !== '' &&
      !/^```/.test(lines[i]) &&
      !/^#{1,6}\s+/.test(lines[i]) &&
      !/^(-{3,}|\*{3,}|_{3,})\s*$/.test(lines[i].trim()) &&
      !lines[i].startsWith('>') &&
      !/^\s*[-*•]\s+/.test(lines[i]) &&
      !/^\s*\d+[.)]\s+/.test(lines[i])
    ) {
      paraLines.push(lines[i]);
      i++;
    }
    blocks.push({ type: 'paragraph', segments: parseInlineMarkdown(paraLines.join('\n')) });
  }

  return blocks;
}
