export type Column = {
  name: string
  type: string
  primaryKey?: boolean
  nullable?: boolean
}

export type Table = {
  name: string
  columns: Column[]
}
