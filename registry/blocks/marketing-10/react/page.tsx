const points = [
  ["01", "A project, not a pile of files", "The note, the files, and the decision stay together."],
  ["02", "A review that ends", "Someone approves it, and the thread closes. The history stays."],
  ["03", "A week you can read", "Friday writes itself from what actually changed."],
  ["04", "A guest when you need one", "Invite a client to one project. They never see the rest."],
];

export default function Page() {
  return (
    <section className="px-7 py-11">
      <h2 className="mb-5" style={{ letterSpacing: "-0.03em" }}>
        Four reasons teams stay
      </h2>
      <ol className="list-unstyled mb-0">
        {points.map(([index, title, body]) => (
          <li key={index} className="d-grid gap-3 py-4 border-top" style={{ gridTemplateColumns: "4rem 1fr" }}>
            <span className="fg-3" style={{ fontVariantNumeric: "tabular-nums" }}>
              {index}
            </span>
            <div>
              <h3 className="h4 mb-2">{title}</h3>
              <p className="fg-3 mb-0" style={{ maxWidth: "36rem" }}>
                {body}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
