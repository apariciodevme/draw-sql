import { Query } from "./types"

export function generateSQL(query: Query): string {
  if (!query.from && query.selections.length === 0) {
    return "-- Select a table or column to generate SQL"
  }

  const parts: string[] = []

  // SELECT clause
  if (query.selections.length > 0) {
    const columnsString = query.selections
      .map((sel) => `${sel.table}.${sel.column}`)
      .join(", ")
    parts.push(`SELECT ${columnsString}`)
  } else {
    parts.push("SELECT *")
  }

  // FROM clause
  if (query.from) {
    parts.push(`FROM ${query.from}`)
  }

  // JOIN clauses
  if (query.joins && query.joins.length > 0) {
    for (const join of query.joins) {
      parts.push(
        `${join.type} JOIN ${join.rightTable}\n  ON ${join.leftTable}.${join.leftColumn} = ${join.rightTable}.${join.rightColumn}`
      )
    }
  }

  // WHERE clause
  if (query.filters && query.filters.length > 0) {
    const filterStrings = query.filters.map(
      (f) => `${f.table}.${f.column} ${f.operator} ${f.value}`
    )
    parts.push(`WHERE ${filterStrings.join(" AND ")}`)
  }

  // LIMIT clause
  if (query.limit !== undefined) {
    parts.push(`LIMIT ${query.limit}`)
  }

  return parts.join("\n")
}
