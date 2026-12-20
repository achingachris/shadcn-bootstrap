<script setup lang="ts">
import { computed, ref } from "vue";
import { MapPin, Search } from "@lucide/vue";

import { Badge } from "@/components/ui/badge";
import { Col, Row } from "@/components/ui/grid";
import { Input } from "@/components/ui/input";
import { InputGroup, InputGroupAddon } from "@/components/ui/input-group";
import { Switch } from "@/components/ui/switch";

const stores = [
  { id: "s1", name: "Westlands Flagship", address: "14 Muthithi Rd, Nairobi", distance: "1.2 km", hours: "08:00 to 20:00", open: true, x: 34, y: 42 },
  { id: "s2", name: "Kilimani Pickup Hub", address: "88 Argwings Kodhek Rd", distance: "3.4 km", hours: "09:00 to 19:00", open: true, x: 56, y: 60 },
  { id: "s3", name: "CBD Service Desk", address: "Kenyatta Ave, Suite 4", distance: "4.8 km", hours: "08:00 to 17:00", open: false, x: 68, y: 36 },
];

const query = ref("");
const openOnly = ref(false);
const selectedId = ref("s1");

const visible = computed(() =>
  stores.filter(
    (s) =>
      (!openOnly.value || s.open) &&
      (s.name.toLowerCase().includes(query.value.toLowerCase()) ||
        s.address.toLowerCase().includes(query.value.toLowerCase())),
  ),
);
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 72rem">
    <header class="d-flex flex-wrap align-items-end justify-content-between gap-3">
      <div>
        <p class="fg-3 small mb-1">Locations</p>
        <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Store locator</h1>
      </div>
      <div class="d-flex flex-wrap align-items-center gap-3">
        <InputGroup style="width: 16rem">
          <InputGroupAddon>
            <Search :size="14" aria-hidden="true" />
          </InputGroupAddon>
          <Input v-model="query" placeholder="Filter neighborhood..." aria-label="Filter stores" />
        </InputGroup>
        <label class="d-inline-flex align-items-center gap-2 small" style="cursor: pointer">
          <Switch v-model="openOnly" />
          Open now
        </label>
      </div>
    </header>

    <Row class="g-4">
      <Col :lg="5">
        <ul class="list-unstyled mb-0 border" style="border-radius: var(--radius)">
          <li v-for="(store, idx) in visible" :key="store.id" :class="idx > 0 ? 'border-top' : ''">
            <button
              type="button"
              :class="`w-100 text-start border-0 p-3 d-flex flex-column gap-1 ${selectedId === store.id ? 'bg-1' : 'bg-transparent'}`"
              style="cursor: pointer"
              @click="selectedId = store.id"
            >
              <div class="d-flex align-items-center justify-content-between gap-2">
                <span class="fw-medium small">{{ store.name }}</span>
                <Badge :variant="store.open ? 'secondary' : 'outline'">{{ store.open ? "Open" : "Closed" }}</Badge>
              </div>
              <span class="fg-3 small">{{ store.address }}</span>
              <span class="fg-3 font-monospace" style="font-size: 0.75rem">{{ store.distance }} · {{ store.hours }}</span>
            </button>
          </li>
        </ul>
      </Col>

      <Col :lg="7">
        <div class="border bg-1 position-relative overflow-hidden" style="height: 20rem; border-radius: var(--radius)">
          <svg width="100%" height="100%" viewBox="0 0 600 320" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0,120 L600,105 M0,235 L600,220 M190,0 L215,320 M420,0 L405,320" stroke="var(--border)" stroke-width="2" />
            <path
              d="M0,60 L600,60 M0,175 L600,175 M100,0 L100,320 M310,0 L310,320 M510,0 L510,320"
              stroke="var(--border)"
              stroke-dasharray="3 3"
            />
          </svg>
          <button
            v-for="store in visible"
            :key="store.id"
            type="button"
            class="position-absolute border d-inline-flex align-items-center gap-1 px-2 py-1 small"
            :style="{
              left: `${store.x}%`,
              top: `${store.y}%`,
              transform: 'translate(-50%, -50%)',
              borderRadius: '9999px',
              cursor: 'pointer',
              background: store.id === selectedId ? 'var(--foreground)' : 'var(--background)',
              color: store.id === selectedId ? 'var(--background)' : 'var(--foreground)',
            }"
            @click="selectedId = store.id"
          >
            <MapPin :size="13" aria-hidden="true" />
            <span>{{ store.name.split(" ")[0] }}</span>
          </button>
        </div>
      </Col>
    </Row>
  </main>
</template>
