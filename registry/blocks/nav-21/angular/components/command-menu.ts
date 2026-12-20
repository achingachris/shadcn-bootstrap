import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import {
  LucideBookOpen,
  LucideCreditCard,
  LucideDynamicIcon,
  LucideFolderPlus,
  LucideInbox,
  LucideLayoutDashboard,
  LucideSearch,
  LucideSettings,
  LucideSun,
  LucideUserPlus,
  LucideUsers,
  type LucideIcon,
} from "@lucide/angular";
import { SbButton } from "@/components/ui/button";
import {
  SbCommandDialog,
  SbCommandEmpty,
  SbCommandGroup,
  SbCommandInput,
  SbCommandItem,
  SbCommandList,
  SbCommandSeparator,
  SbCommandShortcut,
} from "@/components/ui/command";
import { SbDialog, SbDialogTrigger } from "@/components/ui/dialog";
import { SbKbd } from "@/components/ui/kbd";

const groups: { heading: string; items: { title: string; icon: LucideIcon; shortcut?: string }[] }[] = [
  {
    heading: "Go to",
    items: [
      { title: "Dashboard", icon: LucideLayoutDashboard, shortcut: "G D" },
      { title: "Inbox", icon: LucideInbox, shortcut: "G I" },
      { title: "Customers", icon: LucideUsers },
      { title: "Billing", icon: LucideCreditCard, shortcut: "G B" },
      { title: "Settings", icon: LucideSettings, shortcut: "G S" },
    ],
  },
  {
    heading: "Actions",
    items: [
      { title: "Invite a teammate", icon: LucideUserPlus },
      { title: "Create a project", icon: LucideFolderPlus },
      { title: "Toggle theme", icon: LucideSun },
    ],
  },
  {
    heading: "Docs",
    items: [
      { title: "Getting started", icon: LucideBookOpen },
      { title: "Components", icon: LucideBookOpen },
    ],
  },
];

// The command parts are imported one by one, and SbDialog / SbDialogTrigger from dialog: through
// SbCommandImports the compiler would have to import them from command, which doesn't export them.
// Each item's icon comes from its data, so it renders through Lucide's dynamic icon (svg[lucideIcon]).
// [title] is bound rather than written as an attribute, so it only sets the palette's heading and
// doesn't also give the <dialog> a native tooltip.
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-command-menu",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    LucideSearch,
    LucideDynamicIcon,
    SbButton,
    SbCommandDialog,
    SbCommandEmpty,
    SbCommandGroup,
    SbCommandInput,
    SbCommandItem,
    SbCommandList,
    SbCommandSeparator,
    SbCommandShortcut,
    SbDialog,
    SbDialogTrigger,
    SbKbd,
  ],
  host: { class: "d-contents", "(document:keydown)": "onKey($event)" },
  template: `
    <div class="d-flex min-vh-100 flex-column">
      <header class="d-flex align-items-center gap-3 border-bottom px-4" style="height: 3.5rem">
        <span class="fw-medium">Acme</span>
        <sb-dialog id="command-menu">
          <button
            sbButton
            sbDialogTrigger
            variant="outline"
            class="ms-auto justify-content-start gap-2 fw-normal"
            style="width: 16rem"
          >
            <svg lucideSearch></svg>
            <span class="fg-3">Search</span>
            <kbd sbKbd class="ms-auto">⌘K</kbd>
          </button>
          <dialog sbCommandDialog [title]="'Command palette'" description="Search pages and actions.">
            <sb-command-input placeholder="Type a command or search..." [(value)]="query" />
            <sb-command-list>
              @if (visible().length === 0) {
                <sb-command-empty>No matches.</sb-command-empty>
              }
              @for (group of visible(); track group.heading; let index = $index) {
                @if (index > 0) {
                  <hr sbCommandSeparator />
                }
                <sb-command-group [heading]="group.heading">
                  @for (item of group.items; track item.title) {
                    <button type="button" sbCommandItem data-bs-dismiss="dialog">
                      <svg [lucideIcon]="item.icon"></svg>
                      {{ item.title }}
                      @if (item.shortcut) {
                        <span sbCommandShortcut>{{ item.shortcut }}</span>
                      }
                    </button>
                  }
                </sb-command-group>
              }
            </sb-command-list>
          </dialog>
        </sb-dialog>
      </header>
      <main class="d-flex flex-grow-1 flex-column gap-3 p-7">
        <h1 class="h3 mb-0">Dashboard</h1>
        <p class="fg-3 mb-0" style="max-width: 36rem">
          Press ⌘K, or Ctrl K. The list narrows as you type, and choosing a command closes the palette.
        </p>
      </main>
    </div>
  `,
})
export class CommandMenu {
  protected readonly query = signal("");
  protected readonly visible = computed(() => {
    const needle = this.query().trim().toLowerCase();
    return groups
      .map((group) => ({ ...group, items: group.items.filter((item) => item.title.toLowerCase().includes(needle)) }))
      .filter((group) => group.items.length > 0);
  });

  // ⌘K / Ctrl K opens the palette, or closes it when it is open.
  protected onKey(event: KeyboardEvent) {
    if (!(event.metaKey || event.ctrlKey) || event.key.toLowerCase() !== "k") return;
    event.preventDefault();
    const dialog = document.getElementById("command-menu");
    void import("bootstrap").then(({ Dialog }) => {
      const instance = Dialog.getOrCreateInstance("#command-menu");
      if (dialog instanceof HTMLDialogElement && dialog.open) instance.hide();
      else instance.show();
    });
  }
}
