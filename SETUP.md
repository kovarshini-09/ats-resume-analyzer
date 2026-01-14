# Setup Guide

## Quick Start

### 1. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` directory with:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ats_resume_analyzer
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=7d
OPENAI_API_KEY=your_openai_api_key_here
NODE_ENV=development
```

**Important:** 
- See `backend/API_KEYS_SETUP.md` for detailed instructions on getting API keys
- See `backend/MONGODB_SETUP.md` for MongoDB Compass connection guide
- Replace `your_openai_api_key_here` with your actual OpenAI API key
- Replace `your_super_secret_jwt_key_change_this_in_production` with a strong random string
- Make sure MongoDB is running (or use MongoDB Atlas connection string)

### 2. MongoDB Setup

**Using MongoDB Compass:**
1. Open MongoDB Compass
2. Connect using: `mongodb://localhost:27017`
3. The database `ats_resume_analyzer` will be created automatically

**Seed Initial Data:**
```bash
npm run seed
```

This creates:
- Admin user: admin@example.com / admin123
- Recruiter user: recruiter@example.com / recruiter123
- Regular user: user@example.com / user123
- 4 sample job postings

Start the backend:
```bash
npm run dev
```

### 3. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

### 4. Access the Application

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## MongoDB Setup

### Option 1: Local MongoDB
1. Install MongoDB locally
2. Start MongoDB service
3. Use connection string: `mongodb://localhost:27017/ats_resume_analyzer`

### Option 2: MongoDB Atlas (Cloud)
1. Create account at https://www.mongodb.com/cloud/atlas
2. Create a cluster
3. Get connection string
4. Update `MONGODB_URI` in `.env` file

## OpenAI API Key

1. Go to https://platform.openai.com/
2. Sign up or login
3. Navigate to API Keys section
4. Create a new API key
5. Copy and paste into `.env` file

## Testing the Application

1. Register a new account (as User or Recruiter)
2. If User:
   - Upload a resume (PDF or DOCX)
   - Select a job role
   - View ATS score and suggestions
3. If Recruiter:
   - Post a job description
   - View matching candidates

## Troubleshooting

### Backend won't start
- Check if MongoDB is running
- Verify `.env` file exists and has correct values
- Check if port 5000 is available

### Frontend won't start
- Check if port 3000 is available
- Verify all dependencies are installed

### OpenAI API errors
- Verify API key is correct
- Check if you have API credits
- Ensure API key has proper permissions

### File upload errors
- Check file size (max 5MB)
- Verify file format (PDF or DOCX only)
- Ensure `backend/uploads` directory exists

