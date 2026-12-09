export default function Page() {
  return (
    <section className="d-flex flex-column justify-content-between gap-5 px-7 py-11" style={{ minHeight: "70vh" }}>
      <h2 className="mb-0" style={{ maxWidth: "40rem", fontSize: "clamp(2.25rem, 5vw, 3.75rem)", letterSpacing: "-0.045em", lineHeight: 1.05 }}>
        Make the quiet version of the work the one people open.
      </h2>
      <div className="d-flex flex-column gap-4" style={{ maxWidth: "36rem" }}>
        <p className="mb-0">Acme started because the plan lived in three tools and the decision lived in none of them.</p>
        <p className="fg-3 mb-0">We are a small team in Nairobi. We answer the mail ourselves, and we ship on Fridays.</p>
      </div>
      <dl className="d-flex flex-wrap gap-5 mb-0 border-top pt-4">
        {[
          ["2019", "First project"],
          ["18k", "Teams today"],
          ["Nairobi", "Home"],
        ].map(([value, label]) => (
          <div key={label}>
            <dt className="fw-semibold" style={{ fontSize: "1.75rem", letterSpacing: "-0.04em" }}>
              {value}
            </dt>
            <dd className="fg-3 mb-0">{label}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
