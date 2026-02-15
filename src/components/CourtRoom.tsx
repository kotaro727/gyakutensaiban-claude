import { useState, useEffect, useCallback } from 'react';
import { useGameState } from '../hooks/useGameState';
import { useSoundEffects } from '../hooks/useSoundEffects';
import { testimonies, evidence } from '../data/scenario';
import { Witness1, Witness2, DefenseAttorney, Prosecutor, Judge } from './CharacterDisplay';
import CharacterImage from './CharacterImage';
import type { CharacterType } from './CharacterImage';
import DialogBox from './DialogBox';
import EvidenceMenu from './EvidenceMenu';
import PenaltyGauge from './PenaltyGauge';
import CrossExaminationControls from './CrossExaminationControls';
import ObjectionBanner from './ObjectionBanner';
import TitleScreen from './TitleScreen';
import type { Expression, CharacterPosition } from '../types';
import './CourtRoom.css';

// Load background images via Vite glob (supports both .jpg and .png)
const bgModules = import.meta.glob<{ default: string }>(
  '../assets/backgrounds/bg_*.{jpg,png,webp}',
  { eager: true }
);

function getBackgroundImage(position: CharacterPosition): string | null {
  const positionMap: Record<CharacterPosition, string> = {
    defense: 'bg_defense',
    prosecution: 'bg_prosecution',
    witness: 'bg_witness',
    judge: 'bg_judge',
  };
  const baseName = positionMap[position];
  // Search for any matching extension
  for (const [key, mod] of Object.entries(bgModules)) {
    if (key.includes(baseName)) {
      return mod.default;
    }
  }
  return null;
}

