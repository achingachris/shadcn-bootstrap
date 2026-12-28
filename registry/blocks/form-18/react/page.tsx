"use client";

import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { Eraser } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import styles from "./page.module.css";

export default function Page() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawing = useRef(false);
  const [typed, setTyped] = useState("");
  const [hasInk, setHasInk] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ratio = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * ratio;
    canvas.height = rect.height * ratio;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.scale(ratio, ratio);
    ctx.lineWidth = 2;
    ctx.lineCap = "round";
    ctx.strokeStyle = "currentColor";
  }, []);

  const point = (event: ReactPointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  };

  const clear = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setHasInk(false);
    setSaved(false);
  };

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style={{ maxWidth: "32rem" }}>
      <header>
        <h1 className="h3 mb-1" style={{ letterSpacing: "-0.03em" }}>
          Sign the agreement
        </h1>
        <p className="fg-3 mb-0">Draw with a pointer, or type your name instead.</p>
      </header>

      <Tabs defaultValue="draw">
        <TabsList aria-label="Signature">
          <TabsTrigger value="draw">Draw</TabsTrigger>
          <TabsTrigger value="type">Type</TabsTrigger>
        </TabsList>
        <TabsContent value="draw" className="pt-3">
          <div className="d-flex flex-column gap-3">
            <canvas
              ref={canvasRef}
              className={styles.pad}
              aria-label="Signature pad"
              onPointerDown={(event) => {
                const ctx = canvasRef.current?.getContext("2d");
                if (!ctx) return;
                drawing.current = true;
                const { x, y } = point(event);
                ctx.beginPath();
                ctx.moveTo(x, y);
                event.currentTarget.setPointerCapture(event.pointerId);
              }}
              onPointerMove={(event) => {
                if (!drawing.current) return;
                const ctx = canvasRef.current?.getContext("2d");
                if (!ctx) return;
                const { x, y } = point(event);
                ctx.lineTo(x, y);
                ctx.stroke();
                setHasInk(true);
              }}
              onPointerUp={() => {
                drawing.current = false;
              }}
            />
            <Button type="button" variant="outline" className="align-self-start" onClick={clear}>
              <Eraser size={14} aria-hidden="true" />
              Clear
            </Button>
          </div>
        </TabsContent>
        <TabsContent value="type" className="pt-3">
          <div className="d-flex flex-column gap-3">
            <Field>
              <FieldLabel htmlFor="typed-name">Full legal name</FieldLabel>
              <Input
                id="typed-name"
                value={typed}
                onChange={(e) => {
                  setTyped(e.target.value);
                  setSaved(false);
                }}
                autoComplete="name"
              />
            </Field>
            <div className={styles.typed} aria-hidden="true">
              {typed || "Your name"}
            </div>
          </div>
        </TabsContent>
      </Tabs>

      <Button
        type="button"
        className="align-self-start"
        disabled={!hasInk && !typed.trim()}
        onClick={() => setSaved(true)}
      >
        Apply signature
      </Button>
      {saved ? (
        <p className="small mb-0" role="status">
          Signature applied to the document.
        </p>
      ) : null}
    </main>
  );
}
