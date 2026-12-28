"""Django forms with shadcn-bootstrap's markup, for Bootstrap 5.3 and Django 5.2 or later.

    from bootstrap_forms import BootstrapFormMixin

    class ContactForm(BootstrapFormMixin, forms.Form):
        email = forms.EmailField()

{{ form }} and {{ form.email.as_field_group }} then render templates/ui/form.html and
templates/ui/field.html. Only forms with the mixin change: the admin and other apps' forms don't.
"""

from django import forms
from django.forms.renderers import DjangoTemplates
from django.forms.utils import ErrorList
from django.template.loader import get_template

INPUT = "form-control"
SELECT = "form-select"
CHECKBOX = "form-check-input"
RADIO = "form-check-input"


class BootstrapRenderer(DjangoTemplates):
    """Takes ui/*.html from your project's templates, and the rest from Django as usual."""

    form_template_name = "ui/form.html"
    field_template_name = "ui/field.html"

    def get_template(self, template_name):
        if template_name.startswith("ui/"):
            return get_template(template_name)
        return super().get_template(template_name)


class BootstrapErrorList(ErrorList):
    template_name = "ui/errors.html"


def widget_class(widget):
    """The class a widget's <input>, <select> or <textarea> takes."""
    if isinstance(widget, (forms.CheckboxInput, forms.CheckboxSelectMultiple)):
        return CHECKBOX
    if isinstance(widget, forms.RadioSelect):
        return RADIO
    if isinstance(widget, (forms.Select, forms.SelectDateWidget)):
        return SELECT
    return INPUT


class BootstrapFormMixin:
    """Put it before Form or ModelForm in the class's bases."""

    default_renderer = BootstrapRenderer

    def __init__(self, *args, **kwargs):
        kwargs.setdefault("error_class", BootstrapErrorList)
        kwargs.setdefault("label_suffix", "")
        super().__init__(*args, **kwargs)

    def __getitem__(self, name):
        # Here rather than in __init__, so fields your own __init__ adds are styled too.
        if name in self.fields:
            self.style_widget(self.fields[name].widget)
        return super().__getitem__(name)

    def style_widget(self, widget):
        """Adds the widget's class. Yours, from attrs={"class": ...}, stay."""
        if widget.is_hidden:
            return
        classes = widget.attrs.get("class", "").split()
        if widget_class(widget) not in classes:
            widget.attrs["class"] = " ".join([*classes, widget_class(widget)])
        # RadioSelect and CheckboxSelectMultiple. A template you gave a widget of your own stays.
        if isinstance(widget, forms.RadioSelect) and widget.template_name.startswith("django/"):
            widget.template_name = "ui/choices.html"
