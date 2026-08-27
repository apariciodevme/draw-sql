"use client"

import React from "react"
import { Table as TableType } from "@/types/database"
import { Table, Plus, X } from "lucide-react"

type DatabaseSidebarProps = {
  tables: TableType[]
  canvasTables: string[]
  onToggleTable: (tableName: string) => void
}

export function DatabaseSidebar({
  tables,
  canvasTables,
  onToggleTable,
}: DatabaseSidebarProps) {
  return (
    <aside className="w-56 border-r border-zinc-200 bg-zinc-50/70 text-zinc-800 flex flex-col shrink-0 select-none z-10">
      <div className="p-3 border-b border-zinc-200 flex items-center justify-between">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 font-mono">
          Database
        </span>
        <span className="text-[10px] bg-zinc-200/70 text-zinc-600 px-1.5 py-0.5 rounded font-mono border border-zinc-300/50">
          {tables.length} tables
        </span>
      </div>

      <div className="flex-1 overflow-y-auto p-2 space-y-1">
        <div className="text-[10px] font-medium text-zinc-400 px-2 py-1 uppercase tracking-wider">
          Schema Tables
        </div>

        {tables.map((table) => {
          const isOnCanvas = canvasTables.includes(table.name)
          return (
            <div
              key={table.name}
              onClick={() => onToggleTable(table.name)}
              title={isOnCanvas ? `Remove ${table.name} from canvas` : `Add ${table.name} to canvas`}
              className={`group flex items-center justify-between px-2.5 py-1.5 rounded text-xs cursor-pointer transition-colors ${
                isOnCanvas
                  ? "bg-zinc-200/80 text-zinc-900 font-medium border border-zinc-300/80 shadow-2xs"
                  : "text-zinc-700 hover:bg-zinc-200/60 hover:text-zinc-900"
              }`}
            >
              <div className="flex items-center gap-2 overflow-hidden">
                <Table className="w-3.5 h-3.5 text-zinc-500 group-hover:text-zinc-800 shrink-0 transition-colors" />
                <span className="truncate">{table.name}</span>
              </div>

              <div className="flex items-center gap-1.5">
                <span className="text-[10px] text-zinc-400 font-mono">
                  {table.columns.length}
                </span>
                {isOnCanvas ? (
                  /* Show an X to indicate clicking will remove the table */
                  <X className="w-3 h-3 text-zinc-400 group-hover:text-zinc-800 transition-colors" />
                ) : (
                  <Plus className="w-3 h-3 text-zinc-400 group-hover:text-zinc-800 transition-colors" />
                )}
              </div>
            </div>
          )
        })}
      </div>

      <div className="p-3 border-t border-zinc-200 text-[11px] text-zinc-500 leading-relaxed">
        Click to add or remove tables from the canvas.
      </div>
    </aside>
  )
}
