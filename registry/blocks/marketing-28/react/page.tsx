import { Button } from "@/components/ui/button";
import { Image } from "@/components/ui/image";

export default function Page() {
  return (
    <section className="d-grid" style={{ gridTemplateColumns: "1fr" }}>
      <div className="d-grid lg:grid-cols-2">
        <Image fluid src="/placeholder.svg" alt="A sample project with three open tasks" className="w-100 h-100 object-fit-cover bg-1" style={{ minHeight: "18rem" }} />
        <div className="d-flex flex-column align-items-start justify-content-center gap-3 p-5" style={{ background: "var(--muted)" }}>
          <h2 className="mb-0" style={{ letterSpacing: "-0.03em" }}>
            See a project before you make one
          </h2>
          <p className="mb-0" style={{ maxWidth: "26rem" }}>
            The sample is the redesign we use ourselves. Open it, click around, and leave when you have seen enough.
          </p>
          <Button>Open the sample</Button>
        </div>
      </div>
    </section>
  );
}
