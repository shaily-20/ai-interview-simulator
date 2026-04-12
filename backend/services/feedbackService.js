const Interview = require('../models/Interview');
const Question = require('../models/Question');
const InterviewResponse = require('../models/InterviewResponse');
const Feedback = require('../models/Feedback');
const openaiService = require('./openaiService');

async function buildTranscript(interviewId) {
  const interview = await Interview.findById(interviewId).lean();
  if (!interview) return null;

  const questions = await Question.find({ interviewId })
    .sort({ questionNumber: 1 })
    .lean();

  const responses = await InterviewResponse.find({ interviewId }).lean();
  const byQuestion = new Map(responses.map((r) => [String(r.questionId), r]));

  const lines = questions.map((q, i) => {
    const r = byQuestion.get(String(q._id));
    const answer = r
      ? r.transcription || r.userResponse || ''
      : '(no answer)';
    return `Q${i + 1}: ${q.text}\nA${i + 1}: ${answer}`;
  });

  return { interview, questions, text: lines.join('\n\n') };
}

async function generateAndSaveFeedback(interviewId, userId) {
  const interview = await Interview.findOne({ _id: interviewId, userId });
  if (!interview) {
    const err = new Error('Interview not found');
    err.statusCode = 404;
    throw err;
  }
  if (interview.status !== 'completed') {
    const err = new Error('Interview must be completed before generating feedback');
    err.statusCode = 400;
    throw err;
  }

  const built = await buildTranscript(interviewId);
  if (!built) {
    const err = new Error('Interview not found');
    err.statusCode = 404;
    throw err;
  }

  const ai = await openaiService.generateStructuredFeedback(built.text);

  const scores = {
    clarity: Number(ai.scores?.clarity) || 5,
    confidence: Number(ai.scores?.confidence) || 5,
    technicalCorrectness: Number(ai.scores?.technicalCorrectness) || 5,
    communication: Number(ai.scores?.communication) || 5,
    overallScore: Number(ai.scores?.overallScore) || 5,
  };

  const questions = await Question.find({ interviewId }).sort({ questionNumber: 1 });
  const feedbackItems = (ai.perQuestion || []).map((item) => {
    const q = questions[item.questionIndex];
    return {
      questionId: q ? q._id : undefined,
      strengths: Array.isArray(item.strengths) ? item.strengths : [],
      improvements: Array.isArray(item.improvements) ? item.improvements : [],
      comments: item.comments || '',
    };
  });

  const overall =
    (scores.clarity +
      scores.confidence +
      scores.technicalCorrectness +
      scores.communication +
      scores.overallScore) /
    5;

  await Interview.findByIdAndUpdate(interviewId, {
    totalScore: Math.round(overall * 10) / 10,
  });

  const doc = await Feedback.findOneAndUpdate(
    { interviewId },
    {
      interviewId,
      scores,
      feedback: feedbackItems,
      summary: ai.summary || '',
      recommendations: Array.isArray(ai.recommendations) ? ai.recommendations : [],
    },
    { upsert: true, new: true }
  );

  return doc;
}

async function getFeedbackByInterview(interviewId, userId) {
  const owns = await Interview.exists({ _id: interviewId, userId });
  if (!owns) {
    const err = new Error('Interview not found');
    err.statusCode = 404;
    throw err;
  }
  return Feedback.findOne({ interviewId });
}

module.exports = {
  generateAndSaveFeedback,
  getFeedbackByInterview,
  buildTranscript,
};
