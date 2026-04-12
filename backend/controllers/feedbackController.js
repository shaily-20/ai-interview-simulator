const feedbackService = require('../services/feedbackService');

exports.getFeedback = async (req, res, next) => {
  try {
    const feedback = await feedbackService.getFeedbackByInterview(
      req.params.interviewId,
      req.user.id
    );
    if (!feedback) {
      return res.status(404).json({
        success: false,
        message: 'Feedback not found. Generate it first.',
      });
    }
    res.json({ success: true, data: feedback });
  } catch (err) {
    next(err);
  }
};

exports.generateFeedback = async (req, res, next) => {
  try {
    const { interviewId } = req.body;
    if (!interviewId) {
      return res.status(400).json({
        success: false,
        message: 'interviewId is required',
      });
    }
    const feedback = await feedbackService.generateAndSaveFeedback(
      interviewId,
      req.user.id
    );
    res.status(201).json({ success: true, data: feedback });
  } catch (err) {
    next(err);
  }
};
