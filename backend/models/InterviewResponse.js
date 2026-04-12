const mongoose = require('mongoose');

const interviewResponseSchema = new mongoose.Schema(
  {
    interviewId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Interview',
      required: true,
      index: true,
    },
    questionId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Question',
      required: true,
    },
    userResponse: { type: String, default: '' },
    responseType: {
      type: String,
      enum: ['voice', 'text'],
      required: true,
    },
    audioUrl: String,
    transcription: String,
    followUpQuestions: [String],
  },
  { timestamps: true }
);

module.exports = mongoose.model('InterviewResponse', interviewResponseSchema);
