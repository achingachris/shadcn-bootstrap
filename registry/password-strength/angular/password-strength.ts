import {
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  computed,
  effect,
  inject,
  input,
  numberAttribute,
  output,
  untracked,
} from "@angular/core";
import type { Strength } from "bootstrap";

const LEVELS = ["weak", "fair", "good", "strong"] as const;

export type StrengthLevel = (typeof LEVELS)[number];

/**
 * <sb-field>
 *   <label sbFieldLabel for="password">Password</label>
 *   <input sbInput id="password" type="password" />
 *   <sb-password-strength (strengthChange)="onStrength($event)" />
 *   <sb-password-strength-text />
 * </sb-field>
 * Bootstrap's Strength plugin finds the password input and the text in the meter's parent, scores
 * the password on every keystroke and fills the segments. The options are read once, after the first
 * render. Set `value` to show a level you compute yourself (the plugin doesn't score); it can
 * arrive later (undefined while a server score loads): the meter switches modes.
 */
@Component({
  selector: "sb-password-strength",
  host: {
    "data-slot": "password-strength",
    "[class.strength]": "variant() !== 'bar'",
    "[class.strength-bar]": "variant() === 'bar'",
    "[attr.data-bs-strength]": "value() === undefined ? '' : value()",
  },
  template: `@if (variant() !== "bar") {
    @for (level of levels; track level) {
      <div class="strength-segment" [class.active]="$index <= filled()"></div>
    }
  }`,
})
export class SbPasswordStrength {
  /** Four segments (default) or one bar that grows with the level. */
  readonly variant = input<"segmented" | "bar">("segmented");
  /** A level you compute yourself (server-side, zxcvbn …). Unset: the plugin scores the password. */
  readonly value = input<StrengthLevel | null | undefined>(undefined);
  /** Selector of the password input, when it isn't inside the meter's parent element. */
  readonly input = input<string>();
  /** Length that earns the first point (default 8). */
  readonly minLength = input<number | undefined, unknown>(undefined, {
    transform: (v: unknown) => (v == null ? undefined : numberAttribute(v)),
  });
  /** Messages for <sb-password-strength-text>, merged over Weak / Fair / Good / Strong. */
  readonly messages = input<Partial<Record<StrengthLevel, string>>>();
  /** Your own scoring, (password) => score; scores above 6 are strong (Bootstrap's thresholds). */
  readonly scorer = input<(password: string) => number>();
  readonly strengthChange = output<{ strength: StrengthLevel | null; score: number }>();

  protected readonly levels = LEVELS;
  protected readonly filled = computed(() => {
    const value = this.value();
    return value ? LEVELS.indexOf(value) : -1;
  });

  constructor() {
    const el: HTMLElement = inject(ElementRef).nativeElement;
    let instance: Strength | undefined;
    let destroyed = false;
    const onChange = (event: Event) => {
      if (this.value() !== undefined) return;
      const { strength, score } = event as Event & { strength: StrengthLevel | null; score: number };
      this.strengthChange.emit({ strength, score });
    };
    el.addEventListener("strengthChange.bs.strength", onChange);

    // Set or unset: a fixed level, or the plugin's scoring.
    const fixed = computed(() => this.value() !== undefined);
    let rendered = false;
    let run = 0;

    // Bootstrap's JS is ESM and reads `document`, so it loads in the browser after the first render.
    // Runs again when `value` is set or unset, to switch modes.
    const start = async () => {
      const current = ++run;
      instance?.dispose();
      instance = undefined;
      const { Strength } = await import("bootstrap");
      if (destroyed || current !== run) return;
      // When Bootstrap loads, its data API sets up every [data-bs-strength] on the page: without
      // these options, and on a meter with a fixed value too, which it would then overwrite.
      Strength.getInstance(el)?.dispose();
      const level = this.value();
      if (level !== undefined) {
        // Put the level back, as the plugin writes it: the attribute and the filled segments (this
        // also clears segments the plugin filled before the level arrived).
        if (level) el.dataset["bsStrength"] = level;
        else delete el.dataset["bsStrength"];
        const last = this.filled();
        el.querySelectorAll(":scope > .strength-segment").forEach((segment, i) => segment.classList.toggle("active", i <= last));
        return;
      }
      const options: Partial<NonNullable<ConstructorParameters<typeof Strength>[1]>> = {};
      const selector = this.input();
      const minLength = this.minLength();
      const messages = this.messages();
      const scorer = this.scorer();
      if (selector) options.input = selector;
      if (minLength != null) options.minLength = minLength;
      if (messages) options.messages = { ...Strength.Default.messages, ...messages };
      if (scorer) options.scorer = scorer;
      instance = new Strength(el, options);
    };
    afterNextRender(() => {
      rendered = true;
      void start();
    });
    effect(() => {
      fixed();
      if (rendered) untracked(() => void start());
    });
    inject(DestroyRef).onDestroy(() => {
      destroyed = true;
      el.removeEventListener("strengthChange.bs.strength", onChange);
      instance?.dispose();
    });
  }
}

/**
 * The level as text (Weak, Fair, Good, Strong), announced politely. Bootstrap's plugin writes it,
 * so it takes no content; with a fixed `value`, use sb-field-description instead.
 */
@Component({
  selector: "sb-password-strength-text",
  host: { class: "strength-text", "data-slot": "password-strength-text", "aria-live": "polite" },
  template: "",
})
export class SbPasswordStrengthText {}

export const SbPasswordStrengthImports = [SbPasswordStrength, SbPasswordStrengthText] as const;
