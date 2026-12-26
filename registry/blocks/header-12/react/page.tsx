import { Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const panes = [
  { value: "overview", label: "Overview", body: "Launch is Thursday. The homepage and the pricing page are the two pages still open." },
  { value: "activity", label: "Activity", body: "Amina commented on the hero. Jordan moved the review to this afternoon." },
  { value: "files", label: "Files", body: "Three files: the brief, the type ramp, and the exported frames." },
];

export default function Page() {
  return (
    <main className="d-flex min-vh-100 flex-column px-7 py-6 gap-4">
      <header className="d-flex flex-column gap-4">
        <div className="d-flex flex-wrap align-items-start justify-content-between gap-3">
          <div>
            <h1 className="h3 mb-1">Website redesign</h1>
            <p className="fg-3 mb-0">Tabs sit in the header, under the title, and the page below follows the one you pick.</p>
          </div>
          <Button className="gap-2">
            <Plus />
            New task
          </Button>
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
              <p className="mb-0" style={{ maxWidth: "36rem" }}>
                {pane.body}
              </p>
            </TabsContent>
          ))}
        </Tabs>
      </header>
    </main>
  );
}
