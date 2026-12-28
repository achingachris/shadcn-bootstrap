"use client";

import { useMemo, useState } from "react";
import { Play } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Col, Row } from "@/components/ui/grid";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const dimensions = ["Project", "Owner", "Week"] as const;
const measures = ["Hours", "Tasks closed", "Incidents"] as const;

const raw = [
  { project: "Blocks catalog", owner: "Amara", week: "W10", hours: 38, tasks: 12, incidents: 0 },
  { project: "Blocks catalog", owner: "Noah", week: "W10", hours: 22, tasks: 7, incidents: 1 },
  { project: "Theme generator", owner: "Noah", week: "W10", hours: 18, tasks: 4, incidents: 0 },
  { project: "Docs coverage", owner: "Priya", week: "W11", hours: 30, tasks: 9, incidents: 0 },
  { project: "CLI scaffolding", owner: "Claire", week: "W11", hours: 16, tasks: 3, incidents: 2 },
];

export default function Page() {
  const [dims, setDims] = useState<string[]>(["Project", "Owner"]);
  const [meas, setMeas] = useState<string[]>(["Hours", "Tasks closed"]);
  const [ran, setRan] = useState(true);

  const toggle = (list: string[], value: string, setter: (next: string[]) => void) => {
    setter(list.includes(value) ? list.filter((item) => item !== value) : [...list, value]);
    setRan(false);
  };

  const preview = useMemo(() => {
    if (!ran || dims.length === 0 || meas.length === 0) return [];
    const groups = new Map<string, { keys: string[]; values: number[] }>();
    for (const row of raw) {
      const keys = dims.map((dim) => {
        if (dim === "Project") return row.project;
        if (dim === "Owner") return row.owner;
        return row.week;
      });
      const values = meas.map((measure) => {
        if (measure === "Hours") return row.hours;
        if (measure === "Tasks closed") return row.tasks;
        return row.incidents;
      });
      const group = groups.get(keys.join("|"));
      if (group) group.values = group.values.map((value, i) => value + values[i]);
      else groups.set(keys.join("|"), { keys, values });
    }
    return [...groups.values()];
  }, [dims, meas, ran]);

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style={{ maxWidth: "74rem" }}>
      <header className="d-flex flex-wrap align-items-end justify-content-between gap-3">
        <div>
          <p className="fg-3 small mb-1">Analytics</p>
          <h1 className="h2 mb-0" style={{ letterSpacing: "-0.04em" }}>
            Report builder
          </h1>
        </div>
        <Button type="button" size="sm" onClick={() => setRan(true)} disabled={dims.length === 0 || meas.length === 0}>
          <Play size={14} aria-hidden="true" />
          Run preview
        </Button>
      </header>

      <Row className="g-4">
        <Col md={4} className="d-flex flex-column gap-4">
          <section className="border p-4 d-flex flex-column gap-3" style={{ borderRadius: "var(--radius)" }}>
            <h2 className="h6 mb-0">Dimensions</h2>
            {dimensions.map((dim) => (
              <label key={dim} className="d-flex align-items-center gap-2 small" style={{ cursor: "pointer" }}>
                <Checkbox checked={dims.includes(dim)} onCheckedChange={() => toggle(dims, dim, setDims)} />
                {dim}
              </label>
            ))}
          </section>
          <section className="border p-4 d-flex flex-column gap-3" style={{ borderRadius: "var(--radius)" }}>
            <h2 className="h6 mb-0">Measures</h2>
            {measures.map((measure) => (
              <label key={measure} className="d-flex align-items-center gap-2 small" style={{ cursor: "pointer" }}>
                <Checkbox checked={meas.includes(measure)} onCheckedChange={() => toggle(meas, measure, setMeas)} />
                {measure}
              </label>
            ))}
          </section>
        </Col>

        <Col md={8}>
          <div className="border overflow-x-auto" style={{ borderRadius: "var(--radius)" }}>
            <div className="px-4 py-3 border-bottom d-flex align-items-center justify-content-between gap-2">
              <h2 className="h6 mb-0">Preview</h2>
              <Badge variant="outline">{ran ? `${preview.length} rows` : "Stale"}</Badge>
            </div>
            {!ran ? (
              <p className="fg-3 small mb-0 p-4">Selection changed. Run preview to refresh the table.</p>
            ) : preview.length === 0 ? (
              <p className="fg-3 small mb-0 p-4">Pick at least one dimension and one measure.</p>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    {dims.map((dim) => (
                      <TableHead key={dim}>{dim}</TableHead>
                    ))}
                    {meas.map((measure) => (
                      <TableHead key={measure} className="text-end">
                        {measure}
                      </TableHead>
                    ))}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {preview.map((row) => (
                    <TableRow key={row.keys.join("|")}>
                      {row.keys.map((key, i) => (
                        <TableCell key={dims[i]}>{key}</TableCell>
                      ))}
                      {row.values.map((value, i) => (
                        <TableCell key={meas[i]} className="text-end font-monospace small">
                          {value}
                        </TableCell>
                      ))}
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
