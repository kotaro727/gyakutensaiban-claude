import type { Expression, CharacterPosition } from '../types';

interface CharacterDisplayProps {
  position: CharacterPosition;
  expression: Expression;
}

function DefenseAttorney({ expression }: { expression: Expression }) {
  const isPointing = expression === 'angry';

  const getEyes = () => {
    switch (expression) {
      case 'surprised': return { left: 'M 68 52 Q 72 45 76 52 Q 72 59 68 52', right: 'M 88 52 Q 92 45 96 52 Q 92 59 88 52' };
      case 'angry': return { left: 'M 68 52 L 76 50 L 76 56 Z', right: 'M 88 52 L 96 50 L 96 56 Z' };
      case 'sweating': return { left: 'M 69 50 Q 72 47 75 50 Q 72 53 69 50', right: 'M 89 50 Q 92 47 95 50 Q 92 53 89 50' };
      case 'happy': return { left: 'M 68 52 Q 72 48 76 52', right: 'M 88 52 Q 92 48 96 52' };
      case 'thinking': return { left: 'M 68 52 Q 72 49 76 52 Q 72 55 68 52', right: 'M 89 50 Q 92 47 95 50 Q 92 53 89 50' };
      case 'sad': return { left: 'M 68 54 Q 72 50 76 54', right: 'M 88 54 Q 92 50 96 54' };
      default: return { left: 'M 69 50 Q 72 47 75 50 Q 72 53 69 50', right: 'M 89 50 Q 92 47 95 50 Q 92 53 89 50' };
    }
  };

  const getMouth = () => {
    switch (expression) {
      case 'surprised': return 'M 76 66 Q 82 75 88 66';
      case 'angry': return 'M 74 65 Q 80 60 86 65 Q 80 69 74 65';
      case 'sweating': return 'M 76 68 Q 82 72 88 68';
      case 'happy': return 'M 76 66 Q 82 73 88 66';
      case 'thinking': return 'M 78 68 Q 82 70 86 68';
      case 'sad': return 'M 76 70 Q 82 66 88 70';
      default: return 'M 76 68 Q 82 71 88 68';
    }
  };

  const eyes = getEyes();

  // Wider viewBox when pointing to accommodate the extended arm
  const viewBox = isPointing ? '-20 0 280 200' : '0 0 160 200';
  const width = isPointing ? 280 : 160;

  return (
    <svg viewBox={viewBox} width={width} height="200">
      {/* Face (drawn first, hair overlaps on top) */}
      <ellipse cx="82" cy="55" rx="28" ry="25" fill="#fce4c0" />

      {/* Hair - spiky Ace Attorney style */}
      {/* Main hair base covering top of head */}
      <path d="M 52 42 Q 50 28 55 20 Q 62 12 82 11 Q 102 12 110 20 Q 115 28 112 42 L 110 47 L 54 47 Z" fill="#1a1a2e" />

      {/* Large spikes pointing up and to the right (signature look) */}
      {/* Spike 1 - tallest main spike */}
      <path d="M 88 16 Q 100 -2 118 -14 Q 108 0 105 10 Q 98 6 88 16" fill="#1a1a2e" />
      {/* Spike 2 - second spike */}
      <path d="M 80 14 Q 92 -4 110 -16 Q 100 -2 96 8 Q 90 4 80 14" fill="#1a1a2e" />
      {/* Spike 3 - third spike */}
      <path d="M 94 20 Q 106 4 124 -4 Q 114 8 110 16 Q 104 12 94 20" fill="#1a1a2e" />
      {/* Spike 4 - back spike */}
      <path d="M 72 16 Q 78 -2 94 -10 Q 86 2 82 12 Q 78 8 72 16" fill="#1a1a2e" />
      {/* Spike 5 - small back spike */}
      <path d="M 62 22 Q 62 8 74 -4 Q 70 8 68 16 Q 65 12 62 22" fill="#1a1a2e" />
      {/* Spike 6 - forward short spike */}
      <path d="M 98 18 Q 112 2 126 -2 Q 118 8 114 14 Q 108 10 98 18" fill="#1a1a2e" />

      {/* Hair highlight/shine */}
      <path d="M 78 18 Q 84 14 92 16 Q 86 20 78 18" fill="#2a2a4e" />
      <path d="M 95 12 Q 102 6 108 10 Q 102 14 95 12" fill="#2a2a4e" />

      {/* Sideburns */}
      <path d="M 54 40 L 52 52 Q 54 55 57 52 L 56 42 Z" fill="#1a1a2e" />
      <path d="M 110 40 L 112 52 Q 110 55 107 52 L 108 42 Z" fill="#1a1a2e" />

      {/* Front bangs hanging over forehead */}
      <path d="M 60 33 Q 58 25 62 20 Q 64 27 68 33 Q 65 30 60 33" fill="#1a1a2e" />
      <path d="M 67 30 Q 66 22 70 18 Q 72 25 74 30 Q 71 28 67 30" fill="#1a1a2e" />
      <path d="M 74 31 Q 74 24 78 20 Q 79 26 80 31 Q 77 29 74 31" fill="#1a1a2e" />
      {/* Eyebrows */}
      {expression === 'angry' ? (
        <>
          <line x1="66" y1="44" x2="77" y2="47" stroke="#1a1a2e" strokeWidth="2.5" />
          <line x1="87" y1="47" x2="98" y2="44" stroke="#1a1a2e" strokeWidth="2.5" />
        </>
      ) : expression === 'sad' ? (
        <>
          <line x1="66" y1="47" x2="77" y2="44" stroke="#1a1a2e" strokeWidth="2" />
          <line x1="87" y1="44" x2="98" y2="47" stroke="#1a1a2e" strokeWidth="2" />
        </>
      ) : (
        <>
          <line x1="66" y1="45" x2="77" y2="45" stroke="#1a1a2e" strokeWidth="2" />
          <line x1="87" y1="45" x2="98" y2="45" stroke="#1a1a2e" strokeWidth="2" />
        </>
      )}
      {/* Eyes */}
      <path d={eyes.left} fill="#1a1a2e" />
      <path d={eyes.right} fill="#1a1a2e" />
      {/* Mouth */}
      <path d={getMouth()} fill={isPointing ? '#c0392b' : 'none'} stroke="#c0392b" strokeWidth="2" />

      {isPointing ? (
        <>
          {/* Suit - Blue, body turned right */}
          <path d="M 50 80 L 35 180 L 55 180 L 65 115 L 82 95 L 95 100 L 95 180 L 115 180 L 120 85 Q 105 72 82 72 Q 64 72 50 80" fill="#2955a8" />
          {/* Collar */}
          <path d="M 68 78 L 78 80 L 82 85 L 86 80 L 96 78 L 92 72 L 72 72 Z" fill="white" />
          {/* Tie */}
          <path d="M 78 80 L 82 120 L 86 80 Z" fill="#c0392b" />

          {/* Right arm - extended pointing */}
          {/* Upper arm from right shoulder */}
          <path d="M 115 82 L 145 72 L 170 62 L 172 68 L 147 78 L 117 88 Z" fill="#2955a8" />
          {/* Forearm with shirt cuff */}
          <path d="M 168 60 L 210 42 L 212 48 L 170 66 Z" fill="#2955a8" />
          {/* Cuff */}
          <path d="M 208 40 L 215 38 L 217 44 L 210 46 Z" fill="white" />
          {/* Hand */}
          <path d="M 213 36 L 228 30 Q 232 29 232 33 L 218 40 Z" fill="#fce4c0" />
          {/* Pointing index finger */}
          <path d="M 228 29 L 252 20 Q 255 19 254 22 L 232 32 Z" fill="#fce4c0" />
          {/* Other fingers curled */}
          <path d="M 218 40 Q 222 42 220 45 Q 216 44 218 40" fill="#fce4c0" />
          <path d="M 215 42 Q 219 45 217 48 Q 213 47 215 42" fill="#fce4c0" />
          <path d="M 213 44 Q 216 47 214 50 Q 211 48 213 44" fill="#fce4c0" />
          {/* Thumb */}
          <path d="M 226 33 Q 224 37 220 38 L 222 35 Z" fill="#fce4c0" />

          {/* Left arm at side, slightly back */}
          <path d="M 52 85 L 40 120 L 35 150 L 45 152 L 50 125 L 58 95 Z" fill="#2955a8" />
        </>
      ) : (
        <>
          {/* Suit - Blue (normal pose) */}
          <path d="M 50 80 L 35 180 L 55 180 L 65 110 L 82 95 L 99 110 L 109 180 L 129 180 L 114 80 Q 100 72 82 72 Q 64 72 50 80" fill="#2955a8" />
          {/* Tie */}
          <path d="M 78 80 L 82 120 L 86 80 Z" fill="#c0392b" />
          {/* Collar */}
          <path d="M 68 78 L 78 80 L 82 85 L 86 80 L 96 78 L 92 72 L 72 72 Z" fill="white" />
        </>
      )}

      {/* Sweat drop */}
      {expression === 'sweating' && (
        <path d="M 112 40 Q 115 48 112 52 Q 109 48 112 40" fill="#5dade2">
          <animate attributeName="opacity" values="1;0.3;1" dur="1s" repeatCount="indefinite" />
        </path>
      )}
    </svg>
  );
}

