import { useState } from 'react';

export default function TextInput({ onSubmit, disabled }) {
  const [value, setValue] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    if (!value.trim()) return;
    onSubmit(value.trim());
    setValue('');
  }

  return (
    <form onSubmit={handleSubmit}>
      <textarea
        className="input"
        style={{ minHeight: 140, resize: 'vertical' }}
        placeholder="Type your answer…"
        value={value}
        disabled={disabled}
        onChange={(e) => setValue(e.target.value)}
      />
      <button type="submit" className="btn btn-primary" style={{ marginTop: '0.75rem' }} disabled={disabled}>
        Submit answer
      </button>
    </form>
  );
}
