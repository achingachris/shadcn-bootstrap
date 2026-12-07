"use client";

import { SearchForm } from "@/components/search-form";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";
import styles from "./site-header.module.css";

export function SiteHeader() {
  return (
    <header className="position-sticky top-0 d-flex w-100 align-items-center border-bottom bg-body" style={{ zIndex: 50 }}>
      <div className="d-flex w-100 align-items-center gap-3 px-5" style={{ height: "var(--header-height)" }}>
        {/* shadcn's ghost icon Button calling toggleSidebar(). SidebarTrigger is that button from md
            up and also opens the drawer below md, which toggleSidebar() doesn't. */}
        <SidebarTrigger style={{ width: "2rem", height: "2rem" }} />
        <Separator orientation="vertical" className="me-3 align-self-center" style={{ height: "1rem" }} />
        <Breadcrumb className="d-none sm:d-block">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="#">Build Your Application</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Data Fetching</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <SearchForm className={cn(styles.search, "sm:ms-auto")} />
      </div>
    </header>
  );
}
