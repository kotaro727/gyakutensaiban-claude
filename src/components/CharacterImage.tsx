import { useState } from 'react';
import type { Expression } from '../types';
import './CharacterImage.css';

// Map of character -> expression -> image module
// Vite handles these imports at build time; missing files will fail to resolve
// so we use dynamic imports with error handling instead
type CharacterType = 'defense' | 'prosecutor' | 'witness1' | 'witness2' | 'judge';

// Eagerly import all available character images using Vite's glob import
const imageModules = import.meta.glob<{ default: string }>(
  '../assets/characters/*.png',
  { eager: true }
);

function getImagePath(character: CharacterType, expression: Expression): string | null {
  // Try exact match first, then fall back to 'normal'
  const exactKey = `../assets/characters/${character}_${expression}.png`;
  if (imageModules[exactKey]) {
    return imageModules[exactKey].default;
  }
  const normalKey = `../assets/characters/${character}_normal.png`;
  if (imageModules[normalKey]) {
    return imageModules[normalKey].default;
  }
  return null;
}

interface CharacterImageProps {
  character: CharacterType;
  expression: Expression;
  fallback: React.ReactNode;
}

export default function CharacterImage({ character, expression, fallback }: CharacterImageProps) {
  const [imageError, setImageError] = useState(false);
  const imagePath = getImagePath(character, expression);

  if (!imagePath || imageError) {
    return <>{fallback}</>;
  }

  return (
    <img
      className="character-image"
      src={imagePath}
      alt={`${character} ${expression}`}
      onError={() => setImageError(true)}
      draggable={false}
    />
  );
}

export type { CharacterType };
