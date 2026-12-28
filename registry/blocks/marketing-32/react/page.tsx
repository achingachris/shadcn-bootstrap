import { Button } from "@/components/ui/button";
import { Col, Row } from "@/components/ui/grid";

export default function Page() {
  return (
    <section className="px-7 py-11">
      <Row gutter={5} className="align-items-center">
        <Col span={12} lg={6}>
          <h2 className="mb-3" style={{ fontSize: "clamp(2rem, 4vw, 3rem)", letterSpacing: "-0.04em" }}>
            Approve it from the phone.
          </h2>
          <p className="mb-4" style={{ maxWidth: "26rem" }}>
            The project on the desk stays in step. The review is the same screen, smaller.
          </p>
          <div className="d-flex flex-column gap-2" style={{ maxWidth: "16rem" }}>
            <Button asChild>
              <a href="#">Download on the App Store</a>
            </Button>
            <Button variant="outline" asChild>
              <a href="#">Get it on Google Play</a>
            </Button>
          </div>
        </Col>
        <Col span={12} lg={6} className="d-flex lg:justify-content-end">
          <div className="border p-3" style={{ width: "16rem", borderRadius: "2rem", background: "var(--foreground)", color: "var(--background)" }}>
            <div className="d-flex flex-column gap-3 p-3" style={{ minHeight: "22rem", borderRadius: "1.4rem", background: "var(--background)", color: "var(--foreground)" }}>
              <p className="small mb-0" style={{ opacity: 0.6 }}>
                Waiting on you
              </p>
              <p className="h5 mb-0">Approve the homepage</p>
              <p className="small mb-0">Website redesign · Northwind</p>
              <div className="mt-auto d-flex gap-2">
                <Button size="sm" className="flex-grow-1" asChild>
                  <span>Approve</span>
                </Button>
                <Button size="sm" variant="outline" className="flex-grow-1" asChild>
                  <span>Later</span>
                </Button>
              </div>
            </div>
          </div>
        </Col>
      </Row>
    </section>
  );
}
