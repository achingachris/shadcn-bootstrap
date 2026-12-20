import { ChangeDetectionStrategy, Component } from "@angular/core";
import { LucideCheck, LucideCheckCheck, LucideCornerUpLeft } from "@lucide/angular";
import { SbAvatarImports } from "@/components/ui/avatar";
import { SbBubbleImports } from "@/components/ui/bubble";
import { SbButton } from "@/components/ui/button";
import { SbMessageImports } from "@/components/ui/message";

type BubbleItem = {
  id: string;
  text: string;
  time: string;
  receipt: "sent" | "delivered" | "read";
  reply?: string;
};

const groups: {
  id: string;
  align: "start" | "end";
  name: string;
  initials: string;
  items: BubbleItem[];
}[] = [
  {
    id: "g1",
    align: "start",
    name: "Mei Lin",
    initials: "ML",
    items: [
      { id: "1", text: "Pricing sheet is in the drive folder.", time: "09:41", receipt: "read" },
      { id: "2", text: "I flagged the annual discount row in yellow.", time: "09:42", receipt: "read", reply: "Can you check the EU column?" },
    ],
  },
  {
    id: "g2",
    align: "end",
    name: "You",
    initials: "YA",
    items: [
      { id: "3", text: "Got it. I will review before standup.", time: "09:44", receipt: "delivered" },
      { id: "4", text: "The EU column looks right after the tax fix.", time: "09:48", receipt: "sent" },
    ],
  },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-bubbles-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideCheck, LucideCheckCheck, LucideCornerUpLeft, SbAvatarImports, SbBubbleImports, SbButton, SbMessageImports],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto" style="max-width: 40rem">
      <header class="mb-4 d-flex align-items-end justify-content-between gap-3">
        <div>
          <p class="fg-3 small mb-1">Thread</p>
          <h1 class="h3 mb-0" style="letter-spacing: -0.03em">Message grouping</h1>
        </div>
        <p class="fg-3 small mb-0">Today</p>
      </header>

      <sb-message-group class="d-flex flex-column gap-4">
        @for (group of groups; track group.id) {
          <sb-message [align]="group.align" class="d-flex gap-2 align-items-end">
            @if (group.align === "start") {
              <sb-message-avatar>
                <sb-avatar>
                  <sb-avatar-fallback>{{ group.initials }}</sb-avatar-fallback>
                </sb-avatar>
              </sb-message-avatar>
            }
            <sb-message-content class="d-flex flex-column gap-1" style="max-width: min(100%, 22rem)">
              <sb-message-header class="small fg-3 px-1">{{ group.name }}</sb-message-header>
              <sb-bubble-group class="d-flex flex-column gap-1">
                @for (item of group.items; track item.id) {
                  <sb-bubble [align]="group.align" [variant]="group.align === 'end' ? 'default' : 'muted'">
                    @if (item.reply) {
                      <div
                        class="px-3 pt-2 small fg-3 border-bottom"
                        style="border-color: color-mix(in oklab, currentColor 20%, transparent)"
                      >
                        <svg lucideCornerUpLeft [size]="12" class="me-1" aria-hidden="true"></svg>
                        {{ item.reply }}
                      </div>
                    }
                    <sb-bubble-content class="px-3 py-2">
                      <p class="mb-0 small" style="line-height: 1.5">{{ item.text }}</p>
                    </sb-bubble-content>
                    <sb-bubble-reactions [align]="group.align === 'end' ? 'end' : 'start'" class="px-1">
                      <sb-message-footer class="d-flex align-items-center gap-1 fg-3" style="font-size: 0.7rem">
                        <span>{{ item.time }}</span>
                        @if (group.align === "end") {
                          @switch (item.receipt) {
                            @case ("read") {
                              <svg lucideCheckCheck [size]="12" aria-label="Read"></svg>
                            }
                            @case ("delivered") {
                              <svg lucideCheckCheck [size]="12" aria-label="Delivered" class="fg-3"></svg>
                            }
                            @default {
                              <svg lucideCheck [size]="12" aria-label="Sent" class="fg-3"></svg>
                            }
                          }
                        }
                      </sb-message-footer>
                    </sb-bubble-reactions>
                  </sb-bubble>
                }
              </sb-bubble-group>
              @if (group.align === "start") {
                <button sbButton type="button" variant="ghost" size="sm" class="align-self-start">
                  <svg lucideCornerUpLeft [size]="14" aria-hidden="true"></svg>
                  Reply
                </button>
              }
            </sb-message-content>
          </sb-message>
        }
      </sb-message-group>
    </main>
  `,
})
export class BubblesPage {
  protected readonly groups = groups;
}
