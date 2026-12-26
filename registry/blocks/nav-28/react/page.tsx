import { Scrollspy, ScrollspyLink, ScrollspyTitle } from "@/components/ui/scrollspy";
import styles from "./page.module.css";

const sections = [
  { id: "overview", title: "Overview", depth: 1 as const, body: "What the guide covers, and who it is for." },
  { id: "install", title: "Install", depth: 1 as const, body: "Add the package, then the stylesheet, then Bootstrap's JavaScript on the client." },
  { id: "tokens", title: "Tokens", depth: 2 as const, body: "Colors, radius, and type come from one theme file." },
  { id: "components", title: "Components", depth: 1 as const, body: "Each component is markup you own. The CSS is shared." },
  { id: "blocks", title: "Blocks", depth: 1 as const, body: "Page layouts built from those components. Copy one and change it." },
];

export default function Page() {
  return (
    <main className="d-flex">
      <article className="flex-grow-1 px-7 py-6" style={{ maxWidth: "42rem" }}>
        <h1 className="h3 mb-4">Getting started</h1>
        {sections.map((section) => (
          <section key={section.id} id={section.id} className={styles.section}>
            <h2 className={section.depth === 2 ? "h5" : "h4"}>{section.title}</h2>
            <p className="fg-3" style={{ maxWidth: "36rem" }}>{section.body}</p>
          </section>
        ))}
      </article>
      <aside className="d-none lg:d-block position-sticky top-0 align-self-start p-6" style={{ width: "16rem" }}>
        <Scrollspy aria-label="On this page" smoothScroll topMargin="24px">
          <ScrollspyTitle>On this page</ScrollspyTitle>
          {sections.map((section) => (
            <ScrollspyLink key={section.id} href={`#${section.id}`} depth={section.depth}>
              {section.title}
            </ScrollspyLink>
          ))}
        </Scrollspy>
      </aside>
    </main>
  );
}
