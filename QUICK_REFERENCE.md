# 📋 BookItNow - Quick Reference Guide

## 🚀 Quick Start (Copy & Paste Commands)

### **Step 1: Open Terminal**
```powershell
cd "c:\Users\PIYUSH\OneDrive\Desktop\Project 3\BookItNow"
```

### **Step 2: Backend Setup & Start**
```powershell
cd server
npm install
node seed.js
npm run dev
```

### **Step 3: Frontend Setup & Start (New Terminal)**
```powershell
cd "c:\Users\PIYUSH\OneDrive\Desktop\Project 3\BookItNow\client"
npm install
npm run dev
```

### **That's it! App opens at:** `http://localhost:5173`

---

## 🔑 Test Credentials

```
Admin:
  Email: admin@zenflow.com
  Password: Admin123

Customer:
  Email: customer@example.com
  Password: Customer123
```

---

## 📁 Important Files & Locations

### **Backend Configuration**
- `server/.env` - Environment variables
- `server/server.js` - Main server file
- `server/seed.js` - Database seeding

### **Frontend Configuration**
- `client/.env` - API configuration
- `client/src/App.jsx` - Main app component
- `client/src/index.jsx` - Entry point

### **Documentation**
- `SETUP.md` - Installation guide (detailed)
- `README.md` - Project overview
- `DEVELOPMENT_SUMMARY.md` - What was built
- `server/README.md` - Backend docs
- `client/README.md` - Frontend docs

---

## 🛠️ Common Commands

### **Backend (Do in server/ folder)**

```bash
# Install dependencies
npm install

# Start development server (auto-reload)
npm run dev

# Start production server
npm start

# Seed database with test data
node seed.js

# Check what's running on port 5000
netstat -ano | findstr :5000
```

### **Frontend (Do in client/ folder)**

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### **Database**

```bash
# Start MongoDB (if local)
mongod

# Check if MongoDB is running
netstat -ano | findstr :27017
```

---

## 🌐 URLs

| Service | URL | Purpose |
|---------|-----|---------|
| Frontend | http://localhost:5173 | React app |
| Backend API | http://localhost:5000/api | Express API |
| Health Check | http://localhost:5000/api/health | Check connection |

---

## 🧪 Test API Endpoints

### **Using PowerShell or Command Line**

```bash
# Login
curl -X POST http://localhost:5000/api/auth/login ^
  -H "Content-Type: application/json" ^
  -d "{\"email\":\"admin@zenflow.com\",\"password\":\"Admin123\"}"

# Get all services
curl http://localhost:5000/api/services

# Get stats (need token)
curl -H "Authorization: Bearer YOUR_TOKEN" ^
  http://localhost:5000/api/admin/stats
```

---

## 🐛 Troubleshooting Quick Fixes

### **Backend won't start**
```bash
# Kill process on port 5000
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Or change PORT in .env to 5001
```

### **npm install failing**
```bash
# Try with legacy peer deps
npm install --legacy-peer-deps

# Or clear cache
npm cache clean --force
npm install
```

### **MongoDB connection failed**
```bash
# Check MongoDB is running
mongod

# Verify MONGO_URI in server/.env
# Default: mongodb://localhost:27017/bookitnow
```

### **Can't find API**
```bash
# Check VITE_API_URL in client/.env
# Should be: http://localhost:5000/api

# Check if backend is running
curl http://localhost:5000/api/health
```

### **Port already in use**
```bash
# Find process using port
netstat -ano | findstr :5173  # Frontend
netstat -ano | findstr :5000  # Backend
netstat -ano | findstr :27017 # MongoDB

# Kill it
taskkill /PID <PID> /F
```

---

## 📁 Project Structure Reminder

```
BookItNow/
├── server/                 # Backend (Node.js)
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── .env               # EDIT THIS
│   ├── server.js
│   └── seed.js
│
├── client/                # Frontend (React)
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   ├── services/
│   │   └── App.jsx
│   ├── .env              # EDIT THIS
│   └── index.html
│
└── docs/                 # Documentation
    ├── SETUP.md
    ├── README.md
    └── DEVELOPMENT_SUMMARY.md
```

---

## ✅ Development Checklist

- [ ] Project cloned/extracted
- [ ] MongoDB running/configured
- [ ] Backend .env configured
- [ ] Backend installed (`npm install`)
- [ ] Database seeded (`node seed.js`)
- [ ] Backend running (`npm run dev`)
- [ ] Frontend .env configured
- [ ] Frontend installed (`npm install`)
- [ ] Frontend running (`npm run dev`)
- [ ] Can login at http://localhost:5173
- [ ] Can book a class
- [ ] Can view dashboard

