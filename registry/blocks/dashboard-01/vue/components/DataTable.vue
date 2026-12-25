<script lang="ts">
// React validates this shape with a zod schema; here it is a plain type.
export type Item = {
  id: number;
  header: string;
  type: string;
  status: string;
  target: string;
  limit: string;
  reviewer: string;
};
</script>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from "vue";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  CircleCheck,
  Columns2,
  EllipsisVertical,
  GripVertical,
  Loader,
  Plus,
  TrendingUp,
} from "@lucide/vue";

import AreaChart, { type AreaChartSeries } from "@/components/AreaChart.vue";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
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
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Col, Row } from "@/components/ui/grid";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Spinner } from "@/components/ui/spinner";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Toast, Toaster, ToastTitle } from "@/components/ui/toast";

// React builds this table with TanStack Table and sorts its rows with dnd-kit. Here plain
// reactive state does the same: row selection, column visibility, pagination, and reordering by
// dragging a row's handle (native drag events) or with the arrow keys on the focused handle.

const props = defineProps<{ data: Item[] }>();

// The columns a user can hide, in order (TanStack's accessor columns that allow hiding).
const hideable = ["type", "status", "target", "limit", "reviewer"] as const;
type Hideable = (typeof hideable)[number];
// Drag, select, header, the five above and actions.
const columnCount = 9;

const rows = ref<Item[]>([...props.data]);
const rowSelection = ref<Record<number, boolean>>({});
const columnVisibility = ref<Partial<Record<Hideable, boolean>>>({});
const pagination = ref({ pageIndex: 0, pageSize: 10 });

const isVisible = (column: Hideable) => columnVisibility.value[column] !== false;
const setVisible = (column: Hideable, value: unknown) => {
  columnVisibility.value = { ...columnVisibility.value, [column]: !!value };
};

const pageCount = computed(() => Math.ceil(rows.value.length / pagination.value.pageSize));
const pageRows = computed(() => {
  const { pageIndex, pageSize } = pagination.value;
  return rows.value.slice(pageIndex * pageSize, (pageIndex + 1) * pageSize);
});
const canPreviousPage = computed(() => pagination.value.pageIndex > 0);
const canNextPage = computed(() => pagination.value.pageIndex + 1 < pageCount.value);
const setPageIndex = (pageIndex: number) => {
  pagination.value = { ...pagination.value, pageIndex: Math.max(0, Math.min(pageIndex, pageCount.value - 1)) };
};
// As TanStack does: keep the first row of the current page in view.
const setPageSize = (value: unknown) => {
  const pageSize = Math.max(1, Number(value) || 10);
  const { pageIndex, pageSize: old } = pagination.value;
  pagination.value = { pageIndex: Math.floor((old * pageIndex) / pageSize), pageSize };
};

const isSelected = (id: number) => !!rowSelection.value[id];
const toggleSelected = (id: number, value: unknown) => {
  rowSelection.value = { ...rowSelection.value, [id]: !!value };
};
const allPageRowsSelected = computed(() => pageRows.value.length > 0 && pageRows.value.every((row) => isSelected(row.id)));
const somePageRowsSelected = computed(() => pageRows.value.some((row) => isSelected(row.id)));
const toggleAllPageRowsSelected = (value: unknown) => {
  const next = { ...rowSelection.value };
  for (const row of pageRows.value) next[row.id] = !!value;
  rowSelection.value = next;
};
const selectedCount = computed(() => rows.value.filter((row) => isSelected(row.id)).length);

/** Moves a row to where another one is, like dnd-kit's arrayMove(). */
function moveRow(id: number, overId: number) {
  const from = rows.value.findIndex((row) => row.id === id);
  const to = rows.value.findIndex((row) => row.id === overId);
  if (from < 0 || to < 0 || from === to) return;
  const next = [...rows.value];
  next.splice(to, 0, ...next.splice(from, 1));
  rows.value = next;
}

// A row becomes draggable while its handle is pressed, so text in its inputs stays selectable.
const armed = ref<number>();
const dragging = ref<number>();

function onDragStart(event: DragEvent, id: number) {
  if (armed.value !== id) return;
  dragging.value = id;
  if (event.dataTransfer) {
    event.dataTransfer.effectAllowed = "move";
    event.dataTransfer.setData("text/plain", String(id));
  }
}

