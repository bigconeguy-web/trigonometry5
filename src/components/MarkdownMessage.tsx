import React, { useMemo, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import {
  type MarkdownInlineSegment,
  parseMarkdownBlocks,
} from '../utils/threadEngine';

function renderInlineSegments(segments: MarkdownInlineSegment[], keyPrefix: string) {
  return segments.map((seg, idx) => {
    const key = `${keyPrefix}-${idx}`;
    switch (seg.type) {
      case 'bold':
        return (
          <strong key={key} className="font-semibold text-white">
            {seg.value}
          </strong>
        );
      case 'italic':
        return (
          <em key={key} className="italic text-slate-200">
            {seg.value}
          </em>
        );
      case 'code':
        return (
          <code
            key={key}
            className="font-mono text-[0.86em] px-1.5 py-0.5 rounded bg-white/[0.08] text-sky-300 border border-white/[0.06]"
          >
            {seg.value}
          </code>
        );
      case 'link':
        return (
          <a
            key={key}
            href={seg.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sky-400 underline decoration-sky-400/40 underline-offset-2 hover:text-sky-300 transition-colors"
          >
            {seg.label}
          </a>
        );
      default:
        return <React.Fragment key={key}>{seg.value}</React.Fragment>;
    }
  });
}

function CodeBlock({ language, content }: { language: string; content: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div className="my-3 rounded-xl border border-white/[0.08] bg-[#06080c] overflow-hidden">
      <div className="flex items-center justify-between px-3.5 py-2 border-b border-white/[0.06] bg-white/[0.02]">
        <span className="font-mono text-xs text-slate-400">
          {language || 'code'}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          aria-label={copied ? 'Copied code block' : 'Copy code block'}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium text-slate-300 hover:text-white hover:bg-white/[0.06] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          <span>{copied ? 'Copied' : 'Copy'}</span>
        </button>
      </div>
      <pre className="p-3.5 overflow-x-auto text-[13px] leading-relaxed text-slate-200 font-mono">
        <code>{content}</code>
      </pre>
    </div>
  );
}

export function MarkdownMessage({ content }: { content: string }) {
  const blocks = useMemo(() => parseMarkdownBlocks(content), [content]);

  if (blocks.length === 0) {
    return null;
  }

  return (
    <div className="space-y-3 text-[15px] leading-[1.65] text-slate-200 tracking-[0.005em] break-words">
      {blocks.map((block, idx) => {
        const key = `blk-${idx}`;
        switch (block.type) {
          case 'hr':
            return <hr key={key} className="my-4 border-0 border-t border-white/[0.08]" />;
          case 'heading': {
            if (block.level === 1) {
              return (
                <h1 key={key} className="font-display text-xl font-semibold text-white pt-1">
                  {renderInlineSegments(block.segments, key)}
                </h1>
              );
            }
            if (block.level === 2) {
              return (
                <h2 key={key} className="font-display text-lg font-semibold text-white pt-1">
                  {renderInlineSegments(block.segments, key)}
                </h2>
              );
            }
            if (block.level === 3) {
              return (
                <h3 key={key} className="font-display text-base font-semibold text-white pt-0.5">
                  {renderInlineSegments(block.segments, key)}
                </h3>
              );
            }
            return (
              <h4 key={key} className="font-display text-[15px] font-semibold text-slate-100 pt-0.5">
                {renderInlineSegments(block.segments, key)}
              </h4>
            );
          }
          case 'code':
            return <CodeBlock key={key} language={block.language} content={block.content} />;
          case 'blockquote':
            return (
              <blockquote
                key={key}
                className="px-3.5 py-2.5 rounded-lg bg-white/[0.03] border border-white/[0.07] text-slate-300"
              >
                {renderInlineSegments(block.segments, key)}
              </blockquote>
            );
          case 'list':
            if (block.ordered) {
              return (
                <ol key={key} className="list-decimal pl-5 space-y-1.5 text-slate-200">
                  {block.items.map((item, itemIdx) => (
                    <li key={`${key}-li-${itemIdx}`} className="pl-1">
                      {renderInlineSegments(item, `${key}-li-${itemIdx}`)}
                    </li>
                  ))}
                </ol>
              );
            }
            return (
              <ul key={key} className="list-disc pl-5 space-y-1.5 text-slate-200">
                {block.items.map((item, itemIdx) => (
                  <li key={`${key}-li-${itemIdx}`} className="pl-1">
                    {renderInlineSegments(item, `${key}-li-${itemIdx}`)}
                  </li>
                ))}
              </ul>
            );
          case 'paragraph':
          default:
            return (
              <p key={key} className="whitespace-pre-wrap">
                {renderInlineSegments(block.segments, key)}
              </p>
            );
        }
      })}
    </div>
  );
}
