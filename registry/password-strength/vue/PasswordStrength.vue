<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";
import type { Strength } from "bootstrap";
import { strengthLevels, type StrengthLevel } from "./utils";

// <PasswordStrength /> next to an <Input type="password">, in the same parent (a Field).
// Bootstrap's Strength plugin finds the password input and <PasswordStrengthText> in the meter's
// parent, scores the password on every keystroke and fills the segments. The options are read
// once, on mount. Pass `value` to show a level you compute yourself (the plugin doesn't score);
// `value` can arrive later (undefined while a server score loads): the meter switches modes.
const props = withDefaults(
  defineProps<{
    /** Four segments (default) or one bar that grows with the level. */
    variant?: "segmented" | "bar";
    /** A level you compute yourself (server-side, zxcvbn …). Unset: the plugin scores the password. */
    value?: StrengthLevel | null;
    /** Selector of the password input, when it isn't inside the meter's parent element. */
    input?: string;
    /** Length that earns the first point (default 8). */
    minLength?: number;
    /** Messages for <PasswordStrengthText>, merged over Weak / Fair / Good / Strong. */
    messages?: Partial<Record<StrengthLevel, string>>;
    /** Your own scoring, (password) => score; scores above 6 are strong (Bootstrap's thresholds). */
    scorer?: (password: string) => number;
  }>(),
  { variant: "segmented", value: undefined },
);
const emit = defineEmits<{ strengthChange: [strength: StrengthLevel | null, score: number] }>();

const fixed = computed(() => props.value !== undefined);
const filled = computed(() => (props.value ? strengthLevels.indexOf(props.value) : -1));

const root = ref<HTMLElement>();
let instance: Strength | null = null;
let unmounted = false;

function onChange(event: Event) {
  const { strength, score } = event as Event & { strength: StrengthLevel | null; score: number };
  emit("strengthChange", strength, score);
}

/** Writes a level on the meter, as Bootstrap's plugin does: the attribute and the filled segments. */
function showLevel(el: HTMLElement, level: StrengthLevel | null) {
  if (level) el.dataset.bsStrength = level;
  else delete el.dataset.bsStrength;
  const last = level ? strengthLevels.indexOf(level) : -1;
  el.querySelectorAll(":scope > .strength-segment").forEach((segment, i) => segment.classList.toggle("active", i <= last));
}

const EVENT = "strengthChange.bs.strength";
let run = 0;

// Bootstrap's JS is ESM and reads `document`, so it loads on the client, after mount. Runs again
// when `value` is set or unset, to switch between a fixed level and the plugin's scoring.
async function start() {
  const el = root.value;
  if (!el) return;
  const current = ++run;
  instance?.dispose();
  instance = null;
  el.removeEventListener(EVENT, onChange);
  if (!fixed.value) el.addEventListener(EVENT, onChange);
  const { Strength } = await import("bootstrap");
  if (unmounted || current !== run) return;
  // When Bootstrap loads, its data API sets up every [data-bs-strength] on the page: without
  // these options, and on a meter with a fixed value too, which it would then overwrite.
  Strength.getInstance(el)?.dispose();
  if (fixed.value) {
    // Also clears segments the plugin filled before the level arrived.
    showLevel(el, props.value ?? null);
    return;
  }
  const options: Partial<NonNullable<ConstructorParameters<typeof Strength>[1]>> = {};
  if (props.input) options.input = props.input;
  if (props.minLength != null) options.minLength = props.minLength;
  if (props.messages) options.messages = { ...Strength.Default.messages, ...props.messages };
  if (props.scorer) options.scorer = props.scorer;
  instance = new Strength(el, options);
}

onMounted(start);
watch(fixed, () => {
  if (!unmounted) void start();
});
onBeforeUnmount(() => {
  unmounted = true;
  root.value?.removeEventListener(EVENT, onChange);
  instance?.dispose();
});
</script>

<template>
  <div
    ref="root"
    data-slot="password-strength"
    :data-bs-strength="fixed ? props.value ?? undefined : ''"
    :class="props.variant === 'bar' ? 'strength-bar' : 'strength'"
  >
    <template v-if="props.variant !== 'bar'">
      <div v-for="(level, i) in strengthLevels" :key="level" :class="['strength-segment', { active: i <= filled }]" />
    </template>
  </div>
</template>
