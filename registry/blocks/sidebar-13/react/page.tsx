import { SettingsDialog } from "@/components/settings-dialog";

export default function Page() {
  return (
    <main className="d-flex align-items-center justify-content-center" style={{ height: "100svh" }}>
      <h1 className="visually-hidden">Dashboard</h1>
      <SettingsDialog />
    </main>
  );
}
