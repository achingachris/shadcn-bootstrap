"use client";

import { useMemo, useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Col, Row } from "@/components/ui/grid";
import { Field, FieldLabel } from "@/components/ui/field";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { Image } from "@/components/ui/image";

type Product = {
  id: string;
  name: string;
  price: number;
  category: string;
  badge?: string;
};

const products: Product[] = [
  { id: "p1", name: "Linen overshirt", price: 128, category: "Tops", badge: "New" },
  { id: "p2", name: "Wide canvas pant", price: 98, category: "Bottoms" },
  { id: "p3", name: "Merino crew", price: 86, category: "Tops" },
  { id: "p4", name: "Leather belt", price: 54, category: "Accessories" },
  { id: "p5", name: "Wool overcoat", price: 320, category: "Outerwear", badge: "Sale" },
  { id: "p6", name: "Canvas tote", price: 42, category: "Accessories" },
  { id: "p7", name: "Pleated skirt", price: 110, category: "Bottoms" },
  { id: "p8", name: "Ribbed tank", price: 36, category: "Tops" },
];

function formatPrice(value: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);
}

export default function Page() {
  const [sort, setSort] = useState("featured");

  const sorted = useMemo(() => {
    const list = [...products];
    if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
    else if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
    else if (sort === "name") list.sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [sort]);

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-5" style={{ maxWidth: "72rem" }}>
      <header className="d-flex flex-wrap align-items-end justify-content-between gap-3 border-bottom pb-4">
        <div>
          <p className="fg-3 small mb-1">Shop</p>
          <h1 className="h2 mb-1" style={{ letterSpacing: "-0.04em" }}>
            All products
          </h1>
          <p className="fg-3 mb-0" style={{ fontVariantNumeric: "tabular-nums" }}>
            {sorted.length} results
          </p>
        </div>
        <Field className="mb-0 w-auto" style={{ minWidth: "12rem" }}>
          <FieldLabel htmlFor="product-sort">Sort by</FieldLabel>
          <NativeSelect
            id="product-sort"
            value={sort}
            onChange={(event) => setSort(event.target.value)}
            aria-label="Sort products"
          >
            <NativeSelectOption value="featured">Featured</NativeSelectOption>
            <NativeSelectOption value="price-asc">Price: low to high</NativeSelectOption>
            <NativeSelectOption value="price-desc">Price: high to low</NativeSelectOption>
            <NativeSelectOption value="name">Name</NativeSelectOption>
          </NativeSelect>
        </Field>
      </header>

      <Row cols={{ base: 2, md: 3, lg: 4 }} gutter={4}>
        {sorted.map((product) => (
          <Col key={product.id}>
            <article className="d-flex flex-column gap-3 h-100">
              <a href="#" className="ratio-1x1 position-relative overflow-hidden d-block border bg-body-secondary text-decoration-none position-relative">
                <Image src="/placeholder.svg" alt="" className="object-fit-cover position-absolute top-0 start-0 w-100 h-100" />
                {product.badge ? (
                  <Badge className="position-absolute top-0 start-0 m-2">{product.badge}</Badge>
                ) : null}
              </a>
              <div className="d-flex flex-column gap-1">
                <p className="fg-3 small mb-0">{product.category}</p>
                <a href="#" className="fw-medium text-decoration-none" style={{ color: "inherit" }}>
                  {product.name}
                </a>
                <p className="mb-0" style={{ fontVariantNumeric: "tabular-nums" }}>
                  {formatPrice(product.price)}
                </p>
              </div>
              <Button type="button" variant="outline" size="sm" className="align-self-start">
                View
              </Button>
            </article>
          </Col>
        ))}
      </Row>
    </main>
  );
}
