<script setup lang="ts">
import { ref } from "vue";
import { Send } from "@lucide/vue";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Col, Row } from "@/components/ui/grid";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";

const sampleResponse = `{
  "ok": true,
  "data": {
    "id": "dep_1842",
    "status": "ready",
    "durationMs": 41200
  }
}`;

const methods = ["GET", "POST", "PUT", "PATCH", "DELETE"];

const method = ref("GET");
const url = ref("https://api.example.com/v1/deployments/dep_1842");
const headers = ref('{\n  "Authorization": "Bearer ••••••••"\n}');
const body = ref('{\n  "force": false\n}');
const response = ref("");
const status = ref<string | null>(null);
const loading = ref(false);

function send() {
  loading.value = true;
  window.setTimeout(() => {
    status.value = "200 OK";
    response.value = sampleResponse;
    loading.value = false;
  }, 400);
}
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 74rem">
    <header>
      <p class="fg-3 small mb-1">Developer tools</p>
      <h1 class="h2 mb-0" style="letter-spacing: -0.04em">API playground</h1>
    </header>

    <div class="d-flex flex-wrap gap-2">
      <select v-model="method" class="form-control" aria-label="HTTP method" style="width: 7rem">
        <option v-for="item in methods" :key="item" :value="item">{{ item }}</option>
      </select>
      <Input v-model="url" aria-label="Request URL" class="flex-grow-1" style="min-width: 16rem" />
      <Button type="button" size="sm" :disabled="loading || !url.trim()" @click="send">
        <Send :size="14" aria-hidden="true" />
        {{ loading ? "Sending..." : "Send" }}
      </Button>
    </div>

    <Row class="g-4">
      <Col :lg="6">
        <Tabs default-value="headers">
          <TabsList>
            <TabsTrigger value="headers">Headers</TabsTrigger>
            <TabsTrigger value="body">Body</TabsTrigger>
          </TabsList>
          <TabsContent value="headers" class="pt-3">
            <Field>
              <FieldLabel for="api-headers">Request headers</FieldLabel>
              <Textarea
                id="api-headers"
                v-model="headers"
                :rows="12"
                class="font-monospace"
                style="font-size: 0.8125rem"
              />
            </Field>
          </TabsContent>
          <TabsContent value="body" class="pt-3">
            <Field>
              <FieldLabel for="api-body">Request body</FieldLabel>
              <Textarea
                id="api-body"
                v-model="body"
                :rows="12"
                class="font-monospace"
                :disabled="method === 'GET'"
                style="font-size: 0.8125rem"
              />
            </Field>
          </TabsContent>
        </Tabs>
      </Col>

      <Col :lg="6">
        <section class="border h-100 d-flex flex-column" style="border-radius: var(--radius)">
          <div class="px-4 py-3 border-bottom d-flex align-items-center justify-content-between">
            <h2 class="h6 mb-0">Response</h2>
            <Badge v-if="status" variant="outline">{{ status }}</Badge>
            <span v-else class="fg-3 small">Waiting</span>
          </div>
          <pre
            class="flex-grow-1 mb-0 p-4 font-monospace small overflow-auto"
            style="white-space: pre-wrap; min-height: 16rem"
          >{{ response || "Send a request to inspect the response body." }}</pre>
        </section>
      </Col>
    </Row>
  </main>
</template>
