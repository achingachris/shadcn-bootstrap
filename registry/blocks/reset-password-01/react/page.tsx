import { ResetPasswordForm } from "@/components/reset-password-form";

export default function Page() {
  return (
    <main className="d-flex min-vh-100 w-100 align-items-center justify-content-center p-7 md:p-11">
      <div className="w-100" style={{ maxWidth: "24rem" }}>
        <ResetPasswordForm />
      </div>
    </main>
  );
}
