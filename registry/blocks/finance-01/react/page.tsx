import type { CSSProperties } from "react";
import {
  ArrowDownLeft,
  ArrowUpRight,
  Building2,
  CreditCard,
  Plus,
  Wallet,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Col, Row } from "@/components/ui/grid";
import { Separator } from "@/components/ui/separator";

const accounts = [
  { id: "chk", name: "Checking", bank: "Harbor Bank", balance: 4280.12, last4: "4412" },
  { id: "sav", name: "Savings", bank: "Harbor Bank", balance: 12640.0, last4: "1188" },
  { id: "card", name: "Visa Business", bank: "Acme Card", balance: -320.4, last4: "9021" },
];

const actions = [
  { label: "Send", icon: ArrowUpRight },
  { label: "Request", icon: ArrowDownLeft },
  { label: "Top up", icon: Plus },
  { label: "Cards", icon: CreditCard },
];

export default function Page() {
  const total = accounts.reduce((sum, a) => sum + a.balance, 0);

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-5" style={{ maxWidth: "42rem" }}>
      <header className="d-flex flex-wrap align-items-end justify-content-between gap-3">
        <div>
          <p className="fg-3 small mb-1">Wallet</p>
          <h1 className="h2 mb-0" style={{ letterSpacing: "-0.04em" }}>
            Balance
          </h1>
        </div>
        <Badge variant="outline">USD</Badge>
      </header>

      <section
        className="p-6 md:p-7 d-flex flex-column gap-4 rounded-3"
        style={{ background: "var(--foreground)", color: "var(--background)" }}
        aria-labelledby="wallet-total"
      >
        <div className="d-flex align-items-center gap-2" style={{ opacity: 0.78 }}>
          <Wallet size={16} aria-hidden="true" />
          <span className="small">Available across accounts</span>
        </div>
        <p
          id="wallet-total"
          className="mb-0 fw-semibold"
          style={{
            color: "inherit",
            fontSize: "clamp(2.25rem, 6vw, 3rem)",
            letterSpacing: "-0.05em",
            fontVariantNumeric: "tabular-nums",
            lineHeight: 1,
          }}
        >
          {total.toLocaleString("en-US", { style: "currency", currency: "USD" })}
        </p>
        <div className="d-grid grid-cols-2 md:grid-cols-4 gap-2 pt-1">
          {actions.map(({ label, icon: Icon }) => (
            <Button
              key={label}
              type="button"
              variant="outline"
              className="w-100 justify-content-center"
              style={
                {
                  "--bs-btn-color": "var(--background)",
                  "--bs-btn-bg": "transparent",
                  "--bs-btn-border-color": "color-mix(in oklch, var(--background) 35%, transparent)",
                  "--bs-btn-hover-color": "var(--foreground)",
                  "--bs-btn-hover-bg": "var(--background)",
                  "--bs-btn-hover-border-color": "var(--background)",
                } as CSSProperties
              }
            >
              <Icon size={15} aria-hidden="true" />
              {label}
            </Button>
          ))}
        </div>
      </section>

      <section aria-labelledby="accounts-heading">
        <div className="d-flex align-items-center justify-content-between gap-3 mb-3">
          <h2 id="accounts-heading" className="h5 mb-0">
            Accounts
          </h2>
          <Button type="button" variant="ghost" size="sm">
            <Plus size={14} aria-hidden="true" />
            Link
          </Button>
        </div>
        <Row gutter={3}>
          {accounts.map((account) => (
            <Col key={account.id} span={12}>
              <Card size="sm">
                <CardHeader>
                  <CardTitle className="d-flex align-items-center gap-2">
                    <Building2 size={15} aria-hidden="true" />
                    {account.name}
                  </CardTitle>
                  <CardDescription>
                    {account.bank} ···{account.last4}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p
                    className={`mb-0 fw-semibold ${account.balance < 0 ? "fg-danger" : ""}`}
                    style={{ fontVariantNumeric: "tabular-nums", letterSpacing: "-0.02em" }}
                  >
                    {account.balance.toLocaleString("en-US", { style: "currency", currency: "USD" })}
                  </p>
                </CardContent>
              </Card>
            </Col>
          ))}
        </Row>
        <Separator className="my-4" />
        <p className="fg-3 small mb-0">Balances refresh every few minutes. Card balances may include pending charges.</p>
      </section>
    </main>
  );
}
