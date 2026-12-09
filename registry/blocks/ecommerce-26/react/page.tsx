import { Badge } from "@/components/ui/badge";
import { Stepper, StepperDescription, StepperIndicator, StepperItem, StepperTitle } from "@/components/ui/stepper";

const events = [
  { step: 1, title: "Order placed", description: "Mar 9 · 10:14am" },
  { step: 2, title: "Packed", description: "Mar 9 · 4:02pm" },
  { step: 3, title: "In transit", description: "Mar 10 · Left the Nairobi hub" },
  { step: 4, title: "Out for delivery", description: "Expected Mar 12" },
  { step: 5, title: "Delivered", description: "Pending" },
];

export default function Page() {
  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style={{ maxWidth: "36rem" }}>
      <header className="border-bottom pb-4 d-flex flex-wrap align-items-start justify-content-between gap-3">
        <div>
          <p className="fg-3 small mb-1">Tracking DHL 1Z999AA10123456784</p>
          <h1 className="h3 mb-0" style={{ letterSpacing: "-0.03em" }}>
            Shipment ACM-48291
          </h1>
        </div>
        <Badge variant="secondary">In transit</Badge>
      </header>

      <p className="mb-0">Estimated delivery Wednesday, Mar 12.</p>

      <Stepper value={3} orientation="vertical">
        {events.map((event) => (
          <StepperItem key={event.step} step={event.step}>
            <StepperIndicator />
            <div>
              <StepperTitle>{event.title}</StepperTitle>
              <StepperDescription>{event.description}</StepperDescription>
            </div>
          </StepperItem>
        ))}
      </Stepper>
    </main>
  );
}
