"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Col, Row } from "@/components/ui/grid";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";

const MIN = 0;
const MAX = 1000;

export default function Page() {
  const [min, setMin] = useState(120);
  const [max, setMax] = useState(640);

  const clampMin = (value: number) => Math.min(Math.max(MIN, value), max);
  const clampMax = (value: number) => Math.max(Math.min(MAX, value), min);

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style={{ maxWidth: "28rem" }}>
      <header>
        <h1 className="h3 mb-1" style={{ letterSpacing: "-0.03em" }}>
          Price range
        </h1>
        <p className="fg-3 mb-0">Sliders and number fields stay in sync.</p>
      </header>

      <Field>
        <FieldLabel htmlFor="price-min-slider">Minimum · ${min}</FieldLabel>
        <Slider
          id="price-min-slider"
          min={MIN}
          max={MAX}
          step={10}
          value={min}
          onValueChange={(value) => setMin(clampMin(value))}
        />
      </Field>

      <Field>
        <FieldLabel htmlFor="price-max-slider">Maximum · ${max}</FieldLabel>
        <Slider
          id="price-max-slider"
          min={MIN}
          max={MAX}
          step={10}
          value={max}
          onValueChange={(value) => setMax(clampMax(value))}
        />
      </Field>

      <Row gutter={3}>
        <Col span={6}>
          <Field>
            <FieldLabel htmlFor="price-min">Min</FieldLabel>
            <Input
              id="price-min"
              type="number"
              min={MIN}
              max={max}
              // Clamped on blur, so a number can be typed digit by digit.
              key={min}
              defaultValue={min}
              onBlur={(e) => {
                const next = clampMin(Number(e.target.value) || MIN);
                e.target.value = String(next);
                setMin(next);
              }}
            />
          </Field>
        </Col>
        <Col span={6}>
          <Field>
            <FieldLabel htmlFor="price-max">Max</FieldLabel>
            <Input
              id="price-max"
              type="number"
              min={min}
              max={MAX}
              // Clamped on blur, so a number can be typed digit by digit.
              key={max}
              defaultValue={max}
              onBlur={(e) => {
                const next = clampMax(Number(e.target.value) || MAX);
                e.target.value = String(next);
                setMax(next);
              }}
            />
          </Field>
        </Col>
      </Row>

      <div className="d-flex gap-2">
        <Button type="button">Apply range</Button>
        <Button
          type="button"
          variant="outline"
          onClick={() => {
            setMin(0);
            setMax(1000);
          }}
        >
          Reset
        </Button>
      </div>
    </main>
  );
}
