import { Button } from "@/components/ui/button";
import { Image } from "@/components/ui/image";

import styles from "./page.module.css";

const title = {
  color: "white",
  fontSize: "clamp(2.5rem, 6vw, 4rem)",
  letterSpacing: "-0.04em",
  lineHeight: 1.05,
  fontWeight: 600,
};

export default function Page() {
  return (
    <div>
      <div className={styles.backdrop} aria-hidden="true">
        <Image fluid src="/placeholder.svg" alt="" />
        <div className={styles.color} />
      </div>
      <section className={styles.hero}>
        <div className="d-flex flex-column align-items-start gap-4 p-7" style={{ maxWidth: "40rem" }}>
          <h1 className="mb-0" style={title}>
            The picture stays. The page comes up.
          </h1>
          <p className="mb-0" style={{ color: "rgb(255 255 255 / 88%)", fontSize: "1.0625rem", lineHeight: 1.6 }}>
            The photograph and the color are fixed. Scroll, and the next section moves up over them.
          </p>
          <Button size="lg" asChild>
            <a href="#next">Scroll</a>
          </Button>
        </div>
      </section>
      <main id="next" className={`${styles.sheet} d-flex flex-column gap-3 p-7`}>
        <h2 className="h4 mb-0">Over the picture</h2>
        <p className="fg-3 mb-0" style={{ maxWidth: "36rem" }}>
          This block is a solid color. It covers the photograph as it scrolls up, and the photograph does not move with it.
        </p>
        <div className="bg-1 rounded-7 flex-grow-1" />
      </main>
    </div>
  );
}
