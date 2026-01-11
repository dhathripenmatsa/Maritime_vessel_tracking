from django.shortcuts import render, redirect
from django.contrib.auth.models import User
from django.contrib.auth import authenticate, login
from django.contrib import messages
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from .models import Profile


def login_view(request):
    # handle both login and register in one page
    if request.method == "POST":
        action = request.POST.get("action")
        
        # user wants to register
        if action == "register":
            username = request.POST.get("username")
            email = request.POST.get("email")
            password = request.POST.get("password")
            
            # basic validation
            if not username or not email or not password:
                messages.error(request, "All fields are required")
                return render(request, "accounts/unified_auth.html", {"active_tab": "register"})
            
            # check if username exists
            if User.objects.filter(username=username).exists():
                messages.error(request, "Username already taken. Try another one")
                return render(request, "accounts/unified_auth.html", {"active_tab": "register"})
            
            # create new user
            try:
                User.objects.create_user(
                    username=username,
                    email=email,
                    password=password
                )
                messages.success(request, "Account created successfully! Please login")
                return render(request, "accounts/unified_auth.html", {"active_tab": "login"})
            except Exception as e:
                messages.error(request, "Something went wrong. Please try again")
                return render(request, "accounts/unified_auth.html", {"active_tab": "register"})
        
        # user wants to login
        elif action == "login":
            username = request.POST.get("username")
            password = request.POST.get("password")
            
            if not username or not password:
                messages.error(request, "Please enter both username and password")
                return render(request, "accounts/unified_auth.html", {"active_tab": "login"})
            
            user = authenticate(request, username=username, password=password)
            if user is not None:
                login(request, user)
                return redirect("/admin/")
            else:
                messages.error(request, "Invalid username or password")
                return render(request, "accounts/unified_auth.html", {"active_tab": "login"})
    
    # show login page by default
    return render(request, "accounts/unified_auth.html", {"active_tab": "login"})


def register_view(request):
    # redirect to unified login/register page
    return render(request, "accounts/unified_auth.html", {"active_tab": "register"})


def forgot_password_view(request):
    if request.method == "POST":
        email = request.POST.get("email")
        
        if email == "" or email is None:
            messages.error(request, "Please enter your email address")
            return render(request, "accounts/forgot_password.html")
        
        # check if user exists with this email
        try:
            user = User.objects.get(email=email)
            # save email in session so we can use it later
            request.session['reset_email'] = email
            # redirect to otp page (normally would send email with otp)
            return redirect("/accounts/verify-otp/")
        except User.DoesNotExist:
            messages.error(request, "No account found with this email")
            return render(request, "accounts/forgot_password.html")
    
    return render(request, "accounts/forgot_password.html")


def otp_view(request):
    # make sure user came from forgot password page
    if 'reset_email' not in request.session:
        messages.error(request, "Please start from forgot password page")
        return redirect("/accounts/forgot-password/")
    
    if request.method == "POST":
        otp = request.POST.get("otp")
        
        # validate otp (in production would check against database)
        if otp:
            if len(otp) > 0:
                # otp looks good, go to reset password page
                return redirect("/accounts/reset/")
        
        messages.error(request, "Please enter the OTP")
        return render(request, "accounts/verify_otp.html")
    
    return render(request, "accounts/verify_otp.html")


def reset_password_view(request):
    if request.method == "POST":
        password = request.POST.get("password")
        password_confirm = request.POST.get("password_confirm")
        
        # validate password fields
        if password == "" or password is None:
            messages.error(request, "Please enter a password")
            return render(request, "accounts/reset_password.html")
            
        if password_confirm == "" or password_confirm is None:
            messages.error(request, "Please confirm your password")
            return render(request, "accounts/reset_password.html")
        
        # make sure passwords are same
        if password != password_confirm:
            messages.error(request, "Passwords don't match. Please try again")
            return render(request, "accounts/reset_password.html")
        
        # password should be at least 6 chars
        if len(password) < 6:
            messages.error(request, "Password should be at least 6 characters long")
            return render(request, "accounts/reset_password.html")
        
        # get email from session
        user_email = request.session.get('reset_email')
        
        if user_email is None or user_email == "":
            messages.error(request, "Session expired. Please start again from forgot password")
            return redirect("/accounts/forgot-password/")
        
        # find the user
        try:
            user = User.objects.get(email=user_email)
            # change the password
            user.set_password(password)
            user.save()
            
            # remove email from session
            if 'reset_email' in request.session:
                del request.session['reset_email']
            
            messages.success(request, "Password reset successful! You can now login")
            return redirect("/accounts/login/")
            
        except User.DoesNotExist:
            messages.error(request, "User not found. Please register first")
            return redirect("/accounts/register/")
        except:
            messages.error(request, "Something went wrong. Please try again")
            return render(request, "accounts/reset_password.html")
    
    return render(request, "accounts/reset_password.html")


@api_view(['GET'])
def test_api(request):
    return Response({"message": "API is working!"})


# jwt api views
from rest_framework import status
from rest_framework_simplejwt.tokens import RefreshToken
from .serializers import RegisterSerializer, ProfileSerializer


@api_view(['POST'])
def register_api(request):
    # register user and give jwt token
    serializer = RegisterSerializer(data=request.data)
    
    if serializer.is_valid():
        user = serializer.save()
        
        # make jwt tokens
        refresh = RefreshToken.for_user(user)
        access_token = refresh.access_token
        
        # get profile to send role
        try:
            profile = Profile.objects.get(user=user)
            user_role = profile.role
        except:
            user_role = 'operator'
        
        return Response({
            'message': 'User registered successfully',
            'user': {
                'id': user.id,
                'username': user.username,
                'email': user.email,
                'role': user_role
            },
            'tokens': {
                'refresh': str(refresh),
                'access': str(access_token),
            }
        }, status=status.HTTP_201_CREATED)
    
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['POST'])
def login_api(request):
    # login and return jwt
    username = request.data.get('username')
    password = request.data.get('password')
    
    if username == None or password == None:
        return Response({
            'error': 'Username and password are required'
        }, status=status.HTTP_400_BAD_REQUEST)
    
    # check if user exists and password correct
    user = authenticate(request, username=username, password=password)
    
    if user:
        # make tokens
        refresh = RefreshToken.for_user(user)
        access = refresh.access_token
        
        # get role from profile
        try:
            profile = Profile.objects.get(user=user)
            role = profile.role
        except Profile.DoesNotExist:
            # if no profile make one
            profile = Profile.objects.create(user=user, role='operator')
            role = 'operator'
        
        return Response({
            'message': 'Login successful',
            'user': {
                'id': user.id,
                'username': user.username,
                'email': user.email,
                'role': role
            },
            'tokens': {
                'refresh': str(refresh),
                'access': str(access),
            }
        }, status=status.HTTP_200_OK)
    
    return Response({
        'error': 'Invalid username or password'
    }, status=status.HTTP_401_UNAUTHORIZED)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def profile_api(request):
    # get user profile info
    try:
        profile = Profile.objects.get(user=request.user)
        data = ProfileSerializer(profile).data
        return Response(data, status=status.HTTP_200_OK)
    except:
        # make profile if missing
        new_profile = Profile.objects.create(user=request.user, role='operator')
        data = ProfileSerializer(new_profile).data
        return Response(data, status=status.HTTP_200_OK)
