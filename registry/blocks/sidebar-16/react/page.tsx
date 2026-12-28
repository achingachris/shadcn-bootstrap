import { AppSidebar } from "@/components/app-sidebar";
import { SiteHeader } from "@/components/site-header";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { Col, Row } from "@/components/ui/grid";

export default function Page() {
  return (
    <div style={{ "--header-height": "3.5rem" } as React.CSSProperties}>
      <SidebarProvider className="flex-column">
        <SiteHeader />
        <div className="d-flex flex-grow-1">
          <AppSidebar />
          <SidebarInset>
            <h1 className="visually-hidden">Data Fetching</h1>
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
        </div>
      </SidebarProvider>
    </div>
  );
}
