# Fix: ECONNREFUSED Error

## Quick Fix

The error means your **backend server is not running**. Here's how to fix it:

### Option 1: Manual Start (Recommended)

**Open TWO terminal windows:**

**Terminal 1 - Start Backend:**
```bash
cd backend
npm run dev
```

Wait until you see:
```
✅ MongoDB Connected
🚀 Server running on port 5000
```

**Terminal 2 - Start Frontend:**
```bash
cd frontend
npm run dev
```

### Option 2: Use Startup Script

**Windows:**
```bash
start-dev.bat
```

**Mac/Linux:**
```bash
chmod +x start-dev.sh
./start-dev.sh
```

## Verify Backend is Running

**Test in browser or terminal:**
```bash
# Browser: http://localhost:5000/api/health
# Terminal:
curl http://localhost:5000/api/health
```

Should return: `{"status":"OK","message":"Server is running"}`

**Or use the check script:**
```bash
cd backend
npm run check
```

## Common Issues

### 1. MongoDB Not Running
**Error:** `MongoDB Connection Error`

**Fix:**
- Start MongoDB service
- Or connect MongoDB Compass to `mongodb://localhost:27017`
- Verify `.env` has correct `MONGODB_URI`

### 2. Missing .env File
**Error:** Environment variables not found

**Fix:**
Create `backend/.env`:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ats_resume_analyzer
JWT_SECRET=your_secret_here
JWT_EXPIRE=7d
OPENAI_API_KEY=your_key_here
NODE_ENV=development
```

### 3. Port Already in Use
**Error:** `EADDRINUSE: address already in use :::5000`

**Fix Windows:**
```bash
netstat -ano | findstr :5000
taskkill /PID <PID_NUMBER> /F
```

**Fix Mac/Linux:**
```bash
lsof -ti:5000 | xargs kill
```

## Still Not Working?

1. **Check backend terminal** for error messages
2. **Verify MongoDB** is running (open MongoDB Compass)
3. **Check .env file** exists and has all variables
4. **Restart both servers** (Ctrl+C and start again)

See `TROUBLESHOOTING.md` for more details.

