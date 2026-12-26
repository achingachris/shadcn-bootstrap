import { describe, expect, it } from "vitest";
import { appendAfterImports, insertBeforeClosingTag, insertImports } from "../src/wire.js";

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
