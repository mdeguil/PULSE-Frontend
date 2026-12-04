import type { ReactNode } from 'react'

export interface Column<T> {
  header: string
  render: (row: T) => ReactNode
  align?: 'left' | 'right'
  width?: string
}

interface DataTableProps<T> {
  caption: string
  columns: Column<T>[]
  rows: T[]
  getRowKey: (row: T) => string
}

export default function DataTable<T>({ caption, columns, rows, getRowKey }: DataTableProps<T>) {
  return (
    <div className="overflow-x-auto bg-white shadow-card">
      <table className="w-full border-collapse text-left">
        <caption className="sr-only">{caption}</caption>
        <thead className="bg-page">
          <tr>
            {columns.map((column) => (
              <th
                key={column.header}
                scope="col"
                style={{ width: column.width }}
                className={`h-[46px] px-5 text-[13px] font-semibold text-ink-muted ${column.align === 'right' ? 'text-right' : ''}`}
              >
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={getRowKey(row)} className="border-t border-line/70">
              {columns.map((column) => (
                <td key={column.header} className={`h-[65px] px-5 text-[14px] text-ink-soft ${column.align === 'right' ? 'text-right' : ''}`}>
                  {column.render(row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
