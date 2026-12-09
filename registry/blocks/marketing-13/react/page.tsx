import styles from "./page.module.css";

const cells = [
  ["Guests", "A client sees one project."],
  ["Files", "They sit on the note they belong to."],
  ["Decisions", "The approval stays next to the change."],
  ["The API", "Read a project from the tools you run."],
];

export default function Page() {
  return (
    <section className="px-7 py-11">
      <h2 className="mb-4" style={{ letterSpacing: "-0.03em" }}>
        The week, and the pieces around it
      </h2>
      <div className={styles.bento}>
        <article className={styles.lead}>
          <p className="mb-0" style={{ opacity: 0.72 }}>
            Friday
          </p>
          <div>
            <p className="mb-2" style={{ fontSize: "clamp(2rem, 4vw, 3rem)", letterSpacing: "-0.045em", lineHeight: 1.05, fontWeight: 600 }}>
              The week, written down.
            </p>
            <p className="mb-0" style={{ maxWidth: "22rem", opacity: 0.8 }}>
              Friday collects what changed. You edit the sentences, not the structure.
            </p>
          </div>
        </article>
        {cells.map(([title, body]) => (
          <article key={title} className={styles.cell}>
            <h3 className="h5 mb-2">{title}</h3>
            <p className="mb-0">{body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
