import { NavLink } from 'react-router-dom';

export default function Sidebar() {
  return (
    <aside className="card" style={{ marginBottom: '1rem' }}>
      <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <NavLink to="/dashboard">Overview</NavLink>
        <NavLink to="/interview/start">New interview</NavLink>
      </nav>
    </aside>
  );
}
