<!--
Into dev, not main. The title is a Conventional Commit: fix(css): …, feat(registry): …, docs: …
It becomes the commit on dev and decides the next version. See CONTRIBUTING.md.
-->

## What changes

<!-- What people see or have to do differently, and why. Closes #… -->

## Checks

- [ ] `npm run build`, `npm run lint` and the commands in CONTRIBUTING.md that fit the change
- [ ] Bootstrap 6 and Bootstrap 5.3 (`registry/_v5/`), or it only concerns one of them
- [ ] React and plain HTML render the same markup
- [ ] Docs updated, for both versions

For anything visible:

- [ ] Keyboard alone: every control is reachable, the focus ring shows, Escape closes what opened
- [ ] Light and dark mode
- [ ] Right to left (`dir="rtl"`) and a phone's width
- [ ] Screenshots below, before and after

## Breaking changes

<!-- "None", or what an existing project has to change. Then the title needs a "!". -->
