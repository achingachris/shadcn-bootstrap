const press = [
  ["The Harbor Review", "A project tool that refuses to become a suite."],
  ["Fieldnote", "The Friday letter is the feature."],
  ["Northwind Daily", "Built for the team that already has too many tabs."],
];

export default function Page() {
  return (
    <section className="px-7 py-11">
      <h2 className="mb-5" style={{ letterSpacing: "-0.03em" }}>
        What they wrote
      </h2>
      <div className="d-flex flex-column gap-5">
        {press.map(([name, line]) => (
          <blockquote key={name} className="mb-0">
            <p className="mb-2" style={{ fontSize: "clamp(1.5rem, 3vw, 2rem)", letterSpacing: "-0.03em", lineHeight: 1.2 }}>
              {line}
            </p>
            <footer className="fg-3">{name}</footer>
          </blockquote>
        ))}
      </div>
      <p className="mt-5 mb-0 border-top pt-3 fg-3">Product of the year, 2025. Editors' pick, Fieldnote. Best new tool, Harbor.</p>
    </section>
  );
}
