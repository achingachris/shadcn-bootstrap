import { AppSidebar } from "@/components/app-sidebar";
import { SiteHeader } from "@/components/site-header";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";

export default function Page() {
  return (
    <div style={{ "--header-height": "3.5rem" } as React.CSSProperties}>
      <SidebarProvider className="flex-column">
        <SiteHeader />
        <div className="d-flex flex-grow-1">
          <AppSidebar />
          <SidebarInset>
            <div className="d-flex flex-grow-1 flex-column gap-5 p-5">
              <div className="d-grid gap-5 md:grid-cols-3">
                <div className="bg-1 rounded-7" style={{ aspectRatio: "16 / 9" }} />
                <div className="bg-1 rounded-7" style={{ aspectRatio: "16 / 9" }} />
                <div className="bg-1 rounded-7" style={{ aspectRatio: "16 / 9" }} />
              </div>
              <div className="flex-grow-1 bg-1 rounded-7" />
            </div>
          </SidebarInset>
        </div>
      </SidebarProvider>
    </div>
  );
}
