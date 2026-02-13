#!/usr/bin/env python
"""
Create a test user for login testing
"""
import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'maritime_backend.settings')
django.setup()

from django.contrib.auth.models import User
from accounts.models import Profile

# Delete test user if exists
User.objects.filter(username='testuser').delete()

# Create test user with known credentials
user = User.objects.create_user(
    username='testuser',
    email='test@maritime.com',
    password='test123456'
)

# Create profile
profile = Profile.objects.create(user=user, role='operator')

print(f"✓ Test user created successfully!")
print(f"  Username: testuser")
print(f"  Email: test@maritime.com")
print(f"  Password: test123456")
print(f"  Role: operator")
