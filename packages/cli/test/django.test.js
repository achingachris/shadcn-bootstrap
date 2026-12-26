// Django projects: detection, the tags init prints, and the templates add copies. The templates
// themselves run in scripts/test-install.mjs and examples/django-dashboard, which need Python.
import { existsSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { NEXT, VUE, json, project, read, root, run } from "./helpers.js";

const BASE = `<!doctype html>\n<html lang="en">\n<head>\n</head>\n<body>{% block content %}{% endblock %}</body>\n</html>\n`;
const DJANGO = { "manage.py": "#!/usr/bin/env python\n", "templates/base.html": BASE, "index.html": BASE };
const files = (dir) => readdirSync(dir, { recursive: true }).map((f) => f.split("\\").join("/")).sort();

describe("Django", () => {
  it.each([["6", ` type="module"`], ["5", ""]])("init --bootstrap %s prints the tags and edits no template", (major, type) => {
    const dir = project(DJANGO);
    const init = run(dir, ["init", "-y", "--bootstrap", major]);
    expect(init.status).toBe(0);
    expect(init.out).toContain("Detected: Django");
    const { bootstrap } = json(root, `dist/registry/${major === "5" ? "v5/" : ""}registry.json`);
    const tags = [
      "{% load static %}",
      `<link rel="stylesheet" href="${bootstrap.css.href}" integrity="${bootstrap.css.integrity}" crossorigin="anonymous">`,
      `<link rel="stylesheet" href="{% static 'css/tokens.css' %}">`,
      `<link rel="stylesheet" href="{% static 'css/bridge.css' %}">`,
      `<link rel="stylesheet" href="{% static 'css/components/index.css' %}">`,
    ];
    expect(init.out).toContain(tags.map((t) => `    ${t}\n`).join(""));
    expect(init.out).toContain(`<script${type} src="${bootstrap.js.src}" integrity="${bootstrap.js.integrity}" crossorigin="anonymous"></script>`);
    expect(init.out).toContain(`STATICFILES_DIRS = [BASE_DIR / "static"]`);
    expect(init.out).not.toContain("npm install");
    expect(read(dir, "templates/base.html")).toBe(BASE);
    expect(read(dir, "index.html")).toBe(BASE);
    expect(json(dir, "components.json")).toMatchObject({ framework: "django", paths: { styles: "static/css", templates: "templates" } });
    expect(files(dir).filter((f) => f.startsWith("static/css/"))).toEqual(["static/css/bridge.css", "static/css/components", "static/css/components/index.css", "static/css/tokens.css"]);
  });

  it.each(["6", "5"])("add copies the CSS and the template of a component (Bootstrap %s)", (major) => {
    const dir = project(DJANGO);
    run(dir, ["init", "-y", "--bootstrap", major]);
    const add = run(dir, ["add", "button", "dialog", "badge"]);
    expect(add.status).toBe(0);
    const from = `dist/registry/${major === "5" ? "v5/" : ""}`;
    expect(read(dir, "templates/ui/button.html")).toBe(read(root, `${from}button/django/button.html`));
    expect(read(dir, "templates/ui/dialog.html")).toBe(read(root, `${from}dialog/django/dialog.html`));
    expect(read(dir, "templates/ui/dialog.html")).toContain(major === "5" ? `class="modal fade"` : `<dialog class="dialog"`);
    // A component with no template brings its CSS alone.
    expect(files(join(dir, "templates/ui"))).toEqual(["button.html", "dialog.html"]);
    expect(read(dir, "static/css/components/index.css")).toContain(`@import "./badge.css";`);
    expect(add.out).toContain(`has BASE_DIR / "templates"`);
    expect(run(dir, ["add", "card"]).out).not.toContain("BASE_DIR");
    expect(run(dir, ["diff"]).status).toBe(0);
    expect(read(dir, "templates/base.html")).toBe(BASE);
  });

  it("add django-forms copies the mixin, its templates and the CSS they need", () => {
    const dir = project(DJANGO);
    run(dir, ["init", "-y"]);
    const add = run(dir, ["add", "django-forms"]);
    expect(add.status).toBe(0);
    expect(add.out).toContain("from bootstrap_forms import BootstrapFormMixin");
    expect(files(join(dir, "templates/ui"))).toEqual(["choices.html", "errors.html", "field.html", "form.html"]);
    expect(read(dir, "bootstrap_forms.py")).toContain(`CHECKBOX = "check"`);
    expect(Object.keys(json(dir, "components.json").installed)).toEqual(expect.arrayContaining(["field", "native-select", "radio-group", "django-forms"]));
    expect(run(dir, ["list"]).out).toMatch(/✔ django-forms\s+installed/);

    writeFileSync(join(dir, "templates/ui/field.html"), "mine");
    const again = run(dir, ["add", "django-forms"]);
    expect(again.status).toBe(1);
    expect(again.out).toContain("templates/ui/field.html has local changes");
    expect(run(dir, ["diff", "django-forms"]).out).toContain("templates/ui/field.html: your edits");

    const five = project(DJANGO);
    run(five, ["init", "-y", "--bootstrap", "5"]);
    run(five, ["add", "django-forms"]);
    expect(read(five, "bootstrap_forms.py")).toContain(`SELECT = "form-select"`);
  });

  it("refuses django-forms in other projects, and copies no template there", () => {
    const dir = project(NEXT);
    run(dir, ["init", "-y", "--no-install"]);
    const add = run(dir, ["add", "django-forms"]);
    expect(add.status).toBe(1);
    expect(add.out).toContain("django-forms is for Django projects, and this one is Next.js");
    expect(run(dir, ["add", "button"]).status).toBe(0);
    expect(existsSync(join(dir, "templates"))).toBe(false);
    expect(run(dir, ["list"]).out).not.toContain("django-forms");
  });

  it("puts a block's page in the templates folder", () => {
    const dir = project(DJANGO);
    run(dir, ["init", "-y"]);
    const add = run(dir, ["add", "login-01"]);
    expect(add.status).toBe(0);
    expect(existsSync(join(dir, "templates/login.html"))).toBe(true);
    // The page links the bundle, so no component comes along.
    expect(Object.keys(json(dir, "components.json").installed)).toEqual(["login-01"]);
  });

  it("detects a JavaScript framework first, and takes --framework django", () => {
    const next = project({ ...NEXT, ...DJANGO });
    const init = run(next, ["init", "-y", "--no-install"]);
    expect(init.out).toContain("Detected: Next.js");
    expect(init.out).toContain("run init with --framework django");

    const vue = project({ ...VUE, ...DJANGO });
    const stopped = run(vue, ["init", "-y"]);
    expect(stopped.status).toBe(1);
    expect(stopped.out).toContain("run init with --framework django");
    expect(run(vue, ["init", "-y", "--framework", "django"]).status).toBe(0);
    expect(json(vue, "components.json").framework).toBe("django");
  });

  it("asks which Bootstrap when base.html links Bootstrap 5", () => {
    const link = `<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css">`;
    const dir = project({ ...DJANGO, "templates/base.html": BASE.replace("</head>", `${link}\n</head>`) });
    const init = run(dir, ["init", "-y"]);
    expect(init.status).toBe(1);
    expect(init.out).toContain("templates/base.html links Bootstrap 5.3.8");
    expect(existsSync(join(dir, "components.json"))).toBe(false);
  });

  it("follows a styles folder inside an app's static files", () => {
    const dir = project(DJANGO);
    run(dir, ["init", "-y"]);
    const config = json(dir, "components.json");
    config.paths.styles = "shop/static/shop/css";
    writeFileSync(join(dir, "components.json"), JSON.stringify(config));
    const init = run(dir, ["init", "-y"]);
    expect(init.out).toContain(`{% static 'shop/css/tokens.css' %}`);
    expect(init.out).toContain(`BASE_DIR / "shop/static"`);
  });
});
