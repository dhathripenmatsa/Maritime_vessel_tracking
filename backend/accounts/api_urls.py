from django.urls import path
from rest_framework_simplejwt.views import TokenRefreshView
from .views import test_api, register_api, login_api, profile_api

urlpatterns = [
    path('test/', test_api, name='test_api'),
    path('register/', register_api, name='register_api'),
    path('login/', login_api, name='login_api'),
    path('profile/', profile_api, name='profile_api'),
    path('token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
]
