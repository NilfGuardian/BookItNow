# BookItNow - Yoga Studio Booking Platform

A full-stack web application for booking yoga and wellness classes at ZenFlow Studio.

## 📋 Project Overview

BookItNow is an MVP booking platform featuring:
- **User-friendly booking experience** with interactive calendar
- **Real-time availability** to prevent double-booking
- **Secure authentication** with JWT
- **Admin dashboard** for studio management
- **Responsive design** optimized for all devices

## 🏗️ Project Structure

```
BookItNow/
├── server/                  # Node.js/Express backend
│   ├── config/              # Database configuration
│   ├── controllers/         # Business logic
│   ├── middleware/          # Auth & error handling
│   ├── models/              # Mongoose schemas
│   ├── routes/              # API endpoints
│   ├── utils/               # Helper functions
│   ├── .env                 # Environment variables
│   ├── server.js            # Entry point
│   └── seed.js              # Database seeding
│
├── client/                  # React frontend
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── pages/           # Page components
│   │   ├── services/        # API client
│   │   ├── context/         # State management
│   │   ├── styles/          # Tailwind CSS
│   │   ├── App.jsx          # Router setup
│   │   └── index.jsx        # Entry point
│   ├── index.html
│   ├── vite.config.js
│   └── tailwind.config.js
│
└── README.md                # This file
```

## 🚀 Getting Started

### Prerequisites

- Node.js 16+ and npm
- MongoDB (local or MongoDB Atlas cloud)

### Quick Start

#### 1. Backend Setup

```bash
cd server

# Install dependencies
npm install

# Create .env file with your configuration
# Edit .env with your MongoDB URI and JWT secret

# Seed database with test data
node seed.js

# Start server
npm run dev
```

Server runs on `http://localhost:5000`

#### 2. Frontend Setup

```bash
cd client

# Install dependencies
npm install

# Start development server
npm run dev
```

App opens at `http://localhost:5173`

## 📝 Test Credentials

After seeding:

**Admin Account:**
- Email: `admin@zenflow.com`
- Password: `Admin123`

**Customer Account:**
- Email: `customer@example.com`
- Password: `Customer123`

## 🔑 Key Features

### For Customers

✅ Browse yoga and wellness services
✅ View availability via interactive calendar
✅ Book classes with name, email, phone
✅ Manage bookings (view upcoming, cancel)
✅ Personal dashboard with booking history

### For Admin

✅ Manage service catalog (add/edit/delete)
✅ View all bookings with filters
✅ Cancel bookings manually
✅ View booking statistics

### Technical Highlights

✅ **Concurrency Control** - Atomic MongoDB operations prevent double-booking
✅ **JWT Authentication** - Secure token-based auth
✅ **bcrypt Hashing** - Secure password storage
✅ **Responsive Design** - Works on all devices
✅ **API-First** - Clean REST API architecture
✅ **Error Handling** - Comprehensive error responses

## 🛠️ Technology Stack

### Backend
- Node.js & Express.js
- MongoDB & Mongoose
- JWT & bcrypt
- CORS

### Frontend
- React 18
- Vite
- Tailwind CSS
- React Router v6
- Axios

## 📚 API Documentation

### Authentication
```
POST /api/auth/register       - Register new user
POST /api/auth/login          - Login user
GET  /api/auth/me             - Get current user
```

### Services
```
GET  /api/services            - List all services
GET  /api/services/:id        - Get service details
POST /api/services            - Create (admin)
PUT  /api/services/:id        - Update (admin)
DELETE /api/services/:id      - Delete (admin)
```

### Bookings
```
GET  /api/bookings/slots      - Get available slots
POST /api/bookings            - Create booking
GET  /api/bookings/my-bookings - Get user bookings
DELETE /api/bookings/:id      - Cancel booking
```

### Admin
```
GET  /api/admin/bookings      - All bookings
DELETE /api/admin/bookings/:id - Cancel booking
GET  /api/admin/stats         - Statistics
```

