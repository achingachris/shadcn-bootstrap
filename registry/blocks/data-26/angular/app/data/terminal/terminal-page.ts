import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { LucideCheck, LucideCopy, LucideTerminal } from "@lucide/angular";

import { SbButton } from "@/components/ui/button";

interface Line {
  kind: "cmd" | "out";
  text: string;
}

const seed: Line[] = [
  { kind: "cmd", text: "sb status --env production" },
  { kind: "out", text: "us-east-1  healthy   p95=84ms   release=v2.18.0" },
  { kind: "out", text: "eu-west-1  healthy   p95=112ms  release=v2.18.0" },
  { kind: "out", text: "Type 'help', 'status', 'version', or 'clear'." },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-terminal-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideCheck, LucideCopy, LucideTerminal, SbButton],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto" style="max-width: 60rem">
      <section class="border overflow-hidden" style="border-radius: var(--radius)">
        <header class="px-4 py-2 border-bottom bg-1 d-flex align-items-center justify-content-between gap-2">
          <span class="d-inline-flex align-items-center gap-2 font-monospace small fw-medium">
            <svg lucideTerminal [size]="14" aria-hidden="true"></svg>
            acme-prod · zsh
          </span>
          <button sbButton type="button" size="sm" variant="ghost" (click)="copyOutput()">
            @if (copied()) {
              <svg lucideCheck [size]="13" aria-hidden="true"></svg>
            } @else {
              <svg lucideCopy [size]="13" aria-hidden="true"></svg>
            }
            {{ copied() ? "Copied" : "Copy output" }}
          </button>
        </header>

        <div
          class="p-4 font-monospace small d-flex flex-column gap-2"
          style="background: var(--foreground); color: var(--background); min-height: 17rem"
        >
          @for (line of lines(); track $index) {
            <div [style.opacity]="line.kind === 'cmd' ? 1 : 0.78">@if (line.kind === "cmd") {<span style="opacity: 0.6">$ </span>}{{ line.text }}</div>
          }

          <form (submit)="run($event)" class="d-flex align-items-center gap-2 pt-2">
            <span style="opacity: 0.6">$</span>
            <input
              #inputField
              [value]="input()"
              (input)="input.set(inputField.value)"
              placeholder="help"
              aria-label="Terminal command input"
              class="flex-fill border-0 bg-transparent font-monospace small"
              style="color: inherit; outline: none"
            />
          </form>
        </div>
      </section>
    </main>
  `,
})
export class TerminalPage {
  protected readonly lines = signal<Line[]>(seed);
  protected readonly input = signal("");
  protected readonly copied = signal(false);

  protected run(event: Event) {
    event.preventDefault();
    const cmd = this.input().trim();
    if (!cmd) return;

    if (cmd === "clear") {
      this.lines.set([]);
      this.input.set("");
      return;
    }

    const reply =
      cmd === "help"
        ? "Commands: status, version, clear"
        : cmd === "version"
          ? "shadcn-bootstrap cli 0.0.6 (bootstrap 6.0.0-alpha.2)"
          : cmd === "status"
            ? "All 4 regions healthy · 0 active incidents"
            : `Command not found: ${cmd}. Try 'help'.`;

    this.lines.update((prev) => [...prev, { kind: "cmd", text: cmd }, { kind: "out", text: reply }]);
    this.input.set("");
  }

  protected copyOutput() {
    navigator.clipboard
      ?.writeText(this.lines().map((l) => (l.kind === "cmd" ? `$ ${l.text}` : l.text)).join("\n"))
      .catch(() => {});
    this.copied.set(true);
  }
}
