import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  Compass,
  Crown,
  Flame,
  Gem,
  Gift,
  KeyRound,
  Languages,
  Layers,
  Lock,
  Play,
  Sparkles,
  Star,
  Volume2,
  X,
} from 'lucide-react';
import Mascot, { MascotFallback } from './Mascot';
import { TASK_MECHANICS, t } from '../data/courses';
import { playFanfare, playTokenTap, speakText } from '../utils/audio';
import {
  getSerpentineNodeOffset,
  buildSerpentineSvgPath,
  getOrderedCourseLessonIds,
  isSequentialNodeUnlocked,
  isSequentialUnitUnlocked,
  isBossCheckpointUnit,
  buildBossCheckpointLesson,
} from '../utils/engine';

const LazyMascot3D = lazy(() => import('./Mascot3D'));

function Mascot3D({ mood = 'idle', size = 136, onClick = undefined }) {
  return (
    <Suspense fallback={<MascotFallback mood={mood} size={size} onClick={onClick} />}>
      <LazyMascot3D mood={mood} size={size} onClick={onClick} />
    </Suspense>
  );
}

const SHERIK_QUOTES = [
  {
    uz: "Assalomu alaykum! Bugun yangi so'zlarni birga o'rganamizmi?",
    tip: 'Maslahat: Har kuni 15 daqiqa mashq qilish — ravon gapirish siri.',
  },
  {
    uz: "Barakalla! Do'ppimni kiyib sizga yordam berishga tayyorman.",
    tip: "TIPS tugmasini bosib, bo'lim grammatikasini ko'rib chiqing.",
  },
  {
    uz: "Xato qilishdan qo'rqmang! Har bir xato — yangi bilim demakdir.",
    tip: "Dars davomida xato qilingan savollar oxirida qayta so'raladi.",
  },
];

/**
 * Custom Flat Vector Duolingo Skill Node Artwork (Matches Screenshots 9138 & 9141)
 */