function Prosecutor({ expression }: { expression: Expression }) {
  const getEyes = () => {
    switch (expression) {
      case 'surprised': return { left: 'M 68 52 Q 72 45 76 52 Q 72 59 68 52', right: 'M 88 52 Q 92 45 96 52 Q 92 59 88 52' };
      case 'angry': return { left: 'M 68 51 L 76 49 L 76 55 Z', right: 'M 88 51 L 96 49 L 96 55 Z' };
      default: return { left: 'M 70 50 Q 72 48 75 50 Q 72 52 70 50', right: 'M 89 50 Q 92 48 95 50 Q 92 52 89 50' };
    }
  };

  const eyes = getEyes();

  return (
    <svg viewBox="0 0 160 200" width="160" height="200">
      {/* Hair */}
      <path d="M 55 28 Q 55 10 75 8 Q 95 6 105 15 Q 115 25 110 38 L 108 45 L 54 45 L 52 38 Q 48 30 55 28" fill="#666" />
      {/* Face */}
      <ellipse cx="82" cy="55" rx="27" ry="24" fill="#fce4c0" />
      {/* Sharp eyebrows */}
      <line x1="65" y1="46" x2="76" y2="44" stroke="#444" strokeWidth="2.5" />
      <line x1="88" y1="44" x2="99" y2="46" stroke="#444" strokeWidth="2.5" />
      {/* Eyes */}
      <path d={eyes.left} fill="#444" />
      <path d={eyes.right} fill="#444" />
      {/* Smirk/mouth */}
      {expression === 'surprised' ? (
        <path d="M 76 66 Q 82 74 88 66" fill="none" stroke="#c0392b" strokeWidth="2" />
      ) : (
        <path d="M 76 67 Q 82 70 88 66" fill="none" stroke="#c0392b" strokeWidth="2" />
      )}
      {/* Suit - Red/Maroon */}
      <path d="M 48 80 L 33 180 L 53 180 L 63 110 L 82 95 L 101 110 L 111 180 L 131 180 L 116 80 Q 102 72 82 72 Q 62 72 48 80" fill="#8b1a1a" />
      {/* Cravat */}
      <path d="M 74 78 Q 82 90 90 78 Q 86 95 82 100 Q 78 95 74 78" fill="#f0e6d0" />
      {/* Arms crossed */}
      <path d="M 45 120 Q 60 110 75 125 Q 60 130 45 120" fill="#8b1a1a" />
      <path d="M 119 120 Q 104 110 89 125 Q 104 130 119 120" fill="#8b1a1a" />
      {expression === 'surprised' && (
        <text x="110" y="35" fontSize="16" fill="#c0392b">!</text>
      )}
    </svg>
  );
}

