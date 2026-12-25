<script setup lang="ts">
import { ref, type Directive } from "vue";
import { Plus, UserRound } from "@lucide/vue";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxInput,
  ComboboxItem,
  ComboboxLabel,
  ComboboxList,
  ComboboxTrigger,
  ComboboxValue,
} from "@/components/ui/combobox";
import { Field, FieldLabel } from "@/components/ui/field";

const people = {
  Engineering: [
    { id: "ada", name: "Ada Okello", initials: "AO" },
    { id: "ben", name: "Ben Mwangi", initials: "BM" },
  ],
  Design: [
    { id: "cira", name: "Cira Wanjiru", initials: "CW" },
    { id: "dev", name: "Dev Patel", initials: "DP" },
  ],
};

const value = ref("cira");
const created = ref<string | null>(null);
const creating = ref(false);
const guestName = ref("");

// Focuses the guest field when it appears, like React's autoFocus.
const vFocus: Directive<HTMLElement> = { mounted: (el) => el.focus() };

function addGuest() {
  if (!guestName.value.trim()) return;
  created.value = guestName.value.trim();
  value.value = "guest";
  creating.value = false;
  guestName.value = "";
}
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 28rem">
    <header>
      <h1 class="h3 mb-1" style="letter-spacing: -0.03em">Assign owner</h1>
      <p class="fg-3 mb-0">Search people by team, or create a guest.</p>
    </header>

    <Field>
      <FieldLabel>Owner</FieldLabel>
      <Combobox v-model="value">
        <ComboboxTrigger class="w-100 justify-content-between">
          <ComboboxValue placeholder="Select a person" />
        </ComboboxTrigger>
        <ComboboxContent>
          <ComboboxInput placeholder="Search people" />
          <ComboboxEmpty>No people found.</ComboboxEmpty>
          <ComboboxList>
            <ComboboxGroup v-for="(members, group) in people" :key="group">
              <ComboboxLabel>{{ group }}</ComboboxLabel>
              <ComboboxItem v-for="person in members" :key="person.id" :value="person.id">
                <span class="d-inline-flex align-items-center gap-2">
                  <Avatar style="width: 1.5rem; height: 1.5rem">
                    <AvatarImage src="/placeholder.svg" alt="" />
                    <AvatarFallback class="small">{{ person.initials }}</AvatarFallback>
                  </Avatar>
                  {{ person.name }}
                </span>
              </ComboboxItem>
            </ComboboxGroup>
            <ComboboxGroup v-if="created">
              <ComboboxLabel>Guests</ComboboxLabel>
              <ComboboxItem value="guest">
                <span class="d-inline-flex align-items-center gap-2">
                  <UserRound :size="14" aria-hidden="true" />
                  {{ created }}
                </span>
              </ComboboxItem>
            </ComboboxGroup>
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </Field>

    <form v-if="creating" class="d-flex flex-wrap gap-2" @submit.prevent="addGuest">
      <input v-model="guestName" v-focus class="form-control" aria-label="Guest name" placeholder="Guest name">
      <Button type="submit">Add</Button>
      <Button type="button" variant="outline" @click="creating = false">Cancel</Button>
    </form>
    <Button v-else type="button" variant="outline" class="align-self-start" @click="creating = true">
      <Plus :size="14" aria-hidden="true" />
      Create guest
    </Button>

    <p class="small fg-3 mb-0" role="status">
      Selected value: <span class="fw-medium">{{ value }}</span>
    </p>
  </main>
</template>
