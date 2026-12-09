import { SiteFooter } from "@/components/site-footer";

export default function Page() {
  return (
    <div className="d-flex flex-column">
      <main className="d-flex flex-column gap-2 p-7">
        <h1 className="h3 mb-0">Acme Inc</h1>
        <p className="fg-3 mb-0">The footer carries the letter. One field, and a promise about how often it arrives.</p>
      </main>
      <SiteFooter />
    </div>
  );
}
