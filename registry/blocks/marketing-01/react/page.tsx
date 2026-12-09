const logos = ["Northwind", "Lumen", "Harbor", "Fieldnote", "Kinship", "Parcel", "Relay", "Oak"];

export default function Page() {
  return (
    <section className="px-7 py-11">
      <p className="fg-3 small mb-4">Used by teams who already shipped this quarter</p>
      <ul className="d-flex flex-wrap align-items-center gap-4 lg:gap-5 list-unstyled mb-0">
        {logos.map((name) => (
          <li key={name} className="fw-semibold" style={{ fontSize: "1.35rem", letterSpacing: "-0.04em", opacity: 0.72 }}>
            {name}
          </li>
        ))}
      </ul>
    </section>
  );
}
