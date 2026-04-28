const express = require('express');
const router = express.Router();
const {
    generateRoadmap,
    evaluateAssessment,
    generateTest,
    saveTestScore
} = require('../controllers/careerController');
const { protect } = require('../middleware/authMiddleware');

router.post('/roadmap', protect, generateRoadmap);
router.post('/evaluate-assessment', protect, evaluateAssessment);
router.post('/generate-test', protect, generateTest);
router.post('/save-test-score', protect, saveTestScore);

module.exports = router;
