import { Button } from "@/components/ui/button";
import { Image } from "@/components/ui/image";

import styles from "./page.module.css";

const recent = [
  { id: "1", name: "Merino crew", price: "$86" },
  { id: "2", name: "Wide canvas pant", price: "$98" },
  { id: "3", name: "Boxy linen shirt", price: "$128" },
  { id: "4", name: "Wool scarf", price: "$64" },
  { id: "5", name: "Canvas tote", price: "$42" },
  { id: "6", name: "Cap toe oxford", price: "$210" },
];

export default function Page() {
  return (
    <section className="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style={{ maxWidth: "72rem" }}>
      <header className="d-flex flex-wrap align-items-end justify-content-between gap-2">
        <div>
          <p className="fg-3 small mb-1">Browsing</p>
          <h1 className="h4 mb-0" style={{ letterSpacing: "-0.03em" }}>
            Recently viewed
          </h1>
        </div>
        <Button asChild variant="link" size="sm" className="px-0">
          <a href="#">Clear history</a>
        </Button>
      </header>

      <div className={styles.scroller} role="list">
        {recent.map((item) => (
          <article key={item.id} className={styles.card} role="listitem">
            <a href="#" className="text-decoration-none d-flex flex-column gap-2" style={{ color: "inherit" }}>
              <div className="ratio-1x1 position-relative overflow-hidden d-block border">
                <Image src="/placeholder.svg" alt="" className="object-fit-cover position-absolute top-0 start-0 w-100 h-100" />
              </div>
              <div>
                <p className="mb-0 small fw-medium text-truncate">{item.name}</p>
                <p className="mb-0 small" style={{ fontVariantNumeric: "tabular-nums" }}>
                  {item.price}
                </p>
              </div>
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
