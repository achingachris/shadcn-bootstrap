import { Button } from "@/components/ui/button";

const links = ["Product", "Pricing", "Docs", "Blog", "Changelog", "Careers"];

export default function Page() {
  return (
    <div className="d-flex min-vh-100 flex-column">
      <Button className="visually-hidden-focusable position-absolute top-0 start-0 m-3 z-3" asChild>
        <a href="#content">Skip to content</a>
      </Button>
      <header className="border-bottom">
        <nav className="d-flex flex-wrap gap-3 px-4 py-3" aria-label="Main">
          <a className="fw-medium text-decoration-none" href="#">Acme</a>
          {links.map((link) => (
            <a key={link} className="text-decoration-none" href="#">{link}</a>
          ))}
        </nav>
      </header>
      <main id="content" tabIndex={-1} className="p-7">
        <h1 className="h3">Product</h1>
        <p className="fg-3 mb-0" style={{ maxWidth: "36rem" }}>
          Press Tab once. The skip link is the first stop, and it moves focus to this heading's section, past the navigation.
        </p>
      </main>
    </div>
  );
}
