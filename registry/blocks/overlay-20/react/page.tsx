"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldLabel } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";

import styles from "./page.module.css";

export default function Page() {
  const [open, setOpen] = useState(true);
  const [score, setScore] = useState<number | null>(null);
  const [note, setNote] = useState("");
  const [done, setDone] = useState(false);

  return (
    <main className="min-vh-100 px-7 py-9">
      <div className="mx-auto" style={{ maxWidth: "44rem" }}>
        <p className="fg-3 small mb-2">Home</p>
        <h1 className="h3 mb-2" style={{ letterSpacing: "-0.03em" }}>
          Good afternoon, Amina
        </h1>
        <p className="fg-3 mb-5">Three projects need review. The NPS card docks in the corner.</p>
        <ul className="list-unstyled border-top mb-0">
          {["Billing export", "Timezone patch", "Onboarding copy"].map((item) => (
            <li key={item} className="border-bottom py-3">
              {item}
            </li>
          ))}
        </ul>
      </div>

      {open ? (
        <div className={styles.prompt}>
          <Card>
            <CardHeader>
              <CardTitle>{done ? "Thank you" : "How likely are you to recommend us?"}</CardTitle>
              <CardDescription>
                {done
                  ? "Your score helps us prioritize the next quarter."
                  : "0 is not likely. 10 is extremely likely."}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {done ? (
                <Button size="sm" variant="outline" onClick={() => setOpen(false)}>
                  Close
                </Button>
              ) : (
                <form
                  className="d-flex flex-column gap-4"
                  onSubmit={(event) => {
                    event.preventDefault();
                    if (score == null) return;
                    setDone(true);
                  }}
                >
                  <div className={styles.scoreGrid} role="radiogroup" aria-label="NPS score">
                    {Array.from({ length: 11 }, (_, value) => (
                      <Button
                        key={value}
                        type="button"
                        size="sm"
                        variant={score === value ? "default" : "outline"}
                        aria-checked={score === value}
                        role="radio"
                        onClick={() => setScore(value)}
                      >
                        {value}
                      </Button>
                    ))}
                  </div>
                  {score != null ? (
                    <Field>
                      <FieldLabel htmlFor="nps-follow-up">
                        {score >= 9 ? "What is working well?" : "What should we improve?"}
                      </FieldLabel>
                      <Textarea
                        id="nps-follow-up"
                        rows={3}
                        value={note}
                        onChange={(event) => setNote(event.target.value)}
                        placeholder="One concrete example helps"
                      />
                    </Field>
                  ) : null}
                  <div className="d-flex flex-wrap gap-2">
                    <Button type="submit" size="sm" disabled={score == null}>
                      Submit
                    </Button>
                    <Button type="button" size="sm" variant="ghost" onClick={() => setOpen(false)}>
                      Not now
                    </Button>
                  </div>
                </form>
              )}
            </CardContent>
          </Card>
        </div>
      ) : (
        <div className="position-fixed bottom-0 end-0 m-4">
          <Button
            size="sm"
            variant="outline"
            onClick={() => {
              setOpen(true);
              setDone(false);
              setScore(null);
              setNote("");
            }}
          >
            Show NPS prompt
          </Button>
        </div>
      )}
    </main>
  );
}
