import { useEffect, useState } from 'react';
import { useSoundEffects } from '../hooks/useSoundEffects';
import './ObjectionBanner.css';

interface ObjectionBannerProps {
  type: 'objection' | 'hold_it' | 'take_that';
  onComplete: () => void;
}

const bannerTexts = {
  objection: '異議あり！',
  hold_it: '待った！',
  take_that: 'くらえ！',
};

const bannerColors = {
  objection: '#ff4444',
  hold_it: '#44cc44',
  take_that: '#4488ff',
};

export default function ObjectionBanner({ type, onComplete }: ObjectionBannerProps) {
  const [phase, setPhase] = useState<'enter' | 'hold' | 'exit'>('enter');
  const { playSound } = useSoundEffects();

  useEffect(() => {
    playSound('objection');

    const holdTimer = setTimeout(() => setPhase('hold'), 300);
    const exitTimer = setTimeout(() => setPhase('exit'), 1200);
    const completeTimer = setTimeout(onComplete, 1600);

    return () => {
      clearTimeout(holdTimer);
      clearTimeout(exitTimer);
      clearTimeout(completeTimer);
    };
  }, [onComplete, playSound]);

  return (
    <div className={`objection-overlay ${phase}`}>
      <div
        className={`objection-banner ${phase}`}
        style={{
          background: `linear-gradient(135deg, ${bannerColors[type]}, ${bannerColors[type]}dd)`,
        }}
      >
        <span className="objection-text">{bannerTexts[type]}</span>
      </div>
    </div>
  );
}
