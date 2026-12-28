import { Bold, Italic, Link2, List, Redo2, Undo2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import { Kbd, KbdGroup } from "@/components/ui/kbd";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

const actions = [
  { label: "Undo", shortcut: "⌘Z", icon: Undo2 },
  { label: "Redo", shortcut: "⇧⌘Z", icon: Redo2 },
  { label: "Bold", shortcut: "⌘B", icon: Bold },
  { label: "Italic", shortcut: "⌘I", icon: Italic },
  { label: "Link", shortcut: "⌘K", icon: Link2 },
  { label: "List", shortcut: "⇧⌘8", icon: List },
] as const;

export default function Page() {
  return (
    <main className="min-vh-100 px-7 py-9">
      <div className="mx-auto" style={{ maxWidth: "40rem" }}>
        <p className="fg-3 small mb-2">Editor · Spec</p>
        <h1 className="h3 mb-4" style={{ letterSpacing: "-0.03em" }}>
          Product brief
        </h1>

        <TooltipProvider>
          <div className="border rounded-3 mb-4">
            <div className="d-flex flex-wrap align-items-center gap-2 border-bottom px-3 py-2">
              <ButtonGroup aria-label="Formatting">
                {actions.map(({ label, shortcut, icon: Icon }) => (
                  <Tooltip key={label}>
                    <TooltipTrigger asChild>
                      <Button size="icon-sm" variant="ghost" aria-label={label}>
                        <Icon size={15} aria-hidden="true" />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent side="bottom">
                      {label} {shortcut}
                    </TooltipContent>
                  </Tooltip>
                ))}
              </ButtonGroup>
              <span className="fg-3 small ms-auto d-none md:d-inline">Hover or focus a control for its shortcut</span>
            </div>
            <div className="p-5" style={{ minHeight: "14rem" }}>
              <p className="mb-3">Customers need a clearer path from trial to paid Team plan.</p>
              <p className="fg-3 mb-0">
                Keep the toolbar quiet. Shortcuts live in tooltips so the canvas stays readable.
              </p>
            </div>
          </div>
        </TooltipProvider>

        <p className="small fg-3 mb-0">
          Example shortcut chip:{" "}
          <KbdGroup>
            <Kbd>⌘</Kbd>
            <Kbd>B</Kbd>
          </KbdGroup>
        </p>
      </div>
    </main>
  );
}
