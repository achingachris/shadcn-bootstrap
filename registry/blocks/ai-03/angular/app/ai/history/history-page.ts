import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { LucidePlus, LucideSearch } from "@lucide/angular";

import { SbAvatarImports } from "@/components/ui/avatar";
import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbBubbleImports } from "@/components/ui/bubble";
import { SbInput } from "@/components/ui/input";
import { SbMessageImports } from "@/components/ui/message";
import { SbMessageScrollerImports } from "@/components/ui/message-scroller";
import { SbScrollArea } from "@/components/ui/scroll-area";
import { SbSeparator } from "@/components/ui/separator";
import { SbTextarea } from "@/components/ui/textarea";

type Conversation = {
  id: string;
  title: string;
  preview: string;
  dateGroup: "Today" | "Yesterday" | "Last 7 days";
  messages: { role: "user" | "assistant"; text: string }[];
};

const conversations: Conversation[] = [
  {
    id: "c1",
    title: "Release notes draft",
    preview: "Tighten the alpha.2 section",
    dateGroup: "Today",
    messages: [
      { role: "user", text: "Draft release notes for Bootstrap alpha.2 token changes." },
      {
        role: "assistant",
        text: "Lead with the color token rename, then call out the form control class map. Keep each bullet under two lines.",
      },
    ],
  },
  {
    id: "c2",
    title: "Sidebar density",
    preview: "Compact vs comfortable",
    dateGroup: "Today",
    messages: [
      { role: "user", text: "Compare compact and comfortable density for the history list." },
      {
        role: "assistant",
        text: "Compact fits twelve rows above the fold. Comfortable wins when titles wrap past one line.",
      },
    ],
  },
  {
    id: "c3",
    title: "Citation style",
    preview: "Numbered footnotes",
    dateGroup: "Yesterday",
    messages: [
      { role: "user", text: "Should citations be inline or in a side panel?" },
      {
        role: "assistant",
        text: "Use superscript numbers in the answer and keep the source list in a side panel for scanning.",
      },
    ],
  },
  {
    id: "c4",
    title: "Model routing",
    preview: "Fast vs deep agents",
    dateGroup: "Last 7 days",
    messages: [
      { role: "user", text: "When should we route to the deep research agent?" },
      {
        role: "assistant",
        text: "Route when the prompt asks for multi-source synthesis or more than three tool calls.",
      },
    ],
  },
];

const groups = ["Today", "Yesterday", "Last 7 days"] as const;