// Rows move as the dragged one passes over them, as dnd-kit's sortable list does.
function onDragOver(event: DragEvent, id: number) {
  if (dragging.value === undefined) return;
  event.preventDefault();
  if (event.dataTransfer) event.dataTransfer.dropEffect = "move";
  moveRow(dragging.value, id);
}

function onDrop(event: DragEvent) {
  if (dragging.value !== undefined) event.preventDefault();
}

function onDragEnd() {
  dragging.value = undefined;
  armed.value = undefined;
}

// dnd-kit's keyboard sensor: the arrow keys move the row within the page, and focus stays on its handle.
async function onHandleKeydown(event: KeyboardEvent, id: number) {
  const step = event.key === "ArrowUp" ? -1 : event.key === "ArrowDown" ? 1 : 0;
  if (!step) return;
  event.preventDefault();
  const index = pageRows.value.findIndex((row) => row.id === id);
  const over = pageRows.value[index + step];
  if (!over) return;
  const handle = event.currentTarget as HTMLElement;
  moveRow(id, over.id);
  await nextTick();
  handle.focus();
}

// sonner's toast.promise(): "Saving …" with a spinner, "Done" a second later, then gone.
type Notice = { id: number; header: string; done: boolean };
const notices = ref<Notice[]>([]);
let lastNotice = 0;
function save(header: string) {
  const id = ++lastNotice;
  notices.value = [...notices.value, { id, header, done: false }];
  window.setTimeout(() => (notices.value = notices.value.map((n) => (n.id === id ? { ...n, done: true } : n))), 1000);
  window.setTimeout(() => (notices.value = notices.value.filter((n) => n.id !== id)), 5000);
}

// True below 768px, like shadcn's useIsMobile(). False until mounted.
const isMobile = ref(false);
let query: MediaQueryList | undefined;
const update = () => (isMobile.value = query?.matches ?? false);
onMounted(() => {
  query = window.matchMedia("(width < 768px)");
  update();
  query.addEventListener("change", update);
});
onBeforeUnmount(() => query?.removeEventListener("change", update));

const chartData = [
  { month: "January", desktop: 186, mobile: 80 },
  { month: "February", desktop: 305, mobile: 200 },
  { month: "March", desktop: 237, mobile: 120 },
  { month: "April", desktop: 73, mobile: 190 },
  { month: "May", desktop: 209, mobile: 130 },
  { month: "June", desktop: 214, mobile: 140 },
];
const chartPoints = chartData.map((d) => ({ label: d.month, values: { desktop: d.desktop, mobile: d.mobile } }));

// Bottom of the stack first, as Recharts stacks the <Area>s.
const chartSeries: AreaChartSeries[] = [
  { key: "mobile", label: "Mobile", color: "var(--primary)", fillOpacity: 0.6 },
  { key: "desktop", label: "Desktop", color: "var(--primary)", fillOpacity: 0.4 },
];

// Every row's drawer is in the page at once (Bootstrap opens a <dialog> that is already
// there), so the form's ids carry the row's id.
const drawerId = (item: Item, field: string) => `${item.id}-drawer-${field}`;
</script>

