const posts = [
  ["May 2, 2026", "How a review should end", "A thread that never closes is a meeting with no agenda."],
  ["Apr 18, 2026", "The Friday note", "What belongs in it, and the three things we stopped including."],
  ["Mar 30, 2026", "Guests", "One project is a kindness. The rest of the workspace is not theirs."],
];

export default function Page() {
  const [first, ...rest] = posts;

  return (
    <section className="px-7 py-11">
      <h2 className="mb-4" style={{ letterSpacing: "-0.03em" }}>
        Journal
      </h2>
      <a href="#" className="d-block text-decoration-none fg-body border-top pt-4 mb-4" style={{ cursor: "pointer" }}>
        <p className="fg-3 small mb-2">{first[0]}</p>
        <p className="mb-2" style={{ fontSize: "clamp(1.75rem, 3vw, 2.5rem)", letterSpacing: "-0.04em", lineHeight: 1.1 }}>
          {first[1]}
        </p>
        <p className="mb-0" style={{ maxWidth: "32rem" }}>
          {first[2]}
        </p>
      </a>
      <div className="d-grid grid-cols-1 md:grid-cols-2 border-top">
        {rest.map(([date, title, body]) => (
          <a key={title} href="#" className="d-block text-decoration-none fg-body py-4 pe-4 border-bottom" style={{ cursor: "pointer" }}>
            <p className="fg-3 small mb-2">{date}</p>
            <p className="h5 mb-2">{title}</p>
            <p className="mb-0">{body}</p>
          </a>
        ))}
      </div>
    </section>
  );
}
