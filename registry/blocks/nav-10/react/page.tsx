import { AppSidebar } from "@/components/app-sidebar";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";

export default function Page() {
  return (
    <SidebarProvider defaultOpen={false}>
      <AppSidebar />
      <SidebarInset>
        <header className="d-flex flex-shrink-0 align-items-center gap-3 border-bottom px-4" style={{ height: "3.5rem" }}>
          <SidebarTrigger />
          <h1 className="fs-md fw-medium lh-md mb-0">Inbox</h1>
        </header>
        <div className="d-flex flex-grow-1 flex-column gap-3 p-5">
          <p className="fg-3 mb-0" style={{ maxWidth: "36rem" }}>
            The rail shows icons. The trigger expands it to labels, and each icon has a tooltip while it is collapsed.
          </p>
          <div className="bg-1 rounded-7 flex-grow-1" style={{ minHeight: "16rem" }} />
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
