<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, type ComponentPublicInstance } from "vue";
import {
  Bell,
  Check,
  Globe,
  House,
  Keyboard,
  Link,
  Lock,
  Menu,
  MessageCircle,
  Paintbrush,
  Settings,
  Video,
} from "@lucide/vue";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
} from "@/components/ui/sidebar";

// Links are plain <a> so the block runs anywhere Vue does; with vue-router, swap them for RouterLink (NuxtLink in Nuxt).

const data = {
  nav: [
    { name: "Notifications", icon: Bell },
    { name: "Navigation", icon: Menu },
    { name: "Home", icon: House },
    { name: "Appearance", icon: Paintbrush },
    { name: "Messages & media", icon: MessageCircle },
    { name: "Language & region", icon: Globe },
    { name: "Accessibility", icon: Keyboard },
    { name: "Mark as read", icon: Check },
    { name: "Audio & video", icon: Video },
    { name: "Connected accounts", icon: Link },
    { name: "Privacy & visibility", icon: Lock },
    { name: "Advanced", icon: Settings },
  ],
};

const content = ref<ComponentPublicInstance | null>(null);

// Bootstrap's Dialog plugin opens and closes the dialog, so there is no `open` prop: open it
// once mounted, as shadcn's `useState(true)` does.
let canceled = false;
onMounted(() => {
  import("bootstrap").then(({ Dialog: BootstrapDialog }) => {
    const el = content.value?.$el as HTMLDialogElement | undefined;
    if (!canceled && el && !el.open) {
      void BootstrapDialog.getOrCreateInstance(el).show();
    }
  });
});
onBeforeUnmount(() => {
  canceled = true;
});
</script>

<template>
  <Dialog>
    <DialogTrigger :as="Button" size="sm">Open Dialog</DialogTrigger>
    <DialogContent ref="content" :class="['overflow-hidden p-0', $style.settings]">
      <DialogTitle class="visually-hidden">Settings</DialogTitle>
      <DialogDescription class="visually-hidden">Customize your settings here.</DialogDescription>
      <SidebarProvider class="align-items-start">
        <Sidebar collapsible="none" class="d-none md:d-flex">
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem v-for="item in data.nav" :key="item.name">
                    <SidebarMenuButton as="a" href="#" :is-active="item.name === 'Messages & media'">
                      <component :is="item.icon" />
                      <span>{{ item.name }}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>
        <main class="d-flex flex-grow-1 flex-column overflow-hidden" style="height: 30rem">
          <header class="d-flex flex-shrink-0 align-items-center gap-3" style="height: 4rem">
            <div class="d-flex align-items-center gap-3 px-5">
              <Breadcrumb>
                <BreadcrumbList>
                  <BreadcrumbItem class="d-none md:d-block">
                    <BreadcrumbLink href="#">Settings</BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator class="d-none md:d-block" />
                  <BreadcrumbItem>
                    <BreadcrumbPage>Messages & media</BreadcrumbPage>
                  </BreadcrumbItem>
                </BreadcrumbList>
              </Breadcrumb>
            </div>
          </header>
          <div class="d-flex flex-grow-1 flex-column gap-5 overflow-y-auto p-5 pt-0">
            <div
              v-for="i in 10"
              :key="i"
              class="bg-1 rounded-7"
              style="aspect-ratio: 16 / 9; max-width: 48rem"
            />
          </div>
        </main>
      </SidebarProvider>
    </DialogContent>
  </Dialog>
</template>

<style module>
/* shadcn's md:max-h-[500px] md:max-w-[700px] lg:max-w-[800px]. Bootstrap's own max-width still
   keeps the dialog inside small viewports. */
@layer custom {
  @media (width >= 768px) {
    .settings {
      width: 43.75rem;
      max-height: 31.25rem;
    }
  }

  @media (width >= 1024px) {
    .settings {
      width: 50rem;
    }
  }
}
</style>
