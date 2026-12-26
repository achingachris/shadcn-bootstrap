// Installs the packed npm package into fresh projects outside the repository, as a user would:
// npm pack, then init, add button dialog, and a production build, for each framework on each
// Bootstrap version.
//
//   npm run test:install                                    everything (Next.js, React, HTML, Django)
//   npm run test:install -- --framework django              one framework (repeatable, or next,react)
//   npm run test:install -- --framework next --bootstrap 5  one project, for a CI matrix
//
//   --jobs <n>      projects at a time (default 2)
//   --django <v>    the pip version specifier (default ">=5.2")
//   --python <bin>  the Python that makes Django's virtual environment (default python3)
//   --keep          leave the projects on disk and print where they are
//
// `npm run test:install` builds dist/ first. Next.js and React need npm's registry, Django needs PyPI.
import { spawn } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const FRAMEWORKS = ["next", "react", "html", "django"];

const options = { framework: [], bootstrap: [], jobs: "2", django: ">=5.2", python: process.env.PYTHON || "python3", keep: false };
const argv = process.argv.slice(2);
while (argv.length) {
  const [key, inline] = argv.shift().replace(/^--/, "").split(/=(.*)/s);
  if (!(key in options)) stop(`Unknown option --${key}.`);
  if (key === "keep") options.keep = true;
  else {
    const value = inline ?? argv.shift();
    if (!value) stop(`--${key} needs a value.`);
    if (Array.isArray(options[key])) options[key].push(...value.split(","));
    else options[key] = value;
  }
}
const frameworks = options.framework.length ? options.framework : FRAMEWORKS;
const majors = options.bootstrap.length ? options.bootstrap : ["6", "5"];
for (const f of frameworks) if (!FRAMEWORKS.includes(f)) stop(`--framework takes ${FRAMEWORKS.join(", ")}, not "${f}".`);
for (const m of majors) if (!["5", "6"].includes(m)) stop(`--bootstrap takes 5 or 6, not "${m}".`);
const jobs = Number(options.jobs);
if (!Number.isInteger(jobs) || jobs < 1) stop(`--jobs takes a whole number, not "${options.jobs}".`);

function stop(message) {
  console.error(message);
  process.exit(2);
}

/** Runs a command; resolves with its output, or throws with the end of it. */
function run(cwd, command, args, env = {}) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, {
      cwd,
      // Not this repository's npm settings: `npm run` hands its own down.
      env: { ...Object.fromEntries(Object.entries(process.env).filter(([k]) => !/^npm_(package|lifecycle|command|config_local_prefix)/i.test(k))), CI: "1", NEXT_TELEMETRY_DISABLED: "1", ...env },
      shell: process.platform === "win32",
    });
    let out = "";
    child.stdout.on("data", (d) => (out += d));
    child.stderr.on("data", (d) => (out += d));
    child.on("error", reject);
    child.on("close", (code) => (code === 0 ? resolve(out) : reject(new Error(`${command} ${args.join(" ")} exited with ${code}\n${out.slice(-4000)}`))));
  });
}

function check(condition, message) {
  if (!condition) throw new Error(message);
}
const read = (...path) => readFileSync(join(...path), "utf8");
function write(dir, files) {
  for (const [path, contents] of Object.entries(files)) {
    mkdirSync(dirname(join(dir, path)), { recursive: true });
    writeFileSync(join(dir, path), typeof contents === "string" ? contents : `${JSON.stringify(contents, null, 2)}\n`);
  }
}
/** Every file under a folder with this extension, joined. */
const allOf = (dir, ext) =>
  readdirSync(dir, { recursive: true, withFileTypes: true })
    .filter((e) => e.isFile() && e.name.endsWith(ext))
    .map((e) => read(e.parentPath, e.name))
    .join("\n");

const temp = mkdtempSync(join(tmpdir(), "sb-install-"));
check(relative(ROOT, temp).startsWith(".."), `${temp} is inside the repository`);

// --- The package --------------------------------------------------------------------------------

