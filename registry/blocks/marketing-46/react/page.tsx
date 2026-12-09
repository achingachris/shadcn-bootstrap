const speakers = [
  ["Amina Okonkwo", "The state of the work", "Northwind"],
  ["Mei Lin", "Reviews that end", "Harbor"],
  ["Jordan Kim", "A quieter interface", "Lumen"],
  ["Elena Voss", "The Friday note", "Fieldnote"],
];

export default function Page() {
  return (
    <section className="px-7 py-11">
      <h2 className="visually-hidden">Who is on stage</h2>
      <ol className="list-unstyled mb-0">
        {speakers.map(([name, talk, org], index) => (
          <li key={name} className="d-flex gap-4 align-items-baseline border-top py-4">
            <span className="fg-3" style={{ width: "2rem", fontVariantNumeric: "tabular-nums" }}>
              0{index + 1}
            </span>
            <div>
              <h3 className="mb-1" style={{ fontSize: "clamp(1.75rem, 3vw, 2.75rem)", fontWeight: 500, letterSpacing: "-0.04em", lineHeight: 1 }}>
                {name}
              </h3>
              <p className="mb-0">
                {talk}
                <span className="fg-3"> · {org}</span>
              </p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
