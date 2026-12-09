"use client";

import { useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { Col, Row } from "@/components/ui/grid";
import { Image, Figure, FigureCaption } from "@/components/ui/image";

const categories = ["All", "Studio", "Field", "Archive"] as const;

const shots = [
  { id: "1", caption: "North window at noon", category: "Studio" },
  { id: "2", caption: "Tools on the bench", category: "Studio" },
  { id: "3", caption: "Coast path in fog", category: "Field" },
  { id: "4", caption: "Market crates before open", category: "Field" },
  { id: "5", caption: "Contact sheet, 1998", category: "Archive" },
  { id: "6", caption: "Letterpress proof", category: "Archive" },
  { id: "7", caption: "Shelf of sample books", category: "Studio" },
  { id: "8", caption: "Harbor wall at dusk", category: "Field" },
] as const;

export default function Page() {
  const [category, setCategory] = useState<(typeof categories)[number]>("All");

  const visible = useMemo(
    () => (category === "All" ? shots : shots.filter((shot) => shot.category === category)),
    [category],
  );

  return (
    <section className="px-7 py-11">
      <div className="mx-auto d-flex flex-column gap-5" style={{ maxWidth: "64rem" }}>
        <header className="d-flex flex-column gap-3">
          <div>
            <h1 className="h2 mb-2" style={{ letterSpacing: "-0.03em" }}>
              Gallery
            </h1>
            <p className="fg-3 mb-0">A uniform grid with captions. Filter by category; this is not a masonry wall.</p>
          </div>
          <div className="d-flex flex-wrap gap-2" role="group" aria-label="Category filter">
            {categories.map((item) => (
              <Button
                key={item}
                type="button"
                size="sm"
                variant={category === item ? "default" : "outline"}
                aria-pressed={category === item}
                onClick={() => setCategory(item)}
              >
                {item}
              </Button>
            ))}
          </div>
        </header>

        {visible.length === 0 ? (
          <p className="fg-3 mb-0" role="status">
            No images in this category.
          </p>
        ) : (
          <Row gutter={4}>
            {visible.map((shot) => (
              <Col key={shot.id} span={12} sm={6} lg={3}>
                <Figure className="mb-0 w-100">
                  <Image
                    fluid
                    src="/placeholder.svg"
                    alt={shot.caption}
                    className="w-100 object-fit-cover border"
                    style={{ aspectRatio: "4 / 3" }}
                  />
                  <FigureCaption className="mt-2 d-flex justify-content-between gap-2">
                    <span>{shot.caption}</span>
                    <span className="fg-3">{shot.category}</span>
                  </FigureCaption>
                </Figure>
              </Col>
            ))}
          </Row>
        )}
      </div>
    </section>
  );
}
