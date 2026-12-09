import styles from "./page.module.css";

const steps = [
  ["01", "Write the brief", "One page. The goal, the constraint, and who decides."],
  ["02", "Review it", "Comments land on the line. Someone approves, and the thread closes."],
  ["03", "Ship the note", "The week writes itself from what changed. You send it on Friday."],
];

export default function Page() {
  return (
    <section className="px-7 py-11">
      <h2 className="mb-5" style={{ letterSpacing: "-0.03em" }}>
        How a week goes
      </h2>
      <ol className={`${styles.steps} list-unstyled mb-0`}>
        {steps.map(([n, title, body]) => (
          <li key={n} className={styles.step}>
            <p className="fg-3 mb-3" style={{ fontVariantNumeric: "tabular-nums" }}>
              {n}
            </p>
            <h3 className="h4 mb-2">{title}</h3>
            <p className="mb-0" style={{ maxWidth: "22rem" }}>
              {body}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
