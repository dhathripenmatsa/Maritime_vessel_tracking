from django.shortcuts import render, redirect
from django.contrib.auth.models import User
from django.contrib.auth import authenticate, login
from django.contrib import messages

from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework.response import Response
from rest_framework import status

from rest_framework_simplejwt.tokens import RefreshToken

from .models import Profile
from .serializers import RegisterSerializer, ProfileSerializer


# =====================================================
# HTML / TEMPLATE VIEWS
# =====================================================

def login_view(request):
    if request.method == "POST":
        action = request.POST.get("action")

        # -------- REGISTER (HTML) --------
        if action == "register":
            username = request.POST.get("username")
            email = request.POST.get("email")
            password = request.POST.get("password")

            if not username or not email or not password:
                messages.error(request, "All fields are required")
                return render(request, "accounts/unified_auth.html", {"active_tab": "register"})

            if User.objects.filter(username=username).exists():
                messages.error(request, "Username already taken")
                return render(request, "accounts/unified_auth.html", {"active_tab": "register"})

            user = User.objects.create_user(
                username=username,
                email=email,
                password=password
            )

            Profile.objects.get_or_create(user=user, defaults={"role": "operator"})
            messages.success(request, "Account created successfully! Please login")

        # -------- LOGIN (HTML) --------
        elif action == "login":
            username = request.POST.get("username")
            password = request.POST.get("password")

            user = authenticate(request, username=username, password=password)
            if user:
                login(request, user)
                return redirect("/admin/")
            else:
                messages.error(request, "Invalid username or password")

    return render(request, "accounts/unified_auth.html", {"active_tab": "login"})


def forgot_password_view(request):
    if request.method == "POST":
        email = request.POST.get("email")

        if not email:
            messages.error(request, "Please enter your email")
            return render(request, "accounts/forgot_password.html")

        try:
            User.objects.get(email=email)
            request.session["reset_email"] = email
            return redirect("/accounts/verify-otp/")
        except User.DoesNotExist:
            messages.error(request, "No account found with this email")

    return render(request, "accounts/forgot_password.html")


def otp_view(request):
    if "reset_email" not in request.session:
        return redirect("/accounts/forgot-password/")

    if request.method == "POST":
        otp = request.POST.get("otp")
        if otp:
            return redirect("/accounts/reset/")

        messages.error(request, "Please enter OTP")

    return render(request, "accounts/verify_otp.html")


def reset_password_view(request):
    if "reset_email" not in request.session:
        return redirect("/accounts/forgot-password/")

    if request.method == "POST":
        password = request.POST.get("password")
        confirm = request.POST.get("password_confirm")

        if not password or not confirm:
            messages.error(request, "All fields are required")
        elif password != confirm:
            messages.error(request, "Passwords do not match")
        else:
            user = User.objects.get(email=request.session["reset_email"])
            user.set_password(password)
            user.save()
            del request.session["reset_email"]
            messages.success(request, "Password reset successful")
            return redirect("/accounts/login/")

    return render(request, "accounts/reset_password.html")


# =====================================================
# API VIEWS (JWT + REACT)
# =====================================================

@api_view(["GET"])
@permission_classes([AllowAny])
def test_api(request):
    return Response({"message": "API is working!"})


@api_view(["POST"])
@permission_classes([AllowAny])
def register_api(request):
    serializer = RegisterSerializer(data=request.data)

    if serializer.is_valid():
        user = serializer.save()
        profile, _ = Profile.objects.get_or_create(user=user, defaults={"role": "operator"})
        refresh = RefreshToken.for_user(user)

        return Response({
            "message": "User registered successfully",
            "user": {
                "id": user.id,
                "username": user.username,
                "email": user.email,
                "role": profile.role
            },
            "tokens": {
                "refresh": str(refresh),
                "access": str(refresh.access_token)
            }
        }, status=status.HTTP_201_CREATED)

    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(["POST"])
@permission_classes([AllowAny])
def login_api(request):
    email = request.data.get("email")
    password = request.data.get("password")

    if not email or not password:
        return Response({"error": "Email and password required"}, status=400)

    try:
        user_obj = User.objects.get(email=email)
    except User.DoesNotExist:
        return Response({"error": "Invalid credentials"}, status=401)

    user = authenticate(username=user_obj.username, password=password)
    if not user:
        return Response({"error": "Invalid credentials"}, status=401)

    profile, _ = Profile.objects.get_or_create(user=user, defaults={"role": "operator"})
    refresh = RefreshToken.for_user(user)

    return Response({
        "message": "Login successful",
        "user": {
            "id": user.id,
            "username": user.username,
            "email": user.email,
            "role": profile.role
        },
        "tokens": {
            "refresh": str(refresh),
            "access": str(refresh.access_token)
        }
    })


@api_view(["GET"])
@permission_classes([IsAuthenticated])
def profile_api(request):
    profile, _ = Profile.objects.get_or_create(user=request.user, defaults={"role": "operator"})
    serializer = ProfileSerializer(profile)
    return Response(serializer.data)
