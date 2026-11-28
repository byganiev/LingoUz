import React, { Suspense, lazy, useEffect, useState } from 'react';
import {
  ArrowLeft,
  Check,
  ChevronRight,
  Compass,
  Flame,
  Sparkles,
  Sun,
  Moon,
  Volume2,
} from 'lucide-react';
import { MascotFallback } from './Mascot';
import { t } from '../data/courses';

const LazyMascot3D = lazy(() => import('./Mascot3D'));

function Mascot3D({ mood = 'idle', size = 136, onClick = undefined }) {
  return (
    <Suspense fallback={<MascotFallback mood={mood} size={size} onClick={onClick} />}>
      <LazyMascot3D mood={mood} size={size} onClick={onClick} />
    </Suspense>
  );
}
import { playFanfare, playSuccess, playTokenTap, speakText } from '../utils/audio';

const ONBOARDING_LANGUAGES = [
  {
    id: 'en',
    courseId: 'en',
    name: 'Ingliz tili (CEFR A0–C1)',
    enName: 'English',
    learners: '145,000+',
    badge: '42 boʻlim · Toʻliq kurs',
    flag: (
      <svg viewBox="0 0 36 26" className="w-9 h-6 rounded-md shadow-sm shrink-0">
        <rect width="36" height="26" rx="4" fill="#012169" />
        <path d="M0 0L36 26M36 0L0 26" stroke="#FFF" strokeWidth="4" />
        <path d="M0 0L36 26M36 0L0 26" stroke="#C8102E" strokeWidth="2" />
        <path d="M18 0V26M0 13H36" stroke="#FFF" strokeWidth="6" />
        <path d="M18 0V26M0 13H36" stroke="#C8102E" strokeWidth="3.5" />
      </svg>
    ),
  },
  {
    id: 'ru',
    courseId: 'ru',
    name: 'Rus tili (Kirill va Muloqot)',
    enName: 'Russian',
    learners: '64,000+',
    badge: '33 harf · Jonli suhbat',
    flag: (
      <svg viewBox="0 0 36 26" className="w-9 h-6 rounded-md shadow-sm shrink-0">
        <rect width="36" height="26" rx="4" fill="#FFF" />
        <rect y="8.6" width="36" height="8.7" fill="#0039A6" />
        <rect y="17.3" width="36" height="8.7" fill="#D52B1E" />
        <rect width="36" height="26" rx="4" fill="none" stroke="#CBD5E1" strokeWidth="1" />
      </svg>
    ),
  },
  {
    id: 'ko',
    courseId: 'ko',
    name: 'Koreys tili (Hangul & TOPIK)',
    enName: 'Korean',
    learners: '52,000+',
    badge: '24 Hangul · K-madaniyat',
    flag: (
      <svg viewBox="0 0 36 26" className="w-9 h-6 rounded-md shadow-sm shrink-0">
        <rect width="36" height="26" rx="4" fill="#FFF" stroke="#CBD5E1" strokeWidth="1" />
        <circle cx="18" cy="13" r="6" fill="#CD2E3A" />
        <path d="M12 13a6 6 0 0 0 12 0 3 3 0 0 0-6 0 3 3 0 0 1-6 0z" fill="#0047A0" />
      </svg>
    ),
  },
  {
    id: 'en_ielts',
    courseId: 'en',
    name: "O'rta va Akademik Ingliz tili (IELTS B1–C1)",
    enName: 'Intermediate English',
    learners: '38,000+',
    badge: 'Inversiya · C1 Akademik',
    flag: (
      <svg viewBox="0 0 36 26" className="w-9 h-6 rounded-md shadow-sm shrink-0">
        <rect width="36" height="26" rx="4" fill="#B22234" />
        <path
          d="M0 4h36M0 8h36M0 12h36M0 16h36M0 20h36M0 24h36"
          stroke="#FFF"
          strokeWidth="2"
        />
        <rect width="16" height="14" rx="2" fill="#3C3B6E" />
        <circle cx="4" cy="4" r="1" fill="#FFF" />
        <circle cx="8" cy="4" r="1" fill="#FFF" />
        <circle cx="12" cy="4" r="1" fill="#FFF" />
        <circle cx="6" cy="7" r="1" fill="#FFF" />
        <circle cx="10" cy="7" r="1" fill="#FFF" />
        <circle cx="4" cy="10" r="1" fill="#FFF" />
        <circle cx="8" cy="10" r="1" fill="#FFF" />
        <circle cx="12" cy="10" r="1" fill="#FFF" />
      </svg>
    ),
  },
  {
    id: 'de',
    courseId: 'en',
    name: 'Nemis tili (Goethe A1–B1)',
    enName: 'German',
    learners: '21,000+',
    badge: 'Tez kunda · Boshlangʻich',
    flag: (
      <svg viewBox="0 0 36 26" className="w-9 h-6 rounded-md shadow-sm shrink-0">
        <rect width="36" height="26" rx="4" fill="#000" />
        <rect y="8.6" width="36" height="8.7" fill="#DD0000" />
        <rect y="17.3" width="36" height="8.7" fill="#FFCE00" />
      </svg>
    ),
  },
  {
    id: 'fr',
    courseId: 'en',
    name: 'Fransuz tili (A1–B1)',
    enName: 'French',
    learners: '17,000+',
    badge: 'Tez kunda · Muloqot',
    flag: (
      <svg viewBox="0 0 36 26" className="w-9 h-6 rounded-md shadow-sm shrink-0">
        <rect width="36" height="26" rx="4" fill="#FFF" />
        <rect width="12" height="26" rx="2" fill="#0055A4" />
        <rect x="24" width="12" height="26" rx="2" fill="#EF4135" />
        <rect width="36" height="26" rx="4" fill="none" stroke="#CBD5E1" strokeWidth="1" />
      </svg>
    ),
  },
];

