const posts = [
  ["The Friday note", "Apr 18, 2026"],
  ["Guests, and what they should not see", "Mar 30, 2026"],
  ["A quieter homepage", "Mar 2, 2026"],
];

export default function Page() {
  return (
    <section className="px-7 py-11">
      <h2 className="visually-hidden">Keep reading</h2>
      <ul className="list-unstyled mb-0">
        {posts.map(([title, date]) => (
          <li key={title} className="border-top">
            <a href="#" className="d-flex flex-wrap justify-content-between gap-2 py-3 text-decoration-none fg-body">
              <span style={{ fontSize: "1.35rem", letterSpacing: "-0.03em" }}>{title}</span>
              <span className="fg-3">{date}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
