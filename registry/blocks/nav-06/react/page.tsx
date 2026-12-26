import { SiteHeader } from "@/components/site-header";

const sections = [
  { id: "overview", title: "Overview", body: "The bar stays at the top and blurs what scrolls underneath it." },
  { id: "pricing", title: "Pricing", body: "Scroll this page. The links, the brand, and the actions stay put." },
  { id: "docs", title: "Docs", body: "Sticky is a prop on the navbar. The page does not listen for scroll." },
  { id: "blog", title: "Blog", body: "On a narrow navbar the links still move into a drawer." },
];

export default function Page() {
  return (
    <div className="d-flex min-vh-100 flex-column">
      <SiteHeader />
      <main>
        {sections.map((section, index) => (
          <section key={section.id} id={section.id} className="d-flex flex-column gap-3 p-7" style={{ minHeight: "70vh" }}>
            {index === 0 ? <h1 className="h3 mb-0">{section.title}</h1> : <h2 className="h3 mb-0">{section.title}</h2>}
            <p className="fg-3 mb-0" style={{ maxWidth: "36rem" }}>{section.body}</p>
            <div className="bg-1 rounded-7 flex-grow-1" />
          </section>
        ))}
      </main>
    </div>
  );
}
