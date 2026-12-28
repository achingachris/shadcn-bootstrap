"use client";

import { useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Col, Row } from "@/components/ui/grid";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Image } from "@/components/ui/image";

const related = [
  { id: "r1", name: "Merino crew", price: 86 },
  { id: "r2", name: "Wool scarf", price: 64 },
  { id: "r3", name: "Leather belt", price: 54 },
];

const bundle = [
  { id: "b1", name: "Boxy linen shirt", price: 128, locked: true },
  { id: "b2", name: "Wide canvas pant", price: 98, locked: false },
  { id: "b3", name: "Canvas tote", price: 42, locked: false },
];

function formatPrice(value: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);
}

export default function Page() {
  const [picked, setPicked] = useState<string[]>(["b1", "b2", "b3"]);

  const bundleTotal = useMemo(
    () => bundle.filter((item) => picked.includes(item.id)).reduce((sum, item) => sum + item.price, 0),
    [picked],
  );
  const displayTotal = picked.length === 3 ? 242 : bundleTotal;

  const toggle = (id: string, locked: boolean) => {
    if (locked) return;
    setPicked((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-5" style={{ maxWidth: "64rem" }}>
      <section className="d-flex flex-column gap-4">
        <header>
          <p className="fg-3 small mb-1">Complete the look</p>
          <h1 className="h3 mb-0" style={{ letterSpacing: "-0.03em" }}>
            Bundle and save
          </h1>
        </header>

        <div className="border p-4 d-flex flex-column gap-3">
          {bundle.map((item) => (
            <div key={item.id} className="d-flex align-items-center gap-3">
              <Checkbox
                id={`bundle-${item.id}`}
                checked={picked.includes(item.id)}
                disabled={item.locked}
                onCheckedChange={() => toggle(item.id, item.locked)}
              />
              <div className="ratio-1x1 position-relative overflow-hidden d-block border flex-shrink-0" style={{ inlineSize: "3.5rem" }}>
                <Image src="/placeholder.svg" alt="" className="object-fit-cover position-absolute top-0 start-0 w-100 h-100" />
              </div>
              <Label htmlFor={`bundle-${item.id}`} className="flex-grow-1 mb-0">
                <span className="d-block fw-medium">{item.name}</span>
                <span className="fg-3 small" style={{ fontVariantNumeric: "tabular-nums" }}>
                  {formatPrice(item.price)}
                  {item.locked ? " · In your cart" : ""}
                </span>
              </Label>
            </div>
          ))}
          <Separator />
          <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
            <div>
              <p className="mb-0 fw-medium" style={{ fontVariantNumeric: "tabular-nums" }}>
                {formatPrice(displayTotal)}
              </p>
              {picked.length === 3 ? (
                <p className="fg-3 small mb-0">Save $26 versus buying separately.</p>
              ) : (
                <p className="fg-3 small mb-0">Select all three for the bundle price.</p>
              )}
            </div>
            <Button type="button" disabled={picked.length === 0}>
              Add selected
            </Button>
          </div>
        </div>
      </section>

      <section className="d-flex flex-column gap-4">
        <header>
          <p className="fg-3 small mb-1">You may also like</p>
          <h2 className="h4 mb-0" style={{ letterSpacing: "-0.03em" }}>
            Recommendations
          </h2>
        </header>
        <Row cols={{ base: 1, md: 3 }} gutter={4}>
          {related.map((item) => (
            <Col key={item.id}>
              <article className="d-flex flex-column gap-2 h-100">
                <a href="#" className="ratio-1x1 position-relative overflow-hidden d-block border text-decoration-none">
                  <Image src="/placeholder.svg" alt={item.name} className="object-fit-cover position-absolute top-0 start-0 w-100 h-100" />
                </a>
                <a href="#" className="fw-medium text-decoration-none" style={{ color: "inherit" }}>
                  {item.name}
                </a>
                <p className="mb-0" style={{ fontVariantNumeric: "tabular-nums" }}>
                  {formatPrice(item.price)}
                </p>
                <Button type="button" variant="outline" size="sm" className="align-self-start">
                  Add to cart
                </Button>
              </article>
            </Col>
          ))}
        </Row>
      </section>
    </main>
  );
}
