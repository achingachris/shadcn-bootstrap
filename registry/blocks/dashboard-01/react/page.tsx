import { AppSidebar } from "@/components/app-sidebar";
import { ChartAreaInteractive } from "@/components/chart-area-interactive";
import { DataTable } from "@/components/data-table";
import { SectionCards } from "@/components/section-cards";
import { SiteHeader } from "@/components/site-header";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";

import data from "./data.json";
import styles from "./page.module.css";

export default function Page() {
  return (
    <SidebarProvider
      style={
        {
          "--sb-sidebar-width": "18rem",
          "--header-height": "3rem",
        } as React.CSSProperties
      }
    >
      <AppSidebar variant="inset" />
      <SidebarInset>
        <SiteHeader />
        <div className="d-flex flex-grow-1 flex-column">
          {/* The cards, chart and table lay out by this column's width (a container named
              "main"), not the window's, so they also fit beside the sidebar. */}
          <div className={`d-flex flex-grow-1 flex-column gap-3 ${styles.main}`}>
            <div className="d-flex flex-column gap-5 py-5 md:gap-7 md:py-7">
              <SectionCards />
              <div className="px-5 lg:px-7">
                <ChartAreaInteractive />
              </div>
              <DataTable data={data} />
            </div>
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
