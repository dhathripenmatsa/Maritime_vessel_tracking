# Maritime Vessel Tracking API - Milestone 2 Documentation

## Server Status
✅ **Django Backend running on: http://127.0.0.1:8000**

## Admin Credentials
- **URL:** http://127.0.0.1:8000/admin/
- **Username:** admin
- **Password:** admin123

---

## API ENDPOINTS

### 1. Authentication Endpoints

#### Register a New User
```
POST /api/auth/register/
Content-Type: application/json

{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "securepass123"
}

Response (201):
{
  "success": "User registered successfully",
  "user": {
    "id": 2,
    "username": "john_doe",
    "email": "john@example.com",
    "first_name": "",
    "last_name": ""
  }
}
```

#### Login (Get JWT Token)
```
POST /api/auth/login/
Content-Type: application/json

{
  "username": "admin",
  "password": "admin123"
}

Response (200):
{
  "refresh": "eyJ0eXAiOiJKV1QiLCJhbGc...",
  "access": "eyJ0eXAiOiJKV1QiLCJhbGc..."
}
```

#### Get User Profile
```
GET /api/auth/profile/
Authorization: Bearer {access_token}

Response (200):
{
  "user": {
    "id": 1,
    "username": "admin",
    "email": "admin@maritime.com",
    "first_name": "",
    "last_name": ""
  },
  "profile": {
    "phone_number": "",
    "company": "",
    "created_at": "2026-01-16T20:30:00Z",
    "updated_at": "2026-01-16T20:30:00Z"
  }
}
```

#### Update User Profile
```
PUT /api/auth/profile/
Authorization: Bearer {access_token}
Content-Type: application/json

{
  "email": "admin@newmail.com",
  "first_name": "Admin",
  "last_name": "User",
  "phone_number": "+1234567890",
  "company": "Maritime Corp"
}

Response (200):
{
  "success": "Profile updated successfully",
  "user": { ... },
  "profile": { ... }
}
```

---

### 2. Vessel Endpoints

#### List All Vessels
```
GET /api/vessels/
Authorization: Bearer {access_token}

Response (200):
[
  {
    "imo_number": "IMO9234567",
    "vessel_name": "Ever Given",
    "vessel_type": "CONTAINER",
    "flag_country": "Panama",
    "gross_tonnage": 220000.0,
    "length": 400.0,
    "width": 59.0,
    "latitude": 32.3853,
    "longitude": 32.3435,
    "speed": 15.5,
    "course": 180.0,
    "destination": "Rotterdam",
    "last_updated": "2026-01-16T20:35:00Z",
    "created_at": "2026-01-16T20:30:00Z"
  },
  ...
]
```

#### Get Vessel Details
```
GET /api/vessels/{imo_number}/
Authorization: Bearer {access_token}
Example: /api/vessels/IMO9234567/

Response (200):
{
  "imo_number": "IMO9234567",
  "vessel_name": "Ever Given",
  "vessel_type": "CONTAINER",
  "flag_country": "Panama",
  "gross_tonnage": 220000.0,
  "length": 400.0,
  "width": 59.0,
  "latitude": 32.3853,
  "longitude": 32.3435,
  "speed": 15.5,
  "course": 180.0,
  "destination": "Rotterdam",
  "last_updated": "2026-01-16T20:35:00Z",
  "created_at": "2026-01-16T20:30:00Z",
  "updated_at": "2026-01-16T20:35:00Z"
}
```

#### Search Vessels
```
GET /api/vessels/search/?q=Ever&type=CONTAINER&flag=Panama
Authorization: Bearer {access_token}

Query Parameters:
- q: Search by vessel name or IMO number
- type: Filter by vessel type (CONTAINER, BULK, TANKER, PASSENGER, GENERAL, OTHER)
- flag: Filter by flag country

Response (200):
[ ... vessels matching criteria ... ]
```

#### Filter Vessels by Cargo Type
```
GET /api/vessels/filter_by_cargo/?cargo=CONTAINER
Authorization: Bearer {access_token}

Query Parameters:
- cargo: Vessel type/cargo type

Response (200):
[ ... container vessels ... ]
```

---

### 3. Subscription Endpoints

