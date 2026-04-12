import { useSpeech } from '../../hooks/useSpeech';
import '../../styles/components.css';

export default function VoiceRecorder({ onSubmit, disabled }) {
  const { listening, text, setText, start, stop } = useSpeech();

  return (
    <div>
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
        <button
          type="button"
          className="btn btn-primary"
          disabled={disabled || listening}
          onClick={start}
        >
          Start speaking
        </button>
        <button type="button" className="btn btn-ghost" disabled={disabled || !listening} onClick={stop}>
          Stop
        </button>
        <button
          type="button"
          className="btn btn-ghost"
          disabled={disabled || !text}
          onClick={() => onSubmit(text)}
        >
          Submit answer
        </button>
      </div>
      <textarea
        className="input"
        style={{ marginTop: '0.75rem', minHeight: 120, resize: 'vertical' }}
        placeholder="Transcript appears here — you can edit before submitting."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
    </div>
  );
}
