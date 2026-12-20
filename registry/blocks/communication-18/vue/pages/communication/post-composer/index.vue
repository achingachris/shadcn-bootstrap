<script setup lang="ts">
import { computed, ref } from "vue";
import { ImagePlus, X } from "@lucide/vue";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Image } from "@/components/ui/image";

const LIMIT = 280;

const text = ref("");
const audience = ref("everyone");
const media = ref(false);
const remaining = computed(() => LIMIT - text.value.length);
const over = computed(() => remaining.value < 0);

function submit() {
  if (!text.value.trim() || over.value) return;
  text.value = "";
  media.value = false;
}
</script>

<template>
  <main class="p-4 md:p-7 mx-auto" style="max-width: 36rem">
    <form class="border p-4 d-flex flex-column gap-3" style="border-radius: var(--radius)" @submit.prevent="submit">
      <div class="d-flex gap-3">
        <Avatar><AvatarFallback>YA</AvatarFallback></Avatar>
        <div class="flex-grow-1 d-flex flex-column gap-3">
          <Field>
            <FieldLabel for="post-body">Post</FieldLabel>
            <Textarea
              id="post-body"
              v-model="text"
              :rows="4"
              placeholder="What is happening?"
              aria-describedby="char-count"
            />
          </Field>
          <Field>
            <FieldLabel for="audience">Audience</FieldLabel>
            <Select v-model="audience">
              <SelectTrigger id="audience" class="w-auto" data-bs-strategy="fixed">
                <SelectValue placeholder="Audience" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="everyone">Everyone</SelectItem>
                <SelectItem value="followers">Followers</SelectItem>
                <SelectItem value="circle">Close circle</SelectItem>
              </SelectContent>
            </Select>
          </Field>
          <div v-if="media" class="position-relative">
            <Image
              fluid
              src="/placeholder.svg"
              alt="Attached media preview"
              class="w-100 border"
              style="max-height: 12rem; object-fit: cover; border-radius: var(--radius)"
            />
            <Button
              type="button"
              size="icon-sm"
              variant="secondary"
              class="position-absolute top-0 end-0 m-2"
              aria-label="Remove media"
              @click="media = false"
            >
              <X :size="14" />
            </Button>
          </div>
        </div>
      </div>
      <div class="d-flex align-items-center justify-content-between gap-2 border-top pt-3">
        <Button type="button" variant="ghost" size="sm" @click="media = true">
          <ImagePlus :size="16" aria-hidden="true" />
          Media
        </Button>
        <div class="d-flex align-items-center gap-3">
          <span
            id="char-count"
            class="small"
            :style="{ color: over ? 'var(--destructive)' : 'var(--muted-foreground)', fontVariantNumeric: 'tabular-nums' }"
          >{{ remaining }}</span>
          <Button type="submit" :disabled="!text.trim() || over">Post</Button>
        </div>
      </div>
    </form>
  </main>
</template>
