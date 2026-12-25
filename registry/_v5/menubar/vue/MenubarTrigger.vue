<!-- Opens the menu 8px below, 4px towards the start (shadcn's offsets). -->
<template>
  <button
    type="button"
    data-slot="menubar-trigger"
    data-bs-toggle="dropdown"
    data-bs-offset="-4,8"
    aria-haspopup="menu"
    aria-expanded="false"
    class="menubar-trigger"
  >
    <slot />
  </button>
</template>
