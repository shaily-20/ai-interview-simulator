import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Sidebar from '../components/common/Sidebar';
import InterviewList from '../components/interview/InterviewList';
import Loading from '../components/common/Loading';
import * as interviewService from '../services/interviewService';

export default function Dashboard() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    interviewService
      .listInterviews()
      .then((res) => setItems(res.data || []))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loading message="Loading interviews…" />;

  return (
    <div>
      <div
        className="dashboard-layout"
        style={{ display: 'grid', gridTemplateColumns: '220px 1fr', gap: '1.25rem' }}
      >
        <Sidebar />
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <h1>Dashboard</h1>
            <Link className="btn btn-primary" to="/interview/start">
              New interview
            </Link>
          </div>
          {error && <div className="error-banner">{error}</div>}
          <InterviewList items={items} />
        </div>
      </div>
    </div>
  );
}
