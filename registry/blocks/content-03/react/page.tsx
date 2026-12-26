import { AlertTriangle, Info, Lightbulb, OctagonAlert } from "lucide-react";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Typography, TypographyMuted } from "@/components/ui/typography";

const callouts = [
  {
    key: "note",
    title: "Note",
    theme: "theme-info",
    icon: Info,
    body: "This section summarizes the default path. Skip it if you already finished the quickstart.",
  },
  {
    key: "tip",
    title: "Tip",
    theme: "theme-success",
    icon: Lightbulb,
    body: "Pin the preview beside the source file. Catching a missing label is faster than a full rebuild.",
  },
  {
    key: "warning",
    title: "Warning",
    theme: "theme-warning",
    icon: AlertTriangle,
    body: "Changing the token file rebuilds every theme. Confirm light and dark before you merge.",
  },
  {
    key: "danger",
    title: "Danger",
    theme: "theme-danger",
    icon: OctagonAlert,
    body: "Do not publish with a placeholder API key in the client bundle. Rotate any key that was committed.",
  },
] as const;

export default function Page() {
  return (
    <main className="px-7 py-11">
      <div className="mx-auto d-flex flex-column gap-5" style={{ maxWidth: "40rem" }}>
        <header>
          <h1 className="h2 mb-2" style={{ letterSpacing: "-0.03em" }}>
            Callouts in running docs
          </h1>
          <TypographyMuted className="mb-0">
            Four tones, one structure: a title, a short body, and an icon that matches the severity.
          </TypographyMuted>
        </header>

        <Typography asChild>
          <div>
            <p>
              Place a callout where the reader is about to take an irreversible step, or where a side path
              would otherwise get buried in a paragraph. Keep the body to two sentences.
            </p>
          </div>
        </Typography>

        <div className="d-flex flex-column gap-3">
          {callouts.map((callout) => {
            const Icon = callout.icon;
            return (
              <Alert key={callout.key} className={`d-flex gap-3 ${callout.theme}`}>
                <Icon size={18} className="flex-shrink-0 mt-1" aria-hidden="true" />
                <div className="min-w-0 fg-body">
                  <AlertTitle>{callout.title}</AlertTitle>
                  <AlertDescription className="fg-body">{callout.body}</AlertDescription>
                </div>
              </Alert>
            );
          })}
        </div>
      </div>
    </main>
  );
}
