import { LoginForm } from "@/components/login-form";

export default function LoginPage() {
  return (
    <main className="d-flex min-vh-100 flex-column align-items-center justify-content-center gap-7 bg-body p-7 md:p-11">
      <div className="w-100" style={{ maxWidth: "24rem" }}>
        <LoginForm />
      </div>
    </main>
  );
}
