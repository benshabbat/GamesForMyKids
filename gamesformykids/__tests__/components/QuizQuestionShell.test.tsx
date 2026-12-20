// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, cleanup, screen, fireEvent, act } from '@testing-library/react';

const { speakMock, cancelMock } = vi.hoisted(() => ({
  speakMock: vi.fn(async () => true),
  cancelMock: vi.fn(),
}));
vi.mock('@/lib/utils/speech/speaker', () => ({ speakHebrew: speakMock, cancelSpeech: cancelMock }));

import { QuizQuestionShell } from '@/components/game/quiz/QuizQuestionShell';
import { useQuizGameStore } from '@/lib/stores/quizGameStore';

const REPLAY = { name: 'השמע את השאלה שוב' };

function Shell({ speakText }: { speakText?: string }) {
  return (
    <QuizQuestionShell theme="amber" choices={['שמח', 'עצוב']} correctLabel="שמח" onSelect={() => {}} speakText={speakText}>
      <p>שאלה</p>
    </QuizQuestionShell>
  );
}

/** Past the short delay before a question is read. */
const passDelay = () => act(() => { vi.advanceTimersByTime(400); });

beforeEach(() => {
  vi.useFakeTimers();
  speakMock.mockClear();
  cancelMock.mockClear();
  useQuizGameStore.getState().startQuiz('emotions', 3);
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  useQuizGameStore.getState().goToMenu();
});

describe('QuizQuestionShell — question read aloud', () => {
  it('reads the question once shortly after it appears', () => {
    render(<Shell speakText="קיבלת מתנה. מה הרגש?" />);
    expect(speakMock).not.toHaveBeenCalled();
    passDelay();
    expect(speakMock).toHaveBeenCalledTimes(1);
    expect(speakMock).toHaveBeenCalledWith('קיבלת מתנה. מה הרגש?', { interrupt: true });
    passDelay();
    expect(speakMock).toHaveBeenCalledTimes(1);
  });

  it('reads the next question when the question changes', () => {
    const { rerender } = render(<Shell speakText="שאלה ראשונה?" />);
    passDelay();
    rerender(<Shell speakText="שאלה שנייה?" />);
    passDelay();
    expect(speakMock).toHaveBeenCalledTimes(2);
    expect(speakMock).toHaveBeenLastCalledWith('שאלה שנייה?', { interrupt: true });
  });

  it('reads again on the next question even when its text is the same', () => {
    render(<Shell speakText="כמה יש בסך הכול?" />);
    passDelay();
    act(() => { useQuizGameStore.setState({ index: 1 }); });
    passDelay();
    expect(speakMock).toHaveBeenCalledTimes(2);
  });

  it('does not read a question that was left before the delay ran out', () => {
    const { unmount } = render(<Shell speakText="שאלה?" />);
    unmount();
    passDelay();
    expect(speakMock).not.toHaveBeenCalled();
  });

  it('stops reading when the question screen goes away', () => {
    const { unmount } = render(<Shell speakText="שאלה?" />);
    passDelay();
    unmount();
    expect(cancelMock).toHaveBeenCalled();
  });

  it('reads the question again from the replay button', () => {
    render(<Shell speakText="מה ההפך של גדול?" />);
    passDelay();
    const replay = screen.getByRole('button', REPLAY);
    expect(replay.textContent).toContain('שמע שוב');
    fireEvent.click(replay);
    expect(speakMock).toHaveBeenCalledTimes(2);
    expect(speakMock).toHaveBeenLastCalledWith('מה ההפך של גדול?', { interrupt: true });
  });

  it('turns the replay button off once an answer is picked', () => {
    render(<Shell speakText="מה ההפך של גדול?" />);
    expect((screen.getByRole('button', REPLAY) as HTMLButtonElement).disabled).toBe(false);
    act(() => { useQuizGameStore.getState().selectAnswer('שמח', true); });
    expect((screen.getByRole('button', REPLAY) as HTMLButtonElement).disabled).toBe(true);
  });

  it('reads nothing and shows no replay button without speakText', () => {
    const { unmount } = render(<Shell />);
    passDelay();
    expect(speakMock).not.toHaveBeenCalled();
    expect(screen.queryByRole('button', REPLAY)).toBeNull();
    unmount();
    expect(cancelMock).not.toHaveBeenCalled();
  });
});
