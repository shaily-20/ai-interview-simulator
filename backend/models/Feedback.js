const mongoose = require('mongoose');

const feedbackItemSchema = new mongoose.Schema(
  {
    questionId: { type: mongoose.Schema.Types.ObjectId, ref: 'Question' },
    strengths: [String],
    improvements: [String],
    comments: String,
  },
  { _id: false }
);

const feedbackSchema = new mongoose.Schema(
  {
    interviewId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Interview',
      required: true,
      unique: true,
      index: true,
    },
    scores: {
      clarity: { type: Number, min: 1, max: 10 },
      confidence: { type: Number, min: 1, max: 10 },
      technicalCorrectness: { type: Number, min: 1, max: 10 },
      communication: { type: Number, min: 1, max: 10 },
      overallScore: { type: Number, min: 1, max: 10 },
    },
    feedback: [feedbackItemSchema],
    summary: String,
    recommendations: [String],
  },
  { timestamps: true }
);

module.exports = mongoose.model('Feedback', feedbackSchema);
