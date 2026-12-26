import { SidebarLeft } from "@/components/sidebar-left";
import { SidebarRight } from "@/components/sidebar-right";
import { Breadcrumb, BreadcrumbItem, BreadcrumbList, BreadcrumbPage } from "@/components/ui/breadcrumb";
import { Separator } from "@/components/ui/separator";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";

export default function Page() {
  return (
    <SidebarProvider>
      <SidebarLeft />
      <SidebarInset>
        <h1 className="visually-hidden">Project Management &amp; Task Tracking</h1>
        <header className="position-sticky top-0 d-flex flex-shrink-0 align-items-center gap-3 bg-body" style={{ height: "3.5rem" }}>
          <div className="d-flex flex-grow-1 align-items-center gap-3 px-4">
            <SidebarTrigger />
            <Separator orientation="vertical" className="me-3 align-self-center" style={{ height: "1rem" }} />
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbPage className="text-truncate">Project Management & Task Tracking</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </header>
        <div className="d-flex flex-grow-1 flex-column gap-5 p-5">
          <div className="mx-auto w-100 bg-1 rounded-7" style={{ height: "6rem", maxWidth: "48rem" }} />
          <div className="mx-auto w-100 bg-1 rounded-7" style={{ height: "100vh", maxWidth: "48rem" }} />
        </div>
      </SidebarInset>
      <SidebarRight />
    </SidebarProvider>
  );
}
