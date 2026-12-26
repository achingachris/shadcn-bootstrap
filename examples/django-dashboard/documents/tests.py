import os
import subprocess
import sys

from django.contrib.auth import get_user_model
from django.core.management import call_command
from django.test import SimpleTestCase, TestCase, override_settings
from django.urls import reverse

from .models import Document

# Django turns DEBUG off in tests. These run over http, with the plain static files.
testing = override_settings(
    SECURE_SSL_REDIRECT=False,
    STORAGES={"staticfiles": {"BACKEND": "django.contrib.staticfiles.storage.StaticFilesStorage"}},
)
VALID = {"title": "Budget", "kind": "plan", "status": "todo", "target": "3", "limit": "5"}


@testing
class LoginTests(TestCase):
    @classmethod
    def setUpTestData(cls):
        cls.user = get_user_model().objects.create_user("ada", password="correct horse")

    def test_every_page_asks_for_a_login(self):
        document = Document.objects.create(title="A", kind="plan", target=1, limit=2)
        for name, args in [("list", []), ("create", []), ("edit", [document.pk]), ("delete", [document.pk])]:
            url = reverse(f"documents:{name}", args=args)
            self.assertRedirects(self.client.post(url), f"{reverse('login')}?next={url}")
        self.assertTrue(Document.objects.exists())

    def test_wrong_password_shows_the_error(self):
        response = self.client.post(reverse("login"), {"username": "ada", "password": "nope"})
        self.assertContains(response, 'class="alert theme-danger')
        self.assertContains(response, "Please enter a correct username and password")

    def test_the_card_passes_on_what_the_form_needs(self):
        response = self.client.get(reverse("login"), {"next": "/new/"})
        self.assertContains(response, 'name="csrfmiddlewaretoken"')
        self.assertContains(response, 'name="next" value="/new/"')

    def test_log_in_and_out(self):
        response = self.client.post(reverse("login"), {"username": "ada", "password": "correct horse", "next": "/new/"})
        self.assertRedirects(response, "/new/")
        self.assertRedirects(self.client.post(reverse("logout")), reverse("login"))


@testing
class DocumentTests(TestCase):
    @classmethod
    def setUpTestData(cls):
        cls.user = get_user_model().objects.create_user("ada", password="correct horse")
        call_command("seed", verbosity=0, stdout=open(os.devnull, "w"))

    def setUp(self):
        self.client.force_login(self.user)

    def titles(self, query=""):
        response = self.client.get(reverse("documents:list") + query)
        self.assertEqual(response.status_code, 200)
        return [document.title for document in response.context["page_obj"]]

    def test_pages(self):
        everything = self.titles() + self.titles("?page=2") + self.titles("?page=3")
        self.assertEqual(everything, list(Document.objects.order_by("title").values_list("title", flat=True)))
        self.assertEqual(self.client.get("/?page=99").status_code, 404)

    def test_sorting_keeps_every_row_across_pages(self):
        for sort in ["status", "-status", "-target", "reviewer"]:
            pages = [title for page in (1, 2, 3) for title in self.titles(f"?sort={sort}&page={page}")]
            self.assertEqual(len(set(pages)), Document.objects.count(), sort)
        response = self.client.get("/?sort=-target")
        self.assertContains(response, 'aria-sort="descending"', count=1)
        targets = [document.target for document in response.context["page_obj"]]
        self.assertEqual(targets, sorted(targets, reverse=True))
        self.assertContains(response, "?sort=-target&amp;page=2")

    def test_an_unknown_sort_is_ignored(self):
        for sort in ["password", "--title", "updated", '"><script>']:
            self.assertEqual(self.titles(f"?sort={sort}"), self.titles())
            self.assertNotContains(self.client.get("/", {"sort": sort}), "<script>\"")

    def test_empty_list(self):
        Document.objects.all().delete()
        self.assertContains(self.client.get("/"), "No documents yet.")

    def test_create_shows_a_toast(self):
        response = self.client.post(reverse("documents:create"), VALID | {"title": "Bud<get>"}, follow=True)
        self.assertRedirects(response, reverse("documents:list"))
        # Without data-position the toasts sit in the page's flow, below a long list.
        self.assertContains(response, '<section class="toast-container" data-position="bottom-right"')
        self.assertContains(response, 'class="toast show theme-success"')
        self.assertContains(response, "Bud&lt;get&gt; was created.")

    def test_server_errors(self):
        response = self.client.post(reverse("documents:create"), VALID | {"title": "Pricing", "target": "9", "kind": ""})
        self.assertEqual(response.status_code, 200)
        self.assertContains(response, "Another document has this title.")
        self.assertContains(response, "The target can&#x27;t be above the limit.")
        self.assertContains(response, 'aria-describedby="id_target_helptext id_target_error"')
        self.assertContains(response, 'id="id_target_error"')
        # What was typed is still there.
        self.assertContains(response, 'value="9"')

    def test_edit_and_delete(self):
        document = Document.objects.get(title="Pricing")
        url = document.get_absolute_url()
        response = self.client.get(url)
        self.assertContains(response, 'id="delete-document"')
        delete = reverse("documents:delete", args=[document.pk])
        self.assertContains(response, f'action="{delete}" id="delete-form"><input type="hidden" name="csrfmiddlewaretoken"')
        self.client.post(url, VALID | {"title": "Prices"})
        document.refresh_from_db()
        self.assertEqual(document.title, "Prices")
        self.assertEqual(self.client.get(delete).status_code, 405)
        self.assertContains(self.client.post(delete, follow=True), "Prices was deleted.")
        self.assertFalse(Document.objects.filter(pk=document.pk).exists())


class SettingsTests(SimpleTestCase):
    def test_there_is_no_secret_key_without_debug(self):
        env = {k: v for k, v in os.environ.items() if not k.startswith("DJANGO_")}
        env["DJANGO_SETTINGS_MODULE"] = "config.settings"
        done = subprocess.run([sys.executable, "-c", "from django.conf import settings; settings.DEBUG"], env=env, capture_output=True, text=True)
        self.assertNotEqual(done.returncode, 0)
        self.assertIn("Set DJANGO_SECRET_KEY", done.stderr)
