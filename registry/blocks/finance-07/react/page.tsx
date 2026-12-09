"use client";

import { useState } from "react";
import { CalendarClock, Wallet } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Col, Row } from "@/components/ui/grid";
import { Label } from "@/components/ui/label";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { Switch } from "@/components/ui/switch";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const history = [
  { id: "po-19", date: "Mar 1", amount: 1840.5, status: "Paid" },
  { id: "po-18", date: "Feb 1", amount: 1620.0, status: "Paid" },
  { id: "po-17", date: "Jan 1", amount: 2104.25, status: "Paid" },
  { id: "po-16", date: "Dec 1", amount: 980.0, status: "Failed" },
];

export default function Page() {
  const [auto, setAuto] = useState(true);
  const [cadence, setCadence] = useState("monthly");

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-5" style={{ maxWidth: "56rem" }}>
      <header>
        <p className="fg-3 small mb-1">Seller</p>
        <h1 className="h2 mb-0" style={{ letterSpacing: "-0.04em" }}>
          Payouts
        </h1>
      </header>

      <Row gutter={4}>
        <Col span={12} md={5}>
          <Card className="h-100">
            <CardHeader>
              <CardTitle className="d-flex align-items-center gap-2">
                <Wallet size={16} aria-hidden="true" />
                Available
              </CardTitle>
              <CardDescription>Ready to send to Harbor Bank ···4412</CardDescription>
            </CardHeader>
            <CardContent className="d-flex flex-column gap-3">
              <p
                className="mb-0 fw-semibold"
                style={{ fontSize: "2rem", letterSpacing: "-0.04em", fontVariantNumeric: "tabular-nums" }}
              >
                $2,480.00
              </p>
              <Button type="button">Pay out now</Button>
              <p className="fg-3 small mb-0">Instant payouts take about one business day.</p>
            </CardContent>
          </Card>
        </Col>
        <Col span={12} md={7}>
          <Card className="h-100">
            <CardHeader>
              <CardTitle className="d-flex align-items-center gap-2">
                <CalendarClock size={16} aria-hidden="true" />
                Schedule
              </CardTitle>
              <CardDescription>Automatic transfers keep your balance low.</CardDescription>
            </CardHeader>
            <CardContent className="d-flex flex-column gap-4">
              <div className="d-flex align-items-center justify-content-between gap-3">
                <div>
                  <Label htmlFor="auto-payout" className="mb-0 fw-medium">
                    Automatic payouts
                  </Label>
                  <p className="fg-3 small mb-0">Send on a fixed cadence</p>
                </div>
                <Switch id="auto-payout" checked={auto} onCheckedChange={setAuto} />
              </div>
              <div>
                <Label htmlFor="payout-cadence" className="mb-2">
                  Cadence
                </Label>
                <NativeSelect
                  id="payout-cadence"
                  value={cadence}
                  disabled={!auto}
                  onChange={(e) => setCadence(e.target.value)}
                >
                  <NativeSelectOption value="daily">Daily</NativeSelectOption>
                  <NativeSelectOption value="weekly">Weekly</NativeSelectOption>
                  <NativeSelectOption value="monthly">Monthly on the 1st</NativeSelectOption>
                </NativeSelect>
              </div>
              <p className="fg-3 small mb-0">
                Next run: {auto ? (cadence === "daily" ? "Tomorrow 06:00" : cadence === "weekly" ? "Mon, Mar 10" : "Tue, Apr 1") : "Paused"}
              </p>
            </CardContent>
          </Card>
        </Col>
      </Row>

      <section aria-labelledby="payout-history">
        <h2 id="payout-history" className="h5 mb-3">
          History
        </h2>
        <div className="border rounded-3 overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Reference</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-end">Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {history.map((row) => (
                <TableRow key={row.id}>
                  <TableCell>{row.date}</TableCell>
                  <TableCell className="font-monospace small">{row.id}</TableCell>
                  <TableCell>
                    <Badge variant={row.status === "Failed" ? "destructive" : "outline"}>{row.status}</Badge>
                  </TableCell>
                  <TableCell className="text-end" style={{ fontVariantNumeric: "tabular-nums" }}>
                    {row.amount.toLocaleString("en-US", { style: "currency", currency: "USD" })}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </section>
    </main>
  );
}
