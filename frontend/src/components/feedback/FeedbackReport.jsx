import ScoreCard from './ScoreCard';
import DetailedAnalysis from './DetailedAnalysis';

export default function FeedbackReport({ feedback }) {
  if (!feedback) return null;
  return (
    <div className="card">
      <h2>Your feedback report</h2>
      <ScoreCard scores={feedback.scores} />
      {feedback.summary && (
        <section style={{ marginTop: '1rem' }}>
          <h3>Summary</h3>
          <p style={{ lineHeight: 1.6 }}>{feedback.summary}</p>
        </section>
      )}
      {feedback.recommendations?.length > 0 && (
        <section style={{ marginTop: '1rem' }}>
          <h3>Recommendations</h3>
          <ul>
            {feedback.recommendations.map((r, i) => (
              <li key={i}>{r}</li>
            ))}
          </ul>
        </section>
      )}
      <DetailedAnalysis items={feedback.feedback} />
    </div>
  );
}
