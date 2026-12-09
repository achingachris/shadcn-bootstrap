"use client";

import { useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

const orders = [
  {
    id: "ACM-48291",
    date: "Mar 9, 2026",
    status: "Shipped",
    total: "$194.00",
    items: "Linen overshirt, Canvas tote",
  },
  {
    id: "ACM-47102",
    date: "Feb 2, 2026",
    status: "Delivered",
    total: "$86.00",
    items: "Merino crew",
  },
  {
    id: "ACM-46011",
    date: "Jan 14, 2026",
    status: "Canceled",
    total: "$42.00",
    items: "Canvas tote",
  },
];

function statusVariant(status: string) {
  if (status === "Delivered") return "default" as const;
  if (status === "Shipped") return "secondary" as const;
  return "outline" as const;
}

export default function Page() {
  const [reordered, setReordered] = useState<string | null>(null);

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style={{ maxWidth: "40rem" }}>
      <header className="border-bottom pb-4">
        <p className="fg-3 small mb-1">Account</p>
        <h1 className="h2 mb-0" style={{ letterSpacing: "-0.04em" }}>
          Orders
        </h1>
      </header>

      <ul className="list-unstyled d-flex flex-column gap-0 mb-0">
        {orders.map((order, index) => (
          <li key={order.id}>
            {index > 0 ? <Separator className="my-4" /> : null}
            <article className="d-flex flex-column gap-2">
              <div className="d-flex flex-wrap align-items-center justify-content-between gap-2">
                <div>
                  <p className="mb-0 fw-medium">{order.id}</p>
                  <p className="fg-3 small mb-0">{order.date}</p>
                </div>
                <Badge variant={statusVariant(order.status)}>{order.status}</Badge>
              </div>
              <p className="mb-0">{order.items}</p>
              <p className="mb-0" style={{ fontVariantNumeric: "tabular-nums" }}>
                {order.total}
              </p>
              <div className="d-flex flex-wrap gap-2">
                <Button asChild variant="outline" size="sm">
                  <a href="#">View detail</a>
                </Button>
                {order.status !== "Canceled" ? (
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    onClick={() => setReordered(order.id)}
                  >
                    {reordered === order.id ? "Added to cart" : "Reorder"}
                  </Button>
                ) : null}
              </div>
            </article>
          </li>
        ))}
      </ul>
    </main>
  );
}
