const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const feedbackController = require('../controllers/feedbackController');

router.post('/generate', protect, feedbackController.generateFeedback);
router.get('/:interviewId', protect, feedbackController.getFeedback);

module.exports = router;
