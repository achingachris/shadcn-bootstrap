"use client";

import { useRef, useState } from "react";
import { Upload } from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Slider } from "@/components/ui/slider";
import { Image } from "@/components/ui/image";

import styles from "./page.module.css";

export default function Page() {
  const [src, setSrc] = useState("/placeholder.svg");
  const [zoom, setZoom] = useState(1.1);
  const [saved, setSaved] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style={{ maxWidth: "28rem" }}>
      <header>
        <h1 className="h3 mb-1" style={{ letterSpacing: "-0.03em" }}>
          Profile photo
        </h1>
        <p className="fg-3 mb-0">Crop with the circle, then zoom before saving.</p>
      </header>

      <div className={styles.stage}>
        <Image
          fluid
          src={src}
          alt=""
          className={styles.image}
          style={{ transform: `scale(${zoom})` }}
        />
        <div className={styles.frame} aria-hidden="true" />
      </div>

      <Field>
        <FieldLabel htmlFor="zoom">Zoom ({zoom.toFixed(1)}x)</FieldLabel>
        <Slider id="zoom" min={1} max={2} step={0.05} value={zoom} onValueChange={setZoom} />
      </Field>

      <div className="d-flex align-items-center gap-3">
        <Avatar style={{ width: "3rem", height: "3rem" }}>
          <AvatarImage src={src} alt="Preview" style={{ transform: `scale(${zoom})` }} />
          <AvatarFallback>AC</AvatarFallback>
        </Avatar>
        <p className="small fg-3 mb-0">Live preview at avatar size.</p>
      </div>

      <div className="d-flex flex-wrap gap-2">
        <Button type="button" variant="outline" onClick={() => inputRef.current?.click()}>
          <Upload size={14} aria-hidden="true" />
          Choose image
        </Button>
        <Button
          type="button"
          onClick={() => setSaved(true)}
        >
          Save photo
        </Button>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="d-none"
          onChange={(event) => {
            const file = event.target.files?.[0];
            if (!file) return;
            const url = URL.createObjectURL(file);
            setSrc(url);
            setSaved(false);
          }}
        />
      </div>

      {saved ? (
        <p className="small mb-0" role="status">
          Photo saved for your profile.
        </p>
      ) : null}
    </main>
  );
}
