import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { LucideCheckCircle2, LucideChevronDown, LucideChevronUp } from "@lucide/angular";
import { SbAvatarImports } from "@/components/ui/avatar";
import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbSeparator } from "@/components/ui/separator";

type Answer = { id: string; author: string; initials: string; body: string; votes: number; accepted?: boolean };

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-qa-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideCheckCircle2, LucideChevronDown, LucideChevronUp, SbAvatarImports, SbBadge, SbButton, SbSeparator],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 44rem">
      <article class="d-flex gap-3">
        <div class="d-flex flex-column align-items-center gap-1" style="min-width: 2.5rem">
          <button sbButton type="button" size="icon-sm" variant="ghost" aria-label="Upvote question" (click)="qVotes.set(qVotes() + 1)">
            <svg lucideChevronUp [size]="18"></svg>
          </button>
          <span class="fw-semibold" style="font-variant-numeric: tabular-nums">{{ qVotes() }}</span>
          <button sbButton type="button" size="icon-sm" variant="ghost" aria-label="Downvote question" (click)="qVotes.set(qVotes() - 1)">
            <svg lucideChevronDown [size]="18"></svg>
          </button>
        </div>
        <div class="min-w-0">
          <div class="d-flex flex-wrap gap-2 mb-2">
            <span sbBadge variant="outline">CSS</span>
            <span sbBadge variant="outline">Bootstrap 6</span>
          </div>
          <h1 class="h3 mb-3" style="letter-spacing: -0.03em">
            Where should custom component styles live relative to Bootstrap layers?
          </h1>
          <p class="mb-3" style="line-height: 1.6">
            We are porting a card and need the cascade to respect helpers and utilities. What is the recommended layer and bridge setup?
          </p>
          <div class="d-flex align-items-center gap-2 fg-3 small">
            <sb-avatar><sb-avatar-fallback>JP</sb-avatar-fallback></sb-avatar>
            Asked by Jon Park · 4h ago
          </div>
        </div>
      </article>

      <sb-separator />

      <h2 class="h5 mb-0">{{ answers().length }} answers</h2>

      <ul class="list-unstyled d-flex flex-column gap-4 mb-0">
        @for (a of sorted(); track a.id) {
          <li
            class="d-flex gap-3 border p-3"
            style="border-radius: var(--radius)"
            [style.border-color]="a.accepted ? 'var(--foreground)' : null"
          >
            <div class="d-flex flex-column align-items-center gap-1">
              <button sbButton type="button" size="icon-sm" variant="ghost" aria-label="Upvote answer" (click)="voteAnswer(a.id, 1)">
                <svg lucideChevronUp [size]="18"></svg>
              </button>
              <span class="fw-semibold" style="font-variant-numeric: tabular-nums">{{ a.votes }}</span>
              <button sbButton type="button" size="icon-sm" variant="ghost" aria-label="Downvote answer" (click)="voteAnswer(a.id, -1)">
                <svg lucideChevronDown [size]="18"></svg>
              </button>
              <button
                sbButton
                type="button"
                size="icon-sm"
                variant="ghost"
                [attr.aria-label]="a.accepted ? 'Accepted answer' : 'Accept answer'"
                [attr.aria-pressed]="!!a.accepted"
                (click)="accept(a.id)"
              >
                <svg lucideCheckCircle2 [size]="18" [style.color]="a.accepted ? 'var(--foreground)' : null"></svg>
              </button>
            </div>
            <div class="min-w-0">
              @if (a.accepted) {
                <p class="small fw-medium mb-2">Accepted answer</p>
              }
              <p class="mb-3" style="line-height: 1.6">{{ a.body }}</p>
              <div class="d-flex align-items-center gap-2 small fg-3">
                <sb-avatar><sb-avatar-fallback>{{ a.initials }}</sb-avatar-fallback></sb-avatar>
                {{ a.author }}
              </div>
            </div>
          </li>
        }
      </ul>
    </main>
  `,
})
export class QaPage {
  protected readonly qVotes = signal(12);
  protected readonly answers = signal<Answer[]>([
    {
      id: "a1",
      author: "Mei Lin",
      initials: "ML",
      votes: 8,
      accepted: true,
      body: "Put shadcn-bootstrap rules in @layer custom, keep the bridge :root unlayered, and confirm class names in bootstrap.css before you write utilities.",
    },
    {
      id: "a2",
      author: "Samir Rahman",
      initials: "SR",
      votes: 3,
      body: "Responsive prefixes flipped in v6: use md:d-flex, not d-md-flex. That alone fixed most of our layout bugs.",
    },
  ]);

  // The accepted answer first, then the rest by votes.
  protected readonly sorted = computed(() =>
    this.answers()
      .slice()
      .sort((a, b) => Number(b.accepted) - Number(a.accepted) || b.votes - a.votes),
  );

  protected voteAnswer(id: string, delta: 1 | -1) {
    this.answers.update((prev) => prev.map((a) => (a.id === id ? { ...a, votes: a.votes + delta } : a)));
  }

  protected accept(id: string) {
    this.answers.update((prev) => prev.map((a) => ({ ...a, accepted: a.id === id })));
  }
}
