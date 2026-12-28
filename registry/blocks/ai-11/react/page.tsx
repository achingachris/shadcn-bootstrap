"use client";

import { useMemo, useState } from "react";
import { Coins, Layers3 } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";

const WINDOW = 128_000;

export default function Page() {
  const [promptTokens, setPromptTokens] = useState(18_400);
  const [completionTokens, setCompletionTokens] = useState(2_650);

  const used = promptTokens + completionTokens;
  const percent = Math.min(100, Math.round((used / WINDOW) * 100));
  const cost = useMemo(() => {
    const input = (promptTokens / 1_000_000) * 2.5;
    const output = (completionTokens / 1_000_000) * 10;
    return input + output;
  }, [promptTokens, completionTokens]);

  const tone = percent >= 85 ? "Near limit" : percent >= 60 ? "Healthy headroom" : "Plenty of room";

  return (
    <main className="min-vh-100 px-4 md:px-7 py-7 mx-auto" style={{ maxWidth: "40rem" }}>
      <header className="d-flex flex-wrap align-items-end justify-content-between gap-3 mb-5">
        <div>
          <p className="small fg-3 mb-1">Session meter</p>
          <h1 className="h2 mb-1" style={{ letterSpacing: "-0.04em" }}>
            Tokens and cost
          </h1>
          <p className="fg-3 mb-0">Context window for Flash 4 · {WINDOW.toLocaleString("en-US")} tokens</p>
        </div>
        <Badge variant="outline">{tone}</Badge>
      </header>

      <Card>
        <CardHeader>
          <CardTitle>Context used</CardTitle>
          <CardDescription>
            <span style={{ fontVariantNumeric: "tabular-nums" }}>
              {used.toLocaleString("en-US")} / {WINDOW.toLocaleString("en-US")}
            </span>
          </CardDescription>
        </CardHeader>
        <CardContent className="d-flex flex-column gap-4">
          <div>
            <Progress value={percent} aria-label="Context window usage" className="mb-2" />
            <p className="small fg-3 mb-0" style={{ fontVariantNumeric: "tabular-nums" }}>
              {percent}% of the window · {(WINDOW - used).toLocaleString("en-US")} remaining
            </p>
          </div>

          <Separator />

          <div className="d-flex flex-column gap-3">
            <div className="d-flex align-items-center justify-content-between gap-3">
              <div className="d-flex align-items-center gap-2">
                <Layers3 size={16} aria-hidden="true" className="fg-3" />
                <div>
                  <p className="mb-0 fw-medium">Prompt</p>
                  <p className="small fg-3 mb-0">System, history, attachments</p>
                </div>
              </div>
              <p className="mb-0 fw-medium" style={{ fontVariantNumeric: "tabular-nums" }}>
                {promptTokens.toLocaleString("en-US")}
              </p>
            </div>
            <div className="d-flex align-items-center justify-content-between gap-3">
              <div className="d-flex align-items-center gap-2">
                <Layers3 size={16} aria-hidden="true" className="fg-3" />
                <div>
                  <p className="mb-0 fw-medium">Completion</p>
                  <p className="small fg-3 mb-0">This turn&apos;s reply</p>
                </div>
              </div>
              <p className="mb-0 fw-medium" style={{ fontVariantNumeric: "tabular-nums" }}>
                {completionTokens.toLocaleString("en-US")}
              </p>
            </div>
            <div className="d-flex align-items-center justify-content-between gap-3">
              <div className="d-flex align-items-center gap-2">
                <Coins size={16} aria-hidden="true" className="fg-3" />
                <div>
                  <p className="mb-0 fw-medium">Estimated cost</p>
                  <p className="small fg-3 mb-0">Sample rates for the demo</p>
                </div>
              </div>
              <p className="mb-0 fw-medium" style={{ fontVariantNumeric: "tabular-nums" }}>
                ${cost.toFixed(4)}
              </p>
            </div>
          </div>

          <div className="d-flex flex-wrap gap-2">
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() => {
                setPromptTokens((value) => value + 4_000);
                setCompletionTokens((value) => value + 800);
              }}
            >
              Simulate next turn
            </Button>
            <Button
              type="button"
              size="sm"
              variant="ghost"
              onClick={() => {
                setPromptTokens(18_400);
                setCompletionTokens(2_650);
              }}
            >
              Reset
            </Button>
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
