from django.urls import path
from django.views.generic import TemplateView
from accounts import views

urlpatterns = [
    path("login/", views.login_view, name="login"),
    path("register/", views.login_view, name="register"),  # redirect to unified page
    path("forgot-password/", views.forgot_password_view, name="forgot_password"),
    path("verify-otp/", views.otp_view, name="otp"),
    path("reset/", views.reset_password_view, name="reset_password"),
    path("reset-redirect/", TemplateView.as_view(
        template_name="accounts/reset_password_redirect.html"
    ), name="reset_redirect"),
]
