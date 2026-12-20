<script setup lang="ts">
import { ref } from "vue";
import { Check, Copy, Terminal } from "@lucide/vue";

import { Button } from "@/components/ui/button";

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

const lines = ref<Line[]>(seed);
const input = ref("");
const copied = ref(false);

function run() {
  const cmd = input.value.trim();
  if (!cmd) return;

  if (cmd === "clear") {
    lines.value = [];
    input.value = "";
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

  lines.value = [...lines.value, { kind: "cmd", text: cmd }, { kind: "out", text: reply }];
  input.value = "";
}

function copyOutput() {
  navigator.clipboard
    ?.writeText(lines.value.map((l) => (l.kind === "cmd" ? `$ ${l.text}` : l.text)).join("\n"))
    .catch(() => {});
  copied.value = true;
}
</script>

<template>
  <main class="p-4 md:p-7 mx-auto" style="max-width: 60rem">
    <section class="border overflow-hidden" style="border-radius: var(--radius)">
      <header class="px-4 py-2 border-bottom bg-1 d-flex align-items-center justify-content-between gap-2">
        <span class="d-inline-flex align-items-center gap-2 font-monospace small fw-medium">
          <Terminal :size="14" aria-hidden="true" />
          acme-prod · zsh
        </span>
        <Button type="button" size="sm" variant="ghost" @click="copyOutput">
          <Check v-if="copied" :size="13" aria-hidden="true" />
          <Copy v-else :size="13" aria-hidden="true" />
          {{ copied ? "Copied" : "Copy output" }}
        </Button>
      </header>

      <div
        class="p-4 font-monospace small d-flex flex-column gap-2"
        style="background: var(--foreground); color: var(--background); min-height: 17rem"
      >
        <div v-for="(line, i) in lines" :key="i" :style="{ opacity: line.kind === 'cmd' ? 1 : 0.78 }">
          <span v-if="line.kind === 'cmd'" style="opacity: 0.6">$ </span>{{ line.text }}
        </div>

        <form class="d-flex align-items-center gap-2 pt-2" @submit.prevent="run">
          <span style="opacity: 0.6">$</span>
          <input
            v-model="input"
            placeholder="help"
            aria-label="Terminal command input"
            class="flex-fill border-0 bg-transparent font-monospace small"
            style="color: inherit; outline: none"
          >
        </form>
      </div>
    </section>
  </main>
</template>
