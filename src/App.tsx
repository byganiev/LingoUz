/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { Suspense, lazy, useEffect, useState } from 'react';
import Header from './components/Header';
import Navigation from './components/Navigation';
import PathView from './components/PathView';
import LandingPage from './components/LandingPage';
import { COURSES } from './data/courses';
import { playTokenTap, setSoundEnabled } from './utils/audio';
import { buildPracticeLesson, recordWeakChallenge } from './utils/engine';

// Lazy-loaded heavy modals, onboarding wizard, and secondary tabs for fast initial startup
const OnboardingFlow = lazy<React.ComponentType<any>>(() => import('./components/OnboardingFlow'));
const LessonModal = lazy<React.ComponentType<any>>(() => import('./components/LessonModal'));
const GuidebookModal = lazy<React.ComponentType<any>>(() => import('./components/GuidebookModal'));
const StoryModal = lazy<React.ComponentType<any>>(() => import('./components/StoryModal'));
const StoreModal = lazy<React.ComponentType<any>>(() => import('./components/StoreModal'));
const SettingsModal = lazy<React.ComponentType<any>>(() => import('./components/SettingsModal'));
const AlphabetView = lazy<React.ComponentType<any>>(() => import('./components/AlphabetView'));
const StoriesView = lazy<React.ComponentType<any>>(() => import('./components/StoriesView'));
const LeaguesView = lazy<React.ComponentType<any>>(() => import('./components/LeaguesView'));
const QuestsView = lazy<React.ComponentType<any>>(() => import('./components/QuestsView'));
const ProfileView = lazy<React.ComponentType<any>>(() => import('./components/ProfileView'));
const NewsFeedView = lazy<React.ComponentType<any>>(() => import('./components/NewsFeedView'));
const ShopView = lazy<React.ComponentType<any>>(() => import('./components/ShopView'));

const STORAGE_KEY = 'lingouz_state_v1';
const WEAK_CHALLENGES_KEY = 'weakChallenges';

