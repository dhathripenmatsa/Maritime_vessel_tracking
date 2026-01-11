from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent

SECRET_KEY = "django-insecure-change-this-later"

DEBUG = True

ALLOWED_HOSTS = []


# ======================
# APPLICATIONS
# ======================
INSTALLED_APPS = [
    "jazzmin",                       # ⭐ modern admin UI
    "django.contrib.admin",
    "django.contrib.auth",
    "django.contrib.contenttypes",
    "django.contrib.sessions",
    "django.contrib.messages",
    "django.contrib.staticfiles",
    
    "rest_framework",                # Django REST Framework
    "rest_framework_simplejwt",     # JWT authentication

    "accounts",                      # your app
]

MIDDLEWARE = [
    "django.middleware.security.SecurityMiddleware",
    "django.contrib.sessions.middleware.SessionMiddleware",
    "django.middleware.common.CommonMiddleware",
    "django.middleware.csrf.CsrfViewMiddleware",
    "django.contrib.auth.middleware.AuthenticationMiddleware",
    "django.contrib.messages.middleware.MessageMiddleware",
    "django.middleware.clickjacking.XFrameOptionsMiddleware",
]

ROOT_URLCONF = "maritime_backend.urls"

TEMPLATES = [
    {
        "BACKEND": "django.template.backends.django.DjangoTemplates",
        "DIRS": [BASE_DIR / "templates"],
        "APP_DIRS": True,
        "OPTIONS": {
            "context_processors": [
                "django.template.context_processors.debug",
                "django.template.context_processors.request",
                "django.contrib.auth.context_processors.auth",
                "django.contrib.messages.context_processors.messages",
            ],
        },
    },
]

WSGI_APPLICATION = "maritime_backend.wsgi.application"


# ======================
# DATABASE
# ======================
DATABASES = {
    "default": {
        "ENGINE": "django.db.backends.sqlite3",
        "NAME": BASE_DIR / "db.sqlite3",
    }
}


# ======================
# PASSWORDS
# ======================
AUTH_PASSWORD_VALIDATORS = [
    {"NAME": "django.contrib.auth.password_validation.UserAttributeSimilarityValidator"},
    {"NAME": "django.contrib.auth.password_validation.MinimumLengthValidator"},
    {"NAME": "django.contrib.auth.password_validation.CommonPasswordValidator"},
    {"NAME": "django.contrib.auth.password_validation.NumericPasswordValidator"},
]


LANGUAGE_CODE = "en-us"

TIME_ZONE = "Asia/Kolkata"

USE_I18N = True
USE_TZ = True


# ======================
# STATIC FILES
# ======================
STATIC_URL = "/static/"
STATIC_ROOT = BASE_DIR / "staticfiles"

DEFAULT_AUTO_FIELD = "django.db.models.BigAutoField"

# ======================
# LOGIN/LOGOUT REDIRECT
# ======================
LOGIN_REDIRECT_URL = "/admin/"
LOGIN_URL = "/accounts/login/"
LOGOUT_REDIRECT_URL = "/accounts/login/"

# Admin site settings
ADMIN_SITE_HEADER = "Maritime Control Panel"
ADMIN_SITE_TITLE = "Maritime Admin"
ADMIN_INDEX_TITLE = "Welcome to Maritime Control Panel"

# ======================
# EMAIL CONFIGURATION
# ======================
# For development, use console backend (emails print to console)
# For production, configure SMTP settings below
EMAIL_BACKEND = "django.core.mail.backends.console.EmailBackend"  # Development - emails print to console

# For production, uncomment and configure these:
# EMAIL_BACKEND = "django.core.mail.backends.smtp.EmailBackend"
# EMAIL_HOST = "smtp.gmail.com"
# EMAIL_PORT = 587
# EMAIL_USE_TLS = True
# EMAIL_HOST_USER = "your-email@gmail.com"
# EMAIL_HOST_PASSWORD = "your-app-password"  # Use App Password, not regular password

DEFAULT_FROM_EMAIL = "noreply@maritime-platform.com"
SERVER_EMAIL = "noreply@maritime-platform.com"

# ======================
# GOOGLE OAUTH CONFIGURATION
# ======================
# To enable Google OAuth:
# 1. Go to https://console.cloud.google.com/
# 2. Create a new project or select existing
# 3. Enable Google+ API
# 4. Create OAuth 2.0 credentials
# 5. Add authorized redirect URI: http://127.0.0.1:8001/accounts/google/callback/
# 6. Copy Client ID and Client Secret below
GOOGLE_OAUTH2_CLIENT_ID = None  # Set your Google Client ID here
GOOGLE_OAUTH2_CLIENT_SECRET = None  # Set your Google Client Secret here


# ======================
# 🎨 JAZZMIN ADMIN UI
# ======================
JAZZMIN_SETTINGS = {
    "site_title": "Maritime Admin",
    "site_header": "Maritime Analytics Platform",
    "site_brand": "🚢 Maritime System",
    "welcome_sign": "Welcome to Maritime Control Panel - Track Vessels, Analyze Ports, Ensure Safety",
    "copyright": "Maritime Analytics Platform © 2026",

    "search_model": ["auth.User"],

    "topmenu_links": [
        {"name": "Dashboard", "url": "admin:index", "permissions": ["auth.view_user"]},
        {"name": "Home", "url": "/", "new_window": False},
        {"model": "auth.User"},
    ],

    "icons": {
        "auth": "fas fa-ship",
        "auth.user": "fas fa-user-secret",
        "auth.Group": "fas fa-users",
    },

    "site_logo_classes": "img-circle",
    
    "custom_css": None,
    "custom_js": None,
    
    "show_ui_builder": False,
    
    "changeform_format": "horizontal_tabs",
    "changeform_format_overrides": {
        "auth.user": "collapsible",
        "auth.group": "vertical_tabs",
    },

    "theme": "darkly",
    
    "navigation_expanded": True,
    "hide_apps": [],
    "hide_models": [],
}

# ======================
# REST FRAMEWORK & JWT
# ======================
REST_FRAMEWORK = {
    'DEFAULT_AUTHENTICATION_CLASSES': (
        'rest_framework_simplejwt.authentication.JWTAuthentication',
        'rest_framework.authentication.SessionAuthentication',
    ),
    'DEFAULT_PERMISSION_CLASSES': (
        'rest_framework.permissions.IsAuthenticated',
    ),
}

from datetime import timedelta

SIMPLE_JWT = {
    'ACCESS_TOKEN_LIFETIME': timedelta(hours=1),
    'REFRESH_TOKEN_LIFETIME': timedelta(days=7),
    'ROTATE_REFRESH_TOKENS': True,
    'BLACKLIST_AFTER_ROTATION': True,
}
