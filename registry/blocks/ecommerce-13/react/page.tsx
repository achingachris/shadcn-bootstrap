"use client";

import { useState } from "react";
import { Minus, Plus, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Col, Row } from "@/components/ui/grid";
import { Separator } from "@/components/ui/separator";
import { Image } from "@/components/ui/image";

type Line = { id: string; name: string; meta: string; price: number; qty: number };

const seed: Line[] = [
  { id: "1", name: "Merino crew", meta: "Ink · M", price: 86, qty: 1 },
  { id: "2", name: "Wide canvas pant", meta: "Stone · 32", price: 98, qty: 1 },
  { id: "3", name: "Leather belt", meta: "Black · 85cm", price: 54, qty: 1 },
];

function formatPrice(value: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);
}

export default function Page() {
  const [lines, setLines] = useState(seed);
  const subtotal = lines.reduce((sum, line) => sum + line.price * line.qty, 0);
  const shipping = subtotal >= 150 ? 0 : 12;
  const total = subtotal + shipping;

  const setQty = (id: string, qty: number) => {
    setLines((prev) => prev.map((line) => (line.id === id ? { ...line, qty: Math.max(1, qty) } : line)));
  };

  return (
    <main className="p-4 md:p-7 mx-auto" style={{ maxWidth: "68rem" }}>
      <header className="border-bottom pb-4 mb-5">
        <h1 className="h2 mb-1" style={{ letterSpacing: "-0.04em" }}>
          Cart
        </h1>
        <p className="fg-3 mb-0" style={{ fontVariantNumeric: "tabular-nums" }}>
          {lines.length} line{lines.length === 1 ? "" : "s"}
        </p>
      </header>

      {lines.length === 0 ? (
        <div className="d-flex flex-column gap-3">
          <p className="mb-0">Your cart is empty.</p>
          <Button asChild className="align-self-start">
            <a href="#">Continue shopping</a>
          </Button>
        </div>
      ) : (
        <Row gutter={6}>
          <Col span={12} lg={8}>
            <ul className="list-unstyled d-flex flex-column gap-4 mb-0">
              {lines.map((line) => (
                <li key={line.id} className="d-flex gap-3 border-bottom pb-4">
                  <div className="ratio-1x1 position-relative overflow-hidden d-block border flex-shrink-0" style={{ inlineSize: "6rem" }}>
                    <Image src="/placeholder.svg" alt="" className="object-fit-cover position-absolute top-0 start-0 w-100 h-100" />
                  </div>
                  <div className="flex-grow-1 min-w-0 d-flex flex-column gap-2">
                    <div className="d-flex justify-content-between gap-3">
                      <div className="min-w-0">
                        <p className="mb-0 fw-medium">{line.name}</p>
                        <p className="fg-3 small mb-0">{line.meta}</p>
                      </div>
                      <p className="mb-0" style={{ fontVariantNumeric: "tabular-nums" }}>
                        {formatPrice(line.price * line.qty)}
                      </p>
                    </div>
                    <div className="d-flex flex-wrap align-items-center gap-2">
                      <div className="d-inline-flex align-items-center border" role="group" aria-label={`Quantity for ${line.name}`}>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          aria-label="Decrease quantity"
                          onClick={() => setQty(line.id, line.qty - 1)}
                          disabled={line.qty <= 1}
                        >
                          <Minus size={14} aria-hidden="true" />
                        </Button>
                        <span className="px-2" style={{ fontVariantNumeric: "tabular-nums", minInlineSize: "1.5rem", textAlign: "center" }}>
                          {line.qty}
                        </span>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          aria-label="Increase quantity"
                          onClick={() => setQty(line.id, line.qty + 1)}
                        >
                          <Plus size={14} aria-hidden="true" />
                        </Button>
                      </div>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => setLines((prev) => prev.filter((item) => item.id !== line.id))}
                      >
                        <Trash2 size={14} aria-hidden="true" />
                        Remove
                      </Button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </Col>
          <Col span={12} lg={4}>
            <aside className="border p-4 d-flex flex-column gap-3 lg:sticky-top" style={{ top: "1.5rem" }}>
              <h2 className="h5 mb-0">Order summary</h2>
              <div className="d-flex justify-content-between" style={{ fontVariantNumeric: "tabular-nums" }}>
                <span className="fg-3">Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="d-flex justify-content-between" style={{ fontVariantNumeric: "tabular-nums" }}>
                <span className="fg-3">Shipping</span>
                <span>{shipping === 0 ? "Free" : formatPrice(shipping)}</span>
              </div>
              <Separator />
              <div className="d-flex justify-content-between fw-medium" style={{ fontVariantNumeric: "tabular-nums" }}>
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </div>
              <Button asChild>
                <a href="#">Checkout</a>
              </Button>
              <p className="fg-3 small mb-0">Free shipping on orders over $150.</p>
            </aside>
          </Col>
        </Row>
      )}
    </main>
  );
}
