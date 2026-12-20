<script setup lang="ts">
import { computed, ref, watchPostEffect } from "vue";

const posts = Array.from({ length: 18 }, (_, index) => ({
  id: index + 1,
  title: `Update ${index + 1}`,
  body: "Another note from the project. Scroll to the end of what's loaded and the next few arrive.",
}));

const count = ref(5);
const loading = ref(false);
const sentinel = ref<HTMLDivElement>();
const done = computed(() => count.value >= posts.length);

// Runs after mount and again whenever the count changes: watch the sentinel until it comes into view.
watchPostEffect((onCleanup) => {
  const node = sentinel.value;
  // Read count so this runs again once more updates load, like React's [done, count] dependencies.
  void count.value;
  if (!node || done.value) return;
  let cancelled = false;
  const observer = new IntersectionObserver((entries) => {
    if (cancelled || !entries.some((entry) => entry.isIntersecting)) return;
    observer.disconnect();
    loading.value = true;
    window.setTimeout(() => {
      if (cancelled) return;
      count.value = Math.min(posts.length, count.value + 4);
      loading.value = false;
    }, 400);
  });
  observer.observe(node);
  onCleanup(() => {
    cancelled = true;
    observer.disconnect();
  });
});
</script>

<template>
  <div class="d-flex min-vh-100 flex-column gap-4 p-7">
    <div>
      <h1 class="h3 mb-2">Activity</h1>
      <p class="fg-3 mb-0">Scroll this page. More updates load when the end comes into view.</p>
    </div>
    <ul class="list-unstyled d-grid gap-3 mb-0" style="max-width: 36rem">
      <li v-for="post in posts.slice(0, count)" :key="post.id" class="rounded-6 border p-4">
        <h2 class="h6 mb-1">{{ post.title }}</h2>
        <p class="fg-3 mb-0">{{ post.body }}</p>
      </li>
    </ul>
    <div ref="sentinel" aria-hidden="true" />
    <p class="fg-3 mb-0" aria-live="polite">
      {{ done ? `Showing all ${posts.length} updates.` : loading ? "Loading more…" : `Showing ${count} of ${posts.length}.` }}
    </p>
  </div>
</template>
