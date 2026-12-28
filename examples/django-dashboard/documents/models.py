from django.core.exceptions import ValidationError
from django.db import models
from django.urls import reverse


class Document(models.Model):
    """A section of the proposal, as in dashboard-01's table."""

    class Kind(models.TextChoices):
        NARRATIVE = "narrative", "Narrative"
        TECHNICAL = "technical", "Technical content"
        PLAN = "plan", "Plan"
        LEGAL = "legal", "Legal"

    class Status(models.TextChoices):
        TODO = "todo", "Not started"
        PROGRESS = "progress", "In progress"
        DONE = "done", "Done"

    title = models.CharField(max_length=120, unique=True, error_messages={"unique": "Another document has this title."})
    kind = models.CharField("section type", max_length=20, choices=Kind)
    status = models.CharField(max_length=20, choices=Status, default=Status.TODO)
    target = models.PositiveIntegerField(help_text="Pages you aim for.")
    limit = models.PositiveIntegerField(help_text="Pages allowed at most.")
    reviewer = models.CharField(max_length=80, blank=True)
    notes = models.TextField(blank=True)
    urgent = models.BooleanField("mark as urgent", default=False, help_text="Shows a badge in the list.")
    updated = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["title"]

    def __str__(self):
        return self.title

    def get_absolute_url(self):
        return reverse("documents:edit", args=[self.pk])

    def clean(self):
        if self.target is not None and self.limit is not None and self.target > self.limit:
            raise ValidationError({"target": "The target can't be above the limit."})
