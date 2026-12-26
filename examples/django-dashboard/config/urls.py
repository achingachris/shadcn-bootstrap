from django.contrib.auth.views import LoginView, LogoutView
from django.urls import include, path

from documents.forms import LoginForm

urlpatterns = [
    path("login/", LoginView.as_view(authentication_form=LoginForm, redirect_authenticated_user=True), name="login"),
    path("logout/", LogoutView.as_view(), name="logout"),
    path("", include("documents.urls")),
]
