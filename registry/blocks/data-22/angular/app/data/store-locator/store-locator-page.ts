import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { LucideMapPin, LucideSearch } from "@lucide/angular";

import { SbBadge } from "@/components/ui/badge";
import { SbCol, SbRow } from "@/components/ui/grid";
import { SbInput } from "@/components/ui/input";
import { SbInputGroupImports } from "@/components/ui/input-group";
import { SbSwitch } from "@/components/ui/switch";

const stores = [
  { id: "s1", name: "Westlands Flagship", address: "14 Muthithi Rd, Nairobi", distance: "1.2 km", hours: "08:00 to 20:00", open: true, x: 34, y: 42 },
  { id: "s2", name: "Kilimani Pickup Hub", address: "88 Argwings Kodhek Rd", distance: "3.4 km", hours: "09:00 to 19:00", open: true, x: 56, y: 60 },
  { id: "s3", name: "CBD Service Desk", address: "Kenyatta Ave, Suite 4", distance: "4.8 km", hours: "08:00 to 17:00", open: false, x: 68, y: 36 },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-store-locator-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideMapPin, LucideSearch, SbBadge, SbCol, SbRow, SbInput, SbInputGroupImports, SbSwitch],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 72rem">
      <header class="d-flex flex-wrap align-items-end justify-content-between gap-3">
        <div>
          <p class="fg-3 small mb-1">Locations</p>
          <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Store locator</h1>
        </div>
        <div class="d-flex flex-wrap align-items-center gap-3">
          <sb-input-group style="width: 16rem">
            <sb-input-group-addon>
              <svg lucideSearch [size]="14" aria-hidden="true"></svg>
            </sb-input-group-addon>
            <input
              #queryField
              sbInput
              [value]="query()"
              (input)="query.set(queryField.value)"
              placeholder="Filter neighborhood..."
              aria-label="Filter stores"
            />
          </sb-input-group>
          <label class="d-inline-flex align-items-center gap-2 small" style="cursor: pointer">
            <sb-switch [(checked)]="openOnly" />
            Open now
          </label>
        </div>
      </header>

      <div sbRow class="g-4">
        <div sbCol [lg]="5">
          <ul class="list-unstyled mb-0 border" style="border-radius: var(--radius)">
            @for (store of visible(); track store.id; let idx = $index) {
              <li [class.border-top]="idx > 0">
                <button
                  type="button"
                  (click)="selectedId.set(store.id)"
                  class="w-100 text-start border-0 p-3 d-flex flex-column gap-1"
                  [class.bg-1]="selectedId() === store.id"
                  [class.bg-transparent]="selectedId() !== store.id"
                  style="cursor: pointer"
                >
                  <div class="d-flex align-items-center justify-content-between gap-2">
                    <span class="fw-medium small">{{ store.name }}</span>
                    <span sbBadge [variant]="store.open ? 'secondary' : 'outline'">{{ store.open ? "Open" : "Closed" }}</span>
                  </div>
                  <span class="fg-3 small">{{ store.address }}</span>
                  <span class="fg-3 font-monospace" style="font-size: 0.75rem">{{ store.distance }} · {{ store.hours }}</span>
                </button>
              </li>
            }
          </ul>
        </div>

        <div sbCol [lg]="7">
          <div class="border bg-1 position-relative overflow-hidden" style="height: 20rem; border-radius: var(--radius)">
            <svg width="100%" height="100%" viewBox="0 0 600 320" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0,120 L600,105 M0,235 L600,220 M190,0 L215,320 M420,0 L405,320" stroke="var(--border)" stroke-width="2" />
              <path
                d="M0,60 L600,60 M0,175 L600,175 M100,0 L100,320 M310,0 L310,320 M510,0 L510,320"
                stroke="var(--border)"
                stroke-dasharray="3 3"
              />
            </svg>
            @for (store of visible(); track store.id) {
              <button
                type="button"
                (click)="selectedId.set(store.id)"
                class="position-absolute border d-inline-flex align-items-center gap-1 px-2 py-1 small"
                style="transform: translate(-50%, -50%); border-radius: 9999px; cursor: pointer"
                [style.left.%]="store.x"
                [style.top.%]="store.y"
                [style.background]="store.id === selectedId() ? 'var(--foreground)' : 'var(--background)'"
                [style.color]="store.id === selectedId() ? 'var(--background)' : 'var(--foreground)'"
              >
                <svg lucideMapPin [size]="13" aria-hidden="true"></svg>
                <span>{{ store.name.split(" ")[0] }}</span>
              </button>
            }
          </div>
        </div>
      </div>
    </main>
  `,
})
export class StoreLocatorPage {
  protected readonly query = signal("");
  protected readonly openOnly = signal(false);
  protected readonly selectedId = signal("s1");

  protected readonly visible = computed(() => {
    const q = this.query().toLowerCase();
    return stores.filter(
      (s) => (!this.openOnly() || s.open) && (s.name.toLowerCase().includes(q) || s.address.toLowerCase().includes(q)),
    );
  });
}