<template>
  <Tabs default-value="outline" class="w-100 justify-content-start gap-7">
    <div class="d-flex align-items-center justify-content-between px-5 lg:px-7">
      <Label for="view-selector" class="visually-hidden">View</Label>
      <Select default-value="outline" :class="$style.viewSelect">
        <SelectTrigger id="view-selector" size="sm">
          <SelectValue placeholder="Select a view" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="outline">Outline</SelectItem>
          <SelectItem value="past-performance">Past Performance</SelectItem>
          <SelectItem value="key-personnel">Key Personnel</SelectItem>
          <SelectItem value="focus-documents">Focus Documents</SelectItem>
        </SelectContent>
      </Select>
      <TabsList :class="$style.tabsList">
        <TabsTrigger value="outline">Outline</TabsTrigger>
        <TabsTrigger value="past-performance">Past Performance <Badge variant="secondary">3</Badge></TabsTrigger>
        <TabsTrigger value="key-personnel">Key Personnel <Badge variant="secondary">2</Badge></TabsTrigger>
        <TabsTrigger value="focus-documents">Focus Documents</TabsTrigger>
      </TabsList>
      <div class="d-flex align-items-center gap-3">
        <DropdownMenu>
          <DropdownMenuTrigger :as="Button" variant="outline" size="sm" data-bs-placement="bottom-end">
            <Columns2 />
            <span class="d-none lg:d-inline">Customize Columns</span>
            <span class="lg:d-none">Columns</span>
            <ChevronDown />
          </DropdownMenuTrigger>
          <DropdownMenuContent style="min-width: 14rem">
            <DropdownMenuCheckboxItem
              v-for="column in hideable"
              :key="column"
              class="text-capitalize"
              :model-value="isVisible(column)"
              @update:model-value="setVisible(column, $event)"
            >
              {{ column }}
            </DropdownMenuCheckboxItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <Button variant="outline" size="sm">
          <Plus />
          <span class="d-none lg:d-inline">Add Section</span>
        </Button>
      </div>
    </div>
    <!-- A pane's own display is Bootstrap's (it hides the inactive ones), so each lays out an
         inner element instead. -->
    <TabsContent value="outline" class="position-relative overflow-auto px-5 lg:px-7">
      <div class="d-flex flex-column gap-5">
        <div class="overflow-hidden rounded-6 border">
          <Table>
            <TableHeader :class="$style.head">
              <TableRow>
                <TableHead colspan="1" />
                <TableHead colspan="1">
                  <div class="d-flex align-items-center justify-content-center">
                    <Checkbox
                      :model-value="allPageRowsSelected"
                      :indeterminate="!allPageRowsSelected && somePageRowsSelected"
                      aria-label="Select all"
                      @update:model-value="toggleAllPageRowsSelected"
                    />
                  </div>
                </TableHead>
                <TableHead colspan="1">Header</TableHead>
                <TableHead v-if="isVisible('type')" colspan="1">Section Type</TableHead>
                <TableHead v-if="isVisible('status')" colspan="1">Status</TableHead>
                <TableHead v-if="isVisible('target')" colspan="1"><div class="w-100 text-end">Target</div></TableHead>
                <TableHead v-if="isVisible('limit')" colspan="1"><div class="w-100 text-end">Limit</div></TableHead>
                <TableHead v-if="isVisible('reviewer')" colspan="1">Reviewer</TableHead>
                <TableHead colspan="1" />
              </TableRow>
            </TableHeader>
            <TableBody :class="$style.body">
              <template v-if="pageRows.length">
                <TableRow
                  v-for="row in pageRows"
                  :key="row.id"
                  :data-state="isSelected(row.id) ? 'selected' : undefined"
                  :data-dragging="dragging === row.id"
                  :draggable="armed === row.id || undefined"
                  :class="$style.row"
                  @dragstart="onDragStart($event, row.id)"
                  @dragover="onDragOver($event, row.id)"
                  @drop="onDrop"
                  @dragend="onDragEnd"
                >
                  <TableCell>
                    <Button
                      variant="ghost"
                      size="icon"
                      :class="['fg-3', $style.handle]"
                      aria-roledescription="sortable"
                      @pointerdown="armed = row.id"
                      @pointerup="armed = undefined"
                      @keydown="onHandleKeydown($event, row.id)"
                    >
                      <GripVertical :size="12" />
                      <span class="visually-hidden">Drag to reorder</span>
                    </Button>
                  </TableCell>
                  <TableCell>
                    <div class="d-flex align-items-center justify-content-center">
                      <Checkbox
                        :model-value="isSelected(row.id)"
                        aria-label="Select row"
                        @update:model-value="toggleSelected(row.id, $event)"
                      />
                    </div>
                  </TableCell>
                  <TableCell>
                    <Drawer :direction="isMobile ? 'bottom' : 'right'">
                      <DrawerTrigger :as="Button" variant="link" class="px-0 text-start" style="color: var(--foreground)">
                        {{ row.header }}
                      </DrawerTrigger>
                      <DrawerContent>
                        <DrawerHeader class="gap-1">
                          <DrawerTitle>{{ row.header }}</DrawerTitle>
                          <DrawerDescription>Showing total visitors for the last 6 months</DrawerDescription>
                        </DrawerHeader>
                        <div class="d-flex flex-column gap-5 overflow-y-auto px-5 fs-sm">
                          <template v-if="!isMobile">
                            <AreaChart
                              :data="chartPoints"
                              :series="chartSeries"
                              :max="600"
                              label="Desktop and mobile visitors per month, January to June"
                            />
                            <Separator />
                            <div class="d-grid gap-3">
                              <div class="d-flex gap-3 fw-medium lh-1">
                                Trending up by 5.2% this month <TrendingUp :size="16" />
                              </div>
                              <div class="fg-3">
                                Showing total visitors for the last 6 months. This is just some random text to test the layout. It spans
                                multiple lines and should wrap around.
                              </div>
                            </div>
                            <Separator />
                          </template>
                          <form class="d-flex flex-column gap-5">
                            <div class="d-flex flex-column gap-4">
                              <Label :for="drawerId(row, 'header')">Header</Label>
                              <Input :id="drawerId(row, 'header')" :default-value="row.header" />
                            </div>
                            <Row :cols="2" :gutter="5">
                              <Col>
                                <div class="d-flex flex-column gap-4">
                                  <Label :for="drawerId(row, 'type')">Type</Label>
                                  <Select :default-value="row.type">
                                    <SelectTrigger :id="drawerId(row, 'type')" class="w-100">
                                      <SelectValue placeholder="Select a type" />
                                    </SelectTrigger>
                                    <SelectContent>
                                      <SelectItem value="Table of Contents">Table of Contents</SelectItem>
                                      <SelectItem value="Executive Summary">Executive Summary</SelectItem>
                                      <SelectItem value="Technical Approach">Technical Approach</SelectItem>
                                      <SelectItem value="Design">Design</SelectItem>
                                      <SelectItem value="Capabilities">Capabilities</SelectItem>
                                      <SelectItem value="Focus Documents">Focus Documents</SelectItem>
                                      <SelectItem value="Narrative">Narrative</SelectItem>
                                      <SelectItem value="Cover Page">Cover Page</SelectItem>
                                    </SelectContent>
                                  </Select>
                                </div>
                              </Col>
                              <Col>
                                <div class="d-flex flex-column gap-4">
                                  <Label :for="drawerId(row, 'status')">Status</Label>
                                  <Select :default-value="row.status">
                                    <SelectTrigger :id="drawerId(row, 'status')" class="w-100">
                                      <SelectValue placeholder="Select a status" />
                                    </SelectTrigger>
                                    <SelectContent>
                                      <SelectItem value="Done">Done</SelectItem>
                                      <SelectItem value="In Progress">In Progress</SelectItem>
                                      <SelectItem value="Not Started">Not Started</SelectItem>
                                    </SelectContent>
                                  </Select>
                                </div>
                              </Col>
                            </Row>
                            <Row :cols="2" :gutter="5">
                              <Col>
                                <div class="d-flex flex-column gap-4">
                                  <Label :for="drawerId(row, 'target')">Target</Label>
                                  <Input :id="drawerId(row, 'target')" :default-value="row.target" />
                                </div>
                              </Col>
                              <Col>
                                <div class="d-flex flex-column gap-4">
                                  <Label :for="drawerId(row, 'limit')">Limit</Label>
                                  <Input :id="drawerId(row, 'limit')" :default-value="row.limit" />
                                </div>
                              </Col>
                            </Row>
                            <div class="d-flex flex-column gap-4">
                              <Label :for="drawerId(row, 'reviewer')">Reviewer</Label>
                              <Select :default-value="row.reviewer">
                                <SelectTrigger :id="drawerId(row, 'reviewer')" class="w-100">
                                  <SelectValue placeholder="Select a reviewer" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="Eddie Lake">Eddie Lake</SelectItem>
                                  <SelectItem value="Jamik Tashpulatov">Jamik Tashpulatov</SelectItem>
                                  <SelectItem value="Emily Whalen">Emily Whalen</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                          </form>
                        </div>
                        <DrawerFooter>
                          <Button>Submit</Button>
                          <DrawerClose :as="Button" variant="outline">Done</DrawerClose>
                        </DrawerFooter>
                      </DrawerContent>
                    </Drawer>
                  </TableCell>
                  <TableCell v-if="isVisible('type')">
                    <div style="width: 8rem">
                      <Badge variant="outline" class="px-2 fg-3">{{ row.type }}</Badge>
                    </div>
                  </TableCell>
                  <TableCell v-if="isVisible('status')">
                    <Badge variant="outline" class="px-2 fg-3">
                      <CircleCheck v-if="row.status === 'Done'" :class="$style.done" />
                      <Loader v-else />
                      {{ row.status }}
                    </Badge>
                  </TableCell>
                  <TableCell v-if="isVisible('target')">
                    <form @submit.prevent="save(row.header)">
                      <Label :for="`${row.id}-target`" class="visually-hidden">Target</Label>
                      <Input :id="`${row.id}-target`" :class="$style.inline" :default-value="row.target" />
                    </form>
                  </TableCell>
                  <TableCell v-if="isVisible('limit')">
                    <form @submit.prevent="save(row.header)">
                      <Label :for="`${row.id}-limit`" class="visually-hidden">Limit</Label>
                      <Input :id="`${row.id}-limit`" :class="$style.inline" :default-value="row.limit" />
                    </form>
                  </TableCell>
                  <TableCell v-if="isVisible('reviewer')">
                    <template v-if="row.reviewer !== 'Assign reviewer'">{{ row.reviewer }}</template>
                    <template v-else>
                      <Label :for="`${row.id}-reviewer`" class="visually-hidden">Reviewer</Label>
                      <Select>
                        <!-- "fixed" lets the list leave the table's scroll area; the list then sets its own minimum width. -->
                        <SelectTrigger
                          :id="`${row.id}-reviewer`"
                          size="sm"
                          data-bs-placement="bottom-end"
                          data-bs-strategy="fixed"
                          style="width: 9.5rem"
                        >
                          <SelectValue placeholder="Assign reviewer" />
                        </SelectTrigger>
                        <SelectContent :style="{ '--bs-menu-min-width': '9.5rem' }">
                          <SelectItem value="Eddie Lake">Eddie Lake</SelectItem>
                          <SelectItem value="Jamik Tashpulatov">Jamik Tashpulatov</SelectItem>
                        </SelectContent>
                      </Select>
                    </template>
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger
                        :as="Button"
                        variant="ghost"
                        size="icon"
                        class="fg-3"
                        style="width: 2rem; height: 2rem"
                        data-bs-placement="bottom-end"
                        data-bs-strategy="fixed"
                      >
                        <EllipsisVertical />
                        <span class="visually-hidden">Open menu</span>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent style="min-width: 8rem">
                        <DropdownMenuItem>Edit</DropdownMenuItem>
                        <DropdownMenuItem>Make a copy</DropdownMenuItem>
                        <DropdownMenuItem>Favorite</DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem variant="destructive">Delete</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              </template>
              <TableRow v-else>
                <TableCell :colspan="columnCount" class="text-center" style="height: 6rem">No results.</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </div>
        <div class="d-flex align-items-center justify-content-between px-5">
          <div class="d-none lg:d-flex flex-grow-1 fs-sm fg-3">
            {{ selectedCount }} of {{ rows.length }} row(s) selected.
          </div>
          <div :class="['d-flex align-items-center gap-9', $style.pager]">
            <div class="d-none lg:d-flex align-items-center gap-3">
              <Label for="rows-per-page" class="fs-sm fw-medium">Rows per page</Label>
              <Select :model-value="`${pagination.pageSize}`" @update:model-value="setPageSize">
                <SelectTrigger id="rows-per-page" size="sm" data-bs-placement="top-start" style="width: 5rem">
                  <SelectValue :placeholder="`${pagination.pageSize}`" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem v-for="pageSize in [10, 20, 30, 40, 50]" :key="pageSize" :value="`${pageSize}`">
                    {{ pageSize }}
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div class="d-flex align-items-center justify-content-center fs-sm fw-medium">
              Page {{ pagination.pageIndex + 1 }} of {{ pageCount }}
            </div>
            <div class="ms-auto lg:ms-0 d-flex align-items-center gap-3">
              <Button
                variant="outline"
                size="icon"
                :class="['d-none lg:d-flex', $style.pageButton]"
                :disabled="!canPreviousPage"
                @click="setPageIndex(0)"
              >
                <span class="visually-hidden">Go to first page</span>
                <ChevronsLeft />
              </Button>
              <Button
                variant="outline"
                size="icon"
                :class="$style.pageButton"
                :disabled="!canPreviousPage"
                @click="setPageIndex(pagination.pageIndex - 1)"
              >
                <span class="visually-hidden">Go to previous page</span>
                <ChevronLeft />
              </Button>
              <Button
                variant="outline"
                size="icon"
                :class="$style.pageButton"
                :disabled="!canNextPage"
                @click="setPageIndex(pagination.pageIndex + 1)"
              >
                <span class="visually-hidden">Go to next page</span>
                <ChevronRight />
              </Button>
              <Button
                variant="outline"
                size="icon"
                :class="['d-none lg:d-flex', $style.pageButton]"
                :disabled="!canNextPage"
                @click="setPageIndex(pageCount - 1)"
              >
                <span class="visually-hidden">Go to last page</span>
                <ChevronsRight />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </TabsContent>
    <TabsContent value="past-performance" class="px-5 lg:px-7">
      <div :class="$style.placeholder" />
    </TabsContent>
    <TabsContent value="key-personnel" class="px-5 lg:px-7">
      <div :class="$style.placeholder" />
    </TabsContent>
    <TabsContent value="focus-documents" class="px-5 lg:px-7">
      <div :class="$style.placeholder" />
    </TabsContent>
    <!-- The toaster teleports to the end of <body>; it sits here only to keep one root element. -->
    <Toaster>
      <Toast v-for="notice in notices" :key="notice.id">
        <CircleCheck v-if="notice.done" aria-hidden="true" />
        <Spinner v-else />
        <ToastTitle>{{ notice.done ? "Done" : `Saving ${notice.header}` }}</ToastTitle>
      </Toast>
    </Toaster>
  </Tabs>
