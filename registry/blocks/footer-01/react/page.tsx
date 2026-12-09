import { SiteFooter } from "@/components/site-footer";

export default function Page() {
  return (
    <div className="d-flex min-vh-100 flex-column">
      <main className="d-flex flex-grow-1 flex-column gap-3 p-7">
        <h1 className="h3 mb-0">Acme Inc</h1>
        <p className="fg-3 mb-0" style={{ maxWidth: "36rem" }}>
          The footer sits at the end of the page, with a brand, columns of links, and a bottom row.
        </p>
      </main>
      <SiteFooter />
    </div>
  );
}
