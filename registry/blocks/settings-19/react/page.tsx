"use client";

import { useState } from "react";
import { Download, Upload } from "lucide-react";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Col, Row } from "@/components/ui/grid";
import { Field, FieldLabel } from "@/components/ui/field";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const exportSets = [
  { id: "members", label: "Members", rows: "14 rows" },
  { id: "invoices", label: "Invoices", rows: "48 rows" },
  { id: "audit", label: "Audit log", rows: "1,204 rows" },
];

const csvColumns = ["Email Address", "Full Name", "Team Role", "Joined At"];
const targets = [
  { id: "skip", label: "Skip column" },
  { id: "email", label: "Email" },
  { id: "name", label: "Display name" },
  { id: "role", label: "Role" },
  { id: "joined", label: "Joined date" },
];

const defaultMap: Record<string, string> = {
  "Email Address": "email",
  "Full Name": "name",
  "Team Role": "role",
  "Joined At": "joined",
};

// Ids can't hold spaces: aria-labelledby reads a space as the start of the next id.
const slug = (text: string) => text.toLowerCase().replace(/\W+/g, "-");

export default function Page() {
  const [exporting, setExporting] = useState<string | null>(null);
  const [mapping, setMapping] = useState(defaultMap);
  const [imported, setImported] = useState(false);

  return (
    <main className="min-vh-100 px-4 md:px-7 py-7 mx-auto d-flex flex-column gap-5" style={{ maxWidth: "52rem" }}>
      <header className="border-bottom pb-4">
        <p className="fg-3 small mb-1">Settings</p>
        <h1 className="h2 mb-1" style={{ letterSpacing: "-0.04em" }}>
          Data export and import
        </h1>
        <p className="fg-3 mb-0">Download CSV exports or map columns from an uploaded file.</p>
      </header>

      <section className="d-flex flex-column gap-3">
        <h2 className="h4 mb-0">Export</h2>
        <Row className="g-3">
          {exportSets.map((set) => (
            <Col key={set.id} span={12} md={4}>
              <article className="border p-4 h-100 d-flex flex-column gap-3" style={{ borderRadius: "var(--radius)" }}>
                <div>
                  <p className="fw-medium mb-1">{set.label}</p>
                  <p className="fg-3 small mb-0">{set.rows}</p>
                </div>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  className="align-self-start"
                  onClick={() => setExporting(set.label)}
                >
                  <Download size={14} aria-hidden="true" />
                  Download CSV
                </Button>
              </article>
            </Col>
          ))}
        </Row>
        {exporting ? (
          <Alert>
            <AlertTitle>Export ready</AlertTitle>
            <AlertDescription>{exporting} CSV is ready in your downloads folder.</AlertDescription>
          </Alert>
        ) : null}
      </section>

      <section className="d-flex flex-column gap-3">
        <div className="d-flex flex-wrap align-items-end justify-content-between gap-3">
          <div>
            <h2 className="h4 mb-1">Import members</h2>
            <p className="fg-3 small mb-0">Map each CSV column to a workspace field.</p>
          </div>
          <div className="d-flex align-items-center gap-2">
            <Badge variant="outline">members-import.csv</Badge>
            <Button type="button" size="sm" variant="outline">
              <Upload size={14} aria-hidden="true" />
              Choose file
            </Button>
          </div>
        </div>

        <div className="border" style={{ borderRadius: "var(--radius)" }}>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>CSV column</TableHead>
                <TableHead>Maps to</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {csvColumns.map((column) => (
                <TableRow key={column}>
                  <TableCell className="font-monospace small">{column}</TableCell>
                  <TableCell>
                    <Field>
                      <FieldLabel className="visually-hidden" id={`map-${slug(column)}`}>
                        Map {column}
                      </FieldLabel>
                      <Select
                        value={mapping[column]}
                        onValueChange={(value) => setMapping((prev) => ({ ...prev, [column]: value }))}
                      >
                        <SelectTrigger aria-labelledby={`map-${slug(column)}`} data-bs-strategy="fixed">
                          <SelectValue placeholder="Choose field" />
                        </SelectTrigger>
                        <SelectContent>
                          {targets.map((target) => (
                            <SelectItem key={target.id} value={target.id}>
                              {target.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </Field>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        <div className="d-flex align-items-center gap-3">
          <Button type="button" onClick={() => setImported(true)}>
            Run import
          </Button>
          {imported ? (
            <span role="status" className="fg-3 small">
              12 rows queued for import.
            </span>
          ) : null}
        </div>
      </section>
    </main>
  );
}
