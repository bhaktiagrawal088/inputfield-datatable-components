import React, { useState } from "react";

export interface Column<T> {
  key: string;
  title: string;
  dataIndex: keyof T;
  sortable?: boolean;
}

export interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  loading?: boolean;
  selectable?: boolean;
  onRowSelect?: (selectedRows: T[]) => void;
}

export function DataTable<T>({
  data,
  columns,
  loading = false,
  selectable = false,
  onRowSelect,
}: DataTableProps<T>) {
  const [selectedRows, setSelectedRows] = useState<T[]>([]);
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortAsc, setSortAsc] = useState(true);

  const handleSort = (key: string) => {
    setSortAsc(sortKey === key ? !sortAsc : true);
    setSortKey(key);
  };

  const sortedData = React.useMemo(() => {
    if (!sortKey) return data;
    return [...data].sort((a, b) => {
      const aVal = a[sortKey as keyof T];
      const bVal = b[sortKey as keyof T];
      if (aVal === bVal) return 0;
      if (sortAsc) return aVal > bVal ? 1 : -1;
      return aVal < bVal ? 1 : -1;
    });
  }, [data, sortKey, sortAsc]);

  const handleSelectRow = (row: T) => {
    let updated: T[];
    if (selectedRows.includes(row)) {
      updated = selectedRows.filter((r) => r !== row);
    } else {
      updated = [...selectedRows, row];
    }
    setSelectedRows(updated);
    onRowSelect?.(updated);
  };

  if (loading) {
    return <div className="p-4 text-center">Loading...</div>;
  }

  if (!data.length) {
    return <div className="p-4 text-center">No data available.</div>;
  }

  return (
    <table className="min-w-full border border-gray-200 rounded">
      <thead>
        <tr>
          {selectable && <th></th>}
          {columns.map((col) => (
            <th
              key={col.key}
              className="px-4 py-2 text-left cursor-pointer"
              onClick={() => col.sortable && handleSort(col.key)}
              aria-sort={sortKey === col.key ? (sortAsc ? "ascending" : "descending") : undefined}
            >
              {col.title}
              {col.sortable && (
                <span className="ml-1">{sortKey === col.key ? (sortAsc ? "▲" : "▼") : ""}</span>
              )}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {sortedData.map((row, idx) => (
          <tr key={idx} className="hover:bg-gray-50">
            {selectable && (
              <td>
                <input
                  type="checkbox"
                  checked={selectedRows.includes(row)}
                  onChange={() => handleSelectRow(row)}
                  aria-label="Select row"
                />
              </td>
            )}
            {columns.map((col) => (
              <td key={col.key} className="px-4 py-2">
                {String(row[col.dataIndex])}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}