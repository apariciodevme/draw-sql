"use client"

import React, { useState } from "react"
import { Check, Copy, Terminal } from "lucide-react"

type SqlPanelProps = {
  sql: string
}

export function SqlPanel({ sql }: SqlPanelProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(sql)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Fallback if clipboard API is restricted
    }
  }

  return (
    <footer className="h-44 border-t border-zinc-200 bg-zinc-50 text-zinc-900 flex flex-col shrink-0 z-10">
      <div className="h-8 border-b border-zinc-200 px-4 flex items-center justify-between bg-zinc-100/90 text-xs text-zinc-600 select-none">
        <div className="flex items-center gap-2 font-medium tracking-wide">
          <Terminal className="w-3.5 h-3.5 text-zinc-600" />
          <span className="uppercase text-[11px] font-mono tracking-wider text-zinc-700">
            Generated SQL
          </span>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1 text-[11px] text-zinc-600 hover:text-zinc-900 px-2 py-0.5 rounded hover:bg-zinc-200/70 transition-colors"
          title="Copy SQL"
        >
          {copied ? (
            <>
              <Check className="w-3 h-3 text-emerald-600" />
              <span className="text-emerald-700 font-medium">Copied!</span>
            </>
          ) : (
            <>
              <Copy className="w-3 h-3 text-zinc-500" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      <div className="flex-1 p-4 overflow-auto font-mono text-sm leading-relaxed text-zinc-900 selection:bg-zinc-200">
        <pre className="whitespace-pre-wrap font-mono">{sql}</pre>
      </div>
    </footer>
  )
}