---

## 🎯 Key Features Checklist

- [ ] User Registration
- [ ] User Login
- [ ] Service Browsing
- [ ] Calendar Date Selection
- [ ] Time Slot Selection
- [ ] Booking Creation
- [ ] Booking Confirmation
- [ ] Dashboard View
- [ ] Booking Cancellation
- [ ] Admin Panel Access
- [ ] Service Management
- [ ] Admin Booking Viewer

---

## 🚀 Common Workflows

### **To test a booking:**
1. Register as new customer
2. Login with your email
3. Go to Services
4. Click "Book Now" on any service
5. Select a date
6. Select a time
7. Fill in form
8. Click "Confirm Booking"
9. You'll see confirmation
10. Go to Dashboard to see it

### **To manage services (Admin):**
1. Login as admin@zenflow.com
2. Go to Admin Panel
3. Click "Manage Services"
4. Click "Add New Service"
5. Fill in details and save

### **To view all bookings (Admin):**
1. Login as admin@zenflow.com
2. Go to Admin Panel
3. View "All Bookings" tab
4. Filter by status or date if needed

---

## 📊 Database Commands

### **MongoDB Queries (if using MongoDB client)**

```bash
# Connect to database
mongosh

# Show all bookings
db.bookings.find()

# Show user's bookings
db.bookings.find({customerId: ObjectId("...")})

# Count total bookings
db.bookings.countDocuments()

# Find confirmed bookings
db.bookings.find({status: "confirmed"})
```

---

## 🔒 Security Notes

- **NEVER** commit `.env` files to git
- Change `JWT_SECRET` in production
- Use `HTTPS` in production (not HTTP)
- Keep `MONGO_URI` secret (never share)
- Validate all user inputs (backend does this)
- Use rate limiting in production

---

## 📱 Accessing from Another Device

To access the app from another computer on the same network:

1. Find your computer's IP: `ipconfig` → IPv4 address (e.g., `192.168.1.100`)
2. Change `CORS_ORIGIN` in `server/.env`
3. Change `VITE_API_URL` in `client/.env`
4. Restart both servers
5. Access from other device: `http://192.168.1.100:5173`

---

## 🎓 Learning Files

Start with these to understand the code:

1. **Backend Entry:** `server/server.js`
2. **Models:** `server/models/` (User, Service, Booking)
3. **Routes:** `server/routes/bookingRoutes.js` (most complex)
4. **Frontend Entry:** `client/src/App.jsx`
5. **Main Page:** `client/src/pages/Public/index.jsx`
6. **Booking Page:** `client/src/pages/Public/BookService.jsx`

---

## 💾 Useful Aliases (Optional)

Add to PowerShell profile for shortcuts:

```powershell
Set-Alias -Name bn-server -Value { cd BookItNow\server; npm run dev }
Set-Alias -Name bn-client -Value { cd BookItNow\client; npm run dev }
Set-Alias -Name bn-seed -Value { cd BookItNow\server; node seed.js }
```

---

## 🆘 Emergency Help

### **Everything broken?**

```bash
# Nuclear reset (starts fresh)

# Backend
cd server
rm -r node_modules package-lock.json
npm install
npm run dev

# Frontend
cd client
rm -r node_modules package-lock.json
npm install
npm run dev
```

### **Still stuck?**

1. Check terminal output carefully
2. Look for error messages in console
3. Check DevTools (F12) in browser
4. Verify all URLs and ports are correct
5. Make sure MongoDB is running
6. Check all environment variables

---

## 📞 Quick Support Checklist

- [ ] Is backend running? (Check port 5000)
- [ ] Is frontend running? (Check port 5173)
- [ ] Is MongoDB running? (Check port 27017)
- [ ] Are .env files correct?
- [ ] Did you seed the database?
- [ ] Are credentials correct?
- [ ] Check browser console (F12)
- [ ] Check terminal output
- [ ] Check DevTools Network tab
- [ ] Try restarting all services

---

## 🎯 Next Steps After Setup

1. **Explore the code** - Read through key files
2. **Try all features** - Test booking, admin, etc.
3. **Modify something** - Change a color, add a field
4. **Deploy it** - Host on Vercel + Render
5. **Share it** - Show your portfolio project!

---

## 🎉 You're All Set!

Everything is ready to go. Just follow the **Quick Start** section at the top and you'll be running in 5 minutes!

**Questions?** Check [SETUP.md](./SETUP.md) for detailed guides.

**Happy Booking! 🧘‍♀️**

---

*Last updated: March 4, 2026*
