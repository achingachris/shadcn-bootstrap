import { SiteHeader } from "@/components/site-header";
import styles from "./page.module.css";

export default function Page() {
  return (
    <div className="d-flex min-vh-100 flex-column">
      <SiteHeader />
      <section className={styles.hero}>
        <h1 className="h2 mb-2" style={{ color: "white" }}>Work that stays quiet</h1>
        <p className="mb-0" style={{ maxWidth: "28rem" }}>
          The bar is clear over the hero. Scroll, and it picks up the page background.
        </p>
      </section>
      <main className="d-flex flex-column gap-3 p-7" style={{ minHeight: "80vh" }}>
        <h2 className="h4 mb-0">After the fold</h2>
        <p className="fg-3 mb-0" style={{ maxWidth: "36rem" }}>
          Keep scrolling. The links stay readable once the hero has left the screen.
        </p>
        <div className="bg-1 rounded-7 flex-grow-1" />
      </main>
    </div>
  );
}
