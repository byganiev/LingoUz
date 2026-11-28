import React, { Suspense, lazy, useState } from 'react';
import { ArrowLeft, Check, Download, Mail, Smartphone } from 'lucide-react';
import { MascotFallback } from './Mascot';
import { t } from '../data/courses';
import { playSuccess, playTokenTap } from '../utils/audio';
import { usePWAInstall } from '../utils/pwa';

const LazyMascot3D = lazy(() => import('./Mascot3D'));

function Mascot3D({ mood = 'idle', size = 136, onClick = undefined }) {
  return (
    <Suspense fallback={<MascotFallback mood={mood} size={size} onClick={onClick} />}>
      <LazyMascot3D mood={mood} size={size} onClick={onClick} />
    </Suspense>
  );
}

const DAILY_GOAL_LEVELS = [
  { id: 'casual', label: 'Casual (Yengil)', minutes: '5 min / day', xp: 10 },
  { id: 'regular', label: 'Regular (Odatiy)', minutes: '10 min / day', xp: 20 },
  { id: 'serious', label: 'Serious (Jiddiy)', minutes: '15 min / day', xp: 30 },
  { id: 'intense', label: 'Intense (Intensiv)', minutes: '20 min / day', xp: 50 },
];

/**
 * Duolingo iOS Custom Blue Switch Toggle (Matches Screenshot 9154)
 */
function DuolingoSwitch({ checked, onChange, label }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => {
        playTokenTap();
        onChange(!checked);
      }}
      className={`relative w-14 h-8 rounded-xl transition-colors flex items-center p-0.5 ${
        checked ? 'bg-[#1cb0f6]' : 'bg-[#e5e5e5] dark:bg-[#37464f]'
      }`}
    >
      <span
        className={`w-7 h-7 rounded-lg bg-white border-2 transition-transform ${
          checked
            ? 'translate-x-6 border-[#1cb0f6]'
            : 'translate-x-0 border-[#afafaf] dark:border-slate-500'
        }`}
      />
    </button>
  );
}

/**
 * Authentic Duolingo iOS Settings Modal + Progress Sharing (9124) + Edit Daily Goal (9121)
 * Matches Screenshots 9154, 9143, 9124, 9121
 */
