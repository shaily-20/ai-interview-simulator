import { apiRequest } from './api';

export function listInterviews() {
  return apiRequest('/api/interviews');
}

export function getInterview(id) {
  return apiRequest(`/api/interviews/${id}`);
}

export function startInterview(category, difficulty) {
  return apiRequest('/api/interviews/start', {
    method: 'POST',
    body: JSON.stringify({ category, difficulty }),
  });
}

export function submitResponse(body) {
  return apiRequest('/api/interviews/submit-response', {
    method: 'POST',
    body: JSON.stringify(body),
  });
}

export function endInterview(interviewId) {
  return apiRequest('/api/interviews/end', {
    method: 'POST',
    body: JSON.stringify({ interviewId }),
  });
}

export function generateFeedback(interviewId) {
  return apiRequest('/api/feedback/generate', {
    method: 'POST',
    body: JSON.stringify({ interviewId }),
  });
}

export function getFeedback(interviewId) {
  return apiRequest(`/api/feedback/${interviewId}`);
}
