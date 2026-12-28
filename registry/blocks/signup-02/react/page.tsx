import { GalleryVerticalEnd } from "lucide-react";
import { cn } from "@/lib/utils";
import { SignupForm } from "@/components/signup-form";
import styles from "./page.module.css";
import { Col, Row } from "@/components/ui/grid";
import { Image } from "@/components/ui/image";

export default function SignupPage() {
  return (
    <main>
      <Row gutter={0} className="min-vh-100">
        <Col span={12} lg={6} className="d-flex flex-column gap-5 p-7 md:p-11">
          <div className="d-flex justify-content-center gap-3 md:justify-content-start">
            <a href="#" className="d-flex align-items-center gap-3 fw-medium fg-body text-decoration-none">
              <div
                className="d-flex align-items-center justify-content-center rounded-5 bg-primary fg-contrast-primary"
                style={{ width: "1.5rem", height: "1.5rem" }}
              >
                <GalleryVerticalEnd size={16} />
              </div>
              Acme Inc.
            </a>
          </div>
          <div className="d-flex flex-grow-1 align-items-center justify-content-center">
            <div className="w-100" style={{ maxWidth: "20rem" }}>
              <SignupForm />
            </div>
          </div>
        </Col>
        <Col lg={6} className="position-relative d-none lg:d-block bg-2">
          <Image
            src="/placeholder.svg"
            alt="Image"
            className={cn("position-absolute top-0 start-0 w-100 h-100 object-fit-cover", styles.cover)}
          />
        </Col>
      </Row>
    </main>
  );
}
