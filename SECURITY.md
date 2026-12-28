# Security policy

## Supported versions

| Version | Security fixes |
| --- | --- |
| The latest release on npm (`npm view shadcn-bootstrap version`) | Yes |
| Anything older | No: update to the latest release |

Before 1.0 there are no maintenance branches. A fix ships as a new patch release.

`shadcn-bootstrap` copies files into your project, so updating the package doesn't change the components you already have. When a fix touches a component, the release notes name it. To take it:

1. Run `npx shadcn-bootstrap@latest diff <name>`. Your project stays on the release it was set up with, so this prints the `init --registry` command that moves it to the latest one.
2. Commit your work, then run that command. It updates the tokens and the bridge, not your components.
3. Run `npx shadcn-bootstrap@latest diff <name>` again to see the change, and `npx shadcn-bootstrap@latest add <name>` to take it. If you've edited the component, `add` stops: copy the change into your file, or pass `--overwrite` to replace it.

## Report a vulnerability

Report it privately through GitHub: **[open a private report](https://github.com/achingachris/shadcn-bootstrap/security/advisories/new)** (the repository's **Security** tab, then **Report a vulnerability**). Don't open a public issue, discussion or pull request for it.

Please include:

- the version of shadcn-bootstrap, and of Bootstrap (5.3 or 6)
- what is affected: the CLI, a component or block, the CSS, or the docs site
- steps or a small project that reproduces it
- what an attacker could do with it

## What to expect

- A first answer within 7 days.
- Within 30 days, a fix or a plan with a date, for a report that is confirmed.
- Credit in the published advisory, unless you'd rather not be named.

Please keep the report private until a fixed version is on npm.

## In scope

- **The CLI** (`npx shadcn-bootstrap`): writing outside the project, running commands it shouldn't, or trusting registry content it shouldn't.
- **Components, blocks and their scripts**: for example, a prop that puts unescaped HTML in the page.
- **The release process**: the GitHub workflows and the npm package.

Vulnerabilities in Bootstrap itself go to the Bootstrap team: see [their security policy](https://github.com/twbs/bootstrap/security/policy). If ours makes one worse, or pins a version that has one, tell us too.

The published package has no runtime dependencies. Alerts in development tooling (the docs site, the test tools) are welcome as ordinary issues, unless they can affect what gets published.
