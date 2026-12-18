'use client';

import { Suspense } from 'react';
import dynamic from 'next/dynamic';
import type { ComponentType } from 'react';
import { GameShellFallback } from '@/components/game/GameShell';
import type { CustomGameId } from './gamePageConstants';

// One entry per CUSTOM_GAME_IDS id — the Record type makes a missing or extra entry a type error.
const GAME_CLIENTS: Record<CustomGameId, ComponentType> = {
  arithmetic:        dynamic(() => import('../arithmetic/ArithmeticGameClient'),              { ssr: false, loading: GameShellFallback }),
  'balloon-pop':     dynamic(() => import('../balloon-pop/BalloonPopClient'),                 { ssr: false, loading: GameShellFallback }),
  'brick-breaker':   dynamic(() => import('../brick-breaker/BrickBreakerClient'),             { ssr: false, loading: GameShellFallback }),
  bubbles:           dynamic(() => import('../bubbles/components/BubbleGame'),                         { ssr: false, loading: GameShellFallback }),
  building:          dynamic(() => import('../building/BuildingGameClient'),                   { ssr: false, loading: GameShellFallback }),
  'catch-fruit':     dynamic(() => import('../catch-fruit/CatchFruitClient'),                 { ssr: false, loading: GameShellFallback }),
  checkers:          dynamic(() => import('../checkers/DamkaClient'),                          { ssr: false, loading: GameShellFallback }),
  chess:             dynamic(() => import('../chess/ChessClient'),                             { ssr: false, loading: GameShellFallback }),
  'color-tap':       dynamic(() => import('../color-tap/ColorTapClient'),                     { ssr: false, loading: GameShellFallback }),
  coloring:          dynamic(() => import('../coloring/ColoringGameClient')),
  'dino-runner':     dynamic(() => import('../dino-runner/DinoRunnerClient'),                 { ssr: false, loading: GameShellFallback }),
  'dot-to-dot':      dynamic(() => import('../dot-to-dot/DotToDotClient'),                   { ssr: false, loading: GameShellFallback }),
  drawing:           dynamic(() => import('../drawing/components/DrawingGameClient'),          { ssr: false, loading: GameShellFallback }),
  'emoji-math':      dynamic(() => import('../emoji-math/EmojiMathClient'),                   { ssr: false, loading: GameShellFallback }),
  'flappy-bird':     dynamic(() => import('../flappy-bird/FlappyBirdClient'),                 { ssr: false, loading: GameShellFallback }),
  frogger:           dynamic(() => import('../frogger/FroggerClient'),                        { ssr: false, loading: GameShellFallback }),
  'hebrew-letters':  dynamic(() => import('../hebrew-letters/components/hub/HebrewLettersHub'),        { ssr: false, loading: GameShellFallback }),
  jumper:            dynamic(() => import('../jumper/JumperClient'),                           { ssr: false, loading: GameShellFallback }),
  'math-race':       dynamic(() => import('../math-race/MathRaceClient'),                     { ssr: false, loading: GameShellFallback }),
  memory:            dynamic(() => import('../memory/MemoryClient'),                           { ssr: false, loading: GameShellFallback }),
  'meteor-dodge':    dynamic(() => import('../meteor-dodge/MeteorDodgeClient'),               { ssr: false, loading: GameShellFallback }),
  multiplication:    dynamic(() => import('../multiplication/MultiplicationGameClient')),
  'number-bubbles':  dynamic(() => import('../number-bubbles/NumberBubblesClient')),
  pong:              dynamic(() => import('../pong/PongClient'),                               { ssr: false, loading: GameShellFallback }),
  puzzles:           dynamic(() => import('../puzzles/PuzzlesClient'),                         { ssr: false, loading: GameShellFallback }),
  reflex:            dynamic(() => import('../reflex/ReflexGameClient'),                       { ssr: false, loading: GameShellFallback }),
  'shesh-besh':      dynamic(() => import('../shesh-besh/SheshBeshClient'),                   { ssr: false, loading: GameShellFallback }),
  simon:             dynamic(() => import('../simon/SimonClient'),                             { ssr: false, loading: GameShellFallback }),
  snake:             dynamic(() => import('../snake/SnakeClient'),                             { ssr: false, loading: GameShellFallback }),
  'space-defender':  dynamic(() => import('../space-defender/SpaceDefenderClient'),           { ssr: false, loading: GameShellFallback }),
  stack:             dynamic(() => import('../stack/StackClient'),                             { ssr: false, loading: GameShellFallback }),
  taki:              dynamic(() => import('../taki/TakiClient'),                               { ssr: false, loading: GameShellFallback }),
  tetris:            dynamic(() => import('../tetris/components/TetrisGame'),                  { ssr: false, loading: GameShellFallback }),
  'true-false':      dynamic(() => import('../true-false/TrueFalseClient')),
  tzedakah:          dynamic(() => import('../tzedakah/CharityCoinGame'),                               { ssr: false, loading: GameShellFallback }),
  'whack-a-mole':    dynamic(() => import('../whack-a-mole/WhackAMoleClient'),               { ssr: false, loading: GameShellFallback }),
  'word-builder':    dynamic(() => import('../word-builder/WordBuilderGameClient')),
  'word-scramble':   dynamic(() => import('../word-scramble/WordScrambleClient')),
  'maze':             dynamic(() => import('../maze/MazeClient'),                                 { ssr: false, loading: GameShellFallback }),
  'letter-defender':  dynamic(() => import('../letter-defender/LetterDefenderClient'),           { ssr: false, loading: GameShellFallback }),
  'puppet-story':     dynamic(() => import('../puppet-story/PuppetClient'),                      { ssr: false, loading: GameShellFallback }),
  'number-slide':     dynamic(() => import('../number-slide/NumberSlideClient'),                  { ssr: false, loading: GameShellFallback }),
  'snakes-ladders':   dynamic(() => import('../snakes-ladders/SnakesLaddersClient'),              { ssr: false, loading: GameShellFallback }),
  'escape-room':      dynamic(() => import('../escape-room/EscapeRoomClient'),                    { ssr: false, loading: GameShellFallback }),
  'robot-coder':      dynamic(() => import('../robot-coder/RobotCoderClient'),                    { ssr: false, loading: GameShellFallback }),
  'find-in-scene':    dynamic(() => import('../find-in-scene/FindInSceneClient'),                  { ssr: false, loading: GameShellFallback }),
  'hangman':           dynamic(() => import('../hangman/HangmanClient'),                             { ssr: false, loading: GameShellFallback }),
  'choose-adventure':  dynamic(() => import('../choose-adventure/ChooseAdventureClient'),            { ssr: false, loading: GameShellFallback }),
  'picture-dictionary':  dynamic(() => import('../picture-dictionary/PictureDictionaryClient'),        { ssr: false, loading: GameShellFallback }),

  'word-search':       dynamic(() => import('../word-search/WordSearchClient'),                      { ssr: false, loading: GameShellFallback }),

  'israel-map':        dynamic(() => import('../israel-map/IsraelMapClient'),                        { ssr: false, loading: GameShellFallback }),

  'kids-songs':        dynamic(() => import('../kids-songs/KidsSongsClient'),                        { ssr: false, loading: GameShellFallback }),
  'melody-maker':        dynamic(() => import('../melody-maker/MelodyMakerClient'),                    { ssr: false, loading: GameShellFallback }),
  'kids-encyclopedia': dynamic(() => import('../kids-encyclopedia/EncyclopediaClient'),              { ssr: false, loading: GameShellFallback }),
  'age-calculator':    dynamic(() => import('../age-calculator/AgeCalculatorClient'),                { ssr: false, loading: GameShellFallback }),
  'craft-guide':       dynamic(() => import('../craft-guide/CraftGuideClient'),                      { ssr: false, loading: GameShellFallback }),
  'jokes-browser':     dynamic(() => import('../jokes-browser/JokesBrowserClient'),                  { ssr: false, loading: GameShellFallback }),
  'word-maze':         dynamic(() => import('../word-maze/WordMazeClient'),                          { ssr: false, loading: GameShellFallback }),
  'avatar-maker':      dynamic(() => import('../avatar-maker/AvatarMakerClient'),                   { ssr: false, loading: GameShellFallback }),
  'spinner':           dynamic(() => import('../spinner/SpinnerClient'),                            { ssr: false, loading: GameShellFallback }),
  'team-picker':       dynamic(() => import('../team-picker/TeamPickerClient'),                     { ssr: false, loading: GameShellFallback }),
  'dice':              dynamic(() => import('../dice/DiceClient'),                                    { ssr: false, loading: GameShellFallback }),
  'timer':             dynamic(() => import('../timer/TimerClient'),                                  { ssr: false, loading: GameShellFallback }),
  'letter-race':       dynamic(() => import('../letter-race/LetterRaceClient'),                      { ssr: false, loading: GameShellFallback }),
  'drag-sort':         dynamic(() => import('../drag-sort/DragSortClient'),                           { ssr: false, loading: GameShellFallback }),
  'answer-cannon':     dynamic(() => import('../answer-cannon/CannonClient'),                          { ssr: false, loading: GameShellFallback }),
  'typing-race':       dynamic(() => import('../typing-race/TypingRaceClient'),                      { ssr: false, loading: GameShellFallback }),
  'word-fishing':      dynamic(() => import('../word-fishing/WordFishingClient'),                      { ssr: false, loading: GameShellFallback }),
  'letter-grow':       dynamic(() => import('../letter-grow/LetterGrowClient'),                        { ssr: false, loading: GameShellFallback }),
  'letter-slingshot':  dynamic(() => import('../letter-slingshot/SlingshotClient'),                    { ssr: false, loading: GameShellFallback }),
  'syllable-drums':    dynamic(() => import('../syllable-drums/DrumsClient'),                          { ssr: false, loading: GameShellFallback }),
  'letter-bubble-shooter': dynamic(() => import('../letter-bubble-shooter/BubbleShooterClient'),      { ssr: false, loading: GameShellFallback }),
  'letter-slicer':         dynamic(() => import('../letter-slicer/LetterSlicerClient'),                { ssr: false, loading: GameShellFallback }),
  'cooking-game':          dynamic(() => import('../cooking-game/CookingClient'),                     { ssr: false, loading: GameShellFallback }),
  'spot-the-difference':   dynamic(() => import('../spot-the-difference/SpotClient'),                 { ssr: false, loading: GameShellFallback }),
  'letter-trace':          dynamic(() => import('../letter-trace/LetterTraceClient'),                  { ssr: false, loading: GameShellFallback }),
  'market-game':           dynamic(() => import('../market-game/MarketClient'),                         { ssr: false, loading: GameShellFallback }),
  'crossword':             dynamic(() => import('../crossword/CrosswordClient'),                        { ssr: false, loading: GameShellFallback }),
  'number-merge':          dynamic(() => import('../number-merge/NumberMergeClient'),                   { ssr: false, loading: GameShellFallback }),
  'word-clicker':          dynamic(() => import('../word-clicker/WordClickerClient'),                   { ssr: false, loading: GameShellFallback }),
  'letter-merge':          dynamic(() => import('../letter-merge/LetterMergeClient'),                   { ssr: false, loading: GameShellFallback }),
  'hebrew-racer':          dynamic(() => import('../hebrew-racer/HebrewRacerClient'),                   { ssr: false, loading: GameShellFallback }),
  'story-agent':           dynamic(() => import('../story-agent/StoryAgentClient'),                     { ssr: false, loading: GameShellFallback }),
  'candy-match':           dynamic(() => import('../candy-match/CandyMatchClient'),                     { ssr: false, loading: GameShellFallback }),
  'sudoku':                dynamic(() => import('../sudoku/SudokuClient'),                               { ssr: false, loading: GameShellFallback }),
};

interface Props { gameType: string; }

export default function CustomGameRenderer({ gameType }: Props) {
  const Component = (GAME_CLIENTS as Record<string, ComponentType>)[gameType];
  if (!Component) return null;
  return (
    <Suspense fallback={<GameShellFallback />}>
      <Component />
    </Suspense>
  );
}
