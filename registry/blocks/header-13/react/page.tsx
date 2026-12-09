import { Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";

export default function Page() {
  return (
    <div className="d-flex min-vh-100 flex-column">
      <header className="d-flex flex-column gap-4 border-bottom px-7 py-6">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="#">Acme</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="#">Projects</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Website redesign</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <div className="d-flex flex-wrap align-items-start justify-content-between gap-3">
          <div>
            <h1 className="h3 mb-1">Website redesign</h1>
            <p className="fg-3 mb-0" style={{ maxWidth: "36rem" }}>
              The trail sits above the title, so the reader can step back without hunting for it.
            </p>
          </div>
          <Button className="gap-2">
            <Plus />
            New task
          </Button>
        </div>
      </header>
      <main className="p-7 flex-grow-1">
        <div className="bg-1 rounded-7 h-100" style={{ minHeight: "12rem" }} />
      </main>
    </div>
  );
}
