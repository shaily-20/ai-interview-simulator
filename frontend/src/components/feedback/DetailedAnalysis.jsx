export default function DetailedAnalysis({ items }) {
  if (!items?.length) return null;
  return (
    <div style={{ marginTop: '1.25rem' }}>
      <h3>Per-question notes</h3>
      <ul style={{ paddingLeft: '1.1rem', color: 'var(--muted)' }}>
        {items.map((row, i) => (
          <li key={i} style={{ marginBottom: '0.85rem' }}>
            <div style={{ color: 'var(--text)' }}>{row.comments}</div>
            {row.strengths?.length > 0 && (
              <div style={{ marginTop: '0.35rem', fontSize: '0.9rem' }}>
                <strong style={{ color: 'var(--accent)' }}>Strengths: </strong>
                {row.strengths.join('; ')}
              </div>
            )}
            {row.improvements?.length > 0 && (
              <div style={{ marginTop: '0.25rem', fontSize: '0.9rem' }}>
                <strong>Improve: </strong>
                {row.improvements.join('; ')}
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
