"use client";

import { useState, type CSSProperties } from "react";

import { Button } from "@/components/ui/button";
import { Col, Row } from "@/components/ui/grid";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const amounts = [50, 100, 150, 200] as const;

function formatPrice(value: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(value);
}

export default function Page() {
  const [amount, setAmount] = useState<(typeof amounts)[number]>(100);
  const [to, setTo] = useState("Jordan");
  const [from, setFrom] = useState("Alex");
  const [message, setMessage] = useState("Happy birthday. Pick something you love.");

  return (
    <main className="p-4 md:p-7 mx-auto" style={{ maxWidth: "64rem" }}>
      <header className="border-bottom pb-4 mb-5">
        <p className="fg-3 small mb-1">Gifts</p>
        <h1 className="h2 mb-0" style={{ letterSpacing: "-0.04em" }}>
          Gift card
        </h1>
      </header>

      <Row gutter={6}>
        <Col span={12} lg={6}>
          <form
            className="d-flex flex-column gap-4"
            onSubmit={(event) => {
              event.preventDefault();
            }}
          >
            <Field>
              <FieldLabel id="amount-label">Amount</FieldLabel>
              <div className="d-flex flex-wrap gap-2" role="radiogroup" aria-labelledby="amount-label">
                {amounts.map((value) => (
                  <button
                    key={value}
                    type="button"
                    role="radio"
                    aria-checked={amount === value}
                    className={`btn ${amount === value ? "btn-solid" : "btn-outline"}`}
                    onClick={() => setAmount(value)}
                  >
                    {formatPrice(value)}
                  </button>
                ))}
              </div>
            </Field>

            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="gift-to">To</FieldLabel>
                <Input id="gift-to" value={to} onChange={(event) => setTo(event.target.value)} required autoComplete="off" />
              </Field>
              <Field>
                <FieldLabel htmlFor="gift-from">From</FieldLabel>
                <Input id="gift-from" value={from} onChange={(event) => setFrom(event.target.value)} required autoComplete="nickname" />
              </Field>
              <Field>
                <FieldLabel htmlFor="gift-message">Message</FieldLabel>
                <Textarea
                  id="gift-message"
                  rows={4}
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  maxLength={160}
                />
              </Field>
            </FieldGroup>

            <Button type="submit" className="align-self-start">
              Purchase gift card
            </Button>
          </form>
        </Col>
        <Col span={12} lg={6}>
          <div
            className="border p-5 d-flex flex-column justify-content-between gap-4 h-100"
            style={
              {
                background: "var(--foreground)",
                color: "var(--background)",
                minBlockSize: "16rem",
              } as CSSProperties
            }
            aria-live="polite"
          >
            <div>
              <p className="small mb-1 text-uppercase" style={{ letterSpacing: "0.08em", color: "inherit", opacity: 0.7 }}>
                Acme gift card
              </p>
              <p className="display-6 mb-0" style={{ letterSpacing: "-0.04em", color: "inherit", fontVariantNumeric: "tabular-nums" }}>
                {formatPrice(amount)}
              </p>
            </div>
            <div className="d-flex flex-column gap-2">
              <p className="mb-0" style={{ color: "inherit" }}>
                To {to || "Friend"}
              </p>
              <p className="mb-0" style={{ color: "inherit", opacity: 0.85 }}>
                {message || "Your message appears here."}
              </p>
              <p className="small mb-0" style={{ color: "inherit", opacity: 0.7 }}>
                From {from || "You"}
              </p>
            </div>
          </div>
        </Col>
      </Row>
    </main>
  );
}
