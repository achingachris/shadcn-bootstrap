<script setup lang="ts">
import { computed, ref } from "vue";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Col, Row } from "@/components/ui/grid";
import { Skeleton } from "@/components/ui/skeleton";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const loading = ref(true);

const mentions = computed<Array<number | string>>(() =>
  loading.value ? [1, 2, 3] : ["Amina closed Acme", "Samir flagged timezone bug", "Leila shipped onboarding"],
);

const rows = computed(() =>
  loading.value
    ? [
        ["s1", "s2", "s3"],
        ["s4", "s5", "s6"],
        ["s7", "s8", "s9"],
      ]
    : [
        ["Harbor", "Team", "$420"],
        ["Berg Studio", "Starter", "$49"],
        ["Northwind", "Team", "$420"],
      ],
);
</script>

<template>
  <main class="min-vh-100 px-7 py-9">
    <div class="mx-auto" style="max-width: 56rem">
      <div class="d-flex flex-wrap align-items-end justify-content-between gap-3 mb-6">
        <div>
          <p class="fg-3 small mb-2">Reports · Loading</p>
          <h1 class="h3 mb-0" style="letter-spacing: -0.03em">Weekly snapshot</h1>
        </div>
        <Button variant="outline" @click="loading = !loading">
          {{ loading ? "Show content" : "Show skeletons" }}
        </Button>
      </div>

      <Row :gutter="4" class="mb-5">
        <Col :span="12" :md="4">
          <Card>
            <CardHeader>
              <Skeleton v-if="loading" class="rounded-2" style="height: 1.25rem; width: 60%" />
              <CardTitle v-else>Revenue</CardTitle>
            </CardHeader>
            <CardContent>
              <div v-if="loading" class="d-flex flex-column gap-3">
                <Skeleton class="rounded-2" style="height: 2rem; width: 40%" />
                <Skeleton class="rounded-2" style="height: 0.75rem; width: 80%" />
              </div>
              <template v-else>
                <p class="h3 mb-1" style="letter-spacing: -0.03em">$48.2k</p>
                <p class="fg-3 small mb-0">+12% vs last week</p>
              </template>
            </CardContent>
          </Card>
        </Col>
        <Col :span="12" :md="8">
          <div class="border rounded-3 p-4 h-100">
            <p class="small fw-medium mb-3">Mentions</p>
            <ul class="list-unstyled mb-0 d-flex flex-column gap-3">
              <li v-for="item in mentions" :key="String(item)" class="d-flex align-items-center gap-3">
                <template v-if="loading">
                  <Skeleton class="rounded-circle flex-shrink-0" style="width: 2rem; height: 2rem" />
                  <Skeleton class="rounded-2 flex-grow-1" style="height: 0.85rem" />
                </template>
                <p v-else class="mb-0 small">{{ item }}</p>
              </li>
            </ul>
          </div>
        </Col>
      </Row>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Customer</TableHead>
            <TableHead>Plan</TableHead>
            <TableHead class="text-end">MRR</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow v-for="(row, index) in rows" :key="index">
            <TableCell v-for="(cell, cellIndex) in row" :key="cellIndex" :class="cellIndex === 2 ? 'text-end' : undefined">
              <Skeleton v-if="loading" class="rounded-2 d-inline-block" style="height: 0.85rem; width: 70%" />
              <template v-else>{{ cell }}</template>
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  </main>
</template>