check(existsSync(join(ROOT, "dist/bin/cli.js")), "No dist/: run npm run build first.");
const [packed] = JSON.parse((await run(ROOT, "npm", ["pack", "--json", "--ignore-scripts", "--pack-destination", temp])).replace(/^[^[]*/, ""));
const tarball = join(temp, packed.filename);
const stray = packed.files.filter((f) => !/^(dist\/|package\.json$|README|LICENSE|CHANGELOG)/.test(f.path));
check(!stray.length, `The package has files it shouldn't: ${stray.map((f) => f.path).join(", ")}`);
console.log(`Packed ${packed.filename} (${packed.files.length} files, ${(packed.size / 1e6).toFixed(1)} MB)`);

// The projects without a package.json run it from here, as npx does from its cache.
const tool = join(temp, "tool");
write(tool, { "package.json": { private: true } });
if (frameworks.some((f) => f === "html" || f === "django")) await run(tool, "npm", ["install", "--no-audit", "--no-fund", tarball]);
const registry = (major) => JSON.parse(read(ROOT, "dist/registry", major === "5" ? "v5" : "", "registry.json"));

// --- The projects -------------------------------------------------------------------------------

// One dialog, opened by a button, written with the installed components.
const REACT_DEMO = `import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

export function Demo() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Open it</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Installed</DialogTitle>
          <DialogDescription>From the packed package.</DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
}
`;
const REACT_DEPS = { react: "^19", "react-dom": "^19" };
const REACT_DEV = { "@types/node": "^22", "@types/react": "^19", "@types/react-dom": "^19", typescript: "^5" };

/** npm projects: install the tarball as a dependency too, so a peer range that rejects Bootstrap fails here. */
async function npmProject(dir, major) {
  const npm = (...args) => run(dir, "npm", [...args, "--no-audit", "--no-fund"]);
  await npm("install");
  await npm("install", "--save-dev", tarball);
  const cli = (...args) => run(dir, "npx", ["--no-install", "shadcn-bootstrap", ...args]);
  await cli("init", "-y", "--bootstrap", major);
  await cli("add", "button", "dialog");
  await cli("diff");
  const { dependencies } = JSON.parse(read(dir, "package.json"));
  check(dependencies.bootstrap === registry(major).bootstrap.version, `package.json has bootstrap ${dependencies.bootstrap}`);
  await npm("run", "build");
}

/** The CSS a page gets: Bootstrap's, the tokens and the copied components. */
function checkCss(css) {
  for (const part of ["--bs-", ".btn"]) check(css.includes(part), `The built CSS has no ${part}`);
  // Lightning CSS (Vite's and Next.js's minifier) writes light-dark() as a pair of variables for older browsers.
  check(/--primary:\s*(light-dark\(|var\(--lightningcss-light,)/.test(css), "The built CSS has no --primary with a light and a dark color");
}

const PROJECTS = {
  async next(dir, major) {
    write(dir, {
      "package.json": { name: "next-app", private: true, scripts: { build: "next build" }, dependencies: { next: "latest", ...REACT_DEPS }, devDependencies: REACT_DEV },
      "tsconfig.json": {
        compilerOptions: {
          target: "ES2022", lib: ["dom", "dom.iterable", "esnext"], strict: true, noEmit: true, module: "esnext", moduleResolution: "bundler",
          jsx: "react-jsx", skipLibCheck: true, esModuleInterop: true, isolatedModules: true, resolveJsonModule: true, incremental: true,
          plugins: [{ name: "next" }], paths: { "@/*": ["./*"] },
        },
        include: ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
        exclude: ["node_modules"],
      },
      "app/layout.tsx": `export const metadata = { title: "Install test" };\n\nexport default function RootLayout({ children }: { children: React.ReactNode }) {\n  return (\n    <html lang="en">\n      <body>{children}</body>\n    </html>\n  );\n}\n`,
      "app/page.tsx": `import { Demo } from "@/components/demo";\n\nexport default function Page() {\n  return <Demo />;\n}\n`,
      "components/demo.tsx": REACT_DEMO,
    });
    await npmProject(dir, major);
    check(read(dir, ".next/server/app/index.html").includes("Open it"), "The built page doesn't have the button");
    checkCss(allOf(join(dir, ".next/static"), ".css"));
  },

  async react(dir, major) {
    write(dir, {
      "package.json": {
        name: "vite-app", private: true, type: "module", scripts: { build: "tsc --noEmit && vite build" }, dependencies: REACT_DEPS,
        devDependencies: { ...REACT_DEV, vite: "latest", "@vitejs/plugin-react": "latest" },
      },
      "tsconfig.json": {
        compilerOptions: {
          target: "ES2022", lib: ["dom", "dom.iterable", "esnext"], strict: true, noEmit: true, module: "esnext", moduleResolution: "bundler",
          jsx: "react-jsx", skipLibCheck: true, types: ["vite/client"], paths: { "@/*": ["./src/*"] },
        },
        include: ["src"],
      },
      "vite.config.ts": `import path from "node:path";\nimport react from "@vitejs/plugin-react";\nimport { defineConfig } from "vite";\n\nexport default defineConfig({ plugins: [react()], resolve: { alias: { "@": path.resolve(import.meta.dirname, "src") } } });\n`,
      "index.html": `<!doctype html>\n<html lang="en">\n<head><title>Install test</title></head>\n<body><div id="root"></div><script type="module" src="/src/main.tsx"></script></body>\n</html>\n`,
      "src/main.tsx": `import { createRoot } from "react-dom/client";\nimport { Demo } from "./demo";\n\ncreateRoot(document.getElementById("root")!).render(<Demo />);\n`,
      "src/demo.tsx": REACT_DEMO,
    });
    await npmProject(dir, major);
    checkCss(allOf(join(dir, "dist"), ".css"));
    check(allOf(join(dir, "dist"), ".js").includes("Open it"), "The built script doesn't have the button");
  },

  async html(dir, major) {
    write(dir, { "index.html": `<!doctype html>\n<html lang="en">\n<head>\n  <title>Install test</title>\n</head>\n<body>\n  <p>Hi</p>\n</body>\n</html>\n` });
    const cli = toolCli(dir);
    await cli("init", "-y", "--bootstrap", major);
    await cli("add", "button", "dialog");
    await cli("diff");
    const page = read(dir, "index.html");
    checkBootstrapTags(page, major);
    const sheets = [...page.matchAll(/<link rel="stylesheet" href="([^":]+)"/g)].map((m) => m[1]);
    check(sheets.join() === "css/tokens.css,css/bridge.css,css/components/index.css", `index.html links ${sheets.join(", ")}`);
    const css = sheets.map((href) => withImports(join(dir, href), dir)).join("\n");
    for (const part of ["--primary", ".btn", major === "5" ? ".modal" : ".dialog"]) check(css.includes(part), `The linked CSS has no ${part}`);
  },

  async django(dir, major) {
    const venv = join(dir, ".venv");
    await run(dir, options.python, ["-m", "venv", venv]);
    const bin = join(venv, process.platform === "win32" ? "Scripts" : "bin");
    const python = (...args) => run(dir, join(bin, "python"), args);
    await python("-m", "pip", "install", "--quiet", "--disable-pip-version-check", `Django${options.django}`);
    await python("-m", "django", "startproject", "mysite", ".");

    const cli = toolCli(dir);
    const printed = await cli("init", "-y", "--bootstrap", major);
    await cli("add", "button", "card", "dialog", "table", "django-forms");
    await cli("diff");
    check(!existsSync(join(dir, "templates/base.html")), "init made a base template");

    // The base template from the tags init prints, as a reader would paste them.
    const block = (from) => printed.slice(printed.indexOf(from)).split("\n").slice(1).join("\n").match(/^(?: {4}.*\n)+/)[0].replace(/^ {4}/gm, "");
    const [head, scripts, settings] = [block("! Add these to the <head>"), block("! Add these to the end"), block("! Add these to settings.py")];
    write(dir, {
      "templates/base.html": `<!doctype html>\n<html lang="en">\n<head>\n<title>Install test</title>\n${head}</head>\n<body>\n<main>{% block content %}{% endblock %}</main>\n${scripts}</body>\n</html>\n`,
      "templates/page.html": `{% extends "base.html" %}
{% block content %}
{% include "ui/button.html" with label=label type="submit" only %}
{% include "ui/button.html" with label="Docs" href="/docs/" variant="outline" size="sm" class="ms-auto" attrs=attrs only %}
{% include "ui/card.html" with title="Outer" heading="h1" description="A card" body="inner.html" %}
{% include "ui/dialog.html" with id="ask" trigger="Open it" title="Sure?" description="It stays." body="ask.html" submit="Yes" form_id="ask-form" %}
{% include "ui/table.html" with columns=columns rows=rows caption="Things" only %}
{% include "ui/table.html" with columns=columns rows=none empty="Empty table" only %}
<form method="post" id="contact" novalidate>{% csrf_token %}{{ form }}</form>
{% endblock %}\n`,
      "templates/inner.html": `<p class="page-value">{{ page_value }}</p>{% include "ui/card.html" with text="Inner" %}\n`,
      "templates/ask.html": `<form id="ask-form" method="post">{% csrf_token %}</form>\n`,
      "mysite/forms.py": DJANGO_FORMS,
      "mysite/views.py": DJANGO_VIEWS,
      "mysite/urls.py": `from django.urls import path\n\nfrom . import views\n\nurlpatterns = [path("", views.page)]\n`,
      "mysite/tests.py": DJANGO_TESTS.replace("%BOOTSTRAP%", major),
    });
    const file = join(dir, "mysite/settings.py");
    const source = read(file);
    const configured = source.replace(/(["'])DIRS\1: \[\]/, `"DIRS": [BASE_DIR / "templates"]`);
    check(configured !== source, "startproject's settings.py has no empty DIRS to fill");
    writeFileSync(
      file,
      `${configured}\n${settings}STATIC_ROOT = BASE_DIR / "collected"\nSTORAGES = {\n    "default": {"BACKEND": "django.core.files.storage.FileSystemStorage"},\n    "staticfiles": {"BACKEND": "django.contrib.staticfiles.storage.ManifestStaticFilesStorage"},\n}\n`,
    );
    await python("manage.py", "check", "--fail-level", "WARNING");
    await python("manage.py", "collectstatic", "--noinput", "--verbosity", "0");
    await python("manage.py", "test", "mysite");
  },
};

const toolCli = (dir) => (...args) => run(dir, process.execPath, [join(tool, "node_modules/shadcn-bootstrap/dist/bin/cli.js"), ...args]);

/** The page loads the Bootstrap version it should, with the hash of the file npm has. */
function checkBootstrapTags(page, major) {
  const { bootstrap } = registry(major);
  for (const [attribute, { href, src, integrity }] of [["href", bootstrap.css], ["src", bootstrap.js]]) {
    check(page.includes(`${attribute}="${href ?? src}" integrity="${integrity}"`), `The page has no ${href ?? src}`);
    const local = join(ROOT, "node_modules", major === "5" ? "bootstrap5" : "bootstrap", (href ?? src).split(/bootstrap@[^/]+\//)[1]);
    const hash = `sha384-${createHash("sha384").update(readFileSync(local)).digest("base64")}`;
    check(hash === integrity, `The integrity of ${href ?? src} isn't its file's`);
  }
}

/** A stylesheet with its relative @imports followed; a missing one throws. */
function withImports(file, dir) {
  check(existsSync(file), `${relative(dir, file)} doesn't exist`);
  return readFileSync(file, "utf8").replace(/@import "(\.\/[^"]+)";/g, (_, path) => withImports(join(dirname(file), path), dir));
}

const DJANGO_FORMS = `from bootstrap_forms import BootstrapFormMixin
from django import forms

PLANS = [("free", "Free"), ("pro", "Pro")]


class ContactForm(BootstrapFormMixin, forms.Form):
    email = forms.EmailField(help_text="We <b>never</b> share it.")
    message = forms.CharField(widget=forms.Textarea, min_length=5)
    plan = forms.ChoiceField(choices=[("", "Pick one"), *PLANS])
    billing = forms.ChoiceField(choices=PLANS, widget=forms.RadioSelect, help_text="Monthly.")
    topics = forms.MultipleChoiceField(choices=[("Group", PLANS)], widget=forms.CheckboxSelectMultiple)
    terms = forms.BooleanField(label="Accept the terms", help_text="All of them.")
    day = forms.DateField(widget=forms.SelectDateWidget(years=[2026]), required=False)
    token = forms.CharField(widget=forms.HiddenInput, required=False)
    note = forms.CharField(required=False, widget=forms.TextInput(attrs={"class": "mine"}))

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.fields["late"] = forms.CharField(required=False)

    def clean(self):
        raise forms.ValidationError("The form as a whole is wrong.")


class PlainForm(forms.Form):
    name = forms.CharField()
`;

const DJANGO_VIEWS = `from django.shortcuts import render

from .forms import ContactForm


def page(request):
    context = {
        "form": ContactForm(request.POST or None),
        "label": "Save & go",
        "attrs": {"data-extra": "a&b"},
        "columns": ["Name", {"label": "Total", "url": "?sort=total", "sort": "descending", "class": "text-end"}],
        "rows": [["<i>One</i>", 1]],
        "page_value": "from the page",
    }
    return render(request, "page.html", context)
`;

const DJANGO_TESTS = `import re
from html.parser import HTMLParser
from pathlib import Path

from django.conf import settings
from django.test import SimpleTestCase

from .forms import ContactForm, PlainForm

BOOTSTRAP = "%BOOTSTRAP%"
CHECK, RADIO, SELECT = (
    ("check", "radio", "form-control") if BOOTSTRAP == "6" else ("form-check-input", "form-check-input", "form-select")
)


class Tags(HTMLParser):
    """Every start tag as (name, attributes), and the tags left open."""

    VOID = {"input", "link", "meta", "br", "hr", "img"}

    def __init__(self, html):
        super().__init__()
        self.tags, self.open = [], []
        self.feed(html)

    def handle_starttag(self, tag, attrs):
        self.tags.append((tag, dict(attrs)))
        if tag not in self.VOID:
            self.open.append(tag)

    def handle_endtag(self, tag):
        assert self.open and self.open[-1] == tag, f"</{tag}> closes {self.open[-3:]}"
        self.open.pop()

    def by_id(self, name):
        return next(attrs for _, attrs in self.tags if attrs.get("id") == name)


class PageTests(SimpleTestCase):
    def test_get(self):
        response = self.client.get("/")
        self.assertEqual(response.status_code, 200)
        html = response.content.decode()
        page = Tags(html)
        self.assertEqual(page.open, [])
        ids = [attrs["id"] for _, attrs in page.tags if "id" in attrs]
        self.assertEqual(len(ids), len(set(ids)), "ids repeat")
        self.assertIn("Save &amp; go</button>", html)
        self.assertIn('data-extra="a&amp;b"', html)
        self.assertIn("&lt;i&gt;One&lt;/i&gt;", html)
        self.assertIn("Empty table", html)
        self.assertIn('aria-sort="descending"', html)
        self.assertIn("from the page", html)
        # A card in a card's body doesn't inherit its title.
        self.assertEqual(html.count("Outer"), 1)
        self.assertIn('aria-labelledby="ask-title"', html)
        self.assertIn('form="ask-form"', html)
        self.assertNotIn("aria-invalid", html)
        self.assertNotIn('class="field-error', html)
        self.assertNotIn("None", html)

    def test_static_files(self):
        # DEBUG is off in tests, so the URLs are the hashed ones; every @import has to resolve too.
        html = self.client.get("/").content.decode()
        sheets = re.findall(r'href="/?static/([^"]+[.]css)"', html)
        self.assertEqual([s.split(".")[0] for s in sheets], ["css/tokens", "css/bridge", "css/components/index"])
        root = Path(settings.STATIC_ROOT)
        index = (root / sheets[2]).read_text()
        imports = re.findall(r'@import (?:url[(])?"([^"]+)"', index)
        self.assertGreater(len(imports), 5)
        for sheet in imports:
            self.assertRegex(sheet, r"[.][0-9a-f]{12}[.]css$")
            self.assertTrue((root / "css/components" / sheet).is_file(), sheet)

    def test_invalid_form(self):
        html = self.client.post("/", {"email": "nope", "message": "Hi", "day_year": "2026"}).content.decode()
        page = Tags(html)
        self.assertEqual(page.open, [])
        alert = "alert theme-danger" if BOOTSTRAP == "6" else "alert alert-danger"
        self.assertIn(f'class="{alert}', html)
        self.assertIn("The form as a whole is wrong.", html)

        for name, css in [("email", "form-control"), ("message", "form-control"), ("plan", SELECT), ("terms", CHECK)]:
            control = page.by_id(f"id_{name}")
            self.assertEqual(control["class"], css, name)
            self.assertEqual(control["aria-invalid"], "true", name)
            described = control["aria-describedby"].split()
            self.assertIn(f"id_{name}_error", described)
            for target in described:
                page.by_id(target)
            self.assertIn("field-error", page.by_id(f"id_{name}_error")["class"])

        # Choices: the fieldset has the description, and each input its class.
        fieldsets = [attrs for tag, attrs in page.tags if tag == "fieldset"]
        described = " ".join(attrs.get("aria-describedby") or "" for attrs in fieldsets)
        self.assertIn("id_billing_helptext id_billing_error", described)
        self.assertIn("id_topics_error", described)
        for name, css in [("billing", RADIO), ("topics", CHECK)]:
            inputs = [attrs for tag, attrs in page.tags if tag == "input" and attrs.get("name") == name]
            self.assertEqual(len(inputs), 2)
            for attrs in inputs:
                self.assertEqual((attrs["class"], attrs["aria-invalid"]), (css, "true"))
                self.assertTrue(any(tag == "label" and label.get("for") == attrs["id"] for tag, label in page.tags))

        self.assertNotIn("class", page.by_id("id_token"))
        self.assertEqual(page.by_id("id_note")["class"], "mine form-control")
        self.assertEqual(page.by_id("id_late")["class"], "form-control")
        self.assertEqual(page.by_id("id_day_month")["class"], SELECT)
        self.assertIn("We <b>never</b> share it.", html)

    def test_escaping(self):
        form = ContactForm({"email": '"><script>x</script>'})
        self.assertNotIn("<script>", str(form))

    def test_other_forms_stay_as_they_are(self):
        self.assertNotIn("form-control", str(PlainForm({})))
        self.assertIn('class="errorlist"', str(PlainForm({})))
`;

// --- Run them -----------------------------------------------------------------------------------

const queue = frameworks.flatMap((framework) => majors.map((major) => ({ framework, major })));
const failed = [];
async function worker() {
  for (let next = queue.shift(); next; next = queue.shift()) {
    const { framework, major } = next;
    const name = `${framework} on Bootstrap ${major}`;
    const dir = join(temp, `${framework}-${major}`);
    const started = Date.now();
    mkdirSync(dir);
    try {
      await PROJECTS[framework](dir, major);
      console.log(`✓ ${name} (${Math.round((Date.now() - started) / 1000)}s)`);
    } catch (err) {
      failed.push(name);
      console.error(`✗ ${name}\n${err.message.replace(/^/gm, "    ")}`);
    }
  }
}
await Promise.all(Array.from({ length: Math.min(jobs, queue.length) }, worker));

if (options.keep) console.log(`Projects are in ${temp}`);
else rmSync(temp, { recursive: true, force: true });
if (failed.length) {
  console.error(`\nFailed: ${failed.join(", ")}`);
  process.exit(1);
}
