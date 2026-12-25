<script setup lang="ts">
import { ref } from "vue";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Col, Row } from "@/components/ui/grid";

const plans = [
  {
    id: "starter",
    name: "Starter",
    price: "$29",
    blurb: "For small teams getting started.",
    features: ["5 seats", "10 GB storage", "Email support"],
  },
  {
    id: "team",
    name: "Team",
    price: "$79",
    blurb: "Collaboration tools for growing orgs.",
    features: ["25 seats", "100 GB storage", "Priority support", "SSO"],
  },
  {
    id: "business",
    name: "Business",
    price: "$199",
    blurb: "Controls and limits for larger workspaces.",
    features: ["Unlimited seats", "1 TB storage", "Dedicated CSM", "Audit log"],
  },
] as const;

const plan = ref<string>("team");
const canceled = ref(false);
</script>

<template>
  <main class="min-vh-100 px-4 md:px-7 py-7 mx-auto d-flex flex-column gap-5" style="max-width: 58rem">
    <header class="border-bottom pb-4">
      <p class="fg-3 small mb-1">Settings</p>
      <h1 class="h2 mb-1" style="letter-spacing: -0.04em">Subscription</h1>
      <p class="fg-3 mb-0">Change your plan or cancel at the end of the billing period.</p>
    </header>

    <Alert v-if="canceled" variant="destructive">
      <AlertTitle>Cancellation scheduled</AlertTitle>
      <AlertDescription>
        Team plan stays active until Apr 1, 2026. You can resume anytime before then.
      </AlertDescription>
    </Alert>
    <Alert v-else>
      <AlertTitle>Current plan: Team</AlertTitle>
      <AlertDescription>Renews Apr 1, 2026 · $79 / month · 14 of 25 seats used.</AlertDescription>
    </Alert>

    <Row class="g-3">
      <Col v-for="item in plans" :key="item.id" :span="12" :md="4">
        <article
          :class="['border h-100 p-4 d-flex flex-column gap-3', { 'border-2': plan === item.id }]"
          style="border-radius: var(--radius)"
        >
          <div class="d-flex align-items-start justify-content-between gap-2">
            <div>
              <h2 class="h5 mb-1">{{ item.name }}</h2>
              <p class="fg-3 small mb-0">{{ item.blurb }}</p>
            </div>
            <Badge v-if="plan === item.id">Current</Badge>
          </div>
          <p class="mb-0">
            <span class="h3" style="letter-spacing: -0.03em">{{ item.price }}</span>
            <span class="fg-3 small"> / month</span>
          </p>
          <ul class="list-unstyled small mb-0 d-flex flex-column gap-1 flex-grow-1">
            <li v-for="feature in item.features" :key="feature">{{ feature }}</li>
          </ul>
          <Button
            type="button"
            :variant="plan === item.id ? 'outline' : 'default'"
            :disabled="plan === item.id || canceled"
            @click="plan = item.id"
          >
            {{ plan === item.id ? "Selected" : `Switch to ${item.name}` }}
          </Button>
        </article>
      </Col>
    </Row>

    <div class="border-top pt-4 d-flex flex-wrap align-items-center justify-content-between gap-3">
      <div>
        <p class="fw-medium mb-1">Cancel subscription</p>
        <p class="fg-3 small mb-0">Access continues until the period ends. Exports stay available for 30 days.</p>
      </div>
      <Dialog>
        <DialogTrigger :as="Button" type="button" variant="destructive" :disabled="canceled">Cancel plan</DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Cancel Team plan?</DialogTitle>
            <DialogDescription>
              Your workspace keeps Team features through Apr 1, 2026. After that it moves to a read-only Starter
              view.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose :as="Button" type="button" variant="outline">Keep plan</DialogClose>
            <DialogClose :as="Button" type="button" variant="destructive" @click="canceled = true">
              Confirm cancellation
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  </main>
</template>
