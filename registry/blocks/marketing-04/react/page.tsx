import { Star } from "lucide-react";

import { Col, Row } from "@/components/ui/grid";

const quotes = [
  ["We stopped keeping the plan in three tools. The review happens where the work is.", "Amina Okonkwo", "Product, Northwind"],
  ["The weekly note replaced a meeting. My team got the hour back.", "Jordan Kim", "Design, Lumen"],
  ["I can see what shipped without asking. That is the whole product, for me.", "Mei Lin", "Engineering, Harbor"],
];

export default function Page() {
  return (
    <section className="px-7 py-11">
      <h2 className="mb-5" style={{ fontSize: "clamp(1.75rem, 3vw, 2.25rem)", letterSpacing: "-0.03em" }}>
        After the first month
      </h2>
      <Row gutter={5}>
        {quotes.map(([text, name, role]) => (
          <Col key={name} span={12} lg={4}>
            <figure className="d-flex flex-column gap-4 h-100 border-top pt-4 mb-0">
              <div className="d-flex gap-1" role="img" aria-label="5 out of 5">
                {Array.from({ length: 5 }, (_, index) => (
                  <Star key={index} size={14} fill="currentColor" aria-hidden="true" />
                ))}
              </div>
              <blockquote className="mb-0" style={{ fontSize: "1.125rem", lineHeight: 1.45 }}>
                {text}
              </blockquote>
              <figcaption className="mt-auto">
                <span className="d-block fw-medium">{name}</span>
                <span className="d-block fg-3 small">{role}</span>
              </figcaption>
            </figure>
          </Col>
        ))}
      </Row>
    </section>
  );
}
