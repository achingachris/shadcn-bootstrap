<script setup lang="ts">
import { FileText, Plus, Upload } from "@lucide/vue";

import { Button } from "@/components/ui/button";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";
</script>

<template>
  <main class="min-vh-100 d-flex align-items-center justify-content-center p-7">
    <Empty class="border" style="max-width: 34rem">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <FileText :size="20" aria-hidden="true" />
        </EmptyMedia>
        <EmptyTitle>No project briefs yet</EmptyTitle>
        <EmptyDescription>
          Start with one plain brief or import Markdown notes from your team. You can invite reviewers once the first
          draft is ready.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <div class="d-flex flex-wrap justify-content-center gap-2">
          <Button type="button">
            <Plus :size="15" aria-hidden="true" />
            Create first brief
          </Button>
          <Button type="button" variant="outline">
            <Upload :size="15" aria-hidden="true" />
            Import Markdown
          </Button>
        </div>
      </EmptyContent>
    </Empty>
  </main>
</template>