</template>

<style module>
/* What shadcn's data table does with Tailwind and Bootstrap has no utility for: container
   queries (@4xl/main), the borderless inline inputs, the sticky muted header and the drag state. */
@layer custom {
  /* Tabs from 56rem of the main column's width, a select below. */
  .viewSelect {
    display: flex;
    width: fit-content;
  }

  .tabsList {
    display: none;
  }

  @container main (width >= 56rem) {
    .viewSelect {
      display: none;
    }

    .tabsList {
      display: flex;
    }
  }

  /* The count badges in the tabs. */
  .tabsList :global([data-slot="badge"]) {
    justify-content: center;
    min-width: 1.25rem;
    height: 1.25rem;
    padding-inline: 0.25rem;
    background-color: color-mix(in oklab, var(--muted-foreground) 30%, transparent);
    border-radius: 999px;
  }

  .head {
    position: sticky;
    top: 0;
    z-index: 10;
    --bs-table-bg: var(--muted);
  }

  .body > tr > td:first-child {
    width: 2rem;
  }

  .row {
    position: relative;
    z-index: 0;

    &[data-dragging="true"] {
      z-index: 10;
      opacity: 0.8;
    }
  }

  .handle:global(.btn) {
    width: 1.75rem;
    height: 1.75rem;

    &:hover {
      background-color: transparent;
    }
  }

  /* Target and limit: a plain value until hovered or focused. */
  .inline:global(.form-control) {
    width: 4rem;
    height: 2rem;
    text-align: end;
    background-color: transparent;
    border-color: transparent;
    box-shadow: none;

    &:hover {
      background-color: color-mix(in oklab, var(--input) 30%, transparent);
    }

    &:focus-visible {
      background-color: var(--background);
      border-color: var(--ring);
    }
  }

  .done {
    color: var(--background);
    fill: light-dark(#22c55e, #4ade80);
  }

  .pageButton:global(.btn) {
    width: 2rem;
    height: 2rem;
  }

  .pager {
    width: 100%;

    @media (width >= 1024px) {
      width: auto;
    }
  }

  .placeholder {
    width: 100%;
    aspect-ratio: 16 / 9;
    border: 1px dashed var(--border);
    border-radius: var(--bs-radius-6);
  }
}
</style>
