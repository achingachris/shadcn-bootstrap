"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Slider } from "@/components/ui/slider";
import { Textarea } from "@/components/ui/textarea";

const total = 4;

export default function Page() {
  const [step, setStep] = useState(1);
  const [role, setRole] = useState("");
  const [topics, setTopics] = useState<string[]>([]);
  const [score, setScore] = useState(7);
  const [note, setNote] = useState("");
  const [done, setDone] = useState(false);

  const toggleTopic = (id: string) =>
    setTopics((prev) => (prev.includes(id) ? prev.filter((t) => t !== id) : [...prev, id]));

  if (done) {
    return (
      <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-3" style={{ maxWidth: "28rem" }}>
        <h1 className="h3 mb-0" style={{ letterSpacing: "-0.03em" }}>
          Thanks
        </h1>
        <p className="fg-3 mb-0">Your answers help us shape the next release.</p>
        <Button type="button" variant="outline" className="align-self-start" onClick={() => { setDone(false); setStep(1); }}>
          Retake survey
        </Button>
      </main>
    );
  }

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style={{ maxWidth: "28rem" }}>
      <header className="d-flex flex-column gap-2">
        <div className="d-flex justify-content-between small fg-3">
          <span>Product feedback</span>
          <span>
            Step {step} of {total}
          </span>
        </div>
        <Progress value={(step / total) * 100} aria-label="Survey progress" />
        <h1 className="h3 mb-0" style={{ letterSpacing: "-0.03em" }}>
          {step === 1 && "Who are you?"}
          {step === 2 && "What do you use?"}
          {step === 3 && "How would you rate us?"}
          {step === 4 && "Anything else?"}
        </h1>
      </header>

      {step === 1 ? (
        <RadioGroup value={role} onValueChange={setRole} aria-label="Role" className="d-flex flex-column gap-2">
          {["Designer", "Engineer", "Founder", "Other"].map((option) => (
            <label
              key={option}
              className="d-flex align-items-center gap-3 border p-3 mb-0"
              style={{ borderRadius: "var(--radius)", cursor: "pointer" }}
            >
              <RadioGroupItem value={option} id={`role-${option}`} />
              <span>{option}</span>
            </label>
          ))}
        </RadioGroup>
      ) : null}

      {step === 2 ? (
        <FieldGroup>
          {["Dashboard", "Forms", "Charts", "Blocks"].map((topic) => (
            <Field key={topic} orientation="horizontal" className="align-items-center gap-3">
              <Checkbox
                id={`topic-${topic}`}
                checked={topics.includes(topic)}
                onCheckedChange={() => toggleTopic(topic)}
              />
              <FieldLabel htmlFor={`topic-${topic}`} className="mb-0">
                {topic}
              </FieldLabel>
            </Field>
          ))}
        </FieldGroup>
      ) : null}

      {step === 3 ? (
        <Field>
          <FieldLabel htmlFor="nps">Likelihood to recommend: {score}</FieldLabel>
          <Slider id="nps" min={0} max={10} step={1} value={score} onValueChange={setScore} />
          <div className="d-flex justify-content-between small fg-3">
            <span>Not likely</span>
            <span>Very likely</span>
          </div>
        </Field>
      ) : null}

      {step === 4 ? (
        <Field>
          <FieldLabel htmlFor="open">Open feedback</FieldLabel>
          <Textarea
            id="open"
            rows={5}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="What should we improve next?"
          />
        </Field>
      ) : null}

      <div className="d-flex justify-content-between gap-2">
        <Button
          type="button"
          variant="outline"
          disabled={step === 1}
          onClick={() => setStep((s) => Math.max(1, s - 1))}
        >
          Back
        </Button>
        <Button
          type="button"
          disabled={step === 1 && !role}
          onClick={() => {
            if (step === total) setDone(true);
            else setStep((s) => s + 1);
          }}
        >
          {step === total ? "Submit" : "Continue"}
        </Button>
      </div>
    </main>
  );
}
