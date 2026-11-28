import React, { Suspense, lazy, useState } from 'react';
import { AnimatePresence, LayoutGroup, motion } from 'motion/react';
import {
  ArrowRight,
  Check,
  Crown,
  Moon,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Sun,
  Volume2,
} from 'lucide-react';
import { MascotFallback } from './Mascot';
import { COURSES, t } from '../data/courses';
import {
  FINANCIAL_COMPANY_INFO,
  PAYMENT_METHODS,
  SUBSCRIPTION_PLANS,
  formatMoney,
} from '../data/pricing';
import { playError, playSuccess, playTokenTap, speakText } from '../utils/audio';

const LazyMascot3D = lazy(() => import('./Mascot3D'));

function Mascot3D({ mood = 'idle', size = 136, onClick = undefined }) {
  return (
    <Suspense fallback={<MascotFallback mood={mood} size={size} onClick={onClick} />}>
      <LazyMascot3D mood={mood} size={size} onClick={onClick} />
    </Suspense>
  );
}

const MINI_DEMO_WORDS = ['I', 'learn', 'English', 'in', 'Tashkent', 'every', 'day'];
const MINI_DEMO_CORRECT = 'I learn English in Tashkent every day';

const PHONETIC_SAMPLES = [
  {
    symbol: '/θ/ vs /s/',
    word: 'Think — Sink',
    ipa: '/θɪŋk/ · /sɪŋk/',
    uzTip: "Til uchi yuqori tishlar orasiga tegadi ('s' emas)",
  },
  {
    symbol: '/w/ vs /v/',
    word: 'West — Vest',
    ipa: '/west/ · /vest/',
    uzTip: 'Lablar dumaloqlanadi, pastki lab tishlanmaydi',
  },
  {
    symbol: '/ð/ vs /z/',
    word: 'This — Breathe',
    ipa: '/ðɪs/ · /briːð/',
    uzTip: "Ovozli tish oralig'i undoshi ('z' yoki 'd' emas)",
  },
];

const OUTCOME_CASES = [
  {
    metric: 'CEFR A1 → B2 · 14 hafta',
    title: 'SOV dan SVO ga xatosiz oʻtish va erkin muloqot',
    quote:
      "Avval inglizcha gap tuzishda o'zbekcha tartibda o'ylab qiynalardim. 42 bo'limli tizim yordamida gap qurilishini avtomatik darajaga olib chiqdim.",
    learner: 'Sardorbek Y. · Toshkent',
    badge: '42/42 Boʻlim',
  },
  {
    metric: 'IELTS Speaking 5.5 → 7.5',
    title: 'Kontrastiv fonetika va C1 akademik nutq',
    quote:
      "Th (/θ/, /ð/) va W/V tovushlaridagi xatolarim tuzaldi. Yuqori bo'limlardagi akademik qoliplar Speaking ballimni keskin ko'tardi.",
    learner: 'Madina R. · Samarqand',
    badge: 'C1 Master',
  },
  {
    metric: 'Kuniga 15 daqiqa · 60 kunlik zarb',
    title: 'Noldan Hangul va Rus tili poydevori',
    quote:
      "Lotin va Kirill yozuvini bir tugmada almashtirish hamda har bir qoidaning o'zbek tilidagi qisqa tahlili o'rganishni juda qulay qildi.",
    learner: 'Javohirbek K. · Fargʻona',
    badge: '3 ta kurs',
  },
];

