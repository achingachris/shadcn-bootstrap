"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
} from "@/components/ui/code-block";

const files = {
  "theme.css": [
    ":root {",
    "  --primary: light-dark(#18181b, #fafafa);",
    "  --radius: 0.5rem;",
    "}",
  ],
  "layout.tsx": [
    "import 'bootstrap/dist/css/bootstrap.min.css';",
    "import 'shadcn-bootstrap/dist/css/shadcn-bootstrap.css';",
    "",
    "export default function RootLayout({ children }) {",
    "  return <html lang=\"en\"><body>{children}</body></html>;",
    "}",
  ],
};

export default function Page() {
  const [file, setFile] = useState<keyof typeof files>("layout.tsx");
  const lines = files[file];

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style={{ maxWidth: "56rem" }}>
      <header className="d-flex flex-wrap align-items-end justify-content-between gap-2">
        <div>
          <p className="fg-3 small mb-1">Snippet</p>
          <h1 className="h2 mb-0" style={{ letterSpacing: "-0.04em" }}>
            Code block with copy
          </h1>
        </div>
        <div className="d-inline-flex border p-1 gap-1" style={{ borderRadius: "var(--radius)" }}>
          {(Object.keys(files) as (keyof typeof files)[]).map((name) => (
            <Button key={name} type="button" size="sm" variant={file === name ? "default" : "ghost"} aria-pressed={file === name} onClick={() => setFile(name)}>
              {name}
            </Button>
          ))}
        </div>
      </header>

      <CodeBlock>
        <CodeBlockHeader>
          <CodeBlockTitle>{file}</CodeBlockTitle>
          <CodeBlockActions>
            <CodeBlockCopyButton value={lines.join("\n")} />
          </CodeBlockActions>
        </CodeBlockHeader>
        <CodeBlockContent lineNumbers>
          {lines.map((line, i) => (
            <CodeBlockLine key={i} variant={i === 1 ? "highlighted" : undefined}>
              {line || " "}
            </CodeBlockLine>
          ))}
        </CodeBlockContent>
      </CodeBlock>
    </main>
  );
}
