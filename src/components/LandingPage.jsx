import React, { Suspense, lazy, useState } from 'react';
import {
  ArrowRight,
  Check,
  Compass,
  Crown,
  Moon,
  Play,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Sun,
  Volume2,
} from 'lucide-react';
import { MascotFallback } from './Mascot';
import { COURSES, t } from '../data/courses';

const LazyMascot3D = lazy(() => import('./Mascot3D'));

function Mascot3D({ mood = 'idle', size = 136, onClick = undefined }) {
  return (
    <Suspense fallback={<MascotFallback mood={mood} size={size} onClick={onClick} />}>
      <LazyMascot3D mood={mood} size={size} onClick={onClick} />
    </Suspense>
  );
}
import {
  FINANCIAL_COMPANY_INFO,
  PAYMENT_METHODS,
  SUBSCRIPTION_PLANS,
  formatMoney,
} from '../data/pricing';
import { playError, playSuccess, playTokenTap, speakText } from '../utils/audio';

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
      "Avval inglizcha gap tuzishda o'zbekcha tartibda o'ylab qiynalardim. 14 ta kontrastiv jadval va 42 bo'limli tizim yordamida gap qurilishini avtomatik darajaga olib chiqdim.",
    learner: 'Sardorbek Yoqubov · Dasturchi, Toshkent',
    badge: '42/42 Boʻlim tugallangan',
  },
  {
    metric: 'IELTS Speaking 5.5 → 7.5',
    title: 'Kontrastiv fonetika va C1 akademik inversiya',
    quote:
      "Th (/θ/, /ð/) va W/V tovushlaridagi xatolarim tuzaldi. 6–7-bo'limlardagi Cleft Sentences hamda Inversion mavzulari Speaking va Writing ballimni keskin ko'tardi.",
    learner: 'Madina Rahimova · Magistrant, Samarqand',
    badge: 'C1 Master darajasi',
  },
  {
    metric: 'Kuniga 15 daqiqa · 60 kunlik zarb',
    title: 'Noldan Hangul va Rus tili poydevori',
    quote:
      "Lotin va Kirill yozuvini bir tugmada almashtirish hamda har bir qoidaning o'zbek tilidagi aniq tahlili o'rganishni juda qulay qildi.",
    learner: 'Javohirbek Karimov · Tadbirkor, Fargʻona',
    badge: '3 ta kurs faol oʻquvchisi',
  },
];

