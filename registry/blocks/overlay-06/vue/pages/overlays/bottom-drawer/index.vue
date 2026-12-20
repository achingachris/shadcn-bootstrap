<script setup lang="ts">
import { ref } from "vue";
import { UserPlus } from "@lucide/vue";
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Stepper, StepperDescription, StepperIndicator, StepperItem, StepperTitle } from "@/components/ui/stepper";

const step = ref(1);
</script>

<template>
  <main class="min-vh-100 px-7 py-9">
    <div class="mx-auto" style="max-width: 40rem">
      <p class="fg-3 small mb-2">Team · Members</p>
      <h1 class="h3 mb-2" style="letter-spacing: -0.03em">People in Northwind</h1>
      <p class="fg-3 mb-5">Invite someone with a short drawer flow: details, role, then review.</p>

      <ul class="list-unstyled border-top mb-6">
        <li
          v-for="row in ['Amina Otieno · Admin', 'Samir Rahman · Editor', 'Leila Kamau · Viewer']"
          :key="row"
          class="border-bottom py-3"
        >
          {{ row }}
        </li>
      </ul>

      <Drawer id="overlay-06-invite" direction="bottom">
        <DrawerTrigger :as="Button" @click="step = 1">
          <UserPlus :size="15" aria-hidden="true" />
          Invite member
        </DrawerTrigger>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>Invite a member</DrawerTitle>
            <DrawerDescription>Drag the handle or use Cancel to dismiss.</DrawerDescription>
          </DrawerHeader>

          <div class="px-4 pb-2">
            <Stepper :value="step" orientation="horizontal" class="mb-5">
              <StepperItem :step="1">
                <StepperIndicator />
                <div>
                  <StepperTitle>Details</StepperTitle>
                  <StepperDescription>Name and email</StepperDescription>
                </div>
              </StepperItem>
              <StepperItem :step="2">
                <StepperIndicator />
                <div>
                  <StepperTitle>Role</StepperTitle>
                  <StepperDescription>Access level</StepperDescription>
                </div>
              </StepperItem>
              <StepperItem :step="3">
                <StepperIndicator />
                <div>
                  <StepperTitle>Review</StepperTitle>
                  <StepperDescription>Send invite</StepperDescription>
                </div>
              </StepperItem>
            </Stepper>

            <div v-if="step === 1" class="d-flex flex-column gap-4">
              <Field>
                <FieldLabel for="invite-name">Full name</FieldLabel>
                <Input id="invite-name" placeholder="Jordan Lee" />
              </Field>
              <Field>
                <FieldLabel for="invite-email">Work email</FieldLabel>
                <Input id="invite-email" type="email" placeholder="jordan@company.com" />
              </Field>
            </div>

            <fieldset v-if="step === 2" class="d-flex flex-column gap-3 border-0 p-0 m-0">
              <legend class="form-label mb-0">Role</legend>
              <label
                v-for="role in ['Admin', 'Editor', 'Viewer']"
                :key="role"
                class="d-flex align-items-center gap-3 border rounded-3 px-4 py-3"
              >
                <input type="radio" name="invite-role" class="radio" :checked="role === 'Editor'" />
                <span>{{ role }}</span>
              </label>
            </fieldset>

            <div v-if="step === 3" class="border rounded-3 p-4">
              <p class="mb-1 fw-medium">Ready to send</p>
              <p class="fg-3 small mb-0">
                An email invite expires in 7 days. The member joins with the role you selected.
              </p>
            </div>
          </div>

          <DrawerFooter>
            <DrawerClose :as="Button" type="button" variant="outline" @click="step = 1">Cancel</DrawerClose>
            <Button v-if="step > 1" type="button" variant="ghost" @click="step -= 1">Back</Button>
            <Button v-if="step < 3" type="button" @click="step += 1">Continue</Button>
            <DrawerClose v-else :as="Button" type="button" @click="step = 1">Send invite</DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    </div>
  </main>
</template>
