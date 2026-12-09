import { Col, Row } from "@/components/ui/grid";
import { Image, Figure, FigureCaption } from "@/components/ui/image";

const rows = [
  { title: "Write it once", body: "The brief lives on the project. People comment on the line, not in a side thread.", alt: "A brief with three comments in the margin", flip: false },
  { title: "Review it in the open", body: "The reviewer sees the change and the reason. Approval is a button, and the record stays.", alt: "A review with an approval at the top", flip: true },
  { title: "Ship the quiet version", body: "What went out, who signed it, and what is next. The week closes without a meeting.", alt: "A weekly note listing what shipped", flip: false },
];

export default function Page() {
  return (
    <section className="d-flex flex-column gap-8 px-7 py-11">
      {rows.map((row) => (
        <Row key={row.title} gutter={5} className="align-items-center">
          <Col span={12} lg={7} className={row.flip ? "lg:order-2" : undefined}>
            <Figure className="mb-0">
              <Image fluid src="/placeholder.svg" alt={row.alt} className="w-100 object-fit-cover bg-1" style={{ aspectRatio: "16 / 10" }} />
              <FigureCaption className="fg-3 small mt-2">{row.alt}</FigureCaption>
            </Figure>
          </Col>
          <Col span={12} lg={5} className={row.flip ? "lg:order-1" : undefined}>
            <h2 className="h1 mb-3" style={{ letterSpacing: "-0.04em" }}>
              {row.title}
            </h2>
            <p className="mb-0" style={{ fontSize: "1.125rem", lineHeight: 1.5 }}>
              {row.body}
            </p>
          </Col>
        </Row>
      ))}
    </section>
  );
}
