import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const panes = [
  { value: "account", label: "Account", body: "Your name, email, and the photo people see next to comments." },
  { value: "security", label: "Security", body: "Password, sessions, and the keys this workspace trusts." },
  { value: "billing", label: "Billing", body: "The plan, the card on file, and last month's invoice." },
  { value: "notifications", label: "Notifications", body: "Which events reach your inbox, and which stay in the app." },
];

export default function Page() {
  return (
    <main className="d-flex min-vh-100 flex-column gap-4 p-7">
      <div>
        <h1 className="h3 mb-2">Settings</h1>
        <p className="fg-3 mb-0">The tabs run down the side. The panel sits next to them.</p>
      </div>
      <Tabs defaultValue="account" orientation="vertical" className="align-items-start gap-6">
        <TabsList variant="line" aria-label="Settings">
          {panes.map((pane) => (
            <TabsTrigger key={pane.value} value={pane.value}>
              {pane.label}
            </TabsTrigger>
          ))}
        </TabsList>
        {panes.map((pane) => (
          <TabsContent key={pane.value} value={pane.value}>
            <h2 className="h5">{pane.label}</h2>
            <p className="mb-0" style={{ maxWidth: "28rem" }}>{pane.body}</p>
          </TabsContent>
        ))}
      </Tabs>
    </main>
  );
}
