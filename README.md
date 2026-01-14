# ATS Resume Analyzer - MERN Stack Project

A comprehensive web application that analyzes resumes using AI, matches them with job descriptions, and provides ATS scores with improvement suggestions.

## 🚀 Features

### User Module
- ✅ User registration and login with JWT authentication
- ✅ Upload resume in PDF/DOCX format
- ✅ Select job role for analysis
- ✅ View ATS score (0-100) with detailed breakdown
- ✅ Get improvement suggestions and missing skills

### AI Module
- ✅ Resume parsing using OpenAI GPT
- ✅ Keyword extraction from job descriptions
- ✅ Skill gap detection
- ✅ ATS score calculation with weighted components:
  - Skills: 40%
  - Experience: 30%
  - Education: 20%
  - Projects: 10%

### Recruiter/Admin Module
- ✅ Upload job descriptions
- ✅ View matching candidates sorted by ATS score
- ✅ Shortlist and review resumes

## 🏗️ Architecture

```
Frontend (React + Tailwind)
   ↓
Backend (Node.js + Express)
   ↓
AI Processing (OpenAI API)
   ↓
MongoDB
```

## 📦 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React, Tailwind CSS, Vite |
| Backend | Node.js, Express |
| AI | OpenAI API (GPT-3.5-turbo) |
| Database | MongoDB, Mongoose |
| Authentication | JWT |
| File Upload | Multer |

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (local or MongoDB Atlas)
- OpenAI API Key

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ats_resume_analyzer
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRE=7d
OPENAI_API_KEY=your_openai_api_key_here
NODE_ENV=development
```

4. Start the server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

## 📁 Project Structure

```
Resume_builder/
├── backend/
│   ├── models/          # MongoDB models
│   ├── routes/          # API routes
│   ├── middleware/      # Auth middleware
│   ├── utils/           # Utility functions (AI, file parsing)
│   ├── uploads/         # Uploaded resume files
│   └── server.js        # Express server
├── frontend/
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── pages/       # Page components
│   │   ├── context/     # Auth context
│   │   └── App.jsx      # Main app component
│   └── package.json
└── README.md
```

## 🔑 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Resume
- `POST /api/resume/upload` - Upload resume
- `GET /api/resume` - Get user's resumes
- `GET /api/resume/:id` - Get single resume
- `DELETE /api/resume/:id` - Delete resume

### Job
- `POST /api/job` - Create job posting (Recruiter/Admin)
- `GET /api/job` - Get all jobs
- `GET /api/job/:id` - Get single job
- `DELETE /api/job/:id` - Delete job

### Analysis
- `POST /api/analysis/analyze` - Analyze resume against job
- `GET /api/analysis/resume/:resumeId` - Get all analyses for resume

### Recruiter
- `GET /api/recruiter/jobs` - Get recruiter's jobs
- `GET /api/recruiter/job/:jobId/candidates` - Get matching candidates
- `GET /api/recruiter/resume/:resumeId` - Get full resume details

## 🎯 Usage

1. **Register/Login**: Create an account or login
2. **Upload Resume**: Upload your resume in PDF or DOCX format
3. **Select Job**: Choose a job role you're applying for
4. **Get Analysis**: View your ATS score, missing skills, and suggestions
5. **Improve**: Follow the suggestions to improve your resume

## 🔒 Security Features

- JWT-based authentication
- Password hashing with bcrypt
- Protected routes with role-based access control
- File upload validation and size limits

## 📝 Environment Variables

Make sure to set up all required environment variables in `backend/.env`:

- `PORT` - Server port
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - Secret key for JWT tokens
- `JWT_EXPIRE` - Token expiration time
- `OPENAI_API_KEY` - OpenAI API key for AI processing

## 🚀 Deployment

### Backend (Render/Railway)
1. Set environment variables
2. Deploy Node.js app
3. Ensure MongoDB connection

### Frontend (Vercel/Netlify)
1. Build the app: `npm run build`
2. Deploy the `dist` folder
3. Set API proxy to backend URL

## 📊 ATS Score Calculation

The ATS score is calculated using weighted components:

- **Skills Match (40%)**: Percentage of required skills found in resume
- **Experience Relevance (30%)**: How well experience matches job requirements
- **Education Match (20%)**: Education requirements fulfillment
- **Projects Relevance (10%)**: Project alignment with job description

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the MIT License.

## 💡 Future Enhancements

- Resume templates
- Export improved resume
- Email notifications
- Advanced analytics dashboard
- Multi-language support
- Resume comparison tool

