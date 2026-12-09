import styles from "./page.module.css";

const events = [
  ["2019", "The first project", "We built Acme to run our own work, and we kept the parts we opened every day."],
  ["2021", "Other teams", "Northwind asked to use it. We charged for seats and answered the mail ourselves."],
  ["2023", "The review", "Approval moved onto the project. The side thread went away."],
  ["2026", "Still small", "The same product, more teams, and a Friday note that still goes out."],
];

export default function Page() {
  return (
    <section className="px-7 py-11">
      <h2 className="visually-hidden">A short history</h2>
      <ol className={styles.rail}>
        {events.map(([year, title, body]) => (
          <li key={year} className={styles.item}>
            <p className={styles.year}>{year}</p>
            <h3 className="h5 mb-2">{title}</h3>
            <p className="fg-3 mb-0">{body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
