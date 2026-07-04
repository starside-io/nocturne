"use client";

import { ReactNode, useMemo, useState } from "react";
import { cn } from "./cn";

export interface TableColumn<T> {
  key: string;
  header: string;
  num?: boolean;
  sortable?: boolean;
  render?: (row: T) => ReactNode;
  sortValue?: (row: T) => string | number;
}

export interface TableProps<T> {
  columns: TableColumn<T>[];
  data: T[];
  rowKey: (row: T) => string;
  striped?: boolean;
  sticky?: boolean;
  className?: string;
}

type SortState = { key: string; dir: "asc" | "desc" } | null;

/** Data table with client-side sorting. Renders the framework-agnostic `.noct-table` classes. */
export function Table<T>({ columns, data, rowKey, striped, sticky, className }: TableProps<T>) {
  const [sort, setSort] = useState<SortState>(null);

  const sorted = useMemo(() => {
    if (!sort) return data;
    const column = columns.find((c) => c.key === sort.key);
    if (!column) return data;
    const value = column.sortValue ?? ((row: T) => (row as any)[column.key]);
    const copy = [...data];
    copy.sort((a, b) => {
      const va = value(a);
      const vb = value(b);
      if (va < vb) return sort.dir === "asc" ? -1 : 1;
      if (va > vb) return sort.dir === "asc" ? 1 : -1;
      return 0;
    });
    return copy;
  }, [data, sort, columns]);

  const cycleSort = (key: string) => {
    setSort((prev) => {
      if (!prev || prev.key !== key) return { key, dir: "asc" };
      if (prev.dir === "asc") return { key, dir: "desc" };
      return null;
    });
  };

  return (
    <table
      className={cn(
        "noct-table",
        striped && "noct-table--striped",
        sticky && "noct-table--sticky",
        className,
      )}
    >
      <thead>
        <tr>
          {columns.map((column) => {
            const active = sort?.key === column.key;
            const ariaSort = active ? (sort!.dir === "asc" ? "ascending" : "descending") : undefined;
            return (
              <th
                key={column.key}
                className={cn(column.num && "noct-table__cell--num")}
                aria-sort={ariaSort}
              >
                {column.sortable ? (
                  <button
                    type="button"
                    className="noct-table__sort"
                    onClick={() => cycleSort(column.key)}
                  >
                    {column.header}
                  </button>
                ) : (
                  column.header
                )}
              </th>
            );
          })}
        </tr>
      </thead>
      <tbody>
        {sorted.map((row) => (
          <tr key={rowKey(row)}>
            {columns.map((column) => (
              <td key={column.key} className={cn(column.num && "noct-table__cell--num")}>
                {column.render ? column.render(row) : (row as any)[column.key]}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
