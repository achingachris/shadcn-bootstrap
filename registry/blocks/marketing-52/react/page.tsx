export default function Page() {
  return (
    <aside className="px-7 py-11">
      <p className="fg-3 small mb-2">Written by</p>
      <h2 className="mb-3" style={{ fontSize: "clamp(2.5rem, 6vw, 4rem)", letterSpacing: "-0.05em", lineHeight: 0.95 }}>
        Elena Voss
      </h2>
      <p className="mb-3" style={{ maxWidth: "28rem" }}>
        Elena edits the journal and writes the Friday note. Before Acme she ran the letters desk at Fieldnote.
      </p>
      <a href="#">More from Elena</a>
    </aside>
  );
}
