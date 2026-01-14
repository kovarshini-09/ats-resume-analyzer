import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import toast from 'react-hot-toast'

const Dashboard = () => {
  const [resumes, setResumes] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchResumes()
  }, [])

  const fetchResumes = async () => {
    try {
      const response = await axios.get('/api/resume')
      setResumes(response.data.resumes)
    } catch (error) {
      toast.error('Failed to fetch resumes')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this resume?')) return

    try {
      await axios.delete(`/api/resume/${id}`)
      toast.success('Resume deleted successfully')
      fetchResumes()
    } catch (error) {
      toast.error('Failed to delete resume')
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">My Resumes</h1>
          <Link
            to="/upload-resume"
            className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-2 rounded-md font-medium"
          >
            Upload Resume
          </Link>
        </div>

        {resumes.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-12 text-center">
            <p className="text-gray-500 text-lg mb-4">No resumes uploaded yet</p>
            <Link
              to="/upload-resume"
              className="text-primary-600 hover:text-primary-700 font-medium"
            >
              Upload your first resume →
            </Link>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {resumes.map((resume) => (
              <div key={resume._id} className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-xl font-semibold mb-2">{resume.fileName}</h3>
                <p className="text-gray-500 text-sm mb-4">
                  Uploaded: {new Date(resume.uploadedAt).toLocaleDateString()}
                </p>
                {resume.extractedData && (
                  <div className="mb-4">
                    <p className="text-sm text-gray-600">
                      <strong>Skills:</strong>{' '}
                      {resume.extractedData.skills?.slice(0, 5).join(', ') || 'N/A'}
                    </p>
                  </div>
                )}
                <div className="flex space-x-2">
                  <Link
                    to={`/analyze/${resume._id}`}
                    className="flex-1 bg-primary-600 hover:bg-primary-700 text-white text-center px-4 py-2 rounded-md text-sm font-medium"
                  >
                    Analyze
                  </Link>
                  <button
                    onClick={() => handleDelete(resume._id)}
                    className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md text-sm font-medium"
                  >
                    Delete
                  </button>
                </div>
                {resume.analyses && resume.analyses.length > 0 && (
                  <div className="mt-4 pt-4 border-t">
                    <p className="text-sm text-gray-600">
                      <strong>Analyses:</strong> {resume.analyses.length}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Dashboard

