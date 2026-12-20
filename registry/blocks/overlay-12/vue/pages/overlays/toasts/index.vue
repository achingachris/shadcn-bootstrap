<script setup lang="ts">
import { ref, useId } from "vue";
import { CheckCircle2, LoaderCircle, TriangleAlert, Undo2 } from "@lucide/vue";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Col, Row } from "@/components/ui/grid";
import { Toast, ToastAction, ToastClose, ToastDescription, ToastTitle, Toaster } from "@/components/ui/toast";

type ToastKind = "success" | "error" | "undo" | "pending";

type ToastItem = {
  id: string;
  kind: ToastKind;
};

const prefix = useId();
const toasts = ref<ToastItem[]>([]);

function push(kind: ToastKind) {
  const id = `${prefix}-${kind}-${Date.now()}`;
  toasts.value = [...toasts.value, { id, kind }];
}

function dismiss(id: string) {
  toasts.value = toasts.value.filter((toast) => toast.id !== id);
}
</script>

<template>
  <main class="min-vh-100 px-7 py-9">
    <div class="mx-auto" style="max-width: 44rem">
      <p class="fg-3 small mb-2">Settings · Notifications</p>
      <h1 class="h3 mb-2" style="letter-spacing: -0.03em">Toast playground</h1>
      <p class="fg-3 mb-6">Trigger each kind against a normal settings card backdrop.</p>

      <Card>
        <CardHeader>
          <CardTitle>Account email</CardTitle>
          <CardDescription>amina@northwind.co · verified</CardDescription>
        </CardHeader>
        <CardContent>
          <Row :gutter="3">
            <Col :span="6" :md="3">
              <Button class="w-100" variant="outline" @click="push('success')">Success</Button>
            </Col>
            <Col :span="6" :md="3">
              <Button class="w-100" variant="outline" @click="push('error')">Error</Button>
            </Col>
            <Col :span="6" :md="3">
              <Button class="w-100" variant="outline" @click="push('undo')">Undo</Button>
            </Col>
            <Col :span="6" :md="3">
              <Button class="w-100" variant="outline" @click="push('pending')">Pending</Button>
            </Col>
          </Row>
        </CardContent>
      </Card>
    </div>

    <Toaster position="bottom-right">
      <template v-for="toast in toasts" :key="toast.id">
        <Toast v-if="toast.kind === 'success'" variant="success">
          <CheckCircle2 aria-hidden="true" />
          <ToastTitle>Preferences saved</ToastTitle>
          <ToastDescription>Email digests update on the next send.</ToastDescription>
          <ToastClose @click="dismiss(toast.id)" />
        </Toast>
        <Toast v-else-if="toast.kind === 'error'" variant="error">
          <TriangleAlert aria-hidden="true" />
          <ToastTitle>Could not save</ToastTitle>
          <ToastDescription>Check your connection and try again.</ToastDescription>
          <ToastClose @click="dismiss(toast.id)" />
        </Toast>
        <Toast v-else-if="toast.kind === 'undo'">
          <Undo2 aria-hidden="true" />
          <ToastTitle>Filter archived</ToastTitle>
          <ToastDescription>Removed from the default inbox view.</ToastDescription>
          <ToastAction @click="dismiss(toast.id)">Undo</ToastAction>
        </Toast>
        <Toast v-else variant="info">
          <LoaderCircle class="spinner-rotate" aria-hidden="true" />
          <ToastTitle>Publishing changes…</ToastTitle>
          <ToastDescription>This usually finishes in a few seconds.</ToastDescription>
          <ToastClose @click="dismiss(toast.id)" />
        </Toast>
      </template>
    </Toaster>
  </main>
</template>
