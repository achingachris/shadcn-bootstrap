from django.urls import path

from . import views

app_name = "documents"
urlpatterns = [
    path("", views.DocumentList.as_view(), name="list"),
    path("new/", views.DocumentCreate.as_view(), name="create"),
    path("<int:pk>/", views.DocumentUpdate.as_view(), name="edit"),
    path("<int:pk>/delete/", views.DocumentDelete.as_view(), name="delete"),
]
