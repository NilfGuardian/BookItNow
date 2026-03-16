# 🏗️ BookItNow - System Architecture

## System Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                        BOOKITNOW PLATFORM                       │
└─────────────────────────────────────────────────────────────────┘

┌──────────────────────────┐          ┌──────────────────────────┐
│   FRONTEND (React)       │          │    BACKEND (Express)    │
│   Port: 5173             │          │    Port: 5000            │
├──────────────────────────┤          ├──────────────────────────┤
│                          │          │                          │
│  ┌────────────────────┐  │          │  ┌────────────────────┐  │
│  │  Pages             │  │          │  │  Routes            │  │
│  │  - Home            │  │          │  │  - /auth           │  │
│  │  - Services        │  │          │  │  - /services       │  │
│  │  - Booking Flow    │  │          │  │  - /bookings       │  │
│  │  - Dashboard       │  │          │  │  - /admin          │  │
│  │  - Admin Panel     │  │          │  └────────────────────┘  │
│  └────────────────────┘  │          │           ↓              │
│           ↓              │          │  ┌────────────────────┐  │
│  ┌────────────────────┐  │          │  │  Controllers       │  │
│  │  Components        │  │          │  │  - Auth Ctrl       │  │
│  │  - Calendar        │  │          │  │  - Service Ctrl    │  │
│  │  - TimeSlots       │  │          │  │  - Booking Ctrl    │  │
│  │  - BookingForm     │  │          │  │  - Admin Ctrl      │  │
│  │  - Header/Footer   │  │          │  └────────────────────┘  │
│  └────────────────────┘  │          │           ↓              │
│           ↓              │          │  ┌────────────────────┐  │
│  ┌────────────────────┐  │          │  │  Middleware        │  │
│  │  Context (Auth)    │  │          │  │  - authMiddleware  │  │
│  │  - User State      │  │          │  │  - errorHandler    │  │
│  │  - Login/Logout    │  │          │  └────────────────────┘  │
│  └────────────────────┘  │          │           ↓              │
│           ↓              │          │  ┌────────────────────┐  │
│  ┌────────────────────┐  │          │  │  Models            │  │
│  │  Services/API      │  │◄─────────►│  - User             │  │
│  │  - authAPI         │  │ HTTP/REST │  - Service          │  │
│  │  - serviceAPI      │  │ Axios     │  - Availability     │  │
│  │  - bookingAPI      │  │ (JWT)     │  - Booking          │  │
│  └────────────────────┘  │          │  └────────────────────┘  │
│                          │          │           ↓              │
│  Tailwind CSS            │          │  ┌────────────────────┐  │
│  React Router v6         │          │  │  Utils             │  │
│  date-fns, Axios         │          │  │  - jwtUtils        │  │
│                          │          │  │  - dateUtils       │  │
│                          │          │  └────────────────────┘  │
└──────────────────────────┘          └──────────────────────────┘
          HTTP Requests                    JWT Authentication
         (Axios Client)                    Token in Header
                                          ↓
                         ┌──────────────────────────────┐
                         │   MONGODB (DATABASE)         │
                         │   Port: 27017                │
                         ├──────────────────────────────┤
                         │                              │
                         │  Collections:                │
                         │  ├── Users                   │
                         │  ├── Services                │
                         │  ├── Availability (Slots)    │
                         │  └── Bookings                │
                         │                              │
                         │  Indexes:                    │
                         │  ├── Email (unique)          │
                         │  ├── Provider + Date         │
                         │  └── Customer + Date         │
                         │                              │
                         └──────────────────────────────┘
```

---

## Data Flow - Booking Process

```
CUSTOMER BOOKING FLOW:
═════════════════════════════════════════════════════════════════

1. BROWSE SERVICES
   ┌─────────────┐
   │  User       │
   │  Visits /   │
   │  services   │
   └──────┬──────┘
          │
          ▼
   ┌──────────────────────────────┐
   │ Frontend                     │
   │ GET /api/services            │
   └──────────────────────────────┘
          │
          ▼
   ┌──────────────────────────────┐
   │ Backend                      │
   │ serviceController.getAllSvc()│
   │ returns: [services...]       │
   └──────────────────────────────┘
          │
          ▼
   ┌─────────────┐
   │  Display    │
   │  Services   │
   └─────────────┘


2. SELECT DATE & TIME
   ┌─────────────┐
   │  User       │
   │  Selects    │
   │  Date       │
   └──────┬──────┘
          │
          ▼
   ┌──────────────────────────────┐
   │ Frontend                     │
   │ GET /api/bookings/slots      │
   │ ?serviceId=X&date=YYYY-MM-DD │
   └──────────────────────────────┘
          │
          ▼
   ┌──────────────────────────────┐
   │ Backend                      │
   │ bookingController.           │
   │ getAvailableSlots()          │
   │ Queries: Availability        │
   │ Returns: Available slots     │
   └──────────────────────────────┘
          │
          ▼
   ┌─────────────────────────┐
   │  Display Time Slots     │
   │  User selects slot      │
   └─────────────────────────┘


