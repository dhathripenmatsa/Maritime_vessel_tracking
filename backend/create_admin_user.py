#!/usr/bin/env python
"""
Create an admin user for web login
"""
import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'maritime_backend.settings')
django.setup()

from django.contrib.auth.models import User
from accounts.models import Profile

# Delete existing admin user if exists
User.objects.filter(username='admin').delete()

# Create admin user with simple credentials
user = User.objects.create_superuser(
    username='admin',
    email='admin@maritime.com',
    password='admin123'
)

# Create profile with admin role
profile = Profile.objects.create(user=user, role='admin')

print("✓ Admin user created successfully!")
print("  Username: admin")
print("  Email: admin@maritime.com")
print("  Password: admin123")
print("  Role: admin")
print("\nYou can now login at:")
print("  Web: http://127.0.0.1:8000/accounts/login/")
print("  Admin: http://127.0.0.1:8000/admin/")