#### Create a Subscription
```
POST /api/subscriptions/
Authorization: Bearer {access_token}
Content-Type: application/json

{
  "vessel_imo": "IMO9234567"
}

Response (201):
{
  "id": 1,
  "vessel": {
    "imo_number": "IMO9234567",
    "vessel_name": "Ever Given",
    "vessel_type": "CONTAINER",
    ...
  },
  "subscribed_at": "2026-01-16T20:40:00Z"
}
```

#### Get User's Subscriptions
```
GET /api/subscriptions/my_subscriptions/
Authorization: Bearer {access_token}

Response (200):
[
  {
    "id": 1,
    "vessel_name": "Ever Given",
    "vessel_type": "CONTAINER",
    "subscribed_at": "2026-01-16T20:40:00Z"
  },
  ...
]
```

#### Unsubscribe from a Vessel
```
POST /api/subscriptions/unsubscribe/
Authorization: Bearer {access_token}
Content-Type: application/json

{
  "vessel_imo": "IMO9234567"
}

Response (200):
{
  "success": "Unsubscribed successfully"
}
```

---

## Sample Vessels in Database

1. **Ever Given** - Container Ship (Panama)
   - IMO: IMO9234567
   - Tonnage: 220,000 GT

2. **MSC Gulsun** - Container Ship (Luxembourg)
   - IMO: IMO9198765
   - Tonnage: 227,000 GT

3. **Navigator of the Seas** - Passenger Ship (Bahamas)
   - IMO: IMO7654321
   - Tonnage: 137,000 GT

4. **Frontline Ltd Supertanker** - Tanker (Marshall Islands)
   - IMO: IMO5432109
   - Tonnage: 159,000 GT

5. **Vale Brasil** - Bulk Carrier (Brazil)
   - IMO: IMO3210987
   - Tonnage: 180,000 GT

---

## Testing with Postman

### Step 1: Create Admin User (Already Done)
- Username: admin
- Password: admin123

### Step 2: Get JWT Token
```
POST http://127.0.0.1:8000/api/auth/login/
{
  "username": "admin",
  "password": "admin123"
}
```

### Step 3: Use Token in Headers
Add to Headers:
```
Authorization: Bearer {your_access_token}
```

### Step 4: Test Vessel Endpoints
- `GET http://127.0.0.1:8000/api/vessels/`
- `GET http://127.0.0.1:8000/api/vessels/IMO9234567/`
- `GET http://127.0.0.1:8000/api/vessels/search/?q=Ever`

### Step 5: Test Subscription Endpoints
- `POST http://127.0.0.1:8000/api/subscriptions/` (create subscription)
- `GET http://127.0.0.1:8000/api/subscriptions/my_subscriptions/`

---

## Admin Panel Features

### At http://127.0.0.1:8000/admin/

#### Vessel Management
- ✅ View all vessels with real-time position data
- ✅ Search vessels by name, IMO, or flag country
- ✅ Filter by vessel type and flag country
- ✅ View vessel details including location, speed, and destination

#### Subscription Management
- ✅ View all user subscriptions
- ✅ Search by username or vessel name
- ✅ Filter by subscription date
- ✅ Manage user subscriptions

---

## Milestone 2 Completion

### ✅ Completed Tasks:

1. **Backend API Structure**
   - ✅ Django REST Framework setup
   - ✅ JWT authentication configured
   - ✅ CORS enabled for frontend integration

2. **Vessel Management**
   - ✅ Vessel model with real-time position data
   - ✅ Endpoints for listing vessels
   - ✅ Search/filter functionality by type, flag, name
   - ✅ Detailed vessel information endpoint

3. **Subscription System**
   - ✅ User subscription model
   - ✅ Create subscriptions endpoint
   - ✅ View user subscriptions endpoint
   - ✅ Unsubscribe functionality

4. **Admin Panel**
   - ✅ Modern admin UI with Jazzmin
   - ✅ Vessel and subscription management
   - ✅ User management

### 🔄 Next Steps (Milestone 3):
- Integrate real MarineTraffic or AIS Hub API
- Add real-time position updates
- Create WebSocket for live tracking
- Add port congestion analytics
- Implement safety overlays
