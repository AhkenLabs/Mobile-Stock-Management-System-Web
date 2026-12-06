"use client";

import React, { useMemo, useState } from "react";

export interface Columnsprops {
  Header: string;
}

export interface Rowprops {
  id: string;
  data: React.ReactNode[]; // Supports strings, numbers, or JSX icons/buttons
}

interface Tableprops {
  columns: Columnsprops[];
  rows: Rowprops[];
  className?: string;
  searchQuery?: string;
  onSearchChange?: (value: string) => void;
}

const MAX_TABLE_ROWS = 13;

function getNodeText(node: React.ReactNode): string {
  if (node === null || node === undefined || typeof node === "boolean") return "";
  if (typeof node === "string" || typeof node === "number") return node.toString();
  if (Array.isArray(node)) return node.map(getNodeText).join(" ");
  if (React.isValidElement<{ children?: React.ReactNode }>(node)) {
    return getNodeText(node.props.children);
  }
  return "";
}

function Table({
  searchQuery: externalQuery,
  onSearchChange,
  columns,
  rows,
  className = "",
}: Tableprops) {
  const [internalQuery, setInternalQuery] = useState("");
  const activeQuery = externalQuery ?? internalQuery;

  const filteredRows = useMemo(() => {
    const query = activeQuery.trim().toLowerCase();
    if (!query) return rows;

    return rows.filter((row) =>
      row.data.map(getNodeText).join(" ").toLowerCase().includes(query)
    );
  }, [rows, activeQuery]);

  const visibleRows = filteredRows.slice(0, MAX_TABLE_ROWS);

  function handleInputChange(value: string) {
    setInternalQuery(value);
    onSearchChange?.(value);
  }

  return (
    <div
      className={`max-w-[1540px] flex flex-col gap-2 w-full h-full max-h-170.25 overflow-auto rounded-[50px] border border-[#6155F5]/50 bg-white pt-2 opacity-100 ${className}`}
    >
      {/* Search bar */}
      <div className="ml-4 flex h-12 w-full max-w-183 items-center gap-2 rounded-[15px] border border-[#000000]/18 bg-[#FFFFFF] px-3">
        <img className="h-5 w-5" src="/Search.png" alt="search" />
        <input
          className="w-full bg-transparent text-[16px] text-[#050135] outline-none"
          type="text"
          placeholder="Search Products"
          value={activeQuery}
          onChange={(e) => handleInputChange(e.target.value)}
        />
      </div>

      <table className="h-auto w-full items-center justify-center">
        <thead className="sticky top-0 z-10 bg-[#6155F524] text-[#6155F5] text-[16px] font-medium text-center border-y border-[#6155F50D]">
          <tr>
            {columns.map((column, columnIndex) => (
              <th key={columnIndex} className="whitespace-nowrap">
                {column.Header}
              </th>
            ))}
          </tr>
        </thead>

        <tbody className="divide-y divide-slate-100 text-m text-slate-800 text-center">
          {visibleRows.length > 0 ? (
            visibleRows.map((row) => (
              <tr
                key={row.id}
                className="transition-colors hover:bg-slate-50/80"
              >
                {columns.map((col, cellIndex) => (
                  <td key={cellIndex} className="px-6 py-3.5 whitespace-nowrap">
                    {row.data[cellIndex] ?? null}
                  </td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={columns.length} className="py-8 text-slate-500">
                No matching products found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Table;