import { describe, expect, it } from "vitest";
import { addNamedImport, appendAfterImports, insertBeforeClosingTag, insertImports, wireAngularRoot } from "../src/wire.js";

describe("insertBeforeClosingTag", () => {
  it("keeps a one-line Next.js body valid", () => {
    const src = `export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
`;
    expect(insertBeforeClosingTag(src, "body", "<BootstrapClient />")).toBe(`export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
        <BootstrapClient />
      </body>
    </html>
  );
}
`);
  });

  it("inserts into a body whose tags are already on their own lines", () => {
    const src = `      <body>
        {children}
      </body>`;
    expect(insertBeforeClosingTag(src, "body", "<BootstrapClient />")).toBe(`      <body>
        {children}
        <BootstrapClient />
      </body>`);
  });
});

describe("insertImports", () => {
  it("puts Bootstrap and the tokens ahead of the app stylesheet", () => {
    const src = `import { StrictMode } from "react";
import "./index.css";
`;
    expect(
      insertImports(src, [
        `import "bootstrap/dist/css/bootstrap.min.css";`,
        `import "./styles/tokens.css";`,
        `import "bootstrap";`,
      ]),
    ).toBe(`import { StrictMode } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./styles/tokens.css";
import "bootstrap";
import "./index.css";
`);
  });
});

describe("wireAngularRoot", () => {
  it("adds afterNextRender to a constructor-less root component", () => {
    const src = `import { Component } from "@angular/core";

export class App {
  title = "app";
}
`;
    expect(wireAngularRoot(src)).toBe(`import { Component, afterNextRender } from "@angular/core";

export class App {
  constructor() {
    afterNextRender(() => import("bootstrap"));
  }

  title = "app";
}
`);
  });

  it("finds the body of a constructor whose parameters hold parentheses", () => {
    const src = `import { Component, Inject } from "@angular/core";
export class App {
  constructor(@Inject(DOCUMENT) private doc: Document) {
    console.log(doc);
  }
}
`;
    expect(wireAngularRoot(src)).toBe(`import { Component, Inject, afterNextRender } from "@angular/core";
export class App {
  constructor(@Inject(DOCUMENT) private doc: Document) {
    afterNextRender(() => import("bootstrap"));
    console.log(doc);
  }
}
`);
  });

  it("opens up an empty constructor body", () => {
    const src = `export class App {
  constructor(private x: number) {}
}
`;
    expect(wireAngularRoot(src)).toBe(`import { afterNextRender } from "@angular/core";
export class App {
  constructor(private x: number) {
    afterNextRender(() => import("bootstrap"));
  }
}
`);
  });

  it("skips parentheses inside strings in the parameter list", () => {
    const src = `export class App {
  constructor(@Inject("a)b") x: string) {
  }
}
`;
    expect(wireAngularRoot(src)).toContain(`constructor(@Inject("a)b") x: string) {\n    afterNextRender(() => import("bootstrap"));\n  }`);
  });

  it("changes nothing when it can't read the constructor", () => {
    const src = `import { Component } from "@angular/core";
export class App {
  constructor(private x: number
}
`;
    expect(wireAngularRoot(src)).toBe(src);
  });

  it("leaves a root that already loads Bootstrap alone", () => {
    const src = `import { Component, afterNextRender } from "@angular/core";
export class App {
  constructor() {
    afterNextRender(() => import("bootstrap"));
  }
}
`;
    expect(wireAngularRoot(src)).toBe(src);
  });
});

describe("addNamedImport", () => {
  it("extends an existing named import", () => {
    expect(addNamedImport(`import { Component } from "@angular/core";\n`, "@angular/core", "afterNextRender")).toBe(
      `import { Component, afterNextRender } from "@angular/core";\n`,
    );
  });
});

describe("appendAfterImports", () => {
  it("puts the block after the last import, with a blank line", () => {
    expect(appendAfterImports(`import a from "a";\nimport "./b.css";\n\nexport default 1;\n`, "load();")).toBe(
      `import a from "a";\nimport "./b.css";\n\nload();\n\nexport default 1;\n`,
    );
  });

  it("puts the block at the top of a file with no imports", () => {
    expect(appendAfterImports(`export default 1;\n`, "load();")).toBe(`load();\n\nexport default 1;\n`);
  });
});
