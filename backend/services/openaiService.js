const { getOpenAI } = require('../config/openai');

const MODEL = process.env.OPENAI_MODEL || 'gpt-4o-mini';

function requireClient() {
  const openai = getOpenAI();
  if (!openai) {
    const err = new Error('OpenAI is not configured (missing OPENAI_API_KEY)');
    err.statusCode = 503;
    throw err;
  }
  return openai;
}

async function generateInterviewQuestions(category, difficulty, count) {
  const openai = requireClient();
  const prompt = `Generate ${count} ${difficulty} level technical interview questions for ${category} development.
Return only the questions as a numbered list, one per line. No preamble.`;

  const response = await openai.chat.completions.create({
    model: MODEL,
    messages: [
      {
        role: 'system',
        content:
          'You are a professional technical interviewer. Generate realistic interview questions.',
      },
      { role: 'user', content: prompt },
    ],
    temperature: 0.7,
  });

  const content = response.choices[0]?.message?.content || '';
  return content
    .split('\n')
    .map((q) => q.trim())
    .filter(Boolean)
    .map((q) => q.replace(/^\d+[\).\s]+/, ''));
}

async function generateFollowUpQuestion(originalQuestion, userResponse) {
  const openai = requireClient();
  const prompt = `Original Question: ${originalQuestion}
User's Response: ${userResponse}

Generate one concise follow-up question to probe deeper. Reply with only the question text.`;

  const response = await openai.chat.completions.create({
    model: MODEL,
    messages: [
      {
        role: 'system',
        content:
          'You are a professional technical interviewer. Generate thoughtful follow-up questions.',
      },
      { role: 'user', content: prompt },
    ],
    temperature: 0.7,
  });

  return (response.choices[0]?.message?.content || '').trim();
}

async function generateStructuredFeedback(transcriptBlocks) {
  const openai = requireClient();
  const system = `You are an expert interviewer. Given Q/A pairs, return ONLY valid JSON with this shape:
{
  "scores": {
    "clarity": 1-10,
    "confidence": 1-10,
    "technicalCorrectness": 1-10,
    "communication": 1-10,
    "overallScore": 1-10
  },
  "perQuestion": [
    { "questionIndex": 0, "strengths": ["..."], "improvements": ["..."], "comments": "..." }
  ],
  "summary": "short paragraph",
  "recommendations": ["..."]
}
questionIndex is 0-based order in the interview.`;

  const user = `Interview transcript:\n${transcriptBlocks}`;

  const response = await openai.chat.completions.create({
    model: MODEL,
    messages: [
      { role: 'system', content: system },
      { role: 'user', content: user },
    ],
    temperature: 0.4,
    response_format: { type: 'json_object' },
  });

  const raw = response.choices[0]?.message?.content || '{}';
  try {
    return JSON.parse(raw);
  } catch {
    const err = new Error('Failed to parse feedback JSON from model');
    err.statusCode = 502;
    throw err;
  }
}

module.exports = {
  generateInterviewQuestions,
  generateFollowUpQuestion,
  generateStructuredFeedback,
};
