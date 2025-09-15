"use client";
import * as React from "react";
import { ColumnDef, flexRender, getCoreRowModel, useReactTable } from "@tanstack/react-table";
import type { Subscription } from "@subscriptions/shared";

const columns: ColumnDef<Subscription>[] = [
  { accessorKey: "service", header: "Service" },
  { accessorKey: "billingCycle", header: "Cycle" },
  { accessorKey: "price", header: "Price" },
  { accessorKey: "currency", header: "Currency" },
];

const demo: Subscription[] = [
  { id: crypto.randomUUID(), service: "Netflix", price: 15.99, currency: "USD", billingCycle: "monthly", startDate: "2024-01-01", nextRenewalDate: "2024-02-01" }
];

export default function Page() {
  const table = useReactTable({ data: demo, columns, getCoreRowModel: getCoreRowModel() });
  return (
    <div>
      <h2 className="text-xl mb-4">My Subscriptions</h2>
      <table className="w-full border">
        <thead>
          {table.getHeaderGroups().map(hg => (
            <tr key={hg.id}>
              {hg.headers.map(h => (
                <th key={h.id} className="border p-2 text-left">
                  {h.isPlaceholder ? null : flexRender(h.column.columnDef.header, h.getContext())}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.map(r => (
            <tr key={r.id}>
              {r.getVisibleCells().map(c => (
                <td key={c.id} className="border p-2">
                  {flexRender(c.column.columnDef.cell, c.getContext())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
