import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const panes = [
  { value: "overview", label: "Overview", body: "A quiet summary of the project: status, owner, and the next milestone." },
  { value: "activity", label: "Activity", body: "Amina commented on the homepage. Jordan moved the launch to Thursday." },
  { value: "settings", label: "Settings", body: "Who can edit, and whether the project is visible to the workspace." },
];

export default function Page() {
  return (
    <main className="d-flex min-vh-100 flex-column gap-4 p-7">
      <div>
        <h1 className="h3 mb-2">Website redesign</h1>
        <p className="fg-3 mb-0">The active tab carries an underline. Arrow keys move between the tabs.</p>
      </div>
      <Tabs defaultValue="overview">
        <TabsList variant="line" aria-label="Project">
          {panes.map((pane) => (
            <TabsTrigger key={pane.value} value={pane.value}>
              {pane.label}
            </TabsTrigger>
          ))}
        </TabsList>
        {panes.map((pane) => (
          <TabsContent key={pane.value} value={pane.value} className="pt-4">
            <p className="mb-0" style={{ maxWidth: "36rem" }}>{pane.body}</p>
          </TabsContent>
        ))}
      </Tabs>
    </main>
  );
}
