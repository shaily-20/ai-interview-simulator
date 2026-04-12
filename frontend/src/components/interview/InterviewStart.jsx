import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CATEGORIES, DIFFICULTIES } from '../../utils/constants';
import { useInterview } from '../../hooks/useInterview';
import Loading from '../common/Loading';

export default function InterviewStart() {
  const navigate = useNavigate();
  const { startInterview, loading, error } = useInterview();
  const [category, setCategory] = useState('backend');
  const [difficulty, setDifficulty] = useState('medium');

  async function onStart(e) {
    e.preventDefault();
    try {
      const data = await startInterview(category, difficulty);
      navigate(`/interview/${data._id}`, { replace: true });
    } catch {
      /* surfaced via error */
    }
  }

  if (loading) return <Loading message="Generating questions…" />;

  return (
    <div className="card">
      <h1>Start a practice interview</h1>
      <p style={{ color: 'var(--muted)' }}>
        We will generate tailored questions. Have your microphone ready if you prefer voice answers
        (Chrome / Edge recommended).
      </p>
      {error && <div className="error-banner">{error}</div>}
      <form onSubmit={onStart} style={{ maxWidth: 420 }}>
        <div className="field">
          <label className="label" htmlFor="category">
            Track
          </label>
          <select
            id="category"
            className="input"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {CATEGORIES.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label className="label" htmlFor="difficulty">
            Difficulty
          </label>
          <select
            id="difficulty"
            className="input"
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
          >
            {DIFFICULTIES.map((d) => (
              <option key={d.value} value={d.value}>
                {d.label}
              </option>
            ))}
          </select>
        </div>
        <button type="submit" className="btn btn-primary" disabled={loading}>
          Begin interview
        </button>
      </form>
    </div>
  );
}
