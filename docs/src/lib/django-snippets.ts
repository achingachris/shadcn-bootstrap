// The Django guide's code, for both Bootstrap versions, and what the CLI prints in a Django project.
// The previews are what Django renders from the templates in registry/<name>/django/ and
// registry/_django/: change them together (`npm run test:install` renders the templates).
import { bootstrap, bootstrap5 } from "./build-info";
import { addOutput } from "./cli-output";

type Major = 5 | 6;
const build = (major: Major) => (major === 5 ? bootstrap5 : bootstrap);

const head = (major: Major) => {
  const { css } = build(major);
  return `<link rel="stylesheet" href="${css.href}" integrity="${css.integrity}" crossorigin="anonymous">
<link rel="stylesheet" href="{% static 'css/tokens.css' %}">
<link rel="stylesheet" href="{% static 'css/bridge.css' %}">
<link rel="stylesheet" href="{% static 'css/components/index.css' %}">`;
};
const script = (major: Major) => {
  const { js } = build(major);
  return `<script${major === 5 ? "" : ` type="module"`} src="${js.src}" integrity="${js.integrity}" crossorigin="anonymous"></script>`;
};
const indent = (s: string, n: number) => s.replace(/^(?=.)/gm, " ".repeat(n));

/** What `init` prints: the tags for the base template instead of an edit to it. */
export const djangoInit = (major: Major) => `✔ Detected: Django
${major === 5 ? `✔ Bootstrap: ${bootstrap5.version}\n` : ""}? Base color: zinc
✔ Created static/css/tokens.css
✔ Created static/css/bridge.css
✔ Created static/css/components/index.css
✔ Wrote components.json

! Add these to the <head> of your base template, Bootstrap first:
    {% load static %}
${indent(head(major), 4)}
! Add these to the end of its <body>, for Bootstrap's JavaScript:
    ${script(major)}
! Add these to settings.py, unless STATICFILES_DIRS already has static/:
    STATICFILES_DIRS = [BASE_DIR / "static"]

Next: npx shadcn-bootstrap add button card`;

const names = ["button", "card", "dialog", "table", "django-forms"];
export const djangoAddCommand = `npx shadcn-bootstrap add ${names.join(" ")}`;
export const djangoAdd = (major: Major) => addOutput(names, "django", major);

export const settings = `STATICFILES_DIRS = [BASE_DIR / "static"]

TEMPLATES = [
    {
        "BACKEND": "django.template.backends.django.DjangoTemplates",
        "DIRS": [BASE_DIR / "templates"],
        # APP_DIRS and OPTIONS stay as startproject wrote them.
    },
]`;

export const base = (major: Major) => `{% load static %}<!doctype html>
<html lang="en"${major === 5 ? ` data-bs-theme="light"` : ""}>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{% block title %}My site{% endblock %}</title>
${indent(head(major), 2)}
</head>
<body>
  <main class="container ${major === 5 ? "py-5" : "py-9"}">
    {% block content %}{% endblock %}
  </main>
  ${script(major)}
</body>
</html>`;

export const page = `{% extends "base.html" %}
{% block content %}
<h1>Invoices</h1>
{% include "ui/button.html" with label="New invoice" href=create_url only %}
{% include "ui/button.html" with label="Export" variant="outline" only %}
{% endblock %}`;

const primary = (major: Major) => (major === 5 ? "btn-primary" : "btn-solid theme-primary");
const outline = (major: Major) => (major === 5 ? "btn-outline-secondary" : "btn-outline");

export const pageOutput = (major: Major) => `<div>
  <h1>Invoices</h1>
  <a href="#" class="btn ${primary(major)}">New invoice</a>
  <button type="button" class="btn ${outline(major)}">Export</button>
</div>`;

export const table = `{% include "ui/table.html" with columns=columns rows=rows caption="Your invoices" only %}`;
export const tableView = `def invoices(request):
    return render(request, "invoices.html", {
        "columns": [
            "Invoice",
            {"label": "Total", "url": "?sort=total", "sort": "descending"},
        ],
        "rows": [["INV-002", "$150.00"], ["INV-001", "$50.00"]],
    })`;
export const tableOutput = `<div class="table-container" tabindex="0" role="group" aria-label="Your invoices" style="width: 24rem">
  <table class="table">
    <caption>Your invoices</caption>
    <thead>
      <tr>
        <th scope="col">Invoice</th>
        <th scope="col" aria-sort="descending"><a class="text-decoration-none" href="#">Total <span aria-hidden="true">&darr;</span></a></th>
      </tr>
    </thead>
    <tbody>
      <tr><td>INV-002</td><td>$150.00</td></tr>
      <tr><td>INV-001</td><td>$50.00</td></tr>
    </tbody>
  </table>
</div>`;

