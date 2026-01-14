import express from 'express';
import { protect, authorize } from '../middleware/auth.middleware.js';
import Job from '../models/Job.model.js';
import Resume from '../models/Resume.model.js';

const router = express.Router();

// @route   GET /api/recruiter/jobs
// @desc    Get all jobs posted by recruiter
// @access  Private (Recruiter/Admin)
router.get('/jobs', protect, authorize('recruiter', 'admin'), async (req, res) => {
  try {
    const jobs = await Job.find({ uploadedBy: req.user._id })
      .populate('matches.resumeId', 'fileName extractedData')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      jobs
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   GET /api/recruiter/job/:jobId/candidates
// @desc    Get matching candidates for a job
// @access  Private (Recruiter/Admin)
router.get('/job/:jobId/candidates', protect, authorize('recruiter', 'admin'), async (req, res) => {
  try {
    const job = await Job.findById(req.params.jobId)
      .populate({
        path: 'matches.resumeId',
        populate: {
          path: 'userId',
          select: 'name email'
        }
      });

    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job not found'
      });
    }

    // Check if user owns the job or is admin
    if (job.uploadedBy.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to view candidates for this job'
      });
    }

    // Sort matches by score
    const sortedMatches = job.matches.sort((a, b) => b.score - a.score);

    res.json({
      success: true,
      job: {
        id: job._id,
        title: job.title,
        description: job.description
      },
      candidates: sortedMatches.map(match => ({
        resumeId: match.resumeId._id,
        candidate: match.resumeId.userId,
        fileName: match.resumeId.fileName,
        extractedData: match.resumeId.extractedData,
        score: match.score,
        matchedAt: match.matchedAt
      }))
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   GET /api/recruiter/resume/:resumeId
// @desc    Get full resume details (for recruiters)
// @access  Private (Recruiter/Admin)
router.get('/resume/:resumeId', protect, authorize('recruiter', 'admin'), async (req, res) => {
  try {
    const resume = await Resume.findById(req.params.resumeId)
      .populate('userId', 'name email')
      .populate('analyses.jobId', 'title');

    if (!resume) {
      return res.status(404).json({
        success: false,
        message: 'Resume not found'
      });
    }

    res.json({
      success: true,
      resume: {
        id: resume._id,
        candidate: resume.userId,
        fileName: resume.fileName,
        extractedData: resume.extractedData,
        analyses: resume.analyses,
        uploadedAt: resume.uploadedAt
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

export default router;

