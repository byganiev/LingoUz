/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import Header from './components/Header';
import Navigation from './components/Navigation';
import PathView from './components/PathView';
import LandingPage from './components/LandingPage';
import { COURSES } from './data/courses';
import { isSupabaseConfigured, supabase } from './lib/supabase';
import { playTokenTap, setSoundEnabled } from './utils/audio';
import {
  buildPracticeLesson,
  calculateRegeneratedHearts,
  recordWeakChallenge,
} from './utils/engine';

// Lazy-loaded heavy modals, onboarding wizard, auth modal, and secondary tabs for fast initial startup
const OnboardingFlow = lazy<React.ComponentType<any>>(() => import('./components/OnboardingFlow'));
const AuthModal = lazy<React.ComponentType<any>>(() => import('./components/AuthModal'));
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
  const [lastHeartLostAt, setLastHeartLostAt] = useState<number | null>(null);
  const [heartCountdown, setHeartCountdown] = useState('');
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
    leagueTier: 'gold',
    isGuest: false,
  });

  // Cloud Auth State
  const [authUserId, setAuthUserId] = useState<string | null>(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authInitialMode, setAuthInitialMode] = useState<'signin' | 'signup'>('signin');
  const cloudHydratedRef = useRef(false);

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
  const [storeInitialTab, setStoreInitialTab] = useState('plans');
  const [storeInitialPlan, setStoreInitialPlan] = useState('super');
  const [storeInitialCycle, setStoreInitialCycle] = useState('yearly');
  const [storeInitialGemPack, setStoreInitialGemPack] = useState<string | null>(null);

  // Sync dark mode class on <html> and persist preference key for flash-free index.html boot
  useEffect(() => {
    document.documentElement.classList.toggle('dark', Boolean(darkMode));
    try {
      localStorage.setItem('lingouz_dark_mode', darkMode ? 'true' : 'false');
    } catch {
      // ignore storage errors
    }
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
        if (typeof parsed.hearts === 'number') {
          const regen = calculateRegeneratedHearts(
            parsed.hearts,
            parsed.lastHeartLostAt,
            Date.now()
          );
          setHearts(regen.hearts);
          setLastHeartLostAt(regen.nextLastHeartLostAt);
          setHeartCountdown(regen.formattedCountdown);
        }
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

  // Live Heart Regeneration Timer (+1 heart every 4 hours up to 5)
  useEffect(() => {
    if (isSuper || hearts >= 5) {
      setHeartCountdown('');
      if (lastHeartLostAt !== null) setLastHeartLostAt(null);
      return;
    }

    const syncRegen = () => {
      const regen = calculateRegeneratedHearts(hearts, lastHeartLostAt, Date.now());
      if (regen.hearts !== hearts) {
        setHearts(regen.hearts);
      }
      if (regen.nextLastHeartLostAt !== lastHeartLostAt) {
        setLastHeartLostAt(regen.nextLastHeartLostAt);
      }
      setHeartCountdown(regen.formattedCountdown);
    };

    syncRegen();
    const timer = window.setInterval(syncRegen, 1000);
    return () => window.clearInterval(timer);
  }, [hearts, lastHeartLostAt, isSuper]);

  // Hydrate from Supabase when an authenticated session is active
  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) return;

    const hydrateFromCloud = async (userId: string, userEmail?: string) => {
      if (!supabase) return;
      try {
        const [profileRes, progressRes] = await Promise.all([
          supabase.from('profiles').select('*').eq('id', userId).maybeSingle(),
          supabase.from('user_progress').select('*').eq('user_id', userId).maybeSingle(),
        ]);

        if (profileRes.data) {
          const p = profileRes.data;
          if (typeof p.total_xp === 'number') setTotalXp(p.total_xp);
          if (typeof p.streak === 'number') setStreak(p.streak);
          if (typeof p.gems === 'number') setGems(p.gems);
          if (typeof p.is_super === 'boolean') setIsSuper(p.is_super);
          if (p.active_course_id && COURSES.some((c) => c.id === p.active_course_id)) {
            setActiveCourseId(p.active_course_id);
          }
          if (typeof p.hearts === 'number') {
            const regen = calculateRegeneratedHearts(
              p.hearts,
              p.last_heart_lost_at,
              Date.now()
            );
            setHearts(regen.hearts);
            setLastHeartLostAt(regen.nextLastHeartLostAt);
            setHeartCountdown(regen.formattedCountdown);
          }
          setProfile((prev: any) => ({
            ...prev,
            id: userId,
            email: userEmail || prev.email,
            name: p.full_name || prev.name,
            city: p.city || prev.city,
            leagueTier: p.league_tier || prev.leagueTier || 'gold',
            isGuest: false,
          }));
        }

        if (progressRes.data) {
          const prog = progressRes.data;
          if (Array.isArray(prog.completed_nodes)) setCompletedNodes(prog.completed_nodes);
          if (Array.isArray(prog.claimed_chests)) setClaimedChests(prog.claimed_chests);
          if (Array.isArray(prog.completed_stories))
            setCompletedStories(prog.completed_stories);
          if (Array.isArray(prog.claimed_quests)) setClaimedQuests(prog.claimed_quests);
          if (Array.isArray(prog.weak_challenges)) {
            setWeakChallenges(prog.weak_challenges.slice(0, 30));
          }
        }
      } catch {
        // ignore network errors and keep local state
      } finally {
        cloudHydratedRef.current = true;
      }
    };

    supabase.auth.getSession().then(({ data }) => {
      const user = data?.session?.user;
      if (user) {
        setAuthUserId(user.id);
        hydrateFromCloud(user.id, user.email);
      }
    });

    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      const user = session?.user;
      if (user) {
        setAuthUserId(user.id);
        hydrateFromCloud(user.id, user.email);
      } else {
        setAuthUserId(null);
        cloudHydratedRef.current = false;
      }
    });

    return () => {
      sub?.subscription?.unsubscribe();
    };
  }, []);

  // Debounced Cloud Sync to Supabase whenever user progress or HUD metrics change
  useEffect(() => {
    if (!isSupabaseConfigured || !supabase || !authUserId || !cloudHydratedRef.current) {
      return;
    }

    const timeout = window.setTimeout(async () => {
      if (!supabase) return;
      try {
        const nowIso = new Date().toISOString();
        await Promise.all([
          supabase.from('profiles').upsert({
            id: authUserId,
            full_name: profile?.name || "LingoUz O'quvchisi",
            city: profile?.city || 'Toshkent',
            avatar_emoji: '🦁',
            league_tier: profile?.leagueTier || 'gold',
            total_xp: totalXp,
            weekly_xp: totalXp,
            streak,
            gems,
            hearts,
            last_heart_lost_at: lastHeartLostAt
              ? new Date(lastHeartLostAt).toISOString()
              : null,
            is_super: isSuper,
            active_course_id: activeCourseId,
            updated_at: nowIso,
          }),
          supabase.from('user_progress').upsert({
            user_id: authUserId,
            completed_nodes: completedNodes,
            claimed_chests: claimedChests,
            completed_stories: completedStories,
            claimed_quests: claimedQuests,
            weak_challenges: weakChallenges.slice(0, 30),
            updated_at: nowIso,
          }),
        ]);
      } catch {
        // ignore transient network errors
      }
    }, 900);

    return () => window.clearTimeout(timeout);
  }, [
    authUserId,
    activeCourseId,
    streak,
    gems,
    hearts,
    lastHeartLostAt,
    isSuper,
    totalXp,
    completedNodes,
    claimedChests,
    completedStories,
    claimedQuests,
    weakChallenges,
    profile,
  ]);

  // Persist state changes to localStorage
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
          lastHeartLostAt,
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
    lastHeartLostAt,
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

  const handleOpenAuth = (mode: 'signin' | 'signup' = 'signin') => {
    setAuthInitialMode(mode);
    setAuthModalOpen(true);
  };

  const handleLoseHeart = () => {
    setHearts((prev) => {
      const next = Math.max(0, prev - 1);
      if (next < 5) {
        setLastHeartLostAt((ts) => ts || Date.now());
      }
      return next;
    });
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
      setHearts((h) => {
        const next = Math.min(5, h + 1);
        if (next >= 5) setLastHeartLostAt(null);
        return next;
      });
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

  const authModalElement = authModalOpen ? (
    <Suspense fallback={null}>
      <AuthModal
        script={script}
        initialMode={authInitialMode}
        currentProfile={profile}
        onAuthSuccess={(userData: any) => {
          if (userData?.id && !String(userData.id).startsWith('local-')) {
            setAuthUserId(userData.id);
            cloudHydratedRef.current = true;
          }
          setProfile((prev: any) => ({
            ...prev,
            id: userData?.id || prev.id,
            email: userData?.email || prev.email,
            name: userData?.name || prev.name,
            city: userData?.city || prev.city,
            isGuest: false,
          }));
          setAuthModalOpen(false);
          setShowLanding(false);
          setShowOnboarding(false);
        }}
        onContinueAsGuest={() => {
          setAuthModalOpen(false);
          setShowLanding(false);
          setShowOnboarding(false);
        }}
        onClose={() => setAuthModalOpen(false)}
      />
    </Suspense>
  ) : null;

  const storeModalElement = storeOpen ? (
    <Suspense fallback={null}>
      <StoreModal
        gems={gems}
        hearts={hearts}
        isSuper={isSuper}
        activePlanId={activePlanId}
        streakFreezeOwned={streakFreezeOwned}
        script={script}
        initialTab={storeInitialTab}
        initialSelectedPlan={storeInitialPlan}
        initialBillingCycle={storeInitialCycle}
        initialSelectedGemPack={storeInitialGemPack}
        transactions={transactions}
        onRefillHearts={(cost: number) => {
          setGems((g) => Math.max(0, g - cost));
          setHearts(5);
          setLastHeartLostAt(null);
        }}
        onBuyStreakFreeze={(cost: number) => {
          setGems((g) => Math.max(0, g - cost));
          setStreakFreezeOwned(true);
        }}
        onActivateSuper={(receipt: any) => {
          setIsSuper(true);
          setHearts(5);
          setLastHeartLostAt(null);
          if (receipt?.planId) setActivePlanId(receipt.planId);
          if (receipt?.bonusGems) setGems((g) => g + receipt.bonusGems);
          if (receipt?.id) setTransactions((prev) => [receipt, ...prev]);
        }}
        onPurchaseGems={(amount: number, receipt: any) => {
          setGems((g) => g + amount);
          if (receipt?.id) setTransactions((prev) => [receipt, ...prev]);
        }}
        userId={authUserId}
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
        {authModalElement}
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
          onOpenAuth={() => handleOpenAuth('signin')}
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
        {authModalElement}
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
        heartCountdown={heartCountdown}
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
          setLastHeartLostAt(null);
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
              <LeaguesView
                userXp={totalXp}
                streak={streak}
                script={script}
                currentUserId={authUserId}
                currentUserProfile={profile}
              />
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
                transactions={transactions}
                userId={authUserId}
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
                  setLastHeartLostAt(null);
                }}
                onSelectGemPack={(packId: string) => {
                  setStoreInitialTab('gems');
                  setStoreInitialGemPack(packId);
                  setStoreOpen(true);
                }}
                onOpenBillingTerminal={(opts?: {
                  tab?: string;
                  planId?: string;
                  gemPackId?: string;
                }) => {
                  setStoreInitialTab(opts?.tab || 'plans');
                  if (opts?.planId) setStoreInitialPlan(opts.planId);
                  setStoreInitialGemPack(opts?.gemPackId || null);
                  setStoreOpen(true);
                }}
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
                onOpenAuth={(mode: 'signin' | 'signup') => handleOpenAuth(mode || 'signin')}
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
            onLoseHeart={handleLoseHeart}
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
            onOpenAuth={(mode: 'signin' | 'signup') => handleOpenAuth(mode || 'signin')}
            onSignOut={async () => {
              if (isSupabaseConfigured && supabase) {
                try {
                  await supabase.auth.signOut();
                } catch {
                  // ignore signOut errors
                }
              }
              setAuthUserId(null);
              setProfile((prev: any) => ({ ...prev, isGuest: true }));
            }}
            onClose={() => setSettingsOpen(false)}
          />
        )}
      </Suspense>

      {/* Auth Modal & Click / Payme / Uzum Pay Store Modal */}
      {authModalElement}
      {storeModalElement}
    </div>
  );
}
