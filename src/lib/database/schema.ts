import { Table } from "@/types/database"

export const mockTables: Table[] = [
  {
    name: "users",
    columns: [
      { name: "id", type: "integer", primaryKey: true },
      { name: "name", type: "varchar" },
      { name: "email", type: "varchar" },
      { name: "created_at", type: "timestamp" },
    ],
  },
  {
    name: "orders",
    columns: [
      { name: "id", type: "integer", primaryKey: true },
      { name: "user_id", type: "integer" },
      { name: "total", type: "decimal" },
      { name: "created_at", type: "timestamp" },
    ],
  },
  {
    name: "products",
    columns: [
      { name: "id", type: "integer", primaryKey: true },
      { name: "name", type: "varchar" },
      { name: "price", type: "decimal" },
    ],
  },
]

export function getTableByName(name: string): Table | undefined {
  return mockTables.find((table) => table.name === name)
}
