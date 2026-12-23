import { notFound } from "next/navigation";
import { Metadata } from 'next';
import dynamic from 'next/dynamic';
import { generateGameMetadata, buildGameJsonLd } from '@/lib/utils/game/gameMetadata';
import { GameTypeProvider } from '@/lib/providers';
import { UltimateGamePage, GameLogicSync, GameEngagementSync } from '@/components/game/universal';
import { type GamePageParams, CUSTOM_GAME_TYPES } from './gamePageConstants';
import { resolveGameType, isSupportedGame, buildStaticParams } from './gamePageUtils';
import CustomGameRenderer from './CustomGameRenderer';
import { loadGameItems } from '@/lib/constants/gameItemsLoader';
import RelatedGames from '@/components/game/RelatedGames';
import HiddenGameGuard from '@/components/game/HiddenGameGuard';
import StopAudioOnLeave from '@/components/game/StopAudioOnLeave';
import PlayVisitRecorder from '@/components/game/PlayVisitRecorder';
import { GameShellProvider } from '@/components/game/GameShell';
import { getGameShellInfo } from '@/lib/utils/game/gameShellInfo';

const QRButton = dynamic(() => import('@/components/game/QRButton'));

/**
 * Games render on the client only. Until one mounts, its slot shows the game's
 * loading screen (emoji, name, description) — that is what the server HTML holds,
 * so the page has real content from the first paint instead of a blank screen.
 * The full-screen height keeps "related games" below the fold throughout; without
 * it that section was shoved down when the game mounted (CLS ≈ 0.2).
 */
function GameArea({ gameType, children }: { gameType: string; children: React.ReactNode }) {
  return (
    <div className="min-h-screen">
      <GameShellProvider info={getGameShellInfo(gameType)}>{children}</GameShellProvider>
      <StopAudioOnLeave gameType={gameType} />
    </div>
  );
}

interface PageProps {
  params: Promise<GamePageParams>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { gameType } = await params;
  const actualGameType = resolveGameType(gameType);
  // An unknown slug renders the 404 page, but with Cache Components it streams with a 200.
  // Its metadata must not say "index, follow" with a canonical URL next to the 404's noindex.
  if (!isSupportedGame(actualGameType)) return { title: '404 - דף לא נמצא | משחקים לילדים', robots: { index: false, follow: false } };
  return generateGameMetadata(actualGameType, gameType);
}

export default async function UniversalGamePage({ params }: PageProps) {
  const { gameType } = await params;
  const actualGameType = resolveGameType(gameType);

  if (!isSupportedGame(actualGameType)) notFound();

  const meta = generateGameMetadata(actualGameType, gameType);
  const jsonLd = buildGameJsonLd(
    actualGameType,
    typeof meta.title === 'string' ? meta.title : String(meta.title ?? ''),
    typeof meta.description === 'string' ? meta.description : '',
  );

  const jsonLdScript = (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );

  if ((CUSTOM_GAME_TYPES as ReadonlySet<string>).has(actualGameType)) {
    return (
      <>
        {jsonLdScript}
        <GameArea gameType={actualGameType}>
          <HiddenGameGuard gameId={actualGameType}>
            <PlayVisitRecorder gameType={actualGameType}>
              <CustomGameRenderer gameType={actualGameType} />
            </PlayVisitRecorder>
          </HiddenGameGuard>
        </GameArea>
        <RelatedGames gameType={actualGameType} />
        <QRButton gameType={actualGameType} />
      </>
    );
  }

  const gameItems = await loadGameItems(actualGameType);

  return (
    <>
      {jsonLdScript}
      <GameArea gameType={actualGameType}>
        <HiddenGameGuard gameId={actualGameType}>
          <GameTypeProvider initialGameType={actualGameType} initialGameItems={gameItems}>
            <GameLogicSync />
            <GameEngagementSync />
            <PlayVisitRecorder gameType={actualGameType}>
              <UltimateGamePage />
            </PlayVisitRecorder>
          </GameTypeProvider>
        </HiddenGameGuard>
      </GameArea>
      <RelatedGames gameType={actualGameType} />
      <QRButton gameType={actualGameType} />
    </>
  );
}

export async function generateStaticParams() {
  return buildStaticParams();
}
