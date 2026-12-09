import { AppSidebar } from "@/components/app-sidebar";
import { SidebarRight } from "@/components/sidebar-right";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";

export default function Page() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className="d-flex flex-shrink-0 align-items-center gap-3 border-bottom px-4" style={{ height: "3.5rem" }}>
          <SidebarTrigger />
          <span className="fw-medium">Website redesign</span>
        </header>
        <div className="d-flex flex-grow-1 flex-column gap-3 p-5">
          <h1 className="h4 mb-0">Overview</h1>
          <p className="fg-3 mb-0" style={{ maxWidth: "36rem" }}>
            The left sidebar is the product. The right one is this project, and it steps aside below the large breakpoint.
          </p>
          <div className="bg-1 rounded-7 flex-grow-1" style={{ minHeight: "16rem" }} />
        </div>
      </SidebarInset>
      <SidebarRight />
    </SidebarProvider>
  );
}
