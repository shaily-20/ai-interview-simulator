import { Link } from 'react-router-dom';
import { formatDate } from '../../utils/formatters';

export default function InterviewList({ items }) {
  if (!items?.length) {
    return (
      <p style={{ color: 'var(--muted)' }}>
        No interviews yet. Start your first practice session.
      </p>
    );
  }

  return (
    <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
      {items.map((row) => (
        <li
          key={row._id}
          className="card"
          style={{ marginBottom: '0.75rem', display: 'flex', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}
        >
          <div>
            <strong>{row.title}</strong>
            <div style={{ color: 'var(--muted)', fontSize: '0.875rem', marginTop: '0.25rem' }}>
              {row.category} · {row.difficulty} · {row.status}
              {row.totalScore ? ` · score ${row.totalScore}` : ''}
            </div>
            <div style={{ color: 'var(--muted)', fontSize: '0.8rem', marginTop: '0.2rem' }}>
              {formatDate(row.createdAt)}
            </div>
          </div>
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            <Link className="btn btn-ghost" to={`/interview/${row._id}`}>
              Open
            </Link>
            {row.status === 'completed' && (
              <Link className="btn btn-primary" to={`/feedback/${row._id}`}>
                Feedback
              </Link>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
