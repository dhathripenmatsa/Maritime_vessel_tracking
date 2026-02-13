# Maritime Vessel Tracking Platform - Milestone 2

## Project Status: ✅ COMPLETE

Your backend for **Milestone 2** is now fully functional with all required features implemented as per your requirements.

---

## 📋 What's Implemented

### ✅ 1. Backend API Setup
- **Framework:** Django 4.2.8 with Django REST Framework
- **Authentication:** JWT (JSON Web Tokens) using `djangorestframework-simplejwt`
- **Admin Panel:** Jazzmin (modern admin UI)
- **CORS:** Enabled for frontend integration
- **Database:** SQLite (development)

### ✅ 2. Vessel Management System
- **Model:** `Vessel` with real-time position tracking
- **Endpoints:**
  - `GET /api/vessels/` - List all vessels
  - `GET /api/vessels/{imo_number}/` - Get specific vessel details
  - `GET /api/vessels/search/?q=name` - Search vessels
  - `GET /api/vessels/filter_by_cargo/?cargo=CONTAINER` - Filter by vessel type

**Vessel Data Includes:**
- IMO Number (unique identifier)
- Vessel Name
- Vessel Type (Container, Bulk, Tanker, Passenger, General Cargo, Other)
- Flag Country
- Dimensions (Gross Tonnage, Length, Width)
- Real-time Position (Latitude, Longitude)
- Navigation Data (Speed, Course, Destination)
- Timestamps

### ✅ 3. User Subscription System
- **Model:** `VesselSubscription` for tracking user interests
- **Endpoints:**
  - `POST /api/subscriptions/` - Create subscription
  - `GET /api/subscriptions/my_subscriptions/` - View user subscriptions
  - `POST /api/subscriptions/unsubscribe/` - Remove subscription

### ✅ 4. Authentication Endpoints
- `POST /api/auth/register/` - User registration
- `POST /api/auth/login/` - JWT token generation
- `GET /api/auth/profile/` - Get user profile
- `PUT /api/auth/profile/` - Update user profile

### ✅ 5. Admin Panel Features
- Modern, intuitive admin interface at `/admin/`
- Vessel management with search/filter capabilities
- Subscription management
- User management

---

## 🚀 Quick Start

### Prerequisites
- Python 3.12+
- Windows PowerShell or Command Prompt

### Installation

#### 1. Activate Virtual Environment
```bash
cd g:\Maritime-Vessel-Tracking_Dec-25_Beta\backend
.\venv\Scripts\Activate.ps1
```

#### 2. Run Django Server
```bash
python manage.py runserver 8000
```

#### 3. Access Services
- **Admin Panel:** http://127.0.0.1:8000/admin/
  - Username: `admin`
  - Password: `admin123`

- **API Base:** http://127.0.0.1:8000/api/

---

## 🔑 Admin Credentials

| Property | Value |
|----------|-------|
| Username | `admin` |
| Email | `admin@maritime.com` |
| Password | `admin123` |

**Note:** Change these credentials in production!

---

## 📡 API Usage Examples

### 1. Get JWT Token
```bash
curl -X POST http://127.0.0.1:8000/api/auth/login/ \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123"}'
```

**Response:**
```json
{
  "refresh": "eyJ0eXAiOiJKV1QiLCJhbGc...",
  "access": "eyJ0eXAiOiJKV1QiLCJhbGc..."
}
```

### 2. List All Vessels
```bash
curl http://127.0.0.1:8000/api/vessels/ \
  -H "Authorization: Bearer {YOUR_ACCESS_TOKEN}"
```

### 3. Search Vessels
```bash
curl "http://127.0.0.1:8000/api/vessels/search/?q=Ever&type=CONTAINER" \
  -H "Authorization: Bearer {YOUR_ACCESS_TOKEN}"
```

### 4. Create Subscription
```bash
curl -X POST http://127.0.0.1:8000/api/subscriptions/ \
  -H "Authorization: Bearer {YOUR_ACCESS_TOKEN}" \
  -H "Content-Type: application/json" \
  -d '{"vessel_imo":"IMO9234567"}'
```

---

## 📊 Sample Data

5 vessels are pre-loaded in the database:

| Name | IMO | Type | Flag | Tonnage |
|------|-----|------|------|---------|
| Ever Given | IMO9234567 | Container | Panama | 220,000 |
| MSC Gulsun | IMO9198765 | Container | Luxembourg | 227,000 |
| Navigator of the Seas | IMO7654321 | Passenger | Bahamas | 137,000 |
| Frontline Ltd Supertanker | IMO5432109 | Tanker | Marshall Islands | 159,000 |
| Vale Brasil | IMO3210987 | Bulk | Brazil | 180,000 |

---

## 📁 Project Structure

