<script setup lang="ts">
const sessions = [
  ["09:00", "Doors", "Coffee, and a name tag.", "Lobby", false],
  ["09:30", "The state of the work", "Amina Okonkwo opens the day.", "Hall", false],
  ["11:00", "Reviews that end", "Mei Lin on closing a thread.", "Hall", true],
  ["13:00", "Lunch", "Downstairs.", "Courtyard", false],
  ["14:00", "Office hours", "Bring a project. Twenty minutes each.", "Studio", false],
  ["16:30", "The Friday note", "What we will ship next.", "Hall", false],
] as const;
</script>

<template>
  <section class="px-7 py-11">
    <header class="d-flex flex-wrap align-items-end justify-content-between gap-3 mb-4">
      <h2 class="mb-0">June 12</h2>
      <p class="fg-3 mb-0">Nairobi · one track</p>
    </header>
    <ol class="list-unstyled mb-0">
      <li
        v-for="[time, title, body, room, current] in sessions"
        :key="time"
        class="d-flex flex-wrap gap-3 lg:gap-5 py-3 border-top"
        :style="current ? { background: 'var(--foreground)', color: 'var(--background)', paddingInline: '1rem' } : undefined"
        :aria-current="current ? 'true' : undefined"
      >
        <p class="mb-0" style="width: 4.5rem; font-variant-numeric: tabular-nums">{{ time }}</p>
        <div class="flex-grow-1" style="min-width: 14rem">
          <h3 class="h5 mb-1" :style="current ? { color: 'inherit' } : undefined">{{ title }}</h3>
          <p class="mb-0" :style="current ? undefined : { color: 'var(--muted-foreground)' }">{{ body }}</p>
        </div>
        <p class="small mb-0" :style="current ? undefined : { color: 'var(--muted-foreground)' }">
          {{ current ? "Now · " : "" }}{{ room }}
        </p>
      </li>
    </ol>
  </section>
</template>
