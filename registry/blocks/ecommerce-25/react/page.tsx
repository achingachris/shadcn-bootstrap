import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Col, Row } from "@/components/ui/grid";
import { Separator } from "@/components/ui/separator";
import { Image } from "@/components/ui/image";

const items = [
  { id: "1", name: "Linen overshirt", meta: "Sand · M", price: "$128.00" },
  { id: "2", name: "Canvas tote", meta: "Natural", price: "$42.00" },
];

export default function Page() {
  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-5" style={{ maxWidth: "56rem" }}>
      <header className="d-flex flex-wrap align-items-start justify-content-between gap-3 border-bottom pb-4">
        <div>
          <p className="fg-3 small mb-1">Placed Mar 9, 2026</p>
          <h1 className="h2 mb-2" style={{ letterSpacing: "-0.04em" }}>
            Order ACM-48291
          </h1>
          <Badge variant="secondary">Shipped</Badge>
        </div>
        <div className="d-flex flex-wrap gap-2">
          <Button asChild variant="outline" size="sm">
            <a href="#">Track shipment</a>
          </Button>
          <Button asChild variant="outline" size="sm">
            <a href="#">Download receipt</a>
          </Button>
        </div>
      </header>

      <section className="d-flex flex-column gap-3">
        <h2 className="h5 mb-0">Items</h2>
        {items.map((item) => (
          <div key={item.id} className="d-flex gap-3">
            <div className="ratio-1x1 position-relative overflow-hidden d-block border flex-shrink-0" style={{ inlineSize: "4.5rem" }}>
              <Image src="/placeholder.svg" alt="" className="object-fit-cover position-absolute top-0 start-0 w-100 h-100" />
            </div>
            <div className="flex-grow-1 min-w-0">
              <p className="mb-0 fw-medium">{item.name}</p>
              <p className="fg-3 small mb-0">{item.meta}</p>
            </div>
            <p className="mb-0" style={{ fontVariantNumeric: "tabular-nums" }}>
              {item.price}
            </p>
          </div>
        ))}
      </section>

      <Separator />

      <Row gutter={5}>
        <Col span={12} md={4}>
          <h2 className="h6 mb-2">Shipping address</h2>
          <p className="mb-0">
            Amina Okonkwo
            <br />
            14 Moi Avenue
            <br />
            Nairobi
          </p>
        </Col>
        <Col span={12} md={4}>
          <h2 className="h6 mb-2">Billing address</h2>
          <p className="mb-0">Same as shipping</p>
        </Col>
        <Col span={12} md={4}>
          <h2 className="h6 mb-2">Payment</h2>
          <p className="mb-0">
            Visa ending 4242
            <br />
            Charged $194.00
          </p>
        </Col>
      </Row>

      <Separator />

      <div className="d-flex flex-column gap-2 ms-md-auto" style={{ maxInlineSize: "16rem", fontVariantNumeric: "tabular-nums" }}>
        <div className="d-flex justify-content-between">
          <span className="fg-3">Subtotal</span>
          <span>$170.00</span>
        </div>
        <div className="d-flex justify-content-between">
          <span className="fg-3">Shipping</span>
          <span>$12.00</span>
        </div>
        <div className="d-flex justify-content-between">
          <span className="fg-3">Tax</span>
          <span>$12.00</span>
        </div>
        <div className="d-flex justify-content-between fw-medium">
          <span>Total</span>
          <span>$194.00</span>
        </div>
      </div>
    </main>
  );
}
