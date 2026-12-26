import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const panes = [
  { value: "day", label: "Day", body: "Three meetings, and a clear afternoon to write." },
  { value: "week", label: "Week", body: "The launch review is Thursday. Everything else can move." },
  { value: "month", label: "Month", body: "Two releases shipped. One is still in review." },
];

export default function Page() {
  return (
    <main className="d-flex min-vh-100 flex-column gap-4 p-7">
      <div>
        <h1 className="h3 mb-2">Calendar</h1>
        <p className="fg-3 mb-0">Pills sit in a shared track. The selected one is filled.</p>
      </div>
      <Tabs defaultValue="week">
        <TabsList aria-label="Range">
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