const PROFICIENCY_LEVELS = [
  {
    id: 'new',
    bars: 1,
    score: 5,
    cefr: 'A0',
    label: 'Men bu tilni noldan boshlayman',
    reaction: "Ajoyib! Eng oson asoslardan va talaffuz qoidalaridan boshlaymiz!",
  },
  {
    id: 'words',
    bars: 2,
    score: 10,
    cefr: 'A1',
    label: "Ba'zi keng tarqalgan so'zlarni bilaman",
    reaction: "Ba'zi so'zlarni bilganingiz uchun Score 10 darajasidan boshlaymiz!",
  },
  {
    id: 'basic',
    bars: 3,
    score: 25,
    cefr: 'A2',
    label: 'Oddiy kundalik mavzularda suhbatlasha olaman',
    reaction: "Zo'r natija! Siz bilan Score 25 (A2 Elementary) darajasidan boshlaymiz!",
  },
  {
    id: 'various',
    bars: 4,
    score: 50,
    cefr: 'B1',
    label: 'Turli mavzularda erkin fikrimni ayta olaman',
    reaction: "Qoyil! Siz uchun Score 50 (B1 Intermediate) bosqichi juda mos!",
  },
  {
    id: 'detail',
    bars: 5,
    score: 75,
    cefr: 'B2–C1',
    label: "Ko'pchilik mavzularni batafsil muhokama qila olaman",
    reaction: "Mukammal! Score 75 (B2–C1 Akademik va Inversiya) darajasini zabt etamiz!",
  },
];

const MOTIVATION_OPTIONS = [
  {
    id: 'fun',
    label: 'Qiziqish va dam olish uchun',
    emoji: '🎉',
    bg: 'bg-amber-400/20 text-amber-500',
  },
  {
    id: 'career',
    label: 'Ish va karyeramni rivojlantirish',
    emoji: '💼',
    bg: 'bg-amber-700/20 text-amber-600',
  },
  {
    id: 'productive',
    label: "Bo'sh vaqtni foydali o'tkazish",
    emoji: '🧠',
    bg: 'bg-pink-400/20 text-pink-500',
  },
  {
    id: 'connect',
    label: 'Insonlar bilan erkin muloqot qilish',
    emoji: '🤝',
    bg: 'bg-sky-400/20 text-sky-500',
  },
  {
    id: 'travel',
    label: 'Xorijga sayohatga tayyorlanish',
    emoji: '✈️',
    bg: 'bg-cyan-400/20 text-cyan-500',
  },
  {
    id: 'education',
    label: "O'qish va IELTS / TOPIK sertifikati",
    emoji: '📖',
    bg: 'bg-indigo-400/20 text-indigo-500',
  },
  {
    id: 'other',
    label: 'Boshqa maqsadda',
    emoji: '💬',
    bg: 'bg-purple-400/20 text-purple-500',
  },
];

const DAILY_GOALS = [
  {
    id: 'casual',
    minutes: 5,
    title: '5 daqiqa / kun',
    tag: 'Yengil (Casual)',
    wordsPerWeek: 25,
    xpGoal: 25,
  },
  {
    id: 'regular',
    minutes: 10,
    title: '10 daqiqa / kun',
    tag: 'Odatiy (Regular)',
    wordsPerWeek: 50,
    xpGoal: 50,
  },
  {
    id: 'serious',
    minutes: 15,
    title: '15 daqiqa / kun',
    tag: 'Jiddiy (Serious)',
    wordsPerWeek: 75,
    xpGoal: 75,
  },
  {
    id: 'intense',
    minutes: 20,
    title: '20 daqiqa / kun',
    tag: 'Intensiv (Intense)',
    wordsPerWeek: 100,
    xpGoal: 100,
  },
];

/**
 * 5-bar signal level indicator matching Duolingo iOS Onboarding Screen 7
 */
function SignalBars({ activeBars = 1 }) {
  return (
    <div className="flex items-end gap-1 h-6 w-8 shrink-0" aria-hidden="true">
      {[1, 2, 3, 4, 5].map((bar) => {
        const filled = bar <= activeBars;
        const heights = ['h-2', 'h-3', 'h-4', 'h-5', 'h-6'];
        return (
          <span
            key={bar}
            className={`w-1.5 rounded-full transition-colors ${heights[bar - 1]} ${
              filled ? 'bg-[#1cb0f6]' : 'bg-slate-300 dark:bg-slate-700'
            }`}
          />
        );
      })}
    </div>
  );
}

/**
 * Complete 17-step (20-state) Duolingo iOS-style Onboarding Flow adapted for LingoUz
 */