function Witness1({ expression }: { expression: Expression }) {
  const getEyes = () => {
    switch (expression) {
      case 'surprised': return { left: 'M 68 52 Q 72 46 76 52 Q 72 58 68 52', right: 'M 88 52 Q 92 46 96 52 Q 92 58 88 52' };
      case 'sweating': return { left: 'M 69 51 Q 72 48 75 51 Q 72 54 69 51', right: 'M 89 51 Q 92 48 95 51 Q 92 54 89 51' };
      default: return { left: 'M 70 51 Q 72 49 75 51 Q 72 53 70 51', right: 'M 89 51 Q 92 49 95 51 Q 92 53 89 51' };
    }
  };

  const eyes = getEyes();

  return (
    <svg viewBox="0 0 160 200" width="160" height="200">
      {/* Hair - short brown */}
      <path d="M 58 30 Q 58 15 75 12 Q 92 10 102 18 Q 110 25 108 35 L 106 42 L 56 42 Q 54 35 58 30" fill="#5c3a1e" />
      {/* Face */}
      <ellipse cx="82" cy="55" rx="26" ry="23" fill="#fce4c0" />
      {/* Eyebrows */}
      <line x1="67" y1="45" x2="76" y2="45" stroke="#5c3a1e" strokeWidth="1.5" />
      <line x1="88" y1="45" x2="97" y2="45" stroke="#5c3a1e" strokeWidth="1.5" />
      {/* Eyes */}
      <path d={eyes.left} fill="#3a2510" />
      <path d={eyes.right} fill="#3a2510" />
      {/* Glasses */}
      <circle cx="72" cy="51" r="8" fill="none" stroke="#888" strokeWidth="1.5" />
      <circle cx="92" cy="51" r="8" fill="none" stroke="#888" strokeWidth="1.5" />
      <line x1="80" y1="51" x2="84" y2="51" stroke="#888" strokeWidth="1.5" />
      {/* Mouth */}
      {expression === 'sweating' ? (
        <path d="M 76 67 Q 82 70 88 67" fill="none" stroke="#c0392b" strokeWidth="1.5" />
      ) : expression === 'surprised' ? (
        <ellipse cx="82" cy="68" rx="4" ry="5" fill="#c0392b" />
      ) : (
        <path d="M 76 67 Q 82 70 88 67" fill="none" stroke="#c0392b" strokeWidth="1.5" />
      )}
      {/* Suit - Gray office */}
      <path d="M 50 80 L 38 180 L 56 180 L 64 110 L 82 95 L 100 110 L 108 180 L 126 180 L 114 80 Q 100 72 82 72 Q 64 72 50 80" fill="#607d8b" />
      {/* Tie */}
      <path d="M 79 80 L 82 115 L 85 80 Z" fill="#37474f" />
      {/* Collar */}
      <path d="M 70 78 L 79 80 L 82 84 L 85 80 L 94 78 L 90 72 L 74 72 Z" fill="white" />
      {/* Sweat */}
      {expression === 'sweating' && (
        <>
          <path d="M 110 38 Q 113 46 110 50 Q 107 46 110 38" fill="#5dade2">
            <animate attributeName="opacity" values="1;0.3;1" dur="0.8s" repeatCount="indefinite" />
          </path>
          <path d="M 116 45 Q 118 50 116 53 Q 114 50 116 45" fill="#5dade2">
            <animate attributeName="opacity" values="0.5;1;0.5" dur="1.2s" repeatCount="indefinite" />
          </path>
        </>
      )}
    </svg>
  );
}

