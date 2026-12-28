import { AppSidebar } from "@/components/app-sidebar";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";

export default function Page() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className="d-flex flex-shrink-0 align-items-center gap-3 border-bottom px-4" style={{ height: "3.5rem" }}>
          <SidebarTrigger />
          <h1 className="fs-md fw-medium lh-md mb-0">Home</h1>
        </header>
        <div className="d-flex flex-grow-1 flex-column gap-3 p-5">
          <p className="fg-3 mb-0" style={{ maxWidth: "36rem" }}>
            The trigger collapses the sidebar on a wide screen and opens it as a drawer on a narrow one.
          </p>
          <div className="bg-1 rounded-7 flex-grow-1" style={{ minHeight: "16rem" }} />
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
