import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import * as interviewService from '../services/interviewService';
import Loading from '../components/common/Loading';
import FeedbackReport from '../components/feedback/FeedbackReport';

export default function FeedbackPage() {
  const { interviewId } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!interviewId) return;
    setLoading(true);
    interviewService
      .getFeedback(interviewId)
      .then((res) => setData(res.data))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [interviewId]);

  if (loading) return <Loading message="Loading feedback…" />;
  if (error) {
    return (
      <div className="card">
        <h2>Feedback</h2>
        <div className="error-banner">{error}</div>
        <p style={{ color: 'var(--muted)' }}>
          If you have not generated feedback yet, open the completed interview and choose
          &quot;Generate feedback&quot;, or use the button below.
        </p>
        <button
          type="button"
          className="btn btn-primary"
          style={{ marginTop: '0.75rem' }}
          onClick={async () => {
            setLoading(true);
            setError(null);
            try {
              const res = await interviewService.generateFeedback(interviewId);
              setData(res.data);
            } catch (e) {
              setError(e.message);
            } finally {
              setLoading(false);
            }
          }}
        >
          Generate now
        </button>
        <p style={{ marginTop: '1rem' }}>
          <Link to="/dashboard">← Dashboard</Link>
        </p>
      </div>
    );
  }

  return (
    <div>
      <p>
        <Link to="/dashboard">← Dashboard</Link>
      </p>
      <FeedbackReport feedback={data} />
    </div>
  );
}
