import { Check, Minus } from "lucide-react";

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const rows = [
  ["The plan lives on the work", true, false],
  ["A review that closes", true, false],
  ["A guest on one project", true, false],
  ["A weekly note, already written", true, false],
  ["Another inbox", false, true],
  ["A Friday slide", false, true],
];

function Mark({ on }: { on: boolean }) {
  return on ? <Check size={16} aria-label="Yes" /> : <Minus size={16} className="fg-3" aria-label="No" />;
}

export default function Page() {
  return (
    <section className="px-7 py-11">
      <h2 className="mb-4" style={{ letterSpacing: "-0.03em" }}>
        Acme, beside the usual suite
      </h2>
      <Table aria-label="Acme, beside the usual suite" className="align-middle mb-0">
        <TableHeader>
          <TableRow>
            <TableHead scope="col"> </TableHead>
            <TableHead scope="col">Acme</TableHead>
            <TableHead scope="col">The usual suite</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map(([label, acme, usual]) => (
            <TableRow key={String(label)}>
              <TableHead scope="row" className="fw-medium">
                {label}
              </TableHead>
              <TableCell>
                <Mark on={Boolean(acme)} />
              </TableCell>
              <TableCell>
                <Mark on={Boolean(usual)} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </section>
  );
}
