# 🚨 Backend Not Running - Quick Fix Guide

## The Problem

You're getting a "not fetching" error when trying to log in because the **backend server is not running**.

The frontend is trying to connect to `http://localhost:5000/api` but there's no server listening on that port.

---

## ✅ Quick Solution

### Step 1: Configure Backend Environment

Open a **new terminal** and run:

```powershell
cd backend
```

Check if `.env` file exists:
```powershell
ls .env
```

If it doesn't exist, create it from the example:
```powershell
copy env.example .env
```

Then edit `backend/.env` and add at minimum:
```bash
PORT=5000
JWT_SECRET=my-super-secret-jwt-key-change-this-in-production
JWT_EXPIRE=7d
MONGODB_URI=mongodb://localhost:27017/luxe-interiors
```

### Step 2: Make Sure MongoDB is Running

**Option A: Local MongoDB**
- If you have MongoDB installed locally, make sure it's running
- Windows: MongoDB should be running as a service
- Check with: `Get-Service -Name MongoDB`

**Option B: MongoDB Atlas (Cloud - Recommended)**
1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free account
3. Create a free cluster
4. Get your connection string
5. Update `MONGODB_URI` in `backend/.env` with your Atlas connection string

**Option C: Skip MongoDB for Now (Demo Mode)**
- The backend will run without MongoDB
- You'll see: "MongoDB URI not provided - running in demo mode"
- Authentication won't work, but the server will start

### Step 3: Install Backend Dependencies (if needed)

```powershell
cd backend
npm install
```

### Step 4: Start the Backend Server

```powershell
cd backend
npm run dev
```

You should see:
```
Server is running on port 5000
API available at http://localhost:5000/api
MongoDB connected successfully
```

---

## 🧪 Test the Backend

Open a new terminal and test:

```powershell
curl http://localhost:5000/api/health
```

You should see:
```json
{
  "status": "OK",
  "message": "Luxe Interiors API is running",
  "timestamp": "2025-12-03T..."
}
```

---

## 🎯 Now Try Logging In Again

1. Keep the backend server running
2. Go to http://localhost:3000
3. Click the user icon
4. Try to register or login
5. It should work now! ✅

---

## 🐛 Troubleshooting

### Error: "Cannot find module"
```powershell
cd backend
npm install
```

### Error: "Port 5000 is already in use"
Either:
1. Kill the process using port 5000
2. Or change PORT in `backend/.env` to another port (e.g., 5001)
   - Also update `NEXT_PUBLIC_API_URL` in frontend `.env.local`

### Error: "MongoDB connection failed"
- Use MongoDB Atlas (cloud) instead of local MongoDB
- Or install MongoDB locally
- Or run in demo mode (backend will start but auth won't work)

### Error: "JWT_SECRET is not defined"
- Make sure you created `backend/.env`
- Add `JWT_SECRET=any-random-string-here`

---

## 📝 Summary

**The issue**: Backend server is not running
**The fix**: Start the backend server with `cd backend && npm run dev`
**Required**: MongoDB connection (local or Atlas) and `.env` configuration

Once the backend is running, authentication will work perfectly!
