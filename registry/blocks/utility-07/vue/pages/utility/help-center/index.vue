<script setup lang="ts">
import { computed, ref } from "vue";
import { ArrowRight, Search } from "@lucide/vue";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Col, Row } from "@/components/ui/grid";
import { Input } from "@/components/ui/input";

const topics = [
  { id: "t1", title: "Invite teammates", blurb: "Roles, seats, and domain joins.", tag: "Account" },
  { id: "t2", title: "Billing and invoices", blurb: "Plans, receipts, and tax IDs.", tag: "Billing" },
  { id: "t3", title: "SSO and security", blurb: "SAML, SCIM, and session policies.", tag: "Security" },
  { id: "t4", title: "Export workspace data", blurb: "CSV, PDF, and audit logs.", tag: "Data" },
  { id: "t5", title: "Keyboard shortcuts", blurb: "Navigation and editing keys.", tag: "Product" },
  { id: "t6", title: "Dark mode and themes", blurb: "Color schemes and brand tokens.", tag: "Product" },
];

const query = ref("");

const results = computed(() => {
  const q = query.value.trim().toLowerCase();
  if (!q) return topics;
  return topics.filter(
    (topic) =>
      topic.title.toLowerCase().includes(q) ||
      topic.blurb.toLowerCase().includes(q) ||
      topic.tag.toLowerCase().includes(q),
  );
});
</script>

<template>
  <main class="min-vh-100 px-4 md:px-7 py-7 mx-auto" style="max-width: 56rem">
    <header class="mb-5 text-center mx-auto" style="max-width: 36rem">
      <p class="fg-3 small mb-1">Help center</p>
      <h1 class="h2 mb-3" style="letter-spacing: -0.04em">How can we help?</h1>
      <label class="visually-hidden" for="help-search">Search help articles</label>
      <div class="position-relative">
        <Search
          :size="16"
          aria-hidden="true"
          class="position-absolute top-50 translate-middle-y ms-3 fg-3"
        />
        <Input
          id="help-search"
          v-model="query"
          placeholder="Search articles"
          style="padding-inline-start: 2.25rem"
        />
      </div>
    </header>

    <div class="d-flex align-items-center justify-content-between gap-2 mb-3">
      <h2 class="h5 mb-0">{{ query.trim() ? "Results" : "Popular topics" }}</h2>
      <Badge variant="secondary">{{ results.length }}</Badge>
    </div>

    <p v-if="results.length === 0" class="fg-3">No articles match "{{ query }}".</p>
    <Row v-else :gutter="4">
      <Col v-for="topic in results" :key="topic.id" :span="12" :md="6">
        <Card class="h-100">
          <CardHeader>
            <Badge variant="outline" class="align-self-start mb-2">{{ topic.tag }}</Badge>
            <CardTitle>{{ topic.title }}</CardTitle>
            <CardDescription>{{ topic.blurb }}</CardDescription>
            <Button type="button" variant="link" class="align-self-start px-0 mt-2">
              Read article
              <ArrowRight :size="14" aria-hidden="true" />
            </Button>
          </CardHeader>
        </Card>
      </Col>
    </Row>
  </main>
</template>
