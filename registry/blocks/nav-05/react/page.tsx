import { SiteHeader } from "@/components/site-header";

export default function Page() {
  return (
    <div className="d-flex min-vh-100 flex-column">
      <SiteHeader />
      <main className="d-flex flex-grow-1 flex-column gap-3 p-7">
        <h1 className="h3 mb-0">Docs</h1>
        <p className="fg-3 mb-0" style={{ maxWidth: "36rem" }}>
          Product and Solutions open a panel of links. On a narrow navbar those triggers move into the drawer.
        </p>
        <div className="bg-1 rounded-7" style={{ height: "12rem" }} />
      </main>
    </div>
  );
}
