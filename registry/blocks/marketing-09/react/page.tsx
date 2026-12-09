import { Code, Layers, Monitor, Shield, Sparkles, Zap } from "lucide-react";

const features = [
  { icon: Sparkles, title: "Shared drafts", body: "A project starts as a note. Anyone on the team can pick it up." },
  { icon: Zap, title: "A faster review", body: "Comments sit on the work, so the thread does not leave the page." },
  { icon: Shield, title: "Private by default", body: "A project is visible to the team that owns it, and no one else." },
  { icon: Layers, title: "One workspace", body: "Notes, files, and the decision live in the same place." },
  { icon: Code, title: "An API", body: "Read a project from the tools you already run." },
  { icon: Monitor, title: "Every screen", body: "The board, the note, and the review use one layout." },
];

export default function Page() {
  return (
    <section className="px-7 py-11">
      <div className="d-flex flex-column lg:flex-row justify-content-between gap-4 mb-5">
        <h2 className="mb-0" style={{ maxWidth: "16rem", letterSpacing: "-0.03em" }}>
          On the first day
        </h2>
        <p className="fg-3 mb-0" style={{ maxWidth: "22rem" }}>
          Six things you can use before lunch. Nothing here is a setting you have to find.
        </p>
      </div>
      <div className="d-grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {features.map((feature, index) => (
          <article key={feature.title} className="d-flex flex-column gap-3 border-top py-4 pe-4">
            <div className="d-flex align-items-center justify-content-between">
              <feature.icon size={18} aria-hidden="true" />
              <span className="fg-3 small" style={{ fontVariantNumeric: "tabular-nums" }}>
                0{index + 1}
              </span>
            </div>
            <h3 className="h5 mb-0">{feature.title}</h3>
            <p className="fg-3 mb-0">{feature.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
