"use client";

import { useState } from "react";
import { ShoppingBag, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Col, Row } from "@/components/ui/grid";
import { Image } from "@/components/ui/image";

type Item = { id: string; name: string; price: string; meta: string };

const seed: Item[] = [
  { id: "1", name: "Wool overcoat", price: "$320", meta: "Charcoal" },
  { id: "2", name: "Pleated skirt", price: "$110", meta: "Ink" },
  { id: "3", name: "Leather belt", price: "$54", meta: "Black" },
  { id: "4", name: "Ribbed tank", price: "$36", meta: "White" },
];

export default function Page() {
  const [items, setItems] = useState(seed);
  const [moved, setMoved] = useState<string | null>(null);

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-5" style={{ maxWidth: "64rem" }}>
      <header className="border-bottom pb-4">
        <p className="fg-3 small mb-1">Saved</p>
        <h1 className="h2 mb-1" style={{ letterSpacing: "-0.04em" }}>
          Wishlist
        </h1>
        <p className="fg-3 mb-0" style={{ fontVariantNumeric: "tabular-nums" }}>
          {items.length} item{items.length === 1 ? "" : "s"}
        </p>
        <p className="visually-hidden" role="status">
          {moved ? `${moved} moved to cart` : ""}
        </p>
      </header>

      {items.length === 0 ? (
        <div className="d-flex flex-column gap-3">
          <p className="mb-0">Nothing saved yet.</p>
          <Button asChild className="align-self-start">
            <a href="#">Browse products</a>
          </Button>
        </div>
      ) : (
        <Row cols={{ base: 1, md: 2 }} gutter={4}>
          {items.map((item) => (
            <Col key={item.id}>
              <article className="d-flex gap-3 border p-3 h-100">
                <div className="ratio-1x1 position-relative overflow-hidden d-block border flex-shrink-0" style={{ inlineSize: "6rem" }}>
                  <Image src="/placeholder.svg" alt="" className="object-fit-cover position-absolute top-0 start-0 w-100 h-100" />
                </div>
                <div className="d-flex flex-column gap-2 flex-grow-1 min-w-0">
                  <div>
                    <p className="mb-0 fw-medium text-truncate">{item.name}</p>
                    <p className="fg-3 small mb-0">{item.meta}</p>
                    <p className="mb-0 mt-1" style={{ fontVariantNumeric: "tabular-nums" }}>
                      {item.price}
                    </p>
                  </div>
                  <div className="d-flex flex-wrap gap-2 mt-auto">
                    <Button
                      type="button"
                      size="sm"
                      onClick={() => {
                        setMoved(item.name);
                        setItems((prev) => prev.filter((row) => row.id !== item.id));
                      }}
                    >
                      <ShoppingBag size={14} aria-hidden="true" />
                      Move to cart
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant="ghost"
                      aria-label={`Remove ${item.name}`}
                      onClick={() => setItems((prev) => prev.filter((row) => row.id !== item.id))}
                    >
                      <Trash2 size={14} aria-hidden="true" />
                    </Button>
                  </div>
                </div>
              </article>
            </Col>
          ))}
        </Row>
      )}
    </main>
  );
}
