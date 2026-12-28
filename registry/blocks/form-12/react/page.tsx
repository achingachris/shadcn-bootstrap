"use client";

import { useMemo, useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldLabel } from "@/components/ui/field";
import { Col, Row } from "@/components/ui/grid";

type Item = {
  id: string;
  title: string;
  category: string;
  status: string;
};

const items: Item[] = [
  { id: "1", title: "Button", category: "Actions", status: "Stable" },
  { id: "2", title: "Combobox", category: "Forms", status: "Stable" },
  { id: "3", title: "Date picker", category: "Forms", status: "Beta" },
  { id: "4", title: "Chart area", category: "Charts", status: "Stable" },
  { id: "5", title: "Stepper", category: "Navigation", status: "Beta" },
  { id: "6", title: "Drawer", category: "Overlays", status: "Stable" },
  { id: "7", title: "Password strength", category: "Forms", status: "Stable" },
  { id: "8", title: "Radar chart", category: "Charts", status: "Beta" },
];

function counts(list: Item[], key: keyof Item) {
  return list.reduce<Record<string, number>>((acc, item) => {
    const value = item[key];
    acc[value] = (acc[value] ?? 0) + 1;
    return acc;
  }, {});
}

const slug = (text: string) => text.toLowerCase().replace(/\W+/g, "-");

export default function Page() {
  const [categories, setCategories] = useState<string[]>([]);
  const [statuses, setStatuses] = useState<string[]>([]);

  const categoryCounts = counts(items, "category");
  const statusCounts = counts(items, "status");

  const filtered = useMemo(
    () =>
      items.filter((item) => {
        const catOk = categories.length === 0 || categories.includes(item.category);
        const statusOk = statuses.length === 0 || statuses.includes(item.status);
        return catOk && statusOk;
      }),
    [categories, statuses],
  );

  const toggle = (list: string[], value: string, set: (next: string[]) => void) =>
    set(list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);

  return (
    <main className="p-4 md:p-7 mx-auto" style={{ maxWidth: "56rem" }}>
      <header className="mb-4 d-flex flex-wrap align-items-end justify-content-between gap-2">
        <div>
          <h1 className="h3 mb-1" style={{ letterSpacing: "-0.03em" }}>
            Component catalog
          </h1>
          <p className="fg-3 mb-0">{filtered.length} results</p>
        </div>
        <Button
          type="button"
          size="sm"
          variant="outline"
          disabled={!categories.length && !statuses.length}
          onClick={() => {
            setCategories([]);
            setStatuses([]);
          }}
        >
          Clear filters
        </Button>
      </header>

      <Row gutter={5}>
        <Col span={12} md={4} lg={3}>
          <aside className="d-flex flex-column gap-4">
            <section>
              <h2 className="h6 mb-3">Category</h2>
              <div className="d-flex flex-column gap-2">
                {Object.entries(categoryCounts).map(([name, count]) => (
                  <Field key={name} orientation="horizontal" className="align-items-center justify-content-between gap-2">
                    <div className="d-flex align-items-center gap-2">
                      <Checkbox
                        id={`cat-${slug(name)}`}
                        checked={categories.includes(name)}
                        onCheckedChange={() => toggle(categories, name, setCategories)}
                      />
                      <FieldLabel htmlFor={`cat-${slug(name)}`} className="mb-0">
                        {name}
                      </FieldLabel>
                    </div>
                    <Badge variant="secondary">{count}</Badge>
                  </Field>
                ))}
              </div>
            </section>
            <section>
              <h2 className="h6 mb-3">Status</h2>
              <div className="d-flex flex-column gap-2">
                {Object.entries(statusCounts).map(([name, count]) => (
                  <Field key={name} orientation="horizontal" className="align-items-center justify-content-between gap-2">
                    <div className="d-flex align-items-center gap-2">
                      <Checkbox
                        id={`status-${slug(name)}`}
                        checked={statuses.includes(name)}
                        onCheckedChange={() => toggle(statuses, name, setStatuses)}
                      />
                      <FieldLabel htmlFor={`status-${slug(name)}`} className="mb-0">
                        {name}
                      </FieldLabel>
                    </div>
                    <Badge variant="secondary">{count}</Badge>
                  </Field>
                ))}
              </div>
            </section>
          </aside>
        </Col>
        <Col span={12} md={8} lg={9}>
          <ul className="list-unstyled mb-0 d-flex flex-column">
            {filtered.map((item) => (
              <li key={item.id} className="border-bottom py-3 d-flex flex-wrap align-items-center justify-content-between gap-2">
                <div>
                  <p className="mb-1 fw-medium">{item.title}</p>
                  <p className="small fg-3 mb-0">{item.category}</p>
                </div>
                <Badge variant="outline">{item.status}</Badge>
              </li>
            ))}
            {filtered.length === 0 ? (
              <li className="py-5 text-center fg-3">No components match these filters.</li>
            ) : null}
          </ul>
        </Col>
      </Row>
    </main>
  );
}
