import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Image } from "@/components/ui/image";

const lines = [
  { id: "1", name: "Linen overshirt", meta: "Sand · M", price: 128 },
  { id: "2", name: "Canvas tote", meta: "Natural", price: 42 },
];

function formatPrice(value: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);
}

export default function Page() {
  const subtotal = lines.reduce((sum, line) => sum + line.price, 0);
  const shipping = 12;
  const tax = Math.round(subtotal * 0.08 * 100) / 100;
  const total = subtotal + shipping + tax;

  return (
    <main className="p-4 md:p-7 mx-auto" style={{ maxWidth: "26rem" }}>
      <aside className="border p-4 d-flex flex-column gap-3">
        <h1 className="h5 mb-0">Order summary</h1>
        <ul className="list-unstyled d-flex flex-column gap-3 mb-0">
          {lines.map((line) => (
            <li key={line.id} className="d-flex gap-3">
              <div className="ratio-1x1 position-relative overflow-hidden d-block border flex-shrink-0" style={{ inlineSize: "3.5rem" }}>
                <Image src="/placeholder.svg" alt="" className="object-fit-cover position-absolute top-0 start-0 w-100 h-100" />
              </div>
              <div className="flex-grow-1 min-w-0">
                <p className="mb-0 small fw-medium text-truncate">{line.name}</p>
                <p className="fg-3 small mb-0">{line.meta}</p>
              </div>
              <p className="small mb-0" style={{ fontVariantNumeric: "tabular-nums" }}>
                {formatPrice(line.price)}
              </p>
            </li>
          ))}
        </ul>
        <Separator />
        <div className="d-flex flex-column gap-2" style={{ fontVariantNumeric: "tabular-nums" }}>
          <div className="d-flex justify-content-between">
            <span className="fg-3">Subtotal</span>
            <span>{formatPrice(subtotal)}</span>
          </div>
          <div className="d-flex justify-content-between">
            <span className="fg-3">Shipping</span>
            <span>{formatPrice(shipping)}</span>
          </div>
          <div className="d-flex justify-content-between">
            <span className="fg-3">Tax</span>
            <span>{formatPrice(tax)}</span>
          </div>
        </div>
        <Separator />
        <div className="d-flex justify-content-between fw-medium" style={{ fontVariantNumeric: "tabular-nums" }}>
          <span>Total</span>
          <span>{formatPrice(total)}</span>
        </div>
        <Button asChild>
          <a href="#">Place order</a>
        </Button>
      </aside>
    </main>
  );
}
