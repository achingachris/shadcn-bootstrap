"use client";

import { ShoppingBag } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverHeader, PopoverTitle, PopoverTrigger } from "@/components/ui/popover";
import { Separator } from "@/components/ui/separator";
import { Image } from "@/components/ui/image";

const lines = [
  { id: "1", name: "Ribbed tank", meta: "White · S", price: "$36" },
  { id: "2", name: "Wool scarf", meta: "Charcoal", price: "$64" },
];

export default function Page() {
  return (
    <header className="border-bottom px-4 py-3 md:px-7 d-flex align-items-center justify-content-between">
      <a href="#" className="fw-semibold text-decoration-none" style={{ color: "inherit" }}>
        Acme
      </a>
      <nav className="d-none md:d-flex gap-4 small">
        <a href="#" className="text-decoration-none" style={{ color: "inherit" }}>
          New
        </a>
        <a href="#" className="text-decoration-none" style={{ color: "inherit" }}>
          Women
        </a>
        <a href="#" className="text-decoration-none" style={{ color: "inherit" }}>
          Men
        </a>
      </nav>
      <Popover id="mini-cart">
        <PopoverTrigger asChild>
          <Button type="button" variant="outline" size="sm" aria-label="Open mini cart, 2 items">
            <ShoppingBag size={16} aria-hidden="true" />
            2
          </Button>
        </PopoverTrigger>
        <PopoverContent align="end" className="p-0" style={{ minInlineSize: "18rem", maxInlineSize: "22rem" }}>
          <PopoverHeader className="px-3 pt-3 pb-2">
            <PopoverTitle>Cart</PopoverTitle>
          </PopoverHeader>
          <div className="d-flex flex-column gap-3 px-3 pb-3">
            {lines.map((line) => (
              <div key={line.id} className="d-flex gap-2">
                <div className="ratio-1x1 position-relative overflow-hidden d-block border flex-shrink-0" style={{ inlineSize: "3.25rem" }}>
                  <Image src="/placeholder.svg" alt="" className="object-fit-cover position-absolute top-0 start-0 w-100 h-100" />
                </div>
                <div className="min-w-0 flex-grow-1">
                  <p className="mb-0 small fw-medium text-truncate">{line.name}</p>
                  <p className="fg-3 small mb-0">{line.meta}</p>
                </div>
                <p className="small mb-0" style={{ fontVariantNumeric: "tabular-nums" }}>
                  {line.price}
                </p>
              </div>
            ))}
            <Separator />
            <div className="d-flex justify-content-between small" style={{ fontVariantNumeric: "tabular-nums" }}>
              <span>Subtotal</span>
              <span className="fw-medium">$100</span>
            </div>
            <div className="d-grid gap-2">
              <Button asChild size="sm">
                <a href="#">Checkout</a>
              </Button>
              <Button asChild variant="outline" size="sm">
                <a href="#">View cart</a>
              </Button>
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </header>
  );
}
