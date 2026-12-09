import { Col, Row } from "@/components/ui/grid";

export default function Page() {
  return (
    <section className="px-7 py-11">
      <p className="fg-3 small mb-3">Northwind</p>
      <Row gutter={5} className="align-items-end">
        <Col span={12} lg={5}>
          <p className="mb-2 fw-semibold" style={{ fontSize: "clamp(4rem, 10vw, 7rem)", letterSpacing: "-0.07em", lineHeight: 0.85 }}>
            40%
          </p>
          <p className="mb-0 h4">less time in review</p>
        </Col>
        <Col span={12} lg={7}>
          <h2 className="mb-3" style={{ fontSize: "clamp(1.75rem, 3vw, 2.25rem)", letterSpacing: "-0.03em" }}>
            The Monday meeting ended.
          </h2>
          <p className="mb-3">Northwind put the brief, the comments, and the approval on one page. The deck they rebuilt every Thursday went away.</p>
          <p className="fg-3 mb-4">One meeting removed each week. Three days from brief to ship.</p>
          <a href="#" className="fw-medium" style={{ cursor: "pointer" }}>
            Read the study
          </a>
        </Col>
      </Row>
    </section>
  );
}
