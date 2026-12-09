import styles from "./page.module.css";

const quotes = [
  ["The review happens where the work is.", "Amina Okonkwo, Northwind"],
  ["We dropped the status meeting. The note at the end of the week says what changed, who decided, and what is next.", "Jordan Kim, Lumen"],
  ["I can see what shipped without asking.", "Mei Lin, Harbor"],
  ["Setup took an afternoon. We pointed it at the project we were already late on, and the board was useful the same day.", "Samir Rahman, Parcel"],
  ["The quiet version of the product is the one my team actually opens.", "Elena Voss, Fieldnote"],
  ["Finance stopped asking me for a slide. The numbers live on the project.", "Noah Adeyemi, Kinship"],
];

export default function Page() {
  return (
    <section className="px-7 py-11">
      <h2 className="mb-5" style={{ maxWidth: "16rem", letterSpacing: "-0.03em" }}>
        In their words
      </h2>
      <div className={styles.masonry}>
        {quotes.map(([text, by]) => (
          <figure key={by} className={`${styles.item} mb-0`}>
            <blockquote className="mb-2" style={{ fontSize: text.length < 60 ? "1.5rem" : "1.05rem", letterSpacing: "-0.02em", lineHeight: 1.35 }}>
              {text}
            </blockquote>
            <figcaption className="fg-3 small">{by}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
