# MongoDB Quick Start - 5 Minutes

## For Local MongoDB (MongoDB Compass)

### Step 1: Install MongoDB
- Download: https://www.mongodb.com/try/download/community
- Install with MongoDB Compass (GUI tool)

### Step 2: Open MongoDB Compass
- Launch MongoDB Compass application

### Step 3: Connect
- **Connection String:** `mongodb://localhost:27017`
- Click **"Connect"**

### Step 4: Setup Project
1. Create `backend/.env` file:
   ```env
   MONGODB_URI=mongodb://localhost:27017/ats_resume_analyzer
   ```

2. Start backend:
   ```bash
   cd backend
   npm run dev
   ```

3. Database will be created automatically! ✅

### Step 5: Seed Data (Optional)
```bash
cd backend
npm run seed
```

### Step 6: View in Compass
- Refresh MongoDB Compass
- Click on `ats_resume_analyzer` database
- See collections: `users`, `jobs`, `resumes`

---

## For MongoDB Atlas (Cloud)

### Step 1: Create Account
- Go to: https://www.mongodb.com/cloud/atlas/register
- Sign up (free)

### Step 2: Create Cluster
- Click "Build a Database"
- Choose FREE tier
- Create cluster

### Step 3: Setup Access
1. **Database Access:**
   - Create database user (username + password)
   - Save credentials!

2. **Network Access:**
   - Add IP: "Allow Access from Anywhere" (for dev)

### Step 4: Get Connection String
- Click "Connect" → "Connect your application"
- Copy connection string
- Replace `<password>` with your password
- Add database name: `/ats_resume_analyzer`

### Step 5: Setup Project
1. Create `backend/.env`:
   ```env
   MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/ats_resume_analyzer?retryWrites=true&w=majority
   ```

2. Start backend:
   ```bash
   cd backend
   npm run dev
   ```

---

## That's It! 🎉

Your MongoDB is connected and ready to use!

**See `MONGODB_COMPLETE_GUIDE.md` for detailed instructions.**

