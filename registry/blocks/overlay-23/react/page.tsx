"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Col, Row } from "@/components/ui/grid";
import { Image } from "@/components/ui/image";

import styles from "./page.module.css";

const images = [
  { src: "/placeholder.svg", alt: "Studio desk with morning light", caption: "Desk · morning" },
  { src: "/placeholder.svg", alt: "Shelf of sample packaging", caption: "Packaging wall" },
  { src: "/placeholder.svg", alt: "Team reviewing print proofs", caption: "Proof review" },
  { src: "/placeholder.svg", alt: "Storefront window display", caption: "Window display" },
];

function openLightbox() {
  const el = document.getElementById("overlay-23-lightbox");
  if (!el) return;
  import("bootstrap").then(({ Dialog: BsDialog }) => {
    BsDialog.getOrCreateInstance(el).show();
  });
}

export default function Page() {
  const [index, setIndex] = useState(0);
  const current = images[index];

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      const dialog = document.getElementById("overlay-23-lightbox");
      if (!dialog?.hasAttribute("open")) return;
      if (event.key === "ArrowRight") {
        event.preventDefault();
        setIndex((value) => (value + 1) % images.length);
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        setIndex((value) => (value - 1 + images.length) % images.length);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <main className="min-vh-100 px-7 py-9">
      <div className="mx-auto" style={{ maxWidth: "52rem" }}>
        <p className="fg-3 small mb-2">Gallery · Spring shoot</p>
        <h1 className="h3 mb-2" style={{ letterSpacing: "-0.03em" }}>
          Campaign stills
        </h1>
        <p className="fg-3 mb-5">Open any image. Use arrow keys inside the lightbox.</p>

        <Row gutter={3}>
          {images.map((image, imageIndex) => (
            <Col key={image.caption} span={6} md={3}>
              <button
                type="button"
                className={styles.thumb}
                onClick={() => {
                  setIndex(imageIndex);
                  openLightbox();
                }}
              >
                <Image fluid src={image.src} alt={image.alt} className="w-100 h-100" style={{ objectFit: "cover" }} />
              </button>
              <p className="small fg-3 mt-2 mb-0">{image.caption}</p>
            </Col>
          ))}
        </Row>

        <Dialog id="overlay-23-lightbox">
          <DialogContent className="dialog-lg" style={{ width: "min(100%, 40rem)" }}>
            <DialogHeader>
              <DialogTitle>{current.caption}</DialogTitle>
              <DialogDescription>
                Image {index + 1} of {images.length}. Arrow keys move between stills.
              </DialogDescription>
            </DialogHeader>
            <div className={styles.stage}>
              <Image fluid src={current.src} alt={current.alt} className={styles.stageImg} />
            </div>
            <div className="d-flex align-items-center justify-content-between gap-2">
              <Button
                type="button"
                size="sm"
                variant="outline"
                aria-label="Previous image"
                onClick={() => setIndex((value) => (value - 1 + images.length) % images.length)}
              >
                <ChevronLeft size={15} aria-hidden="true" />
                Previous
              </Button>
              <div className={styles.thumbs} role="group" aria-label="Thumbnails">
                {images.map((image, imageIndex) => (
                  <button
                    key={image.caption}
                    type="button"
                    className={styles.thumbMini}
                    aria-label={image.caption}
                    aria-current={imageIndex === index || undefined}
                    onClick={() => setIndex(imageIndex)}
                  >
                    <Image fluid src={image.src} alt="" className="w-100 h-100" style={{ objectFit: "cover" }} />
                  </button>
                ))}
              </div>
              <Button
                type="button"
                size="sm"
                variant="outline"
                aria-label="Next image"
                onClick={() => setIndex((value) => (value + 1) % images.length)}
              >
                Next
                <ChevronRight size={15} aria-hidden="true" />
              </Button>
            </div>
            <div className="d-flex justify-content-end">
              <DialogClose asChild>
                <Button type="button" variant="ghost" size="sm">
                  Close
                </Button>
              </DialogClose>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </main>
  );
}
