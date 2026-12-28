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
import { Col, Row } from "@/components/ui/grid";

export default function Page() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <h1 className="visually-hidden">button.tsx</h1>
        <header className="d-flex flex-shrink-0 align-items-center gap-3 border-bottom px-5" style={{ height: "4rem" }}>
          <SidebarTrigger style={{ marginInlineStart: "-0.25rem" }} />
          <Separator orientation="vertical" className="me-3 align-self-center" style={{ height: "1rem" }} />
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem className="d-none md:d-block">
                <BreadcrumbLink href="#">components</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator className="d-none md:d-block" />
              <BreadcrumbItem className="d-none md:d-block">
                <BreadcrumbLink href="#">ui</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator className="d-none md:d-block" />
              <BreadcrumbItem>
                <BreadcrumbPage>button.tsx</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </header>
        <div className="d-flex flex-grow-1 flex-column gap-5 p-5">
          <Row cols={{ base: 1, md: 3 }} gutter={5}>
            <Col>
              <div className="bg-1 rounded-7" style={{ aspectRatio: "16 / 9" }} />
            </Col>
            <Col>
              <div className="bg-1 rounded-7" style={{ aspectRatio: "16 / 9" }} />
            </Col>
            <Col>
              <div className="bg-1 rounded-7" style={{ aspectRatio: "16 / 9" }} />
            </Col>
          </Row>
          <div className="flex-grow-1 bg-1 rounded-7" />
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
