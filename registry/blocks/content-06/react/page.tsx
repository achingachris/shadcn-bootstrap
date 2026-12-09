import { Col, Row } from "@/components/ui/grid";
import { Separator } from "@/components/ui/separator";

const sections = [
  {
    id: "acceptance",
    number: "1",
    title: "Acceptance of terms",
    body: "By using Acme you agree to these terms. If you use the product on behalf of a company, you confirm you can bind that company.",
  },
  {
    id: "accounts",
    number: "2",
    title: "Accounts",
    body: "You are responsible for the activity under your login. Keep credentials private. Notify us if you suspect misuse.",
  },
  {
    id: "content",
    number: "3",
    title: "Your content",
    body: "You keep ownership of the material you upload. You grant Acme a license to host and display it so the product can function.",
  },
  {
    id: "prohibited",
    number: "4",
    title: "Prohibited use",
    body: "Do not probe the service for vulnerabilities outside a disclosed program, scrape personal data, or use the product to send spam.",
  },
  {
    id: "termination",
    number: "5",
    title: "Termination",
    body: "Either party may end the agreement. We may suspend access when these terms are broken. You may export your data while the account is open.",
  },
  {
    id: "contact",
    number: "6",
    title: "Contact",
    body: "Questions about these terms go to legal@acme.com. We answer on business days.",
  },
];

export default function Page() {
  return (
    <section className="px-7 py-11">
      <div className="mx-auto" style={{ maxWidth: "64rem" }}>
        <header className="mb-7" style={{ maxWidth: "40rem" }}>
          <p className="fg-3 small mb-2">Effective May 1, 2026</p>
          <h1 className="h2 mb-3" style={{ letterSpacing: "-0.03em" }}>
            Terms of service
          </h1>
          <p className="mb-0">
            A short set of rules for using Acme. Numbered sections keep citations stable when counsel quotes a
            clause.
          </p>
        </header>

        <Row gutter={6}>
          <Col span={12} lg={4}>
            <nav
              aria-label="Contents"
              className="border p-4 lg:sticky-top"
              style={{ top: "1.5rem" }}
            >
              <p className="small fw-semibold text-uppercase fg-3 mb-3" style={{ letterSpacing: "0.06em" }}>
                Contents
              </p>
              <ol className="list-unstyled d-flex flex-column gap-2 mb-0">
                {sections.map((section) => (
                  <li key={section.id}>
                    <a href={`#${section.id}`} className="d-flex gap-2 text-decoration-none">
                      <span className="fg-3 font-tabular-nums">{section.number}.</span>
                      <span>{section.title}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </Col>
          <Col span={12} lg={8}>
            <div className="d-flex flex-column gap-5">
              {sections.map((section, index) => (
                <section key={section.id} id={section.id}>
                  <h2 className="h4 mb-3">
                    <span className="fg-3 me-2">{section.number}.</span>
                    {section.title}
                  </h2>
                  <p className="mb-0" style={{ maxWidth: "40rem" }}>
                    {section.body}
                  </p>
                  {index < sections.length - 1 ? <Separator className="mt-5" /> : null}
                </section>
              ))}
            </div>
          </Col>
        </Row>
      </div>
    </section>
  );
}
