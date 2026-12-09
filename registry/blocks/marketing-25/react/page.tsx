const questions = [
  ["Who can see a project?", "The team that owns it, plus any guest you invite to that project."],
  ["Can I leave?", "Export first. We keep a copy for 30 days, then delete it."],
  ["Where does the data sit?", "You pick the region at the start. It stays there."],
  ["Do you train on our work?", "No. A project is not used to train a model."],
  ["What does a seat include?", "The projects, the review, the Friday note, and weekday email."],
  ["How do guests work?", "A guest opens one project. They never see the rest of the workspace."],
];

export default function Page() {
  return (
    <section className="px-7 py-11">
      <h2 className="mb-4" style={{ letterSpacing: "-0.03em" }}>
        Short answers
      </h2>
      <div className="d-grid grid-cols-1 md:grid-cols-2 column-gap-5">
        {questions.map(([question, answer]) => (
          <div key={question} className="border-top py-4 pe-4">
            <h3 className="h5 mb-2">{question}</h3>
            <p className="mb-0">{answer}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
