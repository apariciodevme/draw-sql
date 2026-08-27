"use client"

import React from "react"
import { Database, Play, Save } from "lucide-react"

export function Header() {
  return (
    <header className="h-11 border-b border-zinc-200 bg-white text-zinc-900 flex items-center justify-between px-4 select-none shrink-0 z-10">
      <div className="flex items-center gap-2">
        <Database className="w-4 h-4 text-zinc-800" />
        <span className="font-semibold text-sm tracking-tight text-zinc-900">
          VisualSQL
        </span>
        <span className="text-[10px] uppercase font-mono px-1.5 py-0.5 rounded bg-zinc-100 text-zinc-600 border border-zinc-200">
          MVP
        </span>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-zinc-700 hover:text-zinc-900 bg-white hover:bg-zinc-100 border border-zinc-300 rounded transition-colors shadow-2xs"
          onClick={() => {}}
        >
          <Save className="w-3.5 h-3.5 text-zinc-600" />
          Save
        </button>

        <button
          type="button"
          className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium text-white bg-zinc-900 hover:bg-zinc-800 rounded transition-colors shadow-2xs"
          onClick={() => {}}
        >
          <Play className="w-3.5 h-3.5 fill-current" />
          Run Query
        </button>
      </div>
    </header>
  )
}
