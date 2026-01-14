import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { AuthProvider } from './context/AuthContext'
import PrivateRoute from './components/PrivateRoute'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import UploadResume from './pages/UploadResume'
import AnalyzeResume from './pages/AnalyzeResume'
import RecruiterDashboard from './pages/RecruiterDashboard'
import JobPosting from './pages/JobPosting'
import ViewCandidates from './pages/ViewCandidates'

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route
              path="/dashboard"
              element={
                <PrivateRoute>
                  <Dashboard />
                </PrivateRoute>
              }
            />
            <Route
              path="/upload-resume"
              element={
                <PrivateRoute>
                  <UploadResume />
                </PrivateRoute>
              }
            />
            <Route
              path="/analyze/:resumeId"
              element={
                <PrivateRoute>
                  <AnalyzeResume />
                </PrivateRoute>
              }
            />
            <Route
              path="/recruiter/dashboard"
              element={
                <PrivateRoute allowedRoles={['recruiter', 'admin']}>
                  <RecruiterDashboard />
                </PrivateRoute>
              }
            />
            <Route
              path="/recruiter/post-job"
              element={
                <PrivateRoute allowedRoles={['recruiter', 'admin']}>
                  <JobPosting />
                </PrivateRoute>
              }
            />
            <Route
              path="/recruiter/job/:jobId/candidates"
              element={
                <PrivateRoute allowedRoles={['recruiter', 'admin']}>
                  <ViewCandidates />
                </PrivateRoute>
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          <Toaster position="top-right" />
        </div>
      </Router>
    </AuthProvider>
  )
}

export default App

