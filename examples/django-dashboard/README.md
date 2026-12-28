# Django dashboard

The [dashboard-01](https://shadcn-bootstrap.pages.dev/docs/blocks/dashboard/) block as a Django app: a login, a table that sorts and has pages, forms with errors from the server, toasts from Django's messages, and light and dark mode. It runs on Bootstrap 6 and SQLite.

Its components come from the CLI alone, as in [the Django guide](https://shadcn-bootstrap.pages.dev/docs/frameworks/django/). It isn't part of the npm package.

## Run it

Needs Python 3.10 or later.

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt

export DJANGO_DEBUG=1
python manage.py migrate
python manage.py seed              # sample documents
python manage.py createsuperuser   # your login
python manage.py runserver
```

Open http://127.0.0.1:8000. The tests run with `python manage.py test`.

## Where things are

| Path | What it is |
| --- | --- |
| `components.json`, `templates/ui/`, `static/css/components/`, `static/css/tokens.css`, `static/css/bridge.css`, `bootstrap_forms.py` | Copied by the CLI |
| `templates/base.html` | Loads the tags `init` prints, and shows Django's messages as toasts |
| `templates/app.html` | The sidebar and the header |
| `templates/documents/` | The pages, built from `templates/ui/` |
| `documents/forms.py` | A form and a login form with `BootstrapFormMixin` |
| `static/css/app.css`, `static/js/color-mode.js` | The app's own CSS, and the light, dark and system switch |

The components were added with:

```bash
npx shadcn-bootstrap init
npx shadcn-bootstrap add button card dialog table django-forms badge chart pagination sidebar toast
```

In this repository, `npm run build` and then `npm run example:sync` copies them again from the current sources.

## Settings

Everything that differs between machines comes from the environment:

| Variable | What it sets |
| --- | --- |
| `DJANGO_DEBUG` | `1` for development. Off by default |
| `DJANGO_SECRET_KEY` | Required without `DJANGO_DEBUG`: the app doesn't start without it |
| `DJANGO_ALLOWED_HOSTS` | Host names, separated by commas |
| `DJANGO_CSRF_TRUSTED_ORIGINS` | Origins with their scheme, separated by commas |
| `DJANGO_SSL_REDIRECT` | `0` when a proxy in front already redirects to HTTPS |
| `DJANGO_DATABASE` | Path of the SQLite file |

Before you deploy, run `python manage.py check --deploy` and `python manage.py collectstatic`, serve `collected/` at `/static/` from your web server (or add [WhiteNoise](https://whitenoise.readthedocs.io/)), and run the app with a WSGI server such as Gunicorn: `gunicorn config.wsgi`.
