# Maritime Vessel Tracking Backend - Architecture Overview

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        FRONTEND (React)                          │
│                    http://localhost:3000                         │
└────────────────────────────┬──────────────────────────────────────┘
                             │
                             │ HTTP + JWT Token
                             │
         ┌───────────────────▼──────────────────┐
         │  DJANGO REST API                     │
         │  http://127.0.0.1:8000/api/         │
         │                                      │
         ├──────────────────────────────────────┤
         │                                      │
         │  ┌─── Authentication ────────┐      │
         │  │ • Register: /api/auth/    │      │
         │  │ • Login: /api/auth/       │      │
         │  │ • Profile: /api/auth/     │      │
         │  └────────────────────────────┘      │
         │                                      │
         │  ┌─── Vessel Management ─────┐      │
         │  │ • List: /api/vessels/     │      │
         │  │ • Detail: /api/vessels/   │      │
         │  │ • Search: /api/vessels/   │      │
         │  │ • Filter: /api/vessels/   │      │
         │  └────────────────────────────┘      │
         │                                      │
         │  ┌─── Subscriptions ──────────┐      │
         │  │ • Create: /api/subs/      │      │
         │  │ • List: /api/subs/        │      │
         │  │ • Delete: /api/subs/      │      │
         │  └────────────────────────────┘      │
         │                                      │
         └──────────────────┬───────────────────┘
                            │
                ┌───────────┴────────────┐
                │                        │
                ▼                        ▼
         ┌──────────────┐          ┌──────────────┐
         │  Vessels App │          │ Accounts App │
         │              │          │              │
         │ • models.py  │          │ • models.py  │
         │ • views.py   │          │ • api_views  │
         │ • serial.py  │          │ • serial.py  │
         └──────┬───────┘          └──────┬───────┘
                │                         │
                └──────────────┬──────────┘
                               │
                    ┌──────────▼────────────┐
                    │   SQLite Database     │
                    │  (db.sqlite3)         │
                    │                       │
                    │ ┌──────────────────┐  │
                    │ │ Vessels Table    │  │
                    │ │ (5 sample boats) │  │
                    │ └──────────────────┘  │
                    │                       │
                    │ ┌──────────────────┐  │
                    │ │ Subscriptions    │  │
                    │ │ (User interests) │  │
                    │ └──────────────────┘  │
                    │                       │
                    │ ┌──────────────────┐  │
                    │ │ Users/Profiles   │  │
                    │ └──────────────────┘  │
                    └───────────────────────┘
```

---

## Admin Interface

```
┌─────────────────────────────────────────────┐
│  http://127.0.0.1:8000/admin/              │
│  (Jazzmin Admin Panel)                      │
├─────────────────────────────────────────────┤
│                                             │
│  Left Sidebar:                              │
│  ├─ Dashboard                               │
│  ├─ Vessels (5 pre-loaded)                  │
│  │  ├─ View all vessels                    │
│  │  ├─ Search by name/IMO/flag             │
│  │  ├─ Filter by type/country              │
│  │  └─ Edit/Add/Delete vessels             │
│  │                                          │
│  ├─ Subscriptions (User interests)          │
│  │  ├─ View all subscriptions              │
│  │  ├─ Search by user/vessel               │
│  │  └─ Filter by date                      │
│  │                                          │
│  └─ Users (Authentication)                  │
│     ├─ View all users                      │
│     ├─ Add new users                       │
│     └─ Manage permissions                  │
│                                             │
│  Credentials:                               │
│  Username: admin                            │
│  Password: admin123                         │
│                                             │
└─────────────────────────────────────────────┘
```

---

## API Flow Diagram

### Authentication Flow
```
┌─────────────┐
│   Client    │
│  (Postman)  │
└──────┬──────┘
       │
       │ POST /api/auth/login/
       │ {"username": "admin", "password": "admin123"}
       ▼
┌──────────────────────────────────────┐
│     Django Authentication System      │
│                                       │
│  1. Validate credentials             │
│  2. Check password hash              │
│  3. Generate JWT tokens              │
└──────┬───────────────────────────────┘
       │
       │ Response:
       │ {
       │   "access": "eyJ0eXA...",
       │   "refresh": "eyJ0eXA..."
       │ }
       ▼
┌─────────────┐
│   Client    │
│ (Has Token) │
└──────┬──────┘
       │
       │ GET /api/vessels/
       │ Authorization: Bearer {access_token}
       ▼
┌──────────────────────────────────────┐
│     Django REST Framework             │
│                                       │
│  1. Validate JWT token               │
│  2. Identify user                    │
│  3. Check permissions                │
│  4. Execute request                  │
│  5. Return data                      │
└──────────────────────────────────────┘
```

---

## Data Model Relationships

```
┌──────────────────────────┐
│      User (Django)       │
│ • username               │
│ • email                  │
│ • password (hashed)      │
└────────────┬─────────────┘
             │
             │ 1:1
             │
         ┌───▼───────────────────┐
         │   UserProfile         │
         │ • phone_number        │
         │ • company             │
         │ • created_at          │
         └───────────────────────┘


