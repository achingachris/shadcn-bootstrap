import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Image } from "@/components/ui/image";

import styles from "./page.module.css";

const title = {
  color: "white",
  fontSize: "clamp(2.5rem, 6vw, 4.25rem)",
  letterSpacing: "-0.04em",
  lineHeight: 1.02,
  fontWeight: 600,
};

export default function Page() {
  return (
    <section className={styles.hero}>
      <Image fluid src="/placeholder.svg" alt="" />
      <div className="d-flex flex-column align-items-start gap-4 p-7" style={{ maxWidth: "40rem" }}>
        <p className="mb-0 small" style={{ color: "rgb(255 255 255 / 75%)" }}>
          Field notes, issue 12
        </p>
        <h1 className="mb-0" style={title}>
          A photograph, and the words on top of it
        </h1>
        <p className="mb-0" style={{ color: "rgb(255 255 255 / 82%)", maxWidth: "32rem", fontSize: "1.0625rem", lineHeight: 1.6 }}>
          Swap the image for your own. The type stays at the bottom, over a gradient, so it reads on a light or a dark picture.
        </p>
        <Button size="lg" className="gap-2" asChild>
          <a href="#">
            Read the story
            <ArrowRight />
          </a>
        </Button>
      </div>
    </section>
  );
}
