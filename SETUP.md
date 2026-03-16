# BookItNow - Setup & Installation Guide

A complete guide to set up and run the BookItNow application locally.

## System Requirements

- **Node.js:** 16.x or higher
- **npm:** 7.x or higher
- **MongoDB:** Installed locally OR MongoDB Atlas account
- **Git:** (optional, for version control)

## Step 1: Check Prerequisites

### Check Node.js Installation

```bash
node --version    # Should be v16.x or higher
npm --version     # Should be v7.x or higher
```

If not installed, download from: https://nodejs.org/

### Check MongoDB

**Option A: Local MongoDB**
```bash
mongod --version  # Should show version number
```

If not installed, download from: https://www.mongodb.com/try/download/community

**Option B: MongoDB Atlas (Cloud)**
1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free account
3. Create a cluster
4. Get your connection string (you'll use it in .env)

## Step 2: Clone/Extract Project

```bash
# Navigate to your workspace
cd "c:\Users\PIYUSH\OneDrive\Desktop\Project 3"

# You should see the BookItNow folder
cd BookItNow
ls      # Should show: server, client, README.md
```

## Step 3: Setup Backend

### 3.1 Install Dependencies

```bash
cd server
npm install
```

Wait for all packages to download (this may take 2-3 minutes).

### 3.2 Configure Environment Variables

Create a `.env` file in the server directory:

```bash
# On Windows PowerShell:
ni .env

# Or create manually with your text editor
```

Add these variables to `.env`:

```
# MongoDB Connection
MONGO_URI=mongodb://localhost:27017/bookitnow

# JWT Configuration
JWT_SECRET=your_super_secret_key_change_this_in_production_12345

# Server Configuration
PORT=5000
NODE_ENV=development

# CORS
CORS_ORIGIN=http://localhost:5173
```

### 3.3 Start MongoDB (if using local)

```bash
# Windows: MongoDB should run as a service
# Check Services app -> MongoDB

# If not running:
mongod
# Leave this terminal open
```

### 3.4 Seed Database with Test Data

In a NEW terminal in the server folder:

```bash
cd server    # Make sure you're in server directory
node seed.js
```

Expected output:
```
✅ Connected to MongoDB
🗑️  Cleared existing data
👤 Admin user created: admin@zenflow.com
👤 Customer user created: customer@example.com
✅ Created 5 services
✅ Created 150 availability records

✨ Database seeding completed successfully!

📝 Test Credentials:
   Admin:    admin@zenflow.com / Admin123
   Customer: customer@example.com / Customer123
```

### 3.5 Start Backend Server

```bash
npm run dev
```

Expected output:
```
✅ MongoDB connected successfully
🚀 Server is running on http://localhost:5000
📝 Environment: development
```

**Keep this terminal open!** The backend is now running.

## Step 4: Setup Frontend

### 4.1 Open New Terminal and Navigate to Client

```bash
cd BookItNow/client
```

### 4.2 Install Dependencies

```bash
npm install
```

Wait for packages to download.

### 4.3 Configure Environment

Check that `.env` exists in client directory:

```
VITE_API_URL=http://localhost:5000/api
```

If it doesn't exist, create it with the above content.

### 4.4 Start Frontend Server

```bash
npm run dev
```

Expected output:
```
  VITE v4.3.9  ready in 234 ms

  ➜  Local:   http://localhost:5173/
  ➜  Press h to show help
```

**The app should open automatically in your browser!**

If not, manually go to: `http://localhost:5173`

## Step 5: Test the Application

### 5.1 Login as Admin

1. Click **Login** button
2. Enter:
   - Email: `admin@zenflow.com`
   - Password: `Admin123`
3. Click **Login**
4. You should see the dashboard

### 5.2 Login as Customer

1. Click **Logout**
2. Click **Login**
3. Enter:
   - Email: `customer@example.com`
   - Password: `Customer123`
4. Click **Login**
5. Go to **Services** to browse available classes
6. Try booking a class

### 5.3 Test Admin Features

1. Login as admin (admin@zenflow.com)
2. Click **Admin Panel**
3. View bookings and services

## Complete! 🎉

Now you have:
- ✅ Backend running on port 5000
- ✅ Frontend running on port 5173
- ✅ Database populated with test data
- ✅ Ready to develop!

## Terminal Setup (Recommended)

For easier development, open 3 terminals:

**Terminal 1: MongoDB**
```bash
mongod
```

**Terminal 2: Backend**
```bash
cd BookItNow/server
npm run dev
```

**Terminal 3: Frontend**
```bash
cd BookItNow/client
npm run dev
```

## Common Issues & Solutions

### Issue: "MongoDB connection failed"
**Solution:**
- Check if MongoDB is running
- For Windows, check Services app has "MongoDB Server" running
- Verify MONGO_URI in .env
- If using Atlas, check connection string

### Issue: "Port 5000 already in use"
**Solution:**
```bash
# Kill process using port 5000
netstat -ano | findstr :5000
taskkill /PID <PID_NUMBER> /F

# Or change PORT in .env to 5001
```

### Issue: "npm ERR! ERESOLVE unable to resolve dependency"
**Solution:**
```bash
npm install --legacy-peer-deps
```

### Issue: Frontend can't connect to API
**Solution:**
- Verify backend is running on port 5000
- Check VITE_API_URL in client/.env
- Open DevTools (F12) → Network tab
- Look for API errors

### Issue: "Cannot find module" errors
**Solution:**
```bash
# Delete node_modules and reinstall
rm -r node_modules package-lock.json     # Linux/Mac
rmdir /s node_modules                    # Windows
del package-lock.json

npm install
```

## Development Workflow

### Making Changes

**Backend changes:**
- Edit files in `server/`
- Server auto-reloads with `npm run dev`
- No need to restart

**Frontend changes:**
- Edit files in `client/src/`
- Browser hot-reloads automatic
- Just save to see changes

### Testing API Directly

Use Postman or VS Code REST Client:

```
### Login
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "admin@zenflow.com",
  "password": "Admin123"
}

### Get Services
GET http://localhost:5000/api/services

### Get User Bookings (need token)
GET http://localhost:5000/api/bookings/my-bookings
Authorization: Bearer <token_from_login>
```

## Stopping the Application

Press `Ctrl + C` in each terminal to stop the servers.

## Next Steps

1. Explore the codebase
2. Read documentation in respective README files
3. Try modifying services or adding features
4. Deploy to production (see deployment guides in READMEs)

## Additional Resources

- [Backend Documentation](./server/README.md)
- [Frontend Documentation](./client/README.md)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Express.js Guide](https://expressjs.com/)
- [React Documentation](https://react.dev/)
- [Tailwind CSS Docs](https://tailwindcss.com/)

## Getting Help

If you encounter issues:
1. Check the terminal output for error messages
2. Review the troubleshooting section above
3. Check browser DevTools (F12)
4. Verify all environment variables are correct
5. Ensure all services are running

---

**Ready to code! Happy booking! 🧘‍♀️**
