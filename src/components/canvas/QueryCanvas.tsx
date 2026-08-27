"use client"

import React, { useEffect, useRef, useState } from "react"
import { Editor, Tldraw, createShapeId, TLShapeId } from "tldraw"
import "tldraw/tldraw.css"
import { TableShapeUtil, ITableShape } from "./TableShapeUtil"
import { Table } from "@/types/database"
import { Query } from "@/lib/sql/types"

const customShapeUtils = [TableShapeUtil]

const DEFAULT_POSITIONS: Record<string, { x: number; y: number }> = {
  users: { x: 200, y: 150 },
  orders: { x: 550, y: 150 },
  products: { x: 200, y: 450 },
}

type QueryCanvasProps = {
  allTables: Table[]
  query: Query
  activeTableNames: string[]
  onToggleColumn: (tableName: string, columnName: string) => void
  onTablePlaced: (tableName: string) => void
  /** Called when a table shape is deleted from the canvas (e.g. via Delete key) */
  onTableRemoved: (tableName: string) => void
}

export function QueryCanvas({
  allTables,
  query,
  activeTableNames,
  onToggleColumn,
  onTablePlaced,
  onTableRemoved,
}: QueryCanvasProps) {
  const [editor, setEditor] = useState<Editor | null>(null)
  const mountedRef = useRef(false)

  // Keep a stable ref so the store listener doesn't need to re-subscribe on every render
  const onTableRemovedRef = useRef(onTableRemoved)
  onTableRemovedRef.current = onTableRemoved

  // Listen to custom column toggle events dispatched by TableShapeUtil
  useEffect(() => {
    const handleCustomToggle = (e: Event) => {
      const customEvent = e as CustomEvent<{ tableName: string; columnName: string }>
      if (customEvent.detail) {
        onToggleColumn(customEvent.detail.tableName, customEvent.detail.columnName)
      }
    }
    window.addEventListener("sql-draw:toggle-column", handleCustomToggle)
    return () => window.removeEventListener("sql-draw:toggle-column", handleCustomToggle)
  }, [onToggleColumn])

  // Subscribe to tldraw store changes to detect shape deletions
  useEffect(() => {
    if (!editor) return

    const unsubscribe = editor.store.listen(
      (entry) => {
        // Look for removed records that are table shapes
        for (const [id, record] of Object.entries(entry.changes.removed)) {
          if (
            record.typeName === "shape" &&
            (record as ITableShape).type === "table"
          ) {
            const tableShape = record as ITableShape
            onTableRemovedRef.current(tableShape.props.tableName)
          }
        }
      },
      { scope: "document" }
    )

    return unsubscribe
  }, [editor])

  // Sync canvas shapes when activeTableNames or query.selections change
  useEffect(() => {
    if (!editor) return

    // Remove shapes for tables no longer active
    editor.store.allRecords().forEach((record) => {
      if (record.typeName === "shape" && (record as ITableShape).type === "table") {
        const shape = record as ITableShape
        const shapeId = shape.id as TLShapeId
        if (!activeTableNames.includes(shape.props.tableName)) {
          // Guard: only delete if still present (avoids infinite loop with store listener)
          if (editor.getShape(shapeId)) {
            editor.deleteShape(shapeId)
          }
        }
      }
    })

    // Add / update shapes for active tables
    activeTableNames.forEach((tableName, index) => {
      const shapeId = createShapeId(`table-${tableName}`)
      const existingShape = editor.getShape<ITableShape>(shapeId)
      const schemaTable = allTables.find((t) => t.name === tableName)
      if (!schemaTable) return

      const selectedColsForTable = query.selections
        .filter((s) => s.table === tableName)
        .map((s) => s.column)

      const shapeHeight = 48 + schemaTable.columns.length * 30

      if (existingShape) {
        if (
          JSON.stringify(existingShape.props.selectedColumns) !==
          JSON.stringify(selectedColsForTable)
        ) {
          editor.updateShape<ITableShape>({
            id: shapeId,
            type: "table",
            props: { ...existingShape.props, selectedColumns: selectedColsForTable },
          })
        }
      } else {
        const pos = DEFAULT_POSITIONS[tableName] ?? {
          x: 200 + index * 60,
          y: 150 + index * 60,
        }
        editor.createShape<ITableShape>({
          id: shapeId,
          type: "table",
          x: pos.x,
          y: pos.y,
          props: {
            w: 260,
            h: shapeHeight,
            tableName: schemaTable.name,
            columns: schemaTable.columns,
            selectedColumns: selectedColsForTable,
          },
        })
      }
    })
  }, [editor, activeTableNames, query.selections, allTables])

  const handleMount = (mountedEditor: Editor) => {
    setEditor(mountedEditor)
    if (!mountedRef.current) {
      mountedRef.current = true
      if (query.from && !activeTableNames.includes(query.from)) {
        onTablePlaced(query.from)
      }
    }
  }

  return (
    <div className="w-full h-full relative bg-white">
      <Tldraw shapeUtils={customShapeUtils} onMount={handleMount} />
    </div>
  )
}
