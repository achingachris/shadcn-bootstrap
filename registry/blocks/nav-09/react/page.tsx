import { AppSidebar } from "@/components/app-sidebar";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";

export default function Page() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className="d-flex flex-shrink-0 align-items-center gap-3 border-bottom px-4" style={{ height: "3.5rem" }}>
          <SidebarTrigger />
          <span className="fw-medium">Roadmap</span>
        </header>
        <div className="d-flex flex-grow-1 flex-column gap-3 p-5">
          <h1 className="h4 mb-0">Roadmap</h1>
          <p className="fg-3 mb-0" style={{ maxWidth: "36rem" }}>
            Each section keeps its own links underneath it. The current page is marked in the list.
          </p>
          <div className="bg-1 rounded-7 flex-grow-1" style={{ minHeight: "16rem" }} />
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
