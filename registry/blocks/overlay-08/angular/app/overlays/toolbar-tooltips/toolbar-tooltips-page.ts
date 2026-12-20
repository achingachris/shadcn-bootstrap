import { ChangeDetectionStrategy, Component } from "@angular/core";
import {
  LucideBold,
  LucideDynamicIcon,
  LucideItalic,
  LucideLink2,
  LucideList,
  LucideRedo2,
  LucideUndo2,
  type LucideIcon,
} from "@lucide/angular";
import { SbButton } from "@/components/ui/button";
import { SbButtonGroupImports } from "@/components/ui/button-group";
import { SbKbdImports } from "@/components/ui/kbd";
import { SbTooltip } from "@/components/ui/tooltip";

type Action = { label: string; shortcut: string; icon: LucideIcon };

// Each button's icon comes from the data, so it renders through Lucide's dynamic icon (svg[lucideIcon]).
const actions: Action[] = [
  { label: "Undo", shortcut: "⌘Z", icon: LucideUndo2 },
  { label: "Redo", shortcut: "⇧⌘Z", icon: LucideRedo2 },
  { label: "Bold", shortcut: "⌘B", icon: LucideBold },
  { label: "Italic", shortcut: "⌘I", icon: LucideItalic },
  { label: "Link", shortcut: "⌘K", icon: LucideLink2 },
  { label: "List", shortcut: "⇧⌘8", icon: LucideList },
];

// Angular needs no tooltip provider: sbTooltip puts Bootstrap's data-bs-* attributes on each button.
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-toolbar-tooltips-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideDynamicIcon, SbButton, SbButtonGroupImports, SbKbdImports, SbTooltip],
  host: { class: "d-contents" },
  template: `
    <main class="min-vh-100 px-7 py-9">
      <div class="mx-auto" style="max-width: 40rem">
        <p class="fg-3 small mb-2">Editor · Spec</p>
        <h1 class="h3 mb-4" style="letter-spacing: -0.03em">Product brief</h1>

        <div class="border rounded-3 mb-4">
          <div class="d-flex flex-wrap align-items-center gap-2 border-bottom px-3 py-2">
            <sb-button-group>
              @for (action of actions; track action.label) {
                <button
                  sbButton
                  size="icon-sm"
                  variant="ghost"
                  [attr.aria-label]="action.label"
                  [sbTooltip]="action.label + ' ' + action.shortcut"
                  sbTooltipSide="bottom"
                >
                  <svg [lucideIcon]="action.icon" [size]="15" aria-hidden="true"></svg>
                </button>
              }
            </sb-button-group>
            <span class="fg-3 small ms-auto d-none md:d-inline">Hover or focus a control for its shortcut</span>
          </div>
          <div class="p-5" style="min-height: 14rem">
            <p class="mb-3">Customers need a clearer path from trial to paid Team plan.</p>
            <p class="fg-3 mb-0">
              Keep the toolbar quiet. Shortcuts live in tooltips so the canvas stays readable.
            </p>
          </div>
        </div>

        <p class="small fg-3 mb-0">
          Example shortcut chip:
          <kbd sbKbdGroup>
            <kbd sbKbd>⌘</kbd>
            <kbd sbKbd>B</kbd>
          </kbd>
        </p>
      </div>
    </main>
  `,
})
export class ToolbarTooltipsPage {
  protected readonly actions = actions;
}