// The page's own classes are history-* and active-item rather than React's module names (sidebar, active):
// Angular keeps class names as written, and the bundle's .sidebar and Bootstrap's .btn.active would style them.
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-history-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    LucidePlus,
    LucideSearch,
    SbAvatarImports,
    SbBadge,
    SbButton,
    SbBubbleImports,
    SbInput,
    SbMessageImports,
    SbMessageScrollerImports,
    SbScrollArea,
    SbSeparator,
    SbTextarea,
  ],
  host: { class: "d-contents" },
  template: `
    <div class="history-shell">
      <aside class="history-sidebar d-flex flex-column bg-1">
        <div class="p-3 d-flex flex-column gap-3">
          <div class="d-flex align-items-center justify-content-between gap-2">
            <h1 class="h6 mb-0" style="letter-spacing: -0.03em">History</h1>
            <button sbButton type="button" size="sm" variant="outline" aria-label="New chat">
              <svg lucidePlus [size]="14" aria-hidden="true"></svg>
              New
            </button>
          </div>
          <div class="position-relative">
            <svg
              lucideSearch
              [size]="14"
              aria-hidden="true"
              class="fg-3 position-absolute"
              style="inset-inline-start: 0.75rem; top: 50%; transform: translateY(-50%)"
            ></svg>
            <input
              sbInput
              [value]="query()"
              (input)="onQuery($event)"
              placeholder="Search conversations"
              aria-label="Search conversations"
              class="ps-7"
            />
          </div>
        </div>
        <sb-separator />
        <sb-scroll-area class="flex-grow-1" role="region" aria-label="Conversation list" style="min-height: 0">
          <div class="p-2 d-flex flex-column gap-3">
            @for (section of sections(); track section.group) {
              <div class="d-flex flex-column gap-1">
                <p class="small fg-3 px-2 mb-1 text-uppercase" style="letter-spacing: 0.06em">{{ section.group }}</p>
                @for (item of section.items; track item.id) {
                  <button
                    type="button"
                    class="btn btn-text text-start w-100 px-2 py-2"
                    [class.active-item]="activeId() === item.id"
                    style="border-radius: var(--radius)"
                    (click)="activeId.set(item.id)"
                    [attr.aria-current]="activeId() === item.id ? 'true' : null"
                  >
                    <span class="d-block fw-medium text-truncate">{{ item.title }}</span>
                    <span class="d-block small fg-3 text-truncate">{{ item.preview }}</span>
                  </button>
                }
              </div>
            }
            @if (!filtered().length) {
              <p class="small fg-3 px-2 mb-0" role="status">No conversations match "{{ query() }}".</p>
            }
          </div>
        </sb-scroll-area>
      </aside>

      <section class="d-flex flex-column min-vh-100" style="min-height: 0">
        <header class="px-4 py-3 border-bottom d-flex align-items-center justify-content-between gap-3">
          <div>
            <h2 class="h5 mb-0" style="letter-spacing: -0.03em">{{ active().title }}</h2>
            <p class="small fg-3 mb-0">AI chat · {{ active().dateGroup }}</p>
          </div>
          <span sbBadge variant="outline">{{ filtered().length }} shown</span>
        </header>

        <sb-message-scroller class="flex-grow-1" style="min-height: 0">
          <sb-message-scroller-content
            class="px-4 py-5 d-flex flex-column gap-5"
            style="max-width: 42rem; margin-inline: auto; width: 100%"
          >
            @for (message of active().messages; track $index) {
              @if (message.role === "user") {
                <sb-message align="end">
                  <sb-message-avatar>
                    <sb-avatar size="sm">
                      <sb-avatar-fallback>You</sb-avatar-fallback>
                    </sb-avatar>
                  </sb-message-avatar>
                  <sb-message-content>
                    <sb-bubble align="end">
                      <sb-bubble-content>{{ message.text }}</sb-bubble-content>
                    </sb-bubble>
                  </sb-message-content>
                </sb-message>
              } @else {
                <sb-message>
                  <sb-message-avatar>
                    <sb-avatar size="sm">
                      <sb-avatar-fallback>AI</sb-avatar-fallback>
                    </sb-avatar>
                  </sb-message-avatar>
                  <sb-message-content>
                    <sb-message-header>Assistant</sb-message-header>
                    <sb-bubble variant="secondary">
                      <sb-bubble-content>{{ message.text }}</sb-bubble-content>
                    </sb-bubble>
                  </sb-message-content>
                </sb-message>
              }
            }
          </sb-message-scroller-content>
        </sb-message-scroller>

        <div class="border-top px-4 py-3">
          <label for="ai-03-prompt" class="visually-hidden">Continue conversation</label>
          <textarea
            sbTextarea
            id="ai-03-prompt"
            rows="2"
            [value]="draft()"
            (input)="onDraft($event)"
            placeholder="Continue this thread..."
          ></textarea>
        </div>
      </section>
    </div>
  `,
  styles: `
    @layer custom {
      .history-shell {
        min-height: 100vh;
        display: grid;
        grid-template-columns: minmax(15rem, 18rem) minmax(0, 1fr);
      }

      .history-sidebar {
        border-inline-end: 1px solid var(--border);
        min-height: 0;
      }

      .active-item {
        background: var(--accent);
        color: var(--accent-foreground);
      }

      .active-item .fg-3 {
        color: inherit;
        opacity: 0.75;
      }

      @media (max-width: 767.98px) {
        .history-shell {
          grid-template-columns: 1fr;
        }

        .history-sidebar {
          border-inline-end: 0;
          border-bottom: 1px solid var(--border);
          max-height: 14rem;
        }
      }
    }
  `,
})
export class HistoryPage {
  protected readonly query = signal("");
  protected readonly activeId = signal("c1");
  protected readonly draft = signal("");

  protected readonly filtered = computed(() => {
    const q = this.query().trim().toLowerCase();
    if (!q) return conversations;
    return conversations.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.preview.toLowerCase().includes(q) ||
        item.messages.some((message) => message.text.toLowerCase().includes(q)),
    );
  });

  // Only the date groups that still have a conversation after the search.
  protected readonly sections = computed(() =>
    groups
      .map((group) => ({ group, items: this.filtered().filter((item) => item.dateGroup === group) }))
      .filter((section) => section.items.length > 0),
  );

  protected readonly active = computed(
    () => conversations.find((item) => item.id === this.activeId()) ?? conversations[0]!,
  );

  protected onQuery(event: Event) {
    this.query.set((event.target as HTMLInputElement).value);
  }

  protected onDraft(event: Event) {
    this.draft.set((event.target as HTMLTextAreaElement).value);
  }
}
