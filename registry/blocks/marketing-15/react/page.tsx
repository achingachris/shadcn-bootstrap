import { Col, Row } from "@/components/ui/grid";

const cases = [
  { title: "Product", body: "A brief, a review, and a record of what shipped.", points: ["Shared drafts", "Line comments", "A Friday note"] },
  { title: "Support", body: "The answer lives next to the account, not in a side inbox.", points: ["One thread", "A guest link", "The history"] },
  { title: "Finance", body: "The numbers sit on the project. No one rebuilds the slide.", points: ["Seats and usage", "An export", "A monthly close"] },
];

export default function Page() {
  return (
    <section className="px-7 py-11">
      <h2 className="mb-5" style={{ maxWidth: "18rem", letterSpacing: "-0.03em" }}>
        Three jobs, one project
      </h2>
      <Row gutter={0} className="border-top">
        {cases.map((item, index) => (
          <Col key={item.title} span={12} lg={4} className={index === 1 ? "bg-1" : undefined}>
            <div className="d-flex flex-column gap-4 h-100 p-4">
              <h3 className="h3 mb-0">{item.title}</h3>
              <p className="mb-0">{item.body}</p>
              <ul className="d-flex flex-column gap-2 list-unstyled mb-0 mt-auto">
                {item.points.map((point) => (
                  <li key={point} className="border-top pt-2">
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </Col>
        ))}
      </Row>
    </section>
  );
}
