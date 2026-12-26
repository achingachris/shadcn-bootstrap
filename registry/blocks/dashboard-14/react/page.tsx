"use client";

import { useState } from "react";
import { Trophy } from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Col, Row } from "@/components/ui/grid";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const boards = {
  week: [
    { rank: 1, name: "Amara Osei", initials: "AO", team: "Enterprise", closed: "$84,200", deals: 6, delta: "+22%" },
    { rank: 2, name: "Priya Nair", initials: "PN", team: "Mid-market", closed: "$61,500", deals: 9, delta: "+14%" },
    { rank: 3, name: "Tomasz Kowalski", initials: "TK", team: "Enterprise", closed: "$54,000", deals: 4, delta: "+9%" },
    { rank: 4, name: "Claire Dubois", initials: "CD", team: "SMB", closed: "$38,400", deals: 11, delta: "+6%" },
    { rank: 5, name: "Noah Kim", initials: "NK", team: "Mid-market", closed: "$31,900", deals: 5, delta: "-3%" },
  ],
  quarter: [
    { rank: 1, name: "Priya Nair", initials: "PN", team: "Mid-market", closed: "$412,000", deals: 31, delta: "+28%" },
    { rank: 2, name: "Amara Osei", initials: "AO", team: "Enterprise", closed: "$388,500", deals: 19, delta: "+19%" },
    { rank: 3, name: "Claire Dubois", initials: "CD", team: "SMB", closed: "$246,800", deals: 44, delta: "+15%" },
    { rank: 4, name: "Tomasz Kowalski", initials: "TK", team: "Enterprise", closed: "$219,000", deals: 14, delta: "+8%" },
    { rank: 5, name: "Noah Kim", initials: "NK", team: "Mid-market", closed: "$194,300", deals: 22, delta: "+4%" },
  ],
};

export default function Page() {
  const [period, setPeriod] = useState<keyof typeof boards>("week");
  const rows = boards[period];

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-5" style={{ maxWidth: "66rem" }}>
      <header className="d-flex flex-wrap align-items-end justify-content-between gap-3 border-bottom pb-4">
        <div>
          <p className="fg-3 small mb-1">Revenue team</p>
          <h1 className="h2 mb-0" style={{ letterSpacing: "-0.04em" }}>
            Leaderboard
          </h1>
        </div>
        <div className="d-inline-flex border p-1 gap-1" style={{ borderRadius: "var(--radius)" }} role="group" aria-label="Leaderboard period">
          <Button type="button" size="sm" variant={period === "week" ? "default" : "ghost"} aria-pressed={period === "week"} onClick={() => setPeriod("week")}>
            This week
          </Button>
          <Button type="button" size="sm" variant={period === "quarter" ? "default" : "ghost"} aria-pressed={period === "quarter"} onClick={() => setPeriod("quarter")}>
            This quarter
          </Button>
        </div>
      </header>

      <Row className="g-3">
        {rows.slice(0, 3).map((rep) => (
          <Col key={rep.name} md={4}>
            <article className="border p-4 h-100 d-flex flex-column gap-3" style={{ borderRadius: "var(--radius)" }}>
              <div className="d-flex align-items-center justify-content-between">
                <Badge variant={rep.rank === 1 ? "default" : "outline"}>
                  {rep.rank === 1 ? <Trophy size={12} aria-hidden="true" /> : null}
                  #{rep.rank}
                </Badge>
                <span className="fg-3 small font-monospace">{rep.delta}</span>
              </div>
              <div className="d-flex align-items-center gap-3">
                <Avatar>
                  <AvatarFallback>{rep.initials}</AvatarFallback>
                </Avatar>
                <div>
                  <span className="fw-medium d-block">{rep.name}</span>
                  <span className="fg-3 small">{rep.team}</span>
                </div>
              </div>
              <strong className="h3 mb-0" style={{ letterSpacing: "-0.03em", fontVariantNumeric: "tabular-nums" }}>
                {rep.closed}
              </strong>
            </article>
          </Col>
        ))}
      </Row>

      <div className="border" style={{ borderRadius: "var(--radius)" }}>
        <Table aria-label="Leaderboard">
          <TableHeader>
            <TableRow>
              <TableHead style={{ width: "3.5rem" }}>Rank</TableHead>
              <TableHead>Representative</TableHead>
              <TableHead>Segment</TableHead>
              <TableHead className="text-end">Deals</TableHead>
              <TableHead className="text-end">Closed won</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((rep) => (
              <TableRow key={rep.name}>
                <TableCell className="font-monospace fg-3">#{rep.rank}</TableCell>
                <TableCell className="fw-medium">{rep.name}</TableCell>
                <TableCell className="fg-3 small">{rep.team}</TableCell>
                <TableCell className="text-end font-monospace">{rep.deals}</TableCell>
                <TableCell className="text-end font-monospace fw-medium">{rep.closed}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </main>
  );
}
