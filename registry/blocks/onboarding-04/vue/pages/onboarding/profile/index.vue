<script setup lang="ts">
import { ref } from "vue";
import { ArrowLeft, ArrowRight, Check } from "@lucide/vue";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Col, Row } from "@/components/ui/grid";
import { Input } from "@/components/ui/input";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { Stepper, StepperDescription, StepperIndicator, StepperItem, StepperTitle } from "@/components/ui/stepper";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";

const steps = [
  { step: 1, title: "Identity", description: "How teammates recognize you" },
  { step: 2, title: "Role & team", description: "Default views and mentions" },
  { step: 3, title: "Working hours", description: "Quiet hours and digest timing" },
];

function initialsOf(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "AO";
  return parts
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

// Links are plain <a> so the block runs anywhere Vue does; with vue-router, swap them for RouterLink (NuxtLink in Nuxt).
const step = ref(1);
const done = ref(false);
const fullName = ref("Amina Okonkwo");
const handle = ref("amina");
const role = ref("Product");
const bio = ref("Leads product briefs and weekly release reviews.");
const timezone = ref("Africa/Nairobi");
const fridayDigest = ref(true);

function next() {
  if (step.value < steps.length) step.value += 1;
  else done.value = true;
}

function editAnswers() {
  done.value = false;
  step.value = 1;
}
</script>

<template>
  <main class="min-vh-100 d-flex align-items-center justify-content-center p-7 md:p-11">
    <div class="w-100" style="max-width: 58rem">
      <header class="d-flex flex-wrap align-items-center justify-content-between gap-2 border-bottom pb-3 mb-5">
        <span class="fw-semibold">Acme</span>
        <span class="fg-3 small" style="font-variant-numeric: tabular-nums">
          {{ done ? "Profile complete" : `Step ${step} of ${steps.length}` }}
        </span>
      </header>

      <Row :gutter="6" class="align-items-start">
        <Col :span="12" :lg="4">
          <div class="d-flex flex-column gap-4">
            <div class="d-flex align-items-center gap-3">
              <Avatar size="lg">
                <AvatarFallback>{{ initialsOf(fullName) }}</AvatarFallback>
              </Avatar>
              <div class="min-w-0">
                <p class="mb-0 fw-medium text-truncate">{{ fullName || "Your name" }}</p>
                <p class="fg-3 small mb-0 text-truncate">@{{ handle || "handle" }} · {{ role }}</p>
              </div>
            </div>

            <Stepper :value="done ? steps.length + 1 : step" orientation="vertical">
              <StepperItem v-for="item in steps" :key="item.step" :step="item.step">
                <StepperIndicator />
                <div>
                  <StepperTitle>{{ item.title }}</StepperTitle>
                  <StepperDescription>{{ item.description }}</StepperDescription>
                </div>
              </StepperItem>
            </Stepper>
          </div>
        </Col>

        <Col :span="12" :lg="8">
          <section v-if="done" role="status" class="border-top pt-4 d-flex flex-column gap-4">
            <Check :size="24" aria-hidden="true" />
            <div>
              <h1 class="h2 mb-2" style="letter-spacing: -0.04em">Profile saved</h1>
              <p class="fg-3 mb-0">{{ fullName }} (@{{ handle }}) · {{ role }} · {{ timezone }}</p>
            </div>
            <div class="d-flex flex-wrap gap-2">
              <Button as="a" href="#">Continue to workspace</Button>
              <Button type="button" variant="outline" @click="editAnswers">Edit answers</Button>
            </div>
          </section>
          <form v-else class="border-top pt-4 d-flex flex-column gap-4" @submit.prevent="next">
            <div>
              <p class="fg-3 small mb-1">{{ steps[step - 1].title }}</p>
              <h1 class="h2 mb-0" style="letter-spacing: -0.04em">
                {{
                  step === 1
                    ? "How should teammates see you?"
                    : step === 2
                      ? "What do you work on?"
                      : "Set your working rhythm"
                }}
              </h1>
            </div>

            <FieldGroup v-if="step === 1">
              <Field>
                <FieldLabel for="wizard-name">Full name</FieldLabel>
                <Input id="wizard-name" v-model="fullName" autocomplete="name" required />
              </Field>
              <Field>
                <FieldLabel for="wizard-handle">Handle</FieldLabel>
                <Input id="wizard-handle" v-model="handle" autocomplete="username" required />
                <FieldDescription>Used when someone mentions you on a review line.</FieldDescription>
              </Field>
            </FieldGroup>
            <FieldGroup v-else-if="step === 2">
              <Field>
                <FieldLabel for="wizard-role">Primary discipline</FieldLabel>
                <NativeSelect id="wizard-role" v-model="role">
                  <NativeSelectOption value="Product">Product</NativeSelectOption>
                  <NativeSelectOption value="Engineering">Engineering</NativeSelectOption>
                  <NativeSelectOption value="Design">Design</NativeSelectOption>
                  <NativeSelectOption value="Operations">Operations</NativeSelectOption>
                </NativeSelect>
              </Field>
              <Field>
                <FieldLabel for="wizard-bio">Short bio</FieldLabel>
                <Textarea id="wizard-bio" v-model="bio" :rows="3" />
                <FieldDescription>Shown on your author card and member directory.</FieldDescription>
              </Field>
            </FieldGroup>
            <FieldGroup v-else>
              <Field>
                <FieldLabel for="wizard-tz">Timezone</FieldLabel>
                <NativeSelect id="wizard-tz" v-model="timezone">
                  <NativeSelectOption value="Africa/Nairobi">Africa/Nairobi (EAT)</NativeSelectOption>
                  <NativeSelectOption value="Europe/London">Europe/London (GMT)</NativeSelectOption>
                  <NativeSelectOption value="America/New_York">America/New_York (EST)</NativeSelectOption>
                  <NativeSelectOption value="Asia/Tokyo">Asia/Tokyo (JST)</NativeSelectOption>
                </NativeSelect>
              </Field>
              <div class="d-flex align-items-center justify-content-between gap-3 border-top pt-3">
                <div>
                  <p id="wizard-digest-label" class="mb-0 fw-medium">Send me the Friday summary</p>
                  <p class="fg-3 small mb-0">One email at the end of your week with everything that closed.</p>
                </div>
                <Switch v-model="fridayDigest" aria-labelledby="wizard-digest-label" />
              </div>
            </FieldGroup>

            <div class="border-top pt-4 d-flex flex-wrap align-items-center justify-content-between gap-3">
              <Button type="button" variant="outline" :disabled="step === 1" @click="step = Math.max(1, step - 1)">
                <ArrowLeft :size="15" aria-hidden="true" />
                Back
              </Button>
              <div class="d-flex align-items-center gap-2">
                <Button type="button" variant="ghost" @click="next">Skip</Button>
                <Button type="submit">
                  {{ step === steps.length ? "Finish setup" : "Continue" }}
                  <ArrowRight :size="15" aria-hidden="true" />
                </Button>
              </div>
            </div>
          </form>
        </Col>
      </Row>
    </div>
  </main>
</template>
