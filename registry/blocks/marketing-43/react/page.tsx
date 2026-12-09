import { Image } from "@/components/ui/image";
const projects = [
  ["Harbor site", "2026", "A marketing site with one job: book a conversation.", "16 / 9"],
  ["Fieldnote app", "2025", "The letter, and the archive behind it.", "4 / 3"],
  ["Parcel tracking", "2025", "A status page a customer can read without an account.", "1 / 1"],
];

export default function Page() {
  return (
    <section className="px-7 py-11">
      <h2 className="mb-4" style={{ letterSpacing: "-0.03em" }}>
        Recent work
      </h2>
      <div className="d-flex flex-column gap-5">
        {projects.map(([title, year, body, ratio], index) => (
          <a key={title} href="#" className="text-decoration-none fg-body" style={{ cursor: "pointer" }}>
            <Image fluid src="/placeholder.svg" alt="" className="w-100 object-fit-cover bg-1 mb-3" style={{ aspectRatio: ratio, maxHeight: index === 0 ? "28rem" : "16rem" }} />
            <span className="d-flex justify-content-between gap-3">
              <span className="h4 mb-0">{title}</span>
              <span className="fg-3">{year}</span>
            </span>
            <span className="d-block mt-1" style={{ maxWidth: "32rem" }}>
              {body}
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
