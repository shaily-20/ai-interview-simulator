import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import './../../styles/components.css';

export default function Header() {
  const { token, user, logout } = useAuth();

  return (
    <header className="header-bar">
      <Link to="/" className="header-brand">
        AI Interview Simulator
      </Link>
      <nav className="header-actions">
        {token ? (
          <>
            <NavLink to="/dashboard">Dashboard</NavLink>
            <span style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>
              {user?.name || 'Account'}
            </span>
            <button type="button" className="btn btn-ghost" onClick={logout}>
              Log out
            </button>
          </>
        ) : (
          <>
            <NavLink to="/login">Log in</NavLink>
            <NavLink to="/register">Register</NavLink>
          </>
        )}
      </nav>
    </header>
  );
}