function SkillArtworkSvg({ unitIndex, unlocked }) {
  const kind = unitIndex % 7;

  if (!unlocked) {
    // Grayscale Duolingo locked silhouettes (burger, flower, fish, etc. — 9138 & 9141)
    if (kind === 3 || kind === 6) {
      // Burger silhouette (Food — 9138)
      return (
        <svg viewBox="0 0 48 48" className="w-11 h-11">
          <path d="M12 20 C12 12 36 12 36 20 Z" fill="#afafaf" />
          <path d="M10 24 Q16 21 24 24 T38 24" stroke="#9ca3af" strokeWidth="3" fill="none" strokeLinecap="round" />
          <rect x="12" y="27" width="24" height="4" rx="2" fill="#9ca3af" />
          <rect x="12" y="33" width="24" height="5" rx="2.5" fill="#afafaf" />
        </svg>
      );
    }
    if (kind === 4) {
      // Flower silhouette (Plurals — 9141)
      return (
        <svg viewBox="0 0 48 48" className="w-11 h-11">
          <circle cx="24" cy="18" r="6" fill="#afafaf" />
          <circle cx="18" cy="22" r="6" fill="#afafaf" />
          <circle cx="30" cy="22" r="6" fill="#afafaf" />
          <circle cx="24" cy="26" r="6" fill="#afafaf" />
          <circle cx="24" cy="22" r="4" fill="#9ca3af" />
          <path d="M24 28 C24 36 34 36 36 30 C30 28 26 30 24 28 Z" fill="#9ca3af" />
        </svg>
      );
    }
    if (kind === 5) {
      // Fish silhouette (Animals — 9141)
      return (
        <svg viewBox="0 0 48 48" className="w-11 h-11">
          <ellipse cx="22" cy="24" rx="11" ry="9" fill="#afafaf" />
          <polygon points="32,24 40,16 40,32" fill="#9ca3af" />
          <circle cx="17" cy="22" r="2" fill="#e5e5e5" />
        </svg>
      );
    }
  }

  // Unlocked vibrant Duolingo skill icons (9138 & 9141)
  if (kind === 0) {
    // Basics 1: White egg with green spots (Exact match to 9138 & 9141)
    return (
      <svg viewBox="0 0 48 48" className="w-11 h-11">
        <path
          d="M24 8 C15 8 11 20 11 29 C11 36 16.5 40 24 40 C31.5 40 37 36 37 29 C37 20 33 8 24 8 Z"
          fill="#ffffff"
        />
        <circle cx="21" cy="16" r="3.2" fill="#78d919" />
        <circle cx="16" cy="27" r="4.2" fill="#78d919" />
        <circle cx="29" cy="24" r="3.6" fill="#78d919" />
        <circle cx="26" cy="34" r="3" fill="#78d919" />
      </svg>
    );
  }

  if (kind === 1) {
    // Basics 2: Cracked hatching egg (9138)
    return (
      <svg viewBox="0 0 48 48" className="w-11 h-11">
        <path
          d="M24 9 C16 9 12 19 12 28 C12 35 17 39 24 39 C31 39 36 35 36 28 C36 19 32 9 24 9 Z"
          fill="#ffffff"
        />
        <polyline
          points="12,24 18,28 24,22 30,28 36,23"
          fill="none"
          stroke="#1cb0f6"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (kind === 2) {
    // Phrases: Overlapping speech bubbles (9138)
    return (
      <svg viewBox="0 0 48 48" className="w-11 h-11">
        <rect x="9" y="12" width="20" height="15" rx="6" fill="#ffffff" />
        <polygon points="14,27 11,33 19,27" fill="#ffffff" />
        <rect x="20" y="19" width="19" height="14" rx="6" fill="#ddf4ff" />
        <polygon points="33,33 36,38 29,33" fill="#ddf4ff" />
      </svg>
    );
  }

  if (kind === 3) {
    // Food: Burger (9138)
    return (
      <svg viewBox="0 0 48 48" className="w-11 h-11">
        <path d="M12 20 C12 11 36 11 36 20 Z" fill="#ffc800" />
        <path
          d="M10 24 Q16 21 24 24 T38 24"
          stroke="#58cc02"
          strokeWidth="3.5"
          fill="none"
          strokeLinecap="round"
        />
        <rect x="12" y="27" width="24" height="4.5" rx="2" fill="#b45309" />
        <rect x="12" y="33" width="24" height="5" rx="2.5" fill="#ffc800" />
      </svg>
    );
  }

  if (kind === 4) {
    // Plurals: Flower (9141)
    return (
      <svg viewBox="0 0 48 48" className="w-11 h-11">
        <circle cx="24" cy="16" r="6" fill="#ffffff" />
        <circle cx="17" cy="22" r="6" fill="#ffffff" />
        <circle cx="31" cy="22" r="6" fill="#ffffff" />
        <circle cx="24" cy="28" r="6" fill="#ffffff" />
        <circle cx="24" cy="22" r="4.5" fill="#ffc800" />
        <path d="M24 31 C24 38 34 38 36 32 C30 30 26 32 24 31 Z" fill="#58cc02" />
      </svg>
    );
  }

  if (kind === 5) {
    // Animals: Fish (9141)
    return (
      <svg viewBox="0 0 48 48" className="w-11 h-11">
        <ellipse cx="22" cy="24" rx="11" ry="9" fill="#ffffff" />
        <polygon points="31,24 40,16 40,32" fill="#ddf4ff" />
        <circle cx="17" cy="22" r="2" fill="#1cb0f6" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 48 48" className="w-11 h-11">
      <polygon
        points="24,9 28.5,18.5 39,20 31.5,27 33.5,37.5 24,32.5 14.5,37.5 16.5,27 9,20 19.5,18.5"
        fill="#ffffff"
      />
    </svg>
  );
}

/**
 * Duolingo Skill Circle with Outer Progress Track & Bottom-Right Crown Badge (Matches Screenshots 9138 & 9141)
 */
const SKILL_PALETTES = [
  { bg: '#ce82ff', lip: '#a552e6', text: '#ce82ff' }, // Purple (Basics 1 — 9138 & 9141)
  { bg: '#1cb0f6', lip: '#1899d6', text: '#1cb0f6' }, // Sky Blue
  { bg: '#58cc02', lip: '#46a302', text: '#58cc02' }, // Feather Green
  { bg: '#ff9600', lip: '#e07900', text: '#ff9600' }, // Orange
  { bg: '#ff4b4b', lip: '#d93838', text: '#ff4b4b' }, // Coral Red
];

function DuolingoSkillCircle({
  unitIndex,
  percent = 0,
  crowns = 0,
  unlocked = true,
  selected = false,
  isNewlyUnlocked = false,
  onClick,
  label,
}) {
  const size = 98;
  const strokeWidth = 7;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.max(0, Math.min(100, percent));
  const strokeDashoffset = circumference - (clamped / 100) * circumference;

  const palette = SKILL_PALETTES[unitIndex % SKILL_PALETTES.length];
  const innerBg = !unlocked ? '#e5e5e5' : clamped === 100 ? '#ffc800' : palette.bg;

  return (
    <div
      className={`relative inline-flex items-center justify-center select-none transition-transform ${
        selected ? 'scale-105' : 'hover:scale-103'
      } ${isNewlyUnlocked ? 'animate-node-unlock' : ''}`}
      style={{ width: size, height: size }}
    >
      {/* Outer Double-Ring Progress Track (Matches 9138 & 9141) */}
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="absolute inset-0 -rotate-90 transform pointer-events-none"
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#e5e5e5"
          strokeWidth={strokeWidth}
        />
        {unlocked && clamped > 0 && (
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="#ffc800"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            style={{ transition: 'stroke-dashoffset 500ms ease' }}
          />
        )}
      </svg>

      {/* Inner Colored Skill Circle */}
      <button
        type="button"
        onClick={onClick}
        aria-label={label}
        style={{ backgroundColor: innerBg }}
        className="w-[72px] h-[72px] rounded-full flex items-center justify-center relative transition-transform active:scale-95 shadow-inner cursor-pointer"
      >
        {isNewlyUnlocked && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full ring-4 ring-[#58cc02]/75 animate-unlock-halo"
          />
        )}
        <SkillArtworkSvg unitIndex={unitIndex} unlocked={unlocked} />
      </button>

      {/* Bottom-Right Crown Badge (Matches 9138 & 9141) */}
      <div
        className="absolute right-0 bottom-0.5 translate-x-1 flex items-center justify-center pointer-events-none"
        aria-hidden="true"
      >
        <div className="relative flex items-center justify-center">
          <Crown
            className={`w-7 h-7 stroke-[2.2] ${
              crowns > 0
                ? 'text-[#ffc800] fill-[#ffc800]'
                : 'text-[#e5e5e5] fill-[#e5e5e5] dark:text-slate-600 dark:fill-slate-600'
            }`}
          />
          {crowns > 0 && (
            <span className="absolute text-[10px] font-black text-amber-950 mt-0.5">
              {crowns}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

/**
 * Authentic Duolingo iOS Serpentine ("Ilon izi") Skill Path & PathView:
 * - Winding S-curve ("ilon izi") lesson/unit nodes with curved SVG connectors
 * - Inline Colored Speech-Bubble Popover when a node is tapped (9138 & 9141)
 * - Top-Right Floating Daily Goal Chest Ring + Golden Tooltip (9138 & 9150)
 * - "Skip to Level 1!" Key Test Modal (9149)
 * - Full 42-Unit Syllabus, 14 Contrastive Shifts & 50 Irregular Verbs Modal
 */
export default function PathView({
  course,
  script,
  completedNodes,
  claimedChests,
  previewAllUnits = false,
  onStartLesson,
  onClaimChest,
  onOpenGuidebook,
  onSelectTab,
  dailyXp,
  dailyGoal = 20,
  streak,
}) {
  const [sherikMood, setSherikMood] = useState('idle');
  const [quoteIdx, setQuoteIdx] = useState(0);
  const [showCoursePlan, setShowCoursePlan] = useState(false);
  const [planTab, setPlanTab] = useState('units'); // 'units' | 'contrastive' | 'verbs'
  const [selectedSectionId, setSelectedSectionId] = useState('all');
  const [justUnlockedNodeId, setJustUnlockedNodeId] = useState(null);

  // Selected unit ID for the inline Duolingo colored speech-bubble popover (9141)
  const [selectedPopoverUnitId, setSelectedPopoverUnitId] = useState(null);
  // Floating top-right Daily Goal chest tooltip (9150)
  const [showDailyGoalTooltip, setShowDailyGoalTooltip] = useState(false);
  // "Skip to Level 1!" modal triggered by the Key button inside the skill popover (9149)
  const [skipTestUnit, setSkipTestUnit] = useState(null);

  const prevActiveLessonRef = useRef(null);
  const prevCourseIdRef = useRef(course.id);
  const prevCompletedCountRef = useRef(completedNodes.length);
  const isReadyForUnlockAnimRef = useRef(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      isReadyForUnlockAnimRef.current = true;
    }, 150);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    setSelectedSectionId('all');
    setPlanTab('units');
    setSelectedPopoverUnitId(null);
  }, [course.id]);

  useEffect(() => {
    if (!showCoursePlan) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setShowCoursePlan(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showCoursePlan]);

  const handleMascotInteract = () => {
    playTokenTap();
    const nextIdx = (quoteIdx + 1) % SHERIK_QUOTES.length;
    setQuoteIdx(nextIdx);
    setSherikMood('happy');
    setTimeout(() => setSherikMood('idle'), 2200);
  };

  const allLessonNodes = getOrderedCourseLessonIds(course.units);

  const firstActiveLessonId =
    allLessonNodes.find((id) => !completedNodes.includes(id)) || null;

  // Auto-scroll smoothly to the user's current active (BOSHLASH) node when opening the Learn tab
  useEffect(() => {
    if (!firstActiveLessonId) return;
    const activeUnitIndex = course.units.findIndex((u) =>
      u.nodes.some((n) => n.id === firstActiveLessonId)
    );
    const scrollTimer = setTimeout(() => {
      const el = document.getElementById(`path-node-${firstActiveLessonId}`);
      if (el && typeof el.scrollIntoView === 'function') {
        el.scrollIntoView({
          behavior: 'smooth',
          block: activeUnitIndex > 0 ? 'center' : 'nearest',
        });
      }
    }, 120);
    return () => clearTimeout(scrollTimer);
  }, [course.id, selectedSectionId]);

  useEffect(() => {
    if (prevCourseIdRef.current !== course.id) {
      prevCourseIdRef.current = course.id;
      prevActiveLessonRef.current = firstActiveLessonId;
      prevCompletedCountRef.current = completedNodes.length;
      setJustUnlockedNodeId(null);
      return;
    }

    const prevActive = prevActiveLessonRef.current;
    const prevCount = prevCompletedCountRef.current;
    prevActiveLessonRef.current = firstActiveLessonId;
    prevCompletedCountRef.current = completedNodes.length;

    if (
      isReadyForUnlockAnimRef.current &&
      firstActiveLessonId &&
      prevActive &&
      firstActiveLessonId !== prevActive &&
      completedNodes.length > prevCount
    ) {
      setJustUnlockedNodeId(firstActiveLessonId);
      const nextUnit = course.units.find((u) =>
        u.nodes.some((n) => n.id === firstActiveLessonId)
      );
      if (nextUnit) {
        setSelectedPopoverUnitId(nextUnit.id);
      }
      const el = document.getElementById(`path-node-${firstActiveLessonId}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      const clearTimer = setTimeout(() => {
        setJustUnlockedNodeId(null);
      }, 1800);
      return () => clearTimeout(clearTimer);
    }
  }, [firstActiveLessonId, completedNodes.length, course.id]);

  const getUnitProgress = (unit) => {
    const lessonNodes = unit.nodes.filter((n) => n.type !== 'chest');
    const total = lessonNodes.length;
    if (total === 0) return { completed: 0, total: 0, percent: 0 };
    const completed = lessonNodes.filter((n) => completedNodes.includes(n.id)).length;
    const percent = Math.round((completed / total) * 100);
    return { completed, total, percent };
  };

  const isNodeUnlocked = (node, unitIndex, nodeIndex) =>
    isSequentialNodeUnlocked(
      course.units,
      completedNodes,
      unitIndex,
      nodeIndex,
      previewAllUnits
    );

  const isUnitUnlocked = (unitIndex) =>
    isSequentialUnitUnlocked(course.units, completedNodes, unitIndex, previewAllUnits);

  const handleLaunchNode = (node, unit, uIdx) => {
    if (!node || !unit) return;
    const isBossUnit = isBossCheckpointUnit(unit, uIdx);
    const isBossNode = Boolean(
      node.isBoss ||
        String(node.id || '').endsWith('-boss') ||
        (isBossUnit &&
          (node.type === 'crown' ||
            node.id ===
              unit.nodes.filter((n) => n.type !== 'chest').slice(-1)[0]?.id))
    );
    if (isBossNode) {
      const bossLesson = buildBossCheckpointLesson(unit, node, course.units, uIdx);
      onStartLesson(bossLesson, unit);
    } else {
      onStartLesson(node, unit);
    }
  };

  const visibleUnits =
    selectedSectionId === 'all' || !course.sections
      ? course.units
      : course.units.filter((u) => u.sectionId === selectedSectionId);

  const SHORT_CEFR_LABELS = {
    'sec-1': 'A0–A1',
    'sec-2': 'A1.2',
    'sec-3': 'A2',
    'sec-4': 'B1',
    'sec-5': 'B1+',
    'sec-6': 'B2',
    'sec-7': 'C1',
  };

  const dailyProgressPercent = Math.min(100, Math.round((dailyXp / dailyGoal) * 100));
  const xpRemaining = Math.max(0, dailyGoal - dailyXp);

  // Ring geometry for the floating top-right Daily Goal Chest Ring (9138 & 9150)
  const chestRingSize = 58;
  const chestStroke = 5;
  const chestRadius = (chestRingSize - chestStroke) / 2;
  const chestCircumference = 2 * Math.PI * chestRadius;
  const chestDashOffset =
    chestCircumference - (dailyProgressPercent / 100) * chestCircumference;

  return (
    <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 py-4 pb-28 lg:pb-12 space-y-5">
      {/* Compact Sub-Navigation Pills: CEFR Levels + Reja + Alifbo & Hikoyalar */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b-2 border-[#e5e5e5] dark:border-[#37464f]">
        <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto">
          <button
            type="button"
            onClick={() => {
              playTokenTap();
              setSelectedSectionId('all');
            }}
            className={`btn-tactile min-h-[34px] px-3 py-1 rounded-xl text-xs font-extrabold whitespace-nowrap shrink-0 ${
              selectedSectionId === 'all'
                ? 'btn-emerald'
                : 'btn-surface text-slate-600 dark:text-slate-300'
            }`}
          >
            {t('Barchasi', script)}
          </button>

          {course.sections &&
            course.sections.map((sec) => {
              const isSelected = selectedSectionId === sec.id;
              const shortLabel = SHORT_CEFR_LABELS[sec.id] || sec.cefr;
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => {
                    playTokenTap();
                    setSelectedSectionId(sec.id);
                  }}
                  className={`btn-tactile min-h-[34px] px-2.5 py-1 rounded-xl text-xs font-mono font-extrabold whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'ios-card-selected'
                      : 'btn-surface text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {shortLabel}
                </button>
              );
            })}
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {onSelectTab && (
            <>
              <button
                type="button"
                onClick={() => {
                  playTokenTap();
                  onSelectTab('alphabet');
                }}
                className="lg:hidden btn-tactile min-h-[34px] btn-surface px-2.5 py-1 rounded-xl text-xs font-extrabold text-[#1cb0f6] flex items-center gap-1"
              >
                <Languages className="w-3.5 h-3.5" />
                <span>{t('Alifbo', script)}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  playTokenTap();
                  onSelectTab('stories');
                }}
                className="lg:hidden btn-tactile min-h-[34px] btn-surface px-2.5 py-1 rounded-xl text-xs font-extrabold text-[#ff9600] flex items-center gap-1"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>{t('Hikoyalar', script)}</span>
              </button>
            </>
          )}

          <button
            type="button"
            onClick={() => {
              playTokenTap();
              setShowCoursePlan(true);
            }}
            aria-label={t("O'quv Rejasi va Jadval", script)}
            className="btn-tactile min-h-[34px] btn-surface px-3 py-1 rounded-xl text-xs font-extrabold text-[#1cb0f6] flex items-center gap-1.5 whitespace-nowrap"
          >
            <Layers className="w-3.5 h-3.5 text-[#1cb0f6]" />
            <span>{t('Reja & Jadval', script)}</span>
          </button>
        </div>
      </div>

      {/* Main 2-Column Layout: Duolingo Serpentine ("Ilon izi") Skill Path + Right Companion Sidebar */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
        {/* Left/Center Column: Serpentine ("Ilon izi") Winding Lesson Trail */}
        <div className="xl:col-span-7 relative pt-2">
          {/* Floating Top-Right Daily Goal Chest Progress Ring + Golden Tooltip (Matches 9138 & 9150) */}
          <div className="absolute right-0 top-0 z-20 flex flex-col items-end">
            <button
              type="button"
              onClick={() => {
                playTokenTap();
                setShowDailyGoalTooltip((v) => !v);
              }}
              aria-label={`Daily Goal: ${dailyXp}/${dailyGoal} XP`}
              className="flex flex-col items-center group cursor-pointer"
            >
              <div
                className="relative flex items-center justify-center bg-white dark:bg-[#1b2b32] rounded-full shadow-xs"
                style={{ width: chestRingSize, height: chestRingSize }}
              >
                <svg
                  width={chestRingSize}
                  height={chestRingSize}
                  viewBox={`0 0 ${chestRingSize} ${chestRingSize}`}
                  className="-rotate-90 transform"
                >
                  <circle
                    cx={chestRingSize / 2}
                    cy={chestRingSize / 2}
                    r={chestRadius}
                    fill="none"
                    stroke="#e5e5e5"
                    strokeWidth={chestStroke}
                  />
                  <circle
                    cx={chestRingSize / 2}
                    cy={chestRingSize / 2}
                    r={chestRadius}
                    fill="none"
                    stroke="#ffc800"
                    strokeWidth={chestStroke}
                    strokeLinecap="round"
                    strokeDasharray={chestCircumference}
                    strokeDashoffset={chestDashOffset}
                  />
                </svg>

                {/* Golden Treasure Chest Icon inside Ring (9138) */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-7 h-6 rounded-md bg-[#ffc800] border-b-2 border-[#e5b400] flex flex-col items-center justify-center">
                    <div className="w-full h-1.5 bg-[#d97706] flex items-center justify-center">
                      <div className="w-1.5 h-2 bg-white rounded-xs" />
                    </div>
                  </div>
                </div>
              </div>

              {/* "10 XP" Pill directly below the ring (9138) */}
              <span className="-mt-2 px-2.5 py-0.5 rounded-full bg-white dark:bg-[#1b2b32] border-2 border-[#e5e5e5] dark:border-[#37464f] text-[11px] font-black text-slate-400 tabular-nums shadow-2xs">
                {dailyXp} XP
              </span>
            </button>

            {/* Golden Speech-Bubble Tooltip (Exact Match to Screenshot 9150) */}
            {showDailyGoalTooltip && (
              <div className="mt-2.5 w-64 sm:w-72 rounded-2xl bg-[#ffc800] text-amber-950 p-4 shadow-xl relative animate-pop text-left">
                <div
                  aria-hidden="true"
                  className="w-4 h-4 rotate-45 bg-[#ffc800] absolute -top-2 right-6"
                />
                <h4 className="text-sm sm:text-base font-black text-white drop-shadow-2xs">
                  {t(`Kunlik Maqsad: ${dailyXp}/${dailyGoal} XP`, script)}
                </h4>
                <p className="text-xs sm:text-sm font-bold text-white/95 mt-1 leading-snug">
                  {xpRemaining > 0
                    ? t(
                        `Kunlik maqsadingizga yetish uchun yana ${xpRemaining} XP to'plang!`,
                        script
                      )
                    : t('Barakalla! Bugungi kunlik maqsadingiz bajarildi!', script)}
                </p>
              </div>
            )}
          </div>

          {/* Serpentine ("Ilon izi") Winding Nodes */}
          <div className="flex flex-col items-center pt-4 pb-6">
            {visibleUnits.map((unit, seqIdx) => {
              const uIdx = course.units.findIndex((item) => item.id === unit.id);
              const prog = getUnitProgress(unit);
              const lessonNodes = unit.nodes.filter((n) => n.type !== 'chest');
              const firstLessonNode = lessonNodes[0] || unit.nodes[0];
              const unitUnlocked = isUnitUnlocked(uIdx);
              const isBossUnit = isBossCheckpointUnit(unit, uIdx);

              const targetLessonNode =
                lessonNodes.find((n) => !completedNodes.includes(n.id)) ||
                firstLessonNode;

              const isCurrentActiveUnit =
                unitUnlocked &&
                prog.percent < 100 &&
                unit.nodes.some((n) => n.id === firstActiveLessonId);

              const isUnitSelected = selectedPopoverUnitId === unit.id;
              const hasNewlyUnlockedNode = unit.nodes.some(
                (n) => n.id === justUnlockedNodeId
              );

              // Serpentine ("ilon izi") horizontal offset for this node and the next node
              const { xOffset } = getSerpentineNodeOffset(seqIdx, 84);
              const hasNext = seqIdx + 1 < visibleUnits.length;
              const nextOffset = hasNext
                ? getSerpentineNodeOffset(seqIdx + 1, 84).xOffset
                : 0;
              const svgConnectorPath = hasNext
                ? buildSerpentineSvgPath(xOffset, nextOffset, 320, 34)
                : '';

              const palette = SKILL_PALETTES[uIdx % SKILL_PALETTES.length];
              const bgHex = unitUnlocked ? palette.bg : '#e5e5e5';
              const textHex = unitUnlocked ? palette.text : '#afafaf';

              const shortTitle =
                uIdx === 0
                  ? `Basics 1 · ${t('Salomlashish', script)}`
                  : uIdx === 1
                  ? `Basics 2 · ${t('Artikllar', script)}`
                  : uIdx === 2
                  ? `Phrases · ${t("Ko'plik", script)}`
                  : uIdx === 3
                  ? `Food · ${t('Oila & Taom', script)}`
                  : t(unit.title.split(':')[0].split(',')[0], script);

              return (
                <div
                  key={unit.id}
                  className="w-full max-w-[340px] flex flex-col items-center relative"
                >
                  {/* Shifted Serpentine Node Box */}
                  <div
                    id={
                      targetLessonNode
                        ? `path-node-${targetLessonNode.id}`
                        : `unit-${unit.id}`
                    }
                    style={{ transform: `translateX(${xOffset}px)` }}
                    className="flex flex-col items-center text-center w-36 relative z-10 transition-transform duration-300"
                  >
                    {/* Floating "BOSHLASH / START" Crown Tag on Current Active Unit */}
                    {isCurrentActiveUnit && !isUnitSelected && (
                      <button
                        type="button"
                        onClick={() => {
                          playTokenTap();
                          setSelectedPopoverUnitId(unit.id);
                        }}
                        className="mb-1 px-3 py-1 rounded-xl bg-white dark:bg-[#1b2b32] border-2 border-[#e5e5e5] dark:border-[#37464f] shadow-md text-[11px] font-black uppercase tracking-wider text-[#58cc02] animate-bounce cursor-pointer relative"
                      >
                        <span>{t('BOSHLASH', script)}</span>
                        <span
                          aria-hidden="true"
                          className="w-2.5 h-2.5 rotate-45 bg-white dark:bg-[#1b2b32] border-r-2 border-b-2 border-[#e5e5e5] dark:border-[#37464f] absolute -bottom-1.5 left-1/2 -translate-x-1/2"
                        />
                      </button>
                    )}

                    {/* Every 6th Unit Boss Checkpoint Badge */}
                    {isBossUnit && (
                      <span className="mb-1 px-2.5 py-0.5 rounded-lg bg-[#ffc800] text-amber-950 text-[10px] font-black uppercase tracking-wider shadow-xs inline-flex items-center gap-1">
                        <Crown className="w-3 h-3 fill-amber-950 text-amber-950" />
                        <span>BOSS · +50 💎</span>
                      </span>
                    )}

                    <DuolingoSkillCircle
                      unitIndex={uIdx}
                      percent={prog.percent}
                      crowns={prog.completed}
                      unlocked={unitUnlocked}
                      selected={isUnitSelected}
                      isNewlyUnlocked={hasNewlyUnlockedNode}
                      label={`${t(unit.title, script)} (${prog.percent}%) — ${
                        unitUnlocked
                          ? t('Darsni boshlash', script)
                          : t('Qulflangan', script)
                      }`}
                      onClick={() => {
                        playTokenTap();
                        if (isUnitSelected && unitUnlocked && targetLessonNode) {
                          handleLaunchNode(targetLessonNode, unit, uIdx);
                        } else {
                          setSelectedPopoverUnitId(
                            isUnitSelected ? null : unit.id
                          );
                        }
                      }}
                    />

                    <span
                      className={`mt-1.5 text-xs sm:text-sm font-black leading-tight line-clamp-2 ${
                        unitUnlocked
                          ? 'text-slate-700 dark:text-slate-100'
                          : 'text-[#afafaf] dark:text-slate-500'
                      }`}
                    >
                      {shortTitle}
                    </span>
                  </div>

                  {/* Inline Colored Speech-Bubble Popover directly below the selected node (Matches 9141) */}
                  {isUnitSelected && (
                    <div className="w-full max-w-md px-1 pt-3 pb-2 z-20 animate-pop">
                      <div
                        style={{ backgroundColor: bgHex }}
                        className={`relative rounded-3xl p-5 space-y-3.5 shadow-lg ${
                          unitUnlocked ? 'text-white' : 'text-slate-500'
                        }`}
                      >
                        {/* Upward Pointer Triangle aligned with the node's serpentine X offset */}
                        <div
                          aria-hidden="true"
                          style={{
                            backgroundColor: bgHex,
                            left: `calc(50% + ${Math.max(-110, Math.min(110, xOffset))}px)`,
                          }}
                          className="w-4 h-4 rotate-45 absolute -top-2 -translate-x-1/2"
                        />

                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <div className="text-lg font-black leading-tight flex items-center gap-2">
                              <span>
                                {t('Level', script)} {prog.completed}/{prog.total}
                              </span>
                              {isBossUnit && (
                                <span className="px-2 py-0.5 rounded-lg bg-[#ffc800] text-amber-950 text-[10px] font-black uppercase">
                                  BOSS CHECKPOINT
                                </span>
                              )}
                            </div>
                            <div className="text-sm font-semibold opacity-95">
                              {t('Lesson', script)} {prog.completed}/{prog.total} ·{' '}
                              {t(unit.title, script)}
                            </div>
                          </div>

                          {/* Top-Right Key Button ("Skip to Level 1!" — Matches 9141 & 9149) */}
                          <button
                            type="button"
                            onClick={() => {
                              playTokenTap();
                              setSkipTestUnit({
                                unit,
                                uIdx,
                                lessonNode:
                                  lessonNodes[lessonNodes.length - 1] ||
                                  targetLessonNode,
                              });
                            }}
                            title={t('Skip to Level 1! (Sinov orqali oʻtish)', script)}
                            className="w-12 h-12 rounded-2xl border-2 border-black/15 bg-black/10 hover:bg-black/20 flex items-center justify-center shrink-0 transition-transform active:scale-95"
                          >
                            <KeyRound className="w-6 h-6" />
                          </button>
                        </div>

                        {/* Sequential Unit Nodes List (Node N unlocks Node N+1; Boss node awards Crown + 50 Gems) */}
                        <div className="space-y-1.5 pt-0.5">
                          {unit.nodes.map((n, nIdx) => {
                            const nodeUnlocked = isNodeUnlocked(n, uIdx, nIdx);
                            const nodeDone =
                              n.type === 'chest'
                                ? claimedChests.includes(n.id)
                                : completedNodes.includes(n.id);
                            const isNodeBoss = Boolean(
                              n.isBoss ||
                                String(n.id || '').endsWith('-boss') ||
                                (isBossUnit && n.type === 'crown')
                            );

                            return (
                              <button
                                key={n.id}
                                type="button"
                                disabled={!nodeUnlocked}
                                onClick={() => {
                                  if (!nodeUnlocked) return;
                                  playTokenTap();
                                  if (n.type === 'chest') {
                                    onClaimChest(n);
                                  } else {
                                    handleLaunchNode(n, unit, uIdx);
                                  }
                                }}
                                className={`w-full px-3.5 py-2 rounded-xl border border-black/15 flex items-center justify-between gap-2 text-xs font-extrabold transition-colors text-left ${
                                  nodeUnlocked
                                    ? 'bg-black/15 hover:bg-black/25 cursor-pointer'
                                    : 'bg-black/5 opacity-60 cursor-not-allowed'
                                }`}
                              >
                                <span className="truncate flex items-center gap-1.5">
                                  {n.type === 'chest' ? (
                                    <Gift className="w-3.5 h-3.5 shrink-0" />
                                  ) : isNodeBoss ? (
                                    <Crown className="w-3.5 h-3.5 text-[#ffc800] fill-[#ffc800] shrink-0" />
                                  ) : nodeDone ? (
                                    <Check className="w-3.5 h-3.5 shrink-0" />
                                  ) : !nodeUnlocked ? (
                                    <Lock className="w-3.5 h-3.5 shrink-0" />
                                  ) : (
                                    <Play className="w-3.5 h-3.5 fill-current shrink-0" />
                                  )}
                                  <span className="truncate">{t(n.title, script)}</span>
                                </span>
                                <span className="font-mono text-[10px] shrink-0">
                                  {nodeDone
                                    ? t('Tugallangan', script)
                                    : isNodeBoss
                                    ? '+1 Toj · +50 💎'
                                    : n.type === 'chest'
                                    ? `+${n.gemReward || 40} 💎`
                                    : `+${n.xpReward || 10} XP`}
                                </span>
                              </button>
                            );
                          })}
                        </div>

                        {/* Full-Width TIPS Button (Matches 9141) */}
                        <button
                          type="button"
                          onClick={() => {
                            playTokenTap();
                            onOpenGuidebook(unit);
                          }}
                          className="w-full py-3 rounded-2xl border-2 border-black/15 bg-white/10 hover:bg-white/20 text-sm font-black uppercase tracking-wider transition-transform active:scale-98"
                        >
                          {t("TIPS (QO'LLANMA)", script)}
                        </button>

                        {/* Full-Width White START +10 XP Button (Matches 9141) */}
                        <button
                          type="button"
                          disabled={!unitUnlocked}
                          onClick={() => {
                            if (!unitUnlocked || !targetLessonNode) return;
                            playTokenTap();
                            handleLaunchNode(targetLessonNode, unit, uIdx);
                          }}
                          style={{ color: unitUnlocked ? textHex : '#9ca3af' }}
                          className={`w-full py-3.5 rounded-2xl bg-white border-b-4 border-black/15 text-sm font-black uppercase tracking-wider transition-transform ${
                            unitUnlocked
                              ? 'active:translate-y-0.5 cursor-pointer'
                              : 'opacity-65 cursor-not-allowed'
                          }`}
                        >
                          {unitUnlocked
                            ? isBossUnit &&
                              (targetLessonNode?.isBoss ||
                                String(targetLessonNode?.id || '').endsWith('-boss') ||
                                targetLessonNode?.type === 'crown')
                              ? `${t('BOSS SINOVINI BOSHLASH (+1 TOJ · +50 OLMOS)', script)}`
                              : `${t('START', script)} +${
                                  targetLessonNode?.xpReward || 10
                                } XP`
                            : t('OLDINGI DARSNI TUGATING (LOCKED)', script)}
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Curved S-Shape ("Ilon izi") Connector to the Next Node */}
                  {hasNext && (
                    <svg
                      width={320}
                      height={34}
                      viewBox="0 0 320 34"
                      aria-hidden="true"
                      className="pointer-events-none my-0.5 overflow-visible"
                    >
                      <path
                        d={svgConnectorPath}
                        fill="none"
                        stroke={prog.percent === 100 ? '#ffc800' : unitUnlocked ? '#58cc02' : '#e5e5e5'}
                        strokeOpacity={unitUnlocked ? 0.35 : 0.7}
                        strokeWidth="10"
                        strokeLinecap="round"
                      />
                      <path
                        d={svgConnectorPath}
                        fill="none"
                        stroke={prog.percent === 100 ? '#ffc800' : unitUnlocked ? '#58cc02' : '#cbd5e1'}
                        strokeWidth="3.5"
                        strokeDasharray="6 6"
                        strokeLinecap="round"
                      />
                    </svg>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Sticky Daily Goal & 3D Sherik Companion */}
        <aside className="xl:col-span-5 space-y-6 xl:sticky xl:top-20">
          {/* 3D Sherik Companion Card with iOS Speech Bubble */}
          <div className="rounded-3xl apple-glass p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-extrabold text-[#58cc02] uppercase tracking-wider">
                  {t('3D Interaktiv Hamroh', script)}
                </span>
                <h3 className="text-lg font-black text-slate-900 dark:text-white">
                  {t("Sherik — O'zbek Arsloni", script)}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSherikMood('speaking');
                  speakText(
                    course.id === 'en'
                      ? 'Hello my friend! Let us master English from A0 to C1 together!'
                      : course.id === 'ru'
                      ? 'Привет мой друг! Давай учить русский язык!'
                      : '안녕하세요 친구! 함께 한국어를 배워요!',
                    course.speechLang,
                    () => setSherikMood('speaking'),
                    () => setSherikMood('idle')
                  );
                }}
                className="btn-tactile min-h-[42px] btn-cyan px-3.5 py-2 rounded-xl text-xs font-extrabold flex items-center gap-1.5 whitespace-nowrap"
              >
                <Volume2 className="w-4 h-4" />
                <span>{t('Salomlashish', script)}</span>
              </button>
            </div>

            <div className="relative ios-speech-bubble p-4 space-y-1">
              <p className="text-sm font-extrabold text-slate-800 dark:text-slate-100 leading-snug">
                “{t(SHERIK_QUOTES[quoteIdx].uz, script)}”
              </p>
              <p className="text-xs font-bold text-[#58cc02]">
                {t(SHERIK_QUOTES[quoteIdx].tip, script)}
              </p>
              <div
                aria-hidden="true"
                className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 w-4 h-4 rotate-45 bg-white dark:bg-[#1b2b32] border-r-2 border-b-2 border-[#e5e5e5] dark:border-[#37464f]"
              />
            </div>

            <div className="flex flex-col items-center justify-center py-2 apple-glass-well rounded-2xl">
              <Mascot
                mood={sherikMood}
                size={175}
                onClick={handleMascotInteract}
                script={script}
              />
              <p className="text-[11px] font-bold text-slate-500 dark:text-slate-400 pb-2">
                {t('Sherikning ustiga bosing yoki sichqonchani harakatlantiring', script)}
              </p>
            </div>
          </div>
        </aside>
      </div>

      {/* =====================================================================
          "SKIP TO LEVEL 1!" TEST MODAL (Exact Match to Screenshot 9149)
         ===================================================================== */}
      {skipTestUnit && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white dark:bg-[#1b2b32] border-2 border-[#e5e5e5] dark:border-[#37464f] rounded-3xl max-w-sm w-full p-7 text-center space-y-6 shadow-2xl animate-pop">
            {/* Golden Key-in-Lock with Wings/Sparkles Illustration (Matches 9149) */}
            <div className="relative w-32 h-32 mx-auto flex items-center justify-center">
              <div className="w-24 h-24 rounded-full bg-[#fff3d1] border-4 border-[#ffc800] flex items-center justify-center shadow-md">
                <KeyRound className="w-12 h-12 text-[#ff9600]" />
              </div>
              <Sparkles className="w-6 h-6 text-[#ffc800] absolute top-1 right-1 animate-bounce" />
              <Sparkles className="w-5 h-5 text-[#1cb0f6] absolute bottom-2 left-1" />
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl font-black text-slate-800 dark:text-white">
                {t('Skip to Level 1!', script)}
              </h3>
              <p className="text-sm font-medium text-slate-500 dark:text-slate-300 leading-relaxed">
                {t(
                  `Keyingi darajaga sakrab o'tish uchun "${skipTestUnit.unit.title}" bo'yicha sinov testidan o'ting.`,
                  script
                )}
              </p>
            </div>

            <div className="space-y-3 pt-1">
              <button
                type="button"
                onClick={() => {
                  playTokenTap();
                  const { unit, lessonNode, uIdx } = skipTestUnit;
                  setSkipTestUnit(null);
                  if (lessonNode) {
                    handleLaunchNode(lessonNode, unit, uIdx);
                  }
                }}
                className="btn-tactile btn-cyan w-full py-4 rounded-2xl text-sm font-black uppercase tracking-wider"
              >
                {t('START TEST (TESTNI BOSHLASH)', script)}
              </button>

              <button
                type="button"
                onClick={() => {
                  playTokenTap();
                  setSkipTestUnit(null);
                }}
                className="w-full py-2 text-sm font-black uppercase tracking-wider text-[#1cb0f6] hover:opacity-80"
              >
                {t("NO THANKS (YO'Q, RAHMAT)", script)}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Full Course Plan, 14 Contrastive Shifts & 50 Irregular Verbs Modal */}
      {showCoursePlan && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t("To'liq O'quv Rejasi va Jadval", script)}
          className="fixed inset-0 top-[57px] lg:left-64 z-40 bg-slate-900/60 backdrop-blur-sm flex items-start sm:items-center justify-center p-4 sm:p-6 overflow-y-auto"
        >
          <div className="apple-glass rounded-3xl max-w-5xl w-full max-h-[84vh] overflow-y-auto p-5 sm:p-6 space-y-6 animate-pop">
            <div className="flex items-start justify-between gap-4 border-b-2 border-[#e5e5e5] dark:border-[#37464f] pb-4">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-2 text-xs font-mono font-extrabold text-[#58cc02]">
                  <span className="px-2 py-0.5 rounded-md bg-[#d7ffb8] dark:bg-emerald-500/20 text-[#2b5900] dark:text-[#d7ffb8]">
                    {course.code}
                  </span>
                  <span>{t("TO'LIQ O'QUV REJASI & QIYOSIY TAHLIL", script)}</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                  {t(course.name, script)} · {course.units.length}{' '}
                  {t("Bo'limli Bosqich Xaritasi", script)}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => {
                  playTokenTap();
                  setShowCoursePlan(false);
                }}
                aria-label={t("O'quv rejasini yopish", script)}
                className="btn-tactile min-h-[42px] btn-surface px-3.5 py-2 rounded-xl text-xs font-extrabold text-slate-700 dark:text-slate-200 flex items-center gap-1.5 shrink-0"
              >
                <span>{t('Yopish', script)}</span>
                <X className="w-4 h-4" />
              </button>
            </div>

            {(course.contrastiveMatrix || course.irregularVerbs) && (
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    playTokenTap();
                    setPlanTab('units');
                  }}
                  className={`btn-tactile px-4 py-2 rounded-2xl text-xs font-extrabold ${
                    planTab === 'units' ? 'btn-emerald' : 'btn-surface'
                  }`}
                >
                  {t(`42 Bo'lim Jadvali (A0 → C1)`, script)}
                </button>
                {course.contrastiveMatrix && (
                  <button
                    type="button"
                    onClick={() => {
                      playTokenTap();
                      setPlanTab('contrastive');
                    }}
                    className={`btn-tactile px-4 py-2 rounded-2xl text-xs font-extrabold ${
                      planTab === 'contrastive' ? 'btn-cyan' : 'btn-surface'
                    }`}
                  >
                    {t('14 Qiyosiy Tilshunoslik Qoidasi (SOV vs SVO)', script)}
                  </button>
                )}
                {course.irregularVerbs && (
                  <button
                    type="button"
                    onClick={() => {
                      playTokenTap();
                      setPlanTab('verbs');
                    }}
                    className={`btn-tactile px-4 py-2 rounded-2xl text-xs font-extrabold ${
                      planTab === 'verbs' ? 'btn-amber' : 'btn-surface'
                    }`}
                  >
                    {t("50 Muhim Noto'g'ri Fe'l (V1-V2-V3)", script)}
                  </button>
                )}
              </div>
            )}

            {planTab === 'units' && (
              <div className="overflow-x-auto rounded-2xl apple-glass-well">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b-2 border-[#e5e5e5] dark:border-[#37464f] text-[11px] font-extrabold text-slate-500 dark:text-slate-300 uppercase">
                      <th className="py-3 px-3.5">{t("Bo'lim", script)}</th>
                      <th className="py-3 px-3.5">{t('Mavzu', script)}</th>
                      <th className="py-3 px-3.5">{t('Grammatik Fokus', script)}</th>
                      <th className="py-3 px-3.5 text-right">{t('Amal', script)}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-slate-700/60 text-xs">
                    {course.units.map((u, uIdx) => {
                      const prog = getUnitProgress(u);
                      const lessonNodes = u.nodes.filter((n) => n.type !== 'chest');
                      const targetNode =
                        lessonNodes.find((n) => !completedNodes.includes(n.id)) ||
                        lessonNodes[0] ||
                        u.nodes[0];
                      const unitUnlocked = isUnitUnlocked(uIdx);
                      const isBossUnit = isBossCheckpointUnit(u, uIdx);
                      return (
                        <tr
                          key={u.id}
                          className="hover:bg-white/60 dark:hover:bg-white/[0.04] transition-colors"
                        >
                          <td className="py-3 px-3.5 font-mono font-extrabold text-[#58cc02] whitespace-nowrap">
                            {String(u.number).padStart(2, '0')}-{t("Bo'lim", script)} ({prog.percent}
                            %)
                            {isBossUnit ? ' · 👑 BOSS' : ''}
                          </td>
                          <td className="py-3 px-3.5 font-extrabold text-slate-900 dark:text-white">
                            {t(u.title, script)}
                          </td>
                          <td className="py-3 px-3.5 font-medium text-slate-700 dark:text-slate-200">
                            {t(u.grammarFocus || '', script)}
                          </td>
                          <td className="py-3 px-3.5 text-right whitespace-nowrap">
                            <button
                              type="button"
                              disabled={!unitUnlocked}
                              onClick={() => {
                                if (!unitUnlocked) return;
                                playTokenTap();
                                setShowCoursePlan(false);
                                handleLaunchNode(targetNode, u, uIdx);
                              }}
                              className={`btn-tactile px-3.5 py-2 rounded-xl text-[11px] font-extrabold inline-flex items-center gap-1.5 ${
                                unitUnlocked
                                  ? 'btn-emerald'
                                  : 'btn-surface text-slate-400 opacity-60 cursor-not-allowed'
                              }`}
                            >
                              {!unitUnlocked && <Lock className="w-3 h-3" />}
                              <span>
                                {unitUnlocked ? t('Mashq', script) : t('Qulflangan', script)}
                              </span>
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}

            {planTab === 'contrastive' && course.contrastiveMatrix && (
              <div className="overflow-x-auto rounded-2xl apple-glass-well">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b-2 border-[#e5e5e5] dark:border-[#37464f] text-[11px] font-extrabold text-slate-500 dark:text-slate-300 uppercase">
                      <th className="py-3 px-3">#</th>
                      <th className="py-3 px-3">{t('Grammatik Xususiyat', script)}</th>
                      <th className="py-3 px-3">{t("O'zbek Tili (SOV)", script)}</th>
                      <th className="py-3 px-3">{t('Ingliz Tili (SVO)', script)}</th>
                      <th className="py-3 px-3">{t('Tipik Tuzoq (✗ → ✓)', script)}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-slate-700/60">
                    {course.contrastiveMatrix.map((row) => (
                      <tr key={row.id}>
                        <td className="py-3 px-3 font-mono font-extrabold text-[#58cc02]">
                          {String(row.id).padStart(2, '0')}
                        </td>
                        <td className="py-3 px-3 font-extrabold text-slate-900 dark:text-white">
                          {t(row.feature, script)}
                        </td>
                        <td className="py-3 px-3 font-medium text-slate-600 dark:text-slate-300">
                          {t(row.uzbek, script)}
                        </td>
                        <td className="py-3 px-3 font-bold text-[#1cb0f6]">
                          {t(row.english, script)}
                        </td>
                        <td className="py-3 px-3 font-mono text-[11px] text-[#d97706] dark:text-[#ffc800]">
                          {row.trap}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {planTab === 'verbs' && course.irregularVerbs && (
              <div className="overflow-x-auto rounded-2xl apple-glass-well">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b-2 border-[#e5e5e5] dark:border-[#37464f] text-[11px] font-extrabold text-slate-500 dark:text-slate-300 uppercase">
                      <th className="py-3 px-3">#</th>
                      <th className="py-3 px-3">V1</th>
                      <th className="py-3 px-3">V2</th>
                      <th className="py-3 px-3">V3</th>
                      <th className="py-3 px-3">{t("Ma'nosi", script)}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-slate-700/60">
                    {course.irregularVerbs.map((v) => (
                      <tr key={v.num}>
                        <td className="py-2.5 px-3 font-mono text-slate-400">
                          {String(v.num).padStart(2, '0')}
                        </td>
                        <td className="py-2.5 px-3 font-mono font-extrabold">{v.v1}</td>
                        <td className="py-2.5 px-3 font-mono font-bold text-[#58cc02]">{v.v2}</td>
                        <td className="py-2.5 px-3 font-mono font-bold text-[#1cb0f6]">{v.v3}</td>
                        <td className="py-2.5 px-3 font-bold text-[#d97706]">{t(v.uz, script)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
