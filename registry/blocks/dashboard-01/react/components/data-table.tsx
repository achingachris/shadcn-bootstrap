"use client";

import * as React from "react";
import {
  closestCenter,
  DndContext,
  KeyboardSensor,
  MouseSensor,
  TouchSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
  type UniqueIdentifier,
} from "@dnd-kit/core";
import { restrictToVerticalAxis } from "@dnd-kit/modifiers";
import { arrayMove, SortableContext, useSortable, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import {
  columnFilteringFeature,
  columnVisibilityFeature,
  createColumnHelper,
  createFilteredRowModel,
  createPaginatedRowModel,
  createSortedRowModel,
  FlexRender,
  rowPaginationFeature,
  rowSelectionFeature,
  rowSortingFeature,
  tableFeatures,
  useTable,
  type ColumnFiltersState,
  type ColumnVisibilityState,
  type Row as TanstackRow,
  type SortingState,
} from "@tanstack/react-table";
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
} from "lucide-react";
import { z } from "zod";

import { AreaChart, type AreaChartSeries } from "@/components/area-chart";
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

import styles from "./data-table.module.css";

// New in v9: declare the features this table uses. Anything you don't
// register is tree-shaken out of the bundle.
const features = tableFeatures({
  columnFilteringFeature,
  columnVisibilityFeature,
  rowPaginationFeature,
  rowSelectionFeature,
  rowSortingFeature,
  filteredRowModel: createFilteredRowModel(),
  paginatedRowModel: createPaginatedRowModel(),
  sortedRowModel: createSortedRowModel(),
});

export const schema = z.object({
  id: z.number(),
  header: z.string(),
  type: z.string(),
  status: z.string(),
  target: z.string(),
  limit: z.string(),
  reviewer: z.string(),
});

type Item = z.infer<typeof schema>;

const columnHelper = createColumnHelper<typeof features, Item>();

/** True below 768px, like shadcn's useIsMobile(). False until mounted. */
function useIsMobile() {
  const [isMobile, setIsMobile] = React.useState(false);
  React.useEffect(() => {
    const query = window.matchMedia("(width < 768px)");
    const update = () => setIsMobile(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return isMobile;
}

// shadcn calls sonner's toast.promise() from the cells. Here the table keeps its toasts in state
// and the cells reach it through this context.
const SaveContext = React.createContext<(header: string) => void>(() => {});

// Create a separate component for the drag handle
function DragHandle({ id }: { id: number }) {
  const { attributes, listeners } = useSortable({
    id,
  });

  return (
    <Button {...attributes} {...listeners} variant="ghost" size="icon" className={`fg-3 ${styles.handle}`}>
      <GripVertical size={12} />
      <span className="visually-hidden">Drag to reorder</span>
    </Button>
  );
}

function SaveField({ item, field, label }: { item: Item; field: "target" | "limit"; label: string }) {
  const save = React.use(SaveContext);
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        save(item.header);
      }}
    >
      <Label htmlFor={`${item.id}-${field}`} className="visually-hidden">
        {label}
      </Label>
      <Input className={styles.inline} defaultValue={item[field]} id={`${item.id}-${field}`} />
    </form>
  );
}

