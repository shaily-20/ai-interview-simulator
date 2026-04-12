import '../../styles/components.css';

export default function ScoreCard({ scores }) {
  if (!scores) return null;
  const entries = [
    ['clarity', 'Clarity'],
    ['confidence', 'Confidence'],
    ['technicalCorrectness', 'Technical'],
    ['communication', 'Communication'],
    ['overallScore', 'Overall'],
  ];
  return (
    <div className="score-grid">
      {entries.map(([key, label]) => (
        <div key={key} className="score-pill">
          <span>{scores[key] ?? '—'}</span>
          <small>{label}</small>
        </div>
      ))}
    </div>
  );
}
