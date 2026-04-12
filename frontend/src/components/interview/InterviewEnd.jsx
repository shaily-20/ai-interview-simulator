import { Link } from 'react-router-dom';

export default function InterviewEnd({ interviewId, onGenerate, loading, error }) {
  return (
    <div className="card">
      <h2>Interview complete</h2>
      <p style={{ color: 'var(--muted)' }}>
        Generate AI feedback to see scores, strengths, and improvement tips for this session.
      </p>
      {error && <div className="error-banner">{error}</div>}
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: '1rem' }}>
        <button type="button" className="btn btn-primary" disabled={loading} onClick={onGenerate}>
          {loading ? 'Working…' : 'Generate feedback'}
        </button>
        <Link className="btn btn-ghost" to="/dashboard">
          Back to dashboard
        </Link>
        <Link className="btn btn-ghost" to={`/feedback/${interviewId}`}>
          View feedback page
        </Link>
      </div>
    </div>
  );
}
