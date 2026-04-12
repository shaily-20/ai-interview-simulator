export default function QuestionDisplay({ index, total, text }) {
  if (!text) return null;
  return (
    <section>
      <p style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>
        Question {index + 1} of {total}
      </p>
      <h2 style={{ lineHeight: 1.35 }}>{text}</h2>
    </section>
  );
}
