import express from 'express';
import { body, validationResult } from 'express-validator';
import { protect, authorize } from '../middleware/auth.middleware.js';
import Job from '../models/Job.model.js';
import { extractKeywords, extractSkills } from '../utils/atsAnalyzer.js';

const router = express.Router();

// @route   POST /api/job
// @desc    Create a new job posting
// @access  Private (Recruiter/Admin)
router.post('/', protect, authorize('recruiter', 'admin'), [
  body('title').trim().notEmpty().withMessage('Job title is required'),
  body('description').notEmpty().withMessage('Job description is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array()
      });
    }

    const { title, description, requiredSkills, preferredSkills, experience, education } = req.body;

    // Extract keywords and skills from description
    const keywords = await extractKeywords(description);
    const skills = extractSkills(description);

    const job = await Job.create({
      title,
      description,
      requiredSkills: requiredSkills || skills,
      preferredSkills: preferredSkills || [],
      experience,
      education: education || [],
      keywords,
      uploadedBy: req.user._id
    });

    res.status(201).json({
      success: true,
      job
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   GET /api/job
// @desc    Get all job postings
// @access  Public
router.get('/', async (req, res) => {
  try {
    const jobs = await Job.find()
      .select('-description')
      .populate('uploadedBy', 'name email')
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

// @route   GET /api/job/:id
// @desc    Get single job posting
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const job = await Job.findById(req.params.id)
      .populate('uploadedBy', 'name email');

    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job not found'
      });
    }

    res.json({
      success: true,
      job
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   DELETE /api/job/:id
// @desc    Delete job posting
// @access  Private (Recruiter/Admin)
router.delete('/:id', protect, authorize('recruiter', 'admin'), async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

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
        message: 'Not authorized to delete this job'
      });
    }

    await Job.deleteOne({ _id: job._id });

    res.json({
      success: true,
      message: 'Job deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

export default router;

