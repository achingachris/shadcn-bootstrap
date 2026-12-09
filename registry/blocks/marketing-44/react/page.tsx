import styles from "./page.module.css";

const shots = [
  ["A tall study of the studio wall", "3 / 4"],
  ["The desk, from above", "1 / 1"],
  ["A wide view of the room", "4 / 3"],
  ["Notes pinned in a column", "3 / 5"],
  ["The window in the afternoon", "4 / 5"],
  ["A square of the materials", "1 / 1"],
];

export default function Page() {
  return (
    <section className="px-7 py-11">
      <h2 className="visually-hidden">Pictures from the studio</h2>
      <div className={styles.masonry}>
        {shots.map(([alt, ratio]) => (
          <figure key={alt} className={styles.item}>
            <img src="/placeholder.svg" alt={alt} style={{ aspectRatio: ratio }} />
            <figcaption>{alt}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