export default function CourtRoom() {
  const {
    state,
    startGame,
    advanceDialog,
    nextLine,
    prevLine,
    press,
    presentEvidence,
    toggleEvidenceMenu,
    closeEvidenceMenu,
    restart,
  } = useGameState();

  const { playSound } = useSoundEffects();
  const [showObjection, setShowObjection] = useState(false);
  const [objectionType, setObjectionType] = useState<'objection' | 'hold_it' | 'take_that'>('objection');
  const [shaking, setShaking] = useState(false);
  const [evidenceMode, setEvidenceMode] = useState<'view' | 'present'>('view');
  const [pendingEvidenceId, setPendingEvidenceId] = useState<string | null>(null);

  const currentDialog = state.dialogQueue[state.currentDialogIndex];

  // Screen shake effect
  useEffect(() => {
    if (currentDialog?.shake) {
      setShaking(true);
      const timer = setTimeout(() => setShaking(false), 500);
      return () => clearTimeout(timer);
    }
  }, [currentDialog, state.currentDialogIndex]);

  // Play sounds on phase change
  useEffect(() => {
    if (state.phase === 'objection_success') {
      playSound('objection_success');
    } else if (state.phase === 'objection_fail' || state.phase === 'penalty') {
      playSound('penalty');
    } else if (state.phase === 'game_over') {
      playSound('wrong');
    }
  }, [state.phase, playSound]);

  const handlePresent = useCallback(() => {
    setEvidenceMode('present');
    setObjectionType('take_that');
    setShowObjection(true);
  }, []);

  const handleViewEvidence = useCallback(() => {
    setEvidenceMode('view');
    toggleEvidenceMenu();
  }, [toggleEvidenceMenu]);

  const handlePress = useCallback(() => {
    setObjectionType('hold_it');
    setShowObjection(true);
  }, []);

  const handleObjectionComplete = useCallback(() => {
    setShowObjection(false);
    if (pendingEvidenceId) {
      // "異議あり！" banner finished — now present the correct evidence
      presentEvidence(pendingEvidenceId);
      setPendingEvidenceId(null);
    } else if (objectionType === 'hold_it') {
      press();
    } else if (objectionType === 'take_that') {
      setEvidenceMode('present');
      toggleEvidenceMenu();
    }
  }, [objectionType, press, toggleEvidenceMenu, pendingEvidenceId, presentEvidence]);

  const handleEvidenceSelect = useCallback(
    (evidenceId: string) => {
      // Check if this is the correct evidence for the current line
      const testimony = testimonies[state.currentTestimonyIndex];
      const line = testimony?.lines[state.currentLineIndex];
      const isCorrect = line?.contradictionEvidenceId === evidenceId;

      if (isCorrect) {
        // Correct! Show "異議あり！" banner first, then present
        setPendingEvidenceId(evidenceId);
        closeEvidenceMenu();
        setObjectionType('objection');
        setShowObjection(true);
      } else {
        // Wrong - submit immediately (penalty)
        presentEvidence(evidenceId);
      }
    },
    [presentEvidence, closeEvidenceMenu, state.currentTestimonyIndex, state.currentLineIndex]
  );

  // Title screen
  if (state.phase === 'title') {
    return <TitleScreen onStart={startGame} />;
  }

  // Determine which character to show
  const characterPosition: CharacterPosition = currentDialog?.characterPosition || 'defense';
  const expression: Expression = currentDialog?.expression || 'normal';

  // Determine which witness to show
  const currentTestimony = testimonies[state.currentTestimonyIndex];
  const isWitness2 = currentTestimony?.witnessId === 'witness2';

  // Map position to CharacterImage character type
  const getCharacterType = (): CharacterType => {
    switch (characterPosition) {
      case 'defense': return 'defense';
      case 'prosecution': return 'prosecutor';
      case 'witness': return isWitness2 ? 'witness2' : 'witness1';
      case 'judge': return 'judge';
    }
  };

  const getSvgFallback = () => {
    switch (characterPosition) {
      case 'defense':
        return <DefenseAttorney expression={expression} />;
      case 'prosecution':
        return <Prosecutor expression={expression} />;
      case 'witness':
        return isWitness2 ? <Witness2 expression={expression} /> : <Witness1 expression={expression} />;
      case 'judge':
        return <Judge expression={expression} />;
    }
  };

  const renderCharacter = () => (
    <CharacterImage
      character={getCharacterType()}
      expression={expression}
      fallback={getSvgFallback()}
    />
  );

  // Background based on character position
  const getBgClass = () => {
    switch (characterPosition) {
      case 'defense': return 'bg-defense';
      case 'prosecution': return 'bg-prosecution';
      case 'witness': return 'bg-witness';
      case 'judge': return 'bg-judge';
      default: return 'bg-defense';
    }
  };

  const bgImage = getBackgroundImage(characterPosition);
  const bgStyle = bgImage ? { backgroundImage: `url(${bgImage})` } : undefined;

  const isEnding = state.phase === 'verdict_not_guilty' || state.phase === 'verdict_guilty' || state.phase === 'game_over';
  const lastDialog = state.currentDialogIndex >= state.dialogQueue.length - 1;

  return (
    <div className={`courtroom ${shaking ? 'screen-shake' : ''}`}>
      {/* Background */}
      <div
        className={`courtroom-bg ${getBgClass()}${bgImage ? ' has-bg-image' : ''}`}
        style={bgStyle}
      />

      {/* Penalty Gauge */}
      <PenaltyGauge current={state.penaltyCount} max={state.maxPenalty} />

      {/* Testimony title */}
      {state.phase === 'cross_examination' && currentTestimony && (
        <div className="testimony-title">
          〜 尋問中 〜 {currentTestimony.title}
        </div>
      )}

      {/* Character Display */}
      <div className="character-area">
        {renderCharacter()}
      </div>

      {/* Cross Examination Controls */}
      {state.phase === 'cross_examination' && (
        <CrossExaminationControls
          onPress={handlePress}
          onPresent={handlePresent}
          onNext={nextLine}
          onPrev={prevLine}
        />
      )}

      {/* Dialog Box */}
      {currentDialog && (
        <DialogBox
          speaker={currentDialog.speaker}
          text={currentDialog.text}
          onAdvance={() => {
            if (isEnding && lastDialog) {
              // Don't auto advance past last dialog in ending
              return;
            }
            if (state.phase === 'cross_examination') {
              // In cross examination, clicking dialog does nothing (use buttons)
              return;
            }
            advanceDialog();
          }}
          showContinueIndicator={
            state.phase !== 'cross_examination' && !(isEnding && lastDialog)
          }
        />
      )}

      {/* Ending buttons */}
      {isEnding && lastDialog && (
        <div className="ending-overlay">
          <div className="ending-result">
            {state.phase === 'verdict_not_guilty' ? (
              <span className="verdict-not-guilty">無罪</span>
            ) : (
              <span className="verdict-guilty">有罪</span>
            )}
          </div>
          <button className="restart-btn" onClick={restart}>
            タイトルに戻る
          </button>
        </div>
      )}

      {/* Evidence View Button (always visible) */}
      {!isEnding && (
        <button className="evidence-view-btn" onClick={handleViewEvidence}>
          証拠品
        </button>
      )}

      {/* Evidence Menu */}
      {state.showEvidenceMenu && (
        <EvidenceMenu
          evidence={evidence}
          onSelect={evidenceMode === 'present' ? handleEvidenceSelect : undefined}
          onClose={closeEvidenceMenu}
          mode={evidenceMode}
        />
      )}

      {/* Objection Banner */}
      {showObjection && (
        <ObjectionBanner
          type={objectionType}
          onComplete={handleObjectionComplete}
          dramatic={pendingEvidenceId !== null}
        />
      )}
    </div>
  );
}
