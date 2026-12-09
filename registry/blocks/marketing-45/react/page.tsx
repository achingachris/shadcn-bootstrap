const sessions = [
  ["09:00", "Doors", "Coffee, and a name tag.", "Lobby", false],
  ["09:30", "The state of the work", "Amina Okonkwo opens the day.", "Hall", false],
  ["11:00", "Reviews that end", "Mei Lin on closing a thread.", "Hall", true],
  ["13:00", "Lunch", "Downstairs.", "Courtyard", false],
  ["14:00", "Office hours", "Bring a project. Twenty minutes each.", "Studio", false],
  ["16:30", "The Friday note", "What we will ship next.", "Hall", false],
] as const;

export default function Page() {
  return (
    <section className="px-7 py-11">
      <header className="d-flex flex-wrap align-items-end justify-content-between gap-3 mb-4">
        <h2 className="mb-0">June 12</h2>
        <p className="fg-3 mb-0">Nairobi · one track</p>
      </header>
      <ol className="list-unstyled mb-0">
        {sessions.map(([time, title, body, room, current]) => (
          <li
            key={time}
            className="d-flex flex-wrap gap-3 lg:gap-5 py-3 border-top"
            style={current ? { background: "var(--foreground)", color: "var(--background)", paddingInline: "1rem" } : undefined}
            aria-current={current ? "true" : undefined}
          >
            <p className="mb-0" style={{ width: "4.5rem", fontVariantNumeric: "tabular-nums" }}>
              {time}
            </p>
            <div className="flex-grow-1" style={{ minWidth: "14rem" }}>
              <h3 className="h5 mb-1" style={current ? { color: "inherit" } : undefined}>
                {title}
              </h3>
              <p className="mb-0" style={current ? undefined : { color: "var(--muted-foreground)" }}>
                {body}
              </p>
            </div>
            <p className="small mb-0" style={current ? undefined : { color: "var(--muted-foreground)" }}>
              {current ? "Now · " : ""}
              {room}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
