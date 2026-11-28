import React, { Suspense, lazy, useState } from 'react';
import { motion } from 'motion/react';
import { Moon, Sun } from 'lucide-react';
import { MascotFallback } from './Mascot';
import { COURSES, t } from '../data/courses';
import { playSuccess, playTokenTap } from '../utils/audio';

const LazyMascot3D = lazy(() => import('./Mascot3D'));

function Mascot3D({ mood = 'idle', size = 210, onClick = undefined }) {
  return (
    <Suspense fallback={<MascotFallback mood={mood} size={size} onClick={onClick} />}>
      <LazyMascot3D mood={mood} size={size} onClick={onClick} />
    </Suspense>
  );
}

function CourseFlag({ courseId, className = 'w-6 h-4' }) {
  if (courseId === 'ru') {
    return (
      <svg viewBox="0 0 36 26" className={`${className} rounded-[4px] shadow-xs shrink-0`}>
        <rect width="36" height="26" rx="4" fill="#FFF" />
        <rect y="8.6" width="36" height="8.7" fill="#0039A6" />
        <rect y="17.3" width="36" height="8.7" fill="#D52B1E" />
        <rect width="36" height="26" rx="4" fill="none" stroke="#CBD5E1" strokeWidth="1.5" />
      </svg>
    );
  }
  if (courseId === 'ko') {
    return (
      <svg viewBox="0 0 36 26" className={`${className} rounded-[4px] shadow-xs shrink-0`}>
        <rect width="36" height="26" rx="4" fill="#FFF" stroke="#CBD5E1" strokeWidth="1.5" />
        <circle cx="18" cy="13" r="6" fill="#CD2E3A" />
        <path d="M12 13a6 6 0 0 0 12 0 3 3 0 0 0-6 0 3 3 0 0 1-6 0z" fill="#0047A0" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 36 26" className={`${className} rounded-[4px] shadow-xs shrink-0`}>
      <rect width="36" height="26" rx="4" fill="#012169" />
      <path d="M0 0L36 26M36 0L0 26" stroke="#FFF" strokeWidth="4" />
      <path d="M0 0L36 26M36 0L0 26" stroke="#C8102E" strokeWidth="2" />
      <path d="M18 0V26M0 13H36" stroke="#FFF" strokeWidth="6" />
      <path d="M18 0V26M0 13H36" stroke="#C8102E" strokeWidth="3.5" />
    </svg>
  );
}

const SHORT_COURSE_LABELS = {
  en: 'Ingliz',
  ru: 'Rus',
  ko: 'Koreys',
};

export default function LandingPage({
  script,
  onToggleScript,
  darkMode = false,
  onToggleDarkMode,
  onStartApp,
  onStartOnboarding,
  onSelectCourseAndStart,
  onOpenPricingCheckout,
  onOpenAuth,
  completedCount = 0,
}) {
  const [mascotMood, setMascotMood] = useState('happy');

  const handlePrimaryStart = () => {
    playTokenTap();
    if (onStartOnboarding) {
      onStartOnboarding();
    } else if (onStartApp) {
      onStartApp();
    }
  };

  const handleSecondaryStart = () => {
    playTokenTap();
    if (onOpenAuth) {
      onOpenAuth();
    } else if (onStartApp) {
      onStartApp();
    }
  };

  return (
    <div
      data-pricing-ready={Boolean(onOpenPricingCheckout)}
      className="h-[100dvh] w-full overflow-hidden bg-white dark:bg-[#131f24] text-slate-800 dark:text-slate-100 select-none selection:bg-[#58cc02]/25"
    >
      <div className="max-w-md w-full mx-auto h-[100dvh] flex flex-col justify-between px-6 py-6">
        {/* 1. Minimalist Top Bar */}
        <header className="flex items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-[#58cc02] border-b-[3px] border-[#46a302] flex items-center justify-center">
              <span className="text-base leading-none" aria-hidden="true">
                🦁
              </span>
            </div>
            <span className="text-xl font-black tracking-tight text-[#58cc02] lowercase">
              lingouz
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                playTokenTap();
                if (onToggleScript) onToggleScript();
              }}
              className="btn-tactile btn-surface min-h-[38px] px-3 py-1 rounded-xl text-xs font-extrabold text-slate-700 dark:text-slate-200 flex items-center gap-1"
            >
              <span className={script === 'lat' ? 'text-[#58cc02]' : 'text-slate-400'}>
                Lot
              </span>
              <span className="text-slate-300 dark:text-slate-600">/</span>
              <span className={script === 'cyr' ? 'text-[#58cc02]' : 'text-slate-400'}>
                Кир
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
                className="btn-tactile btn-surface min-h-[38px] min-w-[38px] p-2 rounded-xl flex items-center justify-center text-slate-600 dark:text-slate-200"
              >
                {darkMode ? (
                  <Sun className="w-4 h-4 text-[#ffc800]" />
                ) : (
                  <Moon className="w-4 h-4 text-slate-600" />
                )}
              </button>
            )}
          </div>
        </header>

        {/* 2. Center Hero: Floating Sherik + Bold Green Wordmark + Crisp Tagline + Quick Flag Row */}
        <main className="flex-1 flex flex-col items-center justify-center text-center my-auto py-2">
          <motion.div
            initial={{ opacity: 0, scale: 0.88, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 320, damping: 24 }}
            className="flex flex-col items-center"
          >
            {/* Gentle Floating Sherik */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
              className="flex items-center justify-center cursor-pointer"
            >
              <Mascot3D
                mood={mascotMood}
                size={200}
                onClick={() => {
                  playSuccess();
                  setMascotMood((prev) => (prev === 'celebrating' ? 'happy' : 'celebrating'));
                }}
              />
            </motion.div>

            {/* Bold Green Wordmark & Crisp Tagline */}
            <h1 className="mt-3 text-4xl sm:text-[42px] font-black tracking-tight text-[#58cc02] lowercase leading-none">
              lingouz
            </h1>

            <p className="mt-3 text-base sm:text-lg font-extrabold text-slate-600 dark:text-slate-300 max-w-[280px] leading-snug">
              {t("Tillarni o'yin kabi bepul va oson o'rganing.", script)}
            </p>

            {/* Compact Quick Language Preview Pills */}
            <div className="mt-5 flex items-center justify-center gap-2 flex-wrap">
              {COURSES.map((course) => {
                const label = SHORT_COURSE_LABELS[course.id] || course.name;
                return (
                  <button
                    key={course.id}
                    type="button"
                    onClick={() => {
                      playTokenTap();
                      if (onSelectCourseAndStart) {
                        onSelectCourseAndStart(course.id);
                      } else {
                        handleSecondaryStart();
                      }
                    }}
                    className="btn-tactile btn-surface px-3 py-1.5 rounded-xl flex items-center gap-1.5 text-xs font-extrabold text-slate-700 dark:text-slate-200 hover:text-[#58cc02] transition-colors"
                  >
                    <CourseFlag courseId={course.id} />
                    <span>{t(label, script)}</span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        </main>

        {/* 3. Bottom Thumb-Zone 3D Tactile CTAs */}
        <motion.footer
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 340, damping: 28, delay: 0.08 }}
          className="w-full flex flex-col gap-3 shrink-0 pb-safe"
        >
          <button
            type="button"
            onClick={handlePrimaryStart}
            className="btn-tactile btn-green btn-emerald w-full py-4 px-6 rounded-2xl text-sm sm:text-base font-extrabold uppercase tracking-wider text-center"
          >
            {completedCount > 0 ? t('DAVOM ETISH', script) : t('BOSHLASH', script)}
          </button>

          <button
            type="button"
            onClick={handleSecondaryStart}
            className="btn-tactile btn-surface w-full py-4 px-6 rounded-2xl text-sm sm:text-base font-extrabold text-[#1cb0f6] uppercase tracking-wider text-center"
          >
            {t('MENDA AKKAUNT BOR', script)}
          </button>
        </motion.footer>
      </div>
    </div>
  );
}
