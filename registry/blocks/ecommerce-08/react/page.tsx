"use client";

import { useMemo, useState } from "react";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

const colors = [
  { id: "navy", label: "Navy" },
  { id: "stone", label: "Stone" },
  { id: "rust", label: "Rust" },
] as const;

const sizes = ["28", "30", "32", "34", "36"] as const;

/** Unavailable combinations for the demo. */
const unavailable = new Set(["navy:36", "stone:28", "rust:30", "rust:36"]);

export default function Page() {
  const [color, setColor] = useState<(typeof colors)[number]["id"]>("navy");
  const [size, setSize] = useState<(typeof sizes)[number]>("32");

  const key = `${color}:${size}`;
  const isUnavailable = unavailable.has(key);

  const sizeAvailability = useMemo(
    () =>
      sizes.map((item) => ({
        size: item,
        available: !unavailable.has(`${color}:${item}`),
      })),
    [color],
  );

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style={{ maxWidth: "28rem" }}>
      <header>
        <p className="fg-3 small mb-1">Variants</p>
        <h1 className="h3 mb-0" style={{ letterSpacing: "-0.03em" }}>
          Straight jean
        </h1>
      </header>

      <div>
        <Label className="mb-2 d-block">Color</Label>
        <div className="d-flex flex-wrap gap-2" role="radiogroup" aria-label="Color">
          {colors.map((item) => (
            <button
              key={item.id}
              type="button"
              role="radio"
              aria-checked={color === item.id}
              className={`btn ${color === item.id ? "btn-solid" : "btn-outline"}`}
              onClick={() => setColor(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <Label className="mb-2 d-block">Waist</Label>
        <div className="d-flex flex-wrap gap-2" role="radiogroup" aria-label="Waist size">
          {sizeAvailability.map((item) => (
            <button
              key={item.size}
              type="button"
              role="radio"
              aria-checked={size === item.size}
              aria-disabled={!item.available}
              disabled={!item.available}
              className={`btn ${size === item.size ? "btn-solid" : "btn-outline"}`}
              style={!item.available ? { textDecoration: "line-through", opacity: 0.45 } : undefined}
              onClick={() => item.available && setSize(item.size)}
            >
              {item.size}
            </button>
          ))}
        </div>
      </div>

      {isUnavailable ? (
        <Alert>
          <AlertTitle>Unavailable</AlertTitle>
          <AlertDescription>That color and waist combination is out of stock. Pick another size.</AlertDescription>
        </Alert>
      ) : (
        <p className="fg-3 small mb-0">In stock for this combination.</p>
      )}

      <Button type="button" disabled={isUnavailable}>
        Add to cart
      </Button>
    </main>
  );
}
