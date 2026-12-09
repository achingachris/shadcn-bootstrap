export default function Page() {
  return (
    <article className="d-flex flex-column gap-4 px-7 py-11" style={{ maxWidth: "46rem" }}>
      <p className="fg-3 small mb-0">Northwind · a product team of 14 · since 2024</p>
      <blockquote className="mb-0" style={{ fontSize: "clamp(2rem, 4.5vw, 3.25rem)", fontWeight: 500, letterSpacing: "-0.045em", lineHeight: 1.05 }}>
        The hour came back, and the decisions are written down.
      </blockquote>
      <p className="mb-0" style={{ fontSize: "1.125rem", lineHeight: 1.55 }}>
        Amina Okonkwo, head of product, used to copy the week into a deck. The brief moved onto the project. Comments landed on the line, and on Friday the note was already written.
      </p>
    </article>
  );
}
