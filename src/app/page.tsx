"use client"

import React, { useMemo, useState } from "react"
import { Header } from "@/components/layout/Header"
import { DatabaseSidebar } from "@/components/database/DatabaseSidebar"
import { SqlPanel } from "@/components/layout/SqlPanel"
import { QueryCanvas } from "@/components/canvas/QueryCanvas"
import { mockTables } from "@/lib/database/schema"
import { initialQuery, Query, Selection } from "@/lib/sql/types"
import { generateSQL } from "@/lib/sql/generator"

export default function Home() {
  const [query, setQuery] = useState<Query>(initialQuery)
  const [canvasTables, setCanvasTables] = useState<string[]>(["users"])

  const sql = useMemo(() => generateSQL(query), [query])

  /** Remove a table from canvas state and clear its selections from the query */
  const handleRemoveTable = (tableName: string) => {
    setCanvasTables((prev) => prev.filter((t) => t !== tableName))
    setQuery((prevQuery) => {
      const updatedSelections = prevQuery.selections.filter(
        (s) => s.table !== tableName
      )
      const fromTable =
        prevQuery.from === tableName
          ? updatedSelections[0]?.table ?? ""
          : prevQuery.from
      return { ...prevQuery, from: fromTable, selections: updatedSelections }
    })
  }

  /** Toggle a table on/off the canvas from the sidebar */
  const handleToggleTable = (tableName: string) => {
    if (canvasTables.includes(tableName)) {
      handleRemoveTable(tableName)
    } else {
      setCanvasTables((prev) => [...prev, tableName])
    }
  }

  /** Toggle a column selection within the query model */
  const handleToggleColumn = (tableName: string, columnName: string) => {
    setQuery((prevQuery) => {
      const exists = prevQuery.selections.some(
        (s) => s.table === tableName && s.column === columnName
      )

      let updatedSelections: Selection[]
      if (exists) {
        updatedSelections = prevQuery.selections.filter(
          (s) => !(s.table === tableName && s.column === columnName)
        )
      } else {
        updatedSelections = [
          ...prevQuery.selections,
          { table: tableName, column: columnName },
        ]
      }

      let fromTable = prevQuery.from
      if (!fromTable && updatedSelections.length > 0) {
        fromTable = tableName
      } else if (
        updatedSelections.length > 0 &&
        !updatedSelections.some((s) => s.table === fromTable)
      ) {
        fromTable = updatedSelections[0].table
      }

      return {
        ...prevQuery,
        from: fromTable || tableName,
        selections: updatedSelections,
      }
    })

    // Ensure the table is on canvas when a column is selected
    if (!canvasTables.includes(tableName)) {
      setCanvasTables((prev) => [...prev, tableName])
    }
  }

  return (
    <div className="flex flex-col h-screen w-screen overflow-hidden bg-white">
      <Header />

      <div className="flex flex-1 overflow-hidden relative">
        <DatabaseSidebar
          tables={mockTables}
          canvasTables={canvasTables}
          onToggleTable={handleToggleTable}
        />

        <main className="flex-1 h-full relative overflow-hidden bg-white">
          <QueryCanvas
            allTables={mockTables}
            query={query}
            activeTableNames={canvasTables}
            onToggleColumn={handleToggleColumn}
            onTablePlaced={(tableName) => {
              if (!canvasTables.includes(tableName)) {
                setCanvasTables((prev) => [...prev, tableName])
              }
            }}
            onTableRemoved={handleRemoveTable}
          />
        </main>
      </div>

      <SqlPanel sql={sql} />
    </div>
  )
}
