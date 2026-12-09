"use client";

import * as React from "react";
import type { Strength } from "bootstrap";
import { cn } from "@/lib/utils";

const LEVELS = ["weak", "fair", "good", "strong"] as const;

type StrengthLevel = (typeof LEVELS)[number];
type StrengthOptions = NonNullable<ConstructorParameters<typeof Strength>[1]>;
type BootstrapStrengthEvent = Event & { strength: StrengthLevel | null; score: number };

type PasswordStrengthProps = Omit<React.ComponentProps<"div">, "children"> & {
  /** Four segments (default) or one bar that grows with the level. */
  variant?: "segmented" | "bar";
  /**
   * A level you compute yourself (server-side, zxcvbn …): shows it, and Bootstrap's plugin doesn't
   * score the password. Leave it unset to let the plugin score it as the user types.
   */
  value?: StrengthLevel | null;
  /** Selector of the password input, when it isn't inside the meter's parent element. */
  input?: string;
  /** Length that earns the first point (default 8). */
  minLength?: number;
  /** Messages for <PasswordStrengthText>, merged over Weak / Fair / Good / Strong. */
  messages?: Partial<Record<StrengthLevel, string>>;
  /** Your own scoring, (password) => score; scores above 6 are strong (Bootstrap's thresholds). */
  scorer?: (password: string) => number;
  onStrengthChange?: (strength: StrengthLevel | null, score: number) => void;
};

/** Writes a level on the meter, as Bootstrap's plugin does: the attribute and the filled segments. */
function showLevel(el: HTMLElement, level: StrengthLevel | null) {
  if (level) el.dataset.bsStrength = level;
  else delete el.dataset.bsStrength;
  const filled = level ? LEVELS.indexOf(level) : -1;
  el.querySelectorAll(":scope > .strength-segment").forEach((segment, i) => segment.classList.toggle("active", i <= filled));
}

/**
 * <Field>
 *   <FieldLabel htmlFor="password">Password</FieldLabel>
 *   <Input id="password" type="password" />
 *   <PasswordStrength />
 *   <PasswordStrengthText />
 * </Field>
 * Bootstrap's Strength plugin finds the password input and the text in the meter's parent, scores
 * the password on every keystroke and fills the segments. The options are read once, on mount.
 */
function PasswordStrength({
  className,
  variant = "segmented",
  value,
  input,
  minLength,
  messages,
  scorer,
  onStrengthChange,
  ref,
  ...props
}: PasswordStrengthProps) {
  const root = React.useRef<HTMLDivElement | null>(null);
  const handlers = React.useRef({ onStrengthChange, scorer });
  handlers.current = { onStrengthChange, scorer };
  const fixed = value !== undefined;
  const filled = fixed && value ? LEVELS.indexOf(value) : -1;
  const level = React.useRef(value);
  level.current = value;

  // Bootstrap's JS is ESM and reads `document`, so it loads on the client, after mount.
  React.useEffect(() => {
    const el = root.current;
    if (!el) return;
    let canceled = false;
    let instance: Strength | null = null;
    const onChange = (event: Event) => {
      const { strength, score } = event as BootstrapStrengthEvent;
      handlers.current.onStrengthChange?.(strength, score);
    };
    if (!fixed) el.addEventListener("strengthChange.bs.strength", onChange);
    import("bootstrap").then(({ Strength }) => {
      if (canceled) return;
      // When Bootstrap loads, its data API sets up every [data-bs-strength] on the page: without
      // these options, and on a meter with a fixed value too, which it would then overwrite.
      Strength.getInstance(el)?.dispose();
      if (fixed) {
        showLevel(el, level.current ?? null);
        return;
      }
      const options: Partial<StrengthOptions> = {};
      if (input) options.input = input;
      if (minLength != null) options.minLength = minLength;
      if (messages) options.messages = { ...Strength.Default.messages, ...messages };
      if (handlers.current.scorer) options.scorer = (password) => handlers.current.scorer?.(password) ?? 0;
      instance = new Strength(el, options);
    });
    return () => {
      canceled = true;
      el.removeEventListener("strengthChange.bs.strength", onChange);
      instance?.dispose();
    };
    // Options are read once (like Bootstrap's own data attributes); only switching modes re-runs.
  }, [fixed]);

  return (
    <div
      ref={(node) => {
        root.current = node;
        if (typeof ref === "function") ref(node);
        else if (ref) ref.current = node;
      }}
      data-slot="password-strength"
      data-bs-strength={fixed ? (value ?? undefined) : ""}
      className={cn(variant === "bar" ? "strength-bar" : "strength", className)}
      {...props}
    >
      {variant !== "bar" &&
        LEVELS.map((level, i) => <div key={level} className={cn("strength-segment", i <= filled && "active")} />)}
    </div>
  );
}

/**
 * The level as text (Weak, Fair, Good, Strong), announced politely. Bootstrap's plugin writes it,
 * so it takes no children; with a fixed `value`, use FieldDescription instead.
 */
function PasswordStrengthText({ className, ...props }: Omit<React.ComponentProps<"p">, "children">) {
  return <p data-slot="password-strength-text" aria-live="polite" className={cn("strength-text", className)} {...props} />;
}

export { PasswordStrength, PasswordStrengthText, type StrengthLevel };
