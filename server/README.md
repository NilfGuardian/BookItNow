# BookItNow Backend

Express.js REST API for the BookItNow yoga studio booking platform.

## Features

- User authentication (JWT-based)
- Service management (CRUD operations)
- Booking with concurrency control (prevents double-booking)
- Admin panel for managing all bookings
- User dashboard for personal bookings

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB + Mongoose
- **Authentication:** JWT
- **Password Hashing:** bcrypt

## Setup

### Installation

```bash
cd server
npm install
```

### Environment Variables

Create a `.env` file in the server directory:

```
MONGO_URI=mongodb://localhost:27017/bookitnow
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
PORT=5000
NODE_ENV=development
CORS_ORIGIN=http://localhost:5173
```

### Running the Server

**Development mode (with auto-reload):**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

**Syntax validation (for CI/local checks):**
```bash
npm run check:syntax
```

### Seeding the Database

To populate the database with test data:

```bash
node seed.js
```

This will create:
- Admin user (admin@zenflow.com / Admin123)
- Customer user (customer@example.com / Customer123)
- 5 sample services
- 30 days of availability slots

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Services
- `GET /api/services` - Get all active services (public)
- `GET /api/services/:id` - Get service by ID (public)
- `POST /api/services` - Create service (admin only)
- `PUT /api/services/:id` - Update service (admin only)
- `DELETE /api/services/:id` - Deactivate service (admin only)

### Bookings
- `GET /api/bookings/slots?serviceId=X&date=YYYY-MM-DD` - Get available slots
- `POST /api/bookings` - Create booking (protected)
- `GET /api/bookings/my-bookings` - Get user's bookings (protected)
- `GET /api/bookings/:id` - Get booking details (protected)
- `DELETE /api/bookings/:id` - Cancel booking (protected)

### Admin
- `GET /api/admin/bookings` - Get all bookings (admin only)
- `DELETE /api/admin/bookings/:id` - Cancel any booking (admin only)
- `GET /api/admin/stats` - Get booking statistics (admin only)

### Monitoring
- `GET /api/health` - Basic health status
- `GET /api/metrics` - Runtime metrics (uptime, memory, node version)

## Database Schema

### Users
- _id, name, email (unique), password (hashed), role, createdAt

### Services
- _id, name, description, duration, price, category, image, isActive, createdAt

### Availability
- _id, providerId, serviceId, date (YYYY-MM-DD), slots[], createdAt
- Each slot contains: startTime, endTime, isBooked, bookedBy, bookingId

### Bookings
- _id, serviceId, customerId, providerId, date, startTime, endTime, totalPrice
- customerName, customerEmail, customerPhone, specialRequests, status, createdAt

## Key Features

### Atomic Booking Creation
Uses MongoDB atomic operations to prevent double-booking:
```javascript
await Availability.findOneAndUpdate(
  { serviceId, date, 'slots.startTime': startTime, 'slots.isBooked': false },
  { $set: { 'slots.$.isBooked': true } },
  { new: true }
);
```

### Authentication Flow
1. User registers/logs in
2. Server returns JWT token
3. Token stored in localStorage on client
4. Token sent with Authorization header: `Bearer <token>`
5. Server verifies token on protected routes

## Directory Structure

```
server/
├── config/              # Database and env config
├── controllers/         # Route logic
├── middleware/          # Auth, error handling
├── models/              # Mongoose schemas
├── routes/              # API endpoints
├── utils/               # Helper functions
├── seed.js              # Database seeding
├── server.js            # Entry point
└── package.json
```

## Error Handling

All endpoints return consistent JSON responses:

**Success:**
```json
{ "success": true, "message": "...", "data": {} }
```

**Error:**
```json
{ "success": false, "message": "Error description" }
```

## Security and Observability

- `helmet` for secure HTTP headers
- `morgan` request logging
- CORS allowlist supports comma-separated origins via `CORS_ORIGIN`

## Deployment

The backend is designed to be deployed on platforms like:
- Render
- Railway
- Heroku
- AWS

For MongoDB, use MongoDB Atlas (cloud-hosted): https://www.mongodb.com/cloud/atlas

## Testing

Use tools like Postman or VS Code REST Client to test endpoints.

Example request:
```
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "admin@zenflow.com",
  "password": "Admin123"
}
```

## License

ISC
