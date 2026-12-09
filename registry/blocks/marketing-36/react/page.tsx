const values = [
  ["01", "The work comes first", "A feature has to earn its place on the project. If it does not help the review, it waits."],
  ["02", "Write the decision down", "A meeting that ends without a sentence did not end."],
  ["03", "Answer as ourselves", "Support mail is read by the people who build the thing."],
  ["04", "Stay small on purpose", "We add a surface only when the old one is finished."],
];

export default function Page() {
  return (
    <section className="px-7 py-11">
      <h2 className="mb-5" style={{ letterSpacing: "-0.03em" }}>
        How we decide
      </h2>
      <ol className="list-unstyled mb-0">
        {values.map(([n, title, body]) => (
          <li key={n} className="d-flex gap-4 py-4 border-top">
            <span className="fg-3" style={{ fontVariantNumeric: "tabular-nums" }}>
              {n}
            </span>
            <div style={{ maxWidth: "32rem" }}>
              <h3 className="h4 mb-2">{title}</h3>
              <p className="mb-0">{body}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
