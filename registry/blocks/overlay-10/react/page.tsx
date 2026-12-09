"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function Page() {
  const [showPreview, setShowPreview] = useState(true);
  const [showComments, setShowComments] = useState(true);

  return (
    <main className="min-vh-100 px-7 py-9">
      <div className="mx-auto" style={{ maxWidth: "44rem" }}>
        <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-5">
          <div>
            <p className="fg-3 small mb-2">Docs · Spec</p>
            <h1 className="h3 mb-0" style={{ letterSpacing: "-0.03em" }}>
              Checkout redesign
            </h1>
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild data-bs-placement="bottom-end">
              <Button variant="outline">
                File
                <ChevronDown size={15} aria-hidden="true" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent style={{ width: "14rem" }}>
              <DropdownMenuLabel>Document</DropdownMenuLabel>
              <DropdownMenuGroup>
                <DropdownMenuItem>
                  New
                  <DropdownMenuShortcut>⌘N</DropdownMenuShortcut>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  Open…
                  <DropdownMenuShortcut>⌘O</DropdownMenuShortcut>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  Save
                  <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
                </DropdownMenuItem>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuLabel>View</DropdownMenuLabel>
              <DropdownMenuCheckboxItem checked={showPreview} onCheckedChange={setShowPreview}>
                Preview pane
              </DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem checked={showComments} onCheckedChange={setShowComments}>
                Comments
              </DropdownMenuCheckboxItem>
              <DropdownMenuSeparator />
              <DropdownMenuSub>
                <DropdownMenuSubTrigger>Share</DropdownMenuSubTrigger>
                <DropdownMenuSubContent>
                  <DropdownMenuItem>Copy link</DropdownMenuItem>
                  <DropdownMenuItem>Invite people</DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>Export PDF</DropdownMenuItem>
                </DropdownMenuSubContent>
              </DropdownMenuSub>
              <DropdownMenuSeparator />
              <DropdownMenuItem variant="destructive">Move to trash</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <article className="border rounded-3 p-5">
          <p className="mb-3">Reduce friction between cart and paid plan without hiding tax or renewal terms.</p>
          <p className="fg-3 mb-0">
            Preview pane: {showPreview ? "on" : "off"} · Comments: {showComments ? "on" : "off"}
          </p>
        </article>
      </div>
    </main>
  );
}
