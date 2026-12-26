from django.contrib import messages
from django.contrib.messages.views import SuccessMessageMixin
from django.db.models import Count, Sum
from django.urls import reverse_lazy
from django.views.generic import CreateView, DeleteView, ListView, UpdateView

from .forms import DocumentForm
from .models import Document


class DocumentList(ListView):
    model = Document
    paginate_by = 10
    # The columns that sort, by the name in ?sort=. Anything else in the URL is ignored.
    columns = [
        ("title", "Title"),
        ("kind", "Section type"),
        ("status", "Status"),
        ("target", "Target"),
        ("limit", "Limit"),
        ("reviewer", "Reviewer"),
    ]

    def get_ordering(self):
        sort = self.request.GET.get("sort", "")
        self.sort = sort if sort.removeprefix("-") in dict(self.columns) else "title"
        # The title breaks ties, so pages don't overlap.
        return [self.sort, "title"]

    def get_columns(self):
        """The headers for ui/table.html: each one a link that sorts, and turns around the sorted one."""
        for name, label in self.columns:
            column = {"label": label, "url": f"?sort={name}"}
            if name == self.sort.removeprefix("-"):
                descending = self.sort.startswith("-")
                column["sort"] = "descending" if descending else "ascending"
                column["url"] = f"?sort={name if descending else f'-{name}'}"
            if name in ("target", "limit"):
                column["class"] = "text-end"
            yield column

    def get_context_data(self, **kwargs):
        context = super().get_context_data(**kwargs)
        by_status = dict(Document.objects.order_by().values_list("status").annotate(Count("pk")))
        by_kind = dict(Document.objects.order_by().values_list("kind").annotate(Count("pk")))
        total = sum(by_status.values())
        pages = Document.objects.aggregate(target=Sum("target", default=0), limit=Sum("limit", default=0))
        done = by_status.get(Document.Status.DONE, 0)
        return context | {
            "table_columns": list(self.get_columns()),
            "sort": self.sort,
            "page_range": context["paginator"].get_elided_page_range(context["page_obj"].number, on_each_side=1, on_ends=1),
            "cards": [
                {"label": "Documents", "value": total, "note": "In this proposal"},
                {"label": "In progress", "value": by_status.get(Document.Status.PROGRESS, 0), "note": "Being written now"},
                {"label": "Done", "value": done, "note": f"{done * 100 // total if total else 0}% of the documents"},
                {"label": "Pages", "value": pages["target"], "note": f"Out of {pages['limit']} allowed"},
            ],
            "kinds": [{"label": label, "count": by_kind.get(value, 0)} for value, label in Document.Kind.choices],
            "kinds_max": max(by_kind.values(), default=1),
        }


class DocumentCreate(SuccessMessageMixin, CreateView):
    model = Document
    form_class = DocumentForm
    success_url = reverse_lazy("documents:list")
    success_message = "%(title)s was created."


class DocumentUpdate(SuccessMessageMixin, UpdateView):
    model = Document
    form_class = DocumentForm
    success_url = reverse_lazy("documents:list")
    success_message = "%(title)s was saved."


class DocumentDelete(DeleteView):
    model = Document
    http_method_names = ["post"]
    success_url = reverse_lazy("documents:list")

    def form_valid(self, form):
        messages.success(self.request, f"{self.object} was deleted.")
        return super().form_valid(form)
