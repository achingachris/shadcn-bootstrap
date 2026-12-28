import { GalleryVerticalEnd } from "lucide-react";
import { SignupForm } from "@/components/signup-form";

export default function SignupPage() {
  return (
    <main className="d-flex min-vh-100 flex-column align-items-center justify-content-center gap-7 bg-2 p-7 md:p-11">
      <div className="d-flex w-100 flex-column gap-7" style={{ maxWidth: "24rem" }}>
        <a href="#" className="d-flex align-items-center gap-3 align-self-center fw-medium fg-body text-decoration-none">
          <div
            className="d-flex align-items-center justify-content-center rounded-5 bg-primary fg-contrast-primary"
            style={{ width: "1.5rem", height: "1.5rem" }}
          >
            <GalleryVerticalEnd size={16} />
          </div>
          Acme Inc.
        </a>
        <SignupForm />
      </div>
    </main>
  );
}
