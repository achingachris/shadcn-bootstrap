const entries = [
  { date: "May 2", kind: "New", title: "Guests", body: "Invite someone to a single project. They sign in, see that project, and nothing else." },
  { date: "Apr 18", kind: "Improved", title: "The Friday note", body: "It now lists what closed, not only what opened. You can still edit every sentence." },
  { date: "Mar 30", kind: "Fixed", title: "Reviews on a phone", body: "Approving a change no longer jumps the page back to the top." },
];

export default function Page() {
  return (
    <section className="px-7 py-11">
      <h2 className="visually-hidden">What changed in 2026</h2>
      <div className="d-flex flex-column">
        {entries.map((entry) => (
          <article key={entry.title} className="d-flex flex-column md:flex-row gap-3 md:gap-5 border-top py-4">
            <p className="mb-0" style={{ width: "7rem", flexShrink: 0, fontVariantNumeric: "tabular-nums", fontSize: "1.25rem" }}>
              {entry.date}
            </p>
            <div>
              <p className="fg-3 small mb-1">{entry.kind}</p>
              <h3 className="h4 mb-2">{entry.title}</h3>
              <p className="mb-0" style={{ maxWidth: "36rem" }}>
                {entry.body}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
