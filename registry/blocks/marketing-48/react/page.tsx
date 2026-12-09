const columns = [
  { title: "Now", items: ["Guests on a project", "The Friday note", "SSO"] },
  { title: "Next", items: ["A public roadmap page", "Region choice for new workspaces"] },
  { title: "Later", items: ["Offline reviews", "A desktop app"] },
];

export default function Page() {
  return (
    <section className="px-7 py-11">
      <h2 className="mb-5" style={{ maxWidth: "16rem" }}>
        What is real, and what is only a direction
      </h2>
      <div className="d-grid grid-cols-1 lg:grid-cols-3">
        {columns.map((column) => (
          <div key={column.title} className="border-top pt-3 pe-4 pb-4">
            <h3 className="fg-3 small fw-medium mb-3">{column.title}</h3>
            <ul className="d-flex flex-column gap-2 list-unstyled mb-0">
              {column.items.map((item) => (
                <li key={item} style={column.title === "Now" ? { fontSize: "1.35rem", letterSpacing: "-0.03em" } : undefined}>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
