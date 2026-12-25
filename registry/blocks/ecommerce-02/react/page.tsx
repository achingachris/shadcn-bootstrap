"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Col, Row } from "@/components/ui/grid";
import { Image } from "@/components/ui/image";

import styles from "./page.module.css";

const cards = [
  {
    id: "simple",
    label: "Simple",
    name: "Cotton tee",
    price: "$32",
    kind: "simple" as const,
  },
  {
    id: "quick",
    label: "Quick view",
    name: "Denim jacket",
    price: "$148",
    kind: "quick" as const,
  },
  {
    id: "hover",
    label: "Hover image",
    name: "Wool scarf",
    price: "$64",
    kind: "hover" as const,
  },
];

export default function Page() {
  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-5" style={{ maxWidth: "64rem" }}>
      <header className="border-bottom pb-4">
        <p className="fg-3 small mb-1">Components</p>
        <h1 className="h2 mb-0" style={{ letterSpacing: "-0.04em" }}>
          Product card patterns
        </h1>
      </header>

      <Row cols={{ base: 1, md: 3 }} gutter={5}>
        {cards.map((card) => (
          <Col key={card.id}>
            <p className="fg-3 small mb-2">{card.label}</p>
            <article className="d-flex flex-column gap-3">
              {card.kind === "hover" ? (
                <a href="#" className={`ratio-1x1 position-relative overflow-hidden d-block border ${styles.hoverSwap}`} aria-label={`${card.name}, alternate view on hover`}>
                  <Image fluid src="/placeholder.svg" alt="" className={styles.primary} />
                  <Image fluid src="/placeholder.svg" alt="" className={styles.alt} style={{ filter: "invert(0.08)" }} />
                </a>
              ) : (
                <a href="#" className="ratio-1x1 position-relative overflow-hidden d-block border bg-2 text-decoration-none" aria-label={card.name}>
                  <Image src="/placeholder.svg" alt="" className="object-fit-cover position-absolute top-0 start-0 w-100 h-100" />
                </a>
              )}
              <div>
                <a href="#" className="fw-medium text-decoration-none d-block" style={{ color: "inherit" }}>
                  {card.name}
                </a>
                <p className="mb-0 mt-1" style={{ fontVariantNumeric: "tabular-nums" }}>
                  {card.price}
                </p>
              </div>
              {card.kind === "quick" ? (
                <Dialog id="quick-view-demo">
                  <DialogTrigger asChild>
                    <Button type="button" variant="outline" size="sm" className="align-self-start">
                      Quick view
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>{card.name}</DialogTitle>
                      <DialogDescription>A short look at fit and fabric before you open the full page.</DialogDescription>
                    </DialogHeader>
                    <div className="ratio-4x3 position-relative overflow-hidden d-block border mb-3">
                      <Image src="/placeholder.svg" alt="" className="object-fit-cover position-absolute top-0 start-0 w-100 h-100" />
                    </div>
                    <p className="mb-0" style={{ fontVariantNumeric: "tabular-nums" }}>
                      {card.price}
                    </p>
                    <DialogFooter>
                      <DialogClose asChild>
                        <Button type="button" variant="outline">
                          Close
                        </Button>
                      </DialogClose>
                      <Button type="button">Add to cart</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              ) : (
                <Button type="button" variant="outline" size="sm" className="align-self-start" asChild>
                  <a href="#">View</a>
                </Button>
              )}
            </article>
          </Col>
        ))}
      </Row>
    </main>
  );
}
