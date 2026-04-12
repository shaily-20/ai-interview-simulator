import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="card" style={{ textAlign: 'center' }}>
      <h1>404</h1>
      <p style={{ color: 'var(--muted)' }}>This page does not exist.</p>
      <Link className="btn btn-primary" to="/dashboard">
        Go home
      </Link>
    </div>
  );
}
