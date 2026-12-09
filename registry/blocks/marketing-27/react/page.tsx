import { Button } from "@/components/ui/button";

export default function Page() {
  return (
    <section className="d-flex flex-column lg:flex-row align-items-start justify-content-between gap-4 px-7 py-11 border-top border-bottom">
      <div style={{ maxWidth: "28rem" }}>
        <h2 className="h3 mb-2">Bring the team when the first project is real</h2>
        <p className="mb-0">Starter is free for three people. The team plan is twelve dollars a person, and guests stay on one project.</p>
      </div>
      <div className="d-flex flex-wrap gap-2">
        <Button>Start a team</Button>
        <Button variant="outline">Read the docs</Button>
      </div>
    </section>
  );
}
