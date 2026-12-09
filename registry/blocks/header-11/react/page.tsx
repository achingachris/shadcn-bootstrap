import { Plus, Share } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function Page() {
  return (
    <div className="d-flex min-vh-100 flex-column">
      <header className="d-flex flex-wrap align-items-start justify-content-between gap-3 border-bottom px-7 py-6">
        <div className="d-flex flex-column gap-2">
          <div className="d-flex align-items-center gap-2">
            <h1 className="h3 mb-0">Website redesign</h1>
            <Badge variant="secondary">In progress</Badge>
          </div>
          <p className="fg-3 mb-0" style={{ maxWidth: "36rem" }}>
            The title and the actions share one row. The description stays under the title, not under the buttons.
          </p>
        </div>
        <div className="d-flex flex-wrap gap-2">
          <Button variant="outline" className="gap-2">
            <Share />
            Share
          </Button>
          <Button className="gap-2">
            <Plus />
            New task
          </Button>
        </div>
      </header>
      <main className="d-flex flex-column gap-3 p-7 flex-grow-1">
        <div className="bg-1 rounded-7 flex-grow-1" style={{ minHeight: "12rem" }} />
      </main>
    </div>
  );
}
