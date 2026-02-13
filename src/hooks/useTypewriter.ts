import { useState, useEffect, useRef } from 'react';

export function useTypewriter(text: string, speed: number = 30) {
  const [displayedText, setDisplayedText] = useState('');
  const [isComplete, setIsComplete] = useState(false);
  const indexRef = useRef(0);
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    setDisplayedText('');
    setIsComplete(false);
    indexRef.current = 0;

    if (!text) return;

    intervalRef.current = window.setInterval(() => {
      indexRef.current++;
      if (indexRef.current >= text.length) {
        setDisplayedText(text);
        setIsComplete(true);
        if (intervalRef.current !== null) {
          clearInterval(intervalRef.current);
        }
      } else {
        setDisplayedText(text.slice(0, indexRef.current));
      }
    }, speed);

    return () => {
      if (intervalRef.current !== null) {
        clearInterval(intervalRef.current);
      }
    };
  }, [text, speed]);

  const complete = () => {
    if (intervalRef.current !== null) {
      clearInterval(intervalRef.current);
    }
    setDisplayedText(text);
    setIsComplete(true);
  };

  return { displayedText, isComplete, complete };
}
