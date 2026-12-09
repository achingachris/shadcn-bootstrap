---
name: shadcn-bootstrap-design
description: >
  Design blocks, docs pages, and component CSS in this repository using the
  vendored UI UX Pro Max skill without leaving shadcn-bootstrap's tokens or
  Bootstrap 6. Use when adding or restyling a block, a marketing section, a
  docs example, or component CSS, when a layout looks like every other card,
  or when choosing type, color, spacing, motion, or an empty state.
---

# Design UI in this repository

Read `.cursor/skills/ui-ux-pro-max/SKILL.md` and run its search before inventing a layout. Then apply the result with the rules below. Those rules win when the search disagrees with them.

The same folders are linked from `.claude/skills/` for Claude Code. This skill is for agents working in this repo. It is not one of the published skills in `skills/`.

## Workflow

1. Run the search from the vendored skill directory. Python 3, no extra packages.

   ```bash
   python3 .cursor/skills/ui-ux-pro-max/scripts/search.py "<product> <keywords>" --design-system -p "Acme"
   python3 .cursor/skills/ui-ux-pro-max/scripts/search.py "<concern>" --domain ux
   python3 .cursor/skills/ui-ux-pro-max/scripts/search.py "<concern>" --domain style
   python3 .cursor/skills/ui-ux-pro-max/scripts/search.py "<concern>" --stack shadcn
   ```

   Use one dominant intent and 2 to 5 terms. If the first result is empty or off, retry once with a narrower query. Do not persist a `design-system/` master into this repo.

2. Keep what the search says about structure, hierarchy, spacing, contrast, focus, labels, motion, and responsive behavior.

3. Drop what conflicts with this repo, and say so in the reply:
   - No new hex palette, no new font family, no glassmorphism, and no "avoid dark mode". Colors and type come from `packages/css/themes/themes.mjs`. Both light and dark are required.
   - When a design-system result fights the tokens, follow the style search. Minimalism and Swiss style (hairline rules, type hierarchy, spacious layout, one inverted surface) fits the tokens and both color modes.
   - The shadcn stack notes are about labels, focus, and form structure. Implement them with this repo's components and Bootstrap 6 classes, not Tailwind or Radix.

4. Build the section so it is not the same card as the one next to it. Vary the composition: a type lockup, a hairline list, a split, a full-bleed band, a table, an inverted surface. One CSS file still serves every framework, so the classes stay the same across React, Vue, and Angular.

5. Check the page in `npm run docs:dev` at `/view/<name>/`: light, dark, `dir="rtl"`, a 375px width, keyboard focus, and any control the section has (a switch, a form, a tab).

## Rules that keep the search honest

- Bootstrap 6 alpha class names. Confirm each one in `node_modules/bootstrap/dist/css/bootstrap.css`. Responsive utilities are prefixed: `md:d-flex`, `lg:grid-cols-3`, not `d-md-flex`.
- Component CSS and block CSS modules go in `@layer custom`. Tokens are edited only in `packages/css/themes/themes.mjs`. Colors are `light-dark()`. Do not wrap lengths in it.
- `h1` through `h6` set their own color outside any layer, so a heading on an inverted surface (`background: var(--foreground); color: var(--background)`) needs `color: inherit` inline. A button on that surface sets `--bs-btn-color`, `--bs-btn-bg`, `--bs-btn-border-color`, and the hover pair. An inline `background` on the button is not enough.
- Forms use `Field`, `FieldLabel`, and `Input`. The label is visible. The placeholder is not the only name of the field.
- Icons are Lucide, already listed in the block's `dependencies`. No emoji icons.
- Motion is short, and `prefers-reduced-motion` disables it. Counters and carousels respect that.
- Inverted surfaces, images, and focus rings must read in both color modes. Body text stays at or above 4.5:1.
- Do not install packages for this skill. Search results are recommendations. `AGENTS.md` and the user win when they disagree.
