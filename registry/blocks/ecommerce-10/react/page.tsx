"use client";

import { useMemo, useState } from "react";
import { Star } from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Col, Row } from "@/components/ui/grid";
import { Field, FieldLabel } from "@/components/ui/field";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";

const breakdown = [
  { stars: 5, count: 86 },
  { stars: 4, count: 32 },
  { stars: 3, count: 9 },
  { stars: 2, count: 3 },
  { stars: 1, count: 2 },
];

const reviews = [
  {
    id: "r1",
    name: "Amina O.",
    rating: 5,
    date: "2026-02-12",
    title: "True to size",
    body: "Soft hand feel and a clean drape. Washed once with no shrinkage.",
  },
  {
    id: "r2",
    name: "Noah K.",
    rating: 4,
    date: "2026-01-28",
    title: "Great everyday shirt",
    body: "Slightly long in the sleeve for me, but the fabric is excellent.",
  },
  {
    id: "r3",
    name: "Priya N.",
    rating: 5,
    date: "2025-12-04",
    title: "Worth the price",
    body: "Looks tailored without feeling stiff. Wearing it to the office weekly.",
  },
  {
    id: "r4",
    name: "Claire D.",
    rating: 3,
    date: "2025-11-19",
    title: "Nice, runs large",
    body: "Quality is good. I would size down next time.",
  },
];

const total = breakdown.reduce((sum, row) => sum + row.count, 0);
const average = breakdown.reduce((sum, row) => sum + row.stars * row.count, 0) / total;

function Stars({ value }: { value: number }) {
  return (
    <span className="d-inline-flex gap-1" role="img" aria-label={`${value} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, index) => (
        <Star
          key={index}
          size={14}
          aria-hidden="true"
          fill={index < value ? "currentColor" : "none"}
          strokeWidth={1.5}
        />
      ))}
    </span>
  );
}

export default function Page() {
  const [sort, setSort] = useState("newest");

  const sorted = useMemo(() => {
    const list = [...reviews];
    if (sort === "highest") list.sort((a, b) => b.rating - a.rating);
    else if (sort === "lowest") list.sort((a, b) => a.rating - b.rating);
    else list.sort((a, b) => b.date.localeCompare(a.date));
    return list;
  }, [sort]);

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-5" style={{ maxWidth: "56rem" }}>
      <header className="border-bottom pb-4">
        <p className="fg-3 small mb-1">Boxy linen shirt</p>
        <h1 className="h2 mb-0" style={{ letterSpacing: "-0.04em" }}>
          Reviews
        </h1>
      </header>

      <Row gutter={5} className="align-items-start">
        <Col span={12} md={4}>
          <div className="d-flex flex-column gap-3">
            <div>
              <p className="fs-3xl mb-1" style={{ letterSpacing: "-0.04em", fontVariantNumeric: "tabular-nums" }}>
                {average.toFixed(1)}
              </p>
              <Stars value={Math.round(average)} />
              <p className="fg-3 small mb-0 mt-1" style={{ fontVariantNumeric: "tabular-nums" }}>
                {total} reviews
              </p>
            </div>
            <div className="d-flex flex-column gap-2">
              {breakdown.map((row) => (
                <div key={row.stars} className="d-flex align-items-center gap-2">
                  <span className="small" style={{ inlineSize: "3rem", fontVariantNumeric: "tabular-nums" }}>
                    {row.stars} star
                  </span>
                  <Progress value={(row.count / total) * 100} className="flex-grow-1" aria-label={`${row.stars} star share`} />
                  <span className="fg-3 small" style={{ inlineSize: "2rem", textAlign: "end", fontVariantNumeric: "tabular-nums" }}>
                    {row.count}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Col>
        <Col span={12} md={8}>
          <div className="d-flex justify-content-end mb-3">
            <Field className="mb-0" style={{ minWidth: "11rem" }}>
              <FieldLabel htmlFor="review-sort">Sort reviews</FieldLabel>
              <NativeSelect id="review-sort" value={sort} onChange={(event) => setSort(event.target.value)}>
                <NativeSelectOption value="newest">Newest</NativeSelectOption>
                <NativeSelectOption value="highest">Highest rating</NativeSelectOption>
                <NativeSelectOption value="lowest">Lowest rating</NativeSelectOption>
              </NativeSelect>
            </Field>
          </div>
          <div className="d-flex flex-column gap-4">
            {sorted.map((review, index) => (
              <div key={review.id}>
                {index > 0 ? <Separator className="mb-4" /> : null}
                <article className="d-flex flex-column gap-2">
                  <div className="d-flex align-items-center gap-2">
                    <Avatar size="sm">
                      <AvatarFallback>{review.name.slice(0, 1)}</AvatarFallback>
                    </Avatar>
                    <div className="min-w-0">
                      <p className="mb-0 fw-medium">{review.name}</p>
                      <p className="fg-3 small mb-0">{review.date}</p>
                    </div>
                  </div>
                  <Stars value={review.rating} />
                  <h2 className="h6 mb-0">{review.title}</h2>
                  <p className="mb-0">{review.body}</p>
                </article>
              </div>
            ))}
          </div>
        </Col>
      </Row>
    </main>
  );
}