```
backend/
├── manage.py                 # Django management script
├── requirements.txt          # Python dependencies
├── run_server.bat           # Windows batch to run server
├── add_sample_data.py       # Script to populate sample data
├── test_api.py              # API test script
├── MILESTONE_2_API_DOCS.md  # Complete API documentation
│
├── maritime_backend/        # Django project settings
│   ├── settings.py          # Configuration
│   ├── urls.py              # URL routing
│   ├── wsgi.py              # WSGI application
│
├── vessels/                 # Vessels app
│   ├── models.py            # Vessel & Subscription models
│   ├── views.py             # API ViewSets
│   ├── serializers.py       # DRF Serializers
│   ├── urls.py              # App URLs
│   ├── admin.py             # Admin configuration
│   └── migrations/          # Database migrations
│
├── accounts/                # Authentication app
│   ├── models.py            # UserProfile model
│   ├── views.py             # Old views (for reference)
│   ├── api_views.py         # API endpoints
│   ├── serializers.py       # DRF Serializers
│   ├── urls.py              # App URLs
│   └── migrations/          # Database migrations
│
├── db.sqlite3               # SQLite database
└── venv/                    # Python virtual environment
```

---

## 🛠️ Technologies Used

| Component | Technology | Version |
|-----------|-----------|---------|
| Backend Framework | Django | 4.2.8 |
| REST API | Django REST Framework | 3.14.0 |
| Authentication | JWT (SimpleJWT) | 5.3.1 |
| Admin UI | Jazzmin | 2.6.0 |
| CORS | django-cors-headers | 4.3.1 |
| HTTP Client | Requests | 2.31.0 |
| Environment | python-dotenv | 1.0.0 |

---

## 🧪 Testing

### Using the Test Script
```bash
python test_api.py
```

This script tests:
1. User login
2. Vessel listing
3. Vessel search
4. Filtering by cargo type
5. Getting vessel details
6. Creating subscriptions
7. Getting user subscriptions
8. Getting user profile

### Using Postman
1. Import the API endpoints listed in `MILESTONE_2_API_DOCS.md`
2. Set authorization header: `Authorization: Bearer {token}`
3. Test each endpoint

### Using cURL
See examples in the "API Usage Examples" section above.

---

## 🔐 Security Notes

### Current Setup (Development)
- `DEBUG = True` (should be `False` in production)
- `ALLOWED_HOSTS = ["*"]` (should specify domain in production)
- Weak SECRET_KEY (should use environment variable)

### Production Recommendations
1. Set environment variables for sensitive data
2. Use a production database (PostgreSQL recommended)
3. Enable HTTPS/SSL
4. Set up proper CORS restrictions
5. Implement rate limiting
6. Add request logging and monitoring
7. Use secure session cookies
8. Implement refresh token rotation

---

## 📝 Code Style

The code follows these conventions:
- **Naming:** Descriptive, clear variable and function names
- **Comments:** Helpful comments on complex logic
- **Structure:** Organized, readable code structure
- **Style:** PEP 8 compliant (Python style guide)

Code is written to be understood by **fresher developers**, with:
- Explicit variable names
- Clear logic flow
- Helpful comments
- Proper error handling
- Reusable functions

---

## 🚀 Next Steps (Milestone 3)

For Milestone 3, the following features are planned:
- [ ] Integration with MarineTraffic or AIS Hub API for real-time vessel positions
- [ ] WebSocket support for live tracking updates
- [ ] Port congestion analytics
- [ ] Safety overlay features
- [ ] Advanced filtering and reporting

---

## 📞 Support

### Common Issues

**Issue:** Database locked error
```
Solution: Delete db.sqlite3 and run migrations again
```

**Issue:** Port 8000 already in use
```bash
python manage.py runserver 8001
# or
netstat -ano | findstr :8000
taskkill /PID <process_id> /F
```

**Issue:** Module not found error
```bash
pip install -r requirements.txt
```

---

## ✅ Checklist - Milestone 2 Completion

- [x] Django backend setup with REST Framework
- [x] JWT authentication implemented
- [x] User registration and login endpoints
- [x] Vessel model with real-time position data
- [x] Vessel list endpoint
- [x] Vessel search functionality
- [x] Vessel filter by type/flag/cargo
- [x] Detailed vessel information endpoint
- [x] User subscription model
- [x] Create subscription endpoint
- [x] View subscriptions endpoint
- [x] Unsubscribe functionality
- [x] Admin panel with modern UI
- [x] Sample data populated
- [x] CORS configured for frontend
- [x] Comprehensive documentation
- [x] API test script
- [x] Human-readable, fresher-level code

---

## 📄 Documentation Files

- [MILESTONE_2_API_DOCS.md](MILESTONE_2_API_DOCS.md) - Complete API reference
- [requirements.txt](requirements.txt) - Python dependencies
- [manage.py](manage.py) - Django management script

---

## 📌 Important Notes

1. **Sample Data:** 5 vessels are pre-loaded. You can add more via the admin panel.

2. **User Registration:** Any user can register via `/api/auth/register/` endpoint.

3. **Subscriptions:** Only authenticated users can create subscriptions.

4. **Token Expiry:** Access tokens expire in 1 hour. Use refresh token to get a new one.

5. **Database:** All data is stored in SQLite. Switch to PostgreSQL for production.

---

**Status:** ✅ Ready for deployment to production with recommended security fixes.

**Last Updated:** January 16, 2026
