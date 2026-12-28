from django.core.management.base import BaseCommand

from documents.models import Document

TITLES = [
    "Cover page", "Table of contents", "Executive summary", "Technical approach", "Design", "Capabilities",
    "Integration with existing systems", "Innovation and advantages", "Overview of technologies", "Risk management",
    "Quality assurance", "Security plan", "Data migration", "Training", "Support and maintenance", "Accessibility",
    "Past performance", "Key personnel", "Staffing plan", "Schedule", "Pricing", "Assumptions", "Subcontractors",
    "Compliance matrix", "Terms and conditions", "Glossary", "References", "Appendix",
]
REVIEWERS = ["Eddie Lake", "Jamik Tashpulatov", "Emily Whalen", ""]


class Command(BaseCommand):
    help = "Fills an empty database with sample documents."

    def handle(self, **options):
        if Document.objects.exists():
            self.stdout.write("There are documents already. Nothing was added.")
            return
        statuses = Document.Status.values
        kinds = [*Document.Kind.values, Document.Kind.NARRATIVE, Document.Kind.TECHNICAL, Document.Kind.NARRATIVE]
        Document.objects.bulk_create(
            Document(
                title=title,
                kind=kinds[i * 5 % len(kinds)],
                status=statuses[i * 7 % len(statuses)],
                target=3 + i * 11 % 23,
                limit=8 + i * 11 % 23,
                reviewer=REVIEWERS[i % len(REVIEWERS)],
                urgent=i % 9 == 0,
            )
            for i, title in enumerate(TITLES)
        )
        self.stdout.write(self.style.SUCCESS(f"Added {len(TITLES)} documents."))
