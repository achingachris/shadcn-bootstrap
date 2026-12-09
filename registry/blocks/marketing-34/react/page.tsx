const people = [
  ["Amina Okonkwo", "Product", "Writes the brief and closes the review."],
  ["Jordan Kim", "Design", "Keeps the interface quieter than the work."],
  ["Mei Lin", "Engineering", "Ships the Friday note from what changed."],
  ["Samir Rahman", "Operations", "Answers the mail the same day."],
  ["Elena Voss", "Editorial", "Edits the journal and the letter."],
  ["Noah Adeyemi", "Support", "Sits with a project until it makes sense."],
];

export default function Page() {
  return (
    <section className="px-7 py-11">
      <h2 className="mb-4" style={{ letterSpacing: "-0.03em" }}>
        Who answers
      </h2>
      <ul className="list-unstyled mb-0 border-top">
        {people.map(([name, role, line]) => (
          <li key={name} className="py-3 border-bottom">
            <span className="fw-medium">{name}</span>
            <span className="fg-3 ms-3">{role}</span>
            <p className="mb-0 mt-1" style={{ maxWidth: "36rem" }}>
              {line}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