## 🎨 Design System

**Colors:**
- Primary Blue: #3B82F6
- Success Green: #10B981
- Danger Red: #EF4444
- Neutral Gray: #1F2937

**Typography:**
- Font: System fonts (modern & fast)
- Spacing: Tailwind standardized scale

**Responsive:**
- Mobile-first approach
- Breakpoints: md (768px), lg (1024px)

## 🔐 Security

- ✅ Passwords hashed with bcrypt
- ✅ JWT for stateless authentication
- ✅ Environment variables for secrets
- ✅ CORS configured
- ✅ Input validation on all endpoints
- ✅ Atomic database operations
- ✅ Role-based access control

## 📦 Database Schema

**Users**
- Unique email, hashed password, role (customer/admin)

**Services**
- Name, description, duration, price, category, image, isActive

**Availability** (prevents double-booking)
- Provider, service, date, array of time slots with booking status

**Bookings** (with denormalized customer info)
- Links to user, service, availability
- Customer details (name, email, phone)
- Status: confirmed/cancelled/completed

## 🚀 Deployment

### Backend (Render.com Example)
1. Push code to GitHub
2. Create a new Render Web Service from this repo (root uses `render.yaml`)
3. Ensure Render service root directory is `server`
4. Set environment variables:
	- `MONGO_URI`
	- `JWT_SECRET`
	- `CORS_ORIGIN` (comma-separated allowed origins, e.g. `https://your-frontend.vercel.app,http://localhost:5173`)
5. Deploy and verify health endpoint: `/api/health`
6. Optional monitoring endpoint: `/api/metrics`

### Frontend (Vercel Example)
1. Push code to GitHub
2. Import repo to Vercel with Root Directory set to `client`
3. Set environment variable:
	- `VITE_API_URL=https://<your-render-service>.onrender.com/api`
	- Optional analytics variables:
	  - `VITE_ANALYTICS_PROVIDER=none|plausible|ga4`
	  - `VITE_PLAUSIBLE_DOMAIN=<your-domain>`
	  - `VITE_GA_MEASUREMENT_ID=G-XXXXXXXXXX`
4. Deploy (SPA rewrite is configured via `client/vercel.json`)

### Database
- Use MongoDB Atlas (free tier available)
- Create cloud cluster and get connection URI

## 🐛 Troubleshooting

### Backend won't start
```bash
# Check MongoDB connection
# Verify .env file has correct MONGO_URI
# Check port 5000 isn't in use
```

### Frontend can't reach API
```bash
# Check VITE_API_URL in .env
# Verify backend is running on port 5000
# Check CORS_ORIGIN in backend .env (or Render env vars)
```

### Booking fails silently
```bash
# Check browser DevTools Network tab
# Look at API error response
# Verify slots are available for selected date
```

## 📖 Documentation Files

- [Backend README](./server/README.md) - Express API docs
- [Frontend README](./client/README.md) - React app docs
- [Render Config](./render.yaml) - Backend deploy config
- [Vercel Config](./client/vercel.json) - Frontend SPA routing config
- [Database Schema](/bookitnow_all_documentation.md#database-schema-design) - Detailed schema design

## ✨ Future Enhancements

- Email/SMS notifications
- Payment integration
- Instructor management
- Advanced availability rules
- Waitlist functionality
- Rescheduling bookings
- User reviews/ratings
- Social login

## 📄 License

ISC

## 👨‍💻 Development Notes

- Database seeding creates 5 services with 30 days of availability
- Each service available on weekdays 9-5, Saturday 10-2
- Sundays are automatically closed
- All timestamps in UTC
- API rate limiting recommended for production

## 🤝 Support

For issues or questions:
1. Check documentation
2. Review error messages in console
3. Verify environment variables
4. Check database connectivity

---

**Happy Booking! 🧘‍♀️**
