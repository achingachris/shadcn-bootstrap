import { FileText, Plus, Upload } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";

export default function Page() {
  return (
    <main className="min-vh-100 d-flex align-items-center justify-content-center p-7">
      <Empty className="border" style={{ maxWidth: "34rem" }}>
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <FileText size={20} aria-hidden="true" />
          </EmptyMedia>
          <EmptyTitle asChild>
            <h1>No project briefs yet</h1>
          </EmptyTitle>
          <EmptyDescription>
            Start with one plain brief or import Markdown notes from your team. You can invite reviewers once the first
            draft is ready.
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <div className="d-flex flex-wrap justify-content-center gap-2">
            <Button type="button">
              <Plus size={15} aria-hidden="true" />
              Create first brief
            </Button>
            <Button type="button" variant="outline">
              <Upload size={15} aria-hidden="true" />
              Import Markdown
            </Button>
          </div>
        </EmptyContent>
      </Empty>
    </main>
  );
}
