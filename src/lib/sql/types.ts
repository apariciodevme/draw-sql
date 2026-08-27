export type Selection = {
  table: string
  column: string
}

export type Join = {
  type: "INNER" | "LEFT" | "RIGHT"
  leftTable: string
  leftColumn: string
  rightTable: string
  rightColumn: string
}

export type Filter = {
  table: string
  column: string
  operator: "=" | "!=" | ">" | "<" | ">=" | "<="
  value: string
}

export type Query = {
  from: string
  selections: Selection[]
  joins: Join[]
  filters: Filter[]
  limit?: number
}

export const initialQuery: Query = {
  from: "users",
  selections: [
    {
      table: "users",
      column: "name",
    },
  ],
  joins: [],
  filters: [],
}