function Witness2({ expression }: { expression: Expression }) {
  const getEyes = () => {
    switch (expression) {
      case 'surprised': return { left: 'M 67 50 Q 71 44 75 50 Q 71 56 67 50', right: 'M 87 50 Q 91 44 95 50 Q 91 56 87 50' };
      case 'angry': return { left: 'M 67 50 L 75 48 L 75 54 Z', right: 'M 87 50 L 95 48 L 95 54 Z' };
      default: return { left: 'M 68 50 Q 71 47 74 50 Q 71 53 68 50', right: 'M 88 50 Q 91 47 94 50 Q 91 53 88 50' };
    }
  };

  const eyes = getEyes();

  return (
    <svg viewBox="0 0 160 200" width="160" height="200">
      {/* Hair - long dark */}
      <path d="M 48 30 Q 50 8 80 5 Q 110 8 112 30 L 115 55 L 120 90 Q 110 95 100 88 L 102 60 L 106 45 L 56 45 L 60 60 L 62 88 Q 52 95 42 90 L 45 55 Z" fill="#2c1810" />
      {/* Face */}
      <ellipse cx="81" cy="53" rx="25" ry="22" fill="#fce4c0" />
      {/* Eyebrows */}
      {expression === 'angry' ? (
        <>
          <line x1="65" y1="43" x2="76" y2="46" stroke="#2c1810" strokeWidth="2" />
          <line x1="86" y1="46" x2="97" y2="43" stroke="#2c1810" strokeWidth="2" />
        </>
      ) : (
        <>
          <path d="M 66 44 Q 71 42 76 44" fill="none" stroke="#2c1810" strokeWidth="1.5" />
          <path d="M 86 44 Q 91 42 96 44" fill="none" stroke="#2c1810" strokeWidth="1.5" />
        </>
      )}
      {/* Eyes with eyelashes */}
      <path d={eyes.left} fill="#2c1810" />
      <path d={eyes.right} fill="#2c1810" />
      <line x1="66" y1="48" x2="64" y2="45" stroke="#2c1810" strokeWidth="1" />
      <line x1="86" y1="48" x2="84" y2="45" stroke="#2c1810" strokeWidth="1" />
      {/* Lips */}
      {expression === 'angry' ? (
        <path d="M 75 65 Q 81 62 87 65" fill="none" stroke="#e74c3c" strokeWidth="2" />
      ) : expression === 'surprised' ? (
        <ellipse cx="81" cy="66" rx="4" ry="4" fill="#e74c3c" />
      ) : (
        <path d="M 75 65 Q 81 68 87 65" fill="none" stroke="#e74c3c" strokeWidth="2" />
      )}
      {/* Earrings */}
      <circle cx="55" cy="55" r="2" fill="#ffd700" />
      <circle cx="107" cy="55" r="2" fill="#ffd700" />
      {/* Blazer - dark */}
      <path d="M 48 78 L 35 180 L 55 180 L 63 110 L 81 95 L 99 110 L 107 180 L 127 180 L 114 78 Q 100 70 81 70 Q 62 70 48 78" fill="#1a237e" />
      {/* Blouse */}
      <path d="M 70 75 L 76 80 L 81 85 L 86 80 L 92 75 Q 88 70 81 70 Q 74 70 70 75" fill="#e8eaf6" />
      {expression === 'surprised' && (
        <text x="108" y="30" fontSize="18" fill="#e74c3c">!</text>
      )}
    </svg>
  );
}

