"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Col, Row } from "@/components/ui/grid";
import { Label } from "@/components/ui/label";
import { Image } from "@/components/ui/image";

const sizes = ["S", "M", "L"];

export default function Page() {
  const [size, setSize] = useState("M");
  const [added, setAdded] = useState(false);

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style={{ maxWidth: "28rem" }}>
      <header>
        <p className="fg-3 small mb-1">Product grid preview</p>
        <h1 className="h4 mb-0" style={{ letterSpacing: "-0.03em" }}>
          Open quick view from a card
        </h1>
      </header>

      <article className="d-flex flex-column gap-3">
        <div className="ratio-1x1 position-relative overflow-hidden d-block border">
          <Image src="/placeholder.svg" alt="" className="object-fit-cover position-absolute top-0 start-0 w-100 h-100" />
        </div>
        <div>
          <p className="fw-medium mb-1">Pleated midi skirt</p>
          <p className="mb-0" style={{ fontVariantNumeric: "tabular-nums" }}>
            $110
          </p>
        </div>

        <Dialog id="product-quick-view">
          <DialogTrigger asChild>
            <Button type="button" variant="outline">
              Quick view
            </Button>
          </DialogTrigger>
          <DialogContent className="dialog-lg">
            <DialogHeader>
              <DialogTitle>Pleated midi skirt</DialogTitle>
              <DialogDescription>Pick a size and add it without leaving the grid.</DialogDescription>
            </DialogHeader>
            <Row gutter={4} className="mb-3">
              <Col span={12} md={6}>
                <div className="ratio-1x1 position-relative overflow-hidden d-block border">
                  <Image src="/placeholder.svg" alt="" className="object-fit-cover position-absolute top-0 start-0 w-100 h-100" />
                </div>
              </Col>
              <Col span={12} md={6}>
                <p className="fs-lg mb-3" style={{ fontVariantNumeric: "tabular-nums" }}>
                  $110
                </p>
                <Label className="mb-2 d-block">Size</Label>
                <div className="d-flex flex-wrap gap-2 mb-3" role="radiogroup" aria-label="Size">
                  {sizes.map((item) => (
                    <button
                      key={item}
                      type="button"
                      role="radio"
                      aria-checked={size === item}
                      className={`btn ${size === item ? "btn-solid" : "btn-outline"}`}
                      onClick={() => setSize(item)}
                    >
                      {item}
                    </button>
                  ))}
                </div>
                <p className="fg-3 small mb-0">In stock · ships in 2 days</p>
              </Col>
            </Row>
            <DialogFooter>
              <DialogClose asChild>
                <Button type="button" variant="outline">
                  Close
                </Button>
              </DialogClose>
              <Button
                type="button"
                onClick={() => {
                  setAdded(true);
                  window.setTimeout(() => setAdded(false), 1600);
                }}
              >
                {added ? "Added" : "Add to cart"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </article>
    </main>
  );
}
