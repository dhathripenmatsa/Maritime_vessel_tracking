"""
Quick test script to verify API endpoints
"""

import requests
import json

BASE_URL = "http://127.0.0.1:8000"

# Colors for output
GREEN = "\033[92m"
BLUE = "\033[94m"
YELLOW = "\033[93m"
RED = "\033[91m"
END = "\033[0m"

print(f"\n{BLUE}=" * 60)
print(f"Maritime Backend API Test Suite")
print(f"=" * 60 + END)

# Test 1: Login
print(f"\n{YELLOW}[TEST 1] Login to get JWT Token{END}")
login_data = {
    "username": "admin1",
    "password": "test123"
}

response = requests.post(f"{BASE_URL}/api/accounts/login/", json=login_data)
if response.status_code == 200:
    token_data = response.json()
    access_token = token_data['access']
    print(f"{GREEN}✓ Login successful!{END}")
    print(f"Token: {access_token[:50]}...")
else:
    print(f"{RED}✗ Login failed!{END}")
    print(f"Status: {response.status_code}")
    exit(1)

headers = {"Authorization": f"Bearer {access_token}"}

# Test 2: Get Vessels List
print(f"\n{YELLOW}[TEST 2] Get all vessels{END}")
response = requests.get(f"{BASE_URL}/api/vessels/", headers=headers)
if response.status_code == 200:
    vessels = response.json()
    print(f"{GREEN}✓ Got {len(vessels)} vessels!{END}")
    for v in vessels:
        print(f"  - {v['vessel_name']} ({v['imo_number']})")
else:
    print(f"{RED}✗ Failed to get vessels!{END}")

# Test 3: Search Vessels
print(f"\n{YELLOW}[TEST 3] Search for 'Ever' vessels{END}")
response = requests.get(f"{BASE_URL}/api/vessels/search/?q=Ever", headers=headers)
if response.status_code == 200:
    vessels = response.json()
    print(f"{GREEN}✓ Found {len(vessels)} results!{END}")
    for v in vessels:
        print(f"  - {v['vessel_name']}")
else:
    print(f"{RED}✗ Search failed!{END}")

# Test 4: Filter by Type
print(f"\n{YELLOW}[TEST 4] Filter CONTAINER vessels{END}")
response = requests.get(f"{BASE_URL}/api/vessels/filter_by_cargo/?cargo=CONTAINER", headers=headers)
if response.status_code == 200:
    vessels = response.json()
    print(f"{GREEN}✓ Found {len(vessels)} container vessels!{END}")
else:
    print(f"{RED}✗ Filter failed!{END}")

# Test 5: Get Specific Vessel
print(f"\n{YELLOW}[TEST 5] Get specific vessel details{END}")
response = requests.get(f"{BASE_URL}/api/vessels/IMO9234567/", headers=headers)
if response.status_code == 200:
    vessel = response.json()
    print(f"{GREEN}✓ Got vessel details!{END}")
    print(f"  Name: {vessel['vessel_name']}")
    print(f"  Position: {vessel['latitude']}, {vessel['longitude']}")
    print(f"  Destination: {vessel['destination']}")
    print(f"  Speed: {vessel['speed']} knots")
else:
    print(f"{RED}✗ Failed to get vessel!{END}")

# Test 6: Create Subscription
print(f"\n{YELLOW}[TEST 6] Create subscription to Ever Given{END}")
sub_data = {"vessel_imo": "IMO9234567"}
response = requests.post(f"{BASE_URL}/api/subscriptions/", json=sub_data, headers=headers)
if response.status_code == 201:
    print(f"{GREEN}✓ Subscription created!{END}")
    sub = response.json()
    print(f"  Subscribed to: {sub['vessel']['vessel_name']}")
elif response.status_code == 400:
    print(f"{YELLOW}! Already subscribed{END}")
else:
    print(f"{RED}✗ Failed!{END}")

# Test 7: Get User Subscriptions
print(f"\n{YELLOW}[TEST 7] Get user subscriptions{END}")
response = requests.get(f"{BASE_URL}/api/subscriptions/my_subscriptions/", headers=headers)
if response.status_code == 200:
    subs = response.json()
    print(f"{GREEN}✓ Got {len(subs)} subscriptions!{END}")
    for sub in subs:
        print(f"  - {sub['vessel_name']} ({sub['vessel_type']})")
else:
    print(f"{RED}✗ Failed!{END}")

# Test 8: Get User Profile
print(f"\n{YELLOW}[TEST 8] Get user profile{END}")
response = requests.get(f"{BASE_URL}/api/auth/profile/", headers=headers)
if response.status_code == 200:
    print(f"{GREEN}✓ Got profile!{END}")
    data = response.json()
    print(f"  Username: {data['user']['username']}")
    print(f"  Email: {data['user']['email']}")
else:
    print(f"{RED}✗ Failed!{END}")

print(f"\n{BLUE}=" * 60)
print(f"{GREEN}✓ All tests completed!{END}")
print(f"{BLUE}=" * 60 + END)
