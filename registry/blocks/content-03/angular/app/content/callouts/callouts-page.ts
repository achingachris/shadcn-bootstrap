import { ChangeDetectionStrategy, Component } from "@angular/core";
import { LucideAlertTriangle, LucideDynamicIcon, LucideInfo, LucideLightbulb, LucideOctagonAlert } from "@lucide/angular";

import { SbAlertImports } from "@/components/ui/alert";
import { SbTypography, SbTypographyMuted } from "@/components/ui/typography";

const callouts = [
  {
    key: "note",
    title: "Note",
    theme: "theme-info",
    icon: LucideInfo,
    body: "This section summarizes the default path. Skip it if you already finished the quickstart.",
  },
  {
    key: "tip",
    title: "Tip",
    theme: "theme-success",
    icon: LucideLightbulb,
    body: "Pin the preview beside the source file. Catching a missing label is faster than a full rebuild.",
  },
  {
    key: "warning",
    title: "Warning",
    theme: "theme-warning",
    icon: LucideAlertTriangle,
    body: "Changing the token file rebuilds every theme. Confirm light and dark before you merge.",
  },
  {
    key: "danger",
    title: "Danger",
    theme: "theme-danger",
    icon: LucideOctagonAlert,
    body: "Do not publish with a placeholder API key in the client bundle. Rotate any key that was committed.",
  },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-callouts-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideDynamicIcon, SbAlertImports, SbTypography, SbTypographyMuted],
  host: { class: "d-contents" },
  template: `
    <section class="px-7 py-11">
      <div class="mx-auto d-flex flex-column gap-5" style="max-width: 40rem">
        <header>
          <h1 class="h2 mb-2" style="letter-spacing: -0.03em">Callouts in running docs</h1>
          <p sbTypographyMuted class="mb-0">
            Four tones, one structure: a title, a short body, and an icon that matches the severity.
          </p>
        </header>

        <div sbTypography>
          <p>
            Place a callout where the reader is about to take an irreversible step, or where a side path
            would otherwise get buried in a paragraph. Keep the body to two sentences.
          </p>
        </div>

        <div class="d-flex flex-column gap-3">
          @for (callout of callouts; track callout.key) {
            <sb-alert class="d-flex gap-3" [class]="callout.theme">
              <svg [lucideIcon]="callout.icon" [size]="18" class="flex-shrink-0 mt-1" aria-hidden="true"></svg>
              <div class="min-w-0">
                <sb-alert-title>{{ callout.title }}</sb-alert-title>
                <sb-alert-description>{{ callout.body }}</sb-alert-description>
              </div>
            </sb-alert>
          }
        </div>
      </div>
    </section>
  `,
})
export class CalloutsPage {
  protected readonly callouts = callouts;
}
