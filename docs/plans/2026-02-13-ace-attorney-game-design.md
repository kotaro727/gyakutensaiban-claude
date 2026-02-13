# Ace Attorney Style Court Game - Design Document

## Overview
React + TypeScript (Vite) で逆転裁判風の法廷ゲームを作成する。
法廷パートに集中し、SVGベースのアニメ風キャラクターで演出する。

## Tech Stack
- Vite + React + TypeScript
- CSS Modules for styling
- useReducer + Context for state management
- CSS Transitions + keyframe animations
- Web Audio API for sound

## Game Flow
1. Title Screen → Start Game
2. Court Part: Witness testimony → Player chooses "Cross-Examine" or "Objection!"
3. Cross-Examine Mode: Review testimony line by line, "Press" for details
4. Present Evidence Mode: Present evidence against contradicting testimony
5. Correct/Incorrect branching → Penalty gauge management
6. Ending (Guilty/Not Guilty verdict)

## Components
- CourtRoom — Overall court layout
- DialogBox — Text display with typewriter effect
- CharacterDisplay — SVG character display + expression switching
- EvidenceMenu — Evidence list menu
- PenaltyGauge — Penalty (life) display
- ObjectionBanner — "Objection!" animation

## Characters (SVG)
- Defense Attorney (protagonist) — Blue suit, pointing pose
- Prosecutor — Red suit, arms crossed
- Witness — Case-specific character
- Judge — Beard, dignified expression

## Scenario
- Case: Poisoning at office building
- Defendant: Victim's colleague
- True culprit: Another person (revealed through testimony contradictions)
- Evidence: 4-5 items (coffee cup, security camera footage, etc.)
- Testimonies: ~3 sets (each with contradiction points)

## Animations
- "Objection!" text animation across screen
- Typewriter text display
- Character expression changes (normal/surprised/angry/sweating)
- Screen shake (impact scenes)
- BGM/SE via Web Audio API