export default function App() {
  const [showLanding, setShowLanding] = useState(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      return params.get('autostart') !== '1';
    } catch {
      return true;
    }
  });
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [activeCourseId, setActiveCourseId] = useState('en');
  const [script, setScript] = useState<'lat' | 'cyr'>('lat');
  const [activeTab, setActiveTab] = useState('path');
  const [darkMode, setDarkMode] = useState(false);
  const [previewAllUnits, setPreviewAllUnits] = useState(false);

  // Gamification HUD State
  const [streak, setStreak] = useState(1);
  const [gems, setGems] = useState(500);
  const [hearts, setHearts] = useState(5);
  const [bossCrowns, setBossCrowns] = useState(0);
  const [isSuper, setIsSuper] = useState(false);
  const [activePlanId, setActivePlanId] = useState('free');
  const [transactions, setTransactions] = useState<any[]>([]);
  const [streakFreezeOwned, setStreakFreezeOwned] = useState(false);
  const [doubleOrNothingActive, setDoubleOrNothingActive] = useState(false);
  const [soundEnabled, setSoundState] = useState(true);

  // Progress & Mistake Practice State (weakChallenges capped at last 30)
  const [totalXp, setTotalXp] = useState(510);
  const [dailyXp, setDailyXp] = useState(10);
  const [dailyGoal, setDailyGoal] = useState(20);
  const [completedNodes, setCompletedNodes] = useState<string[]>([]);
  const [claimedChests, setClaimedChests] = useState<string[]>([]);
  const [completedStories, setCompletedStories] = useState<string[]>([]);
  const [claimedQuests, setClaimedQuests] = useState<string[]>([]);
  const [weakChallenges, setWeakChallenges] = useState<any[]>([]);
  const [profile, setProfile] = useState<any>({
    name: 'Jasurbek Tursunov',
    city: 'Toshkent',
    age: 21,
    isGuest: false,
  });

  // Active Modals
  const [activeLesson, setActiveLesson] = useState<{
    node: any;
    unit: any;
    mode?: 'lesson' | 'practice';
  } | null>(null);
  const [activeGuidebookUnit, setActiveGuidebookUnit] = useState<any | null>(null);
  const [activeStory, setActiveStory] = useState<any | null>(null);
  const [storeOpen, setStoreOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [storeInitialPlan, setStoreInitialPlan] = useState('super');
  const [storeInitialCycle, setStoreInitialCycle] = useState('yearly');

  // Sync dark mode class on <html>
  useEffect(() => {
    document.documentElement.classList.toggle('dark', Boolean(darkMode));
  }, [darkMode]);

  // Load saved state from localStorage on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.activeCourseId) setActiveCourseId(parsed.activeCourseId);
        if (parsed.script) setScript(parsed.script);
        if (typeof parsed.darkMode === 'boolean') setDarkMode(parsed.darkMode);
        if (typeof parsed.previewAllUnits === 'boolean')
          setPreviewAllUnits(parsed.previewAllUnits);
        if (typeof parsed.streak === 'number') setStreak(parsed.streak);
        if (typeof parsed.gems === 'number') setGems(parsed.gems);
        if (typeof parsed.hearts === 'number') setHearts(parsed.hearts);
        if (typeof parsed.bossCrowns === 'number') setBossCrowns(parsed.bossCrowns);
        if (typeof parsed.isSuper === 'boolean') setIsSuper(parsed.isSuper);
        if (typeof parsed.activePlanId === 'string') setActivePlanId(parsed.activePlanId);
        if (Array.isArray(parsed.transactions)) setTransactions(parsed.transactions);
        if (typeof parsed.streakFreezeOwned === 'boolean')
          setStreakFreezeOwned(parsed.streakFreezeOwned);
        if (typeof parsed.doubleOrNothingActive === 'boolean')
          setDoubleOrNothingActive(parsed.doubleOrNothingActive);
        if (typeof parsed.totalXp === 'number') setTotalXp(parsed.totalXp);
        if (typeof parsed.dailyXp === 'number') setDailyXp(parsed.dailyXp);
        if (typeof parsed.dailyGoal === 'number') setDailyGoal(parsed.dailyGoal);
        if (Array.isArray(parsed.completedNodes)) setCompletedNodes(parsed.completedNodes);
        if (Array.isArray(parsed.claimedChests)) setClaimedChests(parsed.claimedChests);
        if (Array.isArray(parsed.completedStories)) setCompletedStories(parsed.completedStories);
        if (Array.isArray(parsed.claimedQuests)) setClaimedQuests(parsed.claimedQuests);
        if (Array.isArray(parsed.weakChallenges)) {
          setWeakChallenges(parsed.weakChallenges.slice(0, 30));
        }
        if (parsed.profile) setProfile(parsed.profile);
      }
      const rawWeak = localStorage.getItem(WEAK_CHALLENGES_KEY);
      if (rawWeak) {
        const parsedWeak = JSON.parse(rawWeak);
        if (Array.isArray(parsedWeak) && parsedWeak.length > 0) {
          setWeakChallenges(parsedWeak.slice(0, 30));
        }
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  // Persist state changes
  useEffect(() => {
    try {
      const cappedWeak = weakChallenges.slice(0, 30);
      localStorage.setItem(WEAK_CHALLENGES_KEY, JSON.stringify(cappedWeak));
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          activeCourseId,
          script,
          darkMode,
          previewAllUnits,
          streak,
          gems,
          hearts,
          bossCrowns,
          isSuper,
          activePlanId,
          transactions,
          streakFreezeOwned,
          doubleOrNothingActive,
          totalXp,
          dailyXp,
          dailyGoal,
          completedNodes,
          claimedChests,
          completedStories,
          claimedQuests,
          weakChallenges: cappedWeak,
          profile,
        })
      );
    } catch {
      // ignore storage errors
    }
  }, [
    activeCourseId,
    script,
    darkMode,
    previewAllUnits,
    streak,
    gems,
    hearts,
    bossCrowns,
    isSuper,
    activePlanId,
    transactions,
    streakFreezeOwned,
    doubleOrNothingActive,
    totalXp,
    dailyXp,
    dailyGoal,
    completedNodes,
    claimedChests,
    completedStories,
    claimedQuests,
    weakChallenges,
    profile,
  ]);

  const activeCourse =
    COURSES.find((c) => c.id === activeCourseId) || COURSES[0];

  // Global delegated listener so every interactive button press plays the UI sound effect
  useEffect(() => {
    const handleGlobalButtonClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const button = target.closest('button');
      if (!button || button.disabled || button.getAttribute('aria-disabled') === 'true') {
        return;
      }
      playTokenTap();
    };

    document.addEventListener('click', handleGlobalButtonClick, true);
    return () => {
      document.removeEventListener('click', handleGlobalButtonClick, true);
    };
  }, []);

  const handleToggleSound = () => {
    const next = !soundEnabled;
    setSoundState(next);
    setSoundEnabled(next);
  };

  const handleRecordMistake = (missedChallenge: any) => {
    setWeakChallenges((prev) => recordWeakChallenge(prev, missedChallenge, 30));
  };

  const handleStartPracticeHeartSession = () => {
    const firstUnit = activeCourse.units[0];
    const practiceLesson = buildPracticeLesson(weakChallenges, firstUnit, 5);
    if (firstUnit && practiceLesson.challenges.length > 0) {
      setActiveLesson({
        node: practiceLesson,
        unit: firstUnit,
        mode: 'practice',
      });
    }
  };

  const handleCompleteLesson = (lessonNode: any) => {
    const isPracticeSession =
      activeLesson?.mode === 'practice' || Boolean(lessonNode?.isPractice);
    const isBossCompletion = Boolean(
      lessonNode?.isBoss ||
        String(lessonNode?.id || '').endsWith('-boss') ||
        ((activeLesson?.unit?.isBoss ||
          (typeof activeLesson?.unit?.number === 'number' &&
            activeLesson.unit.number % 6 === 0)) &&
          lessonNode?.type === 'crown')
    );

    const xpGain = isPracticeSession
      ? 10
      : isBossCompletion
      ? Math.max(50, lessonNode?.xpReward || 50)
      : lessonNode?.xpReward || 10;
    const gemGain = isBossCompletion
      ? Math.max(50, lessonNode?.gemReward || 50)
      : lessonNode?.gemReward || 10;

    setTotalXp((x) => x + xpGain);
    setDailyXp((x) => x + xpGain);
    setGems((g) => g + gemGain);

    if (isPracticeSession) {
      setHearts((h) => Math.min(5, h + 1));
    } else {
      if (isBossCompletion) {
        setBossCrowns((c) => c + (lessonNode?.crownBonus || 1));
      }
      if (lessonNode?.id && !completedNodes.includes(lessonNode.id)) {
        setCompletedNodes((prev) => [...prev, lessonNode.id]);
      }
    }
    setActiveLesson(null);
  };

  const handleClaimChest = (chestNode: any) => {
    if (claimedChests.includes(chestNode.id)) return;
    setClaimedChests((prev) => [...prev, chestNode.id]);
    setGems((g) => g + (chestNode.gemReward || 40));
  };

  const handleCompleteStory = (story: any) => {
    setTotalXp((x) => x + (story.xpReward || 25));
    setDailyXp((x) => x + (story.xpReward || 25));
    setGems((g) => g + (story.gemReward || 15));
    if (!completedStories.includes(story.id)) {
      setCompletedStories((prev) => [...prev, story.id]);
    }
    setActiveStory(null);
  };

  const handleClaimQuest = (quest: any) => {
    if (claimedQuests.includes(quest.id)) return;
    setClaimedQuests((prev) => [...prev, quest.id]);
    setGems((g) => g + (quest.gemReward || 25));
  };

  const unclaimedQuestsCount = [
    dailyXp >= 30 && !claimedQuests.includes('q-xp-30'),
    completedNodes.length >= 1 && !claimedQuests.includes('q-lesson-1'),
    completedStories.length >= 1 && !claimedQuests.includes('q-story-1'),
  ].filter(Boolean).length;

  const storeModalElement = storeOpen ? (
    <Suspense fallback={null}>
      <StoreModal
        gems={gems}
        hearts={hearts}
        isSuper={isSuper}
        activePlanId={activePlanId}
        streakFreezeOwned={streakFreezeOwned}
        script={script}
        initialSelectedPlan={storeInitialPlan}
        initialBillingCycle={storeInitialCycle}
        transactions={transactions}
        onRefillHearts={(cost: number) => {
          setGems((g) => Math.max(0, g - cost));
          setHearts(5);
        }}
        onBuyStreakFreeze={(cost: number) => {
          setGems((g) => Math.max(0, g - cost));
          setStreakFreezeOwned(true);
        }}
        onActivateSuper={(receipt: any) => {
          setIsSuper(true);
          setHearts(5);
          if (receipt?.planId) setActivePlanId(receipt.planId);
          if (receipt?.bonusGems) setGems((g) => g + receipt.bonusGems);
          if (receipt?.id) setTransactions((prev) => [receipt, ...prev]);
        }}
        onPurchaseGems={(amount: number, receipt: any) => {
          setGems((g) => g + amount);
          if (receipt?.id) setTransactions((prev) => [receipt, ...prev]);
        }}
        onClose={() => setStoreOpen(false)}
      />
    </Suspense>
  ) : null;

  if (showOnboarding) {
    return (
      <>
        <Suspense fallback={null}>
          <OnboardingFlow
            script={script}
            onToggleScript={() => setScript((s) => (s === 'lat' ? 'cyr' : 'lat'))}
            darkMode={darkMode}
            onToggleDarkMode={() => setDarkMode((d) => !d)}
            onCompleteOnboarding={(data: any) => {
              if (data?.courseId && COURSES.some((c) => c.id === data.courseId)) {
                setActiveCourseId(data.courseId);
              }
              if (data?.dailyGoal?.xpGoal) {
                setDailyGoal(data.dailyGoal.xpGoal);
              }
              setShowOnboarding(false);
              setShowLanding(false);
              setActiveTab('path');
              if (data?.planChoice === 'super') {
                setStoreInitialPlan('super');
                setStoreInitialCycle('yearly');
                setStoreOpen(true);
              }
            }}
            onSkipToApp={() => {
              setShowOnboarding(false);
              setShowLanding(false);
              setActiveTab('path');
            }}
          />
        </Suspense>
        {storeModalElement}
      </>
    );
  }

  if (showLanding) {
    return (
      <>
        <LandingPage
          script={script}
          onToggleScript={() => setScript((s) => (s === 'lat' ? 'cyr' : 'lat'))}
          darkMode={darkMode}
          onToggleDarkMode={() => setDarkMode((d) => !d)}
          onStartApp={() => setShowLanding(false)}
          onStartOnboarding={() => setShowOnboarding(true)}
          onSelectCourseAndStart={(courseId: string) => {
            setActiveCourseId(courseId);
            setActiveTab('path');
            setShowLanding(false);
          }}
          onOpenPricingCheckout={(planId: string, cycle: string) => {
            setStoreInitialPlan(planId || 'super');
            setStoreInitialCycle(cycle || 'yearly');
            setStoreOpen(true);
          }}
          completedCount={completedNodes.length}
        />
        {storeModalElement}
      </>
    );
  }

  return (
    <div className="min-h-screen apple-ambient-bg text-slate-800 dark:text-slate-100 flex flex-col relative selection:bg-[#58cc02]/25">
      {/* Top iOS Duolingo HUD Header with 4 Interactive Popover Drawers */}
      <Header
        activeCourseId={activeCourseId}
        onSelectCourse={(id: string) => setActiveCourseId(id)}
        script={script}
        onToggleScript={() => setScript((s) => (s === 'lat' ? 'cyr' : 'lat'))}
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode((d) => !d)}
        crowns={completedNodes.length + bossCrowns}
        streak={streak}
        dailyXp={dailyXp}
        dailyGoal={dailyGoal}
        gems={gems}
        hearts={hearts}
        isSuper={isSuper}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        onOpenStore={() => setStoreOpen(true)}
        onOpenLanding={() => setShowLanding(true)}
        onOpenOnboarding={() => setShowOnboarding(true)}
        onOpenSettingsDailyGoal={() => setSettingsOpen(true)}
        onStartMasteryQuiz={() => {
          const firstUnit = activeCourse.units[0];
          const firstNode = firstUnit?.nodes?.[0];
          if (firstUnit && firstNode) {
            setActiveLesson({ node: firstNode, unit: firstUnit, mode: 'lesson' });
          }
        }}
        onStartPracticeHeart={handleStartPracticeHeartSession}
        onRefillHearts={(cost: number) => {
          setGems((g) => Math.max(0, g - cost));
          setHearts(5);
        }}
      />

      {/* Main Split Workspace */}
      <div className="flex-1 flex">
        <Navigation
          activeTab={activeTab}
          onSelectTab={(tab: string) => setActiveTab(tab)}
          onOpenStore={() => setStoreOpen(true)}
          script={script}
          unclaimedQuests={unclaimedQuestsCount}
        />

        <main className="flex-1 min-w-0">
          {activeTab === 'path' && (
            <PathView
              course={activeCourse}
              script={script}
              completedNodes={completedNodes}
              claimedChests={claimedChests}
              previewAllUnits={previewAllUnits}
              onStartLesson={(node: any, unit: any) =>
                setActiveLesson({ node, unit, mode: 'lesson' })
              }
              onClaimChest={handleClaimChest}
              onOpenGuidebook={(unit: any) => setActiveGuidebookUnit(unit)}
              onSelectTab={(tab: string) => setActiveTab(tab)}
              dailyXp={dailyXp}
              dailyGoal={dailyGoal}
              streak={streak}
            />
          )}

          <Suspense fallback={null}>
            {activeTab === 'alphabet' && (
              <AlphabetView
                activeCourseId={activeCourseId}
                script={script}
                onEarnXp={(amount: number) => {
                  setTotalXp((x) => x + amount);
                  setDailyXp((x) => x + amount);
                }}
              />
            )}

            {activeTab === 'stories' && (
              <StoriesView
                script={script}
                completedStories={completedStories}
                onSelectStory={(story: any) => setActiveStory(story)}
              />
            )}

            {activeTab === 'leagues' && (
              <LeaguesView userXp={totalXp} streak={streak} script={script} />
            )}

            {activeTab === 'news' && <NewsFeedView script={script} />}

            {activeTab === 'shop' && (
              <ShopView
                gems={gems}
                hearts={hearts}
                isSuper={isSuper}
                streakFreezeOwned={streakFreezeOwned}
                doubleOrNothingActive={doubleOrNothingActive}
                script={script}
                onBuyStreakFreeze={(cost: number) => {
                  setGems((g) => Math.max(0, g - cost));
                  setStreakFreezeOwned(true);
                }}
                onToggleDoubleOrNothing={(cost: number) => {
                  setGems((g) => Math.max(0, g - cost));
                  setDoubleOrNothingActive(true);
                }}
                onRefillHearts={(cost: number) => {
                  setGems((g) => Math.max(0, g - cost));
                  setHearts(5);
                }}
                onOpenBillingTerminal={() => setStoreOpen(true)}
              />
            )}

            {activeTab === 'quests' && (
              <QuestsView
                dailyXp={dailyXp}
                lessonsCompletedCount={completedNodes.length}
                storiesCompletedCount={completedStories.length}
                claimedQuestIds={claimedQuests}
                onClaimQuest={handleClaimQuest}
                script={script}
              />
            )}

            {activeTab === 'profile' && (
              <ProfileView
                profile={profile}
                onUpdateProfile={(nextProfile: any) => setProfile(nextProfile)}
                totalXp={totalXp}
                streak={streak}
                gems={gems}
                isSuper={isSuper}
                completedNodesCount={completedNodes.length}
                completedStoriesCount={completedStories.length}
                script={script}
                onOpenSettings={() => setSettingsOpen(true)}
              />
            )}
          </Suspense>
        </main>
      </div>

      <Suspense fallback={null}>
        {/* Active Challenge Lesson Modal */}
        {activeLesson && (
          <LessonModal
            lesson={activeLesson.node}
            unit={activeLesson.unit}
            course={activeCourse}
            script={script}
            mode={activeLesson.mode || 'lesson'}
            hearts={hearts}
            isSuper={isSuper}
            streak={streak}
            streakFreezeOwned={streakFreezeOwned}
            onLoseHeart={() => setHearts((h) => Math.max(0, h - 1))}
            onRecordMistake={handleRecordMistake}
            onStartPracticeHeart={handleStartPracticeHeartSession}
            onEquipFreeStreakFreeze={() => setStreakFreezeOwned(true)}
            onCompleteLesson={handleCompleteLesson}
            onClose={() => setActiveLesson(null)}
          />
        )}

        {/* Active Unit Guidebook Modal */}
        {activeGuidebookUnit && (
          <GuidebookModal
            unit={activeGuidebookUnit}
            course={activeCourse}
            script={script}
            onClose={() => setActiveGuidebookUnit(null)}
          />
        )}

        {/* Active Interactive Story Modal */}
        {activeStory && (
          <StoryModal
            story={activeStory}
            script={script}
            onCompleteStory={handleCompleteStory}
            onClose={() => setActiveStory(null)}
          />
        )}

        {/* Duolingo iOS Settings Modal (Matches Screenshots 9154, 9143, 9124, 9121) */}
        {settingsOpen && (
          <SettingsModal
            script={script}
            soundEnabled={soundEnabled}
            onToggleSound={handleToggleSound}
            dailyGoal={dailyGoal}
            onChangeDailyGoal={(nextGoal: number) => setDailyGoal(nextGoal)}
            previewAllUnits={previewAllUnits}
            onTogglePreviewAllUnits={() => setPreviewAllUnits((v) => !v)}
            onOpenStore={() => setStoreOpen(true)}
            onSignOut={() => {
              setProfile((prev: any) => ({ ...prev, isGuest: true }));
            }}
            onClose={() => setSettingsOpen(false)}
          />
        )}
      </Suspense>

      {/* Click / Payme / Uzum Pay Store & Billing Modal */}
      {storeModalElement}
    </div>
  );
}

