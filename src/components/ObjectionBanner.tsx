import { useEffect, useState } from 'react';
import { useSoundEffects } from '../hooks/useSoundEffects';
import './ObjectionBanner.css';

interface ObjectionBannerProps {
  type: 'objection' | 'hold_it' | 'take_that';
  onComplete: () => void;
  dramatic?: boolean;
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

export default function ObjectionBanner({ type, onComplete, dramatic = false }: ObjectionBannerProps) {
  const [phase, setPhase] = useState<string>('enter');
  const { playSound } = useSoundEffects();

  useEffect(() => {
    if (dramatic) {
      playSound('objection_success');
    } else {
      playSound('objection');
    }

    const prefix = dramatic ? 'flash-' : '';
    const holdDelay = dramatic ? 350 : 300;
    const exitDelay = dramatic ? 1800 : 1200;
    const completeDelay = dramatic ? 2300 : 1600;

    setPhase(`${prefix}enter`);
    const holdTimer = setTimeout(() => setPhase(`${prefix}hold`), holdDelay);
    const exitTimer = setTimeout(() => setPhase(`${prefix}exit`), exitDelay);
    const completeTimer = setTimeout(onComplete, completeDelay);

    return () => {
      clearTimeout(holdTimer);
      clearTimeout(exitTimer);
      clearTimeout(completeTimer);
    };
  }, [onComplete, playSound, dramatic]);

  const bannerClass = dramatic ? 'objection-banner-big' : 'objection-banner';
  const textClass = dramatic ? 'objection-text-big' : 'objection-text';

  return (
    <div className={`objection-overlay ${phase}`}>
      <div
        className={`${bannerClass} ${phase}`}
        style={{
          background: `linear-gradient(135deg, ${bannerColors[type]}, ${bannerColors[type]}dd)`,
        }}
      >
        <span className={textClass}>{bannerTexts[type]}</span>
      </div>
    </div>
  );
}
