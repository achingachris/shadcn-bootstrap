"use client";

import { useState } from "react";
import { CheckCircle2, CircleAlert, RefreshCw } from "lucide-react";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";

type Outcome = "success" | "failure";

export default function Page() {
  const [outcome, setOutcome] = useState<Outcome>("success");
  const [retrying, setRetrying] = useState(false);

  const retry = () => {
    setRetrying(true);
    window.setTimeout(() => {
      setRetrying(false);
      setOutcome("success");
    }, 900);
  };

  return (
    <main className="min-vh-100 d-flex align-items-center justify-content-center p-4 md:p-7">
      <section className="w-100 d-flex flex-column gap-4" style={{ maxWidth: "26rem" }}>
        <div className="d-flex flex-wrap gap-2" role="group" aria-label="Preview outcome">
          <Button
            type="button"
            size="sm"
            variant={outcome === "success" ? "secondary" : "outline"}
            aria-pressed={outcome === "success"}
            onClick={() => setOutcome("success")}
          >
            Success
          </Button>
          <Button
            type="button"
            size="sm"
            variant={outcome === "failure" ? "secondary" : "outline"}
            aria-pressed={outcome === "failure"}
            onClick={() => setOutcome("failure")}
          >
            Failure
          </Button>
        </div>

        {outcome === "success" ? (
          <div className="text-center d-flex flex-column align-items-center gap-3 py-4">
            <CheckCircle2 size={40} className="fg-success" aria-hidden="true" />
            <div>
              <h1 className="h3 mb-2" style={{ letterSpacing: "-0.03em" }}>
                Payment received
              </h1>
              <p className="fg-3 mb-0">
                $248.00 charged to Visa ···9021. A receipt is on its way to billing@northwind.test.
              </p>
            </div>
            <p className="fw-semibold mb-0" style={{ fontVariantNumeric: "tabular-nums" }}>
              Ref TX-9910-44
            </p>
            <div className="d-flex flex-wrap justify-content-center gap-2 pt-2">
              <Button asChild>
                <a href="#">Back to invoices</a>
              </Button>
              <Button type="button" variant="outline">
                Download receipt
              </Button>
            </div>
          </div>
        ) : (
          <div className="d-flex flex-column gap-4 py-2">
            <div className="text-center d-flex flex-column align-items-center gap-3">
              <CircleAlert size={40} className="fg-danger" aria-hidden="true" />
              <div>
                <h1 className="h3 mb-2" style={{ letterSpacing: "-0.03em" }}>
                  Payment failed
                </h1>
                <p className="fg-3 mb-0">
                  The bank declined this charge. No funds were taken. You can retry with the same card or pick another method.
                </p>
              </div>
            </div>

            <Alert variant="destructive">
              <AlertTitle>Decline code 05</AlertTitle>
              <AlertDescription>Do not honor. Ask the cardholder to contact their issuer, or try again.</AlertDescription>
            </Alert>

            <div className="d-flex flex-wrap gap-2">
              <Button type="button" onClick={retry} disabled={retrying}>
                <RefreshCw size={14} aria-hidden="true" />
                {retrying ? "Retrying…" : "Retry payment"}
              </Button>
              <Button type="button" variant="outline">
                Change method
              </Button>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