┌──────────────────────────┐
│      Vessel              │
│ • imo_number (PK)        │
│ • vessel_name            │
│ • vessel_type            │
│ • flag_country           │
│ • gross_tonnage          │
│ • latitude / longitude   │
│ • speed / course         │
│ • destination            │
└────────────┬─────────────┘
             │
             │ 1:N
             │
      ┌──────▼───────────────────────┐
      │  VesselSubscription          │
      │ • user_id (FK)               │
      │ • vessel_id (FK) / imo       │
      │ • subscribed_at              │
      │ • unique (user, vessel)      │
      └──────────────────────────────┘
             │
             │ N:1
             │
         ┌───▼──────────────┐
         │    User (again)  │
         └──────────────────┘
```

---

## API Endpoint Structure

```
/api/
│
├── auth/
│   ├── register/          → POST (create user)
│   ├── login/             → POST (get token)
│   ├── token/refresh/     → POST (refresh token)
│   └── profile/           → GET/PUT (user data)
│
├── vessels/
│   ├── (list/create)      → GET/POST
│   ├── {imo}/ (detail)    → GET/PUT/DELETE
│   ├── search/            → GET (search query)
│   └── filter_by_cargo/   → GET (type filter)
│
└── subscriptions/
    ├── (list/create)      → GET/POST
    ├── {id}/ (detail)     → GET/DELETE
    ├── my_subscriptions/  → GET (user's subs)
    └── unsubscribe/       → POST (remove sub)
```

---

## Request/Response Example

### Create a Subscription

**Request:**
```
POST /api/subscriptions/
Authorization: Bearer eyJ0eXAiOiJKV1QiLCJhbGc...
Content-Type: application/json

{
  "vessel_imo": "IMO9234567"
}
```

**Response (201 Created):**
```json
{
  "id": 1,
  "vessel": {
    "imo_number": "IMO9234567",
    "vessel_name": "Ever Given",
    "vessel_type": "CONTAINER",
    "flag_country": "Panama",
    "gross_tonnage": 220000.0,
    "latitude": 32.3853,
    "longitude": 32.3435,
    "speed": 15.5,
    "destination": "Rotterdam"
  },
  "subscribed_at": "2026-01-16T20:40:00Z"
}
```

---

## Authentication Flow (Detailed)

```
Step 1: User Registers
   ↓
POST /api/auth/register/
{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "secure123"
}
   ↓
✓ User created in database
✓ UserProfile created
✓ Return 201 Created

Step 2: User Logs In
   ↓
POST /api/auth/login/
{
  "username": "john_doe",
  "password": "secure123"
}
   ↓
✓ Credentials validated
✓ JWT tokens generated
✓ Return access + refresh tokens

Step 3: Make Authenticated Request
   ↓
GET /api/vessels/
Header: Authorization: Bearer {access_token}
   ↓
✓ Token validated
✓ User identified
✓ Return vessel list

Step 4: Token Expires
   ↓
POST /api/auth/token/refresh/
{
  "refresh": "{refresh_token}"
}
   ↓
✓ New access token issued
✓ Continue using API
```

---

## Deployment Architecture (Future)

```
┌──────────────────────────────────────────────┐
│           Production Setup (Milestone 3)      │
├──────────────────────────────────────────────┤
│                                              │
│  ┌───────────────────────────────────────┐  │
│  │  Frontend (React - Nginx)             │  │
│  │  https://yourdomain.com/              │  │
│  └───────────────┬───────────────────────┘  │
│                  │ HTTPS                    │
│  ┌───────────────▼───────────────────────┐  │
│  │  Backend (Django - Gunicorn)          │  │
│  │  https://api.yourdomain.com/          │  │
│  └───────────────┬───────────────────────┘  │
│                  │                          │
│  ┌───────────────▼───────────────────────┐  │
│  │  Database (PostgreSQL)                │  │
│  │  Production-grade database            │  │
│  └───────────────────────────────────────┘  │
│                                              │
│  ┌───────────────────────────────────────┐  │
│  │  Real-time Data (MarineTraffic API)   │  │
│  │  Live vessel position updates         │  │
│  └───────────────────────────────────────┘  │
│                                              │
└──────────────────────────────────────────────┘
```

---

## Summary

**Status:** ✅ Complete and Tested

**Components:**
- ✅ Django Backend (4.2.8)
- ✅ REST API (11 endpoints)
- ✅ JWT Authentication
- ✅ Jazzmin Admin Panel
- ✅ SQLite Database
- ✅ Sample Data (5 vessels)
- ✅ Error Handling
- ✅ CORS Configuration

**Ready for:**
- Frontend integration (React)
- Real API connections (MarineTraffic/AIS Hub)
- Production deployment
- Further feature development
