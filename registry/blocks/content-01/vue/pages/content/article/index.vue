<script setup lang="ts">
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Typography, TypographyLead, TypographyMuted } from "@/components/ui/typography";
import { Image, Figure, FigureCaption } from "@/components/ui/image";
</script>

<template>
  <section class="px-7 py-11">
    <article class="mx-auto d-flex flex-column gap-5" style="max-width: 42rem">
      <header class="d-flex flex-column gap-3">
        <div class="d-flex flex-wrap align-items-center gap-2">
          <Badge variant="outline">Design</Badge>
          <TypographyMuted class="mb-0 small">12 min read · May 2026</TypographyMuted>
        </div>
        <h1 class="mb-0" style="letter-spacing: -0.04em">How a reading column earns its width</h1>
        <TypographyLead class="mb-0">
          A narrow measure, clear figures, and footnotes that stay out of the way until you need them.
        </TypographyLead>
      </header>

      <Typography>
        <p>
          Most interfaces treat long text as a leftover. The column is too wide, the figures float without
          captions, and the sources hide in a footer nobody opens. A reading page does the opposite: it
          picks a measure, then protects it.
        </p>
        <p>
          Bootstrap's <code>.prose</code> class is enough for the body. Headings, lists, and links
          inherit the same rhythm. What you add around it (byline, figures, footnotes) should feel like
          the same document, not a dashboard bolted on.
        </p>

        <Figure class="not-prose my-5 w-100">
          <Image
            fluid
            src="/placeholder.svg"
            alt="A desk with a printed draft and a laptop open to a manuscript"
            class="w-100 object-fit-cover border"
            style="aspect-ratio: 16 / 9"
          />
          <FigureCaption class="mt-2">
            Figure 1. A draft that fits the column before it fits the layout software.
          </FigureCaption>
        </Figure>

        <h2>Figures that explain</h2>
        <p>
          Every image in the article should carry a caption that could stand alone in a table of figures.
          Prefer one full-width shot over a collage. If the image is decorative, leave it out.
        </p>
        <p>
          When you cite a claim, put a superscript that jumps to a footnote.<sup><a href="#fn-1" id="fnref-1">1</a></sup>
          Keep the note short. Link back so the reader can return without hunting.
        </p>

        <h2>Footnotes at the end</h2>
        <p>
          Collect sources after the last section, not in a sidebar. Sidebars compete with the measure;
          a numbered list at the bottom does not.<sup><a href="#fn-2" id="fnref-2">2</a></sup>
        </p>
      </Typography>

      <Separator />

      <footer aria-label="Footnotes">
        <h2 class="h6 text-uppercase fg-3 mb-3" style="letter-spacing: 0.06em">Footnotes</h2>
        <ol class="d-flex flex-column gap-3 ps-4 mb-0 small">
          <li id="fn-1">
            Bringhurst, Robert. <cite>The Elements of Typographic Style</cite>. See also the note on line
            length. <a href="#fnref-1" aria-label="Back to reference 1">↩</a>
          </li>
          <li id="fn-2">
            Footnotes belong with the article, not in a site-wide footer.
            <a href="#fnref-2" aria-label="Back to reference 2">↩</a>
          </li>
        </ol>
      </footer>
    </article>
  </section>
</template>
