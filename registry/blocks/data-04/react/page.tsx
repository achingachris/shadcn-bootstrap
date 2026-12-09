"use client";

import { useState } from "react";

import { Input } from "@/components/ui/input";

const cols = ["A", "B", "C", "D"] as const;
const rowHeaders = ["Item", "Q1 ($)", "Q2 ($)", "Q3 ($)"];

const initialGrid = [
  ["Compute", "14200", "15800", "16400"],
  ["Storage", "4800", "5100", "5600"],
  ["Bandwidth", "3100", "3450", "3900"],
  ["Observability", "2400", "2400", "2750"],
];

export default function Page() {
  const [grid, setGrid] = useState(initialGrid);
  const [active, setActive] = useState<{ r: number; c: number }>({ r: 0, c: 1 });

  const updateCell = (r: number, c: number, value: string) => {
    setGrid((prev) => prev.map((row, ri) => (ri === r ? row.map((cell, ci) => (ci === c ? value : cell)) : row)));
  };

  const colSum = (c: number) => grid.reduce((sum, row) => sum + (Number(row[c]) || 0), 0);
  const rowSum = (r: number) => [1, 2, 3].reduce((sum, c) => sum + (Number(grid[r][c]) || 0), 0);

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style={{ maxWidth: "66rem" }}>
      <header className="d-flex flex-wrap align-items-end justify-content-between gap-2">
        <div>
          <p className="fg-3 small mb-1">Infrastructure forecast</p>
          <h1 className="h2 mb-0" style={{ letterSpacing: "-0.04em" }}>
            Spreadsheet grid
          </h1>
        </div>
        <div className="d-flex align-items-center gap-2 border px-3 py-1 small font-monospace" style={{ borderRadius: "var(--radius)" }}>
          <span className="fg-3">
            {cols[active.c]}
            {active.r + 1}
          </span>
          <span className="border-start ps-2">{grid[active.r][active.c]}</span>
        </div>
      </header>

      <div className="border overflow-x-auto" style={{ borderRadius: "var(--radius)" }}>
        <table className="table table-bordered mb-0">
          <thead>
            <tr className="bg-1 small fg-3">
              <th scope="col" style={{ width: "2.5rem" }} className="text-center font-monospace">
                #
              </th>
              {rowHeaders.map((label, i) => (
                <th key={label} scope="col">
                  <span className="font-monospace me-2">{cols[i]}</span>
                  {label}
                </th>
              ))}
              <th scope="col" className="text-end font-monospace">
                E · Total
              </th>
            </tr>
          </thead>
          <tbody>
            {grid.map((row, r) => (
              <tr key={r}>
                <th scope="row" className="text-center font-monospace small fg-3 bg-1 align-middle">
                  {r + 1}
                </th>
                {row.map((cell, c) => (
                  <td key={c} className="p-1">
                    <Input
                      value={cell}
                      onFocus={() => setActive({ r, c })}
                      onChange={(e) => updateCell(r, c, e.target.value)}
                      aria-label={`Cell ${cols[c]}${r + 1}`}
                      className={`border-0 shadow-none ${c > 0 ? "text-end font-monospace" : "fw-medium"}`}
                    />
                  </td>
                ))}
                <td className="text-end font-monospace align-middle fw-medium bg-1">
                  ${rowSum(r).toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="bg-1 fw-semibold">
              <td className="text-center font-monospace small fg-3">Σ</td>
              <td>Subtotal</td>
              {[1, 2, 3].map((c) => (
                <td key={c} className="text-end font-monospace">
                  ${colSum(c).toLocaleString()}
                </td>
              ))}
              <td className="text-end font-monospace">
                ${(colSum(1) + colSum(2) + colSum(3)).toLocaleString()}
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
    </main>
  );
}
