import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import axios from 'axios'
import toast from 'react-hot-toast'

const AnalyzeResume = () => {
  const { resumeId } = useParams()
  const navigate = useNavigate()
  const [resume, setResume] = useState(null)
  // Predefined list of common job positions
  const predefinedJobs = [
    'Full Stack Developer',
    'Frontend Developer',
    'Backend Developer',
    'Java Developer',
    'Python Developer',
    'JavaScript Developer',
    'React Developer',
    'Node.js Developer',
    'DevOps Engineer',
    'Data Scientist',
    'Machine Learning Engineer',
    'Cloud Architect',
    'Mobile App Developer',
    'UI/UX Designer',
    'QA Engineer',
    'System Administrator',
    'Network Engineer',
    'Database Administrator',
    'Security Engineer',
    'Embedded Systems Engineer'
  ]

  const [jobs, setJobs] = useState([])
  const [selectedJob, setSelectedJob] = useState('')
  const [analysis, setAnalysis] = useState(null)
  const [loading, setLoading] = useState(true)
  const [analyzing, setAnalyzing] = useState(false)
  const [customJob, setCustomJob] = useState('')
  const [analysisInProgress, setAnalysisInProgress] = useState(false)

  useEffect(() => {
    fetchResume()
    fetchJobs()
  }, [resumeId])

  const fetchResume = async () => {
    try {
      const response = await axios.get(`/api/resume/${resumeId}`)
      setResume(response.data.resume)
      if (response.data.resume.analyses?.length > 0) {
        setAnalysis(response.data.resume.analyses[0])
      }
    } catch (error) {
      toast.error('Failed to fetch resume')
      navigate('/dashboard')
    } finally {
      setLoading(false)
    }
  }

  const fetchJobs = async () => {
    try {
      const response = await axios.get('/api/job')
      // Combine predefined jobs with any jobs from the API
      setJobs([...predefinedJobs, ...(response.data.jobs || [])])
    } catch (error) {
      // If API fails, use only predefined jobs
      console.error('Using predefined jobs:', error.message)
      setJobs([...predefinedJobs])
    }
  }

  // Automatically analyze when selectedJob changes
  useEffect(() => {
    const analyzeResume = async () => {
      if (!selectedJob) return;
      
      setAnalyzing(true);
      setAnalysisInProgress(true);
      
      try {
        // Use a simple in-memory analysis without saving to MongoDB
        const response = await axios.post('/api/analysis/analyze', {
          resumeId,
          jobDescription: selectedJob, // Send the job title/description directly
          skipSave: true // Add this flag to skip MongoDB save
        });
        
        setAnalysis(response.data.analysis);
      } catch (error) {
        console.error('Analysis error:', error);
        toast.error(error.response?.data?.message || 'Analysis failed');
      } finally {
        setAnalyzing(false);
        setAnalysisInProgress(false);
      }
    };
    
    // Add a small delay to prevent rapid API calls
    const timer = setTimeout(() => {
      analyzeResume();
    }, 500);
    
    return () => clearTimeout(timer);
  }, [selectedJob, resumeId]);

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
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Analyze Resume</h1>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Column - Job Selection */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4">Select Job Role</h2>
            <div className="space-y-4">
              <div className="input-group">
                <select
                  className="form-select"
                  value={selectedJob}
                  onChange={(e) => {
                    setSelectedJob(e.target.value);
                    setAnalysis(null); // Clear previous analysis when changing selection
                  }}
                >
                  <option value="">Select a job role</option>
                  {jobs.map((job, index) => (
                    <option 
                      key={job._id || `predefined-${index}`} 
                      value={typeof job === 'object' ? job._id : job}
                    >
                      {typeof job === 'object' ? job.title : job}
                    </option>
                  ))}
                </select>
                <button 
                  className="btn btn-outline-secondary" 
                  type="button"
                  onClick={() => setSelectedJob(customJob)}
                  disabled={!customJob.trim()}
                >
                  Use Custom
                </button>
              </div>
              <div className="mt-2">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Or type a custom job role"
                  value={customJob}
                  onChange={(e) => setCustomJob(e.target.value)}
                  onKeyPress={(e) => {
                    if (e.key === 'Enter' && customJob.trim()) {
                      setSelectedJob(customJob.trim());
                      setAnalysis(null); // Clear previous analysis
                    }
                  }}
                />
              </div>
              {analysisInProgress && (
                <div className="mt-2 text-sm text-blue-600">
                  Analyzing for {selectedJob}...
                </div>
              )}
              {jobs.length === 0 && (
                <p className="text-gray-500 text-sm">
                  No jobs available. Ask a recruiter to post a job.
                </p>
              )}
              <div className="mt-4 p-3 bg-blue-50 rounded-md">
                <p className="text-sm text-blue-700">
                  Select a job role to automatically analyze your resume. 
                  The analysis will update in real-time.
                </p>
              </div>
            </div>

            
          </div>

          {/* Right Column - Analysis Results */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4">ATS Analysis Results</h2>
            {analysis ? (
              <div className="space-y-6">
                {/* ATS Score */}
                <div className="text-center">
                  <div className="inline-block">
                    <div
                      className={`text-6xl font-bold ${
                        analysis.atsScore >= 80
                          ? 'text-green-600'
                          : analysis.atsScore >= 60
                          ? 'text-yellow-600'
                          : 'text-red-600'
                      }`}
                    >
                      {analysis.atsScore}%
                    </div>
                    <p className="text-gray-600 mt-2">ATS Score</p>
                  </div>
                </div>

                {/* Score Breakdown */}
                {analysis.breakdown && (
                  <div>
                    <h3 className="font-semibold mb-3">Score Breakdown</h3>
                    <div className="space-y-2">
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span>Skills (40%)</span>
                          <span>{analysis.breakdown.skills}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-primary-600 h-2 rounded-full"
                            style={{ width: `${analysis.breakdown.skills}%` }}
                          ></div>
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span>Experience (30%)</span>
                          <span>{analysis.breakdown.experience}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-primary-600 h-2 rounded-full"
                            style={{ width: `${analysis.breakdown.experience}%` }}
                          ></div>
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span>Education (20%)</span>
                          <span>{analysis.breakdown.education}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-primary-600 h-2 rounded-full"
                            style={{ width: `${analysis.breakdown.education}%` }}
                          ></div>
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span>Projects (10%)</span>
                          <span>{analysis.breakdown.projects}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-primary-600 h-2 rounded-full"
                            style={{ width: `${analysis.breakdown.projects}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Missing Skills */}
                {analysis.missingSkills && analysis.missingSkills.length > 0 && (
                  <div>
                    <h3 className="font-semibold mb-2 text-red-600">Missing Skills</h3>
                    <div className="flex flex-wrap gap-2">
                      {analysis.missingSkills.map((skill, index) => (
                        <span
                          key={index}
                          className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Suggestions */}
                {analysis.suggestions && analysis.suggestions.length > 0 && (
                  <div>
                    <h3 className="font-semibold mb-2">Improvement Suggestions</h3>
                    <ul className="list-disc list-inside space-y-1 text-sm text-gray-700">
                      {analysis.suggestions.map((suggestion, index) => (
                        <li key={index}>{suggestion}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Keyword Match */}
                {analysis.keywordMatch !== undefined && (
                  <div>
                    <h3 className="font-semibold mb-2">Keyword Match</h3>
                    <div className="flex items-center">
                      <div className="flex-1 bg-gray-200 rounded-full h-2 mr-2">
                        <div
                          className="bg-green-600 h-2 rounded-full"
                          style={{ width: `${analysis.keywordMatch}%` }}
                        ></div>
                      </div>
                      <span className="text-sm text-gray-600">
                        {analysis.keywordMatch}%
                      </span>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center py-12 text-gray-500">
                <p>Select a job and click "Analyze Resume" to see results</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default AnalyzeResume

