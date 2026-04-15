from django.urls import path
from .views import RegisterView, LogoutView, MeView, AdminOnlyView, ChangePasswordView

urlpatterns = [
    path("register/", RegisterView.as_view(), name="register"),
    path("logout/", LogoutView.as_view(), name="logout"),
    path("me/", MeView.as_view(), name="me"),
    path("admin-test/", AdminOnlyView.as_view(), name="admin-test"),
    path("change-password/", ChangePasswordView.as_view(), name="change-password"),
]
