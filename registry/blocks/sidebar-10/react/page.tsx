import { AppSidebar } from "@/components/app-sidebar";
import { NavActions } from "@/components/nav-actions";
import { Breadcrumb, BreadcrumbItem, BreadcrumbList, BreadcrumbPage } from "@/components/ui/breadcrumb";
import { Separator } from "@/components/ui/separator";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";

export default function Page() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <h1 className="visually-hidden">Project Management &amp; Task Tracking</h1>
        <header className="d-flex flex-shrink-0 align-items-center gap-3" style={{ height: "3.5rem" }}>
          <div className="d-flex flex-grow-1 align-items-center gap-3 px-4" style={{ minWidth: 0 }}>
            <SidebarTrigger />
            <Separator orientation="vertical" className="me-3 align-self-center" style={{ height: "1rem" }} />
            <Breadcrumb style={{ minWidth: 0 }}>
              <BreadcrumbList>
                <BreadcrumbItem style={{ minWidth: 0 }}>
                  <BreadcrumbPage className="d-block text-truncate">Project Management & Task Tracking</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
          <div className="ms-auto px-4">
            <NavActions />
          </div>
        </header>
        <div className="d-flex flex-grow-1 flex-column gap-5 px-5 py-11">
          <div className="mx-auto w-100 bg-1 rounded-7" style={{ height: "6rem", maxWidth: "48rem" }} />
          <div className="mx-auto w-100 flex-grow-1 bg-1 rounded-7" style={{ maxWidth: "48rem" }} />
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
