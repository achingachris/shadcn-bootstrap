<script setup lang="ts">
import { ref } from "vue";
import { Check, Clock } from "@lucide/vue";

import { Button } from "@/components/ui/button";
import { Col, Row } from "@/components/ui/grid";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";

const dates = ["Tue, May 5", "Wed, May 6", "Thu, May 7", "Fri, May 8"];
const slots = ["09:00", "09:30", "10:30", "11:00", "13:30", "14:00", "15:30", "16:00"];

const date = ref(dates[1]);
const slot = ref("10:30");
const tz = ref("UTC+00:00 (London)");
const confirmed = ref(false);

function pickDate(d: string) {
  date.value = d;
  confirmed.value = false;
}

function pickSlot(s: string) {
  slot.value = s;
  confirmed.value = false;
}
</script>

<template>
  <main class="p-4 md:p-7 mx-auto" style="max-width: 58rem">
    <section class="border p-4 md:p-6" style="border-radius: var(--radius)">
      <Row class="g-5">
        <Col :md="5" class="d-flex flex-column justify-content-between gap-4">
          <div>
            <p class="fg-3 small mb-1">30-minute walkthrough</p>
            <h1 class="h3 mb-2" style="letter-spacing: -0.03em">Architecture review</h1>
            <p class="fg-3 small mb-0">
              Meet with a solutions engineer to review tokens, registry setup, and SSO requirements.
            </p>
          </div>
          <div class="d-flex flex-column gap-2">
            <label for="tz-select" class="fg-3 small d-inline-flex align-items-center gap-1">
              <Clock :size="13" aria-hidden="true" />
              Timezone
            </label>
            <NativeSelect id="tz-select" v-model="tz">
              <NativeSelectOption value="UTC+00:00 (London)">UTC+00:00 (London)</NativeSelectOption>
              <NativeSelectOption value="UTC-05:00 (New York)">UTC-05:00 (New York)</NativeSelectOption>
              <NativeSelectOption value="UTC+03:00 (Nairobi)">UTC+03:00 (Nairobi)</NativeSelectOption>
            </NativeSelect>
          </div>
        </Col>

        <Col :md="7" class="d-flex flex-column gap-4">
          <div>
            <p class="small fw-medium mb-2">1. Pick a day</p>
            <div class="d-flex flex-wrap gap-2">
              <Button
                v-for="d in dates"
                :key="d"
                type="button"
                size="sm"
                :variant="date === d ? 'default' : 'outline'"
                @click="pickDate(d)"
              >
                {{ d }}
              </Button>
            </div>
          </div>

          <div>
            <p class="small fw-medium mb-2">2. Pick a slot</p>
            <div class="d-grid gap-2" style="grid-template-columns: repeat(auto-fill, minmax(5.5rem, 1fr))">
              <Button
                v-for="s in slots"
                :key="s"
                type="button"
                size="sm"
                :variant="slot === s ? 'default' : 'outline'"
                class="font-monospace"
                @click="pickSlot(s)"
              >
                {{ s }}
              </Button>
            </div>
          </div>

          <div class="border-top pt-3 d-flex flex-wrap align-items-center justify-content-between gap-2">
            <span class="small fg-3">{{ date }} at <strong class="fg-body font-monospace">{{ slot }}</strong> · {{ tz }}</span>
            <Button type="button" @click="confirmed = true">
              <Check v-if="confirmed" :size="14" aria-hidden="true" />
              {{ confirmed ? "Booking confirmed" : "Confirm slot" }}
            </Button>
          </div>
        </Col>
      </Row>
    </section>
  </main>
</template>
