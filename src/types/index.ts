export type Expression = 'normal' | 'surprised' | 'angry' | 'sweating' | 'happy' | 'thinking' | 'sad';

export type CharacterPosition = 'defense' | 'prosecution' | 'witness' | 'judge';

export interface Character {
  id: string;
  name: string;
  position: CharacterPosition;
}

export interface Evidence {
  id: string;
  name: string;
  description: string;
  icon: string; // emoji for simplicity
}

export interface TestimonyLine {
  text: string;
  pressText: string; // text shown when pressed
  contradictionEvidenceId: string | null; // evidence that contradicts this line
  onContradiction?: string; // dialog when correct evidence is presented
}

export interface Testimony {
  id: string;
  title: string;
  witnessId: string;
  lines: TestimonyLine[];
}

export type Phase =
  | 'title'
  | 'intro'
  | 'testimony'
  | 'cross_examination'
  | 'pressing'
  | 'presenting_evidence'
  | 'objection_success'
  | 'objection_fail'
  | 'penalty'
  | 'game_over'
  | 'verdict_not_guilty'
  | 'verdict_guilty';

export interface DialogEntry {
  speaker: string;
  text: string;
  expression?: Expression;
  characterPosition?: CharacterPosition;
  shake?: boolean;
}

export interface GameState {
  phase: Phase;
  currentTestimonyIndex: number;
  currentLineIndex: number;
  penaltyCount: number;
  maxPenalty: number;
  dialogQueue: DialogEntry[];
  currentDialogIndex: number;
  showEvidenceMenu: boolean;
  completedTestimonies: string[];
  isAutoAdvancing: boolean;
}

export type GameAction =
  | { type: 'START_GAME' }
  | { type: 'ADVANCE_DIALOG' }
  | { type: 'START_TESTIMONY'; testimonyIndex: number }
  | { type: 'START_CROSS_EXAMINATION' }
  | { type: 'NEXT_LINE' }
  | { type: 'PREV_LINE' }
  | { type: 'PRESS' }
  | { type: 'PRESENT_EVIDENCE'; evidenceId: string }
  | { type: 'TOGGLE_EVIDENCE_MENU' }
  | { type: 'CLOSE_EVIDENCE_MENU' }
  | { type: 'OBJECTION_SUCCESS_DONE' }
  | { type: 'OBJECTION_FAIL_DONE' }
  | { type: 'SET_DIALOG_QUEUE'; dialogs: DialogEntry[] }
  | { type: 'NEXT_TESTIMONY_OR_VERDICT' }
  | { type: 'GAME_OVER' }
  | { type: 'RESTART' };
