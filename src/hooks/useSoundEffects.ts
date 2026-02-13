import { useRef, useCallback } from 'react';

type SoundType = 'objection' | 'objection_success' | 'text' | 'penalty' | 'gavel' | 'correct' | 'wrong';

const audioContextRef = { current: null as AudioContext | null };

function getAudioContext(): AudioContext {
  if (!audioContextRef.current) {
    audioContextRef.current = new AudioContext();
  }
  return audioContextRef.current;
}

function playTone(frequency: number, duration: number, type: OscillatorType = 'square', volume: number = 0.1) {
  const ctx = getAudioContext();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(frequency, ctx.currentTime);
  gain.gain.setValueAtTime(volume, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + duration);
}

export function useSoundEffects() {
  const lastTextSoundRef = useRef(0);

  const playSound = useCallback((sound: SoundType) => {
    try {
      switch (sound) {
        case 'objection':
          // Dramatic chord
          playTone(440, 0.3, 'sawtooth', 0.15);
          setTimeout(() => playTone(554, 0.3, 'sawtooth', 0.15), 100);
          setTimeout(() => playTone(659, 0.5, 'sawtooth', 0.15), 200);
          break;
        case 'objection_success':
          // Triumphant fanfare - loud and satisfying
          playTone(523, 0.2, 'sawtooth', 0.2);
          setTimeout(() => playTone(659, 0.2, 'sawtooth', 0.2), 150);
          setTimeout(() => playTone(784, 0.2, 'sawtooth', 0.2), 300);
          setTimeout(() => playTone(1047, 0.6, 'sawtooth', 0.25), 450);
          setTimeout(() => playTone(784, 0.15, 'square', 0.15), 500);
          setTimeout(() => playTone(1047, 0.8, 'sawtooth', 0.25), 650);
          break;
        case 'text': {
          const now = Date.now();
          if (now - lastTextSoundRef.current > 60) {
            playTone(800 + Math.random() * 200, 0.05, 'square', 0.03);
            lastTextSoundRef.current = now;
          }
          break;
        }
        case 'penalty':
          playTone(200, 0.5, 'sawtooth', 0.15);
          setTimeout(() => playTone(150, 0.5, 'sawtooth', 0.15), 200);
          break;
        case 'gavel':
          playTone(100, 0.15, 'square', 0.2);
          setTimeout(() => playTone(100, 0.15, 'square', 0.2), 200);
          setTimeout(() => playTone(100, 0.2, 'square', 0.2), 400);
          break;
        case 'correct':
          playTone(523, 0.15, 'square', 0.1);
          setTimeout(() => playTone(659, 0.15, 'square', 0.1), 150);
          setTimeout(() => playTone(784, 0.3, 'square', 0.1), 300);
          break;
        case 'wrong':
          playTone(300, 0.3, 'sawtooth', 0.1);
          setTimeout(() => playTone(200, 0.5, 'sawtooth', 0.1), 300);
          break;
      }
    } catch {
      // Audio may not be available
    }
  }, []);

  return { playSound };
}
