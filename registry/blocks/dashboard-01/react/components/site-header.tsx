import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";

export function SiteHeader() {
  return (
    <header className="d-flex flex-shrink-0 align-items-center gap-3 border-bottom" style={{ height: "var(--header-height)" }}>
      <div className="d-flex w-100 align-items-center gap-1 px-5 lg:gap-3 lg:px-7">
        <SidebarTrigger style={{ marginInlineStart: "-0.25rem" }} />
        <Separator orientation="vertical" className="mx-3 align-self-center" style={{ height: "1rem" }} />
        <h1 className="m-0 fs-md fw-medium">Documents</h1>
        <div className="ms-auto d-flex align-items-center gap-3">
          <Button variant="ghost" asChild size="sm" className="d-none sm:d-flex">
            <a href="https://github.com/achingachris/shadcn-bootstrap" rel="noopener noreferrer" target="_blank">
              GitHub
            </a>
          </Button>
        </div>
      </div>
    </header>
  );
}