const columns = columnHelper.columns([
  columnHelper.display({
    id: "drag",
    header: () => null,
    cell: ({ row }) => <DragHandle id={row.original.id} />,
  }),
  columnHelper.display({
    id: "select",
    header: ({ table }) => (
      <div className="d-flex align-items-center justify-content-center">
        <Checkbox
          checked={table.getIsAllPageRowsSelected()}
          indeterminate={!table.getIsAllPageRowsSelected() && table.getIsSomePageRowsSelected()}
          onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
          aria-label="Select all"
        />
      </div>
    ),
    cell: ({ row }) => (
      <div className="d-flex align-items-center justify-content-center">
        <Checkbox checked={row.getIsSelected()} onCheckedChange={(value) => row.toggleSelected(!!value)} aria-label="Select row" />
      </div>
    ),
    enableSorting: false,
    enableHiding: false,
  }),
  columnHelper.accessor("header", {
    header: "Header",
    cell: ({ row }) => {
      return <TableCellViewer item={row.original} />;
    },
    enableHiding: false,
  }),
  columnHelper.accessor("type", {
    header: "Section Type",
    cell: ({ row }) => (
      <div style={{ width: "8rem" }}>
        <Badge variant="outline" className="px-2 fg-3">
          {row.original.type}
        </Badge>
      </div>
    ),
  }),
  columnHelper.accessor("status", {
    header: "Status",
    cell: ({ row }) => (
      <Badge variant="outline" className="px-2 fg-3">
        {row.original.status === "Done" ? <CircleCheck className={styles.done} /> : <Loader />}
        {row.original.status}
      </Badge>
    ),
  }),
  columnHelper.accessor("target", {
    header: () => <div className="w-100 text-end">Target</div>,
    cell: ({ row }) => <SaveField item={row.original} field="target" label="Target" />,
  }),
  columnHelper.accessor("limit", {
    header: () => <div className="w-100 text-end">Limit</div>,
    cell: ({ row }) => <SaveField item={row.original} field="limit" label="Limit" />,
  }),
  columnHelper.accessor("reviewer", {
    header: "Reviewer",
    cell: ({ row }) => {
      const isAssigned = row.original.reviewer !== "Assign reviewer";

      if (isAssigned) {
        return row.original.reviewer;
      }

      return (
        <>
          <Label htmlFor={`${row.original.id}-reviewer`} className="visually-hidden">
            Reviewer
          </Label>
          <Select>
            {/* "fixed" lets the list leave the table's scroll area; the list then sets its own minimum width. */}
            <SelectTrigger
              size="sm"
              id={`${row.original.id}-reviewer`}
              data-bs-placement="bottom-end"
              data-bs-strategy="fixed"
              style={{ width: "9.5rem" }}
            >
              <SelectValue placeholder="Assign reviewer" />
            </SelectTrigger>
            <SelectContent style={{ "--bs-menu-min-width": "9.5rem" } as React.CSSProperties}>
              <SelectItem value="Eddie Lake">Eddie Lake</SelectItem>
              <SelectItem value="Jamik Tashpulatov">Jamik Tashpulatov</SelectItem>
            </SelectContent>
          </Select>
        </>
      );
    },
  }),
  columnHelper.display({
    id: "actions",
    cell: () => (
      <DropdownMenu>
        <DropdownMenuTrigger asChild data-bs-placement="bottom-end" data-bs-strategy="fixed">
          <Button variant="ghost" size="icon" className="fg-3" style={{ width: "2rem", height: "2rem" }}>
            <EllipsisVertical />
            <span className="visually-hidden">Open menu</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent style={{ minWidth: "8rem" }}>
          <DropdownMenuItem>Edit</DropdownMenuItem>
          <DropdownMenuItem>Make a copy</DropdownMenuItem>
          <DropdownMenuItem>Favorite</DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem variant="destructive">Delete</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    ),
  }),
]);

function DraggableRow({ row }: { row: TanstackRow<typeof features, Item> }) {
  const { transform, transition, setNodeRef, isDragging } = useSortable({
    id: row.original.id,
  });

  return (
    <TableRow
      data-state={row.getIsSelected() ? "selected" : undefined}
      data-dragging={isDragging}
      ref={setNodeRef}
      className={styles.row}
      style={{
        transform: CSS.Transform.toString(transform),
        transition: transition,
      }}
    >
      {row.getVisibleCells().map((cell) => (
        <TableCell key={cell.id}>
          <FlexRender cell={cell} />
        </TableCell>
      ))}
    </TableRow>
  );
}

type Notice = { id: number; header: string; done: boolean };

