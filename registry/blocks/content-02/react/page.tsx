import { Separator } from "@/components/ui/separator";
import { Typography, TypographyMuted } from "@/components/ui/typography";

import styles from "./page.module.css";

export default function Page() {
  return (
    <section className="px-7 py-11">
      <article className="mx-auto d-flex flex-column gap-4" style={{ maxWidth: "40rem" }}>
        <header>
          <TypographyMuted className="mb-2 small">Essay</TypographyMuted>
          <h1 className="h2 mb-0" style={{ letterSpacing: "-0.03em" }}>
            Quotes that interrupt without derailing
          </h1>
        </header>

        <Typography asChild>
          <div>
            <p>
              A block quote belongs in the flow. It keeps the same measure as the paragraphs around it, adds
              a bar on the start edge, and credits the speaker in a footer. Use it when someone else said the
              line you need.
            </p>

            <blockquote className="blockquote">
              <p className="mb-0">
                Clarity is not the same as simplicity. A clear sentence can still carry a hard idea; a simple
                sentence can still be wrong.
              </p>
              <footer className="blockquote-footer mt-2">Amina Okello, editorial notes</footer>
            </blockquote>

            <p>
              A pull quote is different. It lifts a sentence from the piece and sets it as a pause: larger
              type, hairline rules, no bar. It should still make sense if the reader never saw the surrounding
              paragraphs.
            </p>
          </div>
        </Typography>

        <figure className={`not-prose ${styles.pull}`}>
          <blockquote className="mb-0 border-0 p-0">
            <p className="mb-0">
              &ldquo;Write for the person who will skim once, then decide whether to stay.&rdquo;
            </p>
          </blockquote>
          <figcaption className={styles.pullCite}>From the third draft of this essay</figcaption>
        </figure>

        <Typography asChild>
          <div>
            <p>
              Keep both kinds scarce. Two pull quotes on one page start to look like marketing. One well-placed
              interrupt is enough to reset attention before the next section.
            </p>
            <p>
              When the quote is long, prefer the block form. When it is short and already appears nearby, the
              pull form earns its larger type.
            </p>
          </div>
        </Typography>

        <Separator />
        <TypographyMuted className="mb-0 small">
          Tip: do not invent a quote for the layout. If nothing in the draft is strong enough to pull, leave the
          space empty.
        </TypographyMuted>
      </article>
    </section>
  );
}
