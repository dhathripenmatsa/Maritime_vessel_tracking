#!/usr/bin/env python
"""
Test login API endpoint
Run with: python test_login_api.py
"""

import os
import sys
import django
import json

# Setup Django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'maritime_backend.settings')
sys.path.insert(0, os.path.dirname(__file__))
django.setup()

from django.test import Client
from django.contrib.auth.models import User

# Create a test client
client = Client()

# Test data
test_credentials = {
    'email': 'test@maritime.com',
    'password': 'test123456'
}

print("=" * 60)
print("TESTING LOGIN API")
print("=" * 60)

# Test login
print("\n1. Testing login with email...")
response = client.post('/api/accounts/login/', 
                      data=json.dumps(test_credentials),
                      content_type='application/json')

print(f"Status Code: {response.status_code}")
print(f"Response: {response.json()}")

if response.status_code == 200:
    data = response.json()
    print("\n✓ LOGIN SUCCESSFUL!")
    print(f"  User: {data['user']['username']} ({data['user']['email']})")
    print(f"  Role: {data['user']['role']}")
    print(f"  Access Token: {data['tokens']['access'][:50]}...")
else:
    print("\n✗ LOGIN FAILED!")
    print(f"  Error: {response.json()}")

# Test with username instead of email
print("\n2. Testing login with username...")
username_credentials = {
    'username': 'testuser',
    'password': 'test123456'
}

response = client.post('/api/accounts/login/', 
                      data=json.dumps(username_credentials),
                      content_type='application/json')

print(f"Status Code: {response.status_code}")
if response.status_code == 200:
    print("✓ USERNAME LOGIN WORKS TOO!")
else:
    print("✗ USERNAME LOGIN FAILED!")

# Test with wrong password
print("\n3. Testing with wrong password...")
wrong_credentials = {
    'email': 'test@maritime.com',
    'password': 'wrongpassword'
}

response = client.post('/api/accounts/login/', 
                      data=json.dumps(wrong_credentials),
                      content_type='application/json')

print(f"Status Code: {response.status_code}")
if response.status_code == 401:
    print("✓ CORRECTLY REJECTED WRONG PASSWORD")
else:
    print("✗ SECURITY ISSUE: ACCEPTED WRONG PASSWORD")

print("\n" + "=" * 60)
