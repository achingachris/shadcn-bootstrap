import { SiteHeader } from "@/components/site-header";

export default function Page() {
  return (
    <div className="d-flex min-vh-100 flex-column">
      <SiteHeader />
      <main className="d-flex flex-grow-1 flex-column gap-3 p-7">
        <h1 className="h3 mb-0">Product</h1>
        <p className="fg-3 mb-0" style={{ maxWidth: "36rem" }}>
          The brand sits in the middle. Links stay on the start side, actions on the end side, and a narrow navbar moves the links into a drawer.
        </p>
        <div className="bg-1 rounded-7" style={{ height: "12rem" }} />
      </main>
    </div>
  );
}
