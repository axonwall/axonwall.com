'use client';

import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';

interface CodeBlockProps {
  title?: string;
  language?: string;
  code: string;
}

export function CodeBlock({ title, language = 'bash', code }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code.trim());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
      setCopied(false);
    }
  };

  return (
    <div className="my-5 rounded-xl border border-[var(--theme-border)] bg-[var(--theme-card)] overflow-hidden text-xs sm:text-sm font-mono shadow-xl">
      <div className="flex items-center justify-between px-4 py-2 border-b border-[var(--theme-border)]/80 bg-[var(--theme-card)]/60 text-[var(--theme-text-muted)]">
        <div className="flex items-center gap-2 min-w-0">
          <div className="flex gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[var(--theme-border)]/60" />
            <span className="w-2.5 h-2.5 rounded-full bg-[var(--theme-border)]/60" />
            <span className="w-2.5 h-2.5 rounded-full bg-[var(--theme-border)]/60" />
          </div>
          {title && <span className="min-w-0 truncate text-[var(--theme-text)] font-medium text-xs ml-2">{title}</span>}
        </div>
        <div className="flex items-center gap-3 shrink-0">
          {language && (
            <span className="text-[10px] uppercase font-semibold text-[var(--theme-text-muted)] tracking-wider">
              {language}
            </span>
          )}
          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 px-2 py-1 rounded text-xs text-[var(--theme-text-muted)] hover:text-[var(--theme-text)] hover:bg-[var(--theme-border)]/80 transition cursor-pointer"
            title="Copy code"
            type="button"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-[var(--theme-accent-hover)]" />
                <span className="text-[var(--theme-accent-hover)] text-[11px]">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span className="text-[11px]">Copy</span>
              </>
            )}
          </button>
        </div>
      </div>
      <div tabIndex={0} role="region" aria-label="Code block, scrollable" className="p-4 overflow-x-auto text-[var(--theme-text)] leading-relaxed font-mono">
        <pre>{code.trim()}</pre>
      </div>
    </div>
  );
}
