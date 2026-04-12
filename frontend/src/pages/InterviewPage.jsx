import { useEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useInterview } from '../hooks/useInterview';
import * as interviewService from '../services/interviewService';
import Loading from '../components/common/Loading';
import QuestionDisplay from '../components/interview/QuestionDisplay';
import VoiceRecorder from '../components/interview/VoiceRecorder';
import TextInput from '../components/interview/TextInput';
import InterviewEnd from '../components/interview/InterviewEnd';
import '../styles/components.css';

export default function InterviewPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    interview,
    questions,
    currentIndex,
    currentQuestion,
    loading,
    error,
    lastFollowUp,
    atEnd,
    loadInterview,
    submitResponse,
    endInterview,
  } = useInterview();
  const [mode, setMode] = useState('text');
  const [ending, setEnding] = useState(false);
  const [genLoading, setGenLoading] = useState(false);
  const [genError, setGenError] = useState(null);
  const autoEndRef = useRef(false);

  useEffect(() => {
    autoEndRef.current = false;
  }, [id]);

  useEffect(() => {
    if (id) loadInterview(id);
  }, [id, loadInterview]);

  useEffect(() => {
    if (!interview?._id || !atEnd) return;
    if (interview.status === 'completed') return;
    if (autoEndRef.current) return;
    autoEndRef.current = true;
    void endInterview();
  }, [interview?._id, interview?.status, atEnd, endInterview]);

  async function handleAnswer(text, responseType) {
    await submitResponse(text, responseType);
  }

  async function handleFinish() {
    setEnding(true);
    setGenError(null);
    try {
      await endInterview();
    } finally {
      setEnding(false);
    }
  }

  async function handleGenerateFeedback() {
    if (!interview?._id) return;
    setGenLoading(true);
    setGenError(null);
    try {
      await interviewService.generateFeedback(interview._id);
      navigate(`/feedback/${interview._id}`);
    } catch (e) {
      setGenError(e.message);
    } finally {
      setGenLoading(false);
    }
  }

  if (loading && !interview) return <Loading />;
  if (error && !interview) return <div className="error-banner">{error}</div>;
  if (!interview) return null;

  if (interview.status === 'completed' || atEnd) {
    return (
      <InterviewEnd
        interviewId={interview._id}
        onGenerate={handleGenerateFeedback}
        loading={genLoading || ending}
        error={genError}
      />
    );
  }

  const total = questions.length;
  const progress = total ? ((currentIndex + 1) / total) * 100 : 0;

  return (
    <div className="card">
      <QuestionDisplay
        index={currentIndex}
        total={total}
        text={currentQuestion?.text}
      />

      {lastFollowUp && (
        <div className="follow-up">
          <strong>Follow-up idea: </strong>
          {lastFollowUp}
        </div>
      )}

      <div className="mode-toggle" role="group" aria-label="Answer mode">
        <button
          type="button"
          className={mode === 'voice' ? 'active' : ''}
          onClick={() => setMode('voice')}
        >
          Voice
        </button>
        <button
          type="button"
          className={mode === 'text' ? 'active' : ''}
          onClick={() => setMode('text')}
        >
          Text
        </button>
      </div>

      {mode === 'voice' ? (
        <VoiceRecorder
          disabled={loading}
          onSubmit={(t) => handleAnswer(t, 'voice')}
        />
      ) : (
        <TextInput disabled={loading} onSubmit={(t) => handleAnswer(t, 'text')} />
      )}

      {error && <div className="error-banner" style={{ marginTop: '1rem' }}>{error}</div>}

      <div style={{ marginTop: '1.25rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
        <button type="button" className="btn btn-ghost" disabled={loading || ending} onClick={handleFinish}>
          End interview early
        </button>
      </div>

      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${progress}%` }} />
      </div>
    </div>
  );
}