function CourseFlag({ courseId }) {
  if (courseId === 'ru') {
    return (
      <svg viewBox="0 0 36 26" className="w-9 h-6 rounded-md shadow-sm shrink-0">
        <rect width="36" height="26" rx="4" fill="#FFF" />
        <rect y="8.6" width="36" height="8.7" fill="#0039A6" />
        <rect y="17.3" width="36" height="8.7" fill="#D52B1E" />
        <rect width="36" height="26" rx="4" fill="none" stroke="#CBD5E1" strokeWidth="1.5" />
      </svg>
    );
  }
  if (courseId === 'ko') {
    return (
      <svg viewBox="0 0 36 26" className="w-9 h-6 rounded-md shadow-sm shrink-0">
        <rect width="36" height="26" rx="4" fill="#FFF" stroke="#CBD5E1" strokeWidth="1.5" />
        <circle cx="18" cy="13" r="6" fill="#CD2E3A" />
        <path d="M12 13a6 6 0 0 0 12 0 3 3 0 0 0-6 0 3 3 0 0 1-6 0z" fill="#0047A0" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 36 26" className="w-9 h-6 rounded-md shadow-sm shrink-0">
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
  const [selectedTokens, setSelectedTokens] = useState(['I', 'learn', 'English']);
  const [demoStatus, setDemoStatus] = useState(null); // null | 'correct' | 'wrong'
  const [billingCycle, setBillingCycle] = useState('yearly'); // 'monthly' | 'yearly'
  const [currency, setCurrency] = useState('UZS'); // 'UZS' | 'USD'

  const availableTokens = MINI_DEMO_WORDS.filter((w) => !selectedTokens.includes(w));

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
    Math.max(18, Math.round((selectedTokens.length / MINI_DEMO_WORDS.length) * 100))
  );

  return (
    <div className="min-h-screen apple-ambient-bg text-slate-800 dark:text-slate-100 flex flex-col relative selection:bg-[#58cc02]/25">
      {/* Sticky iOS Duolingo Top Navigation Bar */}
      <header className="sticky top-0 z-30 apple-glass-bar border-b-2 border-[#e5e5e5] dark:border-[#37464f] px-4 sm:px-6 py-3">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
          {/* Brand Wordmark */}
          <div className="flex items-center gap-2.5 shrink-0">
            <div className="w-10 h-10 rounded-2xl btn-emerald flex items-center justify-center">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="w-5 h-5 text-white"
                aria-hidden="true"
              >
                <path
                  d="M12 2L14.8 9.2L22 12L14.8 14.8L12 22L9.2 14.8L2 12L9.2 9.2L12 2Z"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinejoin="round"
                />
                <circle cx="12" cy="12" r="2.2" fill="currentColor" />
              </svg>
            </div>
            <span className="text-2xl font-black tracking-tight text-[#58cc02] lowercase whitespace-nowrap">
              lingouz
            </span>
          </div>

          {/* Section Links */}
          <nav className="hidden md:flex items-center gap-6 text-xs font-extrabold text-slate-500 dark:text-slate-300">
            <a
              href="#metodika"
              className="hover:text-[#1cb0f6] transition-colors whitespace-nowrap"
            >
              {t('Kontrastiv Metodika', script)}
            </a>
            <a
              href="#kurslar"
              className="hover:text-[#1cb0f6] transition-colors whitespace-nowrap"
            >
              {t('Kurslar (EN · RU · KO)', script)}
            </a>
            <a
              href="#tariflar"
              className="hover:text-[#58cc02] transition-colors text-[#58cc02] whitespace-nowrap"
            >
              {t("Tariflar & To'lov", script)}
            </a>
            <a
              href="#natijalar"
              className="hover:text-[#1cb0f6] transition-colors whitespace-nowrap"
            >
              {t('Natijalar', script)}
            </a>
          </nav>

          {/* Script Toggle, Theme Switch & Primary CTA */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => {
                playTokenTap();
                onToggleScript();
              }}
              className="btn-tactile min-h-[40px] apple-glass-pill px-3 py-1.5 rounded-xl text-xs font-extrabold text-slate-700 dark:text-slate-200 flex items-center gap-1.5 whitespace-nowrap"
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
                className="btn-tactile min-h-[40px] min-w-[40px] apple-glass-pill p-2 rounded-xl flex items-center justify-center text-slate-600 dark:text-slate-200"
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
              onClick={() => {
                playTokenTap();
                if (onStartOnboarding) {
                  onStartOnboarding();
                } else {
                  onStartApp();
                }
              }}
              className="btn-tactile btn-emerald min-h-[42px] px-4 sm:px-5 py-2 rounded-2xl text-xs sm:text-sm font-extrabold uppercase tracking-wider flex items-center gap-1.5 whitespace-nowrap"
            >
              <span>
                {completedCount > 0 ? t('Davom etish', script) : t('Boshlash', script)}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-10 sm:py-16 space-y-20 sm:space-y-28">
        {/* 1. HERO SECTION: iOS Duolingo Mascot Speech Bubble + Live Interactive Exercise Card */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column: Mascot Speech Bubble, Headline & Tactile iOS CTAs */}
          <div className="lg:col-span-7 space-y-6">
            {/* Mascot + Speech Bubble Greeting (Matches Onboarding_1 & Onboarding_2) */}
            <div className="flex items-center gap-4">
              <div className="shrink-0">
                <Mascot3D mood="happy" size={88} />
              </div>
              <div className="relative ios-speech-bubble px-4 py-3 max-w-md">
                <div
                  aria-hidden="true"
                  className="absolute -left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 rotate-45 bg-white dark:bg-[#1b2b32] border-l-2 border-b-2 border-[#e5e5e5] dark:border-[#37464f]"
                />
                <p className="text-xs sm:text-sm font-extrabold text-slate-800 dark:text-slate-100 leading-snug">
                  {t(
                    "Salom! Men Sherikman! Keling, xorijiy tillarni o'zbek tili mantig'i orqali oson va qiziqarli o'rganamiz!",
                    script
                  )}
                </p>
              </div>
            </div>

            <h1
              style={{ fontSize: 'clamp(2.25rem, 4.2vw, 3.5rem)' }}
              className="font-black tracking-tight text-slate-900 dark:text-white leading-[1.08] text-balance"
            >
              {t(
                "Xorijiy tillarni o'zbek tili mantig'i orqali bepul va samarali o'rganing.",
                script
              )}
            </h1>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl font-medium">
              {t(
                "Shunchaki so'z yodlamang. O'zbek (SOV) va ingliz (SVO) gap qurilishi orasidagi 14 ta kontrastiv qolip, 42 ta CEFR bo'lim, 504 ta faol lug'at va jonli talaffuz mashqlari yordamida noldan C1 darajagacha chiqing.",
                script
              )}
            </p>

            {/* Primary iOS Onboarding-Style 3D Tactile Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1 max-w-xl">
              <button
                type="button"
                onClick={() => {
                  playTokenTap();
                  if (onStartOnboarding) {
                    onStartOnboarding();
                  } else {
                    onStartApp();
                  }
                }}
                className="btn-tactile btn-emerald flex-1 py-4 px-6 rounded-2xl text-sm sm:text-base font-extrabold uppercase tracking-wider flex items-center justify-center gap-2.5"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>
                  {completedCount > 0
                    ? t("O'qishni davom ettirish", script)
                    : t('Bepul boshlash', script)}
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  playTokenTap();
                  onStartApp();
                }}
                className="btn-tactile btn-surface py-4 px-6 rounded-2xl text-sm font-extrabold text-[#1cb0f6] uppercase tracking-wider flex items-center justify-center gap-2"
              >
                <Compass className="w-4 h-4 text-[#1cb0f6]" />
                <span>{t("Menda akkaunt bor / Xarita", script)}</span>
              </button>
            </div>

            {/* Quantified Curriculum Architecture Metrics (iOS Tactile Stat Cards) */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              <div className="p-3.5 rounded-2xl apple-glass">
                <div className="text-xl sm:text-2xl font-black text-[#58cc02] tabular-nums">
                  42 ta
                </div>
                <div className="text-xs font-bold text-slate-500 dark:text-slate-400 mt-0.5">
                  {t("CEFR A0–C1 bo'lim", script)}
                </div>
              </div>
              <div className="p-3.5 rounded-2xl apple-glass">
                <div className="text-xl sm:text-2xl font-black text-[#1cb0f6] tabular-nums">
                  504+
                </div>
                <div className="text-xs font-bold text-slate-500 dark:text-slate-400 mt-0.5">
                  {t("Faol so'z va IPA", script)}
                </div>
              </div>
              <div className="p-3.5 rounded-2xl apple-glass">
                <div className="text-xl sm:text-2xl font-black text-[#f59e0b] tabular-nums">
                  14 ta
                </div>
                <div className="text-xs font-bold text-slate-500 dark:text-slate-400 mt-0.5">
                  {t('Kontrastiv qolip', script)}
                </div>
              </div>
              <div className="p-3.5 rounded-2xl apple-glass">
                <div className="text-xl sm:text-2xl font-black text-[#ff4b4b] tabular-nums">
                  3 til
                </div>
                <div className="text-xs font-bold text-slate-500 dark:text-slate-400 mt-0.5">
                  {t('Ingliz · Rus · Koreys', script)}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Live iOS Duolingo Exercise Card Preview */}
          <div className="lg:col-span-5">
            <div className="apple-glass rounded-3xl p-5 sm:p-6 space-y-5">
              {/* Top Progress Bar with Glossy Highlight + Audio Button */}
              <div className="flex items-center gap-3">
                <div className="flex-1 h-4 ios-progress-track">
                  <div
                    className="h-full ios-progress-fill"
                    style={{ width: `${demoProgress}%` }}
                  />
                </div>
                <span className="font-mono text-xs font-extrabold text-[#58cc02] tabular-nums">
                  A1 · SVO
                </span>
              </div>

              <div className="space-y-1">
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#58cc02]">
                  {t("Yangi iborani tarjima qiling", script)}
                </span>
                <h2 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white">
                  {t("So'zlarni to'g'ri tartibda joylashtiring", script)}
                </h2>
              </div>

              {/* Mascot + Speech Bubble Prompt */}
              <div className="flex items-center gap-3.5">
                <div className="shrink-0">
                  <Mascot3D
                    mood={demoStatus === 'correct' ? 'celebrating' : 'idle'}
                    size={76}
                  />
                </div>
                <div className="relative flex-1 ios-speech-bubble p-3.5">
                  <div
                    aria-hidden="true"
                    className="absolute -left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 rotate-45 bg-white dark:bg-[#1b2b32] border-l-2 border-b-2 border-[#e5e5e5] dark:border-[#37464f]"
                  />
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-extrabold text-slate-800 dark:text-slate-100 leading-snug">
                      {t('“Men har kuni Toshkentda ingliz tilini oʻrganaman”', script)}
                    </p>
                    <button
                      type="button"
                      onClick={() => speakText(MINI_DEMO_CORRECT, 'en-US')}
                      aria-label="Talaffuzni eshitish"
                      className="btn-tactile btn-cyan p-2 rounded-xl shrink-0"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-[11px] font-bold text-slate-500 dark:text-slate-400 mt-1">
                    {t("Maslahat: Ingliz tilida fe'l ('learn') egadan keyin darhol keladi!", script)}
                  </p>
                </div>
              </div>

              {/* Lined Answer Slot Area */}
              <div className="min-h-[68px] p-3.5 rounded-2xl apple-glass-well flex flex-wrap items-center gap-2">
                {selectedTokens.length === 0 ? (
                  <span className="text-xs font-bold text-slate-400">
                    {t("Quyidagi so'zlarni bosib gap tuzing...", script)}
                  </span>
                ) : (
                  selectedTokens.map((word) => (
                    <button
                      key={`sel-${word}`}
                      type="button"
                      onClick={() => handleToggleToken(word, true)}
                      className="btn-tactile ios-card-selected px-3.5 py-2 rounded-xl text-xs sm:text-sm font-extrabold"
                    >
                      {word}
                    </button>
                  ))
                )}
              </div>

              {/* Tactile Word Bank with Ghost Placeholders */}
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
                    <button
                      key={`avail-${word}`}
                      type="button"
                      onClick={() => handleToggleToken(word, false)}
                      className="btn-tactile btn-surface px-3.5 py-2 rounded-xl text-xs sm:text-sm font-extrabold"
                    >
                      {word}
                    </button>
                  );
                })}
              </div>

              {/* Feedback Banner */}
              {demoStatus === 'correct' && (
                <div className="p-3.5 rounded-2xl apple-glass-emerald text-xs font-extrabold flex items-center gap-2 animate-pop">
                  <Check className="w-4 h-4 shrink-0" />
                  <span>
                    {t(
                      "Barakalla! SVO tartibi: I (Ega) + learn (Fe'l) + English (To'ldiruvchi).",
                      script
                    )}
                  </span>
                </div>
              )}

              {demoStatus === 'wrong' && (
                <div className="p-3.5 rounded-2xl apple-glass-rose text-xs font-extrabold flex items-center justify-between gap-2 animate-shake">
                  <span>
                    {t("To'g'ri tartib: I learn English in Tashkent every day", script)}
                  </span>
                </div>
              )}

              {/* Bottom Action Row */}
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
                  className="btn-tactile btn-emerald flex-1 py-3.5 px-4 rounded-2xl text-xs sm:text-sm font-extrabold uppercase tracking-wider"
                >
                  {t('Tekshirish', script)}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playTokenTap();
                    if (onStartOnboarding) {
                      onStartOnboarding();
                    } else {
                      onStartApp();
                    }
                  }}
                  className="btn-tactile btn-cyan py-3.5 px-4 rounded-2xl text-xs sm:text-sm font-extrabold uppercase tracking-wider flex items-center gap-1.5"
                >
                  <span>{t('Davom etish', script)}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 2. ASYMMETRIC BENTO-GRID CAPABILITIES (METODIKA) */}
        <section id="metodika" className="space-y-8 scroll-mt-24">
          <div className="max-w-2xl space-y-2">
            <span className="font-mono text-xs font-extrabold text-[#58cc02] uppercase tracking-wider">
              {t("Ilmiy asoslangan o'quv arxitekturasi", script)}
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
              {t(
                "Nega o'zbek tilida so'zlashuvchilar uchun maxsus metodika kerak?",
                script
              )}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 font-medium">
              {t(
                "O'zbek tili agglyutinativ (qo'shimchali) va SOV tartibli til. LingoUz aynan o'zbek o'quvchilari eng ko'p xato qiladigan grammatik va fonetik nuqtalarni nishonga oladi.",
                script
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {/* 01. Col-Span-2 Marquee Capability: Contrastive SOV -> SVO */}
            <div className="lg:col-span-2 apple-glass rounded-3xl p-6 sm:p-7 space-y-5 flex flex-col justify-between">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-extrabold text-[#58cc02]">
                    01. KONTRASTIV GRAMMATIKA
                  </span>
                  <span className="text-xs font-mono font-bold text-slate-500 dark:text-slate-400">
                    14 ta Strukturaviy Jadval
                  </span>
                </div>
                <h3 className="text-xl font-black text-slate-900 dark:text-white">
                  {t(
                    "O'zbekcha (SOV) va Inglizcha (SVO) tafovutlarning aniq formulasi",
                    script
                  )}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
                  {t(
                    "O'zbek tilida fe'l gapning oxirida keladi, artikllar yo'q va kelishik qo'shimchalari so'z oxiriga ulanadi. Har bir bo'limda ikki til qoliplari yonma-yon taqqoslanadi.",
                    script
                  )}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="p-4 rounded-2xl apple-glass-amber space-y-1">
                  <div className="text-[11px] font-mono font-extrabold uppercase">
                    {t("O'ZBEK TILI (SOV + Qo'shimcha)", script)}
                  </div>
                  <div className="text-sm font-black">
                    Men [Ega] maktab-ga [Hol] boraman [Fe&apos;l]
                  </div>
                  <div className="text-[11px] opacity-85 font-medium">
                    {t("Artiklsiz, fe'l gapning eng oxirida joylashadi", script)}
                  </div>
                </div>
                <div className="p-4 rounded-2xl apple-glass-emerald space-y-1">
                  <div className="text-[11px] font-mono font-extrabold uppercase">
                    {t('INGLIZ TILI (SVO + Predlog)', script)}
                  </div>
                  <div className="text-sm font-black">
                    I [Ega] go [Fe&apos;l] to school [Predlog + Ot]
                  </div>
                  <div className="text-[11px] opacity-85 font-medium">
                    {t("Fe'l egadan keyin darhol keladi, '-ga' → 'to' old ko'makchisi", script)}
                  </div>
                </div>
              </div>
            </div>

            {/* 02. Col-Span-1 Capability: Sequential 42-Unit Path */}
            <div className="apple-glass rounded-3xl p-6 sm:p-7 space-y-4 flex flex-col justify-between">
              <div className="space-y-2.5">
                <span className="font-mono text-xs font-extrabold text-[#1cb0f6]">
                  02. BOSQICHMA-BOSQICH YOʻL
                </span>
                <h3 className="text-xl font-black text-slate-900 dark:text-white">
                  {t('1-darsdan 42-boʻlimgacha qatʼiy ketma-ketlik', script)}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
                  {t(
                    "Har bir keyingi dars faqat oldingi dars muvaffaqiyatli yakunlangandan so'ng ochiladi. Har 6 bo'lim yakunida Boss Checkpoint sinovi bilimingizni mustahkamlaydi.",
                    script
                  )}
                </p>
              </div>

              <div className="space-y-2 pt-2">
                {[
                  {
                    code: 'A0–A1',
                    label: "Section 1–2: Poydevor va Zamonlar (1–12 bo'lim)",
                  },
                  {
                    code: 'A2–B1',
                    label: "Section 3–4: Tajriba va Modallar (13–24 bo'lim)",
                  },
                  {
                    code: 'B1+–C1',
                    label: "Section 5–7: Akademik va Ravon Nutq (25–42 bo'lim)",
                  },
                ].map((stage) => (
                  <div
                    key={stage.code}
                    className="p-3 rounded-2xl apple-glass-well flex items-center justify-between gap-2 text-xs"
                  >
                    <span className="font-mono font-extrabold text-[#58cc02]">
                      {stage.code}
                    </span>
                    <span className="text-slate-700 dark:text-slate-200 font-bold truncate">
                      {t(stage.label, script)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* 03. Col-Span-1 Capability: Contrastive Phonetics */}
            <div className="apple-glass rounded-3xl p-6 sm:p-7 space-y-4 flex flex-col justify-between">
              <div className="space-y-2.5">
                <span className="font-mono text-xs font-extrabold text-[#f59e0b]">
                  03. JONLI TALAFFUZ VA IPA
                </span>
                <h3 className="text-xl font-black text-slate-900 dark:text-white">
                  {t('10 ta kontrastiv fonetik tuzoq', script)}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
                  {t(
                    "O'zbek tilida mavjud bo'lmagan /θ/, /ð/, /w/ va /æ/ tovushlarini audio namuna hamda ovozli mashq orqali to'g'ri talaffuz qiling.",
                    script
                  )}
                </p>
              </div>

              <div className="space-y-2">
                {PHONETIC_SAMPLES.map((item) => (
                  <button
                    key={item.symbol}
                    type="button"
                    onClick={() => speakText(item.word.replace('—', ','), 'en-US')}
                    className="btn-tactile btn-surface w-full text-left p-3 rounded-2xl flex items-center justify-between gap-2"
                  >
                    <div>
                      <div className="text-xs font-extrabold text-slate-900 dark:text-white">
                        <span className="font-mono text-[#1cb0f6] mr-1.5">{item.symbol}</span>
                        {item.word}
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                        {t(item.uzTip, script)}
                      </div>
                    </div>
                    <Volume2 className="w-4 h-4 text-[#58cc02] shrink-0" />
                  </button>
                ))}
              </div>
            </div>

            {/* 04. Col-Span-2 Capability: Cultural Context & 7 Duolingo Stories */}
            <div className="lg:col-span-2 apple-glass rounded-3xl p-6 sm:p-7 space-y-5 flex flex-col justify-between">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-extrabold text-[#ff4b4b]">
                    04. HIKOYALAR VA MILLIY KONTEKST
                  </span>
                  <span className="font-mono text-xs font-bold text-slate-500 dark:text-slate-400">
                    Lotin va Кирилл · 1-Tap
                  </span>
                </div>
                <h3 className="text-xl font-black text-slate-900 dark:text-white">
                  {t("Samarqand, Toshkent va Chorsu bozoridagi jonli dialoglar", script)}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
                  {t(
                    "Har bir CEFR bosqichi uchun maxsus yozilgan interaktiv hikoyalar, 50 ta noto'g'ri fe'lning 3 shakli (V1–V2–V3) va har bir bo'lim uchun mukammal Qo'llanma (Guidebook) bir joyda jamlangan.",
                    script
                  )}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-3.5 rounded-2xl apple-glass-well space-y-1">
                  <div className="text-xs font-extrabold text-[#58cc02]">
                    {t('7 ta Interaktiv Hikoya', script)}
                  </div>
                  <p className="text-[11px] text-slate-600 dark:text-slate-300 font-medium">
                    {t(
                      '“Toshkent aeroportida”, “Samarqandga poyezd”, “IT Parkda suhbat”',
                      script
                    )}
                  </p>
                </div>
                <div className="p-3.5 rounded-2xl apple-glass-well space-y-1">
                  <div className="text-xs font-extrabold text-[#1cb0f6]">
                    {t("50 ta Noto'g'ri Fe'l", script)}
                  </div>
                  <p className="text-[11px] text-slate-600 dark:text-slate-300 font-medium">
                    {t("V1 / V2 / V3 shakllari, audio talaffuzi va o'zbekcha ma'nosi", script)}
                  </p>
                </div>
                <div className="p-3.5 rounded-2xl apple-glass-well space-y-1">
                  <div className="text-xs font-extrabold text-[#f59e0b]">
                    {t('6 xil Mashq Mexanikasi', script)}
                  </div>
                  <p className="text-[11px] text-slate-600 dark:text-slate-300 font-medium">
                    {t(
                      "So'z banki, juftlikni topish, eshitib yozish, talaffuz va dialog",
                      script
                    )}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. COURSE CATALOG (KURSLAR — Matches Onboarding_4 Flag Card Aesthetic) */}
        <section id="kurslar" className="space-y-8 scroll-mt-24">
          <div className="space-y-2">
            <span className="font-mono text-xs font-extrabold text-[#1cb0f6] uppercase tracking-wider">
              {t("Yo'nalishni tanlang", script)}
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
              {t("O'zbek tilida tushuntirilgan 3 ta til kursi", script)}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {COURSES.map((course, idx) => {
              const unitCount = course.units?.length || 0;
              return (
                <div
                  key={course.id}
                  className="apple-glass rounded-3xl p-6 flex flex-col justify-between space-y-6"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <CourseFlag courseId={course.id} />
                        <span className="font-mono text-xs font-extrabold text-slate-500 dark:text-slate-400">
                          {course.code}
                        </span>
                      </div>
                      <span className="font-mono text-xs font-extrabold text-[#58cc02]">
                        {unitCount} {t("bo'lim", script)}
                      </span>
                    </div>

                    <h3 className="text-xl font-black text-slate-900 dark:text-white">
                      {t(course.name, script)}
                    </h3>

                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
                      {course.id === 'en'
                        ? t(
                            "CEFR A0 dan C1 gacha to'liq 42 bo'lim, 504 ta so'z, 14 ta kontrastiv jadval va 7 ta Boss Checkpoint.",
                            script
                          )
                        : course.id === 'ru'
                        ? t(
                            "Kirill alifbosi, rodlar (jins) tizimi, 6 ta padej va kundalik muloqot qoliplari.",
                            script
                          )
                        : t(
                            "Hangul alifbosi, bo'g'in qurilishi, xushmuomalalik darajalari (-요 / -습니다) va TOPIK I poydevori.",
                            script
                          )}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      playTokenTap();
                      onSelectCourseAndStart(course.id);
                    }}
                    className={`btn-tactile w-full py-3.5 px-4 rounded-2xl text-xs font-extrabold uppercase tracking-wider flex items-center justify-center gap-2 ${
                      idx === 0 ? 'btn-emerald' : idx === 1 ? 'btn-cyan' : 'btn-amber'
                    }`}
                  >
                    <span>
                      {t(course.name, script)} {t('boshlash', script)}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        {/* 4. PRICING & FINANCIAL DETAILS (TARIFLAR VA TO'LOV TIZIMLARI) */}
        <section id="tariflar" className="space-y-8 scroll-mt-24">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
            <div className="space-y-2 max-w-2xl">
              <span className="font-mono text-xs font-extrabold text-[#58cc02] uppercase tracking-wider">
                {t("Shaffof Tariflar va Milliy To'lov Tizimlari", script)}
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                {t("O'zingizga mos o'quv rejasini tanlang", script)}
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 font-medium">
                {t(
                  "Barcha asosiy 42 ta CEFR bo'lim bepul. Cheksiz yuraklar, reklamasiz muhit va oilaviy o'qish uchun Super Lingo obunasini Click, Payme yoki Uzum Pay orqali 1-bosishda ulang.",
                  script
                )}
              </p>
            </div>

            {/* Billing Period (-35%) & Currency Controls */}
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
                  {t("Oylik to'lov", script)}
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
                  <span>{t("Yillik to'lov", script)}</span>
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
                    currency === 'UZS'
                      ? 'btn-cyan'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  UZS (soʻm)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playTokenTap();
                    setCurrency('USD');
                  }}
                  className={`px-3 py-2 rounded-xl transition-all ${
                    currency === 'USD'
                      ? 'btn-cyan'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  USD ($)
                </button>
              </div>
            </div>
          </div>

          {/* 3-Column Pricing Grid */}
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
                  className={`rounded-3xl p-6 sm:p-7 flex flex-col justify-between space-y-6 ${cardStyle}`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-extrabold uppercase tracking-wider">
                        {t(plan.badge, script)}
                      </span>
                      {!isFree && billingCycle === 'yearly' && (
                        <span className="font-mono text-xs font-extrabold text-[#58cc02]">
                          35% tejamkor
                        </span>
                      )}
                    </div>

                    <div>
                      <h3 className="text-xl font-black text-slate-900 dark:text-white">
                        {t(plan.name, script)}
                      </h3>
                      <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed font-medium">
                        {t(plan.shortDesc, script)}
                      </p>
                    </div>

                    <div className="p-4 rounded-2xl bg-white/80 dark:bg-[#131f24]/80 border-2 border-[#e5e5e5] dark:border-[#37464f] space-y-1">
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
                          ? t('Bank kartasi talab qilinmaydi', script)
                          : billingCycle === 'yearly'
                          ? `${t("Yillik to'lov:", script)} ${annualTotalAmount} (${t(
                              '7 kun bepul sinov',
                              script
                            )})`
                          : t(
                              'Har oy avtomatik uzaytiriladi · Istalgan payt bekor qilish',
                              script
                            )}
                      </div>
                    </div>

                    <ul className="space-y-2.5 pt-1">
                      {plan.features.map((feature) => (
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
                        if (onStartOnboarding) {
                          onStartOnboarding();
                        } else {
                          onStartApp();
                        }
                      } else if (onOpenPricingCheckout) {
                        onOpenPricingCheckout(plan.id, billingCycle);
                      } else {
                        onStartApp();
                      }
                    }}
                    className={`btn-tactile w-full py-3.5 px-5 rounded-2xl text-xs sm:text-sm font-extrabold uppercase tracking-wider flex items-center justify-center gap-2 ${
                      plan.popular
                        ? 'btn-emerald'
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

          {/* Financial Details, Payment Gateways & IT-Park Tax-Exempt Bar */}
          <div className="apple-glass rounded-3xl p-6 space-y-5">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b-2 border-[#e5e5e5] dark:border-[#37464f] pb-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs font-extrabold text-[#58cc02] uppercase tracking-wider">
                  <ShieldCheck className="w-4 h-4" />
                  <span>{t("Rasmiy To'lov Tizimlari va Moliyaviy Kafolat", script)}</span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 font-medium">
                  {t(FINANCIAL_COMPANY_INFO.refundPolicy, script)}
                </p>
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

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3.5 rounded-2xl apple-glass-well space-y-0.5">
                <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-mono font-bold">
                  {t('Yuridik shaxs va STIR:', script)}
                </span>
                <div className="font-extrabold text-slate-900 dark:text-white">
                  {FINANCIAL_COMPANY_INFO.legalName} · STIR {FINANCIAL_COMPANY_INFO.inn}
                </div>
              </div>
              <div className="p-3.5 rounded-2xl apple-glass-well space-y-0.5">
                <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-mono font-bold">
                  {t('Soliq va Fiskal chek:', script)}
                </span>
                <div className="font-extrabold text-[#58cc02]">
                  {FINANCIAL_COMPANY_INFO.itParkCert} · Soliq.uz QR-Chek
                </div>
              </div>
              <div className="p-3.5 rounded-2xl apple-glass-well space-y-0.5">
                <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-mono font-bold">
                  {t('Talabalar va Guruhlar uchun:', script)}
                </span>
                <div className="font-extrabold text-[#d97706] dark:text-[#ffc800]">
                  Promo-kod: <span className="font-mono">TALABA30</span> (-30%) ·{' '}
                  <span className="font-mono">LINGO20</span> (-20%)
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. PROOF OF IMPACT / LEARNER OUTCOMES */}
        <section id="natijalar" className="space-y-8 scroll-mt-24">
          <div className="max-w-2xl space-y-2">
            <span className="font-mono text-xs font-extrabold text-[#f59e0b] uppercase tracking-wider">
              {t("Amaliy ko'rsatkichlar", script)}
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
              {t("Tizimli o'rganish beradigan aniq natijalar", script)}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {OUTCOME_CASES.map((item) => (
              <div
                key={item.metric}
                className="apple-glass rounded-3xl p-6 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="font-mono text-xs font-extrabold text-[#58cc02]">
                    {item.metric}
                  </div>
                  <h3 className="text-base font-black text-slate-900 dark:text-white leading-snug">
                    {t(item.title, script)}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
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
        </section>

        {/* 6. FINAL CONVERSION BLOCK */}
        <section className="ios-unit-banner-emerald rounded-3xl p-7 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <span className="font-mono text-xs font-extrabold text-white/90 uppercase tracking-wider">
              {t('1-boʻlim · 1-dars ochiq', script)}
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              {t("Bugun 1-darsni tugating va keyingi bosqichni oching", script)}
            </h2>
            <p className="text-sm text-white/90 font-medium">
              {t(
                "Hech qanday murakkab ro'yxatdan o'tish shart emas — o'quv jarayoningiz avtomatik saqlanadi.",
                script
              )}
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              playTokenTap();
              if (onStartOnboarding) {
                onStartOnboarding();
              } else {
                onStartApp();
              }
            }}
            className="btn-tactile btn-amber px-7 py-4 rounded-2xl text-sm sm:text-base font-extrabold uppercase tracking-wider flex items-center gap-2.5 shrink-0"
          >
            <Play className="w-4 h-4 fill-amber-950" />
            <span>{t('1-darsni hoziroq boshlash', script)}</span>
          </button>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="relative z-10 border-t-2 border-[#e5e5e5] dark:border-[#37464f] py-8 px-4 sm:px-6 text-xs text-slate-500 dark:text-slate-400">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-black text-[#58cc02] text-sm lowercase">lingouz</span>
            <span>·</span>
            <span className="font-semibold">
              {t("Interaktiv Til O'rganish Platformasi (CEFR A0–C1)", script)}
            </span>
          </div>
          <div className="flex items-center gap-5 font-bold">
            <a href="#metodika" className="hover:text-[#1cb0f6] transition-colors">
              {t('Metodika', script)}
            </a>
            <a href="#kurslar" className="hover:text-[#1cb0f6] transition-colors">
              {t('Kurslar', script)}
            </a>
            <a href="#tariflar" className="hover:text-[#1cb0f6] transition-colors">
              {t('Tariflar', script)}
            </a>
            <button
              type="button"
              onClick={onStartApp}
              className="text-[#58cc02] font-extrabold hover:underline"
            >
              {t("O'quv platformasiga kirish", script)}
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
