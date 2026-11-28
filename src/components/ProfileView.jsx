import React, { Suspense, lazy, useState } from 'react';
import {
  ArrowLeft,
  Award,
  BookOpen,
  Check,
  Compass,
  Crown,
  Delete,
  Edit3,
  Flame,
  Gem,
  MapPin,
  Settings,
  Shield,
  Sparkles,
  UserPlus,
  X,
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
import { playFanfare, playSuccess, playTokenTap } from '../utils/audio';

const UZBEK_CITIES = [
  'Toshkent',
  'Samarqand',
  'Buxoro',
  'Fargʻona',
  'Namangan',
  'Andijon',
  'Xiva',
  'Qarshi',
  'Nukus',
];

/**
 * Authentic Duolingo iOS Profile Tab + Top-Right Settings Gear (9152) +
 * Create Profile Wizard ("Time to create a profile!", "How old are you?" keypad 9140, "What is your name?" 9144)
 */
export default function ProfileView({
  profile,
  onUpdateProfile,
  totalXp,
  streak,
  gems,
  isSuper,
  completedNodesCount,
  completedStoriesCount,
  script = 'lat',
  onOpenSettings,
  onOpenAuth,
}) {
  const [editing, setEditing] = useState(false);
  const [nameInput, setNameInput] = useState(profile.name || 'Jasurbek Tursunov');
  const [cityInput, setCityInput] = useState(profile.city || 'Toshkent');

  // Create Profile Wizard State: null | 'prompt' (9137/9152) | 'age' (9140) | 'name' (9144)
  const [wizardStep, setWizardStep] = useState(profile.isGuest ? 'prompt' : null);
  const [ageDigits, setAgeDigits] = useState('21');
  const [wizardName, setWizardName] = useState(profile.name || '');

  const badges = [
    {
      id: 'b-samarkand',
      title: 'Registon Bilimdoni',
      description: 'Ilk darsni muvaffaqiyatli tamomlaganlik uchun',
      Icon: Compass,
      code: '01',
      unlocked: completedNodesCount >= 1,
    },
    {
      id: 'b-streak',
      title: '7 Kunlik Zarbdor',
      description: '7 kun uzluksiz til oʻrganganlik uchun',
      Icon: Flame,
      code: '02',
      unlocked: streak >= 7,
    },
    {
      id: 'b-story',
      title: 'Suhbatdosh',
      description: 'Interaktiv hikoyani tinglab yakunlaganlik uchun',
      Icon: BookOpen,
      code: '03',
      unlocked: completedStoriesCount >= 1,
    },
    {
      id: 'b-super',
      title: 'Super Lingo Aʼzosi',
      description: 'Premium cheksiz yuraklar maqomi sohibi',
      Icon: Crown,
      code: '04',
      unlocked: isSuper,
    },
  ];

  const handleSave = (e) => {
    e.preventDefault();
    if (!nameInput.trim()) return;
    playSuccess();
    onUpdateProfile({
      ...profile,
      name: nameInput.trim(),
      city: cityInput,
      isGuest: false,
    });
    setEditing(false);
  };

  const handleKeypadDigit = (digit) => {
    playTokenTap();
    setAgeDigits((prev) => (prev.length < 2 ? `${prev}${digit}` : prev));
  };

  const handleKeypadBackspace = () => {
    playTokenTap();
    setAgeDigits((prev) => prev.slice(0, -1));
  };

  return (
    <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 py-5 pb-28 lg:pb-12 space-y-6">
      {/* Top iOS Profile Bar with Centered "Profile" Title & Right Blue Gear Icon (Matches Screenshot 9152) */}
      <div className="border-b-2 border-[#e5e5e5] dark:border-[#37464f] pb-3 flex items-center justify-between">
        <div className="w-10" />
        <h1 className="text-lg sm:text-xl font-extrabold text-slate-400 dark:text-slate-300">
          {t('Profil (Profile)', script)}
        </h1>
        <button
          type="button"
          onClick={() => {
            playTokenTap();
            if (onOpenSettings) onOpenSettings();
          }}
          aria-label={t('Sozlamalar (Settings)', script)}
          className="p-2 rounded-xl text-[#1cb0f6] hover:bg-[#ddf4ff]/50 transition-colors"
        >
          <Settings className="w-6 h-6 stroke-[2.2]" />
        </button>
      </div>

      {/* Guest / Create Profile Prompt Card (Matches Screenshot 9152 & 9137) */}
      {wizardStep === 'prompt' && (
        <div className="rounded-3xl bg-white dark:bg-[#1b2b32] border-2 border-[#e5e5e5] dark:border-[#37464f] p-8 text-center space-y-6 animate-pop">
          <div className="w-36 h-36 mx-auto rounded-3xl bg-[#ddf4ff] dark:bg-sky-950/60 flex items-center justify-center">
            <Mascot3D mood="happy" size={120} />
          </div>
          <div className="space-y-2 max-w-md mx-auto">
            <h2 className="text-2xl font-black text-slate-800 dark:text-white">
              {t('Profil yaratish vaqti keldi! (Time to create a profile!)', script)}
            </h2>
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
              {t(
                "Natijalaringizni saqlab qolish va bepul o'rganishni davom ettirish uchun profilingizni yarating.",
                script
              )}
            </p>
          </div>
          <div className="max-w-sm mx-auto space-y-3">
            <button
              type="button"
              onClick={() => {
                playTokenTap();
                if (onOpenAuth) {
                  onOpenAuth('signup');
                } else {
                  setWizardStep('age');
                }
              }}
              className="btn-tactile btn-cyan w-full py-4 rounded-2xl text-sm font-black uppercase tracking-wider"
            >
              {t('PROFIL YARATISH (CREATE A PROFILE)', script)}
            </button>
            <button
              type="button"
              onClick={() => {
                playTokenTap();
                if (onOpenAuth) {
                  onOpenAuth('signin');
                } else {
                  playSuccess();
                  setWizardStep(null);
                  onUpdateProfile({ ...profile, isGuest: false });
                }
              }}
              className="btn-tactile btn-surface w-full py-3.5 rounded-2xl text-sm font-black uppercase tracking-wider text-[#1cb0f6]"
            >
              {t('KIRISH (SIGN IN)', script)}
            </button>
          </div>
        </div>
      )}

      {/* Profile Hero Card */}
      <div className="rounded-3xl apple-glass p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left">
          <div className="apple-glass-well rounded-3xl p-2">
            <Mascot3D mood="happy" size={115} />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-center sm:justify-start gap-2">
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
                {t(profile.name, script)}
              </h2>
              {isSuper && (
                <span className="px-2.5 py-0.5 rounded-lg bg-[#58cc02] text-white text-xs font-black uppercase">
                  SUPER
                </span>
              )}
            </div>
            <p className="text-xs sm:text-sm font-bold text-slate-500 dark:text-slate-300 flex items-center justify-center sm:justify-start gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#58cc02] shrink-0" />
              <span>
                {t(profile.city, script)}, {t("O'zbekiston · LingoUz O'quvchisi", script)}
                {profile.age ? ` · ${profile.age} ${t('yosh', script)}` : ''}
              </span>
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              playTokenTap();
              setEditing((v) => !v);
            }}
            className="btn-tactile btn-surface px-4 py-2.5 rounded-2xl text-xs font-black uppercase tracking-wider flex items-center gap-2 whitespace-nowrap"
          >
            <Edit3 className="w-4 h-4 text-[#58cc02]" />
            <span>{t('Tahrirlash', script)}</span>
          </button>

          {onOpenAuth && (
            <button
              type="button"
              onClick={() => {
                playTokenTap();
                onOpenAuth('signin');
              }}
              className="btn-tactile btn-emerald px-4 py-2.5 rounded-2xl text-xs font-black uppercase tracking-wider flex items-center gap-2 whitespace-nowrap"
            >
              <UserPlus className="w-4 h-4" />
              <span>{t('Kirish / Saqlash', script)}</span>
            </button>
          )}
        </div>
      </div>

      {/* Optional Edit Form */}
      {editing && (
        <form
          onSubmit={handleSave}
          className="rounded-3xl apple-glass-emerald p-6 space-y-4 animate-pop"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="learner-name"
                className="block text-xs font-black text-slate-800 dark:text-slate-200 mb-1.5"
              >
                {t('Ismingiz', script)}
              </label>
              <input
                id="learner-name"
                type="text"
                required
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-[#131f24] border-2 border-[#e5e5e5] dark:border-[#37464f] text-sm font-extrabold text-slate-900 dark:text-white focus:outline-none focus:border-[#58cc02]"
              />
            </div>

            <div>
              <label
                htmlFor="learner-city"
                className="block text-xs font-black text-slate-800 dark:text-slate-200 mb-1.5"
              >
                {t('Hududingiz (Liga uchun)', script)}
              </label>
              <select
                id="learner-city"
                value={cityInput}
                onChange={(e) => setCityInput(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-[#131f24] border-2 border-[#e5e5e5] dark:border-[#37464f] text-sm font-extrabold text-slate-900 dark:text-white focus:outline-none focus:border-[#58cc02]"
              >
                {UZBEK_CITIES.map((c) => (
                  <option
                    key={c}
                    value={c}
                    className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                  >
                    {t(c, script)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex justify-end gap-2">
            <button
              type="submit"
              className="btn-tactile btn-emerald px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider flex items-center gap-1.5"
            >
              <Check className="w-4 h-4" />
              <span>{t('Saqlash', script)}</span>
            </button>
          </div>
        </form>
      )}

      {/* 4-Card KPI Statistics Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-5 rounded-3xl apple-glass space-y-1">
          <div className="flex items-center gap-2 text-[#ff9600] text-xs font-black uppercase tracking-wider">
            <Flame className="w-4 h-4 fill-[#ff9600]" />
            <span>{t('Kunlik Zarb', script)}</span>
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white tabular-nums">
            {streak} {t('kun', script)}
          </div>
        </div>

        <div className="p-5 rounded-3xl apple-glass space-y-1">
          <div className="flex items-center gap-2 text-[#58cc02] text-xs font-black uppercase tracking-wider">
            <Sparkles className="w-4 h-4" />
            <span>{t('Jami Tajriba', script)}</span>
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white tabular-nums">
            {totalXp} XP
          </div>
        </div>

        <div className="p-5 rounded-3xl apple-glass space-y-1">
          <div className="flex items-center gap-2 text-[#1cb0f6] text-xs font-black uppercase tracking-wider">
            <Gem className="w-4 h-4" />
            <span>{t('Olmoslar', script)}</span>
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white tabular-nums">
            {gems}
          </div>
        </div>

        <div className="p-5 rounded-3xl apple-glass space-y-1">
          <div className="flex items-center gap-2 text-[#ff9600] text-xs font-black uppercase tracking-wider">
            <Shield className="w-4 h-4" />
            <span>{t('Joriy Liga', script)}</span>
          </div>
          <div className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <span className="text-xs font-mono font-black px-2 py-0.5 rounded-md bg-[#fff7d6] dark:bg-amber-400/20 text-[#b46900] dark:text-amber-300 border border-[#ffc800]">
              III
            </span>
            <span>{t('Oltin Ligasi', script)}</span>
          </div>
        </div>
      </div>

      {/* Milestone Badges */}
      <div className="rounded-3xl apple-glass p-6 space-y-4">
        <div className="flex items-center gap-2">
          <Award className="w-5 h-5 text-[#ff9600]" />
          <h2 className="text-lg font-black text-slate-900 dark:text-white">
            {t('Erishilgan Unvonlar va Nishonlar', script)}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {badges.map((badge) => {
            const BadgeIcon = badge.Icon;
            return (
              <div
                key={badge.id}
                className={`p-4 rounded-2xl flex items-center gap-4 ${
                  badge.unlocked ? 'apple-glass-emerald' : 'apple-glass-well opacity-65'
                }`}
              >
                <div className="w-14 h-14 rounded-2xl bg-white dark:bg-[#131f24] border-2 border-[#e5e5e5] dark:border-[#37464f] flex flex-col items-center justify-center shrink-0 text-[#58cc02]">
                  <BadgeIcon className="w-5 h-5" />
                  <span className="text-[10px] font-mono font-black text-slate-400 mt-0.5">
                    {badge.code}
                  </span>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-black text-slate-900 dark:text-white">
                      {t(badge.title, script)}
                    </h3>
                    {badge.unlocked && (
                      <span className="text-xs font-black text-[#58cc02]">✓</span>
                    )}
                  </div>
                  <p className="text-xs font-bold text-slate-600 dark:text-slate-300 mt-0.5">
                    {t(badge.description, script)}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* =====================================================================
          CREATE PROFILE MODAL FLOW: AGE KEYPAD (9140) & NAME INPUT (9144)
         ===================================================================== */}
      {(wizardStep === 'age' || wizardStep === 'name') && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-white dark:bg-[#131f24] flex flex-col justify-between animate-pop"
        >
          {/* Top Bar */}
          <div className="max-w-md mx-auto w-full px-4 pt-5 flex items-center justify-between">
            <button
              type="button"
              onClick={() => {
                playTokenTap();
                if (wizardStep === 'name') {
                  setWizardStep('age');
                } else {
                  setWizardStep(null);
                }
              }}
              className="p-2 rounded-xl text-slate-400 hover:text-slate-700"
            >
              {wizardStep === 'name' ? (
                <ArrowLeft className="w-6 h-6" />
              ) : (
                <X className="w-6 h-6" />
              )}
            </button>
            <div />
          </div>

          {wizardStep === 'age' ? (
            /* STEP 1: HOW OLD ARE YOU? + NUMERIC KEYPAD (Matches Screenshot 9140) */
            <>
              <div className="max-w-md mx-auto w-full px-6 space-y-6 my-auto">
                <h2 className="text-2xl sm:text-3xl font-black text-slate-800 dark:text-white text-center">
                  {t('Yoshingiz nechada? (How old are you?)', script)}
                </h2>

                <div className="relative">
                  <input
                    type="text"
                    readOnly
                    value={ageDigits}
                    placeholder={t('Yosh (Age)', script)}
                    className="w-full px-4 py-4 rounded-2xl bg-[#f7f7f7] dark:bg-[#1b2b32] border-2 border-[#e5e5e5] dark:border-[#37464f] text-lg font-black text-slate-800 dark:text-white focus:outline-none"
                  />
                </div>

                <button
                  type="button"
                  disabled={!ageDigits}
                  onClick={() => {
                    playTokenTap();
                    setWizardStep('name');
                  }}
                  className={`btn-tactile w-full py-4 rounded-2xl text-sm font-black uppercase tracking-wider ${
                    ageDigits
                      ? 'btn-cyan'
                      : 'bg-[#e5e5e5] text-slate-400 border-2 border-[#e5e5e5] cursor-not-allowed'
                  }`}
                >
                  {t('DAVOM ETISH (CONTINUE)', script)}
                </button>
              </div>

              {/* iOS Numeric Keypad (Matches Screenshot 9140) */}
              <div className="bg-[#d1d5db] dark:bg-slate-800 p-2 pb-6">
                <div className="max-w-md mx-auto grid grid-cols-3 gap-2">
                  {[
                    { num: '1', sub: '' },
                    { num: '2', sub: 'ABC' },
                    { num: '3', sub: 'DEF' },
                    { num: '4', sub: 'GHI' },
                    { num: '5', sub: 'JKL' },
                    { num: '6', sub: 'MNO' },
                    { num: '7', sub: 'PQRS' },
                    { num: '8', sub: 'TUV' },
                    { num: '9', sub: 'WXYZ' },
                  ].map((key) => (
                    <button
                      key={key.num}
                      type="button"
                      onClick={() => handleKeypadDigit(key.num)}
                      className="bg-white dark:bg-slate-700 rounded-xl py-2.5 shadow-xs flex flex-col items-center justify-center active:bg-slate-200"
                    >
                      <span className="text-xl font-bold text-slate-900 dark:text-white leading-none">
                        {key.num}
                      </span>
                      <span className="text-[9px] font-extrabold tracking-widest text-slate-400 h-3">
                        {key.sub}
                      </span>
                    </button>
                  ))}
                  <div />
                  <button
                    type="button"
                    onClick={() => handleKeypadDigit('0')}
                    className="bg-white dark:bg-slate-700 rounded-xl py-3 shadow-xs flex items-center justify-center text-xl font-bold text-slate-900 dark:text-white active:bg-slate-200"
                  >
                    0
                  </button>
                  <button
                    type="button"
                    onClick={handleKeypadBackspace}
                    aria-label="Backspace"
                    className="rounded-xl py-3 flex items-center justify-center text-slate-700 dark:text-slate-200 active:bg-slate-300"
                  >
                    <Delete className="w-6 h-6" />
                  </button>
                </div>
              </div>
            </>
          ) : (
            /* STEP 2: WHAT IS YOUR NAME? (Matches Screenshot 9144) */
            <div className="max-w-md mx-auto w-full px-6 space-y-6 my-auto">
              <h2 className="text-2xl sm:text-3xl font-black text-slate-800 dark:text-white text-center">
                {t('Ismingiz nima? (What is your name?)', script)}
              </h2>

              <div className="relative">
                <input
                  type="text"
                  value={wizardName}
                  onChange={(e) => setWizardName(e.target.value)}
                  placeholder={t('Ismingiz', script)}
                  className="w-full px-4 py-4 rounded-2xl bg-[#f7f7f7] dark:bg-[#1b2b32] border-2 border-[#e5e5e5] dark:border-[#37464f] text-lg font-black text-slate-800 dark:text-white focus:outline-none focus:border-[#1cb0f6]"
                />
                {wizardName && (
                  <button
                    type="button"
                    onClick={() => setWizardName('')}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-slate-300 dark:bg-slate-600 text-white flex items-center justify-center text-xs font-black"
                  >
                    ✕
                  </button>
                )}
              </div>

              <button
                type="button"
                disabled={!wizardName.trim()}
                onClick={() => {
                  playFanfare();
                  onUpdateProfile({
                    ...profile,
                    name: wizardName.trim(),
                    age: Number(ageDigits) || 21,
                    isGuest: false,
                  });
                  setNameInput(wizardName.trim());
                  setWizardStep(null);
                }}
                className={`btn-tactile w-full py-4 rounded-2xl text-sm font-black uppercase tracking-wider ${
                  wizardName.trim()
                    ? 'btn-cyan'
                    : 'bg-[#e5e5e5] text-slate-400 border-2 border-[#e5e5e5] cursor-not-allowed'
                }`}
              >
                {t('DAVOM ETISH (CONTINUE)', script)}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
