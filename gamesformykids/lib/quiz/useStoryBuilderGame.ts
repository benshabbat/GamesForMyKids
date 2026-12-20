'use client';
import { useState, useCallback, useMemo, useRef } from 'react';
import { useQuizGameStore } from '@/lib/stores/quizGameStore';
import { STORY_TEMPLATES, buildSpokenStory, type StoryTemplate, type Blank } from './data/storyBuilderData';
import { useQuizStoreReset } from '@/lib/quiz/useQuizSession';
import { shuffle } from '@/lib/utils';

// The next blank's words appear under the child's finger right after a pick:
// a tap this soon after is the second half of a double tap, not a choice.
const TAP_GUARD_MS = 400;

export function useStoryBuilderGame() {
  useQuizStoreReset('story-builder');
  const phase    = useQuizGameStore(s => s.phase);
  const index    = useQuizGameStore(s => s.index);
  const { startQuiz, selectAnswer, nextQuestion } = useQuizGameStore();

  const [stories] = useState(() => shuffle([...STORY_TEMPLATES]));
  const [storyOffset, setStoryOffset] = useState(0);
  const [filledWords, setFilledWords] = useState<string[]>([]);
  const lockedUntilRef = useRef(0);

  const story: StoryTemplate = stories[storyOffset % stories.length]!;
  const blanks: Blank[] = story.blanks;
  const currentBlank: Blank | null = blanks[index] ?? null;

  const startGame = useCallback(() => {
    lockedUntilRef.current = 0;
    setFilledWords([]);
    startQuiz('story-builder', blanks.length);
  }, [startQuiz, blanks.length]);

  const selectWord = useCallback((word: string) => {
    const now = Date.now();
    if (now < lockedUntilRef.current) return;
    lockedUntilRef.current = now + TAP_GUARD_MS;
    setFilledWords(prev => [...prev, word]);
    selectAnswer(word, true);
    nextQuestion();
  }, [selectAnswer, nextQuestion]);

  const restart = useCallback(() => {
    lockedUntilRef.current = 0;
    setStoryOffset(prev => prev + 1);
    setFilledWords([]);
    // startGame will pick up the new story on next render via storyOffset
    // We need a fresh story's blank count — derive it here
    const nextStory = stories[(storyOffset + 1) % stories.length]!;
    startQuiz('story-builder', nextStory.blanks.length);
  }, [stories, storyOffset, startQuiz]);

  const completedStory: string | null = useMemo(() => {
    if (filledWords.length < blanks.length) return null;
    return story.segments.reduce((acc, seg, i) => acc + seg + (filledWords[i] ?? ''), '');
  }, [story, filledWords, blanks.length]);

  const spokenStory: string | null = useMemo(
    () => (completedStory === null ? null : buildSpokenStory(story, filledWords)),
    [completedStory, story, filledWords],
  );

  return { phase, story, currentBlank, currentBlankIdx: index, filledWords, completedStory, spokenStory, startGame, selectWord, restart };
}