export const dialog = `{% include "ui/dialog.html" with id="delete" trigger="Delete" title="Delete this invoice?" description="You can't undo this." body="invoices/_delete.html" submit="Delete" submit_variant="destructive" form_id="delete-form" invoice=invoice csrf_token=csrf_token only %}`;
export const dialogBody = `<form method="post" action="{% url 'invoice-delete' invoice.pk %}" id="delete-form">{% csrf_token %}</form>`;
export const dialogOutput = (major: Major) =>
  major === 5
    ? `<button type="button" class="btn btn-outline-secondary" data-bs-toggle="modal" data-bs-target="#delete" aria-haspopup="dialog" aria-controls="delete">Delete</button>
<div class="modal fade" id="delete" aria-labelledby="delete-title" aria-describedby="delete-description" tabindex="-1" aria-hidden="true">
  <div class="modal-dialog modal-dialog-centered">
    <div class="modal-content">
      <div class="modal-header">
        <h2 class="modal-title" id="delete-title">Delete this invoice?</h2>
        <p class="dialog-description" id="delete-description">You can't undo this.</p>
      </div>
      <div class="modal-footer">
        <button type="button" class="btn btn-outline-secondary" data-bs-dismiss="modal">Cancel</button>
        <button type="submit" class="btn btn-danger">Delete</button>
      </div>
      <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
    </div>
  </div>
</div>`
    : `<button type="button" class="btn btn-outline" data-bs-toggle="dialog" data-bs-target="#delete" aria-haspopup="dialog" aria-controls="delete">Delete</button>
<dialog class="dialog" id="delete" aria-labelledby="delete-title" aria-describedby="delete-description">
  <div class="dialog-header">
    <h2 class="dialog-title" id="delete-title">Delete this invoice?</h2>
    <p class="dialog-description" id="delete-description">You can't undo this.</p>
  </div>
  <div class="dialog-footer">
    <button type="button" class="btn btn-outline" data-bs-dismiss="dialog">Cancel</button>
    <button type="submit" class="btn btn-solid theme-danger">Delete</button>
  </div>
  <button type="button" class="btn-close" data-bs-dismiss="dialog" aria-label="Close"></button>
</dialog>`;

export const form = `from bootstrap_forms import BootstrapFormMixin
from django import forms


class ContactForm(BootstrapFormMixin, forms.Form):
    email = forms.EmailField(help_text="We only use it to reply.")
    message = forms.CharField(widget=forms.Textarea)
    plan = forms.ChoiceField(choices=[("free", "Free"), ("pro", "Pro")], widget=forms.RadioSelect)
    terms = forms.BooleanField(label="Accept the terms")`;

export const formTemplate = `<form method="post">
  {% csrf_token %}
  {{ form }}
  {% include "ui/button.html" with label="Send" type="submit" class="mt-4" only %}
</form>`;

/** The form after an incomplete email, no plan and unchecked terms were sent. */
export const formOutput = (major: Major) => {
  const [radio, check] = major === 5 ? ["form-check-input", "form-check-input"] : ["radio", "check"];
  const error = (id: string, text = "This field is required.") => `<div class="field-error errorlist" role="alert" id="${id}_error">${text}</div>`;
  return `<form novalidate style="width: 24rem">
  <div class="field-group">
    <div class="form-field" role="group" data-invalid="true">
      <label class="form-label" for="id_email">Email</label>
      <input type="email" name="email" value="ada@" class="form-control" required aria-invalid="true" aria-describedby="id_email_helptext id_email_error" id="id_email">
      <div class="form-text" id="id_email_helptext">We only use it to reply.</div>
      ${error("id_email", "Enter a valid email address.")}
    </div>
    <div class="form-field" role="group">
      <label class="form-label" for="id_message">Message</label>
      <textarea name="message" class="form-control" required id="id_message">Hello!</textarea>
    </div>
    <fieldset class="field-set" aria-describedby="id_plan_error">
      <legend class="field-legend field-legend-label">Plan</legend>
      <div class="radio-group" id="id_plan">
        <div class="radio-group-item">
          <input type="radio" name="plan" value="free" class="${radio}" required aria-invalid="true" id="id_plan_0">
          <label class="form-label mb-0" for="id_plan_0">Free</label>
        </div>
        <div class="radio-group-item">
          <input type="radio" name="plan" value="pro" class="${radio}" required aria-invalid="true" id="id_plan_1">
          <label class="form-label mb-0" for="id_plan_1">Pro</label>
        </div>
      </div>
      ${error("id_plan")}
    </fieldset>
    <div class="form-field form-field-horizontal" role="group" data-invalid="true">
      <input type="checkbox" name="terms" class="${check}" required aria-invalid="true" aria-describedby="id_terms_error" id="id_terms">
      <div class="form-field-content">
        <label class="form-label" for="id_terms">Accept the terms</label>
        ${error("id_terms")}
      </div>
    </div>
  </div>
  <button type="submit" class="btn ${primary(major)} mt-4">Send</button>
</form>`;
};

export const messages = `<section class="toast-container" data-position="bottom-right" aria-label="Notifications" aria-live="polite" aria-relevant="additions text">
  {% for message in messages %}<div class="toast show">
    <div class="toast-title">{{ message }}</div>
  </div>{% endfor %}
</section>`;
export const messagesOutput = `<section class="toast-container" data-position="bottom-right" aria-label="Notifications" aria-live="polite" aria-relevant="additions text">
  <div class="toast show">
    <div class="toast-title">The invoice was sent.</div>
  </div>
</section>`;

export const production = `STATIC_ROOT = BASE_DIR / "collected"
STORAGES = {
    "default": {"BACKEND": "django.core.files.storage.FileSystemStorage"},
    "staticfiles": {"BACKEND": "django.contrib.staticfiles.storage.ManifestStaticFilesStorage"},
}`;
/** In a new project: the admin's files and the CSS of djangoAddCommand. */
export const collectstaticOutput = "145 static files copied to '/srv/mysite/collected', 145 post-processed.";
