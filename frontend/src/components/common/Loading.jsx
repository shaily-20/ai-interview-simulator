import '../../styles/components.css';

export default function Loading({ message = 'Loading…' }) {
  return (
    <div className="loading-wrap card">
      <div className="spinner" aria-hidden />
      <p>{message}</p>
    </div>
  );
}
