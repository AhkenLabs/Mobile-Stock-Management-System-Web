import React from 'react'

export interface Columnsprops{
  Header : string;
}

export interface Rowprops{
  id: string
  data: React.ReactNode[]; // Supports strings, numbers, or JSX icons/buttons
}

interface Tableprops{
  columns : Columnsprops[]
  rows : Rowprops[]
  className?:string;
}
const MAX_TABLE_ROWS = 13;

function  Table ({columns,rows,className = ""}:Tableprops) {
  const visibleRows = rows.slice(0, MAX_TABLE_ROWS);
  return (
   <div
      className={`max-w-[1540px] w-full h-full max-h-170.25 overflow-auto rounded-[50px] border border-[#6155F5]/50 bg-white opacity-100 ${className}`}
    >
    <table className='h-auto w-full items-center justify-center'>
<thead className="sticky top-0 z-10 bg-[#6155F524] text-[#6155F5] text-[16px] font-medium  text-center border-y border-[#6155F50D]">
    <tr>
      {columns.map((column,columnIndex) =>(
        <th
        key={columnIndex}
        className={`whitespace-nowrap`}>
          {column.Header}
        </th>
      ))}
    </tr>
  </thead>

  <tbody className="divide-y divide-slate-100 text-m text-slate-800 text-center">
          {visibleRows.map((row) => (
            <tr key={row.id} className="transition-colors hover:bg-slate-50/80">
              {columns.map((col, cellIndex) => (
                <td
                  key={cellIndex}
                  className={`px-6 py-3.5 whitespace-nowrap`}
                >
                  {row.data[cellIndex] ?? null}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
    </table>
   </div>
    
  );
}

export default Table


