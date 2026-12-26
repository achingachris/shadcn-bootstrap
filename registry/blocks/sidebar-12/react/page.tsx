import { AppSidebar } from "@/components/app-sidebar";
import { Breadcrumb, BreadcrumbItem, BreadcrumbList, BreadcrumbPage } from "@/components/ui/breadcrumb";
import { Separator } from "@/components/ui/separator";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";

import styles from "./page.module.css";

export default function Page() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <h1 className="visually-hidden">October 2024</h1>
        <header
          className="position-sticky top-0 d-flex flex-shrink-0 align-items-center gap-3 border-bottom bg-body px-5"
          style={{ height: "4rem" }}
        >
          <SidebarTrigger style={{ marginInlineStart: "-0.25rem" }} />
          <Separator orientation="vertical" className="me-3 align-self-center" style={{ height: "1rem" }} />
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbPage>October 2024</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </header>
        <div className="d-flex flex-grow-1 flex-column gap-5 p-5">
          <div className={`d-grid gap-5 ${styles.grid}`}>
            {Array.from({ length: 20 }).map((_, i) => (
              <div key={i} className="bg-1 rounded-7" style={{ aspectRatio: "1 / 1" }} />
            ))}
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
