<script setup lang="ts">
import { computed, ref } from "vue";
import { Bell, House, Search, User } from "@lucide/vue";

const tabs = [
  { id: "home", label: "Home", icon: House, body: "A short home. The bar stays at the bottom of the screen, not of the page." },
  { id: "search", label: "Search", icon: Search, body: "Search people, projects, and files without leaving the app." },
  { id: "alerts", label: "Alerts", icon: Bell, body: "Two new comments on the website redesign." },
  { id: "profile", label: "Profile", icon: User, body: "Amina Okonkwo, Acme. The current tab is announced to assistive tech." },
];

const current = ref(tabs[0].id);
const tab = computed(() => tabs.find((item) => item.id === current.value) ?? tabs[0]);
</script>

<template>
  <div class="d-flex min-vh-100 align-items-center justify-content-center p-4 bg-1">
    <div :class="$style.phone">
      <header class="d-flex align-items-center border-bottom px-4 fw-medium" style="height: 3.5rem">
        {{ tab.label }}
      </header>
      <div :class="$style.body">
        <p class="mb-0">{{ tab.body }}</p>
      </div>
      <nav :class="$style.bar" aria-label="Primary">
        <button
          v-for="item in tabs"
          :key="item.id"
          type="button"
          :class="$style.tab"
          :aria-current="item.id === current ? 'page' : undefined"
          @click="current = item.id"
        >
          <component :is="item.icon" aria-hidden="true" />
          {{ item.label }}
        </button>
      </nav>
    </div>
  </div>
</template>

<style module>
@layer custom {
  .phone {
    position: relative;
    display: flex;
    flex-direction: column;
    width: min(24rem, 100%);
    height: 36rem;
    overflow: hidden;
    background-color: var(--background);
    border: 1px solid var(--border);
    border-radius: var(--radius);
  }

  .body {
    flex: 1 1 auto;
    padding: 1.25rem 1.25rem 5.5rem;
    overflow: auto;
  }

  .bar {
    position: absolute;
    inset-inline: 0;
    inset-block-end: 0;
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    padding-bottom: env(safe-area-inset-bottom);
    background-color: var(--background);
    border-block-start: 1px solid var(--border);
  }

  .tab {
    display: flex;
    flex-direction: column;
    gap: 0.125rem;
    align-items: center;
    padding: 0.5rem 0.25rem 0.625rem;
    font-size: 0.75rem;
    line-height: 1rem;
    color: var(--muted-foreground);
    background: transparent;
    border: 0;
    border-radius: var(--bs-radius-3);
  }

  .tab svg {
    width: 1.25rem;
    height: 1.25rem;
  }

  .tab[aria-current="page"] {
    font-weight: 600;
    color: var(--foreground);
  }

  .tab:focus-visible {
    outline: 2px solid var(--ring);
    outline-offset: -2px;
  }
}
</style>
