<script setup lang="ts">
import { ref } from "vue";
import { Activity, Folder, Home, Layers, Menu, Plus, Search, Settings, Users } from "@lucide/vue";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const navItems = [
  { id: "overview", label: "Overview", icon: Home, count: null },
  { id: "projects", label: "Projects", icon: Folder, count: 12 },
  { id: "reviews", label: "Reviews", icon: Layers, count: 4 },
  { id: "activity", label: "Activity", icon: Activity, count: null },
  { id: "members", label: "Members", icon: Users, count: 14 },
  { id: "settings", label: "Settings", icon: Settings, count: null },
];

const rows = [
  { name: "Q3 Launch Brief", owner: "Amina Okonkwo", status: "In review", updated: "12m ago" },
  { name: "Billing Portal Refresh", owner: "Samir Rahman", status: "Approved", updated: "2h ago" },
  { name: "Guest Link Expiry", owner: "Mei Lin", status: "Draft", updated: "Yesterday" },
  { name: "API Rate Policy", owner: "Jordan Kim", status: "In review", updated: "2d ago" },
];

const active = ref("projects");
const collapsed = ref(false);
</script>

<template>
  <div :class="$style.shell" :data-collapsed="collapsed ? 'true' : undefined">
    <aside :class="$style.sidebar" aria-label="Workspace navigation">
      <div class="d-flex align-items-center justify-content-between gap-2 px-3 py-3 border-bottom">
        <span v-if="!collapsed" class="fw-semibold">Northwind</span>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          :aria-label="collapsed ? 'Expand sidebar' : 'Collapse sidebar'"
          @click="collapsed = !collapsed"
        >
          <Menu :size="16" aria-hidden="true" />
        </Button>
      </div>

      <nav class="p-2 flex-grow-1 d-flex flex-column gap-1">
        <button
          v-for="item in navItems"
          :key="item.id"
          type="button"
          :aria-current="active === item.id ? 'page' : undefined"
          class="btn btn-text w-100 justify-content-between px-2"
          :style="active === item.id ? { background: 'var(--foreground)', color: 'var(--background)' } : undefined"
          @click="active = item.id"
        >
          <span class="d-flex align-items-center gap-2 text-truncate">
            <component :is="item.icon" :size="16" aria-hidden="true" />
            <span v-if="!collapsed">{{ item.label }}</span>
          </span>
          <span
            v-if="!collapsed && item.count !== null"
            class="small"
            style="opacity: 0.72; font-variant-numeric: tabular-nums"
          >
            {{ item.count }}
          </span>
        </button>
      </nav>

      <div class="p-3 border-top d-flex align-items-center gap-2">
        <Avatar size="sm">
          <AvatarFallback>AO</AvatarFallback>
        </Avatar>
        <div v-if="!collapsed" class="min-w-0">
          <p class="mb-0 small fw-medium text-truncate">Amina Okonkwo</p>
          <p class="mb-0 fg-3 text-truncate" style="font-size: 0.75rem">Editor</p>
        </div>
      </div>
    </aside>

    <div class="d-flex flex-column min-w-0 flex-grow-1">
      <header class="d-flex flex-wrap align-items-center justify-content-between gap-3 px-4 py-3 border-bottom bg-body">
        <div class="d-flex align-items-center gap-2 flex-grow-1" style="max-width: 22rem">
          <Search :size="15" class="fg-3 flex-shrink-0" aria-hidden="true" />
          <Input aria-label="Search workspace" placeholder="Search projects, notes, people" class="border-0 shadow-none px-1" />
        </div>
        <Button type="button" size="sm">
          <Plus :size="14" aria-hidden="true" />
          New project
        </Button>
      </header>

      <main class="p-5 flex-grow-1">
        <div class="d-flex flex-wrap align-items-end justify-content-between gap-2 mb-4">
          <div>
            <p class="fg-3 small mb-1">Workspace</p>
            <h1 class="h3 mb-0 text-capitalize" style="letter-spacing: -0.03em">{{ active }}</h1>
          </div>
          <span class="fg-3 small" style="font-variant-numeric: tabular-nums">{{ rows.length }} active briefs</span>
        </div>

        <ul class="list-unstyled mb-0">
          <li
            v-for="row in rows"
            :key="row.name"
            class="border-top py-3 d-flex flex-wrap align-items-center justify-content-between gap-3"
          >
            <div>
              <p class="mb-0 fw-medium">{{ row.name }}</p>
              <p class="fg-3 small mb-0">{{ row.owner }}</p>
            </div>
            <div class="d-flex align-items-center gap-3">
              <Badge :variant="row.status === 'Approved' ? 'default' : 'outline'">{{ row.status }}</Badge>
              <span class="fg-3 small" style="font-variant-numeric: tabular-nums">{{ row.updated }}</span>
            </div>
          </li>
        </ul>
      </main>
    </div>
  </div>
</template>

<style module>
@layer custom {
  .shell {
    display: grid;
    grid-template-columns: 15rem 1fr;
    min-height: 100vh;
    background: var(--background);
  }

  .shell[data-collapsed="true"] {
    grid-template-columns: 4rem 1fr;
  }

  .sidebar {
    display: flex;
    flex-direction: column;
    background: var(--muted);
    border-inline-end: 1px solid var(--border);
  }

  @media (max-width: 767.98px) {
    .shell,
    .shell[data-collapsed="true"] {
      grid-template-columns: 1fr;
    }

    .sidebar {
      border-inline-end: 0;
      border-bottom: 1px solid var(--border);
    }
  }
}
</style>