3. SUBMIT BOOKING
   ┌──────────────┐
   │  User        │
   │  Fills Form  │
   │  Submits     │
   └──────┬───────┘
          │
          ▼
   ┌────────────────────────────────┐
   │ Frontend                       │
   │ POST /api/bookings             │
   │ {                              │
   │   serviceId, date, startTime,  │
   │   customerName, email, etc.    │
   │ }                              │
   │ (JWT Token in Header)          │
   └────────────────────────────────┘
          │
          ▼
   ┌────────────────────────────────────┐
   │ Backend                            │
   │ bookingController.createBooking()  │
   │                                    │
   │ 1. Verify JWT token                │
   │ 2. ATOMIC UPDATE:                  │
   │    findOneAndUpdate with condition │
   │    - slots.isBooked: false         │
   │    - Set isBooked: true            │
   │    - If fails → 409 Conflict       │
   │ 3. Create Booking doc              │
   │ 4. Update Availability.bookingId   │
   └────────────────────────────────────┘
          │
          ▼
   ┌─────────────────┐
   │  Success!       │
   │  Show           │
   │  Confirmation   │
   └─────────────────┘
```

---

## Authentication Flow

```
AUTHENTICATION SEQUENCE:
════════════════════════════════════════════════════════════════

LOGIN:
1. User enters email/password
2. Frontend: POST /api/auth/login
3. Backend:
   - Find user by email
   - Compare password with bcrypt
   - Generate JWT token
   - Return token to frontend
4. Frontend stores token in localStorage
5. Subsequent requests: Authorization: Bearer <token>
6. Backend verifies token on protected routes

PROTECTED ROUTE ACCESS:
1. User makes request to protected endpoint
2. Frontend includes: Authorization: Bearer <token>
3. Backend authMiddleware:
   - Extracts token from header
   - Verifies with JWT secret
   - Adds user data to request object
   - Proceeds to controller
4. Controller knows who the user is
5. Role-based checks (admin vs customer)

LOGOUT:
1. Frontend removes token from localStorage
2. No more authorization header sent
3. Protected routes return 401 Unauthorized
```

---

## Double-Booking Prevention (Atomic Operations)

```
CONCURRENCY CONTROL:
═══════════════════════════════════════════════════════════════

PROBLEM: Two users try to book same slot simultaneously

REQUEST 1          TIME          REQUEST 2
──────────────────────────────────────────────────

GET /slots
  ↓
[Check available]
  ├─ 9:00 AM ✓     T1
  │ 9:30 AM ✓      │
  │ 10:00 AM ✓     │
  │                │
  ↓                GET /slots
                   ├─ [Check same slot]
                   │ 9:00 AM ✓
                   │ 9:30 AM ✓
                   │ 10:00 AM ✓
                   ↓
POST /bookings
[Book 9:00 AM]
  │
  ├─ ATOMIC UPDATE:
  │ findOneAndUpdate(
  │   {date: X, slots.startTime: 9:00, slots.isBooked: false},
  │   {$set: {slots.$.isBooked: true}}
  │ )
  │ ✓ Success!
  │
  ▼ [Slot locked]         POST /bookings
                         [Book 9:00 AM]
                          │
                          ├─ ATOMIC UPDATE:
                          │ findOneAndUpdate(
                          │   {date: X, slots.startTime: 9:00, slots.isBooked: false},
                          │   {$set: {slots.$.isBooked: true}}
                          │ )
                          │ ✗ Returns NULL (already locked)
                          │
                          ▼
                  409 Conflict
                 "Slot unavailable"

