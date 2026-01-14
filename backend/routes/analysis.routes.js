// import express from 'express';
// import { protect } from '../middleware/auth.middleware.js';
// import Resume from '../models/Resume.model.js';
// import { calculateATSScore } from '../utils/atsAnalyzer.js';

// const router = express.Router();

// // @route   POST /api/analysis/analyze
// // @desc    Analyze resume against a job description (in-memory)
// // @access  Private
// router.post('/analyze', protect, async (req, res) => {
//   try {
//     const { resumeId, jobDescription } = req.body;

//     if (!resumeId) {
//       return res.status(400).json({
//         success: false,
//         message: 'Resume ID is required'
//       });
//     }

//     // Get resume (read-only, won't save back to DB)
//     const resume = await Resume.findOne({
//       _id: resumeId,
//       userId: req.user._id
//     }).lean();

//     if (!resume) {
//       return res.status(404).json({
//         success: false,
//         message: 'Resume not found'
//       });
//     }

//     // Perform in-memory analysis
//     const analysis = await calculateATSScore(
//       resume.extractedData, 
//       jobDescription || "Software Developer"
//     );

//     // Return the analysis without saving to DB
//     res.json({
//       success: true,
//       analysis: {
//         ...analysis,
//         jobDescription: jobDescription || "Software Developer",
//         analyzedAt: new Date()
//       }
//     });
//   } catch (error) {
//     console.error('Analysis error:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Analysis failed',
//       error: error.message
//       message: error.message || 'Error analyzing resume'
//     });
//   }
// });

// // @route   GET /api/analysis/resume/:resumeId
// // @desc    Get all analyses for a resume
// // @access  Private
// router.get('/resume/:resumeId', protect, async (req, res) => {
//   try {
//     const resume = await Resume.findOne({
//       _id: req.params.resumeId,
//       userId: req.user._id
//     }).populate('analyses.jobId', 'title description');

//     if (!resume) {
//       return res.status(404).json({
//         success: false,
//         message: 'Resume not found'
//       });
//     }

//     res.json({
//       success: true,
//       analyses: resume.analyses
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: error.message
//     });
//   }
// });

// export default router;

import express from 'express';
import { protect } from '../middleware/auth.middleware.js';
import Resume from '../models/Resume.model.js';
import { calculateATSScore } from '../utils/atsAnalyzer.js';

const router = express.Router();

// @route   POST /api/analysis/analyze
// @desc    Analyze resume against a job description (in-memory)
// @access  Private
router.post('/analyze', protect, async (req, res) => {
  try {
    const { resumeId, jobDescription } = req.body;

    if (!resumeId) {
      return res.status(400).json({
        success: false,
        message: 'Resume ID is required'
      });
    }

    // Get resume (read-only, won't save back to DB)
    const resume = await Resume.findOne({
      _id: resumeId,
      userId: req.user._id
    }).lean();

    if (!resume) {
      return res.status(404).json({
        success: false,
        message: 'Resume not found'
      });
    }

    // Perform in-memory analysis
    const analysis = await calculateATSScore(
      resume.extractedData,
      jobDescription || 'Software Developer'
    );

    // Return the analysis without saving to DB
    res.json({
      success: true,
      analysis: {
        ...analysis,
        jobDescription: jobDescription || 'Software Developer',
        analyzedAt: new Date()
      }
    });
  } catch (error) {
    console.error('Analysis error:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Error analyzing resume',
      error: error.message
    });
  }
});

// @route   GET /api/analysis/resume/:resumeId
// @desc    Get all analyses for a resume
// @access  Private
router.get('/resume/:resumeId', protect, async (req, res) => {
  try {
    const resume = await Resume.findOne({
      _id: req.params.resumeId,
      userId: req.user._id
    }).populate('analyses.jobId', 'title description');

    if (!resume) {
      return res.status(404).json({
        success: false,
        message: 'Resume not found'
      });
    }

    res.json({
      success: true,
      analyses: resume.analyses
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

export default router;
