export default function Page() {
  return (
    <section className="d-flex flex-column gap-4 px-7 py-11">
      <p className="fg-3 small mb-0">Partners</p>
      <p className="mb-0" style={{ fontSize: "clamp(3rem, 8vw, 6rem)", fontWeight: 500, letterSpacing: "-0.05em", lineHeight: 0.9 }}>
        Northwind
        <br />
        Lumen
      </p>
      <p className="mb-0" style={{ maxWidth: "36rem", fontSize: "1.25rem", lineHeight: 1.45 }}>
        Harbor, Fieldnote, and Kinship support the room. Parcel, Relay, Oak, and Cedar are the community.
      </p>
    </section>
  );
}