RESULT: No double-booking! ✓
```

---

## Component Hierarchy - Frontend

```
App.jsx (Router Setup)
├── AuthContext (Global Auth State)
│   ├── Header (Navigation)
│   └── [Protected Routes]
│
├── Public Routes
│   ├── Home
│   │   └── CTA to Services
│   │
│   ├── ServicesList
│   │   ├── Filter Buttons
│   │   └── ServiceCard[] (Loop)
│   │
│   ├── BookService (Protected)
│   │   ├── Service Details
│   │   ├── Calendar
│   │   │   └── Dates[] (Loop)
│   │   ├── TimeSlotPicker
│   │   │   └── Slot[] (Loop)
│   │   └── BookingForm
│   │       ├── Input[] (Loop)
│   │       └── Button
│   │
│   └── Confirmation
│       ├── Success Message
│       └── Action Links
│
├── Auth Routes
│   ├── Login
│   │   ├── Input[] (Loop)
│   │   └── Button
│   │
│   └── Register
│       ├── Input[] (Loop)
│       └── Button
│
├── User Routes (Protected)
│   └── Dashboard
│       ├── Upcoming Bookings
│       │   └── BookingCard[] (Loop)
│       │       ├── Details
│       │       └── Cancel Button
│       │
│       └── Past Bookings
│           └── BookingCard[] (Loop)
│
├── Admin Routes (Protected)
│   └── AdminDashboard
│       ├── Stats Grid
│       │   └── StatCard[] (Loop)
│       │
│       ├── Tab 1: All Bookings
│       │   ├── Filters
│       │   └── Booking Table
│       │       └── Row[] (Loop)
│       │
│       └── Tab 2: Manage Services
│           ├── Add Button
│           ├── Services Grid
│           │   └── ServiceCard[] (Loop)
│           │       ├── Edit
│           │       └── Delete
│           │
│           └── Modal (Add/Edit Service)
│               ├── Input[] (Loop)
│               └── Submit Button
│
└── Footer
```

---

## API Request/Response Flow

```
REQUEST EXAMPLE:
═════════════════════════════════════════════════════════════

Frontend:
  bookingAPI.createBooking({
    serviceId: "123",
    date: "2024-03-15",
    startTime: "09:00",
    customerName: "John",
    customerEmail: "john@example.com"
  })
  
  └─ Axios interceptor adds:
     Headers: {
       "Authorization": "Bearer eyJhbGc..."
     }

    HTTP Request:
    POST /api/bookings
    Content-Type: application/json
    Authorization: Bearer eyJhbGc...
    {
      "serviceId": "123",
      "date": "2024-03-15",
      "startTime": "09:00",
      "customerName": "John",
      "customerEmail": "john@example.com"
    }

Backend:
  │
  ├─ authMiddleware
  │  └─ Verifies token
  │     Extracts user ID
  │
  ├─ Validation
  │  └─ Check required fields
  │
  ├─ Get Service
  │  └─ Calculate end time
  │
  ├─ Atomic Update (CRITICAL!)
  │  └─ Updated availability
  │
  ├─ Create Booking
  │  └─ Insert to MongoDB
  │
  └─ Response:
     HTTP 201 Created
     {
       "success": true,
       "message": "Booking created successfully",
       "booking": {
         "_id": "xyz123",
         "serviceId": "123",
         "date": "2024-03-15",
         "startTime": "09:00",
         "endTime": "10:00",
         ...
       }
     }

Frontend:
  │
  └─ Response interceptor
     └─ If 401 → Logout user
        If success → Navigate to confirmation
        If error → Show alert
```

---

## Database Relationships

```
MONGODB COLLECTIONS & RELATIONSHIPS:
═════════════════════════════════════════════════════════════

Users
┌─────────────────────┐
│ _id: ObjectId       │
│ name: String        │
│ email: String       │◄─────────────┐
│ password: String    │              │
│ role: "admin"|      │              │
│        "customer"   │              │
│ createdAt: Date     │              │
└─────────────────────┘              │
        ▲                            │
        │ customerId                 │ providerId
        │ (Many-to-One)              │ (Many-to-One)
        │                            │
        │          Bookings          │
        │      ┌────────────────┐    │
        │      │ _id: ObjectId  │    │
        │      │ customerId ────┘    │
        │      │ providerId ─────────┘
        │      │ serviceId ─────────┐
        │      │ date: String       │
        │      │ startTime: Time    │
        │      │ endTime: Time      │
        │      │ status: String     │
        │      │ createdAt: Date    │
        │      └────────────────────┘
        │                 ▲
        │ serviceId       │ (Many-to-One)
        │ (Many-to-One)   │
        ▼                 │
    Services             │
    ┌──────────────────┐ │
    │ _id: ObjectId   │ │
    │ name: String    │ │
    │ description: Str│─┘
    │ duration: Num   │
    │ price: Num      │
    │ category: Str   │
    │ isActive: Bool  │
    │ createdAt: Date │
    └──────────────────┘
           ▲
           │ serviceId
           │ (Many-to-One)
           │
    Availability
    ┌─────────────────────────┐
    │ _id: ObjectId           │
    │ providerId ─ ref User   │
    │ serviceId ──────────────┼──┐
    │ date: String (YYYY-MM)  │  │
    │ slots: Array [          │  │
    │   {                     │  │
    │     startTime: String   │  │
    │     endTime: String     │  │
    │     isBooked: Boolean   │  │
    │     bookedBy: ObjectId  │  │
    │     bookingId: ObjectId │  │
    │   },                    │  │
    │   ...                   │  │
    │ ]                       │  │
    │ createdAt: Date         │  │
    └─────────────────────────┘  │
                                 │
            Linked to Services ──┘

