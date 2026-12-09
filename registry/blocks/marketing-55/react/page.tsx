import styles from "./page.module.css";

export default function Page() {
  return (
    <section className={styles.stage} aria-label="The studio on a simple map">
      <span className={styles.mark} aria-hidden="true" />
      <div className={styles.address}>
        <p className="fg-3 small mb-1">Weekdays, 9 to 5</p>
        <h2 className="h3 mb-2">14 Moi Avenue</h2>
        <p className="mb-0">Nairobi. Write before you come up. The door is on the side street.</p>
      </div>
    </section>
  );
}