function CourseFlag({ courseId, className = 'w-9 h-6' }) {
  if (courseId === 'ru') {
    return (
      <svg viewBox="0 0 36 26" className={`${className} rounded-md shadow-sm shrink-0`}>
        <rect width="36" height="26" rx="4" fill="#FFF" />
        <rect y="8.6" width="36" height="8.7" fill="#0039A6" />
        <rect y="17.3" width="36" height="8.7" fill="#D52B1E" />
        <rect width="36" height="26" rx="4" fill="none" stroke="#CBD5E1" strokeWidth="1.5" />
      </svg>
    );
  }
  if (courseId === 'ko') {
    return (
      <svg viewBox="0 0 36 26" className={`${className} rounded-md shadow-sm shrink-0`}>
        <rect width="36" height="26" rx="4" fill="#FFF" stroke="#CBD5E1" strokeWidth="1.5" />
        <circle cx="18" cy="13" r="6" fill="#CD2E3A" />
        <path d="M12 13a6 6 0 0 0 12 0 3 3 0 0 0-6 0 3 3 0 0 1-6 0z" fill="#0047A0" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 36 26" className={`${className} rounded-md shadow-sm shrink-0`}>
      <rect width="36" height="26" rx="4" fill="#012169" />
      <path d="M0 0L36 26M36 0L0 26" stroke="#FFF" strokeWidth="4" />
      <path d="M0 0L36 26M36 0L0 26" stroke="#C8102E" strokeWidth="2" />
      <path d="M18 0V26M0 13H36" stroke="#FFF" strokeWidth="6" />
      <path d="M18 0V26M0 13H36" stroke="#C8102E" strokeWidth="3.5" />
    </svg>
  );
}

export default function LandingPage({
  script,
  onToggleScript,
  darkMode = false,
  onToggleDarkMode,
  onStartApp,
  onStartOnboarding,
  onSelectCourseAndStart,
  onOpenPricingCheckout,
  completedCount = 0,
}) {
  const [heroMascotMood, setHeroMascotMood] = useState('happy');
  const [selectedTokens, setSelectedTokens] = useState(['I', 'learn', 'English']);
  const [demoStatus, setDemoStatus] = useState(null); // null | 'correct' | 'wrong'
  const [billingCycle, setBillingCycle] = useState('yearly'); // 'monthly' | 'yearly'
  const [currency, setCurrency] = useState('UZS'); // 'UZS' | 'USD'

  const handleToggleToken = (word, fromSelected) => {
    playTokenTap();
    setDemoStatus(null);
    if (fromSelected) {
      setSelectedTokens((prev) => prev.filter((item) => item !== word));
    } else {
      setSelectedTokens((prev) => [...prev, word]);
    }
  };

  const handleCheckDemo = () => {
    const attempt = selectedTokens.join(' ');
    if (attempt === MINI_DEMO_CORRECT) {
      playSuccess();
      setDemoStatus('correct');
      speakText(MINI_DEMO_CORRECT, 'en-US');
    } else {
      playError();
      setDemoStatus('wrong');
    }
  };

  const handleResetDemo = () => {
    playTokenTap();
    setSelectedTokens([]);
    setDemoStatus(null);
  };

  const demoProgress = Math.min(
    100,
    Math.max(16, Math.round((selectedTokens.length / MINI_DEMO_WORDS.length) * 100))
  );

  const handlePrimaryStart = () => {
    playTokenTap();
    if (onStartOnboarding) {
      onStartOnboarding();
    } else {
      onStartApp();
    }
  };

  const handleSecondaryStart = () => {
    playTokenTap();
    onStartApp();
  };

  return (
    <div className="min-h-screen bg-white dark:bg-[#131f24] text-slate-800 dark:text-slate-100 flex flex-col relative selection:bg-[#58cc02]/25">
      {/* 1. CLEAN STICKY HEADER (Duolingo.com style) */}
      <header className="sticky top-0 z-30 bg-white/95 dark:bg-[#131f24]/95 backdrop-blur-md border-b-2 border-[#e5e5e5] dark:border-[#37464f] px-4 sm:px-6 h-[72px] flex items-center">
        <div className="max-w-5xl w-full mx-auto flex items-center justify-between gap-3">
          {/* Left: lingouz Brand + Sherik mini badge */}
          <div className="flex items-center gap-2.5 shrink-0">
            <div className="w-10 h-10 rounded-2xl bg-[#58cc02] border-b-4 border-[#46a302] flex items-center justify-center shadow-sm">
              <span className="text-xl leading-none select-none" aria-hidden="true">
                🦁
              </span>
            </div>
            <span className="text-2xl sm:text-[28px] font-black tracking-tight text-[#58cc02] lowercase whitespace-nowrap">
              lingouz
            </span>
          </div>

          {/* Right: Lotin / Кирилл toggle, Dark Mode toggle, and single crisp BOSHLASH CTA */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => {
                playTokenTap();
                onToggleScript();
              }}
              className="btn-tactile btn-surface min-h-[42px] px-3.5 py-1.5 rounded-2xl text-xs font-extrabold text-slate-700 dark:text-slate-200 flex items-center gap-1.5 whitespace-nowrap"
            >
              <span className={script === 'lat' ? 'text-[#58cc02]' : 'text-slate-400'}>
                Lotin
              </span>
              <span className="text-slate-300 dark:text-slate-600">/</span>
              <span className={script === 'cyr' ? 'text-[#58cc02]' : 'text-slate-400'}>
                Кирилл
              </span>
            </button>

            {onToggleDarkMode && (
              <button
                type="button"
                onClick={() => {
                  playTokenTap();
                  onToggleDarkMode();
                }}
                aria-label={darkMode ? "Yorug' rejim" : "Qorong'u rejim"}
                className="btn-tactile btn-surface min-h-[42px] min-w-[42px] p-2 rounded-2xl flex items-center justify-center text-slate-600 dark:text-slate-200"
              >
                {darkMode ? (
                  <Sun className="w-4 h-4 text-[#ffc800]" />
                ) : (
                  <Moon className="w-4 h-4 text-slate-600" />
                )}
              </button>
            )}

            <button
              type="button"
              onClick={handlePrimaryStart}
              className="btn-tactile btn-green btn-emerald min-h-[42px] px-4 sm:px-5 py-2 rounded-2xl text-xs sm:text-sm font-extrabold uppercase tracking-wider whitespace-nowrap"
            >
              {completedCount > 0 ? t('DAVOM ETISH', script) : t('BOSHLASH', script)}
            </button>
          </div>
        </div>
      </header>

      {/* 2. ICONIC DUOLINGO-STYLE HERO (ABOVE THE FOLD) */}
      <section className="relative overflow-hidden pt-10 pb-12 sm:pt-16 sm:pb-20 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Large Animated Sherik Mascot Floating Gently */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
              className="relative flex flex-col items-center"
            >
              {/* Soft Duolingo Green Halo Pedestal */}
              <div
                aria-hidden="true"
                className="w-60 h-60 sm:w-72 sm:h-72 rounded-full bg-gradient-to-b from-[#58cc02]/15 via-[#1cb0f6]/10 to-transparent dark:from-[#58cc02]/20 dark:via-[#1cb0f6]/10 flex items-center justify-center relative"
              >
                {/* Floating Orbit Pills */}
                <span className="absolute -top-2 left-4 px-3 py-1 rounded-2xl bg-white dark:bg-[#1b2b32] border-2 border-[#e5e5e5] dark:border-[#37464f] text-xs font-black text-[#58cc02] shadow-sm">
                  Salom! 👋
                </span>
                <span className="absolute top-6 -right-3 px-3 py-1 rounded-2xl bg-white dark:bg-[#1b2b32] border-2 border-[#e5e5e5] dark:border-[#37464f] text-xs font-black text-[#1cb0f6] shadow-sm">
                  Hello! 🇬🇧
                </span>
                <span className="absolute bottom-6 -left-4 px-3 py-1 rounded-2xl bg-white dark:bg-[#1b2b32] border-2 border-[#e5e5e5] dark:border-[#37464f] text-xs font-black text-[#ff9600] shadow-sm">
                  안녕! 🇰🇷
                </span>
                <span className="absolute -bottom-1 right-3 px-3 py-1 rounded-2xl bg-white dark:bg-[#1b2b32] border-2 border-[#e5e5e5] dark:border-[#37464f] text-xs font-black text-[#ce82ff] shadow-sm">
                  Привет! 🇷🇺
                </span>

                <Mascot3D
                  mood={heroMascotMood}
                  size={220}
                  onClick={() => {
                    playSuccess();
                    setHeroMascotMood((m) => (m === 'celebrating' ? 'happy' : 'celebrating'));
                  }}
                />
              </div>
            </motion.div>
          </div>

          {/* Right Column: Punchy Headline + 1-line Subtext + 2 Stacked 3D Tactile Buttons */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left space-y-6">
            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-black tracking-tight text-slate-800 dark:text-white leading-[1.15] max-w-xl">
              {t(
                "Til o'rganishning bepul, qiziqarli va samarali usuli!",
                script
              )}
            </h1>

            <p className="text-base sm:text-lg font-bold text-slate-500 dark:text-slate-300 max-w-lg">
              {t(
                "O'zbek tili mantig'i orqali Ingliz, Rus va Koreys tillarini kuniga 10 daqiqada o'rganing.",
                script
              )}
            </p>

            {/* Stacked Duolingo 3D Tactile CTAs */}
            <div className="w-full max-w-xs sm:max-w-sm flex flex-col gap-3.5 pt-2">
              <button
                type="button"
                onClick={handlePrimaryStart}
                className="btn-tactile btn-green btn-emerald w-full py-4 px-6 rounded-2xl text-sm sm:text-base font-extrabold uppercase tracking-wider text-center"
              >
                {t('BEPUL BOSHLASH', script)}
              </button>

              <button
                type="button"
                onClick={handleSecondaryStart}
                className="btn-tactile btn-surface w-full py-4 px-6 rounded-2xl text-sm sm:text-base font-extrabold text-[#1cb0f6] uppercase tracking-wider text-center"
              >
                {completedCount > 0
                  ? t("DAVOM ETISH (MENDA AKKAUNT BOR)", script)
                  : t('MENDA AKKAUNT BOR', script)}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* HORIZONTAL LANGUAGE SELECTOR STRIP (Directly Below the Hero) */}
      <div className="border-y-2 border-[#e5e5e5] dark:border-[#37464f] bg-slate-50/70 dark:bg-[#1b2b32]/60 py-4 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-center gap-3 sm:gap-5">
          {COURSES.map((course) => {
            const unitCount = course.units?.length || 0;
            return (
              <button
                key={course.id}
                type="button"
                onClick={() => {
                  playTokenTap();
                  onSelectCourseAndStart(course.id);
                }}
                className="btn-tactile btn-surface px-4 py-2.5 rounded-2xl flex items-center gap-3 group"
              >
                <CourseFlag courseId={course.id} className="w-8 h-5" />
                <div className="flex items-center gap-2 text-xs sm:text-sm font-extrabold text-slate-700 dark:text-slate-100">
                  <span className="group-hover:text-[#58cc02] transition-colors">
                    {t(course.name, script)}
                  </span>
                  <span className="text-slate-300 dark:text-slate-600">·</span>
                  <span className="font-mono text-xs font-extrabold text-[#58cc02]">
                    {unitCount} {t("bo'lim", script)}
                  </span>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#58cc02] group-hover:translate-x-0.5 transition-all" />
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. BREATHABLE ALTERNATING 2-COLUMN SHOWCASE SECTIONS */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-16 sm:py-24 space-y-20 sm:space-y-28">
        {/* SECTION A — Interactive Mini-Lesson (A1 · SVO) */}
        <section
          id="metodika"
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center scroll-mt-24"
        >
          {/* Left Column: Clear Explanation of Uzbek SOV -> SVO Contrastive Learning */}
          <div className="lg:col-span-5 space-y-5">
            <span className="inline-block font-mono text-xs font-extrabold uppercase tracking-wider text-[#58cc02]">
              {t('bepul · qiziqarli · samarali', script)}
            </span>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-800 dark:text-white tracking-tight leading-tight">
              {t(
                "O'zbekcha SOV dan Inglizcha SVO ga oson o'ting",
                script
              )}
            </h2>

            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed font-semibold">
              {t(
                "O'zbek tilida fe'l gapning oxirida keladi («Men ingliz tilini o'rganaman»). Ingliz tilida esa fe'l egadan keyin darhol keladi («I learn English»). LingoUz har bir darsda shu farqni amaliy mashq orqali o'rgatadi.",
                script
              )}
            </p>

            {/* Compact SOV vs SVO visual formula pill */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div className="p-3.5 rounded-2xl apple-glass-amber">
                <div className="text-[11px] font-mono font-extrabold uppercase">
                  {t("O'zbek tili (SOV)", script)}
                </div>
                <div className="text-xs sm:text-sm font-black mt-1">
                  Men + Toshkentda + oʻrganaman
                </div>
              </div>
              <div className="p-3.5 rounded-2xl apple-glass-emerald">
                <div className="text-[11px] font-mono font-extrabold uppercase">
                  {t('Ingliz tili (SVO)', script)}
                </div>
                <div className="text-xs sm:text-sm font-black mt-1">
                  I + learn + in Tashkent
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Sentence-Builder Widget with motion/react */}
          <div className="lg:col-span-7">
            <div className="apple-glass rounded-3xl p-5 sm:p-7 space-y-5">
              {/* Top Progress Bar + Level Tag */}
              <div className="flex items-center gap-3">
                <div className="flex-1 h-4 ios-progress-track overflow-hidden">
                  <motion.div
                    className="h-full ios-progress-fill"
                    initial={false}
                    animate={{ width: `${demoProgress}%` }}
                    transition={{ type: 'spring', stiffness: 300, damping: 26 }}
                  />
                </div>
                <span className="font-mono text-xs font-extrabold text-[#58cc02] tabular-nums">
                  A1 · SVO
                </span>
              </div>

              <div className="flex items-center justify-between gap-2">
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#58cc02]">
                    {t('Jonli mini-darsni sinab koʻring', script)}
                  </span>
                  <h3 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white">
                    {t("So'zlarni to'g'ri tartibda joylashtiring", script)}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => speakText(MINI_DEMO_CORRECT, 'en-US')}
                  aria-label="Talaffuzni eshitish"
                  className="btn-tactile btn-cyan p-2.5 rounded-2xl shrink-0"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>

              {/* Prompt Sentence */}
              <div className="flex items-center gap-3.5">
                <div className="shrink-0">
                  <Mascot3D
                    mood={demoStatus === 'correct' ? 'celebrating' : 'idle'}
                    size={72}
                  />
                </div>
                <div className="relative flex-1 ios-speech-bubble p-3.5">
                  <p className="text-sm font-extrabold text-slate-800 dark:text-slate-100 leading-snug">
                    {t('“Men har kuni Toshkentda ingliz tilini oʻrganaman”', script)}
                  </p>
                  <p className="text-[11px] font-bold text-slate-500 dark:text-slate-400 mt-1">
                    {t("Maslahat: Fe'l ('learn') egadan ('I') keyin darhol keladi!", script)}
                  </p>
                </div>
              </div>

              {/* Answer Tray & Word Bank with LayoutGroup spring motion */}
              <LayoutGroup id="landing-mini-demo">
                <div className="min-h-[64px] p-3.5 rounded-2xl apple-glass-well flex flex-wrap items-center gap-2">
                  {selectedTokens.length === 0 ? (
                    <span className="text-xs font-bold text-slate-400">
                      {t("Quyidagi so'zlarni bosib gap tuzing...", script)}
                    </span>
                  ) : (
                    selectedTokens.map((word) => (
                      <motion.button
                        layout
                        layoutId={`demo-token-${word}`}
                        key={`sel-${word}`}
                        type="button"
                        onClick={() => handleToggleToken(word, true)}
                        transition={{ type: 'spring', stiffness: 460, damping: 30 }}
                        className="btn-tactile ios-card-selected px-3.5 py-2 rounded-xl text-xs sm:text-sm font-extrabold"
                      >
                        {word}
                      </motion.button>
                    ))
                  )}
                </div>

                <div className="flex flex-wrap gap-2 pt-1">
                  {MINI_DEMO_WORDS.map((word) => {
                    const isUsed = selectedTokens.includes(word);
                    return isUsed ? (
                      <div
                        key={`ghost-${word}`}
                        className="px-3.5 py-2 rounded-xl bg-slate-200/70 dark:bg-slate-800/70 border-2 border-slate-200 dark:border-slate-700 text-transparent select-none text-xs sm:text-sm font-extrabold"
                      >
                        {word}
                      </div>
                    ) : (
                      <motion.button
                        layout
                        layoutId={`demo-token-${word}`}
                        key={`avail-${word}`}
                        type="button"
                        onClick={() => handleToggleToken(word, false)}
                        transition={{ type: 'spring', stiffness: 460, damping: 30 }}
                        className="btn-tactile btn-surface px-3.5 py-2 rounded-xl text-xs sm:text-sm font-extrabold"
                      >
                        {word}
                      </motion.button>
                    );
                  })}
                </div>
              </LayoutGroup>

              {/* Animated Feedback Banner */}
              <AnimatePresence mode="wait">
                {demoStatus === 'correct' && (
                  <motion.div
                    key="demo-correct"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    className="p-3.5 rounded-2xl apple-glass-emerald text-xs font-extrabold flex items-center gap-2"
                  >
                    <Check className="w-4 h-4 shrink-0" />
                    <span>
                      {t(
                        "To'g'ri! SVO tartibi: I (Ega) + learn (Fe'l) + English (To'ldiruvchi).",
                        script
                      )}
                    </span>
                  </motion.div>
                )}

                {demoStatus === 'wrong' && (
                  <motion.div
                    key="demo-wrong"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    className="p-3.5 rounded-2xl apple-glass-rose text-xs font-extrabold flex items-center justify-between gap-2"
                  >
                    <span>
                      {t("To'g'ri javob: I learn English in Tashkent every day", script)}
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Action Row */}
              <div className="flex items-center gap-2.5 pt-2 border-t-2 border-[#e5e5e5] dark:border-[#37464f]">
                <button
                  type="button"
                  onClick={handleResetDemo}
                  aria-label="Tozalash"
                  className="btn-tactile btn-surface p-3 rounded-2xl text-slate-500 dark:text-slate-300"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleCheckDemo}
                  className="btn-tactile btn-green btn-emerald flex-1 py-3.5 px-4 rounded-2xl text-xs sm:text-sm font-extrabold uppercase tracking-wider"
                >
                  {t('TEKSHIRISH', script)}
                </button>
              </div>
            </div>
          </div>
        </section>

        <hr className="border-t-2 border-[#e5e5e5] dark:border-[#37464f]" />

        {/* SECTION B — Contrastive Phonetics & Methodology (Alternating 2-Column) */}
        <section
          id="kurslar"
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center scroll-mt-24"
        >
          {/* Left Column on Desktop: 3 Clickable Audio Phonetic Traps */}
          <div className="lg:col-span-6 order-2 lg:order-1 space-y-3.5">
            {PHONETIC_SAMPLES.map((item) => (
              <button
                key={item.symbol}
                type="button"
                onClick={() => speakText(item.word.replace('—', ','), 'en-US')}
                className="btn-tactile btn-surface w-full text-left p-4 sm:p-5 rounded-3xl flex items-center justify-between gap-4 group"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2.5">
                    <span className="px-2.5 py-1 rounded-xl bg-[#1cb0f6]/15 text-[#1cb0f6] font-mono text-xs font-black">
                      {item.symbol}
                    </span>
                    <span className="text-base sm:text-lg font-black text-slate-800 dark:text-white">
                      {item.word}
                    </span>
                    <span className="hidden sm:inline font-mono text-xs font-bold text-slate-400">
                      {item.ipa}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-300 font-semibold">
                    {t(item.uzTip, script)}
                  </p>
                </div>

                <div className="w-11 h-11 rounded-2xl bg-[#58cc02]/15 text-[#58cc02] group-hover:bg-[#58cc02] group-hover:text-white transition-colors flex items-center justify-center shrink-0">
                  <Volume2 className="w-5 h-5" />
                </div>
              </button>
            ))}
          </div>

          {/* Right Column on Desktop: Concise Phonetics & Methodology Copy */}
          <div className="lg:col-span-6 order-1 lg:order-2 space-y-5">
            <span className="inline-block font-mono text-xs font-extrabold uppercase tracking-wider text-[#1cb0f6]">
              {t('ilm-fanga asoslangan talaffuz', script)}
            </span>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-800 dark:text-white tracking-tight leading-tight">
              {t(
                "O'zbek tilida yo'q tovushlarni xatosiz talaffuz qiling",
                script
              )}
            </h2>

            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed font-semibold">
              {t(
                "O'zbek o'quvchilari ko'pincha /θ/ ni «s», /ð/ ni «z» va /w/ ni «v» bilan adashtiradi. Har bir kartani bosib jonli audio namunani eshiting va 42 ta CEFR bo'lim davomida to'g'ri talaffuzni shakllantiring.",
                script
              )}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <span className="px-3.5 py-2 rounded-2xl apple-glass-well text-xs font-extrabold text-slate-700 dark:text-slate-200">
                🎯 {t("42 ta CEFR A0–C1 bo'lim", script)}
              </span>
              <span className="px-3.5 py-2 rounded-2xl apple-glass-well text-xs font-extrabold text-slate-700 dark:text-slate-200">
                🗣️ {t('504+ faol lugʻat va IPA', script)}
              </span>
              <span className="px-3.5 py-2 rounded-2xl apple-glass-well text-xs font-extrabold text-slate-700 dark:text-slate-200">
                👑 {t('Boss Checkpoint sinovlari', script)}
              </span>
            </div>
          </div>
        </section>

        <hr className="border-t-2 border-[#e5e5e5] dark:border-[#37464f]" />

        {/* SECTION C — Super Lingo & Local Payments */}
        <section id="tariflar" className="space-y-8 scroll-mt-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
            <div className="space-y-2 max-w-xl">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-extrabold text-[#58cc02] uppercase tracking-wider">
                <Crown className="w-4 h-4 text-[#ffc800]" />
                <span>{t("Super Lingo & Milliy To'lov Tizimlari", script)}</span>
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-800 dark:text-white tracking-tight">
                {t("Tezroq o'rganish uchun Super Lingo", script)}
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 font-semibold">
                {t(
                  "Asosiy darslar doim bepul. Cheksiz yuraklar va reklamasiz o'qish uchun Payme, Click Up yoki Uzum Pay orqali 1-bosishda obuna bo'ling.",
                  script
                )}
              </p>
            </div>

            {/* Monthly/Annual (-35%) and UZS/USD Toggles */}
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <div className="apple-glass-well p-1 rounded-2xl flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => {
                    playTokenTap();
                    setBillingCycle('monthly');
                  }}
                  className={`px-3.5 py-2 rounded-xl text-xs font-extrabold transition-all ${
                    billingCycle === 'monthly'
                      ? 'btn-emerald'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {t('Oylik', script)}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playTokenTap();
                    setBillingCycle('yearly');
                  }}
                  className={`px-3.5 py-2 rounded-xl text-xs font-extrabold flex items-center gap-1.5 transition-all ${
                    billingCycle === 'yearly'
                      ? 'btn-emerald'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  <span>{t('Yillik', script)}</span>
                  <span className="px-1.5 py-0.5 rounded-md bg-[#ffc800] text-amber-950 font-mono text-[10px] font-extrabold">
                    -35%
                  </span>
                </button>
              </div>

              <div className="apple-glass-well p-1 rounded-2xl flex items-center gap-1 text-xs font-extrabold">
                <button
                  type="button"
                  onClick={() => {
                    playTokenTap();
                    setCurrency('UZS');
                  }}
                  className={`px-3 py-2 rounded-xl transition-all ${
                    currency === 'UZS' ? 'btn-cyan' : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  UZS
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playTokenTap();
                    setCurrency('USD');
                  }}
                  className={`px-3 py-2 rounded-xl transition-all ${
                    currency === 'USD' ? 'btn-cyan' : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  USD
                </button>
              </div>
            </div>
          </div>

          {/* Clean 3-Column Pricing Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {SUBSCRIPTION_PLANS.map((plan) => {
              const isFree = plan.id === 'free';
              const monthlyAmount =
                billingCycle === 'yearly'
                  ? formatMoney(plan.yearlyMonthlyUzs, plan.yearlyMonthlyUsd, currency)
                  : formatMoney(plan.monthlyUzs, plan.monthlyUsd, currency);
              const annualTotalAmount = formatMoney(
                plan.yearlyTotalUzs,
                plan.yearlyTotalUsd,
                currency
              );

              const cardStyle = plan.popular
                ? 'apple-glass-cyan'
                : plan.id === 'family'
                ? 'apple-glass-amber'
                : 'apple-glass';

              return (
                <div
                  key={plan.id}
                  className={`rounded-3xl p-6 flex flex-col justify-between space-y-6 ${cardStyle}`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-extrabold uppercase tracking-wider">
                        {t(plan.badge, script)}
                      </span>
                      {!isFree && billingCycle === 'yearly' && (
                        <span className="font-mono text-xs font-extrabold text-[#58cc02]">
                          -35%
                        </span>
                      )}
                    </div>

                    <div>
                      <h3 className="text-xl font-black text-slate-900 dark:text-white">
                        {t(plan.name, script)}
                      </h3>
                      <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 font-semibold">
                        {t(plan.shortDesc, script)}
                      </p>
                    </div>

                    <div className="p-4 rounded-2xl bg-white/85 dark:bg-[#131f24]/85 border-2 border-[#e5e5e5] dark:border-[#37464f] space-y-1">
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tabular-nums">
                          {monthlyAmount}
                        </span>
                        <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                          / {isFree ? t('doimiy', script) : t('oyiga', script)}
                        </span>
                      </div>
                      <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                        {isFree
                          ? t('Bank kartasi kerak emas', script)
                          : billingCycle === 'yearly'
                          ? `${t("Yillik:", script)} ${annualTotalAmount} (${t(
                              '7 kun bepul',
                              script
                            )})`
                          : t('Istalgan payt bekor qilish', script)}
                      </div>
                    </div>

                    <ul className="space-y-2.5 pt-1">
                      {plan.features.slice(0, 5).map((feature) => (
                        <li
                          key={feature}
                          className="text-xs text-slate-700 dark:text-slate-200 font-bold flex items-start gap-2.5 leading-snug"
                        >
                          <Check className="w-4 h-4 text-[#58cc02] shrink-0 mt-0.5 stroke-[3]" />
                          <span>{t(feature, script)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      playTokenTap();
                      if (isFree) {
                        handlePrimaryStart();
                      } else if (onOpenPricingCheckout) {
                        onOpenPricingCheckout(plan.id, billingCycle);
                      } else {
                        onStartApp();
                      }
                    }}
                    className={`btn-tactile w-full py-3.5 px-5 rounded-2xl text-xs sm:text-sm font-extrabold uppercase tracking-wider flex items-center justify-center gap-2 ${
                      plan.popular
                        ? 'btn-green btn-emerald'
                        : plan.id === 'family'
                        ? 'btn-amber'
                        : 'btn-cyan'
                    }`}
                  >
                    <span>{t(plan.ctaLabel, script)}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
          </div>

          {/* Local Payment Badges Bar (Payme, Click Up, Uzum Pay, Uzcard/Humo) */}
          <div className="apple-glass rounded-3xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-2.5 text-xs font-extrabold text-slate-700 dark:text-slate-200">
              <ShieldCheck className="w-5 h-5 text-[#58cc02] shrink-0" />
              <span>
                {FINANCIAL_COMPANY_INFO.legalName} · {FINANCIAL_COMPANY_INFO.itParkCert}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {PAYMENT_METHODS.map((pm) => (
                <button
                  key={pm.id}
                  type="button"
                  onClick={() => {
                    playTokenTap();
                    if (onOpenPricingCheckout) {
                      onOpenPricingCheckout('super', billingCycle);
                    }
                  }}
                  className="btn-tactile btn-surface px-3 py-1.5 rounded-xl flex items-center gap-2"
                >
                  <span
                    className={`px-2 py-0.5 rounded text-[11px] font-extrabold ${pm.badgeColor}`}
                  >
                    {pm.name}
                  </span>
                  <span className="font-mono text-[10px] font-bold text-slate-500 dark:text-slate-400">
                    {t(pm.cashback, script)}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>

        <hr className="border-t-2 border-[#e5e5e5] dark:border-[#37464f]" />

        {/* SECTION D — Learner Outcomes & Final Big CTA */}
        <section id="natijalar" className="space-y-12 scroll-mt-24">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-extrabold text-[#ff9600] uppercase tracking-wider">
              <Sparkles className="w-4 h-4" />
              <span>{t("O'quvchilarimiz natijalari", script)}</span>
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-800 dark:text-white tracking-tight">
              {t("Kuniga 15 daqiqa bilan aniq natija", script)}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {OUTCOME_CASES.map((item) => (
              <div
                key={item.metric}
                className="apple-glass rounded-3xl p-6 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2.5">
                  <div className="font-mono text-xs font-extrabold text-[#58cc02]">
                    {item.metric}
                  </div>
                  <h3 className="text-base font-black text-slate-900 dark:text-white leading-snug">
                    {t(item.title, script)}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-semibold">
                    “{t(item.quote, script)}”
                  </p>
                </div>

                <div className="pt-3 border-t-2 border-[#e5e5e5] dark:border-[#37464f] flex items-center justify-between gap-2 text-[11px]">
                  <span className="font-extrabold text-slate-700 dark:text-slate-200">
                    {t(item.learner, script)}
                  </span>
                  <span className="font-mono font-bold text-[#1cb0f6]">
                    {t(item.badge, script)}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Final Duolingo Green Heroic Bottom CTA Banner */}
          <div className="ios-unit-banner-emerald rounded-3xl p-8 sm:p-12 text-center flex flex-col items-center space-y-6">
            <Mascot3D mood="celebrating" size={112} />
            <div className="space-y-2 max-w-xl">
              <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
                {t("Sherik bilan til o'rganishni bugun boshlang!", script)}
              </h2>
              <p className="text-sm sm:text-base text-white/90 font-bold">
                {t(
                  "1-bo'limning 1-darsi hoziroq ochiq — ro'yxatdan o'tmasdan darhol sinab ko'ring.",
                  script
                )}
              </p>
            </div>

            <button
              type="button"
              onClick={handlePrimaryStart}
              className="btn-tactile btn-surface px-10 py-4 rounded-2xl text-sm sm:text-base font-black text-[#58cc02] uppercase tracking-wider"
            >
              {t('HOZIR BOSHLANG', script)}
            </button>
          </div>
        </section>
      </main>

      {/* Clean Duolingo-style Footer */}
      <footer className="border-t-2 border-[#e5e5e5] dark:border-[#37464f] py-8 px-4 sm:px-6 text-xs text-slate-500 dark:text-slate-400">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-black text-[#58cc02] text-base lowercase">lingouz</span>
            <span>·</span>
            <span className="font-bold">
              {t("O'zbek tilida interaktiv til o'rganish platformasi", script)}
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 font-extrabold">
            {COURSES.map((course) => (
              <button
                key={`footer-${course.id}`}
                type="button"
                onClick={() => {
                  playTokenTap();
                  onSelectCourseAndStart(course.id);
                }}
                className="hover:text-[#58cc02] transition-colors"
              >
                {t(course.name, script)}
              </button>
            ))}
            <button
              type="button"
              onClick={handleSecondaryStart}
              className="text-[#1cb0f6] hover:underline"
            >
              {t('Xaritaga oʻtish', script)}
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
