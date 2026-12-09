import { Check } from "lucide-react";

import { Button } from "@/components/ui/button";

const items = ["Unlimited projects", "Guests on a single project", "The Friday note", "SSO", "Weekday email"];

export default function Page() {
  return (
    <section className="px-7 py-11">
      <div className="d-flex flex-column lg:flex-row align-items-start justify-content-between gap-5 border-top border-bottom py-5">
        <div>
          <p className="fg-3 small mb-2">One plan</p>
          <p className="mb-1 fw-semibold" style={{ fontSize: "clamp(3rem, 6vw, 4.5rem)", letterSpacing: "-0.06em", lineHeight: 0.9 }}>
            $12
          </p>
          <p className="fg-3 mb-4">per person, each month</p>
          <Button>Start a team</Button>
        </div>
        <ul className="d-flex flex-column gap-3 list-unstyled mb-0" style={{ minWidth: "min(100%, 22rem)" }}>
          {items.map((item) => (
            <li key={item} className="d-flex align-items-center gap-2 border-bottom pb-3">
              <Check size={16} aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
