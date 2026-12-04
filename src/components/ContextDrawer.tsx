import React from 'react';
import { X } from 'lucide-react';

interface ContextDrawerProps {
  isOpen: boolean;
  title: string;
  body: string;
  onChangeTitle: (value: string) => void;
  onChangeBody: (value: string) => void;
  onClear: () => void;
  onClose: () => void;
}

export function ContextDrawer({
  isOpen,
  title,
  body,
  onChangeTitle,
  onChangeBody,
  onClear,
  onClose,
}: ContextDrawerProps) {
  if (!isOpen) return null;

  return (
    <section
      aria-label="Reference Context"
      className="border-b border-white/[0.08] bg-[#0e121a] px-4 md:px-6 py-4"
    >
      <div className="max-w-3xl mx-auto space-y-3">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-sm font-semibold text-white">Reference Context</h2>
            <p className="text-xs text-slate-400">
              Attach notes, code snippets, or specifications to keep pinned as reference material for this thread.
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {(title.trim() || body.trim()) && (
              <button
                type="button"
                onClick={onClear}
                className="px-3 py-1.5 rounded-lg text-xs font-medium text-slate-300 hover:text-white hover:bg-white/[0.06] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Clear Context
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close reference context panel"
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/[0.06] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="space-y-2.5">
          <div>
            <label htmlFor="context-title-input" className="sr-only">
              Context title
            </label>
            <input
              id="context-title-input"
              type="text"
              value={title}
              onChange={(e) => onChangeTitle(e.target.value)}
              maxLength={200}
              placeholder="Title (optional, e.g., API Spec or Study Notes)"
              className="w-full h-9 px-3 rounded-lg bg-[#090b10] border border-white/[0.08] text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-sky-400/60"
            />
          </div>
          <div>
            <label htmlFor="context-body-input" className="sr-only">
              Context content
            </label>
            <textarea
              id="context-body-input"
              value={body}
              onChange={(e) => onChangeBody(e.target.value)}
              rows={3}
              maxLength={6000}
              placeholder="Paste text, outline, or code to include as reference notes..."
              className="w-full px-3 py-2 rounded-lg bg-[#090b10] border border-white/[0.08] text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-sky-400/60 resize-y"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
