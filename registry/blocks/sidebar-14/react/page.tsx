import { AppSidebar } from "@/components/app-sidebar";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";

export default function Page() {
  return (
    <SidebarProvider>
      <SidebarInset>
        <header className="d-flex flex-shrink-0 align-items-center gap-3 border-bottom px-5" style={{ height: "4rem" }}>
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem className="d-none md:d-block">
                <BreadcrumbLink href="#">Build Your Application</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator className="d-none md:d-block" />
              <BreadcrumbItem>
                <BreadcrumbPage>Data Fetching</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <SidebarTrigger className="ms-auto" style={{ marginInlineEnd: "-0.25rem", transform: "rotate(180deg)" }} />
        </header>
        <div className="d-flex flex-grow-1 flex-column gap-5 p-5">
          <div className="d-grid gap-5 md:grid-cols-3">
            <div className="bg-1 rounded-7" style={{ aspectRatio: "16 / 9" }} />
            <div className="bg-1 rounded-7" style={{ aspectRatio: "16 / 9" }} />
            <div className="bg-1 rounded-7" style={{ aspectRatio: "16 / 9" }} />
          </div>
          <div className="flex-grow-1 bg-1 rounded-7" />
        </div>
      </SidebarInset>
      <AppSidebar side="right" />
    </SidebarProvider>
  );
}
