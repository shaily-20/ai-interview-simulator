const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema(
  {
    interviewId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Interview',
      required: true,
      index: true,
    },
    questionNumber: { type: Number, required: true },
    text: { type: String, required: true },
    category: String,
    difficulty: String,
    expectedKeywords: [String],
  },
  { timestamps: true }
);

questionSchema.index({ interviewId: 1, questionNumber: 1 }, { unique: true });

module.exports = mongoose.model('Question', questionSchema);
