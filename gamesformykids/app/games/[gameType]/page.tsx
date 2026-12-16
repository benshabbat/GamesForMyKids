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

const QRButton = dynamic(() => import('@/components/game/QRButton'));

/**
 * Games render on the client only, so the server HTML has nothing above
 * "related games". Without a reserved height, that section painted at the top
 * of the screen and was shoved down once the game mounted (CLS ≈ 0.2 on every
 * game page). A full-screen slot keeps it below the fold from the first paint.
 */
function GameArea({ children }: { children: React.ReactNode }) {
  return <div className="min-h-screen">{children}</div>;
}

interface PageProps {
  params: Promise<GamePageParams>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { gameType } = await params;
  const actualGameType = resolveGameType(gameType);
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
        <GameArea>
          <HiddenGameGuard gameId={actualGameType}>
            <CustomGameRenderer gameType={actualGameType} />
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
      <GameArea>
        <HiddenGameGuard gameId={actualGameType}>
          <GameTypeProvider initialGameType={actualGameType} initialGameItems={gameItems}>
            <GameLogicSync />
            <GameEngagementSync />
            <UltimateGamePage />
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
