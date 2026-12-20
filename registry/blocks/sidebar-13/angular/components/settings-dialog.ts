import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  inject,
  viewChild,
} from "@angular/core";
import {
  LucideBell,
  LucideCheck,
  LucideDynamicIcon,
  LucideGlobe,
  LucideHouse,
  LucideKeyboard,
  LucideLink,
  LucideLock,
  LucideMenu,
  LucideMessageCircle,
  LucidePaintbrush,
  LucideSettings,
  LucideVideo,
} from "@lucide/angular";

import { SbBreadcrumbImports } from "@/components/ui/breadcrumb";
import { SbButton } from "@/components/ui/button";
import { SbDialogImports } from "@/components/ui/dialog";
import { SbSidebarImports } from "@/components/ui/sidebar";

const data = {
  nav: [
    { name: "Notifications", icon: LucideBell },
    { name: "Navigation", icon: LucideMenu },
    { name: "Home", icon: LucideHouse },
    { name: "Appearance", icon: LucidePaintbrush },
    { name: "Messages & media", icon: LucideMessageCircle },
    { name: "Language & region", icon: LucideGlobe },
    { name: "Accessibility", icon: LucideKeyboard },
    { name: "Mark as read", icon: LucideCheck },
    { name: "Audio & video", icon: LucideVideo },
    { name: "Connected accounts", icon: LucideLink },
    { name: "Privacy & visibility", icon: LucideLock },
    { name: "Advanced", icon: LucideSettings },
  ],
};

// Links are plain <a> so the block runs without a router; with the Angular router, give them routerLink.
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-settings-dialog",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideDynamicIcon, SbBreadcrumbImports, SbButton, SbDialogImports, SbSidebarImports],
  host: { class: "d-contents" },
  template: `
    <sb-dialog>
      <button sbButton size="sm" sbDialogTrigger>Open Dialog</button>
      <dialog sbDialogContent #content class="overflow-hidden p-0 settings">
        <h2 sbDialogTitle class="visually-hidden">Settings</h2>
        <p sbDialogDescription class="visually-hidden">Customize your settings here.</p>
        <sb-sidebar-provider class="align-items-start">
          <sb-sidebar collapsible="none" sidebarClass="d-none md:d-flex">
            <sb-sidebar-content>
              <sb-sidebar-group>
                <sb-sidebar-group-content>
                  <ul sbSidebarMenu>
                    @for (item of data.nav; track item.name) {
                      <li sbSidebarMenuItem>
                        <a sbSidebarMenuButton href="#" [isActive]="item.name === active">
                          <svg [lucideIcon]="item.icon"></svg>
                          <span>{{ item.name }}</span>
                        </a>
                      </li>
                    }
                  </ul>
                </sb-sidebar-group-content>
              </sb-sidebar-group>
            </sb-sidebar-content>
          </sb-sidebar>
          <main class="d-flex flex-grow-1 flex-column overflow-hidden" style="height: 30rem">
            <header class="d-flex flex-shrink-0 align-items-center gap-3" style="height: 4rem">
              <div class="d-flex align-items-center gap-3 px-5">
                <nav sbBreadcrumb>
                  <ol sbBreadcrumbList>
                    <li sbBreadcrumbItem class="d-none md:d-block">
                      <a sbBreadcrumbLink href="#">Settings</a>
                    </li>
                    <li sbBreadcrumbSeparator class="d-none md:d-block"></li>
                    <li sbBreadcrumbItem>
                      <span sbBreadcrumbPage>Messages &amp; media</span>
                    </li>
                  </ol>
                </nav>
              </div>
            </header>
            <div class="d-flex flex-grow-1 flex-column gap-5 overflow-y-auto p-5 pt-0">
              @for (i of cards; track i) {
                <div class="bg-1 rounded-7" style="aspect-ratio: 16 / 9; max-width: 48rem"></div>
              }
            </div>
          </main>
        </sb-sidebar-provider>
      </dialog>
    </sb-dialog>
  `,
  styles: `
    /* shadcn's md:max-h-[500px] md:max-w-[700px] lg:max-w-[800px]. Bootstrap's own max-width still
       keeps the dialog inside small viewports. */
    @layer custom {
      @media (width >= 768px) {
        .settings {
          width: 43.75rem;
          max-height: 31.25rem;
        }
      }

      @media (width >= 1024px) {
        .settings {
          width: 50rem;
        }
      }
    }
  `,
})
export class SettingsDialog {
  protected readonly data = data;
  protected readonly active = "Messages & media";
  protected readonly cards = Array.from({ length: 10 }, (_, i) => i);
  private readonly content = viewChild.required("content", { read: ElementRef });

  constructor() {
    let canceled = false;
    inject(DestroyRef).onDestroy(() => {
      canceled = true;
    });

    // Bootstrap's Dialog plugin opens and closes the dialog, so there is no `open` input: open it
    // once rendered, as shadcn's `useState(true)` does.
    afterNextRender(() => {
      import("bootstrap").then(({ Dialog: BootstrapDialog }) => {
        const el = this.content().nativeElement as HTMLDialogElement;
        if (!canceled && !el.open) {
          void BootstrapDialog.getOrCreateInstance(el).show();
        }
      });
    });
  }
}
