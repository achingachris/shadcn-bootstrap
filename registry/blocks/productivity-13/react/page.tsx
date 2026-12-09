"use client";

import { useState } from "react";
import { Play, RotateCcw } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Col, Row } from "@/components/ui/grid";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";

const historySeed = [
  { id: "h1", sql: "SELECT id, name, health FROM projects ORDER BY updated_at DESC LIMIT 20;", ms: 42 },
  { id: "h2", sql: "SELECT date_trunc('day', created_at), count(*) FROM deployments GROUP BY 1;", ms: 118 },
  { id: "h3", sql: "EXPLAIN ANALYZE SELECT * FROM tasks WHERE status = 'open';", ms: 67 },
];

const resultRows = [
  { id: "p1", name: "Blocks catalog", health: "On track" },
  { id: "p2", name: "Theme generator", health: "At risk" },
  { id: "p3", name: "Docs coverage", health: "On track" },
  { id: "p4", name: "CLI scaffolding", health: "Blocked" },
];

export default function Page() {
  const [sql, setSql] = useState(historySeed[0].sql);
  const [history, setHistory] = useState(historySeed);
  const [running, setRunning] = useState(false);
  const [hasResults, setHasResults] = useState(true);
  const [lastMs, setLastMs] = useState(42);

  const run = () => {
    const clean = sql.trim();
    if (!clean) return;
    setRunning(true);
    window.setTimeout(() => {
      const ms = 30 + Math.floor(Math.random() * 90);
      setLastMs(ms);
      setHasResults(true);
      setHistory((prev) => [{ id: `h${Date.now()}`, sql: clean, ms }, ...prev].slice(0, 8));
      setRunning(false);
    }, 350);
  };

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style={{ maxWidth: "78rem" }}>
      <header className="d-flex flex-wrap align-items-end justify-content-between gap-3">
        <div>
          <p className="fg-3 small mb-1">Database · production replica</p>
          <h1 className="h2 mb-0" style={{ letterSpacing: "-0.04em" }}>
            SQL console
          </h1>
        </div>
        <div className="d-flex gap-2">
          <Button type="button" size="sm" variant="outline" onClick={() => setSql("")}>
            <RotateCcw size={14} aria-hidden="true" />
            Clear
          </Button>
          <Button type="button" size="sm" onClick={run} disabled={running || !sql.trim()}>
            <Play size={14} aria-hidden="true" />
            {running ? "Running..." : "Run"}
          </Button>
        </div>
      </header>

      <Row className="g-4">
        <Col lg={3}>
          <section className="border h-100" style={{ borderRadius: "var(--radius)" }}>
            <div className="px-3 py-3 border-bottom">
              <h2 className="h6 mb-0">History</h2>
            </div>
            <ul className="list-unstyled mb-0">
              {history.map((item, idx) => (
                <li key={item.id} className={idx > 0 ? "border-top" : ""}>
                  <button
                    type="button"
                    className="w-100 text-start border-0 bg-transparent p-3"
                    style={{ cursor: "pointer" }}
                    onClick={() => {
                      setSql(item.sql);
                      setHasResults(false);
                    }}
                  >
                    <p className="small mb-1 font-monospace text-truncate">{item.sql}</p>
                    <span className="fg-3" style={{ fontSize: "0.75rem" }}>
                      {item.ms} ms
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        </Col>

        <Col lg={9} className="d-flex flex-column gap-3">
          <label className="visually-hidden" htmlFor="sql-editor">
            SQL query
          </label>
          <Textarea
            id="sql-editor"
            rows={8}
            value={sql}
            onChange={(e) => setSql(e.target.value)}
            className="font-monospace"
            style={{ fontSize: "0.875rem" }}
          />

          <div className="border overflow-x-auto" style={{ borderRadius: "var(--radius)" }}>
            <div className="px-4 py-3 border-bottom d-flex align-items-center justify-content-between">
              <h2 className="h6 mb-0">Results</h2>
              {hasResults && <Badge variant="outline">{resultRows.length} rows · {lastMs} ms</Badge>}
            </div>
            {!hasResults ? (
              <p className="fg-3 small mb-0 p-4">Run a query to see results.</p>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>id</TableHead>
                    <TableHead>name</TableHead>
                    <TableHead>health</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {resultRows.map((row) => (
                    <TableRow key={row.id}>
                      <TableCell className="font-monospace small">{row.id}</TableCell>
                      <TableCell>{row.name}</TableCell>
                      <TableCell>{row.health}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </div>
        </Col>
      </Row>
    </main>
  );
}
