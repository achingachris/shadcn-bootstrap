# Contributing

Thanks for helping. This page covers the setup, the branches and the checks. [AGENTS.md](AGENTS.md) has the full rules for the CSS, the components, the docs and the skills: read the parts you're about to touch. By taking part you agree to the [code of conduct](CODE_OF_CONDUCT.md).

Found a security problem? Don't open an issue: see [SECURITY.md](SECURITY.md).

## Set up

You need Node 22.23 or later (`.nvmrc` has the version CI uses).

```bash
git clone https://github.com/<you>/shadcn-bootstrap.git
cd shadcn-bootstrap
npm install
npm run build
npm run docs:dev
```

The docs run at http://localhost:4321, with every component and block.

## Branches

```
your branch -> dev -> main
```

1. Branch from an up-to-date `dev`.
2. Open your pull request **into `dev`**. A pull request from a fork into `main` fails its check.
3. The maintainer merges `dev` into `main`, and release-please opens the release pull request from there.

Never change `version` in `package.json`, `.release-please-manifest.json` or `CHANGELOG.md`: release-please writes them.

## Titles are Conventional Commits

Pull requests are squash-merged, so the **title** becomes the commit and decides the next version:

| Change | Title | Before 1.0 | From 1.0 |
| --- | --- | --- | --- |
| Bug, accessibility or style fix | `fix(css): …` | patch | patch |
| New component, block or CLI option | `feat(registry): …` | minor | minor |
| Breaking change | `feat(css)!: …` | minor | major |
| Docs site, tests, CI or tooling | `docs: …`, `test: …`, `ci: …`, `chore: …` | no release | no release |

Breaking means a class, token, prop, `data-slot`, CLI option or registry path that is renamed or removed, or a new required Bootstrap version. Say in the pull request what people have to change.

## Check your change

| Command | When |
| --- | --- |
| `npm run build` | Always. It fails on an invalid manifest |
| `npm run lint` | You changed CSS |
| `npm test` | You changed the CLI, the registry or a build script |
| `npm run typecheck:changed` | You changed a component or a block |
| `npm run size` | You changed CSS: the bundles have a size budget. Run it after a build |
| `npm run test:browser` | You changed how a component behaves, or its markup. Needs Firefox and [geckodriver](https://github.com/mozilla/geckodriver/releases) |
| `npm run test:install` | You changed what `init` or `add` write |
| `npm run test:visual` | You changed how something looks |
| `npm run docs:build` | You changed the docs, an example, or a manifest |

CI runs all of them on your pull request. The visual one is a report: it can't fail the run.

Then look at the affected pages in light and dark, with `dir="rtl"`, at a phone's width, and with the keyboard alone.

A component has a version for each Bootstrap: `registry/<name>/` for 6 and `registry/_v5/<name>/` for 5.3. A change to one usually needs the same change in the other, and in the plain HTML example.

## Good first steps

- An [open issue](https://github.com/achingachris/shadcn-bootstrap/issues), after saying on it that you're taking it.
- A bug report with a small reproduction, using the form.
- A new component or block: open an issue first, so we agree on its name and API before you write it.

Contributions are published under the project's [MIT license](LICENSE).
