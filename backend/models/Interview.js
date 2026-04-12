const mongoose = require('mongoose');

const interviewSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    title: { type: String, required: true },
    category: {
      type: String,
      enum: ['frontend', 'backend', 'fullstack', 'ds', 'system-design'],
      required: true,
    },
    difficulty: {
      type: String,
      enum: ['easy', 'medium', 'hard'],
      default: 'medium',
    },
    questions: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Question' }],
    status: {
      type: String,
      enum: ['pending', 'in_progress', 'completed'],
      default: 'pending',
    },
    startTime: Date,
    endTime: Date,
    totalScore: { type: Number, default: 0 },
    currentQuestionIndex: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Interview', interviewSchema);
