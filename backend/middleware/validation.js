const { isValidCategory, isValidDifficulty } = require('../utils/validators');

exports.validateStartInterview = (req, res, next) => {
  const { category, difficulty } = req.body;
  if (!category || !isValidCategory(category)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid or missing category',
    });
  }
  const diff = difficulty || 'medium';
  if (!isValidDifficulty(diff)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid difficulty',
    });
  }
  req.body.difficulty = diff;
  next();
};
