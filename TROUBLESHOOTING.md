# Troubleshooting Guide

## Error: ECONNREFUSED - Backend Not Running

### Problem
```
http proxy error: /api/auth/me
AggregateError [ECONNREFUSED]
```

This means the **backend server is not running**. The frontend is trying to connect to `http://localhost:5000` but nothing is listening there.

### Solution

**Step 1: Start the Backend Server**

Open a **new terminal** and run:

```bash
cd backend
npm run dev
```

You should see:
```
✅ MongoDB Connected
🚀 Server running on port 5000
```

**Step 2: Keep Both Servers Running**

You need **TWO terminals**:

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

### Common Issues

#### 1. Backend won't start - MongoDB not connected

**Error:** `MongoDB Connection Error`

**Solution:**
- Make sure MongoDB is running
- Check MongoDB Compass connection: `mongodb://localhost:27017`
- Verify `.env` file has correct `MONGODB_URI`

#### 2. Backend won't start - Port 5000 already in use

**Error:** `EADDRINUSE: address already in use :::5000`

**Solution:**
```bash
# Find and kill process on port 5000
# Windows:
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux:
lsof -ti:5000 | xargs kill
```

Or change port in `backend/.env`:
```env
PORT=5001
```

And update `frontend/vite.config.js`:
```js
target: 'http://localhost:5001'
```

#### 3. Frontend won't start - Port 3000 already in use

**Error:** `Port 3000 is in use`

**Solution:**
```bash
# Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux:
lsof -ti:3000 | xargs kill
```

Or change port in `frontend/vite.config.js`:
```js
port: 3001
```

#### 4. Missing .env file

**Error:** `Cannot find module` or MongoDB connection fails

**Solution:**
1. Create `backend/.env` file
2. Copy from `backend/.env.example` (if exists) or use this template:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ats_resume_analyzer
JWT_SECRET=your_jwt_secret_here
JWT_EXPIRE=7d
OPENAI_API_KEY=your_openai_key_here
NODE_ENV=development
```

#### 5. Dependencies not installed

**Error:** `Cannot find module` or `command not found`

**Solution:**
```bash
# Backend
cd backend
npm install

# Frontend
cd frontend
npm install
```

### Quick Health Check

**Test Backend:**
```bash
curl http://localhost:5000/api/health
```

Should return:
```json
{"status":"OK","message":"Server is running"}
```

**Test Frontend:**
Open browser: http://localhost:3000

### Still Having Issues?

1. **Check if MongoDB is running:**
   - Open MongoDB Compass
   - Try connecting to `mongodb://localhost:27017`

2. **Check backend logs:**
   - Look at the terminal where backend is running
   - Check for error messages

3. **Verify .env file:**
   - Make sure it's in `backend/` directory
   - Check all required variables are set

4. **Restart everything:**
   - Stop both servers (Ctrl+C)
   - Restart backend first
   - Then restart frontend