KEY INDEXES:
- Users: email (unique)
- Availability: (providerId, date) unique
- Availability: (date, slots.isBooked)
- Bookings: (customerId, date)
- Bookings: (providerId, date, status)
```

---

## Scalability Considerations

```
PERFORMANCE FEATURES IMPLEMENTED:
═════════════════════════════════════════════════════════════

1. DATABASE INDEXING
   ├─ Unique indexes on frequently queried fields
   └─ Compound indexes for multi-field queries

2. PAGINATION
   ├─ Services list endpoint
   ├─ Bookings list endpoint (admin)
   └─ User bookings dashboard

3. LEAN QUERIES
   ├─ Don't load password field by default
   └─ Select only needed fields (.select())

4. ATOMIC OPERATIONS
   ├─ Prevent race conditions
   └─ atomic check-and-update on bookings

5. CACHING OPPORTUNITIES (future)
   ├─ Cache services catalog
   └─ Cache availability slots

6. RATE LIMITING (future)
   ├─ Protect auth endpoints
   └─ Protection for booking endpoints

DEPLOYMENT READY FOR:
- Horizontal scaling (stateless backend)
- Database replication (MongoDB)
- Load balancing (multiple server instances)
- CDN for static assets (frontend)
```

---

## Security Architecture

```
SECURITY LAYERS:
════════════════════════════════════════════════════════════════

Frontend (Client-Side):
├─ Input validation (form)
├─ HTTPS in production
└─ Secure token storage (localStorage)

Network:
├─ HTTPS/TLS encryption
├─ CORS whitelisting
└─ JWT in Authorization header

Backend (Server-Side):
├─ Input validation (repeats frontend checks)
├─ Password hashing (bcrypt)
├─ JWT secret in environment
│
├─ Authentication Middleware:
│  ├─ Verify token signature
│  ├─ Check token expiration
│  └─ Extract user ID
│
├─ Authorization Middleware:
│  ├─ Check user role (admin/customer)
│  └─ Verify user ownership (user can only see own bookings)
│
├─ Atomic Operations:
│  └─ Prevent double-booking via database level
│
└─ Error Handling:
   └─ Don't expose sensitive info in errors

Database:
├─ Connection credentials secured
├─ MongoDB authentication
└─ indexes on sensitive data (email)

Environment:
└─ Secrets in .env (never committed)
```

---

## Deployment Architecture (Future)

```
PRODUCTION DEPLOYMENT:
═════════════════════════════════════════════════════════════

┌──────────────────────────┐
│   Domain (bookitnow.com) │
└────────────┬─────────────┘
             │
    ┌────────┴────────┐
    │                 │
    ▼                 ▼
┌─────────────────┐   ┌──────────────────┐
│ CDN/Vercel      │   │ API Gateway      │
│ (Frontend)      │   │ (Load Balancer)  │
│                 │   └────────┬─────────┘
│ ┌─────────────┐ │            │
│ │ React App   │ │       ┌────┴──────┬──────────┐
│ │ Tailwind CSS│ │       │            │          │
│ │ Static HTML │ │       ▼            ▼          ▼
│ └─────────────┘ │   ┌────────┐  ┌────────┐ ┌────────┐
│                 │   │Server1 │  │Server2 │ │Server3 │
└─────────────────┘   │(Render)│  │(Render)│ │(Render)│
       │              │Express │  │Express │ │Express │
       │              │Node.js │  │Node.js │ │Node.js │
       └──────────┬───┴────────┘  └────────┘ └────────┘
                  │                    │
                  └────────┬───────────┘
                           │
                      ┌────▼──────┐
                      │MongoDB    │
                      │Atlas      │
                      │(Cloud DB) │
                      │           │
                      │ Replica   │
                      │ Set       │
                      │ (HA)      │
                      └───────────┘

BENEFITS:
✓ Auto-scaling (Render scales backends)
✓ Global CDN (fast frontend delivery)
✓ Database redundancy (MongoDB replica set)
✓ No single point of failure
✓ Automatic HTTPS
✓ Environment variables secured
✓ CI/CD ready (GitHub integration)
```

---

## Architecture Summary

**BookItNow** is built with:
- **Separation of Concerns** - Clear layers (frontend, backend, database)
- **RESTful Design** - Standard HTTP methods and status codes
- **Security First** - Authentication, authorization, encryption
- **Scalable Design** - Stateless backend, database indexing
- **Error Handling** - Comprehensive error messages
- **Dark Patterns Avoided** - No UI tricks, honest booking flow

This architecture is production-ready and can scale to thousands of users!

---

*Architecture documented: March 4, 2026*
