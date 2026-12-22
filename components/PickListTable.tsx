"use client";

import { buildPickList } from "../lib/pick-list";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";

interface PickListTableProps {
  orders: Array<{
    cartItems: Array<{
      quantity: number;
      name: string;
      options: string;
      pricePerUnit: string | number;
    }>;
    prepared: boolean;
    status: string;
  }>;
}

export default function PickListTable({ orders }: PickListTableProps) {
  const pickList = buildPickList(orders);

  const hasUploaded = orders.some((o) => o.status === "uploaded");

  if (pickList.length === 0) {
    if (!hasUploaded) {
      return (
        <div className="p-8 text-center text-muted-foreground">
          No products to prepare yet.
        </div>
      );
    }
    return (
      <div className="p-8 text-center text-muted-foreground">
        All products prepared.
      </div>
    );
  }
  return (
    <Table>
      <TableHeader className="sticky top-0 z-10 border-b bg-surface-variant/50 backdrop-blur">
        <TableRow>
          <TableHead className="p-3 text-label-medium uppercase tracking-wider">
            name
          </TableHead>
          <TableHead className="p-3 text-label-medium uppercase tracking-wider">
            options
          </TableHead>
          <TableHead className="p-3 text-center text-label-medium uppercase tracking-wider w-[60px]">
            nb
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {pickList.map((item, index) => (
          <TableRow
            key={index}
            className="border-b border-border hover:bg-surface-variant transition-colors duration-150"
          >
            <TableCell className="p-3 text-sm font-medium">
              {item.name}
            </TableCell>
            <TableCell className="p-3 text-sm">
              {item.options || item.pricePerUnit || "—"}
            </TableCell>
            <TableCell className="p-3 text-center">
              <div className="flex items-center justify-center gap-1">
                {item.prepared > 0 && (
                  <div className="text-[10px] text-green-700 font-semibold">
                    {item.prepared}
                  </div>
                )}
                {item.prepared > 0 && item.unprepared > 0 && (
                  <div className="text-[10px] text-muted-foreground font-semibold">
                    /
                  </div>
                )}
                {item.unprepared > 0 && (
                  <div className="text-[10px] text-red-700 font-semibold">
                    {item.unprepared}
                  </div>
                )}
              </div>
              <div className="font-mono text-sm text-foreground border-t border-border mt-1 pt-1">
                {item.total}
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
