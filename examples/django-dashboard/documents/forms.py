from bootstrap_forms import BootstrapFormMixin
from django import forms
from django.contrib.auth.forms import AuthenticationForm

from .models import Document


class LoginForm(BootstrapFormMixin, AuthenticationForm):
    pass


class DocumentForm(BootstrapFormMixin, forms.ModelForm):
    class Meta:
        model = Document
        fields = ["title", "kind", "status", "target", "limit", "reviewer", "notes", "urgent"]
        widgets = {"status": forms.RadioSelect, "notes": forms.Textarea(attrs={"rows": 4})}
