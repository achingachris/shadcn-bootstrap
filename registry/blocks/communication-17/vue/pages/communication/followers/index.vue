<script setup lang="ts">
import { computed, ref, type Ref } from "vue";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

type Person = { id: string; name: string; handle: string; initials: string; following: boolean };

const followersSeed: Person[] = [
  { id: "1", name: "Mei Lin", handle: "mei", initials: "ML", following: true },
  { id: "2", name: "Samir Rahman", handle: "samir", initials: "SR", following: false },
  { id: "3", name: "Jon Park", handle: "jon", initials: "JP", following: true },
  { id: "4", name: "Amina Kariuki", handle: "amina", initials: "AK", following: false },
];

const followingSeed: Person[] = [
  { id: "5", name: "Elena Voss", handle: "elena", initials: "EV", following: true },
  { id: "6", name: "Northwind", handle: "northwind", initials: "NW", following: true },
  { id: "1", name: "Mei Lin", handle: "mei", initials: "ML", following: true },
];

const followers = ref<Person[]>(followersSeed);
const following = ref<Person[]>(followingSeed);
const q = ref("");

const filter = (list: Person[]) =>
  list.filter((p) => !q.value || p.name.toLowerCase().includes(q.value.toLowerCase()) || p.handle.includes(q.value.toLowerCase()));

const toggle = (list: Ref<Person[]>, id: string) => {
  list.value = list.value.map((p) => (p.id === id ? { ...p, following: !p.following } : p));
};

// React's PeopleList, once per tab: the same list markup for followers and following.
const panes = computed(() => [
  { value: "followers", people: filter(followers.value), onToggle: (id: string) => toggle(followers, id) },
  { value: "following", people: filter(following.value), onToggle: (id: string) => toggle(following, id) },
]);
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 36rem">
    <header>
      <p class="fg-3 small mb-1">Elena Voss</p>
      <h1 class="h3 mb-0" style="letter-spacing: -0.03em">People</h1>
    </header>
    <Input v-model="q" placeholder="Search people" aria-label="Search people" />
    <Tabs default-value="followers">
      <TabsList class="w-100">
        <TabsTrigger value="followers">Followers · {{ followers.length }}</TabsTrigger>
        <TabsTrigger value="following">Following · {{ following.length }}</TabsTrigger>
      </TabsList>
      <TabsContent v-for="pane in panes" :key="pane.value" :value="pane.value" class="mt-2">
        <p v-if="pane.people.length === 0" class="fg-3 text-center py-5 mb-0">No people match that search.</p>
        <ul v-else class="list-unstyled mb-0">
          <li
            v-for="p in pane.people"
            :key="p.id"
            class="d-flex align-items-center justify-content-between gap-3 border-bottom py-3"
          >
            <div class="d-flex align-items-center gap-3 min-w-0">
              <Avatar><AvatarFallback>{{ p.initials }}</AvatarFallback></Avatar>
              <div class="min-w-0">
                <p class="mb-0 fw-medium text-truncate">{{ p.name }}</p>
                <p class="mb-0 fg-3 small">@{{ p.handle }}</p>
              </div>
            </div>
            <Button type="button" size="sm" :variant="p.following ? 'outline' : 'default'" @click="pane.onToggle(p.id)">
              {{ p.following ? "Following" : "Follow" }}
            </Button>
          </li>
        </ul>
      </TabsContent>
    </Tabs>
  </main>
</template>