export function DataTable({ data: initialData }: { data: Item[] }) {
  const [data, setData] = React.useState(() => initialData);
  const [rowSelection, setRowSelection] = React.useState({});
  const [columnVisibility, setColumnVisibility] = React.useState<ColumnVisibilityState>({});
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([]);
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [pagination, setPagination] = React.useState({
    pageIndex: 0,
    pageSize: 10,
  });
  const [notices, setNotices] = React.useState<Notice[]>([]);
  const lastNotice = React.useRef(0);
  const sortableId = React.useId();
  const sensors = useSensors(useSensor(MouseSensor, {}), useSensor(TouchSensor, {}), useSensor(KeyboardSensor, {}));

  const dataIds = React.useMemo<UniqueIdentifier[]>(() => data?.map(({ id }) => id) || [], [data]);

  const table = useTable({
    features,
    data,
    columns,
    state: {
      sorting,
      columnVisibility,
      rowSelection,
      columnFilters,
      pagination,
    },
    getRowId: (row) => row.id.toString(),
    enableRowSelection: true,
    onRowSelectionChange: setRowSelection,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onColumnVisibilityChange: setColumnVisibility,
    onPaginationChange: setPagination,
  });

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (active && over && active.id !== over.id) {
      setData((data) => {
        const oldIndex = dataIds.indexOf(active.id);
        const newIndex = dataIds.indexOf(over.id);
        return arrayMove(data, oldIndex, newIndex);
      });
    }
  }

  // sonner's toast.promise(): "Saving …" with a spinner, "Done" a second later, then gone.
  const save = React.useCallback((header: string) => {
    const id = ++lastNotice.current;
    setNotices((all) => [...all, { id, header, done: false }]);
    window.setTimeout(() => setNotices((all) => all.map((n) => (n.id === id ? { ...n, done: true } : n))), 1000);
    window.setTimeout(() => setNotices((all) => all.filter((n) => n.id !== id)), 5000);
  }, []);

  return (
    <SaveContext value={save}>
      <Tabs defaultValue="outline" className="w-100 justify-content-start gap-7">
        <div className="d-flex align-items-center justify-content-between px-5 lg:px-7">
          <Label htmlFor="view-selector" className="visually-hidden">
            View
          </Label>
          <Select defaultValue="outline" className={styles.viewSelect}>
            <SelectTrigger size="sm" id="view-selector">
              <SelectValue placeholder="Select a view" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="outline">Outline</SelectItem>
              <SelectItem value="past-performance">Past Performance</SelectItem>
              <SelectItem value="key-personnel">Key Personnel</SelectItem>
              <SelectItem value="focus-documents">Focus Documents</SelectItem>
            </SelectContent>
          </Select>
          <TabsList aria-label="Views" className={styles.tabsList}>
            <TabsTrigger value="outline">Outline</TabsTrigger>
            <TabsTrigger value="past-performance">
              Past Performance <Badge variant="secondary">3</Badge>
            </TabsTrigger>
            <TabsTrigger value="key-personnel">
              Key Personnel <Badge variant="secondary">2</Badge>
            </TabsTrigger>
            <TabsTrigger value="focus-documents">Focus Documents</TabsTrigger>
          </TabsList>
          <div className="d-flex align-items-center gap-3">
            <DropdownMenu>
              <DropdownMenuTrigger asChild data-bs-placement="bottom-end">
                <Button variant="outline" size="sm">
                  <Columns2 />
                  <span className="d-none lg:d-inline">Customize Columns</span>
                  <span className="lg:d-none">Columns</span>
                  <ChevronDown />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent style={{ minWidth: "14rem" }}>
                {table
                  .getAllColumns()
                  .filter((column) => typeof column.accessorFn !== "undefined" && column.getCanHide())
                  .map((column) => {
                    return (
                      <DropdownMenuCheckboxItem
                        key={column.id}
                        className="text-capitalize"
                        checked={column.getIsVisible()}
                        onCheckedChange={(value) => column.toggleVisibility(!!value)}
                      >
                        {column.id}
                      </DropdownMenuCheckboxItem>
                    );
                  })}
              </DropdownMenuContent>
            </DropdownMenu>
            <Button variant="outline" size="sm" aria-label="Add Section">
              <Plus />
              <span className="d-none lg:d-inline">Add Section</span>
            </Button>
          </div>
        </div>
        {/* A pane's own display is Bootstrap's (it hides the inactive ones), so each lays out an
            inner element instead. */}
        <TabsContent value="outline" className="position-relative overflow-auto px-5 lg:px-7">
          <div className="d-flex flex-column gap-5">
            <div className="overflow-hidden rounded-6 border">
              <DndContext
                collisionDetection={closestCenter}
                modifiers={[restrictToVerticalAxis]}
                onDragEnd={handleDragEnd}
                sensors={sensors}
                id={sortableId}
              >
                <Table>
                  <TableHeader className={styles.head}>
                    {table.getHeaderGroups().map((headerGroup) => (
                      <TableRow key={headerGroup.id}>
                        {headerGroup.headers.map((header) => {
                          return (
                            <TableHead key={header.id} colSpan={header.colSpan}>
                              {header.isPlaceholder ? null : <FlexRender header={header} />}
                            </TableHead>
                          );
                        })}
                      </TableRow>
                    ))}
                  </TableHeader>
                  <TableBody className={styles.body}>
                    {table.getRowModel().rows?.length ? (
                      <SortableContext items={dataIds} strategy={verticalListSortingStrategy}>
                        {table.getRowModel().rows.map((row) => (
                          <DraggableRow key={row.id} row={row} />
                        ))}
                      </SortableContext>
                    ) : (
                      <TableRow>
                        <TableCell colSpan={columns.length} className="text-center" style={{ height: "6rem" }}>
                          No results.
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </DndContext>
            </div>
            <div className="d-flex align-items-center justify-content-between px-5">
              <div className="d-none lg:d-flex flex-grow-1 fs-sm fg-3">
                {table.getFilteredSelectedRowModel().rows.length} of {table.getFilteredRowModel().rows.length} row(s) selected.
              </div>
              <div className={`d-flex align-items-center gap-9 ${styles.pager}`}>
                <div className="d-none lg:d-flex align-items-center gap-3">
                  <Label htmlFor="rows-per-page" className="fs-sm fw-medium">
                    Rows per page
                  </Label>
                  <Select
                    value={`${table.state.pagination.pageSize}`}
                    onValueChange={(value) => {
                      table.setPageSize(Number(value));
                    }}
                  >
                    <SelectTrigger size="sm" id="rows-per-page" data-bs-placement="top-start" style={{ width: "5rem" }}>
                      <SelectValue placeholder={`${table.state.pagination.pageSize}`} />
                    </SelectTrigger>
                    <SelectContent>
                      {[10, 20, 30, 40, 50].map((pageSize) => (
                        <SelectItem key={pageSize} value={`${pageSize}`}>
                          {`${pageSize}`}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="d-flex align-items-center justify-content-center fs-sm fw-medium">
                  Page {table.state.pagination.pageIndex + 1} of {table.getPageCount()}
                </div>
                <div className="ms-auto lg:ms-0 d-flex align-items-center gap-3">
                  <Button
                    variant="outline"
                    size="icon"
                    className={`d-none lg:d-flex ${styles.pageButton}`}
                    onClick={() => table.setPageIndex(0)}
                    disabled={!table.getCanPreviousPage()}
                  >
                    <span className="visually-hidden">Go to first page</span>
                    <ChevronsLeft />
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    className={styles.pageButton}
                    onClick={() => table.previousPage()}
                    disabled={!table.getCanPreviousPage()}
                  >
                    <span className="visually-hidden">Go to previous page</span>
                    <ChevronLeft />
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    className={styles.pageButton}
                    onClick={() => table.nextPage()}
                    disabled={!table.getCanNextPage()}
                  >
                    <span className="visually-hidden">Go to next page</span>
                    <ChevronRight />
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    className={`d-none lg:d-flex ${styles.pageButton}`}
                    onClick={() => table.setPageIndex(table.getPageCount() - 1)}
                    disabled={!table.getCanNextPage()}
                  >
                    <span className="visually-hidden">Go to last page</span>
                    <ChevronsRight />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </TabsContent>
        <TabsContent value="past-performance" className="px-5 lg:px-7">
          <div className={styles.placeholder} />
        </TabsContent>
        <TabsContent value="key-personnel" className="px-5 lg:px-7">
          <div className={styles.placeholder} />
        </TabsContent>
        <TabsContent value="focus-documents" className="px-5 lg:px-7">
          <div className={styles.placeholder} />
        </TabsContent>
      </Tabs>
      <Toaster>
        {notices.map((notice) => (
          <Toast key={notice.id}>
            {notice.done ? <CircleCheck aria-hidden="true" /> : <Spinner />}
            <ToastTitle>{notice.done ? "Done" : `Saving ${notice.header}`}</ToastTitle>
          </Toast>
        ))}
      </Toaster>
    </SaveContext>
  );
}

const chartData = [
  { month: "January", desktop: 186, mobile: 80 },
  { month: "February", desktop: 305, mobile: 200 },
  { month: "March", desktop: 237, mobile: 120 },
  { month: "April", desktop: 73, mobile: 190 },
  { month: "May", desktop: 209, mobile: 130 },
  { month: "June", desktop: 214, mobile: 140 },
];

// Bottom of the stack first, as Recharts stacks the <Area>s.
const chartSeries: AreaChartSeries[] = [
  { key: "mobile", label: "Mobile", color: "var(--primary)", fillOpacity: 0.6 },
  { key: "desktop", label: "Desktop", color: "var(--primary)", fillOpacity: 0.4 },
];

function TableCellViewer({ item }: { item: Item }) {
  const isMobile = useIsMobile();
  // Every row's drawer is in the page at once (Bootstrap opens a <dialog> that is already
  // there), so the form's ids carry the row's id.
  const id = (field: string) => `${item.id}-drawer-${field}`;

  return (
    <Drawer direction={isMobile ? "bottom" : "right"}>
      <DrawerTrigger asChild>
        <Button variant="link" className="px-0 text-start" style={{ color: "var(--foreground)" }}>
          {item.header}
        </Button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader className="gap-1">
          <DrawerTitle>{item.header}</DrawerTitle>
          <DrawerDescription>Showing total visitors for the last 6 months</DrawerDescription>
        </DrawerHeader>
        <div className="d-flex flex-column gap-5 overflow-y-auto px-5 fs-sm">
          {!isMobile && (
            <>
              <AreaChart
                data={chartData.map((d) => ({ label: d.month, values: { desktop: d.desktop, mobile: d.mobile } }))}
                series={chartSeries}
                max={600}
                label="Desktop and mobile visitors per month, January to June"
              />
              <Separator />
              <div className="d-grid gap-3">
                <div className="d-flex gap-3 fw-medium lh-1">
                  Trending up by 5.2% this month <TrendingUp size={16} />
                </div>
                <div className="fg-3">
                  Showing total visitors for the last 6 months. This is just some random text to test the layout. It spans
                  multiple lines and should wrap around.
                </div>
              </div>
              <Separator />
            </>
          )}
          <form className="d-flex flex-column gap-5">
            <div className="d-flex flex-column gap-4">
              <Label htmlFor={id("header")}>Header</Label>
              <Input id={id("header")} defaultValue={item.header} />
            </div>
            <Row cols={2} gutter={5}>
              <Col>
                <div className="d-flex flex-column gap-4">
                  <Label htmlFor={id("type")}>Type</Label>
                  <Select defaultValue={item.type}>
                    <SelectTrigger id={id("type")} className="w-100">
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
                <div className="d-flex flex-column gap-4">
                  <Label htmlFor={id("status")}>Status</Label>
                  <Select defaultValue={item.status}>
                    <SelectTrigger id={id("status")} className="w-100">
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
            <Row cols={2} gutter={5}>
              <Col>
                <div className="d-flex flex-column gap-4">
                  <Label htmlFor={id("target")}>Target</Label>
                  <Input id={id("target")} defaultValue={item.target} />
                </div>
              </Col>
              <Col>
                <div className="d-flex flex-column gap-4">
                  <Label htmlFor={id("limit")}>Limit</Label>
                  <Input id={id("limit")} defaultValue={item.limit} />
                </div>
              </Col>
            </Row>
            <div className="d-flex flex-column gap-4">
              <Label htmlFor={id("reviewer")}>Reviewer</Label>
              <Select defaultValue={item.reviewer}>
                <SelectTrigger id={id("reviewer")} className="w-100">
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
          <DrawerClose asChild>
            <Button variant="outline">Done</Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
