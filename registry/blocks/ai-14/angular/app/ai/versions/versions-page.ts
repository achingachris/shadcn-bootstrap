import { ChangeDetectionStrategy, Component, DestroyRef, computed, inject, signal } from "@angular/core";
import { LucideCheck, LucideCopy, LucidePencil, LucideRefreshCw } from "@lucide/angular";

import { SbAvatarImports } from "@/components/ui/avatar";
import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbBubbleImports } from "@/components/ui/bubble";
import { SbMessageImports } from "@/components/ui/message";
import { SbMessageScrollerImports } from "@/components/ui/message-scroller";
import { SbTextarea } from "@/components/ui/textarea";

const VERSIONS = [
  "Lead with the revoke path, then the 14-day expiry, then the seat-free benefit.",
  "External reviewers get a signed link scoped to one brief. Links expire in 14 days and can be revoked instantly.",
  "Issue a time-boxed review link. No workspace seat required. Owners revoke in one click.",
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-versions-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    LucideCheck,
    LucideCopy,
    LucidePencil,
    LucideRefreshCw,
    SbAvatarImports,
    SbBadge,
    SbButton,
    SbBubbleImports,
    SbMessageImports,
    SbMessageScrollerImports,
    SbTextarea,
  ],
  host: { class: "d-contents" },
  template: `
    <div class="min-vh-100 d-flex flex-column bg-body">
      <header class="px-4 py-3 border-bottom d-flex flex-wrap align-items-center justify-content-between gap-3">
        <div>
          <p class="small fg-3 mb-0">Response controls</p>
          <h1 class="h5 mb-0" style="letter-spacing: -0.03em">Regenerate, edit, copy</h1>
        </div>
        <span sbBadge variant="outline">Version {{ version() + 1 }} of {{ texts().length }}</span>
      </header>

      <sb-message-scroller class="flex-grow-1" style="min-height: 0">
        <sb-message-scroller-content class="px-4 py-5 mx-auto w-100 d-flex flex-column gap-5" style="max-width: 42rem">
          <sb-message align="end">
            <sb-message-avatar>
              <sb-avatar size="sm">
                <sb-avatar-fallback>You</sb-avatar-fallback>
              </sb-avatar>
            </sb-message-avatar>
            <sb-message-content>
              <sb-bubble align="end">
                <sb-bubble-content>Rewrite the guest review links blurb for an exec brief.</sb-bubble-content>
              </sb-bubble>
            </sb-message-content>
          </sb-message>

          <sb-message>
            <sb-message-avatar>
              <sb-avatar size="sm">
                <sb-avatar-fallback>AI</sb-avatar-fallback>
              </sb-avatar>
            </sb-message-avatar>
            <sb-message-content>
              <sb-message-header>Assistant</sb-message-header>
              @if (editing()) {
                <div class="d-flex flex-column gap-2">
                  <label for="ai-14-edit" class="visually-hidden">Edit reply</label>
                  <textarea sbTextarea id="ai-14-edit" rows="4" [value]="draft()" (input)="onDraftInput($event)"></textarea>
                  <div class="d-flex gap-2">
                    <button sbButton type="button" size="sm" (click)="saveEdit()">Save version</button>
                    <button sbButton type="button" size="sm" variant="ghost" (click)="cancelEdit()">Cancel</button>
                  </div>
                </div>
              } @else {
                <sb-bubble variant="secondary">
                  <sb-bubble-content>{{ current() }}</sb-bubble-content>
                </sb-bubble>
              }
              <sb-message-footer>
                <div class="d-flex flex-wrap align-items-center gap-1" role="group" aria-label="Reply actions">
                  <button
                    sbButton
                    type="button"
                    size="sm"
                    variant="ghost"
                    [disabled]="version() === 0"
                    aria-label="Previous version"
                    (click)="previous()"
                  >
                    Prev
                  </button>
                  <span class="small fg-3 px-1" style="font-variant-numeric: tabular-nums">
                    {{ version() + 1 }}/{{ texts().length }}
                  </span>
                  <button
                    sbButton
                    type="button"
                    size="sm"
                    variant="ghost"
                    [disabled]="version() === texts().length - 1"
                    aria-label="Next version"
                    (click)="next()"
                  >
                    Next
                  </button>
                  <button sbButton type="button" size="sm" variant="ghost" (click)="regenerate()">
                    <svg lucideRefreshCw [size]="14" aria-hidden="true"></svg>
                    Regenerate
                  </button>
                  <button sbButton type="button" size="sm" variant="ghost" (click)="startEdit()">
                    <svg lucidePencil [size]="14" aria-hidden="true"></svg>
                    Edit
                  </button>
                  <button sbButton type="button" size="sm" variant="ghost" (click)="copy()">
                    @if (copied()) {
                      <svg lucideCheck [size]="14" aria-hidden="true"></svg>
                    } @else {
                      <svg lucideCopy [size]="14" aria-hidden="true"></svg>
                    }
                    {{ copied() ? "Copied" : "Copy" }}
                  </button>
                </div>
              </sb-message-footer>
            </sb-message-content>
          </sb-message>
        </sb-message-scroller-content>
      </sb-message-scroller>
    </div>
  `,
})
export class VersionsPage {
  protected readonly version = signal(0);
  protected readonly editing = signal(false);
  protected readonly draft = signal(VERSIONS[0]);
  protected readonly copied = signal(false);
  protected readonly texts = signal([...VERSIONS]);
  protected readonly current = computed(() => this.texts()[this.version()]);
  private copyTimer: number | null = null;

  constructor() {
    inject(DestroyRef).onDestroy(() => {
      if (this.copyTimer != null) window.clearTimeout(this.copyTimer);
    });
  }

  protected onDraftInput(event: Event) {
    this.draft.set((event.target as HTMLTextAreaElement).value);
  }

  protected previous() {
    this.version.update((value) => Math.max(0, value - 1));
  }

  protected next() {
    this.version.update((value) => Math.min(this.texts().length - 1, value + 1));
  }

  protected regenerate() {
    this.editing.set(false);
    this.version.update((value) => (value + 1) % this.texts().length);
  }

  protected startEdit() {
    this.draft.set(this.current());
    this.editing.set(true);
  }

  protected cancelEdit() {
    this.draft.set(this.current());
    this.editing.set(false);
  }

  protected saveEdit() {
    const next = this.draft().trim();
    if (!next) return;
    const version = this.version();
    this.texts.update((prev) => prev.map((item, index) => (index === version ? next : item)));
    this.editing.set(false);
  }

  protected async copy() {
    try {
      await navigator.clipboard.writeText(this.current());
      this.copied.set(true);
      if (this.copyTimer != null) window.clearTimeout(this.copyTimer);
      this.copyTimer = window.setTimeout(() => this.copied.set(false), 1500);
    } catch {
      this.copied.set(false);
    }
  }
}