export default function OnboardingFlow({
  script = 'lat',
  darkMode = false,
  onToggleDarkMode,
  onToggleScript,
  onCompleteOnboarding,
  onSkipToApp,
}) {
  // Steps:
  // 0: splash (Onboarding_0)
  // 1: welcome (Onboarding_1)
  // 2: greet (Onboarding_2)
  // 3: intro_questions (Onboarding_3)
  // 4: language_select (Onboarding_4 & Onboarding_5)
  // 5: course_building (Onboarding_6)
  // 6: proficiency (Onboarding_7)
  // 7: proficiency_reaction (Onboarding_8)
  // 8: motivation (Onboarding_9 & Onboarding_10)
  // 9: routine_intro (Onboarding_11)
  // 10: daily_goal (Onboarding_12)
  // 11: goal_reaction (Onboarding_13)
  // 12: notifications (Onboarding_14)
  // 13: widget (Onboarding_15)
  // 14: achievements_3m (Onboarding_16)
  // 15: plan_choice (Onboarding_17 & Onboarding_18)
  // 16: starting_point (Onboarding_19)
  const [step, setStep] = useState(0);
  const [localLightMode, setLocalLightMode] = useState(!darkMode);
  const lightMode = onToggleDarkMode ? !darkMode : localLightMode;

  // User selections across the onboarding wizard
  const [selectedLangId, setSelectedLangId] = useState(null);
  const [selectedProficiencyId, setSelectedProficiencyId] = useState('words');
  const [selectedMotivations, setSelectedMotivations] = useState([]);
  const [selectedGoalId, setSelectedGoalId] = useState('regular');
  const [notificationAllowed, setNotificationAllowed] = useState(null); // null | true | false
  const [widgetAdded, setWidgetAdded] = useState(false);
  const [selectedPlanOption, setSelectedPlanOption] = useState(null); // null | 'super' | 'free'
  const [startingPoint, setStartingPoint] = useState('level'); // 'scratch' | 'level'

  const selectedLang =
    ONBOARDING_LANGUAGES.find((l) => l.id === selectedLangId) || ONBOARDING_LANGUAGES[0];
  const selectedProficiency =
    PROFICIENCY_LEVELS.find((p) => p.id === selectedProficiencyId) || PROFICIENCY_LEVELS[1];
  const selectedGoal =
    DAILY_GOALS.find((g) => g.id === selectedGoalId) || DAILY_GOALS[1];

  // Auto-advance Step 5 (Course Building screen) after 1.8s
  useEffect(() => {
    if (step === 5) {
      const timer = setTimeout(() => {
        playSuccess();
        setStep(6);
      }, 1800);
      return () => clearTimeout(timer);
    }
  }, [step]);

  const handleNext = () => {
    playTokenTap();
    if (step < 16) {
      setStep((s) => s + 1);
    } else {
      playFanfare();
      onCompleteOnboarding({
        courseId: selectedLang.courseId,
        proficiency: selectedProficiency,
        motivations: selectedMotivations,
        dailyGoal: selectedGoal,
        planChoice: selectedPlanOption || 'free',
        startingPoint,
        notificationAllowed: Boolean(notificationAllowed),
        widgetAdded,
      });
    }
  };

  const handleBack = () => {
    playTokenTap();
    if (step === 6) {
      // Skip back over the loading screen (step 5) to language selection (step 4)
      setStep(4);
    } else if (step > 1) {
      setStep((s) => s - 1);
    } else {
      onSkipToApp();
    }
  };

  const toggleMotivation = (id) => {
    playTokenTap();
    setSelectedMotivations((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Progress bar percentage for steps 4..16
  const progressPercent =
    step >= 4 ? Math.min(100, Math.round(((step - 3) / 13) * 100)) : 0;

  // Theme classes matching Duolingo iOS clean white canvas OR LingoUz dark glass
  const bgCanvas = lightMode
    ? 'bg-white text-slate-800'
    : 'apple-ambient-bg text-slate-100';
  const cardDefault = lightMode
    ? 'bg-white border-2 border-slate-200 hover:border-slate-300 text-slate-800 shadow-[0_3px_0_0_#e2e8f0]'
    : 'apple-glass-well border-2 border-white/10 hover:border-white/20 text-slate-100';
  const cardSelected = lightMode
    ? 'bg-[#ddf4ff] border-2 border-[#1cb0f6] text-[#1899d6] shadow-[0_3px_0_0_#1cb0f6]'
    : 'bg-sky-500/20 border-2 border-sky-400 text-sky-200 shadow-[0_3px_0_0_#38bdf8]';
  const bubbleStyle = lightMode
    ? 'bg-white border-2 border-slate-200 text-slate-700 shadow-sm'
    : 'apple-glass border-2 border-white/15 text-slate-100';

  // ============================================================================
  // STEP 0: FULL-SCREEN BRAND SPLASH (Matches Duolingo_iOS_Onboarding_0)
  // ============================================================================
  if (step === 0) {
    return (
      <div
        onClick={() => {
          playTokenTap();
          setStep(1);
        }}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            playTokenTap();
            setStep(1);
          }
        }}
        className="fixed inset-0 z-50 bg-[#58cc02] flex flex-col items-center justify-between py-14 px-6 cursor-pointer select-none animate-fade-in"
      >
        <div aria-hidden="true" />

        <div className="flex flex-col items-center gap-4 animate-pop">
          <div className="w-40 h-40 rounded-full bg-white/15 flex items-center justify-center shadow-2xl">
            <Mascot3D mood="happy" size={148} />
          </div>
        </div>

        <div className="text-center space-y-1">
          <div className="text-4xl sm:text-5xl font-black tracking-tight text-white lowercase">
            lingouz
          </div>
          <p className="text-xs font-bold text-white/85">
            {t('Boshlash uchun ekranga bosing', script)}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto transition-colors duration-200 ${bgCanvas}`}
    >
      {/* Top Utility & Progress Header */}
      <header className="w-full max-w-xl mx-auto px-4 sm:px-6 pt-4 pb-2 flex items-center justify-between gap-3">
        {step >= 2 && step !== 5 ? (
          <button
            type="button"
            onClick={handleBack}
            aria-label={t('Orqaga', script)}
            className={`p-2 rounded-xl transition-colors ${
              lightMode
                ? 'text-slate-400 hover:text-slate-700 hover:bg-slate-100'
                : 'text-slate-400 hover:text-white hover:bg-white/10'
            }`}
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
        ) : (
          <div className="w-10" />
        )}

        {/* Green Animated Progress Bar (Visible on Steps 4..16, except Course Building Step 5) */}
        {step >= 4 && step !== 5 ? (
          <div className="flex-1 h-4 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden p-0.5">
            <div
              className="h-full rounded-full bg-[#58cc02] transition-all duration-300 relative"
              style={{ width: `${progressPercent}%` }}
            >
              <div className="absolute top-0.5 left-2 right-2 h-1 rounded-full bg-white/35" />
            </div>
          </div>
        ) : (
          <div className="flex-1" />
        )}

        {/* Top-Right Controls: Lotin/Кирилл + Light/Dark + Skip */}
        <div className="flex items-center gap-1.5 shrink-0">
          {onToggleScript && (
            <button
              type="button"
              onClick={() => {
                playTokenTap();
                onToggleScript();
              }}
              className={`px-2.5 py-1 rounded-xl text-[11px] font-extrabold border ${
                lightMode
                  ? 'border-slate-200 text-slate-600 hover:bg-slate-100'
                  : 'border-white/15 text-slate-200 hover:bg-white/10'
              }`}
            >
              {script === 'lat' ? 'Lotin' : 'Кирилл'}
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              playTokenTap();
              if (onToggleDarkMode) {
                onToggleDarkMode();
              } else {
                setLocalLightMode((m) => !m);
              }
            }}
            aria-label="Mavzuni almashtirish"
            className={`p-2 rounded-xl border ${
              lightMode
                ? 'border-slate-200 text-slate-600 hover:bg-slate-100'
                : 'border-white/15 text-slate-200 hover:bg-white/10'
            }`}
          >
            {lightMode ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* Main Centered Onboarding Viewport */}
      <main className="flex-1 w-full max-w-xl mx-auto px-5 sm:px-6 py-4 flex flex-col justify-center">
        {/* =====================================================================
            STEP 1: WELCOME SCREEN (Matches Duolingo_iOS_Onboarding_1)
           ===================================================================== */}
        {step === 1 && (
          <div className="flex flex-col items-center text-center space-y-6 my-auto animate-pop">
            <div className="relative">
              <div className="w-40 h-40 rounded-full bg-[#58cc02]/12 flex items-center justify-center">
                <Mascot3D mood="happy" size={145} />
              </div>
            </div>

            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-[#58cc02] lowercase">
                lingouz
              </h1>
              <p
                className={`text-lg sm:text-xl font-medium ${
                  lightMode ? 'text-slate-500' : 'text-slate-300'
                }`}
              >
                {t("Bepul o'rganing. Doimo.", script)}
              </p>
            </div>
          </div>
        )}

        {/* =====================================================================
            STEP 2: MASCOT GREETING ("Hi there! I'm Sherik!" — Onboarding_2)
           ===================================================================== */}
        {step === 2 && (
          <div className="flex flex-col items-center justify-center my-auto space-y-4 animate-pop">
            <div className={`relative px-6 py-4 rounded-2xl text-lg sm:text-xl font-bold ${bubbleStyle}`}>
              <span>{t("Salom! Men Sherikman!", script)}</span>
              <div
                className={`w-4 h-4 rotate-45 absolute -bottom-2 left-1/2 -translate-x-1/2 border-r-2 border-b-2 ${
                  lightMode ? 'bg-white border-slate-200' : 'bg-slate-900 border-white/15'
                }`}
              />
            </div>

            <div className="pt-2">
              <Mascot3D mood="happy" size={160} />
            </div>
          </div>
        )}

        {/* =====================================================================
            STEP 3: 7 QUICK QUESTIONS INTRO (Matches Duolingo_iOS_Onboarding_3)
           ===================================================================== */}
        {step === 3 && (
          <div className="flex flex-col items-center justify-center my-auto space-y-4 animate-pop">
            <div
              className={`relative px-6 py-4 rounded-2xl text-base sm:text-lg font-medium max-w-sm text-center leading-snug ${bubbleStyle}`}
            >
              <span>
                {t('Birinchi darsni boshlashdan oldin ', script)}
                <strong className="font-extrabold">
                  {t('atigi 7 ta qisqa savol!', script)}
                </strong>
              </span>
              <div
                className={`w-4 h-4 rotate-45 absolute -bottom-2 left-1/2 -translate-x-1/2 border-r-2 border-b-2 ${
                  lightMode ? 'bg-white border-slate-200' : 'bg-slate-900 border-white/15'
                }`}
              />
            </div>

            <div className="pt-2 relative">
              <Mascot3D mood="celebrating" size={160} />
              <Sparkles className="w-7 h-7 text-amber-400 absolute -top-1 -right-2 animate-bounce" />
            </div>
          </div>
        )}

        {/* =====================================================================
            STEP 4: LANGUAGE SELECTION (Matches Onboarding_4 & Onboarding_5)
           ===================================================================== */}
        {step === 4 && (
          <div className="space-y-5 my-auto animate-pop">
            {/* Mascot + Speech Bubble Row */}
            <div className="flex items-center gap-4">
              <div className="shrink-0">
                <Mascot3D mood="happy" size={92} />
              </div>
              <div className={`relative flex-1 px-4 py-3.5 rounded-2xl text-base sm:text-lg font-bold ${bubbleStyle}`}>
                <span>{t("Qaysi tilni o'rganmoqchisiz?", script)}</span>
              </div>
            </div>

            <div className="space-y-2.5">
              <h2 className="text-base sm:text-lg font-extrabold">
                {t("O'zbek tilida so'zlashuvchilar uchun", script)}
              </h2>

              <div className="space-y-2.5 max-h-[52vh] overflow-y-auto pr-1">
                {ONBOARDING_LANGUAGES.map((lang) => {
                  const isSelected = selectedLangId === lang.id;
                  return (
                    <button
                      key={lang.id}
                      type="button"
                      onClick={() => {
                        playTokenTap();
                        setSelectedLangId(lang.id);
                      }}
                      className={`w-full px-4 py-3.5 rounded-2xl flex items-center justify-between gap-3 transition-all text-left ${
                        isSelected ? cardSelected : cardDefault
                      }`}
                    >
                      <div className="flex items-center gap-3.5">
                        {lang.flag}
                        <div>
                          <div className="text-sm sm:text-base font-extrabold">
                            {t(lang.name, script)}
                          </div>
                          <div
                            className={`text-xs ${
                              isSelected
                                ? 'text-[#1899d6] dark:text-sky-300'
                                : 'text-slate-400'
                            }`}
                          >
                            {t(lang.badge, script)}
                          </div>
                        </div>
                      </div>

                      <span className="text-xs font-mono font-bold opacity-75">
                        {lang.learners}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* =====================================================================
            STEP 5: COURSE BUILDING SCREEN (Matches Duolingo_iOS_Onboarding_6)
           ===================================================================== */}
        {step === 5 && (
          <div className="flex flex-col items-center justify-center text-center my-auto space-y-6 animate-pop">
            <div className="relative flex flex-col items-center">
              <Mascot3D mood="happy" size={140} />
              {/* Stack of Books SVG underneath Mascot */}
              <svg viewBox="0 0 120 42" className="w-32 h-11 -mt-3">
                <rect x="14" y="22" width="92" height="14" rx="4" fill="#ff4b4b" />
                <rect x="18" y="25" width="84" height="8" rx="2" fill="#fff" />
                <rect x="20" y="10" width="80" height="13" rx="4" fill="#ffc800" />
                <rect x="24" y="13" width="72" height="7" rx="2" fill="#fff" />
                <rect x="28" y="0" width="64" height="11" rx="3" fill="#1cb0f6" />
              </svg>
            </div>

            <div className="space-y-2 max-w-md">
              <div className="text-sm font-black tracking-widest uppercase text-slate-400">
                {t('KURS TAYYORLANMOQDA...', script)}
              </div>
              <p
                className={`text-base sm:text-lg leading-relaxed ${
                  lightMode ? 'text-slate-600' : 'text-slate-300'
                }`}
              >
                {t('LingoUz orqali ', script)}
                <strong className="font-extrabold text-[#58cc02]">
                  {t(selectedLang.name, script)}
                </strong>
                {t('ni oʻrganayotgan ', script)}
                <strong className="font-extrabold">{selectedLang.learners}</strong>
                {t(" o'quvchilar safiga qo'shilishga tayyorlaning!", script)}
              </p>
            </div>

            <div className="w-56 h-3 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <div className="h-full bg-[#58cc02] rounded-full animate-pulse w-4/5" />
            </div>
          </div>
        )}

        {/* =====================================================================
            STEP 6: PROFICIENCY LEVEL (Matches Duolingo_iOS_Onboarding_7)
           ===================================================================== */}
        {step === 6 && (
          <div className="space-y-5 my-auto animate-pop">
            <div className="flex items-center gap-4">
              <div className="shrink-0">
                <Mascot3D mood="happy" size={92} />
              </div>
              <div className={`relative flex-1 px-4 py-3.5 rounded-2xl text-base sm:text-lg font-bold ${bubbleStyle}`}>
                <span>
                  {t(selectedLang.name.split(' ')[0], script)}{' '}
                  {t('tilini qay darajada bilasiz?', script)}
                </span>
              </div>
            </div>

            <div className="space-y-2.5">
              {PROFICIENCY_LEVELS.map((lvl) => {
                const isSelected = selectedProficiencyId === lvl.id;
                return (
                  <button
                    key={lvl.id}
                    type="button"
                    onClick={() => {
                      playTokenTap();
                      setSelectedProficiencyId(lvl.id);
                    }}
                    className={`w-full px-4 py-3.5 rounded-2xl flex items-center gap-4 transition-all text-left ${
                      isSelected ? cardSelected : cardDefault
                    }`}
                  >
                    <SignalBars activeBars={lvl.bars} />
                    <div className="flex-1">
                      <div className="text-sm sm:text-base font-extrabold leading-snug">
                        {t(lvl.label, script)}
                      </div>
                    </div>
                    <span className="font-mono text-xs font-extrabold px-2 py-0.5 rounded-lg bg-slate-500/10">
                      {lvl.cefr}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* =====================================================================
            STEP 7: SCORE / LEVEL REACTION (Matches Duolingo_iOS_Onboarding_8)
           ===================================================================== */}
        {step === 7 && (
          <div className="flex flex-col items-center justify-center my-auto space-y-4 animate-pop">
            <div
              className={`relative px-6 py-4 rounded-2xl text-base sm:text-lg font-medium max-w-md text-center leading-snug ${bubbleStyle}`}
            >
              <span>
                {t("Bilim darajangizga mos ravishda ", script)}
                <strong className="font-extrabold text-[#58cc02]">
                  Score {selectedProficiency.score} ({selectedProficiency.cefr})
                </strong>{' '}
                {t('bosqichidan boshlaymiz!', script)}
              </span>
              <div
                className={`w-4 h-4 rotate-45 absolute -bottom-2 left-1/2 -translate-x-1/2 border-r-2 border-b-2 ${
                  lightMode ? 'bg-white border-slate-200' : 'bg-slate-900 border-white/15'
                }`}
              />
            </div>

            <div className="pt-2">
              <Mascot3D mood="happy" size={160} />
            </div>
          </div>
        )}

        {/* =====================================================================
            STEP 8: MOTIVATION MULTI-SELECT (Matches Onboarding_9 & Onboarding_10)
           ===================================================================== */}
        {step === 8 && (
          <div className="space-y-4 my-auto animate-pop">
            <div className="flex items-center gap-4">
              <div className="shrink-0">
                <Mascot3D mood="happy" size={88} />
              </div>
              <div className={`relative flex-1 px-4 py-3.5 rounded-2xl text-base sm:text-lg font-bold ${bubbleStyle}`}>
                <span>
                  {selectedMotivations.length > 0
                    ? t('Sizni erkin muloqot va amaliy natijaga tayyorlaymiz!', script)
                    : t('Nima uchun bu tilni oʻrganmoqchisiz?', script)}
                </span>
              </div>
            </div>

            <div className="space-y-2 max-h-[54vh] overflow-y-auto pr-1">
              {MOTIVATION_OPTIONS.map((item) => {
                const checked = selectedMotivations.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleMotivation(item.id)}
                    className={`w-full px-4 py-3 rounded-2xl flex items-center justify-between gap-3 transition-all text-left ${
                      checked ? cardSelected : cardDefault
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <span
                        className={`w-9 h-9 rounded-xl flex items-center justify-center text-lg ${item.bg}`}
                      >
                        {item.emoji}
                      </span>
                      <span className="text-sm sm:text-base font-extrabold">
                        {t(item.label, script)}
                      </span>
                    </div>

                    <div
                      className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-colors ${
                        checked
                          ? 'bg-[#1cb0f6] border-[#1cb0f6] text-white'
                          : 'border-slate-300 dark:border-slate-600'
                      }`}
                    >
                      {checked && <Check className="w-4 h-4 stroke-[3]" />}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* =====================================================================
            STEP 9: LEARNING ROUTINE INTRO (Matches Duolingo_iOS_Onboarding_11)
           ===================================================================== */}
        {step === 9 && (
          <div className="flex flex-col items-center justify-center my-auto space-y-5 animate-pop">
            <div className="flex items-center gap-4 w-full">
              <div className="shrink-0">
                <Mascot3D mood="happy" size={104} />
              </div>
              <div className={`relative flex-1 px-5 py-4 rounded-2xl text-base sm:text-xl font-bold ${bubbleStyle}`}>
                <span>{t("Keling, kunlik o'quv rejimini belgilab olamiz!", script)}</span>
              </div>
            </div>
          </div>
        )}

        {/* =====================================================================
            STEP 10: DAILY LEARNING GOAL (Matches Duolingo_iOS_Onboarding_12)
           ===================================================================== */}
        {step === 10 && (
          <div className="space-y-5 my-auto animate-pop">
            <div className="flex items-center gap-4">
              <div className="shrink-0">
                <Mascot3D mood="happy" size={92} />
              </div>
              <div className={`relative flex-1 px-4 py-3.5 rounded-2xl text-base sm:text-lg font-bold ${bubbleStyle}`}>
                <span>{t("Kunlik o'rganish maqsadingiz qanday?", script)}</span>
              </div>
            </div>

            <div className="space-y-3">
              {DAILY_GOALS.map((goal) => {
                const isSelected = selectedGoalId === goal.id;
                return (
                  <button
                    key={goal.id}
                    type="button"
                    onClick={() => {
                      playTokenTap();
                      setSelectedGoalId(goal.id);
                    }}
                    className={`w-full px-5 py-4 rounded-2xl flex items-center justify-between gap-3 transition-all ${
                      isSelected ? cardSelected : cardDefault
                    }`}
                  >
                    <span className="text-base sm:text-lg font-extrabold">
                      {t(goal.title, script)}
                    </span>
                    <span
                      className={`text-xs sm:text-sm font-bold ${
                        isSelected
                          ? 'text-[#1899d6] dark:text-sky-300'
                          : 'text-slate-400'
                      }`}
                    >
                      {t(goal.tag, script)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* =====================================================================
            STEP 11: 50 WORDS IN FIRST WEEK (Matches Duolingo_iOS_Onboarding_13)
           ===================================================================== */}
        {step === 11 && (
          <div className="flex flex-col items-center justify-center my-auto space-y-5 animate-pop">
            <div className="flex items-center gap-4 w-full">
              <div className="shrink-0">
                <Mascot3D mood="celebrating" size={104} />
              </div>
              <div className={`relative flex-1 px-5 py-4 rounded-2xl text-base sm:text-xl font-bold leading-snug ${bubbleStyle}`}>
                <span>
                  {t('Bu birinchi haftaning oʻzidayoq ', script)}
                  <strong className="text-purple-500 font-extrabold">
                    {selectedGoal.wordsPerWeek} {t("ta yangi so'z", script)}
                  </strong>{' '}
                  {t('degani!', script)}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* =====================================================================
            STEP 12: NOTIFICATION PERMISSION (Matches Duolingo_iOS_Onboarding_14)
           ===================================================================== */}
        {step === 12 && (
          <div className="space-y-6 my-auto animate-pop">
            <div className="flex items-center gap-4">
              <div className="shrink-0">
                <Mascot3D mood="happy" size={92} />
              </div>
              <div className={`relative flex-1 px-4 py-3.5 rounded-2xl text-base sm:text-lg font-bold ${bubbleStyle}`}>
                <span>
                  {t(
                    'Mashq qilish odatga aylanishi uchun sizga eslatib turaman!',
                    script
                  )}
                </span>
              </div>
            </div>

            {/* iOS System Notification Permission Prompt Replica */}
            <div className="max-w-xs mx-auto w-full">
              <div
                className={`rounded-2xl overflow-hidden border text-center shadow-lg ${
                  lightMode
                    ? 'bg-slate-50 border-slate-200 text-slate-700'
                    : 'apple-glass border-white/15 text-slate-100'
                }`}
              >
                <div className="p-5 space-y-2">
                  <h3 className="text-base font-extrabold leading-snug">
                    {t('“LingoUz” sizga bildirishnomalar yubormoqchi', script)}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {t(
                      'Bildirishnomalar kunlik zarb (streak) eslatmalari, tovushlar va nishonlarni oʻz ichiga oladi. Ularni Sozlamalarda oʻzgartirish mumkin.',
                      script
                    )}
                  </p>
                </div>

                <div className="grid grid-cols-2 border-t border-slate-200 dark:border-white/10 divide-x divide-slate-200 dark:divide-white/10 text-sm font-bold">
                  <button
                    type="button"
                    onClick={() => {
                      playTokenTap();
                      setNotificationAllowed(false);
                      handleNext();
                    }}
                    className="py-3 text-slate-400 hover:bg-slate-200/40 transition-colors"
                  >
                    {t('Ruxsat bermaslik', script)}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      playSuccess();
                      setNotificationAllowed(true);
                      handleNext();
                    }}
                    className="py-3 text-[#1cb0f6] font-extrabold hover:bg-sky-500/10 transition-colors"
                  >
                    {t('Ruxsat berish', script)}
                  </button>
                </div>
              </div>

              {/* Pointing Blue Arrow under "Allow" matching Onboarding_14 */}
              <div className="grid grid-cols-2 pt-2">
                <div />
                <div className="flex justify-center">
                  <span className="text-[#1cb0f6] text-2xl font-black animate-bounce">
                    ↑
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* =====================================================================
            STEP 13: HOME SCREEN WIDGET (Matches Duolingo_iOS_Onboarding_15)
           ===================================================================== */}
        {step === 13 && (
          <div className="space-y-5 my-auto animate-pop">
            <div className="flex items-center gap-4">
              <div className="shrink-0">
                <Mascot3D mood="happy" size={92} />
              </div>
              <div className={`relative flex-1 px-4 py-3.5 rounded-2xl text-base sm:text-lg font-bold ${bubbleStyle}`}>
                <span>
                  {t('Bosh ekrandan turib sizni ruhlantirib turaman!', script)}
                </span>
              </div>
            </div>

            {/* Phone Home Screen Illustration with LingoUz Streak Widget */}
            <div className="max-w-xs mx-auto w-full pt-1">
              <div className="rounded-t-[2.5rem] border-[6px] border-b-0 border-slate-300 dark:border-slate-700 bg-sky-100/70 dark:bg-slate-900/80 p-5 pb-8 space-y-4 shadow-inner">
                <div className="w-16 h-2 rounded-full bg-slate-300 dark:bg-slate-700 mx-auto" />

                <div className="grid grid-cols-3 gap-3 items-center">
                  {/* 2x2 LingoUz Streak Widget */}
                  <div className="col-span-2 row-span-2 rounded-2xl bg-gradient-to-br from-indigo-600 via-purple-600 to-violet-500 p-3.5 text-white shadow-lg flex flex-col justify-between h-32 relative overflow-hidden">
                    <div className="flex items-center gap-1.5 font-black text-amber-300 text-lg">
                      <Flame className="w-5 h-5 fill-amber-400 text-amber-300" />
                      <span>1</span>
                    </div>
                    <div className="flex items-end justify-between">
                      <div className="text-xs font-extrabold text-white/90">
                        LingoUz · Kun 1
                      </div>
                      <div className="-mb-2 -mr-1">
                        <Mascot3D mood="happy" size={58} />
                      </div>
                    </div>
                  </div>

                  {/* Placeholder iOS App Icons */}
                  <div className="h-14 rounded-2xl bg-sky-200/80 dark:bg-slate-800" />
                  <div className="h-14 rounded-2xl bg-sky-200/80 dark:bg-slate-800" />
                  <div className="h-14 rounded-2xl bg-sky-200/80 dark:bg-slate-800" />
                  <div className="h-14 rounded-2xl bg-sky-200/80 dark:bg-slate-800" />
                  <div className="h-14 rounded-2xl bg-sky-200/80 dark:bg-slate-800" />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* =====================================================================
            STEP 14: 3 MONTHS ACHIEVEMENTS (Matches Duolingo_iOS_Onboarding_16)
           ===================================================================== */}
        {step === 14 && (
          <div className="space-y-6 my-auto animate-pop">
            <div className="flex items-center gap-4">
              <div className="shrink-0">
                <Mascot3D mood="happy" size={92} />
              </div>
              <div className={`relative flex-1 px-4 py-3.5 rounded-2xl text-base sm:text-lg font-bold ${bubbleStyle}`}>
                <span>
                  {t('3 oy ichida quyidagi natijalarga erishasiz!', script)}
                </span>
              </div>
            </div>

            <div className="space-y-5 pt-2">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-purple-500/15 text-purple-500 flex items-center justify-center text-2xl shrink-0">
                  💬
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-extrabold">
                    {t('Ishonch bilan erkin suhbatlashing', script)}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                    {t(
                      'Stresssiz gapirish, SOV → SVO qoliplari va tinglab tushunish mashqlari',
                      script
                    )}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-sky-500/15 text-[#1cb0f6] flex items-center justify-center text-xl font-black shrink-0">
                  A
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-extrabold">
                    {t("Boy so'z boyligini shakllantiring", script)}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                    {t(
                      "504+ faol lug'at, eng ko'p ishlatiladigan so'zlar va amaliy iboralar",
                      script
                    )}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-amber-500/15 text-amber-500 flex items-center justify-center text-2xl shrink-0">
                  ⌚
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-extrabold">
                    {t("Doimiy o'rganish odatini yarating", script)}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                    {t(
                      'Aqlli eslatmalar, qiziqarli sinovlar va kunlik zarb (streak) tizimi',
                      script
                    )}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* =====================================================================
            STEP 15: SUPER LINGO VS LEARN FOR FREE (Matches Onboarding_17 & 18)
           ===================================================================== */}
        {step === 15 && (
          <div className="space-y-6 my-auto animate-pop">
            <div className="flex items-center gap-4">
              <div className="shrink-0">
                <Mascot3D mood="happy" size={92} />
              </div>
              <div className={`relative flex-1 px-4 py-3.5 rounded-2xl text-base sm:text-lg font-bold ${bubbleStyle}`}>
                <span>
                  {selectedPlanOption === 'free'
                    ? t('Ajoyib! Istalgan vaqtda Super tarifga oʻtishingiz mumkin.', script)
                    : selectedPlanOption === 'super'
                    ? t('Zoʻr tanlov! Cheksiz yuraklar (∞) va reklamasiz muhit!', script)
                    : t('Qanday tarzda boshlashni xohlaysiz?', script)}
                </span>
              </div>
            </div>

            <div className="space-y-4 pt-2">
              {/* Option 1: Super Lingo (RECOMMENDED) */}
              <button
                type="button"
                onClick={() => {
                  playTokenTap();
                  setSelectedPlanOption('super');
                }}
                className={`relative w-full p-5 rounded-2xl text-left transition-all ${
                  selectedPlanOption === 'super' ? cardSelected : cardDefault
                }`}
              >
                <span className="absolute -top-3 right-4 px-3 py-1 rounded-full bg-[#1cb0f6] text-white text-[11px] font-black uppercase tracking-wider shadow">
                  {t('TAVSIYA ETILADI', script)}
                </span>
                <div className="text-lg font-extrabold">Super Lingo</div>
                <p
                  className={`text-xs sm:text-sm mt-1 ${
                    selectedPlanOption === 'super'
                      ? 'text-[#1899d6] dark:text-sky-200'
                      : 'text-slate-400'
                  }`}
                >
                  {t('Tezroq oʻsish, cheksiz yuraklar (∞) va reklamasiz', script)}
                </p>
              </button>

              {/* Option 2: Learn for free */}
              <button
                type="button"
                onClick={() => {
                  playTokenTap();
                  setSelectedPlanOption('free');
                }}
                className={`w-full p-5 rounded-2xl text-left transition-all ${
                  selectedPlanOption === 'free' ? cardSelected : cardDefault
                }`}
              >
                <div className="text-lg font-extrabold">
                  {t("Bepul o'rganish", script)}
                </div>
                <p
                  className={`text-xs sm:text-sm mt-1 ${
                    selectedPlanOption === 'free'
                      ? 'text-[#1899d6] dark:text-sky-200'
                      : 'text-slate-400'
                  }`}
                >
                  {t("Asosiy o'quv funksiyalari va 42 ta CEFR bo'lim, bepul", script)}
                </p>
              </button>
            </div>
          </div>
        )}

        {/* =====================================================================
            STEP 16: WHERE WOULD YOU LIKE TO START? (Matches Onboarding_19)
           ===================================================================== */}
        {step === 16 && (
          <div className="space-y-6 my-auto animate-pop">
            <div className="flex items-center gap-4">
              <div className="shrink-0">
                <Mascot3D mood="happy" size={92} />
              </div>
              <div className={`relative flex-1 px-4 py-3.5 rounded-2xl text-base sm:text-lg font-bold ${bubbleStyle}`}>
                <span>{t('Qayerdan boshlashni xohlaysiz?', script)}</span>
              </div>
            </div>

            <div className="space-y-4 pt-2">
              {/* Option 1: Start from scratch (Golden Book 1) */}
              <button
                type="button"
                onClick={() => {
                  playTokenTap();
                  setStartingPoint('scratch');
                }}
                className={`w-full p-5 rounded-2xl flex items-center gap-4 text-left transition-all ${
                  startingPoint === 'scratch' ? cardSelected : cardDefault
                }`}
              >
                <div className="w-14 h-16 rounded-xl bg-amber-400 text-amber-900 font-black text-2xl flex items-center justify-center relative shadow shrink-0">
                  <div className="w-2.5 h-4 bg-rose-500 absolute top-0 left-3 rounded-b-sm" />
                  <span>1</span>
                </div>
                <div>
                  <div className="text-base sm:text-lg font-extrabold">
                    {t('Noldan boshlash', script)}
                  </div>
                  <p
                    className={`text-xs sm:text-sm mt-0.5 ${
                      startingPoint === 'scratch'
                        ? 'text-[#1899d6] dark:text-sky-200'
                        : 'text-slate-400'
                    }`}
                  >
                    {t(selectedLang.name.split(' ')[0], script)}{' '}
                    {t('kursining eng oson 1-darsini bajaring', script)}
                  </p>
                </div>
              </button>

              {/* Option 2: Find my level (Compass + RECOMMENDED) */}
              <button
                type="button"
                onClick={() => {
                  playTokenTap();
                  setStartingPoint('level');
                }}
                className={`relative w-full p-5 rounded-2xl flex items-center gap-4 text-left transition-all ${
                  startingPoint === 'level' ? cardSelected : cardDefault
                }`}
              >
                <span className="absolute -top-3 right-4 px-3 py-1 rounded-full bg-[#1cb0f6] text-white text-[11px] font-black uppercase tracking-wider shadow">
                  {t('TAVSIYA ETILADI', script)}
                </span>
                <div className="w-14 h-14 rounded-full border-4 border-[#1cb0f6] bg-white flex items-center justify-center shrink-0">
                  <Compass className="w-8 h-8 text-rose-500" />
                </div>
                <div>
                  <div className="text-base sm:text-lg font-extrabold">
                    {t('Darajamni aniqlash', script)}
                  </div>
                  <p
                    className={`text-xs sm:text-sm mt-0.5 ${
                      startingPoint === 'level'
                        ? 'text-[#1899d6] dark:text-sky-200'
                        : 'text-slate-400'
                    }`}
                  >
                    {t(
                      'Sherik sizga qaysi boʻlimdan boshlash mosligini tavsiya qilsin',
                      script
                    )}
                  </p>
                </div>
              </button>
            </div>
          </div>
        )}
      </main>

      {/* Bottom Action Bar */}
      <footer className="w-full max-w-xl mx-auto px-5 sm:px-6 pb-6 pt-2 space-y-3">
        {step === 1 ? (
          <>
            <button
              type="button"
              onClick={handleNext}
              className="w-full py-4 rounded-2xl bg-[#58cc02] hover:bg-[#61e002] text-white font-extrabold text-sm sm:text-base uppercase tracking-wider shadow-[0_4px_0_0_#58a700] active:translate-y-0.5 transition-all"
            >
              {t('BOSHLASH', script)}
            </button>
            <button
              type="button"
              onClick={() => {
                playTokenTap();
                onSkipToApp();
              }}
              className={`w-full py-4 rounded-2xl font-extrabold text-sm sm:text-base uppercase tracking-wider border-2 transition-all ${
                lightMode
                  ? 'bg-white border-slate-200 text-[#58cc02] shadow-[0_4px_0_0_#e2e8f0] hover:bg-slate-50'
                  : 'apple-glass border-white/15 text-emerald-400 hover:bg-white/10'
              }`}
            >
              {t('MENDA HISOB BOR', script)}
            </button>
          </>
        ) : step === 5 ? (
          <button
            type="button"
            onClick={() => setStep(6)}
            className="w-full py-3.5 rounded-2xl bg-[#58cc02] text-white font-extrabold text-xs sm:text-sm uppercase tracking-wider shadow-[0_4px_0_0_#58a700]"
          >
            {t('DAVOM ETISH', script)}
          </button>
        ) : step === 13 ? (
          <>
            <button
              type="button"
              onClick={() => {
                playSuccess();
                setWidgetAdded(true);
                handleNext();
              }}
              className="w-full py-4 rounded-2xl bg-[#58cc02] hover:bg-[#61e002] text-white font-extrabold text-sm sm:text-base uppercase tracking-wider shadow-[0_4px_0_0_#58a700] active:translate-y-0.5 transition-all"
            >
              {t("VIDJET QO'SHISH", script)}
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="w-full py-2.5 text-sm font-extrabold uppercase tracking-wider text-[#58cc02] hover:underline"
            >
              {t('HOZIR EMAS', script)}
            </button>
          </>
        ) : (
          <button
            type="button"
            disabled={
              (step === 4 && !selectedLangId) ||
              (step === 8 && selectedMotivations.length === 0) ||
              (step === 15 && !selectedPlanOption)
            }
            onClick={handleNext}
            className={`w-full py-4 rounded-2xl font-extrabold text-sm sm:text-base uppercase tracking-wider transition-all ${
              (step === 4 && !selectedLangId) ||
              (step === 8 && selectedMotivations.length === 0) ||
              (step === 15 && !selectedPlanOption)
                ? 'bg-slate-200 dark:bg-slate-800 text-slate-400 cursor-not-allowed'
                : 'bg-[#58cc02] hover:bg-[#61e002] text-white shadow-[0_4px_0_0_#58a700] active:translate-y-0.5'
            }`}
          >
            {step === 10
              ? t("MAQSADIM QAT'IY", script)
              : step === 12
              ? t('MASHQNI ESLATIB TURISH', script)
              : step === 16
              ? t('DAVOM ETISH', script)
              : t('DAVOM ETISH', script)}
          </button>
        )}
      </footer>
    </div>
  );
}
