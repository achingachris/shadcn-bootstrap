import { Check } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

const nextSteps = [
  "Watch for a confirmation email at amina@example.com",
  "We pack the order within one business day",
  "Tracking appears here once the carrier scans the parcel",
];

export default function Page() {
  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style={{ maxWidth: "36rem" }}>
      <div className="d-flex align-items-center gap-3">
        <span
          className="d-inline-flex align-items-center justify-content-center border rounded-circle"
          style={{ inlineSize: "2.5rem", blockSize: "2.5rem" }}
          aria-hidden="true"
        >
          <Check size={18} />
        </span>
        <div>
          <p className="fg-3 small mb-0">Order #ACM-48291</p>
          <h1 className="h3 mb-0" style={{ letterSpacing: "-0.03em" }}>
            Thank you, Amina
          </h1>
        </div>
      </div>

      <p className="mb-0">Your payment went through. We are preparing the shipment to Nairobi.</p>

      <div className="border p-4 d-flex flex-column gap-3">
        <h2 className="h6 mb-0">What happens next</h2>
        <ol className="mb-0 ps-3 d-flex flex-column gap-2">
          {nextSteps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </div>

      <Separator />

      <div className="d-flex flex-wrap gap-2">
        <Button asChild>
          <a href="#">View order</a>
        </Button>
        <Button asChild variant="outline">
          <a href="#">Continue shopping</a>
        </Button>
      </div>
    </main>
  );
}
