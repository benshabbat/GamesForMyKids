'use client';
import { useEscapeRoomStore } from './escapeRoomStore';
import { speakHebrew } from '@/lib/utils/speech/enhancedSpeechUtils';
import { ROOMS, spokenChoice } from './components/puzzleData';
import { useGameCompletion } from '@/hooks/shared/progress/useGameCompletion';
import { usePhaseGameCompletion } from '@/hooks/shared/progress/usePhaseGameCompletion';

export function useEscapeRoom() {
  const phase          = useEscapeRoomStore(s => s.phase);
  const room           = useEscapeRoomStore(s => s.room);
  const solvedIds      = useEscapeRoomStore(s => s.solvedIds);
  const revealedDigits = useEscapeRoomStore(s => s.revealedDigits);
  const activePuzzle   = useEscapeRoomStore(s => s.activePuzzle);
  const funMessage     = useEscapeRoomStore(s => s.funMessage);
  const score          = useEscapeRoomStore(s => s.score);
  const hintsUsed      = useEscapeRoomStore(s => s.hintsUsed);
  const { startGame, clickHotspot, submitAnswer, dismissOverlay, applyHint, resetGame } = useEscapeRoomStore();

  // Save once per escaped room (playing → result), the score the result card shows.
  const { saveGameResultRef } = useGameCompletion('escape-room');
  usePhaseGameCompletion(phase, saveGameResultRef, () => ({ score, level: 1 }), ['result']);

  const handleStart = (roomId: string) => {
    startGame(roomId);
    speakHebrew('בּוֹאוּ נִפְרֹץ אֶת הַחֶדֶר!', { interrupt: true });
  };

  const handleClickHotspot = (hotspotId: string) => {
    clickHotspot(hotspotId);
    const state = useEscapeRoomStore.getState();
    if (state.activePuzzle) {
      speakHebrew(state.activePuzzle.puzzle.question, { interrupt: true });
    } else if (state.funMessage) {
      speakHebrew(state.funMessage, { interrupt: true });
    }
  };

  const handleAnswer = (answer: string) => {
    const isCorrect = submitAnswer(answer);
    const state = useEscapeRoomStore.getState();
    if (isCorrect) {
      const latestDigit = state.revealedDigits[state.revealedDigits.length - 1];
      const msg = state.phase === 'result'
        ? 'פָּרַצְתָּ אֶת הַחֶדֶר! כָּל הַכָּבוֹד!'
        : `נָכוֹן! סִפְרָה ${latestDigit} הִתְגַּלְּתָה!`;
      speakHebrew(msg, { interrupt: true });
    } else {
      speakHebrew('לֹא נָכוֹן — נַסֵּה שׁוּב!', { interrupt: true });
    }
    return isCorrect;
  };

  const handleHint = () => {
    const hint = applyHint();
    if (hint) speakHebrew(`הָרֶמֶז: הַתְּשׁוּבָה הִיא לֹא ${spokenChoice(hint.match(/"(.+)"/)?.[1] ?? '')}.`, { interrupt: true });
    return hint;
  };

  const puzzleCount = room?.hotspots.filter(h => h.puzzle !== null).length ?? 0;

  return {
    phase, room, rooms: ROOMS, solvedIds, revealedDigits, activePuzzle,
    funMessage, score, hintsUsed, puzzleCount,
    handleStart, handleClickHotspot, handleAnswer, handleHint,
    dismissOverlay, resetGame,
  };
}
