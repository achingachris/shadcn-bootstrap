import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  Injector,
  afterNextRender,
  computed,
  inject,
  signal,
  viewChild,
} from "@angular/core";
import { SbAlertImports } from "@/components/ui/alert";
import { SbButton } from "@/components/ui/button";
import { SbFieldImports } from "@/components/ui/field";
import { SbCol, SbRow } from "@/components/ui/grid";
import { SbInput } from "@/components/ui/input";
import { SbTextarea } from "@/components/ui/textarea";

type Key = "name" | "email" | "url" | "bio";
type Errors = Partial<Record<Key, string>>;

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-profile-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbAlertImports, SbButton, SbFieldImports, SbRow, SbCol, SbInput, SbTextarea],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 36rem">
      <header>
        <h1 class="h3 mb-1" style="letter-spacing: -0.03em">Public profile</h1>
        <p class="fg-3 mb-0">Fix every item in the summary before saving.</p>
      </header>

      @if (submitted() && entries().length > 0) {
        <sb-alert #summary variant="destructive" tabindex="-1">
          <sb-alert-title>Fix {{ entries().length }} {{ entries().length === 1 ? "issue" : "issues" }}</sb-alert-title>
          <sb-alert-description>
            <ul class="mb-0 ps-3">
              @for (entry of entries(); track entry[0]) {
                <li>
                  <a [href]="'#field-' + entry[0]" (click)="focusField($event, entry[0])">{{ entry[1] }}</a>
                </li>
              }
            </ul>
          </sb-alert-description>
        </sb-alert>
      }

      @if (submitted() && entries().length === 0) {
        <sb-alert>
          <sb-alert-title>Saved</sb-alert-title>
          <sb-alert-description>Your profile is up to date.</sb-alert-description>
        </sb-alert>
      }

      <form class="d-flex flex-column gap-4" novalidate (submit)="onSubmit($event)">
        <sb-field-group>
          <sb-field>
            <label sbFieldLabel for="field-name">Full name</label>
            <input
              sbInput
              id="field-name"
              [value]="values().name"
              (input)="update('name', $event)"
              [attr.aria-invalid]="errors().name ? true : null"
              required
            />
            @if (errors().name) {
              <sb-field-error>{{ errors().name }}</sb-field-error>
            }
          </sb-field>
          <div sbRow [gutter]="3">
            <div sbCol [span]="12" [md]="6">
              <sb-field>
                <label sbFieldLabel for="field-email">Email</label>
                <input
                  sbInput
                  id="field-email"
                  type="email"
                  [value]="values().email"
                  (input)="update('email', $event)"
                  [attr.aria-invalid]="errors().email ? true : null"
                  required
                />
                @if (errors().email) {
                  <sb-field-error>{{ errors().email }}</sb-field-error>
                }
              </sb-field>
            </div>
            <div sbCol [span]="12" [md]="6">
              <sb-field>
                <label sbFieldLabel for="field-url">Website</label>
                <input
                  sbInput
                  id="field-url"
                  type="url"
                  [value]="values().url"
                  (input)="update('url', $event)"
                  placeholder="https://"
                  [attr.aria-invalid]="errors().url ? true : null"
                />
                @if (errors().url) {
                  <sb-field-error>{{ errors().url }}</sb-field-error>
                }
              </sb-field>
            </div>
          </div>
          <sb-field>
            <label sbFieldLabel for="field-bio">Bio</label>
            <textarea
              sbTextarea
              id="field-bio"
              rows="4"
              [value]="values().bio"
              (input)="update('bio', $event)"
              [attr.aria-invalid]="errors().bio ? true : null"
            ></textarea>
            @if (errors().bio) {
              <sb-field-error>{{ errors().bio }}</sb-field-error>
            }
          </sb-field>
        </sb-field-group>
        <button sbButton type="submit" class="align-self-start">Save profile</button>
      </form>
    </main>
  `,
})
export class ProfilePage {
  private readonly injector = inject(Injector);
  private readonly summary = viewChild("summary", { read: ElementRef<HTMLElement> });

  protected readonly values = signal<Record<Key, string>>({ name: "", email: "", url: "", bio: "" });
  protected readonly errors = signal<Errors>({});
  protected readonly submitted = signal(false);
  protected readonly entries = computed(() => Object.entries(this.errors()) as [Key, string][]);

  protected update(key: Key, event: Event) {
    const value = (event.target as HTMLInputElement | HTMLTextAreaElement).value;
    this.values.update((v) => ({ ...v, [key]: value }));
  }

  private validate(): Errors {
    const values = this.values();
    const next: Errors = {};
    if (!values.name.trim()) next.name = "Enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) next.email = "Enter a valid email.";
    if (values.url && !/^https?:\/\//.test(values.url)) next.url = "URL must start with http:// or https://.";
    if (values.bio.trim().length > 0 && values.bio.trim().length < 20) next.bio = "Bio needs at least 20 characters.";
    return next;
  }

  protected focusField(event: Event, id: Key) {
    event.preventDefault();
    document.getElementById(`field-${id}`)?.focus();
  }

  protected onSubmit(event: Event) {
    event.preventDefault();
    const next = this.validate();
    this.errors.set(next);
    this.submitted.set(true);
    if (Object.keys(next).length) {
      // Focus the summary once it has rendered.
      afterNextRender(() => this.summary()?.nativeElement.focus(), { injector: this.injector });
    }
  }
}
