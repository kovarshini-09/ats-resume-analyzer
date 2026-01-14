# Quick Start Guide

## Step-by-Step Setup

### 1. MongoDB Compass Connection

1. **Open MongoDB Compass**
2. **Paste this connection string**: `mongodb://localhost:27017`
3. Click **Connect**
4. That's it! The database will be created automatically when you run the server.

### 2. Create .env File

Create `backend/.env` file with:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ats_resume_analyzer
JWT_SECRET=my_super_secret_jwt_key_2024_ats_analyzer_secure_token_12345
JWT_EXPIRE=7d
OPENAI_API_KEY=sk-proj-your-key-here
NODE_ENV=development
```

**Quick JWT_SECRET Generator:**
```bash
# Run this in terminal to generate a secure key:
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

**Get OpenAI API Key:**
1. Go to https://platform.openai.com/api-keys
2. Click "Create new secret key"
3. Copy and paste into `.env` file

### 3. Install Dependencies

```bash
# Backend
cd backend
npm install

# Frontend (in new terminal)
cd frontend
npm install
```

### 4. Seed Database (Optional but Recommended)

```bash
cd backend
npm run seed
```

This creates test users:
- **Admin**: admin@example.com / admin123
- **Recruiter**: recruiter@example.com / recruiter123
- **User**: user@example.com / user123

Plus 4 sample job postings!

### 5. Start Servers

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

### 6. Access Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000

### 7. Test the App

1. Login with: `user@example.com` / `user123`
2. Upload a resume (PDF or DOCX)
3. Select a job from the list
4. Click "Analyze Resume"
5. View your ATS score!

---

## Need Help?

- **MongoDB Issues**: See `MONGODB_SETUP.md`
- **API Keys**: See `API_KEYS_SETUP.md`
- **General Setup**: See `../SETUP.md`

