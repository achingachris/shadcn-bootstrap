"use client";

import { useRef, useState } from "react";
import { ImagePlus, Star, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function Page() {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [photos, setPhotos] = useState<string[]>([]);
  const [sent, setSent] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const onFiles = (files: FileList | null) => {
    if (!files) return;
    const next = Array.from(files)
      .slice(0, Math.max(0, 3 - photos.length))
      .map((file) => file.name);
    setPhotos((prev) => [...prev, ...next]);
  };

  if (sent) {
    return (
      <main className="p-4 md:p-7 mx-auto" style={{ maxWidth: "32rem" }}>
        <div className="border-top pt-4 d-flex flex-column gap-3">
          <h1 className="h3 mb-0" style={{ letterSpacing: "-0.03em" }}>
            Thanks for the review
          </h1>
          <p className="fg-3 mb-0">It will appear on the product page after a short check.</p>
          <Button type="button" variant="outline" className="align-self-start" onClick={() => setSent(false)}>
            Write another
          </Button>
        </div>
      </main>
    );
  }

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style={{ maxWidth: "32rem" }}>
      <header className="border-bottom pb-4">
        <p className="fg-3 small mb-1">Boxy linen shirt</p>
        <h1 className="h3 mb-0" style={{ letterSpacing: "-0.03em" }}>
          Write a review
        </h1>
      </header>

      <form
        className="d-flex flex-column gap-4"
        onSubmit={(event) => {
          event.preventDefault();
          if (rating === 0) return;
          setSent(true);
        }}
      >
        <Field>
          <FieldLabel id="rating-label">Rating</FieldLabel>
          <div className="d-flex gap-1" role="radiogroup" aria-labelledby="rating-label">
            {Array.from({ length: 5 }, (_, index) => {
              const value = index + 1;
              const active = (hover || rating) >= value;
              return (
                <Button
                  key={value}
                  type="button"
                  role="radio"
                  aria-checked={rating === value}
                  aria-label={`${value} star${value === 1 ? "" : "s"}`}
                  variant="ghost"
                  className="p-1"
                  onMouseEnter={() => setHover(value)}
                  onMouseLeave={() => setHover(0)}
                  onFocus={() => setHover(value)}
                  onBlur={() => setHover(0)}
                  onClick={() => setRating(value)}
                >
                  <Star size={22} fill={active ? "currentColor" : "none"} aria-hidden="true" />
                </Button>
              );
            })}
          </div>
          {rating === 0 ? <FieldDescription>Select a star rating to continue.</FieldDescription> : null}
        </Field>

        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="review-title">Title</FieldLabel>
            <Input id="review-title" name="title" required maxLength={80} placeholder="Sum it up in a few words" />
          </Field>
          <Field>
            <FieldLabel htmlFor="review-body">Review</FieldLabel>
            <Textarea id="review-body" name="body" required rows={5} placeholder="Fit, fabric, and how you wear it" />
          </Field>
        </FieldGroup>

        <Field>
          <FieldLabel>Photos</FieldLabel>
          <FieldDescription>Optional. Up to 3 images.</FieldDescription>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            multiple
            className="visually-hidden"
            // The Add photo button opens it, so it stays out of the tab order and the accessibility tree.
            tabIndex={-1}
            aria-hidden="true"
            onChange={(event) => {
              onFiles(event.target.files);
              event.target.value = "";
            }}
          />
          <div className="d-flex flex-wrap gap-2 mt-2">
            {photos.map((name) => (
              <div key={name} className="border d-flex align-items-center gap-2 px-2 py-1 small">
                <span className="text-truncate" style={{ maxInlineSize: "8rem" }}>
                  {name}
                </span>
                <Button
                  type="button"
                  variant="ghost"
                  className="p-0"
                  aria-label={`Remove ${name}`}
                  onClick={() => setPhotos((prev) => prev.filter((item) => item !== name))}
                >
                  <X size={14} aria-hidden="true" />
                </Button>
              </div>
            ))}
            {photos.length < 3 ? (
              <Button type="button" variant="outline" size="sm" onClick={() => fileRef.current?.click()}>
                <ImagePlus size={14} aria-hidden="true" />
                Add photo
              </Button>
            ) : null}
          </div>
        </Field>

        <Button type="submit" disabled={rating === 0} className="align-self-start">
          Submit review
        </Button>
      </form>
    </main>
  );
}
