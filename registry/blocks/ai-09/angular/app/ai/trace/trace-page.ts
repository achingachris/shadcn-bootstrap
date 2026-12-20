import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import {
  LucideCheckCircle2,
  LucideLoaderCircle,
  LucideSearch,
  LucideTerminal,
  LucideWrench,
} from "@lucide/angular";

import { SbAvatarImports } from "@/components/ui/avatar";
import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbBubbleImports } from "@/components/ui/bubble";
import { SbCollapsibleTrigger } from "@/components/ui/collapsible";
import { SbMessageImports } from "@/components/ui/message";
import { SbMessageScrollerImports } from "@/components/ui/message-scroller";
import { SbTraceImports } from "@/components/ui/trace";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
// The collapsible rows put sbCollapsibleTrigger on the trace line itself, as React's asChild does:
// sbTraceCollapsibleTrigger only goes on a <button>, which would wrap the line in another element.
@Component({
  selector: "app-trace-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    LucideCheckCircle2,
    LucideLoaderCircle,
    LucideSearch,
    LucideTerminal,
    LucideWrench,
    SbAvatarImports,
    SbBadge,
    SbButton,
    SbBubbleImports,
    SbCollapsibleTrigger,
    SbMessageImports,
    SbMessageScrollerImports,
    SbTraceImports,
  ],
  host: { class: "d-contents" },
  template: `
    <div class="min-vh-100 d-flex flex-column bg-body">
      <header class="px-4 py-3 border-bottom d-flex flex-wrap align-items-center justify-content-between gap-3">
        <div>
          <p class="small fg-3 mb-0">Agent turn</p>
          <h1 class="h5 mb-0" style="letter-spacing: -0.03em">Tool call and reasoning trace</h1>
        </div>
        <span sbBadge variant="outline">AI generated</span>
      </header>

      <sb-message-scroller class="flex-grow-1" style="min-height: 0">
        <sb-message-scroller-content class="px-4 py-5 mx-auto w-100 d-flex flex-column gap-5" style="max-width: 44rem">
          <sb-message align="end">
            <sb-message-avatar>
              <sb-avatar size="sm">
                <sb-avatar-fallback>You</sb-avatar-fallback>
              </sb-avatar>
            </sb-message-avatar>
            <sb-message-content>
              <sb-bubble align="end">
                <sb-bubble-content>Why did last night's deploy fail the cache step?</sb-bubble-content>
              </sb-bubble>
            </sb-message-content>
          </sb-message>

          <sb-message>
            <sb-message-avatar>
              <sb-avatar size="sm">
                <sb-avatar-fallback>AI</sb-avatar-fallback>
              </sb-avatar>
            </sb-message-avatar>
            <sb-message-content class="d-flex flex-column gap-3">
              <sb-message-header>Scholar agent</sb-message-header>

              <div class="border p-3" style="border-radius: var(--radius)">
                <div class="d-flex align-items-center justify-content-between gap-2 mb-3">
                  <p class="small fw-medium mb-0">Reasoning and tools</p>
                  <button sbButton type="button" size="sm" variant="ghost" (click)="expanded.set(!expanded())">
                    {{ expanded() ? "Collapse" : "Expand" }}
                  </button>
                </div>

                @if (expanded()) {
                  <sb-trace>
                    <span sbTraceLine>
                      <span sbTraceIcon><svg lucideSearch [size]="14"></svg></span>
                      <span sbTraceTitle>Searched deploy logs for cache miss</span>
                      <span sbTraceDescription>12 hits</span>
                    </span>

                    <div sbTraceCollapsible [open]="true">
                      <span sbTraceLine sbCollapsibleTrigger class="trace-collapsible-trigger" data-slot="trace-collapsible-trigger">
                        <span sbTraceIcon><svg lucideTerminal [size]="14"></svg></span>
                        <span sbTraceTitle>Ran \`pnpm build --filter docs\`</span>
                        <span sbTraceDescription>14s</span>
                        <span sbTraceIcon class="collapsible-icon">
                          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <path d="m9 18 6-6-6-6" />
                          </svg>
                        </span>
                      </span>
                      <div sbTraceCollapsibleContent>
                        <pre class="mb-0 font-monospace small p-2 bg-1 border" style="border-radius: var(--radius)">{{ log }}</pre>
                      </div>
                    </div>

                    <span sbTraceLine status="running">
                      <span sbTraceIcon><svg lucideLoaderCircle [size]="14"></svg></span>
                      <span sbTraceTitle>Comparing cache keys across the last six deploys</span>
                    </span>

                    <div sbTraceCollapsible>
                      <span sbTraceLine sbCollapsibleTrigger class="trace-collapsible-trigger" data-slot="trace-collapsible-trigger">
                        <span sbTraceIcon><svg lucideWrench [size]="14"></svg></span>
                        <span sbTraceTitle>Called get_env_diff</span>
                        <span sbTraceDescription>pending</span>
                        <span sbTraceIcon class="collapsible-icon">
                          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <path d="m9 18 6-6-6-6" />
                          </svg>
                        </span>
                      </span>
                      <div sbTraceCollapsibleContent>
                        <p class="small fg-3 mb-0">Waiting for tool output.</p>
                      </div>
                    </div>

                    <span sbTraceLine>
                      <span sbTraceIcon><svg lucideCheckCircle2 [size]="14"></svg></span>
                      <span sbTraceTitle>Drafted root cause summary</span>
                    </span>
                  </sb-trace>
                } @else {
                  <p class="small fg-3 mb-0">3 completed steps · 1 running</p>
                }
              </div>

              <sb-bubble variant="secondary">
                <sb-bubble-content>
                  The cache key for \`docs:dist\` changed after the theme token rename, but the remote cache still served the previous key. Clear \`.turbo\` or bump the cache namespace, then redeploy.
                </sb-bubble-content>
              </sb-bubble>
            </sb-message-content>
          </sb-message>
        </sb-message-scroller-content>
      </sb-message-scroller>
    </div>
  `,
})
export class TracePage {
  protected readonly expanded = signal(true);
  protected readonly log = `$ pnpm build --filter docs
error: cache key mismatch for docs:dist
hint: clear .turbo and retry`;
}
