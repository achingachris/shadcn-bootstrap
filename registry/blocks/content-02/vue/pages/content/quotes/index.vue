<script setup lang="ts">
import { Separator } from "@/components/ui/separator";
import { Typography, TypographyMuted } from "@/components/ui/typography";
</script>

<template>
  <section class="px-7 py-11">
    <article class="mx-auto d-flex flex-column gap-4" style="max-width: 40rem">
      <header>
        <TypographyMuted class="mb-2 small">Essay</TypographyMuted>
        <h1 class="h2 mb-0" style="letter-spacing: -0.03em">Quotes that interrupt without derailing</h1>
      </header>

      <Typography>
        <p>
          A block quote belongs in the flow. It keeps the same measure as the paragraphs around it, adds
          a bar on the start edge, and credits the speaker in a footer. Use it when someone else said the
          line you need.
        </p>

        <blockquote class="blockquote">
          <p class="mb-0">
            Clarity is not the same as simplicity. A clear sentence can still carry a hard idea; a simple
            sentence can still be wrong.
          </p>
          <footer class="blockquote-footer mt-2">Amina Okello, editorial notes</footer>
        </blockquote>

        <p>
          A pull quote is different. It lifts a sentence from the piece and sets it as a pause: larger
          type, hairline rules, no bar. It should still make sense if the reader never saw the surrounding
          paragraphs.
        </p>
      </Typography>

      <figure :class="['not-prose', $style.pull]">
        <blockquote class="mb-0 border-0 p-0">
          <p class="mb-0">&ldquo;Write for the person who will skim once, then decide whether to stay.&rdquo;</p>
        </blockquote>
        <figcaption :class="$style.pullCite">From the third draft of this essay</figcaption>
      </figure>

      <Typography>
        <p>
          Keep both kinds scarce. Two pull quotes on one page start to look like marketing. One well-placed
          interrupt is enough to reset attention before the next section.
        </p>
        <p>
          When the quote is long, prefer the block form. When it is short and already appears nearby, the
          pull form earns its larger type.
        </p>
      </Typography>

      <Separator />
      <TypographyMuted class="mb-0 small">
        Tip: do not invent a quote for the layout. If nothing in the draft is strong enough to pull, leave the
        space empty.
      </TypographyMuted>
    </article>
  </section>
</template>

<style module>
@layer custom {
  .pull {
    margin-block: 2.5rem;
    padding-block: 1.5rem;
    border-block: 1px solid var(--border);
    font-size: clamp(1.5rem, 3vw, 2rem);
    font-weight: 600;
    letter-spacing: -0.03em;
    line-height: 1.25;
    text-wrap: balance;
  }

  .pullCite {
    display: block;
    margin-top: 0.75rem;
    font-size: 0.875rem;
    font-weight: 400;
    letter-spacing: 0;
    color: var(--bs-fg-3);
  }

  @media (prefers-reduced-motion: no-preference) {
    .pull {
      transition: border-color 150ms ease;
    }
  }
}
</style>