export default function SettingsModal({
  script = 'lat',
  soundEnabled = true,
  onToggleSound,
  dailyGoal = 20,
  onChangeDailyGoal,
  previewAllUnits = false,
  onTogglePreviewAllUnits,
  onOpenStore,
  onOpenAuth,
  onSignOut,
  onClose,
}) {
  // 'main' | 'progress_sharing' | 'daily_goal' | 'feedback_sent'
  const [subView, setSubView] = useState('main');
  const { isInstallable, isInstalled, isIOS, triggerInstall } = usePWAInstall();
  const [showInstallTip, setShowInstallTip] = useState(false);

  // General Toggles (Matches Screenshot 9154)
  const [hapticFeedback, setHapticFeedback] = useState(true);
  const [motivationalMessages, setMotivationalMessages] = useState(true);
  const [speakingExercises, setSpeakingExercises] = useState(true);
  const [listeningExercises, setListeningExercises] = useState(true);

  // Notifications Matrix (Matches Screenshot 9143)
  const [notifPracticePhone, setNotifPracticePhone] = useState(true);
  const [notifPracticeEmail, setNotifPracticeEmail] = useState(true);
  const [notifLeaderboardPhone, setNotifLeaderboardPhone] = useState(true);
  const [reminderTime, setReminderTime] = useState('1:00 PM');

  // Privacy Toggle (Matches Screenshot 9143)
  const [personalizedAds, setPersonalizedAds] = useState(false);

  // Progress Sharing Classroom Code (Matches Screenshot 9124)
  const [classroomCode, setClassroomCode] = useState('');
  const [joinedClassroom, setJoinedClassroom] = useState('');

  // =========================================================================
  // SUB-VIEW 1: PROGRESS SHARING / DUOLINGO FOR SCHOOLS (Screenshot 9124)
  // =========================================================================
  if (subView === 'progress_sharing') {
    return (
      <div
        role="dialog"
        aria-modal="true"
        className="fixed inset-0 z-50 bg-white dark:bg-[#131f24] flex flex-col overflow-y-auto animate-pop"
      >
        {/* Top Blue Header with Classroom Desks Illustration (Matches Screenshot 9124) */}
        <div className="bg-[#1cb0f6] text-white pt-4 pb-8 px-4 relative overflow-hidden">
          <div className="max-w-lg mx-auto flex items-center justify-between">
            <button
              type="button"
              onClick={() => {
                playTokenTap();
                setSubView('main');
              }}
              className="p-2 rounded-xl text-white/90 hover:bg-white/10"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
            <h2 className="text-lg font-extrabold tracking-tight">
              {t('Natijalarni ulashish (Progress Sharing)', script)}
            </h2>
            <div className="w-10" />
          </div>

          {/* Isometric Student Desks SVG Illustration matching 9124 */}
          <div className="max-w-xs mx-auto mt-6 flex justify-center">
            <svg viewBox="0 0 260 120" className="w-60 h-28">
              {/* Desk 1 */}
              <g transform="translate(20, 35)">
                <polygon points="30,0 60,15 30,30 0,15" fill="#bae6fd" />
                <polygon points="0,15 30,30 30,60 0,45" fill="#38bdf8" />
                <polygon points="30,30 60,15 60,45 30,60" fill="#0284c7" />
              </g>
              {/* Desk 2 (Center) */}
              <g transform="translate(95, 15)">
                <polygon points="35,0 70,18 35,36 0,18" fill="#e0f2fe" />
                <polygon points="0,18 35,36 35,72 0,54" fill="#7dd3fc" />
                <polygon points="35,36 70,18 70,54 35,72" fill="#0369a1" />
              </g>
              {/* Desk 3 */}
              <g transform="translate(175, 40)">
                <polygon points="30,0 60,15 30,30 0,15" fill="#bae6fd" />
                <polygon points="0,15 30,30 30,60 0,45" fill="#38bdf8" />
                <polygon points="30,30 60,15 60,45 30,60" fill="#0284c7" />
              </g>
            </svg>
          </div>
        </div>

        {/* Classroom Code Form */}
        <div className="max-w-lg mx-auto w-full px-6 py-6 space-y-6 flex-1">
          <div className="space-y-2">
            <label className="block text-base font-black text-slate-800 dark:text-white">
              {t('Sinf kodi (Classroom Code)', script)}
            </label>
            <input
              type="text"
              value={classroomCode}
              onChange={(e) => setClassroomCode(e.target.value.toUpperCase())}
              placeholder="Ex: QWERTY"
              className="w-full px-4 py-3.5 rounded-2xl bg-[#f7f7f7] dark:bg-[#1b2b32] border-2 border-[#e5e5e5] dark:border-[#37464f] text-base font-extrabold text-slate-800 dark:text-white focus:outline-none focus:border-[#1cb0f6]"
            />
          </div>

          {joinedClassroom && (
            <div className="p-4 rounded-2xl bg-[#d7ffb8] text-[#2b5900] border-2 border-[#58cc02] text-sm font-extrabold flex items-center gap-2">
              <Check className="w-5 h-5 shrink-0" />
              <span>
                {t(`Siz "${joinedClassroom}" sinfiga muvaffaqiyatli ulandingiz!`, script)}
              </span>
            </div>
          )}

          <button
            type="button"
            disabled={!classroomCode.trim()}
            onClick={() => {
              playSuccess();
              setJoinedClassroom(classroomCode.trim());
            }}
            className={`btn-tactile w-full py-3.5 rounded-2xl text-sm font-extrabold uppercase tracking-wider ${
              classroomCode.trim()
                ? 'btn-cyan'
                : 'bg-[#e5e5e5] dark:bg-[#37464f] text-slate-400 border-2 border-[#e5e5e5] dark:border-[#37464f] cursor-not-allowed'
            }`}
          >
            {t("SINFGA QO'SHILISH (JOIN CLASS)", script)}
          </button>

          <div className="text-center space-y-3 pt-4">
            <h3 className="text-lg font-black text-slate-800 dark:text-white">
              {t("O'qituvchimisiz? LingoUz for Schools bilan tanishing!", script)}
            </h3>
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400 leading-relaxed max-w-md mx-auto">
              {t(
                "Sinfingizdagi barcha o'quvchilarning kunlik XP natijalarini kuzatib boring va uyga vazifalar bering — bepul boshqaruv paneli.",
                script
              )}
            </p>
            <p className="text-sm font-extrabold text-[#1cb0f6]">schools.lingouz.uz</p>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // SUB-VIEW 2: EDIT DAILY GOAL (Screenshot 9121)
  // =========================================================================
  if (subView === 'daily_goal') {
    return (
      <div
        role="dialog"
        aria-modal="true"
        className="fixed inset-0 z-50 bg-white dark:bg-[#131f24] flex flex-col justify-between p-6 overflow-y-auto animate-pop"
      >
        <div className="max-w-lg mx-auto w-full flex items-center justify-between border-b-2 border-[#e5e5e5] dark:border-[#37464f] pb-3">
          <button
            type="button"
            onClick={() => {
              playTokenTap();
              setSubView('main');
            }}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-white"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h2 className="text-xl font-black text-slate-800 dark:text-white">
            {t('Kunlik maqsadni tanlang (Pick a goal)', script)}
          </h2>
          <div className="w-10" />
        </div>

        <div className="max-w-lg mx-auto w-full space-y-6 my-auto py-6">
          {/* Grouped Goal Table (Matches Screenshot 9121) */}
          <div className="rounded-2xl border-2 border-[#e5e5e5] dark:border-[#37464f] overflow-hidden divide-y-2 divide-[#e5e5e5] dark:divide-[#37464f]">
            {DAILY_GOAL_LEVELS.map((lvl) => {
              const selected = dailyGoal === lvl.xp;
              return (
                <button
                  key={lvl.id}
                  type="button"
                  onClick={() => {
                    playTokenTap();
                    if (onChangeDailyGoal) onChangeDailyGoal(lvl.xp);
                  }}
                  className={`w-full px-5 py-4 flex items-center justify-between transition-colors ${
                    selected
                      ? 'bg-[#ddf4ff] dark:bg-sky-950/60 text-[#1cb0f6]'
                      : 'bg-white dark:bg-[#1b2b32] text-slate-800 dark:text-white hover:bg-slate-50'
                  }`}
                >
                  <span className="text-base font-black">{t(lvl.label, script)}</span>
                  <span
                    className={`text-sm font-bold ${
                      selected ? 'text-[#1cb0f6]' : 'text-slate-400'
                    }`}
                  >
                    {lvl.minutes} ({lvl.xp} XP)
                  </span>
                </button>
              );
            })}
          </div>

          {/* Mascot with Speech Bubble (Matches Screenshot 9121) */}
          <div className="flex items-center gap-4 pt-2">
            <div className="shrink-0">
              <Mascot3D mood="happy" size={104} />
            </div>
            <div className="relative ios-speech-bubble px-4 py-3.5 text-sm font-bold text-slate-700 dark:text-slate-200">
              {t('Kunlik maqsadni istalgan vaqtda oʻzgartirishingiz mumkin!', script)}
            </div>
          </div>
        </div>

        <div className="max-w-lg mx-auto w-full">
          <button
            type="button"
            onClick={() => {
              playSuccess();
              setSubView('main');
            }}
            className="btn-tactile btn-emerald w-full py-4 rounded-2xl text-sm font-extrabold uppercase tracking-wider"
          >
            {t('SAQLASH (CONTINUE)', script)}
          </button>
        </div>
      </div>
    );
  }

  // =========================================================================
  // MAIN SETTINGS VIEW (Matches Screenshots 9154 & 9143)
  // =========================================================================
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t('Sozlamalar', script)}
      className="fixed inset-0 z-50 bg-white dark:bg-[#131f24] flex flex-col overflow-y-auto animate-pop"
    >
      {/* Top Bar: Settings + DONE (Matches Screenshot 9154) */}
      <header className="sticky top-0 z-20 bg-white/95 dark:bg-[#131f24]/95 backdrop-blur-xs border-b-2 border-[#e5e5e5] dark:border-[#37464f] px-4 py-3.5">
        <div className="max-w-lg mx-auto flex items-center justify-between">
          <div className="w-14" />
          <h1 className="text-lg font-extrabold text-slate-400 dark:text-slate-300">
            {t('Sozlamalar (Settings)', script)}
          </h1>
          <button
            type="button"
            onClick={() => {
              playTokenTap();
              onClose();
            }}
            className="text-sm font-black uppercase tracking-wider text-[#1cb0f6] hover:opacity-80"
          >
            {t('TAYYOR (DONE)', script)}
          </button>
        </div>
      </header>

      <div className="max-w-lg mx-auto w-full px-4 py-6 pb-16 space-y-7">
        {/* Install App (PWA) Banner / Action Card */}
        {!isInstalled && (
          <div className="rounded-2xl border-2 border-[#58cc02] bg-[#d7ffb8]/55 dark:bg-emerald-950/40 p-4 space-y-3">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-[#58cc02] border-b-[3px] border-[#46a302] flex items-center justify-center text-white shrink-0">
                  <Download className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-black text-slate-800 dark:text-white">
                    {t("Ilovani o'rnatish (Install App)", script)}
                  </div>
                  <div className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                    {t("Telefon asosiy ekraniga qo'shing va oflayn o'qing", script)}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={async () => {
                  playTokenTap();
                  if (isInstallable) {
                    const installed = await triggerInstall();
                    if (installed) playSuccess();
                  } else {
                    setShowInstallTip((v) => !v);
                  }
                }}
                className="btn-tactile btn-emerald px-4 py-2.5 rounded-xl text-xs font-extrabold uppercase tracking-wider shrink-0"
              >
                {t("O'RNATISH", script)}
              </button>
            </div>

            {showInstallTip && (
              <div className="p-3 rounded-xl bg-white/90 dark:bg-[#131f24] border border-[#58cc02]/40 text-xs font-bold text-slate-700 dark:text-slate-200 leading-relaxed">
                {isIOS
                  ? t(
                      "Safari brauzerida pastki 'Ulashish' (Share) tugmasini bosing va 'Asosiy ekranga qo'shish' (Add to Home Screen) bandini tanlang.",
                      script
                    )
                  : t(
                      "Brauzer menyusidan 'Ilovani o'rnatish' (Install App / Add to Home Screen) tugmasini tanlab, LingoUz ilovasini o'rnating.",
                      script
                    )}
              </div>
            )}
          </div>
        )}

        {/* 5 Full-Width Tactile Action Buttons (Matches Screenshot 9154) */}
        <div className="space-y-3">
          <button
            type="button"
            onClick={() => {
              playTokenTap();
              setSubView('progress_sharing');
            }}
            className="btn-tactile btn-surface w-full py-3.5 rounded-2xl text-sm font-black uppercase tracking-wider text-[#1cb0f6]"
          >
            {t('PROGRESS SHARING (SINF KODI)', script)}
          </button>

          <button
            type="button"
            onClick={() => {
              playTokenTap();
              setSubView('daily_goal');
            }}
            className="btn-tactile btn-surface w-full py-3.5 rounded-2xl text-sm font-black uppercase tracking-wider text-[#1cb0f6]"
          >
            {t(`EDIT DAILY GOAL (${dailyGoal} XP)`, script)}
          </button>

          <button
            type="button"
            onClick={() => {
              playTokenTap();
              setSubView('feedback_sent');
            }}
            className="btn-tactile btn-surface w-full py-3.5 rounded-2xl text-sm font-black uppercase tracking-wider text-[#1cb0f6]"
          >
            {t('HELP CENTER (YORDAM MARKAZI)', script)}
          </button>

          <button
            type="button"
            onClick={() => {
              playTokenTap();
              setSubView('feedback_sent');
            }}
            className="btn-tactile btn-surface w-full py-3.5 rounded-2xl text-sm font-black uppercase tracking-wider text-[#1cb0f6]"
          >
            {t('FEEDBACK (FIKR BILDIRISH)', script)}
          </button>

          {onOpenAuth && (
            <button
              type="button"
              onClick={() => {
                playTokenTap();
                onClose();
                onOpenAuth('signin');
              }}
              className="btn-tactile btn-surface w-full py-3.5 rounded-2xl text-sm font-black uppercase tracking-wider text-[#58cc02]"
            >
              {t('KIRISH / BULUTDA SAQLASH (SIGN IN)', script)}
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              playTokenTap();
              if (onSignOut) onSignOut();
              onClose();
            }}
            className="btn-tactile btn-surface w-full py-3.5 rounded-2xl text-sm font-black uppercase tracking-wider text-[#1cb0f6]"
          >
            {t('SIGN OUT (CHIQISH)', script)}
          </button>
        </div>

        {subView === 'feedback_sent' && (
          <div className="p-4 rounded-2xl bg-[#d7ffb8] text-[#2b5900] border-2 border-[#58cc02] text-xs font-extrabold flex items-center justify-between">
            <span>
              {t("Murojaatingiz qabul qilindi! Qo'llab-quvvatlash xizmati: support@lingouz.uz", script)}
            </span>
            <button
              type="button"
              onClick={() => setSubView('main')}
              className="underline ml-2 font-black"
            >
              OK
            </button>
          </div>
        )}

        {/* General Section (Matches Screenshot 9154) */}
        <section className="space-y-3">
          <h2 className="text-xl font-black text-slate-800 dark:text-white">
            {t('Umumiy (General)', script)}
          </h2>
          <div className="rounded-2xl border-2 border-[#e5e5e5] dark:border-[#37464f] bg-white dark:bg-[#1b2b32] divide-y-2 divide-[#e5e5e5] dark:divide-[#37464f] overflow-hidden">
            <div className="px-4 py-3.5 flex items-center justify-between">
              <span className="text-base font-bold text-slate-700 dark:text-slate-200">
                {t('Ovoz effektlari (Sound effects)', script)}
              </span>
              <DuolingoSwitch
                checked={soundEnabled}
                onChange={() => onToggleSound && onToggleSound()}
                label="Sound effects"
              />
            </div>

            <div className="px-4 py-3.5 flex items-center justify-between">
              <span className="text-base font-bold text-slate-700 dark:text-slate-200">
                {t('Tebranish (Haptic feedback)', script)}
              </span>
              <DuolingoSwitch
                checked={hapticFeedback}
                onChange={setHapticFeedback}
                label="Haptic feedback"
              />
            </div>

            <div className="px-4 py-3.5 flex items-center justify-between">
              <span className="text-base font-bold text-slate-700 dark:text-slate-200">
                {t('Motivatsion xabarlar (Motivational messages)', script)}
              </span>
              <DuolingoSwitch
                checked={motivationalMessages}
                onChange={setMotivationalMessages}
                label="Motivational messages"
              />
            </div>

            <div className="px-4 py-3.5 flex items-center justify-between">
              <span className="text-base font-bold text-slate-700 dark:text-slate-200">
                {t('Gapirish mashqlari (Speaking exercises)', script)}
              </span>
              <DuolingoSwitch
                checked={speakingExercises}
                onChange={setSpeakingExercises}
                label="Speaking exercises"
              />
            </div>

            <div className="px-4 py-3.5 flex items-center justify-between">
              <span className="text-base font-bold text-slate-700 dark:text-slate-200">
                {t('Tinglash mashqlari (Listening exercises)', script)}
              </span>
              <DuolingoSwitch
                checked={listeningExercises}
                onChange={setListeningExercises}
                label="Listening exercises"
              />
            </div>

            <div className="px-4 py-3.5 flex items-center justify-between bg-[#ddf4ff]/30 dark:bg-sky-950/30">
              <div>
                <span className="text-base font-bold text-slate-800 dark:text-white block">
                  {t('Dev / Preview All Units (Barcha boʻlimlarni ochish)', script)}
                </span>
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {t(
                    'Test rejimi: istalgan dars va Boss Checkpoint sinovini darhol ochadi',
                    script
                  )}
                </span>
              </div>
              <DuolingoSwitch
                checked={Boolean(previewAllUnits)}
                onChange={() => onTogglePreviewAllUnits && onTogglePreviewAllUnits()}
                label="Dev / Preview All Units"
              />
            </div>
          </div>
        </section>

        {/* Duolingo Plus / Super Section (Matches Screenshot 9154) */}
        <section className="space-y-3">
          <h2 className="text-xl font-black text-slate-800 dark:text-white">
            {t('LingoUz Plus / Super', script)}
          </h2>
          <div className="rounded-2xl border-2 border-[#e5e5e5] dark:border-[#37464f] bg-white dark:bg-[#1b2b32] p-4 flex items-center justify-between gap-3">
            <div>
              <div className="text-sm font-black text-slate-800 dark:text-white">
                {t('Cheksiz yuraklar va reklamasiz taʼlim', script)}
              </div>
              <div className="text-xs font-medium text-slate-500">
                {t('Click, Payme, Uzum Pay orqali 7 kun bepul', script)}
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                playTokenTap();
                onClose();
                if (onOpenStore) onOpenStore();
              }}
              className="btn-tactile btn-cyan px-4 py-2.5 rounded-xl text-xs font-extrabold uppercase tracking-wider shrink-0"
            >
              {t('TRY PLUS', script)}
            </button>
          </div>
        </section>

        {/* Notifications Section (Matches Screenshot 9143) */}
        <section className="space-y-3">
          <h2 className="text-xl font-black text-slate-800 dark:text-white">
            {t('Bildirishnomalar (Notifications)', script)}
          </h2>
          <div className="rounded-2xl border-2 border-[#e5e5e5] dark:border-[#37464f] bg-white dark:bg-[#1b2b32] divide-y-2 divide-[#e5e5e5] dark:divide-[#37464f] overflow-hidden">
            {/* Practice reminder row with Phone & Email icon buttons */}
            <div className="px-4 py-3.5 flex items-center justify-between gap-3">
              <span className="text-base font-bold text-slate-700 dark:text-slate-200">
                {t('Mashq eslatmasi (Practice reminder)', script)}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    playTokenTap();
                    setNotifPracticePhone((v) => !v);
                  }}
                  aria-label="Phone notification"
                  className={`w-10 h-10 rounded-xl border-2 flex items-center justify-center transition-colors ${
                    notifPracticePhone
                      ? 'border-[#1cb0f6] text-[#1cb0f6] bg-[#ddf4ff]/40'
                      : 'border-[#e5e5e5] text-slate-300'
                  }`}
                >
                  <Smartphone className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playTokenTap();
                    setNotifPracticeEmail((v) => !v);
                  }}
                  aria-label="Email notification"
                  className={`w-10 h-10 rounded-xl border-2 flex items-center justify-center transition-colors ${
                    notifPracticeEmail
                      ? 'border-[#1cb0f6] text-[#1cb0f6] bg-[#ddf4ff]/40'
                      : 'border-[#e5e5e5] text-slate-300'
                  }`}
                >
                  <Mail className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Reminder time */}
            <div className="px-4 py-3.5 flex items-center justify-between">
              <span className="text-base font-bold text-slate-700 dark:text-slate-200">
                {t('Eslatma vaqti (Reminder time)', script)}
              </span>
              <select
                value={reminderTime}
                onChange={(e) => {
                  playTokenTap();
                  setReminderTime(e.target.value);
                }}
                className="text-base font-black text-[#1cb0f6] bg-transparent focus:outline-none cursor-pointer"
              >
                <option value="8:00 AM">8:00 AM</option>
                <option value="1:00 PM">1:00 PM</option>
                <option value="6:00 PM">6:00 PM</option>
                <option value="8:00 PM">8:00 PM</option>
                <option value="9:00 PM">9:00 PM</option>
              </select>
            </div>

            {/* Leaderboards */}
            <div className="px-4 py-3.5 flex items-center justify-between gap-3">
              <span className="text-base font-bold text-slate-700 dark:text-slate-200">
                {t('Ligalar (Leaderboards)', script)}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    playTokenTap();
                    setNotifLeaderboardPhone((v) => !v);
                  }}
                  aria-label="Leaderboard phone notification"
                  className={`w-10 h-10 rounded-xl border-2 flex items-center justify-center transition-colors ${
                    notifLeaderboardPhone
                      ? 'border-[#1cb0f6] text-[#1cb0f6] bg-[#ddf4ff]/40'
                      : 'border-[#e5e5e5] text-slate-300'
                  }`}
                >
                  <Smartphone className="w-5 h-5" />
                </button>
                <div className="w-10 h-10 flex items-center justify-center text-slate-300 font-bold">
                  —
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Privacy Section (Matches Screenshot 9143) */}
        <section className="space-y-3">
          <h2 className="text-xl font-black text-slate-800 dark:text-white">
            {t('Maxfiylik (Privacy)', script)}
          </h2>
          <div className="rounded-2xl border-2 border-[#e5e5e5] dark:border-[#37464f] bg-white dark:bg-[#1b2b32] px-4 py-3.5 flex items-center justify-between gap-4">
            <span className="text-base font-bold text-slate-700 dark:text-slate-200 leading-snug">
              {t('Moslashtirilgan reklamalar (Allow personalized ads)', script)}
            </span>
            <DuolingoSwitch
              checked={personalizedAds}
              onChange={setPersonalizedAds}
              label="Allow personalized ads"
            />
          </div>
        </section>
      </div>
    </div>
  );
}
