import { SiteFooter } from "@/components/site-footer";

export default function Page() {
  return (
    <div className="d-flex min-vh-100 flex-column bg-2">
      <main className="d-flex flex-grow-1 flex-column gap-4 p-7">
        <h1 className="h3 mb-0">Acme Inc</h1>
        <p className="fg-3 mb-0" style={{ maxWidth: "36rem" }}>
          The footer floats inset from the edges and stays at the bottom while the page scrolls.
        </p>
        <div className="rounded-7 bg-body" style={{ height: "16rem" }} />
        <div className="rounded-7 bg-body" style={{ height: "16rem" }} />
      </main>
      <SiteFooter />
    </div>
  );
}
