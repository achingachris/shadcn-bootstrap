"use client";

import { useState } from "react";
import { ShoppingBag, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Image } from "@/components/ui/image";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

type Line = { id: string; name: string; meta: string; price: number; qty: number };

const seed: Line[] = [
  { id: "1", name: "Linen overshirt", meta: "Sand · M", price: 128, qty: 1 },
  { id: "2", name: "Canvas tote", meta: "Natural", price: 42, qty: 2 },
];

function formatPrice(value: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);
}

export default function Page() {
  const [lines, setLines] = useState(seed);
  const subtotal = lines.reduce((sum, line) => sum + line.price * line.qty, 0);
  const count = lines.reduce((sum, line) => sum + line.qty, 0);

  return (
    <main className="p-4 md:p-7 mx-auto" style={{ maxWidth: "40rem" }}>
      <h1 className="visually-hidden">Shop</h1>
      <header className="d-flex align-items-center justify-content-between border-bottom pb-3 mb-4">
        <span className="fw-semibold">Acme</span>
        <Sheet id="cart-drawer">
          <SheetTrigger asChild>
            <Button type="button" variant="outline" size="sm" aria-label={`Open cart, ${count} items`}>
              <ShoppingBag size={16} aria-hidden="true" />
              Cart ({count})
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="d-flex flex-column">
            <SheetHeader>
              <SheetTitle>Your cart</SheetTitle>
              <SheetDescription>
                {count === 0 ? "No items yet." : `${count} item${count === 1 ? "" : "s"}`}
              </SheetDescription>
            </SheetHeader>

            <div className="flex-grow-1 overflow-y-auto d-flex flex-column gap-3 py-3">
              {lines.length === 0 ? (
                <p className="fg-3 mb-0">Your cart is empty.</p>
              ) : (
                lines.map((line) => (
                  <div key={line.id} className="d-flex gap-3">
                    <div className="ratio-1x1 position-relative overflow-hidden d-block border flex-shrink-0" style={{ inlineSize: "4.5rem" }}>
                      <Image src="/placeholder.svg" alt="" className="object-fit-cover position-absolute top-0 start-0 w-100 h-100" />
                    </div>
                    <div className="flex-grow-1 min-w-0">
                      <p className="mb-0 fw-medium text-truncate">{line.name}</p>
                      <p className="fg-3 small mb-1">{line.meta}</p>
                      <p className="small mb-0" style={{ fontVariantNumeric: "tabular-nums" }}>
                        {formatPrice(line.price)} · Qty {line.qty}
                      </p>
                    </div>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      aria-label={`Remove ${line.name}`}
                      onClick={() => setLines((prev) => prev.filter((item) => item.id !== line.id))}
                    >
                      <Trash2 size={14} aria-hidden="true" />
                    </Button>
                  </div>
                ))
              )}
            </div>

            <Separator />
            <div className="d-flex justify-content-between py-3" style={{ fontVariantNumeric: "tabular-nums" }}>
              <span>Subtotal</span>
              <span className="fw-medium">{formatPrice(subtotal)}</span>
            </div>
            <SheetFooter className="d-flex flex-column gap-2">
              {lines.length > 0 ? (
                <Button asChild>
                  <a href="#">Checkout</a>
                </Button>
              ) : (
                <Button type="button" disabled>
                  Checkout
                </Button>
              )}
              <SheetClose asChild>
                <Button type="button" variant="outline">
                  Continue shopping
                </Button>
              </SheetClose>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      </header>
      <p className="fg-3 mb-0">Open the cart from the header to review line items and the subtotal.</p>
    </main>
  );
}
