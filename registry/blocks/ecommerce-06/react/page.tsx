"use client";

import { useState } from "react";
import { Heart } from "lucide-react";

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
import { Separator } from "@/components/ui/separator";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Image } from "@/components/ui/image";

const images = ["/placeholder.svg", "/placeholder.svg", "/placeholder.svg"];
const colors = [
  { id: "sand", label: "Sand" },
  { id: "ink", label: "Ink" },
  { id: "clay", label: "Clay" },
];
const sizes = ["XS", "S", "M", "L", "XL"];

export default function Page() {
  const [activeImage, setActiveImage] = useState(0);
  const [color, setColor] = useState("sand");
  const [size, setSize] = useState("M");
  const [added, setAdded] = useState(false);

  return (
    <main className="p-4 md:p-7 mx-auto" style={{ maxWidth: "72rem" }}>
      <Row gutter={6}>
        <Col span={12} lg={7}>
          <div className="d-flex flex-column gap-3">
            <div className="ratio-1x1 position-relative overflow-hidden d-block border bg-body-secondary">
              <Image src={images[activeImage]} alt="" className="object-fit-cover position-absolute top-0 start-0 w-100 h-100" />
            </div>
            <div className="d-flex gap-2" role="list">
              {images.map((src, index) => (
                <button
                  key={src + index}
                  type="button"
                  role="listitem"
                  className="border p-0 overflow-hidden"
                  style={{
                    inlineSize: "4.5rem",
                    blockSize: "4.5rem",
                    outline: activeImage === index ? "2px solid var(--foreground)" : undefined,
                    outlineOffset: 2,
                  }}
                  aria-label={`Show image ${index + 1}`}
                  aria-current={activeImage === index}
                  onClick={() => setActiveImage(index)}
                >
                  <Image fluid src={src} alt="" className="w-100 h-100 object-fit-cover" />
                </button>
              ))}
            </div>
          </div>
        </Col>
        <Col span={12} lg={5}>
          <div className="d-flex flex-column gap-4">
            <div>
              <p className="fg-3 small mb-1">Essentials</p>
              <h1 className="h2 mb-2" style={{ letterSpacing: "-0.04em" }}>
                Boxy linen shirt
              </h1>
              <p className="mb-0 fs-5" style={{ fontVariantNumeric: "tabular-nums" }}>
                $128
              </p>
            </div>

            <p className="mb-0">A relaxed shirt in washed linen with a clean collar and soft structure.</p>

            <div>
              <Label className="mb-2 d-block">Color: {colors.find((item) => item.id === color)?.label}</Label>
              <div className="d-flex flex-wrap gap-2" role="radiogroup" aria-label="Color">
                {colors.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    role="radio"
                    aria-checked={color === item.id}
                    className="btn btn-outline"
                    onClick={() => setColor(item.id)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="d-flex align-items-center justify-content-between mb-2">
                <Label className="mb-0">Size</Label>
                <Dialog id="size-guide">
                  <DialogTrigger asChild>
                    <Button type="button" variant="link" size="sm" className="px-0">
                      Size guide
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Size guide</DialogTitle>
                      <DialogDescription>Body measurements in inches. Pick the closest chest size.</DialogDescription>
                    </DialogHeader>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Size</TableHead>
                          <TableHead>Chest</TableHead>
                          <TableHead>Length</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {[
                          ["XS", "34", "27"],
                          ["S", "36", "28"],
                          ["M", "38", "29"],
                          ["L", "41", "30"],
                          ["XL", "44", "31"],
                        ].map((row) => (
                          <TableRow key={row[0]}>
                            <TableCell>{row[0]}</TableCell>
                            <TableCell>{row[1]}</TableCell>
                            <TableCell>{row[2]}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                    <DialogFooter>
                      <DialogClose asChild>
                        <Button type="button" variant="outline">
                          Close
                        </Button>
                      </DialogClose>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>
              <div className="d-flex flex-wrap gap-2" role="radiogroup" aria-label="Size">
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
            </div>

            <Separator />

            <div className="d-flex flex-wrap gap-2">
              <Button
                type="button"
                className="flex-grow-1"
                onClick={() => {
                  setAdded(true);
                  window.setTimeout(() => setAdded(false), 1800);
                }}
              >
                {added ? "Added" : "Add to cart"}
              </Button>
              <Button type="button" variant="outline" aria-label="Save to wishlist">
                <Heart size={16} aria-hidden="true" />
              </Button>
            </div>
          </div>
        </Col>
      </Row>
    </main>
  );
}
