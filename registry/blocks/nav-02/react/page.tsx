import { SiteHeader } from "@/components/site-header";

export default function Page() {
  return (
    <div className="d-flex min-vh-100 flex-column bg-2">
      <SiteHeader />
      <main className="d-flex flex-grow-1 flex-column gap-3 px-7 pb-7">
        <h1 className="h3 mb-0">Product</h1>
        <p className="fg-3 mb-0" style={{ maxWidth: "36rem" }}>
          The header floats inset from the edges and stays at the top while the page scrolls.
        </p>
        <div className="rounded-7 bg-body" style={{ height: "16rem" }} />
        <div className="rounded-7 bg-body" style={{ height: "16rem" }} />
      </main>
    </div>
  );
}
