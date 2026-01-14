# Complete MongoDB Setup Guide

## Table of Contents
1. [Installation](#installation)
2. [MongoDB Compass Setup](#mongodb-compass-setup)
3. [Connection to Project](#connection-to-project)
4. [Database Creation](#database-creation)
5. [Verification](#verification)
6. [Troubleshooting](#troubleshooting)

---

## Installation

### Option 1: Install MongoDB Locally

#### Windows:
1. **Download MongoDB:**
   - Go to: https://www.mongodb.com/try/download/community
   - Select: Windows, MSI package
   - Download and run installer

2. **Installation Steps:**
   - Choose "Complete" installation
   - Install as Windows Service (recommended)
   - Install MongoDB Compass (GUI tool) - **Highly Recommended!**

3. **Verify Installation:**
   - MongoDB should start automatically
   - Check Windows Services: `services.msc` → Look for "MongoDB"

#### Mac:
```bash
# Using Homebrew (recommended)
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

#### Linux:
```bash
# Ubuntu/Debian
wget -qO - https://www.mongodb.org/static/pgp/server-7.0.asc | sudo apt-key add -
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/7.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-7.0.list
sudo apt-get update
sudo apt-get install -y mongodb-org
sudo systemctl start mongod
sudo systemctl enable mongod
```

### Option 2: Use MongoDB Atlas (Cloud - Free)

1. **Sign Up:**
   - Go to: https://www.mongodb.com/cloud/atlas/register
   - Create free account

2. **Create Cluster:**
   - Click "Build a Database"
   - Choose FREE tier (M0)
   - Select region closest to you
   - Click "Create"

3. **Setup Database Access:**
   - Go to "Database Access"
   - Click "Add New Database User"
   - Choose "Password" authentication
   - Create username and password (save these!)
   - Set privileges: "Atlas Admin"

4. **Setup Network Access:**
   - Go to "Network Access"
   - Click "Add IP Address"
   - Click "Allow Access from Anywhere" (for development)
   - Or add your IP address

5. **Get Connection String:**
   - Go to "Database" → "Connect"
   - Choose "Connect your application"
   - Copy connection string (looks like):
     ```
     mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
     ```

---

## MongoDB Compass Setup

### What is MongoDB Compass?
MongoDB Compass is a GUI tool to view and manage your MongoDB databases visually.

### Download MongoDB Compass
- Download from: https://www.mongodb.com/try/download/compass
- Or it may be installed with MongoDB

### Connect to Local MongoDB

1. **Open MongoDB Compass**

2. **Connection String:**
   ```
   mongodb://localhost:27017
   ```
   - Paste this in the connection string field
   - Click **"Connect"**

3. **What You'll See:**
   - Left sidebar: List of databases
   - Initially, you'll see: `admin`, `config`, `local` (default MongoDB databases)
   - Your project database will appear after you run the backend server

### Connect to MongoDB Atlas (Cloud)

1. **In MongoDB Compass:**
   - Paste your Atlas connection string:
     ```
     mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
     ```
   - Replace `username` and `password` with your actual credentials
   - Click **"Connect"**

---

## Connection to Project

### Step 1: Create .env File

Create `backend/.env` file:

**For Local MongoDB:**
```env
MONGODB_URI=mongodb://localhost:27017/ats_resume_analyzer
```

**For MongoDB Atlas:**
```env
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/ats_resume_analyzer?retryWrites=true&w=majority
```

**Important Notes:**
- Replace `username` and `password` with your Atlas credentials
- Replace `cluster0.xxxxx` with your actual cluster address
- The database name `ats_resume_analyzer` will be created automatically

### Step 2: Start Backend Server

```bash
cd backend
npm run dev
```

**What Happens:**
- Backend connects to MongoDB
- Creates database `ats_resume_analyzer` if it doesn't exist
- Creates collections automatically when you use the app:
  - `users` - User accounts
  - `resumes` - Uploaded resumes
  - `jobs` - Job postings

### Step 3: Verify Connection

**In Terminal:**
You should see:
```
✅ MongoDB Connected
🚀 Server running on port 5000
```

**In MongoDB Compass:**
1. Refresh the database list (click refresh icon)
2. You should see `ats_resume_analyzer` database
3. Click on it to see collections

---

## Database Creation

### Automatic Creation (Recommended)

**The database is created automatically** when you:
1. Start the backend server
2. Make your first API call (register, login, etc.)

**No manual creation needed!**

### Manual Creation (Optional)

**Using MongoDB Compass:**
1. Click "Create Database" button
2. Database Name: `ats_resume_analyzer`
3. Collection Name: `users` (or any name - collections are created automatically)
4. Click "Create Database"

**Using MongoDB Shell:**
```bash
# Open MongoDB shell
mongosh

# Switch to or create database
use ats_resume_analyzer

# Create a collection (optional - created automatically)
db.users.insertOne({test: "data"})
```

---

## Seed Data (Populate Initial Data)

### Run Seed Script

```bash
cd backend
npm run seed
```

### What Gets Created:

**Users Collection:**
- Admin: `admin@example.com` / `admin123`
- Recruiter: `recruiter@example.com` / `recruiter123`
- User: `user@example.com` / `user123`

**Jobs Collection:**
- 4 sample job postings (Frontend, Backend, Full Stack, DevOps)

### View in MongoDB Compass:

1. **Open MongoDB Compass**
2. **Connect to:** `mongodb://localhost:27017`
3. **Click on:** `ats_resume_analyzer` database
4. **See Collections:**
   - `users` - Click to see user documents
   - `jobs` - Click to see job postings
   - `resumes` - Will appear when users upload resumes

---

## Verification

### Check if MongoDB is Running

**Windows:**
```bash
# Check service status
sc query MongoDB

# Or check in Task Manager → Services
```

**Mac/Linux:**
```bash
# Check if MongoDB is running
ps aux | grep mongod

# Or check service
brew services list  # Mac
sudo systemctl status mongod  # Linux
```

### Test Connection

**Method 1: MongoDB Compass**
- Try connecting to `mongodb://localhost:27017`
- If it connects, MongoDB is running ✅

**Method 2: MongoDB Shell**
```bash
mongosh
# Should connect and show: >
```

**Method 3: Backend Server**
```bash
cd backend
npm run dev
# Should see: ✅ MongoDB Connected
```

### View Database in Compass

1. **Connect to MongoDB**
2. **Click on `ats_resume_analyzer` database**
3. **See Collections:**
   - `users` - All registered users
   - `resumes` - All uploaded resumes
   - `jobs` - All job postings

4. **Click on a Collection:**
   - See all documents (records)
   - Click on a document to see its data
   - Use filters to search

---

## Troubleshooting

### Problem 1: "MongoDB Connection Error"

**Symptoms:**
- Backend shows: `❌ MongoDB Connection Error`
- Cannot connect to MongoDB

**Solutions:**

1. **Check if MongoDB is running:**
   ```bash
   # Windows - Check Services
   services.msc
   # Look for "MongoDB" service, start it if stopped
   
   # Mac/Linux
   brew services start mongodb-community  # Mac
   sudo systemctl start mongod  # Linux
   ```

2. **Check connection string:**
   - Verify `MONGODB_URI` in `.env` file
   - For local: `mongodb://localhost:27017/ats_resume_analyzer`
   - No typos!

3. **Check MongoDB Compass:**
   - Try connecting manually
   - If Compass can't connect, MongoDB isn't running

### Problem 2: "Port 27017 Already in Use"

**Solution:**
```bash
# Windows
netstat -ano | findstr :27017
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:27017 | xargs kill
```

### Problem 3: "Database Not Found"

**Solution:**
- This is normal! Database is created automatically
- Start backend server: `npm run dev`
- Make an API call (register, login, etc.)
- Database will be created

### Problem 4: "Authentication Failed" (Atlas)

**Solutions:**
1. Check username/password in connection string
2. Verify database user exists in Atlas
3. Check network access (IP whitelist)
4. Ensure connection string includes database name

### Problem 5: Can't See Data in Compass

**Solutions:**
1. Refresh database list (click refresh icon)
2. Make sure you're connected to correct MongoDB instance
3. Check if data exists: Run seed script or use the app
4. Verify you're looking at correct database name

---

## MongoDB Compass Tips

### Viewing Data:
- **Browse Collections:** Click on database → Click on collection
- **View Documents:** Click on any document to see full data
- **Filter Data:** Use filter bar at top
- **Search:** Use search box

### Common Operations:
- **Refresh:** Click refresh icon to see latest data
- **Add Document:** Click "Insert Document" (green + button)
- **Delete Document:** Click on document → Click delete icon
- **Edit Document:** Click on document → Edit JSON → Click "Update"

### Useful Views:
- **Schema:** See structure of your data
- **Indexes:** See database indexes
- **Validation:** See data validation rules

---

## Quick Reference

### Connection Strings:

**Local MongoDB:**
```
mongodb://localhost:27017/ats_resume_analyzer
```

**MongoDB Atlas:**
```
mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/ats_resume_analyzer?retryWrites=true&w=majority
```

### Collections in This Project:
- `users` - User accounts (email, password, role)
- `resumes` - Uploaded resumes (file path, extracted data)
- `jobs` - Job postings (title, description, requirements)

### Default MongoDB Port:
- **27017** (standard MongoDB port)

### Database Name:
- **ats_resume_analyzer** (set in connection string)

---

## Next Steps

1. ✅ Install MongoDB (local or Atlas)
2. ✅ Install MongoDB Compass
3. ✅ Connect Compass to MongoDB
4. ✅ Create `.env` file with connection string
5. ✅ Start backend server
6. ✅ Run seed script: `npm run seed`
7. ✅ View data in MongoDB Compass

**You're all set!** 🎉

