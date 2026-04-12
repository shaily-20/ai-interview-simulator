import { useCallback, useState } from 'react';
import * as interviewService from '../services/interviewService';

export function useInterview() {
  const [interview, setInterview] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [lastFollowUp, setLastFollowUp] = useState(null);

  const loadInterview = useCallback(async (id) => {
    setLoading(true);
    setError(null);
    try {
      const res = await interviewService.getInterview(id);
      setInterview(res.data);
      setCurrentIndex(res.data.currentQuestionIndex || 0);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const startInterview = useCallback(async (category, difficulty) => {
    setLoading(true);
    setError(null);
    try {
      const res = await interviewService.startInterview(category, difficulty);
      setInterview(res.data);
      setCurrentIndex(0);
      setLastFollowUp(null);
      return res.data;
    } catch (e) {
      setError(e.message);
      throw e;
    } finally {
      setLoading(false);
    }
  }, []);

  const submitResponse = useCallback(
    async (response, responseType) => {
      if (!interview?._id) return null;
      setLoading(true);
      setError(null);
      try {
        const res = await interviewService.submitResponse({
          interviewId: interview._id,
          questionIndex: currentIndex,
          response,
          responseType,
          transcription: response,
        });
        setLastFollowUp(res.data?.followUpQuestion || null);
        const nextIdx = res.data?.currentQuestionIndex ?? currentIndex + 1;
        setCurrentIndex(nextIdx);
        return res.data;
      } catch (e) {
        setError(e.message);
        throw e;
      } finally {
        setLoading(false);
      }
    },
    [interview, currentIndex]
  );

  const endInterview = useCallback(async () => {
    if (!interview?._id) return;
    setLoading(true);
    setError(null);
    try {
      await interviewService.endInterview(interview._id);
      setInterview((prev) => (prev ? { ...prev, status: 'completed' } : prev));
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, [interview]);

  const questions = interview?.questions || [];
  const atEnd = currentIndex >= questions.length;

  return {
    interview,
    questions,
    currentIndex,
    currentQuestion: questions[currentIndex],
    loading,
    error,
    lastFollowUp,
    atEnd,
    loadInterview,
    startInterview,
    submitResponse,
    endInterview,
  };
}
