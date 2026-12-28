"use client";

import { useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Col, Row } from "@/components/ui/grid";
import { Input } from "@/components/ui/input";

import styles from "./page.module.css";

function formatCard(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 16);
  return digits.replace(/(\d{4})(?=\d)/g, "$1 ").trim();
}

function formatExpiry(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 4);
  if (digits.length <= 2) return digits;
  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
}

export default function Page() {
  const [number, setNumber] = useState("");
  const [name, setName] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvc, setCvc] = useState("");

  const displayNumber = useMemo(() => {
    const padded = (number.replace(/\s/g, "") + "••••••••••••••••").slice(0, 16);
    return padded.replace(/(.{4})/g, "$1 ").trim();
  }, [number]);

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-5" style={{ maxWidth: "36rem" }}>
      <header>
        <h1 className="h3 mb-1" style={{ letterSpacing: "-0.03em" }}>
          Add a card
        </h1>
        <p className="fg-3 mb-0">Numbers update the preview as you type.</p>
      </header>

      <div className={styles.preview} aria-hidden="true">
        <p className="small" style={{ opacity: 0.7 }}>
          Acme Card
        </p>
        <p className={styles.number}>{displayNumber}</p>
        <div className="d-flex justify-content-between gap-3">
          <div>
            <p className="small mb-1" style={{ opacity: 0.65 }}>
              Cardholder
            </p>
            <h2 className="h6 text-uppercase mb-0">{name || "Your name"}</h2>
          </div>
          <div>
            <p className="small mb-1" style={{ opacity: 0.65 }}>
              Expires
            </p>
            <h2 className="h6 mb-0">{expiry || "MM/YY"}</h2>
          </div>
        </div>
      </div>

      <form
        className="d-flex flex-column gap-4"
        onSubmit={(event) => event.preventDefault()}
      >
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="card-number">Card number</FieldLabel>
            <Input
              id="card-number"
              inputMode="numeric"
              autoComplete="cc-number"
              placeholder="4242 4242 4242 4242"
              value={number}
              onChange={(e) => setNumber(formatCard(e.target.value))}
              required
            />
          </Field>
          <Field>
            <FieldLabel htmlFor="card-name">Name on card</FieldLabel>
            <Input
              id="card-name"
              autoComplete="cc-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </Field>
          <Row gutter={3}>
            <Col span={6}>
              <Field>
                <FieldLabel htmlFor="card-expiry">Expiry</FieldLabel>
                <Input
                  id="card-expiry"
                  inputMode="numeric"
                  autoComplete="cc-exp"
                  placeholder="MM/YY"
                  value={expiry}
                  onChange={(e) => setExpiry(formatExpiry(e.target.value))}
                  required
                />
              </Field>
            </Col>
            <Col span={6}>
              <Field>
                <FieldLabel htmlFor="card-cvc">CVC</FieldLabel>
                <Input
                  id="card-cvc"
                  inputMode="numeric"
                  autoComplete="cc-csc"
                  placeholder="123"
                  maxLength={4}
                  value={cvc}
                  onChange={(e) => setCvc(e.target.value.replace(/\D/g, "").slice(0, 4))}
                  required
                />
              </Field>
            </Col>
          </Row>
        </FieldGroup>
        <Button type="submit" className="align-self-start">
          Save card
        </Button>
      </form>
    </main>
  );
}
