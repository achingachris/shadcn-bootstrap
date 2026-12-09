import { ShieldCheck } from "lucide-react";

const marks = [
  ["SOC 2 Type II", "Reviewed every year"],
  ["ISO 27001", "The security program"],
  ["GDPR", "You pick the region"],
  ["SSO", "SAML and OIDC"],
];

export default function Page() {
  return (
    <section className="px-7 py-11">
      <h2 className="mb-2" style={{ letterSpacing: "-0.03em" }}>
        The reviews we keep current
      </h2>
      <p className="fg-3 mb-4" style={{ maxWidth: "32rem" }}>
        Each mark is a practice, not a sticker. The line under the name is the part a buyer can use.
      </p>
      <ul className="d-flex flex-wrap gap-4 md:gap-5 list-unstyled mb-0">
        {marks.map(([name, detail]) => (
          <li key={name} className="d-flex align-items-start gap-2" style={{ minWidth: "12rem" }}>
            <ShieldCheck size={18} className="mt-1 flex-shrink-0" aria-hidden="true" />
            <span>
              <span className="d-block fw-medium">{name}</span>
              <span className="d-block fg-3 small">{detail}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
