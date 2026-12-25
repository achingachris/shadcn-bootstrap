import { ChangeDetectionStrategy, Component, computed, signal, type WritableSignal } from "@angular/core";
import { SbAvatarImports } from "@/components/ui/avatar";
import { SbButton } from "@/components/ui/button";
import { SbInput } from "@/components/ui/input";
import { SbTabsImports } from "@/components/ui/tabs";

type Person = { id: string; name: string; handle: string; initials: string; following: boolean };

const followersSeed: Person[] = [
  { id: "1", name: "Mei Lin", handle: "mei", initials: "ML", following: true },
  { id: "2", name: "Samir Rahman", handle: "samir", initials: "SR", following: false },
  { id: "3", name: "Jon Park", handle: "jon", initials: "JP", following: true },
  { id: "4", name: "Amina Kariuki", handle: "amina", initials: "AK", following: false },
];

const followingSeed: Person[] = [
  { id: "5", name: "Elena Voss", handle: "elena", initials: "EV", following: true },
  { id: "6", name: "Northwind", handle: "northwind", initials: "NW", following: true },
  { id: "1", name: "Mei Lin", handle: "mei", initials: "ML", following: true },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-followers-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbAvatarImports, SbButton, SbInput, SbTabsImports],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 36rem">
      <header>
        <p class="fg-3 small mb-1">Elena Voss</p>
        <h1 class="h3 mb-0" style="letter-spacing: -0.03em">People</h1>
      </header>
      <input sbInput [value]="q()" (input)="onSearch($event)" placeholder="Search people" aria-label="Search people" />
      <sb-tabs value="followers">
        <sb-tabs-list class="w-100">
          <button sbTabsTrigger value="followers">Followers · {{ followers().length }}</button>
          <button sbTabsTrigger value="following">Following · {{ following().length }}</button>
        </sb-tabs-list>
        <!-- React's PeopleList, once per tab: the same list markup for followers and following. -->
        @for (pane of panes(); track pane.value) {
          <sb-tabs-content [value]="pane.value" class="mt-2">
            @if (pane.people.length === 0) {
              <p class="fg-3 text-center py-5 mb-0">No people match that search.</p>
            } @else {
              <ul class="list-unstyled mb-0">
                @for (p of pane.people; track p.id) {
                  <li class="d-flex align-items-center justify-content-between gap-3 border-bottom py-3">
                    <div class="d-flex align-items-center gap-3 min-w-0">
                      <sb-avatar><sb-avatar-fallback>{{ p.initials }}</sb-avatar-fallback></sb-avatar>
                      <div class="min-w-0">
                        <p class="mb-0 fw-medium text-truncate">{{ p.name }}</p>
                        <p class="mb-0 fg-3 small">&#64;{{ p.handle }}</p>
                      </div>
                    </div>
                    <button
                      sbButton
                      type="button"
                      size="sm"
                      [variant]="p.following ? 'outline' : 'default'"
                      (click)="toggle(pane.list, p.id)"
                    >
                      {{ p.following ? "Following" : "Follow" }}
                    </button>
                  </li>
                }
              </ul>
            }
          </sb-tabs-content>
        }
      </sb-tabs>
    </main>
  `,
})
export class FollowersPage {
  protected readonly followers = signal<Person[]>(followersSeed);
  protected readonly following = signal<Person[]>(followingSeed);
  protected readonly q = signal("");

  protected readonly panes = computed(() => [
    { value: "followers", list: this.followers, people: this.filter(this.followers()) },
    { value: "following", list: this.following, people: this.filter(this.following()) },
  ]);

  private filter(list: Person[]) {
    const q = this.q();
    return list.filter((p) => !q || p.name.toLowerCase().includes(q.toLowerCase()) || p.handle.includes(q.toLowerCase()));
  }

  protected toggle(list: WritableSignal<Person[]>, id: string) {
    list.update((people) => people.map((p) => (p.id === id ? { ...p, following: !p.following } : p)));
  }

  protected onSearch(event: Event) {
    this.q.set((event.target as HTMLInputElement).value);
  }
}
