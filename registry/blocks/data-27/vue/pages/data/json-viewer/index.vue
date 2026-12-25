<script setup lang="ts">
import { h, ref, type FunctionalComponent, type VNode } from "vue";
import { Check, ChevronDown, ChevronRight, Copy } from "@lucide/vue";

import { Button } from "@/components/ui/button";

const payload = {
  id: "evt_01j9x7f3k9m2",
  type: "invoice.paid",
  created: "2026-05-02T12:40:18Z",
  data: {
    customer: {
      id: "cus_northwind",
      name: "Northwind Health",
      region: "eu-west-1",
    },
    amount_cents: 480000,
    currency: "USD",
    lines: ["Enterprise Annual (50 seats)", "Dedicated EU Residency"],
  },
};

const allPaths = ["root", "root.data", "root.data.customer", "root.data.lines"];

const openPaths = ref<string[]>(["root", "root.data", "root.data.customer"]);
const copied = ref(false);

const toggle = (path: string) => {
  openPaths.value = openPaths.value.includes(path) ? openPaths.value.filter((p) => p !== path) : [...openPaths.value, path];
};

function copyJson() {
  navigator.clipboard?.writeText(JSON.stringify(payload, null, 2)).catch(() => {});
  copied.value = true;
}

// The tree renders itself recursively, so it is a render function rather than template markup.
const labelSpan = (label?: string) => (label ? h("span", { class: "fg-3" }, `"${label}": `) : null);

function renderValue(val: unknown, path: string, label?: string): VNode {
  const isObj = typeof val === "object" && val !== null;
  if (!isObj) {
    return h("div", { key: path, class: "py-1 font-monospace small" }, [
      labelSpan(label),
      h("span", { class: "fw-medium" }, JSON.stringify(val)),
    ]);
  }

  const isArr = Array.isArray(val);
  const entries: [string, unknown][] = isArr ? val.map((v, i) => [String(i), v]) : Object.entries(val);
  const isOpen = openPaths.value.includes(path);

  return h("div", { key: path, class: "font-monospace small" }, [
    h(
      "button",
      {
        type: "button",
        onClick: () => toggle(path),
        "aria-expanded": isOpen,
        class: "border-0 bg-transparent p-0 py-1 d-inline-flex align-items-center gap-1 fg-body",
        style: { cursor: "pointer" },
      },
      [
        h(isOpen ? ChevronDown : ChevronRight, { size: 13, "aria-hidden": "true" }),
        labelSpan(label),
        h("span", isArr ? `[${entries.length}]` : `{${entries.length}}`),
      ],
    ),
    isOpen
      ? h(
          "div",
          { style: { borderInlineStart: "1px solid var(--border)", paddingInlineStart: "1rem", marginInlineStart: "0.4rem" } },
          entries.map(([k, v]) => renderValue(v, `${path}.${k}`, isArr ? undefined : k)),
        )
      : null,
  ]);
}

const JsonTree: FunctionalComponent = () => renderValue(payload, "root");
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 56rem">
    <header class="d-flex flex-wrap align-items-end justify-content-between gap-2">
      <div>
        <p class="fg-3 small mb-1">Webhook payload</p>
        <h1 class="h2 mb-0" style="letter-spacing: -0.04em">JSON viewer</h1>
      </div>
      <div class="d-flex flex-wrap gap-2">
        <Button type="button" size="sm" variant="outline" @click="openPaths = allPaths">Expand all</Button>
        <Button type="button" size="sm" variant="outline" @click="openPaths = ['root']">Collapse</Button>
        <Button type="button" size="sm" variant="outline" @click="copyJson">
          <Check v-if="copied" :size="13" aria-hidden="true" />
          <Copy v-else :size="13" aria-hidden="true" />
          {{ copied ? "Copied" : "Copy JSON" }}
        </Button>
      </div>
    </header>

    <div class="border p-4 bg-1" style="border-radius: var(--radius)">
      <JsonTree />
    </div>
  </main>
</template>
