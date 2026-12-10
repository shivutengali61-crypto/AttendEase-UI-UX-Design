'use client';

import React, { useState } from 'react';
import { ArrowRight, Check, Copy, FileCode2 } from 'lucide-react';
import type { PipelineLogEntry } from '@/data/portfolio';
import { type CodeTokenKind, tokenizeCodeLine } from '@/lib/portfolio-logic';

interface CodeSnippetViewerProps {
  entry: PipelineLogEntry;
}

const TOKEN_CLASSES: Record<CodeTokenKind, string> = {
  comment: 'italic text-[#727782] dark:text-[#6E7480]',
  keyword: 'font-semibold text-[#4D6800] dark:text-[#C8FF00]',
  string: 'text-[#0369A1] dark:text-[#7DD3FC]',
  number: 'text-[#B45309] dark:text-[#FBBF24]',
  plain: 'text-[#181B20] dark:text-[#E6E8EC]',
};

export function CodeSnippetViewer({ entry }: CodeSnippetViewerProps) {
  const [copied, setCopied] = useState(false);

  const lines = entry.codeSnippet.split('\n');

  const handleCopy = async () => {
    let ok = false;
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(entry.codeSnippet);
        ok = true;
      }
    } catch {
      ok = false;
    }

    if (!ok) {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = entry.codeSnippet;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        ok = document.execCommand('copy');
        document.body.removeChild(textarea);
      } catch {
        ok = false;
      }
    }

    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <div
      data-testid="pipeline-code-preview"
      className="mt-4 overflow-hidden rounded-xl border border-black/10 bg-[#F7F8F6] dark:border-white/[0.08] dark:bg-[#050505]"
    >
      {/* Data-Flow Architecture Strip */}
      <div className="border-b border-black/[0.07] px-4 py-3 dark:border-white/[0.08]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[11px] font-medium text-[#525866] dark:text-[#8E9299]">
            Data Flow · {entry.stackUsed.join(' · ')}
          </span>
          <span className="font-mono text-[11px] font-semibold text-[#4D6800] dark:text-[#C8FF00] tabular-nums">
            {entry.language} · {entry.durationMs}ms
          </span>
        </div>

        <div
          aria-label="Pipeline data flow"
          className="mt-2.5 flex flex-wrap items-center gap-1.5 font-mono text-xs"
        >
          {entry.dataFlow.map((stage, index) => (
            <React.Fragment key={stage}>
              <span className="rounded-md border border-black/10 bg-white px-2.5 py-1 text-[#0A0B0D] dark:border-white/10 dark:bg-[#0F1012] dark:text-white/90">
                {stage}
              </span>
              {index < entry.dataFlow.length - 1 && (
                <ArrowRight
                  aria-hidden="true"
                  className="h-3.5 w-3.5 shrink-0 text-[#4D6800] dark:text-[#C8FF00]"
                />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* File Header + Copy Control */}
      <div className="flex items-center justify-between gap-3 border-b border-black/[0.06] bg-black/[0.025] px-4 py-2 dark:border-white/[0.06] dark:bg-white/[0.02]">
        <div className="flex min-w-0 items-center gap-2 font-mono text-xs text-[#525866] dark:text-[#8E9299]">
          <FileCode2 className="h-3.5 w-3.5 shrink-0 text-[#4D6800] dark:text-[#C8FF00]" />
          <span className="truncate">{entry.filePath}</span>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          aria-label={`Copy ${entry.filePath} code snippet`}
          className="inline-flex min-h-[30px] shrink-0 items-center gap-1.5 rounded-md border border-black/10 bg-white px-2.5 text-[11px] font-medium text-[#0A0B0D] transition-colors hover:bg-black/5 dark:border-white/10 dark:bg-[#0F1012] dark:text-white dark:hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8FF00]"
        >
          {copied ? (
            <>
              <Check className="h-3 w-3 text-[#4D6800] dark:text-[#C8FF00]" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3 w-3" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      {/* Syntax-Highlighted Code Block */}
      <div className="overflow-x-auto p-4 font-mono text-xs leading-relaxed">
        <pre className="m-0">
          <code>
            {lines.map((line, lineIdx) => {
              const tokens = tokenizeCodeLine(line, entry.language);
              return (
                <div key={lineIdx} className="flex">
                  <span
                    aria-hidden="true"
                    className="mr-4 w-5 shrink-0 select-none text-right text-[#8E9299]/65 tabular-nums"
                  >
                    {lineIdx + 1}
                  </span>
                  <span className="whitespace-pre">
                    {tokens.map((token, tokIdx) => (
                      <span key={tokIdx} className={TOKEN_CLASSES[token.kind]}>
                        {token.value}
                      </span>
                    ))}
                  </span>
                </div>
              );
            })}
          </code>
        </pre>
      </div>
    </div>
  );
}
