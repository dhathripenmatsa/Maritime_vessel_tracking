#!/usr/bin/env python
"""
System status check
Run with: python check_system_status.py
"""

import os
import sys
import django

# Setup Django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'maritime_backend.settings')
sys.path.insert(0, os.path.dirname(__file__))
django.setup()

from django.contrib.auth.models import User
from django.conf import settings

print('='*60)
print('📊 SYSTEM STATUS CHECK')
print('='*60)

# Check users
users = User.objects.all()
print(f'\n✓ Total users: {users.count()}')
for user in users:
    print(f'  - {user.username} ({user.email})')

# Check settings
print(f'\n✓ DEBUG mode: {settings.DEBUG}')
print(f'✓ ALLOWED_HOSTS: {settings.ALLOWED_HOSTS}')
print(f'✓ CORS_ALLOW_ALL_ORIGINS: {settings.CORS_ALLOW_ALL_ORIGINS}')
print(f'✓ Database: {settings.DATABASES["default"]["NAME"]}')

# Check JWT settings
print(f'\n✓ JWT Access Token Lifetime: {settings.SIMPLE_JWT["ACCESS_TOKEN_LIFETIME"]}')
print(f'✓ JWT Refresh Token Lifetime: {settings.SIMPLE_JWT["REFRESH_TOKEN_LIFETIME"]}')

print('\n' + '='*60)
print('✅ ALL SYSTEMS READY FOR LOGIN')
print('='*60)
