// The `theme` command's example on both CLI pages, written to match what packages/cli/src/theme.js prints.
export const themeCommand = "npx shadcn-bootstrap theme theme.css";

export const themeFile = `:root {
  --radius: 0.5rem;
  --background: 0 0% 100%;
  --primary: 262 83% 58%;
  --primary-foreground: 210 20% 98%;
  --shadow-sm: 0 1px 3px 0px hsl(0 0% 0% / 0.1);
}

.dark {
  --background: 224 71% 4%;
  --primary: 263 70% 50%;
  --primary-foreground: 210 20% 98%;
  --shadow-sm: 0 1px 3px 0px hsl(0 0% 0% / 0.4);
}`;

const warning = "! --shadow-sm isn't a color light-dark() can hold: its dark value goes in a rule of its own.";

export const themeOutput = `${warning}
✔ Updated styles/tokens.css (5 tokens from theme.css)
Tokens the theme doesn't set keep the zinc base color's values.`;

/** Bootstrap 6 follows the operating system, so it needs the dark rule a second time. */
export const themeStdout = (major: 5 | 6) => `${warning}
:root {
  --radius: 0.5rem;
  --background: light-dark(hsl(0 0% 100%), hsl(224 71% 4%));
  --primary: light-dark(hsl(262 83% 58%), hsl(263 70% 50%));
  --primary-foreground: hsl(210 20% 98%);
  --shadow-sm: 0 1px 3px 0px hsl(0 0% 0% / 0.1);
}

[data-bs-theme="dark"] {
  --shadow-sm: 0 1px 3px 0px hsl(0 0% 0% / 0.4);
}${
  major === 6
    ? `

@media (prefers-color-scheme: dark) {
  :root:not([data-bs-theme]) {
    --shadow-sm: 0 1px 3px 0px hsl(0 0% 0% / 0.4);
  }
}`
    : ""
}`;
