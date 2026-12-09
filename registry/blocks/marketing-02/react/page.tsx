const stats = [
  ["18k", "teams"],
  ["99.98%", "uptime"],
  ["4.8", "average rating"],
  ["120", "countries"],
];

export default function Page() {
  return (
    <section className="px-7 py-11">
      <dl className="d-flex flex-wrap mb-0 border-top border-bottom">
        {stats.map(([value, label]) => (
          <div key={label} className="py-4 pe-5 me-5 border-end" style={{ minWidth: "9rem" }}>
            <dt className="fw-semibold mb-1" style={{ fontSize: "2.75rem", letterSpacing: "-0.05em", lineHeight: 1, fontVariantNumeric: "tabular-nums" }}>
              {value}
            </dt>
            <dd className="fg-3 mb-0">{label}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
