import { ArrowLeft, ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";

const links = [
  ["Projects", "Return to your active briefs and reviews."],
  ["Documentation", "Read guides for tokens, layouts, and APIs."],
  ["Service status", "Check real-time availability across regions."],
];

export default function Page() {
  return (
    <main className="min-vh-100 d-flex align-items-center justify-content-center p-7 md:p-11">
      <section className="w-100 d-flex flex-column gap-5" style={{ maxWidth: "46rem" }}>
        <p
          className="mb-0 fw-semibold"
          style={{
            fontSize: "clamp(4.5rem, 14vw, 8.5rem)",
            letterSpacing: "-0.06em",
            lineHeight: 0.88,
            fontVariantNumeric: "tabular-nums",
          }}
        >
          404
        </p>

        <div style={{ maxWidth: "32rem" }}>
          <h1 className="h2 mb-2" style={{ letterSpacing: "-0.04em" }}>
            This page does not exist.
          </h1>
          <p className="fg-3 mb-0">
            The link may have moved, expired, or never existed. Pick a destination below or return to the workspace.
          </p>
        </div>

        <div className="d-flex flex-wrap gap-2">
          <Button asChild>
            <a href="#">
              <ArrowLeft size={15} aria-hidden="true" />
              Back to workspace
            </a>
          </Button>
          <Button variant="outline" asChild>
            <a href="#">Contact support</a>
          </Button>
        </div>

        <ul className="list-unstyled mb-0">
          {links.map(([title, note]) => (
            <li key={title} className="border-top">
              <a href="#" className="py-3 d-flex align-items-center justify-content-between gap-3 text-decoration-none fg-body">
                <div>
                  <span className="fw-medium d-block">{title}</span>
                  <span className="fg-3 small">{note}</span>
                </div>
                <ArrowRight size={15} className="fg-3 flex-shrink-0" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
