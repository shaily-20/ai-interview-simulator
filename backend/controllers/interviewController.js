const Interview = require('../models/Interview');
const Question = require('../models/Question');
const InterviewResponse = require('../models/InterviewResponse');
const openaiService = require('../services/openaiService');

const QUESTION_COUNT = Number(process.env.INTERVIEW_QUESTION_COUNT) || 5;

exports.listInterviews = async (req, res, next) => {
  try {
    const list = await Interview.find({ userId: req.user.id })
      .sort({ createdAt: -1 })
      .select('title category difficulty status startTime endTime totalScore createdAt')
      .lean();
    res.json({ success: true, data: list });
  } catch (err) {
    next(err);
  }
};

exports.getInterview = async (req, res, next) => {
  try {
    const interview = await Interview.findOne({
      _id: req.params.id,
      userId: req.user.id,
    })
      .populate({
        path: 'questions',
        options: { sort: { questionNumber: 1 } },
      })
      .lean();

    if (!interview) {
      return res.status(404).json({ success: false, message: 'Interview not found' });
    }

    res.json({ success: true, data: interview });
  } catch (err) {
    next(err);
  }
};

exports.startInterview = async (req, res, next) => {
  try {
    const { category, difficulty } = req.body;
    const userId = req.user.id;

    const interview = await Interview.create({
      userId,
      title: `${category} Interview — ${difficulty}`,
      category,
      difficulty,
      status: 'in_progress',
      startTime: new Date(),
      currentQuestionIndex: 0,
    });

    let questionTexts = await openaiService.generateInterviewQuestions(
      category,
      difficulty,
      QUESTION_COUNT
    );

    if (!questionTexts.length) {
      questionTexts = [
        `Describe a challenging ${category} problem you solved recently.`,
        `How do you approach debugging in ${category} applications?`,
        `Explain tradeoffs you consider when designing APIs.`,
        `How do you stay current with ${category} best practices?`,
        `Walk through how you would review a teammate's pull request.`,
      ].slice(0, QUESTION_COUNT);
    }

    const questionDocs = await Question.insertMany(
      questionTexts.map((text, i) => ({
        interviewId: interview._id,
        questionNumber: i + 1,
        text,
        category,
        difficulty,
      }))
    );

    interview.questions = questionDocs.map((q) => q._id);
    await interview.save();

    const populated = await Interview.findById(interview._id).populate({
      path: 'questions',
      options: { sort: { questionNumber: 1 } },
    });

    res.status(201).json({ success: true, data: populated });
  } catch (err) {
    next(err);
  }
};

exports.submitResponse = async (req, res, next) => {
  try {
    const { interviewId, questionIndex, response, responseType, transcription } =
      req.body;
    const userId = req.user.id;

    if (
      interviewId == null ||
      questionIndex == null ||
      response == null ||
      !responseType
    ) {
      return res.status(400).json({
        success: false,
        message: 'interviewId, questionIndex, response, and responseType are required',
      });
    }

    const interview = await Interview.findOne({ _id: interviewId, userId }).populate({
      path: 'questions',
      options: { sort: { questionNumber: 1 } },
    });

    if (!interview) {
      return res.status(404).json({ success: false, message: 'Interview not found' });
    }

    if (interview.status !== 'in_progress') {
      return res.status(400).json({
        success: false,
        message: 'Interview is not active',
      });
    }

    const questions = interview.questions || [];
    const q = questions[questionIndex];
    if (!q) {
      return res.status(400).json({
        success: false,
        message: 'Invalid question index',
      });
    }

    const text = transcription != null ? transcription : String(response);

    let followUpQuestion = '';
    try {
      followUpQuestion = await openaiService.generateFollowUpQuestion(q.text, text);
    } catch {
      followUpQuestion = '';
    }

    await InterviewResponse.create({
      interviewId: interview._id,
      questionId: q._id,
      userResponse: String(response),
      responseType,
      transcription: text,
      followUpQuestions: followUpQuestion ? [followUpQuestion] : [],
    });

    const nextIndex = questionIndex + 1;
    interview.currentQuestionIndex = nextIndex;
    await interview.save();

    const nextQuestion = nextIndex < questions.length ? questions[nextIndex] : null;

    res.status(200).json({
      success: true,
      data: {
        followUpQuestion: followUpQuestion || null,
        nextQuestion,
        currentQuestionIndex: nextIndex,
      },
    });
  } catch (err) {
    next(err);
  }
};

exports.endInterview = async (req, res, next) => {
  try {
    const { interviewId } = req.body;
    const userId = req.user.id;

    const interview = await Interview.findOne({ _id: interviewId, userId });
    if (!interview) {
      return res.status(404).json({ success: false, message: 'Interview not found' });
    }

    interview.status = 'completed';
    interview.endTime = new Date();
    await interview.save();

    res.status(200).json({ success: true, data: interview });
  } catch (err) {
    next(err);
  }
};
