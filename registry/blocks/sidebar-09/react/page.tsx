import { AppSidebar } from "@/components/app-sidebar";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Separator } from "@/components/ui/separator";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";

export default function Page() {
  return (
    <SidebarProvider style={{ "--sb-sidebar-width": "350px" } as React.CSSProperties}>
      <AppSidebar />
      <SidebarInset>
        <h1 className="visually-hidden">Inbox</h1>
        <header className="position-sticky top-0 d-flex flex-shrink-0 align-items-center gap-3 border-bottom bg-body p-5">
          <SidebarTrigger style={{ marginInlineStart: "-0.25rem" }} />
          <Separator orientation="vertical" className="me-3 align-self-center" style={{ height: "1rem" }} />
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem className="d-none md:d-block">
                <BreadcrumbLink href="#">All Inboxes</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator className="d-none md:d-block" />
              <BreadcrumbItem>
                <BreadcrumbPage>Inbox</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </header>
        <div className="d-flex flex-grow-1 flex-column gap-5 p-5">
          {Array.from({ length: 24 }).map((_, index) => (
            <div key={index} className="w-100 bg-1 rounded-6" style={{ height: "3rem" }} />
          ))}
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
