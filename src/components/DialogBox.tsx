import { useTypewriter } from '../hooks/useTypewriter';
import { useSoundEffects } from '../hooks/useSoundEffects';
import { useEffect, useRef } from 'react';
import './DialogBox.css';

interface DialogBoxProps {
  speaker: string;
  text: string;
  onAdvance: () => void;
  showContinueIndicator?: boolean;
}

export default function DialogBox({ speaker, text, onAdvance, showContinueIndicator = true }: DialogBoxProps) {
  const { displayedText, isComplete, complete } = useTypewriter(text, 30);
  const { playSound } = useSoundEffects();
  const prevLengthRef = useRef(0);

  useEffect(() => {
    if (displayedText.length > prevLengthRef.current) {
      playSound('text');
    }
    prevLengthRef.current = displayedText.length;
  }, [displayedText, playSound]);

  const handleClick = () => {
    if (!isComplete) {
      complete();
    } else {
      onAdvance();
    }
  };

  return (
    <div className="dialog-box" onClick={handleClick}>
      <div className="dialog-speaker">{speaker}</div>
      <div className="dialog-text-box">
        <div className="dialog-text">
          {displayedText}
          {isComplete && showContinueIndicator && (
            <span className="dialog-continue">▼</span>
          )}
        </div>
      </div>
    </div>
  );
}
