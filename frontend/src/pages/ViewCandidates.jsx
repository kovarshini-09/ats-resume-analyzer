import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import axios from 'axios'
import toast from 'react-hot-toast'

const ViewCandidates = () => {
  const { jobId } = useParams()
  const [job, setJob] = useState(null)
  const [candidates, setCandidates] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchCandidates()
  }, [jobId])

  const fetchCandidates = async () => {
    try {
      const response = await axios.get(`/api/recruiter/job/${jobId}/candidates`)
      setJob(response.data.job)
      setCandidates(response.data.candidates)
    } catch (error) {
      toast.error('Failed to fetch candidates')
    } finally {
      setLoading(false)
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
        <div className="mb-8">
          <Link
            to="/recruiter/dashboard"
            className="text-primary-600 hover:text-primary-700 mb-4 inline-block"
          >
            ← Back to Dashboard
          </Link>
          <h1 className="text-3xl font-bold text-gray-900">Candidates for {job?.title}</h1>
        </div>

        {candidates.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-12 text-center">
            <p className="text-gray-500 text-lg">No candidates have applied yet</p>
          </div>
        ) : (
          <div className="space-y-4">
            {candidates
              .sort((a, b) => b.score - a.score)
              .map((candidate) => (
                <div
                  key={candidate.resumeId}
                  className="bg-white rounded-lg shadow-md p-6"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-semibold">
                        {candidate.candidate?.name || 'Unknown'}
                      </h3>
                      <p className="text-gray-600 text-sm">
                        {candidate.candidate?.email}
                      </p>
                    </div>
                    <div className="text-right">
                      <div
                        className={`text-3xl font-bold ${
                          candidate.score >= 80
                            ? 'text-green-600'
                            : candidate.score >= 60
                            ? 'text-yellow-600'
                            : 'text-red-600'
                        }`}
                      >
                        {candidate.score}%
                      </div>
                      <p className="text-gray-500 text-sm">ATS Score</p>
                    </div>
                  </div>

                  {candidate.extractedData && (
                    <div className="mb-4">
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <h4 className="font-semibold text-sm mb-2">Skills</h4>
                          <div className="flex flex-wrap gap-2">
                            {candidate.extractedData.skills?.slice(0, 10).map((skill, index) => (
                              <span
                                key={index}
                                className="bg-primary-100 text-primary-800 px-2 py-1 rounded text-xs"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                        <div>
                          <h4 className="font-semibold text-sm mb-2">Experience</h4>
                          <p className="text-sm text-gray-600">
                            {candidate.extractedData.experience?.length || 0} positions
                          </p>
                          {candidate.extractedData.experience?.length > 0 && (
                            <div className="mt-2">
                              {candidate.extractedData.experience.slice(0, 2).map((exp, index) => (
                                <p key={index} className="text-xs text-gray-600">
                                  {exp.title} at {exp.company}
                                </p>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="flex justify-end">
                    <Link
                      to={`/recruiter/resume/${candidate.resumeId}`}
                      className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-md text-sm font-medium"
                    >
                      View Full Resume
                    </Link>
                  </div>
                </div>
              ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default ViewCandidates

