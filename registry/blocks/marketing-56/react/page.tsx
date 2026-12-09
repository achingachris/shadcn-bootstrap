export default function Page() {
  return (
    <section className="d-flex flex-column gap-5 px-7 py-11">
      <div>
        <p className="fg-3 small mb-2">Write to us</p>
        <a href="mailto:hello@acme.com" className="fg-body text-decoration-none" style={{ fontSize: "clamp(2.25rem, 6vw, 4.5rem)", fontWeight: 500, letterSpacing: "-0.05em", lineHeight: 1 }}>
          hello@acme.com
        </a>
      </div>
      <dl className="d-flex flex-column sm:flex-row gap-4 mb-0 border-top pt-4">
        <div>
          <dt className="fg-3 small">Phone</dt>
          <dd className="mb-0">
            <a href="tel:+254200000000">+254 20 000 0000</a>
          </dd>
        </div>
        <div>
          <dt className="fg-3 small">Studio</dt>
          <dd className="mb-0">14 Moi Avenue, Nairobi</dd>
        </div>
      </dl>
    </section>
  );
}
