import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import toast from 'react-hot-toast'

const RecruiterDashboard = () => {
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchJobs()
  }, [])

  const fetchJobs = async () => {
    try {
      const response = await axios.get('/api/recruiter/jobs')
      setJobs(response.data.jobs)
    } catch (error) {
      toast.error('Failed to fetch jobs')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this job?')) return

    try {
      await axios.delete(`/api/job/${id}`)
      toast.success('Job deleted successfully')
      fetchJobs()
    } catch (error) {
      toast.error('Failed to delete job')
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
          <h1 className="text-3xl font-bold text-gray-900">Recruiter Dashboard</h1>
          <Link
            to="/recruiter/post-job"
            className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-2 rounded-md font-medium"
          >
            Post New Job
          </Link>
        </div>

        {jobs.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-12 text-center">
            <p className="text-gray-500 text-lg mb-4">No jobs posted yet</p>
            <Link
              to="/recruiter/post-job"
              className="text-primary-600 hover:text-primary-700 font-medium"
            >
              Post your first job →
            </Link>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {jobs.map((job) => (
              <div key={job._id} className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-xl font-semibold mb-2">{job.title}</h3>
                <p className="text-gray-500 text-sm mb-4">
                  Posted: {new Date(job.createdAt).toLocaleDateString()}
                </p>
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                  {job.description.substring(0, 150)}...
                </p>
                <div className="mb-4">
                  <p className="text-sm text-gray-600">
                    <strong>Matches:</strong> {job.matches?.length || 0} candidates
                  </p>
                </div>
                <div className="flex space-x-2">
                  <Link
                    to={`/recruiter/job/${job._id}/candidates`}
                    className="flex-1 bg-primary-600 hover:bg-primary-700 text-white text-center px-4 py-2 rounded-md text-sm font-medium"
                  >
                    View Candidates
                  </Link>
                  <button
                    onClick={() => handleDelete(job._id)}
                    className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md text-sm font-medium"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default RecruiterDashboard

