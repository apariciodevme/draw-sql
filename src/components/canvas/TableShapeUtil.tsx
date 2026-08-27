"use client"

import React from "react"
import { BaseBoxShapeUtil, HTMLContainer, RecordProps, T, TLBaseShape } from "tldraw"
import { Column } from "@/types/database"
import { Check, Key, Table as TableIcon } from "lucide-react"

export type ITableShapeProps = {
  w: number
  h: number
  tableName: string
  columns: Column[]
  selectedColumns: string[]
}

declare module "@tldraw/tlschema" {
  interface TLGlobalShapePropsMap {
    table: ITableShapeProps
  }
}

export type ITableShape = TLBaseShape<"table", ITableShapeProps>

export class TableShapeUtil extends BaseBoxShapeUtil<ITableShape> {
  static override type = "table" as const

  static override props: RecordProps<ITableShape> = {
    w: T.number,
    h: T.number,
    tableName: T.string,
    columns: T.jsonValue as any,
    selectedColumns: T.jsonValue as any,
  }

  getDefaultProps(): ITableShape["props"] {
    return {
      w: 260,
      h: 200,
      tableName: "",
      columns: [],
      selectedColumns: [],
    }
  }

  getIndicatorPath(shape: ITableShape) {
    const path = new Path2D()
    path.roundRect(0, 0, shape.props.w, shape.props.h, 6)
    return path
  }

  component(shape: ITableShape) {
    const { tableName, columns = [], selectedColumns = [] } = shape.props

    const handleToggleColumn = (e: React.MouseEvent | React.PointerEvent, columnName: string) => {
      e.stopPropagation()
      window.dispatchEvent(
        new CustomEvent("sql-draw:toggle-column", {
          detail: { tableName, columnName },
        })
      )
    }

    return (
      <HTMLContainer
        style={{
          width: shape.props.w,
          height: shape.props.h,
          pointerEvents: "all",
        }}
        className="rounded-md overflow-hidden bg-white border border-zinc-300 shadow-md select-none flex flex-col"
      >
        {/* Table Header - Notion Style */}
        <div className="h-9 px-3 bg-zinc-100/90 border-b border-zinc-200 flex items-center justify-between font-mono shrink-0">
          <div className="flex items-center gap-2 font-medium text-xs text-zinc-900">
            <TableIcon className="w-3.5 h-3.5 text-zinc-700" />
            <span>{tableName}</span>
          </div>
          <span className="text-[10px] text-zinc-500 bg-white px-1.5 py-0.5 rounded border border-zinc-200">
            {columns.length} cols
          </span>
        </div>

        {/* Columns List */}
        <div className="flex-1 overflow-y-auto divide-y divide-zinc-100 bg-white">
          {columns.map((col) => {
            const isSelected = selectedColumns.includes(col.name)

            return (
              <div
                key={col.name}
                onPointerDown={(e) => e.stopPropagation()}
                onClick={(e) => handleToggleColumn(e, col.name)}
                className={`flex items-center justify-between px-3 py-1.5 text-xs transition-colors cursor-pointer ${
                  isSelected
                    ? "bg-zinc-100/80 text-zinc-900 font-medium"
                    : "text-zinc-700 hover:bg-zinc-50 hover:text-zinc-900"
                }`}
              >
                <div className="flex items-center gap-2 overflow-hidden">
                  {/* Selection Checkbox */}
                  <div
                    className={`w-3.5 h-3.5 rounded flex items-center justify-center border transition-colors shrink-0 ${
                      isSelected
                        ? "bg-zinc-900 border-zinc-900 text-white"
                        : "border-zinc-300 bg-white"
                    }`}
                  >
                    {isSelected && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                  </div>

                  {/* Primary Key indicator */}
                  {col.primaryKey ? (
                    <span title="Primary Key">
                      <Key className="w-3 h-3 text-zinc-600 shrink-0" />
                    </span>
                  ) : (
                    <div className="w-3" />
                  )}

                  {/* Column Name */}
                  <span className="font-mono truncate">{col.name}</span>
                </div>

                {/* Column Type */}
                <span
                  className={`text-[10px] font-mono shrink-0 ml-2 ${
                    isSelected ? "text-zinc-800" : "text-zinc-400"
                  }`}
                >
                  {col.type}
                </span>
              </div>
            )
          })}
        </div>
      </HTMLContainer>
    )
  }

  indicator(shape: ITableShape) {
    return <rect width={shape.props.w} height={shape.props.h} rx={6} ry={6} />
  }
}
