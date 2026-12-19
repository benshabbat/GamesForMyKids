"use client";

import { useState, useEffect, Activity } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FeaturedGame from "@/components/marketing/ClientOnlyFeaturedGame";
import GameRecommendations from "@/components/marketing/GameRecommendations";
import SurpriseMeButton from "@/components/marketing/SurpriseMeButton";
import CategorizedGamesGrid from "@/components/marketing/CategorizedGamesGrid";
import LoadingScreen from "@/components/layout/LoadingScreen";
import VocabularyOfTheDay from "@/components/marketing/VocabularyOfTheDay";
import ContinueBanner from "@/components/marketing/ContinueBanner";
import DailyChallenge from "@/components/marketing/DailyChallenge";
import RecentlyPlayedRow from "@/components/marketing/RecentlyPlayedRow";
import GamesTodayBadge from "@/components/marketing/GamesTodayBadge";
import OnboardingModal from "@/components/marketing/OnboardingModal";
import PWAInstallBanner from "@/components/marketing/PWAInstallBanner";
import DailyStreakBadge from "@/components/marketing/DailyStreakBadge";
import JokeOfTheDay from "@/components/marketing/JokeOfTheDay";
import FactOfTheDay from "@/components/marketing/FactOfTheDay";
import RiddleOfTheDay from "@/components/marketing/RiddleOfTheDay";
import CategoryJumpBar from "@/components/marketing/CategoryJumpBar";
import ContentTypeTabBar, { type TabContentType } from "@/components/marketing/ContentTypeTabBar";
import ContentTypeGrid from "@/components/marketing/ContentTypeGrid";
import HolidayLane from "@/components/marketing/HolidayLane";
import ChildProfileSwitcher from "@/components/marketing/ChildProfileSwitcher";
import { DeferredRender } from "@/components/shared/DeferredRender";
import { useHomePage } from "./useHomePage";

const SESSION_KEY = 'home-content-tab';

export default function HomePageClient() {
  const { showSplash, handleLoadingComplete } = useHomePage();
  const [activeTab, setActiveTab] = useState<TabContentType>('games');

  useEffect(() => {
    const saved = sessionStorage.getItem(SESSION_KEY);
    if (saved === 'creative' || saved === 'riddles' || saved === 'tools') {
      setActiveTab(saved);
    }
  }, []);

  function handleTabChange(tab: TabContentType) {
    setActiveTab(tab);
    sessionStorage.setItem(SESSION_KEY, tab);
  }

  return (
    <>
      {showSplash && <LoadingScreen onLoadingComplete={handleLoadingComplete} />}
      {/* Hidden behind the first-visit splash, the page renders at idle priority in the
          background (and mounts no effects), so revealing it is cheap and nothing in it
          opens or shifts while the splash is up. */}
      <Activity mode={showSplash ? "hidden" : "visible"}>
        <div className="min-h-screen bg-linear-to-br from-blue-100 via-purple-100 to-pink-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
          <VocabularyOfTheDay />
          <Header />
          <ChildProfileSwitcher />
          {/* The category sections live in the games tab: jumping from another tab switches to it. */}
          <CategoryJumpBar onJump={() => handleTabChange('games')} />
          <ContentTypeTabBar active={activeTab} onChange={handleTabChange} />
          <div>
            {activeTab === 'games' && (
              <>
                <HolidayLane />
                <DailyStreakBadge />
                <FeaturedGame />
                <ContinueBanner />
                {/* Everything from here down starts below the fold on a phone. */}
                <DeferredRender>
                  <DailyChallenge />
                  <JokeOfTheDay />
                  <FactOfTheDay />
                  <RiddleOfTheDay />
                  <RecentlyPlayedRow />
                  <GamesTodayBadge />
                  <GameRecommendations />
                  <SurpriseMeButton />
                  <CategorizedGamesGrid />
                </DeferredRender>
              </>
            )}
            {activeTab !== 'games' && (
              <ContentTypeGrid contentType={activeTab} />
            )}
          </div>
          <DeferredRender>
            <Footer />
          </DeferredRender>
          <OnboardingModal />
          <PWAInstallBanner />
        </div>
      </Activity>
    </>
  );
}
