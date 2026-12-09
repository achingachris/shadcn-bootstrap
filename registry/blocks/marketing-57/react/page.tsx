const offices = [
  ["Nairobi", "The studio", "14 Moi Avenue", "Weekdays, 9 to 5"],
  ["Remote", "The rest of the team", "Wherever the work is", "We overlap on East Africa Time"],
  ["London", "A desk, when we need one", "By appointment", "Write first"],
];

export default function Page() {
  return (
    <section className="px-7 py-11">
      <h2 className="visually-hidden">Where to find a person</h2>
      <div className="d-flex flex-column">
        {offices.map(([city, name, address, hours]) => (
          <article key={city} className="d-flex flex-column lg:flex-row gap-2 lg:gap-5 border-top py-4">
            <h3 className="mb-0" style={{ flex: "0 0 12rem", fontSize: "clamp(2rem, 4vw, 2.75rem)", letterSpacing: "-0.04em" }}>
              {city}
            </h3>
            <div>
              <p className="mb-1">{name}</p>
              <p className="fg-3 mb-1">{address}</p>
              <p className="fg-3 small mb-0">{hours}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
