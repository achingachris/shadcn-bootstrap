import { Check, Minus } from "lucide-react";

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
      <div className="table-responsive">
        <table className="table align-middle mb-0">
          <thead>
            <tr>
              <th scope="col"> </th>
              <th scope="col">Acme</th>
              <th scope="col">The usual suite</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([label, acme, usual]) => (
              <tr key={String(label)}>
                <th scope="row" className="fw-medium">
                  {label}
                </th>
                <td>
                  <Mark on={Boolean(acme)} />
                </td>
                <td>
                  <Mark on={Boolean(usual)} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
