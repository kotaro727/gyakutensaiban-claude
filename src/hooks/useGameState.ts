import { useReducer, useCallback } from 'react';
import type { GameState, GameAction, DialogEntry } from '../types';
import {
  testimonies,
  introDialogs,
  testimonyIntroDialogs,
  objectionSuccessDialogs,
  verdictDialogs,
  gameOverDialogs,
} from '../data/scenario';

const initialState: GameState = {
  phase: 'title',
  currentTestimonyIndex: 0,
  currentLineIndex: 0,
  penaltyCount: 0,
  maxPenalty: 5,
  dialogQueue: [],
  currentDialogIndex: 0,
  showEvidenceMenu: false,
  completedTestimonies: [],
  isAutoAdvancing: false,
};

function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'START_GAME':
      return {
        ...state,
        phase: 'intro',
        dialogQueue: introDialogs,
        currentDialogIndex: 0,
      };

    case 'ADVANCE_DIALOG': {
      const nextIndex = state.currentDialogIndex + 1;
      if (nextIndex < state.dialogQueue.length) {
        return { ...state, currentDialogIndex: nextIndex };
      }
      // Dialog queue exhausted - transition based on phase
      switch (state.phase) {
        case 'intro':
          return {
            ...state,
            phase: 'testimony',
            dialogQueue: testimonyIntroDialogs[0],
            currentDialogIndex: 0,
            currentTestimonyIndex: 0,
          };
        case 'testimony': {
          const testimony = testimonies[state.currentTestimonyIndex];
          const testimonyDialogs: DialogEntry[] = testimony.lines.map((line) => ({
            speaker:
              testimony.witnessId === 'witness1'
                ? '高木 信二'
                : '松田 美咲',
            text: line.text,
            expression: 'normal' as const,
            characterPosition: 'witness' as const,
          }));
          return {
            ...state,
            phase: 'cross_examination',
            dialogQueue: testimonyDialogs,
            currentDialogIndex: 0,
            currentLineIndex: 0,
          };
        }
        case 'pressing': {
          const pressTestimony = testimonies[state.currentTestimonyIndex];
          const pressWitnessName =
            pressTestimony.witnessId === 'witness1' ? '高木 信二' : '松田 美咲';
          const restoredDialogs: DialogEntry[] = pressTestimony.lines.map((line) => ({
            speaker: pressWitnessName,
            text: line.text,
            expression: 'normal' as const,
            characterPosition: 'witness' as const,
          }));
          return {
            ...state,
            phase: 'cross_examination',
            dialogQueue: restoredDialogs,
            currentDialogIndex: state.currentLineIndex,
          };
        }
        case 'objection_success': {
          const newCompleted = [
            ...state.completedTestimonies,
            testimonies[state.currentTestimonyIndex].id,
          ];
          const nextTestimonyIndex = state.currentTestimonyIndex + 1;
          if (nextTestimonyIndex >= testimonies.length) {
            return {
              ...state,
              phase: 'verdict_not_guilty',
              dialogQueue: verdictDialogs,
              currentDialogIndex: 0,
              completedTestimonies: newCompleted,
            };
          }
          return {
            ...state,
            phase: 'testimony',
            dialogQueue: testimonyIntroDialogs[nextTestimonyIndex],
            currentDialogIndex: 0,
            currentTestimonyIndex: nextTestimonyIndex,
            currentLineIndex: 0,
            completedTestimonies: newCompleted,
          };
        }
        case 'objection_fail': {
          const failTestimony = testimonies[state.currentTestimonyIndex];
          const failWitnessName =
            failTestimony.witnessId === 'witness1' ? '高木 信二' : '松田 美咲';
          const failRestoredDialogs: DialogEntry[] = failTestimony.lines.map((line) => ({
            speaker: failWitnessName,
            text: line.text,
            expression: 'normal' as const,
            characterPosition: 'witness' as const,
          }));
          return {
            ...state,
            phase: 'cross_examination',
            dialogQueue: failRestoredDialogs,
            currentDialogIndex: state.currentLineIndex,
          };
        }
        case 'verdict_not_guilty':
          return state; // Stay on verdict screen
        case 'verdict_guilty':
        case 'game_over':
          return state;
        default:
          return state;
      }
    }

    case 'START_CROSS_EXAMINATION': {
      const testimony = testimonies[state.currentTestimonyIndex];
      const testimonyDialogs: DialogEntry[] = testimony.lines.map((line) => ({
        speaker:
          testimony.witnessId === 'witness1' ? '高木 信二' : '松田 美咲',
        text: line.text,
        expression: 'normal' as const,
        characterPosition: 'witness' as const,
      }));
      return {
        ...state,
        phase: 'cross_examination',
        dialogQueue: testimonyDialogs,
        currentDialogIndex: 0,
        currentLineIndex: 0,
      };
    }

    case 'NEXT_LINE': {
      const testimony = testimonies[state.currentTestimonyIndex];
      const nextLine = state.currentLineIndex + 1;
      if (nextLine >= testimony.lines.length) {
        // Loop back to first line
        return {
          ...state,
          currentLineIndex: 0,
          currentDialogIndex: 0,
        };
      }
      return {
        ...state,
        currentLineIndex: nextLine,
        currentDialogIndex: nextLine,
      };
    }

    case 'PREV_LINE': {
      const prevLine = state.currentLineIndex - 1;
      if (prevLine < 0) {
        const testimony = testimonies[state.currentTestimonyIndex];
        return {
          ...state,
          currentLineIndex: testimony.lines.length - 1,
          currentDialogIndex: testimony.lines.length - 1,
        };
      }
      return {
        ...state,
        currentLineIndex: prevLine,
        currentDialogIndex: prevLine,
      };
    }

    case 'PRESS': {
      const testimony = testimonies[state.currentTestimonyIndex];
      const line = testimony.lines[state.currentLineIndex];
      const witnessName =
        testimony.witnessId === 'witness1' ? '高木 信二' : '松田 美咲';
      const pressDialogs: DialogEntry[] = [
        {
          speaker: '成歩堂 龍一',
          text: '待ってください！もう少し詳しく聞かせてください！',
          expression: 'angry',
          characterPosition: 'defense',
        },
        {
          speaker: witnessName,
          text: line.pressText,
          expression: 'sweating',
          characterPosition: 'witness',
        },
      ];
      return {
        ...state,
        phase: 'pressing',
        dialogQueue: pressDialogs,
        currentDialogIndex: 0,
      };
    }

    case 'PRESENT_EVIDENCE': {
      const testimony = testimonies[state.currentTestimonyIndex];
      const line = testimony.lines[state.currentLineIndex];

      if (
        line.contradictionEvidenceId &&
        action.evidenceId === line.contradictionEvidenceId
      ) {
        // Correct evidence!
        const successDialogs =
          objectionSuccessDialogs[state.currentTestimonyIndex];
        return {
          ...state,
          phase: 'objection_success',
          dialogQueue: successDialogs,
          currentDialogIndex: 0,
          showEvidenceMenu: false,
        };
      } else {
        // Wrong evidence
        const newPenalty = state.penaltyCount + 1;
        if (newPenalty >= state.maxPenalty) {
          return {
            ...state,
            phase: 'game_over',
            penaltyCount: newPenalty,
            dialogQueue: gameOverDialogs,
            currentDialogIndex: 0,
            showEvidenceMenu: false,
          };
        }
        const failDialogs: DialogEntry[] = [
          {
            speaker: '裁判長',
            text: 'その証拠品はこの証言と関係がないようですが…',
            expression: 'angry',
            characterPosition: 'judge',
          },
          {
            speaker: '成歩堂 龍一',
            text: '（しまった…間違えた！）',
            expression: 'sweating',
            characterPosition: 'defense',
          },
        ];
        return {
          ...state,
          phase: 'objection_fail',
          penaltyCount: newPenalty,
          dialogQueue: failDialogs,
          currentDialogIndex: 0,
          showEvidenceMenu: false,
        };
      }
    }

    case 'TOGGLE_EVIDENCE_MENU':
      return { ...state, showEvidenceMenu: !state.showEvidenceMenu };

    case 'CLOSE_EVIDENCE_MENU':
      return { ...state, showEvidenceMenu: false };

    case 'RESTART':
      return { ...initialState };

    default:
      return state;
  }
}

export function useGameState() {
  const [state, dispatch] = useReducer(gameReducer, initialState);

  const startGame = useCallback(() => dispatch({ type: 'START_GAME' }), []);
  const advanceDialog = useCallback(
    () => dispatch({ type: 'ADVANCE_DIALOG' }),
    []
  );
  const nextLine = useCallback(() => dispatch({ type: 'NEXT_LINE' }), []);
  const prevLine = useCallback(() => dispatch({ type: 'PREV_LINE' }), []);
  const press = useCallback(() => dispatch({ type: 'PRESS' }), []);
  const presentEvidence = useCallback(
    (evidenceId: string) => dispatch({ type: 'PRESENT_EVIDENCE', evidenceId }),
    []
  );
  const toggleEvidenceMenu = useCallback(
    () => dispatch({ type: 'TOGGLE_EVIDENCE_MENU' }),
    []
  );
  const closeEvidenceMenu = useCallback(
    () => dispatch({ type: 'CLOSE_EVIDENCE_MENU' }),
    []
  );
  const restart = useCallback(() => dispatch({ type: 'RESTART' }), []);

  return {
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
  };
}
