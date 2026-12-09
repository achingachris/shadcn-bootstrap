import { ArrowRight } from "lucide-react";

const jobs = [
  ["Product designer", "Design", "Nairobi", "Full time"],
  ["Support", "Company", "Remote", "Full time"],
  ["Backend engineer", "Engineering", "Nairobi", "Full time"],
  ["Writer", "Editorial", "Remote", "Contract"],
];

export default function Page() {
  return (
    <section className="px-7 py-11">
      <h2 className="mb-4" style={{ letterSpacing: "-0.03em" }}>
        Open roles
      </h2>
      <ul className="list-unstyled mb-0">
        {jobs.map(([title, team, place, kind]) => (
          <li key={title} className="border-top">
            <a href="#" className="d-flex flex-wrap align-items-baseline justify-content-between gap-3 py-4 text-decoration-none fg-body" style={{ cursor: "pointer" }}>
              <span className="h4 mb-0">{title}</span>
              <span className="d-flex align-items-center gap-3 fg-3">
                {team}
                <span aria-hidden="true">/</span>
                {place}
                <span aria-hidden="true">/</span>
                {kind}
                <ArrowRight size={16} aria-hidden="true" />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