function Judge({ expression }: { expression: Expression }) {
  return (
    <svg viewBox="0 0 160 200" width="160" height="200">
      {/* Hair - gray balding */}
      <path d="M 58 35 Q 55 22 65 18 Q 80 12 100 18 Q 110 22 108 35 L 106 42 L 56 42 Z" fill="#aaa" />
      {/* Face */}
      <ellipse cx="82" cy="55" rx="28" ry="25" fill="#f5deb3" />
      {/* Bushy eyebrows */}
      <path d="M 64 44 Q 70 40 78 44" fill="#888" />
      <path d="M 86 44 Q 94 40 100 44" fill="#888" />
      {/* Eyes */}
      <circle cx="72" cy="50" r="3" fill="#333" />
      <circle cx="92" cy="50" r="3" fill="#333" />
      {/* Beard */}
      <path d="M 62 62 Q 65 80 82 85 Q 99 80 102 62 Q 95 72 82 75 Q 69 72 62 62" fill="#999" />
      {/* Mouth (hidden by beard, just hint) */}
      {expression === 'happy' ? (
        <path d="M 74 64 Q 82 70 90 64" fill="none" stroke="#c0392b" strokeWidth="1.5" />
      ) : expression === 'angry' ? (
        <path d="M 74 66 L 82 63 L 90 66" fill="none" stroke="#c0392b" strokeWidth="1.5" />
      ) : (
        <path d="M 76 65 Q 82 67 88 65" fill="none" stroke="#c0392b" strokeWidth="1.5" />
      )}
      {/* Robe - black */}
      <path d="M 42 85 L 30 200 L 134 200 L 122 85 Q 105 75 82 75 Q 59 75 42 85" fill="#1a1a1a" />
      {/* Robe collar */}
      <path d="M 60 82 Q 82 95 104 82 Q 100 75 82 75 Q 64 75 60 82" fill="#333" />
    </svg>
  );
}

export default function CharacterDisplay({ position, expression }: CharacterDisplayProps) {
  switch (position) {
    case 'defense':
      return <DefenseAttorney expression={expression} />;
    case 'prosecution':
      return <Prosecutor expression={expression} />;
    case 'witness': {
      // We determine which witness based on context - default to witness1
      // This will be overridden by the parent component
      return <Witness1 expression={expression} />;
    }
    case 'judge':
      return <Judge expression={expression} />;
    default:
      return null;
  }
}

export { Witness1, Witness2, DefenseAttorney, Prosecutor, Judge };
