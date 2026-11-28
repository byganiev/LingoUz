import React, { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Crown,
  Flame,
  Gem,
  Heart,
  Infinity as InfinityIcon,
  Moon,
  Plus,
  Sun,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { COURSES, t } from '../data/courses';
import { playFanfare, playSuccess, playTokenTap } from '../utils/audio';

function CourseFlagSvg({ courseId, size = 'md' }) {
  const cls =
    size === 'lg'
      ? 'w-14 h-10 rounded-xl shadow-xs shrink-0'
      : 'w-7 h-5 rounded-[5px] shadow-xs shrink-0';

  if (courseId === 'ru') {
    return (
      <svg viewBox="0 0 36 26" className={cls}>
        <rect width="36" height="26" rx="4" fill="#FFF" />
        <rect y="8.6" width="36" height="8.7" fill="#0039A6" />
        <rect y="17.3" width="36" height="8.7" fill="#D52B1E" />
        <rect width="36" height="26" rx="4" fill="none" stroke="#CBD5E1" strokeWidth="1.5" />
      </svg>
    );
  }
  if (courseId === 'ko') {
    return (
      <svg viewBox="0 0 36 26" className={cls}>
        <rect width="36" height="26" rx="4" fill="#FFF" stroke="#CBD5E1" strokeWidth="1.5" />
        <circle cx="18" cy="13" r="6" fill="#CD2E3A" />
        <path d="M12 13a6 6 0 0 0 12 0 3 3 0 0 0-6 0 3 3 0 0 1-6 0z" fill="#0047A0" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 36 26" className={cls}>
      <rect width="36" height="26" rx="4" fill="#012169" />
      <path d="M0 0L36 26M36 0L0 26" stroke="#FFF" strokeWidth="4" />
      <path d="M0 0L36 26M36 0L0 26" stroke="#C8102E" strokeWidth="2" />
      <path d="M18 0V26M0 13H36" stroke="#FFF" strokeWidth="6" />
      <path d="M18 0V26M0 13H36" stroke="#C8102E" strokeWidth="3.5" />
    </svg>
  );
}

const MONTHS_UZ = [
  'YANVAR',
  'FEVRAL',
  'MART',
  'APREL',
  'MAY',
  'IYUN',
  'IYUL',
  'AVGUST',
  'SENTYABR',
  'OKTYABR',
  'NOYABR',
  'DEKABR',
];

/**
 * Authentic Duolingo iOS Top Bar + 4 Interactive Popover Drawers
 * Matches Screenshots 9138, 9141, 9151 (Courses), 9155 (Crowns), 9157 (Streak Calendar), 9158 (Hearts)
 */
export default function Header({
  activeCourseId,
  onSelectCourse,
  script = 'lat',
  onToggleScript,
  darkMode = false,
  onToggleDarkMode,
  crowns = 0,
  streak = 1,
  dailyXp = 10,
  dailyGoal = 20,
  gems = 500,
  hearts = 5,
  heartCountdown = '',
  isSuper = false,
  soundEnabled = true,
  onToggleSound,
  onOpenStore,
  onOpenLanding,
  onOpenOnboarding,
  onOpenSettingsDailyGoal,
  onStartMasteryQuiz,
  onStartPracticeHeart,
  onRefillHearts,
}) {
  // null | 'courses' | 'crowns' | 'streak' | 'hearts'
  const [openDrawer, setOpenDrawer] = useState(null);
  const [calMonthOffset, setCalMonthOffset] = useState(0);

  const toggleDrawer = (name) => {
    playTokenTap();
    setOpenDrawer((prev) => (prev === name ? null : name));
  };

  // Build calendar days for the Streak Popover Drawer (Screenshot 9157)
  const now = new Date();
  const displayDate = new Date(now.getFullYear(), now.getMonth() + calMonthOffset, 1);
  const displayYear = displayDate.getFullYear();
  const displayMonth = displayDate.getMonth();
  const firstWeekday = displayDate.getDay(); // 0 (Sun) .. 6 (Sat)
  const daysInMonth = new Date(displayYear, displayMonth + 1, 0).getDate();
  const todayDay = calMonthOffset === 0 ? now.getDate() : -1;

  const calendarCells = [];
  for (let i = 0; i < firstWeekday; i++) {
    calendarCells.push(null);
  }
  for (let d = 1; d <= daysInMonth; d++) {
    calendarCells.push(d);
  }

  return (
    <>
      <header className="sticky top-0 z-40 bg-white dark:bg-[#131f24] border-b-2 border-[#e5e5e5] dark:border-[#37464f] px-3 sm:px-6 py-2.5">
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-2">
          {/* Left Brand Link (Desktop) */}
          <button
            type="button"
            onClick={() => {
              playTokenTap();
              setOpenDrawer(null);
              if (onOpenLanding) onOpenLanding();
            }}
            title={t('Bosh sahifaga qaytish', script)}
            className="hidden md:flex items-center gap-2 shrink-0 group text-left"
          >
            <div className="w-8 h-8 rounded-xl btn-emerald flex items-center justify-center font-black text-white text-sm">
              L
            </div>
            <span className="text-xl font-black tracking-tight text-[#58cc02] lowercase">
              lingouz
            </span>
          </button>

          {/* Center 4 Iconic Duolingo iOS Top Bar Items: Flag · Crowns · Streak · Hearts */}
          <div className="flex-1 max-w-md mx-auto flex items-center justify-between px-2 sm:px-4">
            {/* 1. Course Flag Button (Opens 9151 Course Switcher Drawer) */}
            <button
              type="button"
              onClick={() => toggleDrawer('courses')}
              aria-expanded={openDrawer === 'courses'}
              aria-label={t('Kursni almashtirish', script)}
              className={`flex items-center gap-1.5 px-2 py-1.5 rounded-xl transition-transform active:scale-95 ${
                openDrawer === 'courses' ? 'bg-slate-100 dark:bg-white/10' : ''
              }`}
            >
              <CourseFlagSvg courseId={activeCourseId} />
            </button>

            {/* 2. Crowns Counter Button (Opens 9155 Crowns & Mastery Quiz Drawer) */}
            <button
              type="button"
              onClick={() => toggleDrawer('crowns')}
              aria-expanded={openDrawer === 'crowns'}
              aria-label={`${crowns} ${t('toj', script)}`}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl transition-transform active:scale-95 ${
                openDrawer === 'crowns' ? 'bg-slate-100 dark:bg-white/10' : ''
              }`}
            >
              <Crown
                className={`w-5 h-5 ${
                  crowns > 0
                    ? 'text-[#ffc800] fill-[#ffc800]'
                    : 'text-[#afafaf] fill-[#afafaf]'
                }`}
              />
              <span
                className={`text-sm sm:text-base font-black tabular-nums ${
                  crowns > 0 ? 'text-[#ffc800]' : 'text-[#afafaf]'
                }`}
              >
                {crowns}
              </span>
            </button>

            {/* 3. Streak Flame Counter Button (Opens 9157 Streak Calendar Drawer) */}
            <button
              type="button"
              onClick={() => toggleDrawer('streak')}
              aria-expanded={openDrawer === 'streak'}
              aria-label={`${streak} ${t('kunlik zarb', script)}`}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl transition-transform active:scale-95 ${
                openDrawer === 'streak' ? 'bg-slate-100 dark:bg-white/10' : ''
              }`}
            >
              <Flame
                className={`w-5 h-5 ${
                  streak > 0
                    ? 'text-[#ff9600] fill-[#ff9600]'
                    : 'text-[#afafaf] fill-[#afafaf]'
                }`}
              />
              <span
                className={`text-sm sm:text-base font-black tabular-nums ${
                  streak > 0 ? 'text-[#ff9600]' : 'text-[#afafaf]'
                }`}
              >
                {streak}
              </span>
            </button>

            {/* 4. Hearts Counter Button (Opens 9158 Hearts Drawer) */}
            <button
              type="button"
              onClick={() => toggleDrawer('hearts')}
              aria-expanded={openDrawer === 'hearts'}
              aria-label={isSuper ? 'Cheksiz yuraklar' : `${hearts} ta yurak`}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl transition-transform active:scale-95 ${
                openDrawer === 'hearts' ? 'bg-slate-100 dark:bg-white/10' : ''
              }`}
            >
              <Heart className="w-5 h-5 text-[#ff4b4b] fill-[#ff4b4b]" />
              {isSuper ? (
                <InfinityIcon className="w-5 h-5 text-[#1cb0f6]" />
              ) : (
                <span className="text-sm sm:text-base font-black text-[#ff4b4b] tabular-nums">
                  {hearts}
                </span>
              )}
            </button>
          </div>

          {/* Right Quick Utility Controls: Lotin/Кирилл & Dark Mode */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => {
                playTokenTap();
                onToggleScript();
              }}
              aria-label="Alifboni almashtirish: Lotin yoki Kirill"
              className="btn-tactile min-h-[34px] px-2.5 py-1 rounded-xl border-2 border-[#e5e5e5] dark:border-[#37464f] bg-white dark:bg-[#1b2b32] text-[11px] font-extrabold text-slate-700 dark:text-slate-200"
            >
              <span className={script === 'lat' ? 'text-[#58cc02]' : 'text-slate-400'}>
                Lot
              </span>
              <span className="text-slate-300 dark:text-slate-600 mx-0.5">/</span>
              <span className={script === 'cyr' ? 'text-[#58cc02]' : 'text-slate-400'}>
                Кир
              </span>
            </button>

            <button
              type="button"
              onClick={onToggleSound}
              aria-label={soundEnabled ? 'Ovozni oʻchirish' : 'Ovozni yoqish'}
              className="hidden sm:flex min-h-[34px] min-w-[34px] items-center justify-center rounded-xl border-2 border-[#e5e5e5] dark:border-[#37464f] bg-white dark:bg-[#1b2b32]"
            >
              {soundEnabled ? (
                <Volume2 className="w-4 h-4 text-[#58cc02]" />
              ) : (
                <VolumeX className="w-4 h-4 text-slate-400" />
              )}
            </button>

            {onToggleDarkMode && (
              <button
                type="button"
                onClick={onToggleDarkMode}
                aria-label={darkMode ? "Yorug' rejim" : "Qorong'u rejim"}
                className="min-h-[34px] min-w-[34px] flex items-center justify-center rounded-xl border-2 border-[#e5e5e5] dark:border-[#37464f] bg-white dark:bg-[#1b2b32]"
              >
                {darkMode ? (
                  <Sun className="w-4 h-4 text-[#ffc800]" />
                ) : (
                  <Moon className="w-4 h-4 text-slate-600" />
                )}
              </button>
            )}
          </div>
        </div>
      </header>

      {/* =====================================================================
          INTERACTIVE DUOLINGO TOP-BAR POPOVER DRAWERS (9151, 9155, 9157, 9158)
         ===================================================================== */}
      {openDrawer && (
        <div
          className="fixed inset-0 top-[55px] z-30 bg-black/45 backdrop-blur-[1px] flex flex-col items-center"
          onClick={() => setOpenDrawer(null)}
        >
          <div
            className="w-full bg-white dark:bg-[#1b2b32] border-b-2 border-[#e5e5e5] dark:border-[#37464f] shadow-xl animate-pop"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="max-w-lg mx-auto px-5 py-5">
              {/* 1. COURSE SWITCHER DRAWER (Matches Screenshot 9151) */}
              {openDrawer === 'courses' && (
                <div className="flex items-center gap-5 overflow-x-auto pb-1">
                  {COURSES.map((course) => {
                    const active = course.id === activeCourseId;
                    return (
                      <button
                        key={course.id}
                        type="button"
                        onClick={() => {
                          playSuccess();
                          onSelectCourse(course.id);
                          setOpenDrawer(null);
                        }}
                        className="flex flex-col items-center gap-2 shrink-0 group"
                      >
                        <div
                          className={`p-1.5 rounded-2xl border-2 transition-all ${
                            active
                              ? 'border-[#1cb0f6] bg-[#ddf4ff]/50 shadow-[0_3px_0_0_#1cb0f6]'
                              : 'border-transparent hover:border-slate-200'
                          }`}
                        >
                          <CourseFlagSvg courseId={course.id} size="lg" />
                        </div>
                        <span
                          className={`text-xs font-black ${
                            active
                              ? 'text-[#1cb0f6]'
                              : 'text-slate-500 dark:text-slate-300'
                          }`}
                        >
                          {t(course.name, script)}
                        </span>
                      </button>
                    );
                  })}

                  {/* + Course Button (Matches Screenshot 9151) */}
                  <button
                    type="button"
                    onClick={() => {
                      playTokenTap();
                      setOpenDrawer(null);
                      if (onOpenOnboarding) onOpenOnboarding();
                    }}
                    className="flex flex-col items-center gap-2 shrink-0"
                  >
                    <div className="w-[68px] h-[52px] rounded-2xl border-2 border-[#afafaf] dark:border-slate-600 flex items-center justify-center text-slate-400 hover:border-slate-400">
                      <Plus className="w-6 h-6 stroke-[2.5]" />
                    </div>
                    <span className="text-xs font-extrabold text-slate-400">
                      {t('+ Kurs', script)}
                    </span>
                  </button>
                </div>
              )}

              {/* 2. CROWNS & MASTERY QUIZ DRAWER (Matches Screenshot 9155) */}
              {openDrawer === 'crowns' && (
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="w-20 h-20 rounded-2xl bg-[#fff7d6] dark:bg-amber-950/40 flex items-center justify-center shrink-0 relative">
                      <Crown className="w-12 h-12 text-[#ffc800] fill-[#ffc800]" />
                      <span className="absolute text-xs font-black text-amber-950">
                        {crowns}
                      </span>
                    </div>
                    <div className="space-y-1">
                      <h3 className="text-lg font-black text-slate-800 dark:text-white">
                        {t('Tojlar (Crowns)', script)}
                      </h3>
                      <p className="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400 leading-snug">
                        {t(
                          "Darajani oshirish yoki bo'lim darslarini yakunlash orqali yangi tojlarga ega bo'ling!",
                          script
                        )}
                      </p>
                    </div>
                  </div>

                  {/* Mastery Quiz PLUS Card (Matches Screenshot 9155) */}
                  <div className="rounded-2xl border-2 border-[#e5e5e5] dark:border-[#37464f] p-4 space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-xl bg-[#ddf4ff] dark:bg-sky-950 flex items-center justify-center text-xl">
                          🦉
                        </div>
                        <div>
                          <h4 className="text-sm sm:text-base font-black text-slate-800 dark:text-white">
                            {t('Mastery quiz (Bilim sinovi)', script)}
                          </h4>
                          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                            {t("Kurs bo'yicha o'zlashtirgan bilimingizni tekshirib ko'ring", script)}
                          </p>
                        </div>
                      </div>
                      <span className="px-2 py-0.5 rounded-md bg-gradient-to-r from-[#1cb0f6] to-[#ce82ff] text-white text-[10px] font-black uppercase tracking-wider">
                        PLUS
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        playTokenTap();
                        setOpenDrawer(null);
                        if (onStartMasteryQuiz) onStartMasteryQuiz();
                      }}
                      className="btn-tactile btn-surface w-full py-3 rounded-2xl text-xs sm:text-sm font-black uppercase tracking-wider text-[#1cb0f6]"
                    >
                      {t('TAKE A QUIZ (TEST TOPSHIRISH)', script)}
                    </button>
                  </div>
                </div>
              )}

              {/* 3. STREAK & CALENDAR DRAWER (Matches Screenshot 9157) */}
              {openDrawer === 'streak' && (
                <div className="space-y-4">
                  {/* Top 2-Column Card: Current Streak | Daily Goal */}
                  <div className="rounded-2xl border-2 border-[#e5e5e5] dark:border-[#37464f] grid grid-cols-2 divide-x-2 divide-[#e5e5e5] dark:divide-[#37464f] overflow-hidden">
                    <div className="p-4 flex items-center gap-3">
                      <Flame className="w-9 h-9 text-[#ff9600] fill-[#ff9600] shrink-0" />
                      <div>
                        <div className="text-lg font-black text-[#ff9600] tabular-nums">
                          {streak} {t('kun', script)}
                        </div>
                        <div className="text-xs font-bold text-slate-400">
                          {t('Current streak', script)}
                        </div>
                      </div>
                    </div>

                    <div className="p-4 flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full border-4 border-[#ffc800] flex items-center justify-center text-[10px] font-black text-[#ffc800] shrink-0">
                        XP
                      </div>
                      <div className="min-w-0">
                        <div className="text-base font-black text-[#ffc800] tabular-nums">
                          {dailyXp} / {dailyGoal} XP
                        </div>
                        <div className="text-[11px] font-bold text-slate-400">
                          {t('Daily goal', script)}
                        </div>
                        {onOpenSettingsDailyGoal && (
                          <button
                            type="button"
                            onClick={() => {
                              playTokenTap();
                              setOpenDrawer(null);
                              onOpenSettingsDailyGoal();
                            }}
                            className="text-[11px] font-extrabold text-[#1cb0f6] hover:underline mt-0.5 block"
                          >
                            {t('Edit daily goal', script)}
                          </button>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Interactive Monthly Calendar Card (Matches Screenshot 9157) */}
                  <div className="rounded-2xl border-2 border-[#e5e5e5] dark:border-[#37464f] p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => {
                          playTokenTap();
                          setCalMonthOffset((m) => m - 1);
                        }}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      <span className="text-xs sm:text-sm font-black uppercase tracking-wider text-slate-500 dark:text-slate-300">
                        {t(MONTHS_UZ[displayMonth], script)} {displayYear}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          playTokenTap();
                          setCalMonthOffset((m) => m + 1);
                        }}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </div>

                    <div className="grid grid-cols-7 text-center text-[11px] font-extrabold text-slate-400">
                      <span>S</span>
                      <span>M</span>
                      <span>T</span>
                      <span>W</span>
                      <span>T</span>
                      <span>F</span>
                      <span>S</span>
                    </div>

                    <div className="grid grid-cols-7 gap-y-1.5 text-center text-xs font-extrabold">
                      {calendarCells.map((day, idx) => {
                        if (!day) {
                          return <div key={`empty-${idx}`} className="h-8" />;
                        }
                        const isToday = day === todayDay;
                        const isStreakDay =
                          calMonthOffset === 0 &&
                          day <= todayDay &&
                          day > Math.max(0, todayDay - streak);

                        return (
                          <div
                            key={day}
                            className="flex items-center justify-center h-8"
                          >
                            <span
                              className={`w-8 h-8 rounded-full flex items-center justify-center tabular-nums ${
                                isToday
                                  ? 'bg-[#ff9600] text-white font-black shadow-xs'
                                  : isStreakDay
                                  ? 'bg-[#fff3d1] dark:bg-amber-500/25 text-[#ff9600] font-black'
                                  : 'text-slate-500 dark:text-slate-400'
                              }`}
                            >
                              {day}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* 4. HEARTS DRAWER (Matches Screenshot 9158) */}
              {openDrawer === 'hearts' && (
                <div className="space-y-4">
                  {/* Top Row: 5 Hearts + Gems Counter */}
                  <div className="flex items-center justify-between">
                    <div />
                    <div className="flex items-center gap-1.5">
                      {[1, 2, 3, 4, 5].map((idx) => {
                        const filled = isSuper || idx <= hearts;
                        return (
                          <Heart
                            key={idx}
                            className={`w-6 h-6 ${
                              filled
                                ? 'text-[#ff4b4b] fill-[#ff4b4b]'
                                : 'text-[#e5e5e5] fill-[#e5e5e5] dark:text-slate-700 dark:fill-slate-700'
                            }`}
                          />
                        );
                      })}
                    </div>
                    <div className="flex items-center gap-1 text-[#1cb0f6] font-black text-sm tabular-nums">
                      <Gem className="w-4 h-4 fill-[#1cb0f6]/25 text-[#1cb0f6]" />
                      <span>{gems}</span>
                    </div>
                  </div>

                  <div className="text-center space-y-1">
                    <h3 className="text-lg font-black text-slate-800 dark:text-white">
                      {isSuper
                        ? t('Sizda cheksiz yuraklar faol!', script)
                        : hearts >= 5
                        ? t("Yuraklaringiz to'la (You have full hearts)", script)
                        : t(`${hearts}/5 ta yurak qoldi`, script)}
                    </h3>
                    {!isSuper && hearts < 5 && heartCountdown && (
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-[#ffdfe0] dark:bg-rose-950/60 text-[#ff4b4b] font-mono text-xs font-black tabular-nums">
                        <span>{t('Keyingi yurak:', script)}</span>
                        <span>{heartCountdown}</span>
                      </div>
                    )}
                    <p className="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400">
                      {t('Yangi darslarni boshlash uchun yuraklar kerak boʻladi.', script)}
                    </p>
                  </div>

                  {/* 3 Vertical Action Cards (Matches Screenshot 9158) */}
                  <div className="space-y-2.5">
                    {/* +1 Heart Practice ("Xatolarni mashq qilish (+1 Yurak)") */}
                    <button
                      type="button"
                      onClick={() => {
                        playTokenTap();
                        setOpenDrawer(null);
                        if (onStartPracticeHeart) onStartPracticeHeart();
                      }}
                      className="btn-tactile btn-surface w-full px-4 py-3.5 rounded-2xl flex items-center justify-between gap-2"
                    >
                      <div className="flex items-center gap-3 text-left">
                        <div className="relative shrink-0">
                          <Heart className="w-6 h-6 text-[#ff4b4b] fill-[#ff4b4b]" />
                          <span className="absolute -top-1 -right-2 text-[10px] font-black text-[#ff4b4b]">
                            +1
                          </span>
                        </div>
                        <div>
                          <span className="text-sm sm:text-base font-black text-slate-700 dark:text-slate-200 block">
                            {t('Xatolarni mashq qilish (+1 Yurak)', script)}
                          </span>
                          <span className="text-[11px] font-bold text-slate-400 block">
                            {t('+1 yurak va +10 XP tiklash', script)}
                          </span>
                        </div>
                      </div>
                      <span className="text-xs sm:text-sm font-black uppercase tracking-wider text-[#1cb0f6] shrink-0">
                        {t('PRACTICE', script)}
                      </span>
                    </button>

                    {/* Refill 350 Gems */}
                    <button
                      type="button"
                      disabled={hearts >= 5 || isSuper || gems < 350}
                      onClick={() => {
                        if (hearts >= 5 || isSuper || gems < 350) return;
                        playFanfare();
                        if (onRefillHearts) onRefillHearts(350);
                      }}
                      className={`btn-tactile btn-surface w-full px-4 py-3.5 rounded-2xl flex items-center justify-between ${
                        hearts >= 5 || isSuper
                          ? 'opacity-55 cursor-not-allowed'
                          : ''
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <Heart className="w-6 h-6 text-[#ff4b4b] fill-[#ff4b4b]" />
                        <span className="text-sm sm:text-base font-black text-slate-700 dark:text-slate-200">
                          {t("Refill (To'ldirish)", script)}
                        </span>
                      </div>
                      <div className="flex items-center gap-1 text-[#1cb0f6] font-black text-sm tabular-nums">
                        <Gem className="w-4 h-4 fill-[#1cb0f6]/25 text-[#1cb0f6]" />
                        <span>350</span>
                      </div>
                    </button>

                    {/* Unlimited Free Trial PLUS */}
                    <button
                      type="button"
                      onClick={() => {
                        playTokenTap();
                        setOpenDrawer(null);
                        if (onOpenStore) onOpenStore();
                      }}
                      className="btn-tactile btn-surface w-full px-4 py-3.5 rounded-2xl flex items-center justify-between border-[#1cb0f6]"
                    >
                      <div className="flex items-center gap-3">
                        <div className="relative">
                          <Heart className="w-6 h-6 text-[#1cb0f6] fill-[#1cb0f6]" />
                        </div>
                        <span className="text-sm sm:text-base font-black text-slate-800 dark:text-white">
                          {t('Unlimited (Cheksiz yuraklar)', script)}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-extrabold text-[#1cb0f6]">
                          {t('Free trial', script)}
                        </span>
                        <span className="px-2 py-0.5 rounded-md bg-gradient-to-r from-[#1cb0f6] to-[#ce82ff] text-white text-[10px] font-black uppercase">
                          PLUS
                        </span>
                      </div>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
