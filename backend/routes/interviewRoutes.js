const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const { validateStartInterview } = require('../middleware/validation');
const interviewController = require('../controllers/interviewController');

router.get('/', protect, interviewController.listInterviews);
router.get('/:id', protect, interviewController.getInterview);
router.post('/start', protect, validateStartInterview, interviewController.startInterview);
router.post('/submit-response', protect, interviewController.submitResponse);
router.post('/end', protect, interviewController.endInterview);

module.exports = router;
