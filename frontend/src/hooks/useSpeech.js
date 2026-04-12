import { useCallback, useRef, useState } from 'react';
import { getSpeechRecognition } from '../services/speechService';

export function useSpeech() {
  const [listening, setListening] = useState(false);
  const [text, setText] = useState('');
  const recognitionRef = useRef(null);
  const finalRef = useRef('');

  const start = useCallback(() => {
    const SR = getSpeechRecognition();
    if (!SR) {
      throw new Error('Speech recognition is not supported in this browser');
    }
    const rec = new SR();
    rec.continuous = true;
    rec.interimResults = true;
    rec.lang = 'en-US';

    finalRef.current = '';
    rec.onresult = (event) => {
      let interim = '';
      for (let i = event.resultIndex; i < event.results.length; i += 1) {
        const piece = event.results[i][0].transcript;
        if (event.results[i].isFinal) finalRef.current += `${piece} `;
        else interim += piece;
      }
      setText(`${finalRef.current}${interim}`.trim());
    };
    rec.onerror = () => setListening(false);
    rec.onend = () => setListening(false);

    recognitionRef.current = rec;
    setText('');
    setListening(true);
    rec.start();
  }, []);

  const stop = useCallback(() => {
    if (recognitionRef.current) recognitionRef.current.stop();
  }, []);

  return { listening, text, setText, start, stop };
}
