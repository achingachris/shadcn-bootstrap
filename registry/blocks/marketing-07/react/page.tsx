export default function Page() {
  return (
    <section className="d-flex min-vh-100 flex-column justify-content-end gap-4 px-7 py-11" style={{ maxWidth: "52rem" }}>
      <blockquote className="mb-0" style={{ fontSize: "clamp(2.25rem, 5vw, 3.75rem)", letterSpacing: "-0.045em", lineHeight: 1.05, fontWeight: 600 }}>
        The quiet version of the product is the one my team actually opens.
      </blockquote>
      <p className="mb-0">
        Elena Voss <span className="fg-3">Editor, Fieldnote</span>
      </p>
    </section>
  );
}
