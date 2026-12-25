"use client";

import { useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Col, Row } from "@/components/ui/grid";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Image } from "@/components/ui/image";

type Product = {
  id: string;
  name: string;
  price: number;
  color: string;
  size: string;
};

const catalog: Product[] = [
  { id: "1", name: "Canvas chore coat", price: 168, color: "Olive", size: "M" },
  { id: "2", name: "Soft shell jacket", price: 210, color: "Black", size: "L" },
  { id: "3", name: "Field jacket", price: 195, color: "Sand", size: "S" },
  { id: "4", name: "Quilted liner", price: 140, color: "Black", size: "M" },
  { id: "5", name: "Rain shell", price: 220, color: "Olive", size: "L" },
  { id: "6", name: "Utility blazer", price: 248, color: "Sand", size: "M" },
];

const colors = ["Black", "Olive", "Sand"] as const;
const sizes = ["S", "M", "L"] as const;

function formatPrice(value: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);
}

export default function Page() {
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);

  const toggle = (list: string[], value: string, setList: (next: string[]) => void) => {
    setList(list.includes(value) ? list.filter((item) => item !== value) : [...list, value]);
  };

  const filtered = useMemo(
    () =>
      catalog.filter(
        (product) =>
          (selectedColors.length === 0 || selectedColors.includes(product.color)) &&
          (selectedSizes.length === 0 || selectedSizes.includes(product.size)),
      ),
    [selectedColors, selectedSizes],
  );

  return (
    <main className="p-4 md:p-7 mx-auto" style={{ maxWidth: "74rem" }}>
      <header className="mb-5 border-bottom pb-4">
        <p className="fg-3 small mb-1">Outerwear</p>
        <h1 className="h2 mb-1" style={{ letterSpacing: "-0.04em" }}>
          Jackets
        </h1>
        <p className="fg-3 mb-0" style={{ fontVariantNumeric: "tabular-nums" }}>
          {filtered.length} products
        </p>
      </header>

      <Row gutter={6}>
        <Col span={12} lg={3}>
          <aside className="d-flex flex-column gap-4 lg:sticky-top" style={{ top: "1.5rem" }}>
            <div>
              <h2 className="h6 mb-3">Color</h2>
              <div className="d-flex flex-column gap-2">
                {colors.map((color) => (
                  <div key={color} className="d-flex align-items-center gap-2">
                    <Checkbox
                      id={`color-${color}`}
                      checked={selectedColors.includes(color)}
                      onCheckedChange={() => toggle(selectedColors, color, setSelectedColors)}
                    />
                    <Label htmlFor={`color-${color}`}>{color}</Label>
                  </div>
                ))}
              </div>
            </div>
            <Separator />
            <div>
              <h2 className="h6 mb-3">Size</h2>
              <div className="d-flex flex-column gap-2">
                {sizes.map((size) => (
                  <div key={size} className="d-flex align-items-center gap-2">
                    <Checkbox
                      id={`size-${size}`}
                      checked={selectedSizes.includes(size)}
                      onCheckedChange={() => toggle(selectedSizes, size, setSelectedSizes)}
                    />
                    <Label htmlFor={`size-${size}`}>{size}</Label>
                  </div>
                ))}
              </div>
            </div>
            {(selectedColors.length > 0 || selectedSizes.length > 0) && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => {
                  setSelectedColors([]);
                  setSelectedSizes([]);
                }}
              >
                Clear filters
              </Button>
            )}
          </aside>
        </Col>
        <Col span={12} lg={9}>
          {filtered.length === 0 ? (
            <div className="border-top pt-4">
              <h2 className="h5 mb-2">No matches</h2>
              <p className="fg-3 mb-3">Try clearing a filter to see more jackets.</p>
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setSelectedColors([]);
                  setSelectedSizes([]);
                }}
              >
                Clear filters
              </Button>
            </div>
          ) : (
            <Row cols={{ base: 2, md: 3 }} gutter={4}>
              {filtered.map((product) => (
                <Col key={product.id}>
                  <article className="d-flex flex-column gap-2 h-100">
                    <a href="#" className="position-relative overflow-hidden d-block border bg-2 text-decoration-none" style={{ aspectRatio: "3 / 4" }} aria-label={product.name}>
                      <Image src="/placeholder.svg" alt="" className="object-fit-cover position-absolute top-0 start-0 w-100 h-100" />
                    </a>
                    <a href="#" className="fw-medium text-decoration-none" style={{ color: "inherit" }}>
                      {product.name}
                    </a>
                    <p className="fg-3 small mb-0">
                      {product.color} · {product.size}
                    </p>
                    <p className="mb-0" style={{ fontVariantNumeric: "tabular-nums" }}>
                      {formatPrice(product.price)}
                    </p>
                  </article>
                </Col>
              ))}
            </Row>
          )}
        </Col>
      </Row>
    </main>
  );
}
