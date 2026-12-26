"use client";

import { Bold, Italic, List, ListOrdered, Underline } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

import styles from "./page.module.css";

function run(command: string, value?: string) {
  document.execCommand(command, false, value);
}

export default function Page() {
  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-3" style={{ maxWidth: "40rem" }}>
      <header>
        <h1 className="h3 mb-1" style={{ letterSpacing: "-0.03em" }}>
          Rich text
        </h1>
        <p className="fg-3 mb-0">Toolbar applies formatting to the selection.</p>
      </header>

      <div className="border" style={{ borderRadius: "var(--radius)" }}>
        <div
          className="d-flex flex-wrap align-items-center gap-1 p-2 border-bottom"
          role="toolbar"
          aria-label="Formatting"
          // Keeps the selection in the editor while a button is pressed.
          onMouseDown={(event) => event.preventDefault()}
        >
          <Button type="button" size="sm" variant="ghost" aria-label="Bold" onClick={() => run("bold")}>
            <Bold size={14} aria-hidden="true" />
          </Button>
          <Button type="button" size="sm" variant="ghost" aria-label="Italic" onClick={() => run("italic")}>
            <Italic size={14} aria-hidden="true" />
          </Button>
          <Button type="button" size="sm" variant="ghost" aria-label="Underline" onClick={() => run("underline")}>
            <Underline size={14} aria-hidden="true" />
          </Button>
          <Separator orientation="vertical" className="mx-1 align-self-stretch" />
          <Button type="button" size="sm" variant="ghost" aria-label="Bullet list" onClick={() => run("insertUnorderedList")}>
            <List size={14} aria-hidden="true" />
          </Button>
          <Button type="button" size="sm" variant="ghost" aria-label="Numbered list" onClick={() => run("insertOrderedList")}>
            <ListOrdered size={14} aria-hidden="true" />
          </Button>
        </div>
        <div
          className={styles.editor}
          contentEditable
          suppressContentEditableWarning
          role="textbox"
          aria-multiline="true"
          aria-label="Post body"
        >
          <p>Ship the form blocks with clear labels and short helper text.</p>
        </div>
      </div>
    </main>
  );
}
