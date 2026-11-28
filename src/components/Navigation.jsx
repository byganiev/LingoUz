import React from 'react';
import { BookOpen, Languages, Target } from 'lucide-react';
import { t } from '../data/courses';
import { playTokenTap } from '../utils/audio';

/**
 * Custom Duolingo iOS Tab Bar SVG Icons (Exact match to Screenshots 9138, 9142, 9152, 9153, 9156)
 */
function DuolingoTabIcon({ id, active }) {
  if (id === 'path') {
    // 3-circle skill tree cluster icon (9138)
    return (
      <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0">
        <circle
          cx="13"
          cy="11"
          r="6.5"
          fill={active ? '#1cb0f6' : 'none'}
          stroke={active ? '#1cb0f6' : '#afafaf'}
          strokeWidth="2.2"
        />
        <circle
          cx="21"
          cy="16"
          r="5"
          fill={active ? '#ffc800' : 'none'}
          stroke={active ? '#ffc800' : '#afafaf'}
          strokeWidth="2.2"
        />
        <circle
          cx="14"
          cy="23"
          r="4"
          fill={active ? '#ff4b4b' : 'none'}
          stroke={active ? '#ff4b4b' : '#afafaf'}
          strokeWidth="2.2"
        />
      </svg>
    );
  }

  if (id === 'profile') {
    // Girl avatar outline / purple filled icon (9152)
    return (
      <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0">
        <path
          d="M7 22 C4 22 4 16 7 15 C7 9 11 6 16 6 C21 6 25 9 25 15 C28 16 28 22 25 22"
          fill={active ? '#ce82ff' : 'none'}
          stroke={active ? '#ce82ff' : '#afafaf'}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <circle
          cx="16"
          cy="17"
          r="6.5"
          fill={active ? '#f3e8ff' : 'none'}
          stroke={active ? '#a855f7' : '#afafaf'}
          strokeWidth="2.2"
        />
        <circle cx="14" cy="16.5" r="1.2" fill={active ? '#a855f7' : '#afafaf'} />
        <circle cx="18" cy="16.5" r="1.2" fill={active ? '#a855f7' : '#afafaf'} />
      </svg>
    );
  }

  if (id === 'leagues') {
    // Shield icon (9153)
    return (
      <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0">
        <path
          d="M7 6 H25 V15 C25 22 16 26 16 26 C16 26 7 22 7 15 Z"
          fill={active ? '#ffc800' : 'none'}
          stroke={active ? '#e5b400' : '#afafaf'}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M11 20 L21 10"
          stroke={active ? '#fff' : '#afafaf'}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (id === 'news') {
    // Megaphone icon with red notification dot (9142)
    return (
      <div className="relative inline-flex">
        <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0">
          <path
            d="M6 17 L19 11 V23 L6 17 Z"
            fill={active ? '#ff9600' : 'none'}
            stroke={active ? '#ff9600' : '#afafaf'}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M9 19 L11 25 H14 L12 20"
            fill="none"
            stroke={active ? '#e07900' : '#afafaf'}
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M23 13 L26 11 M23 17 H26 M23 21 L26 23"
            stroke={active ? '#ff4b4b' : '#afafaf'}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
        <span className="w-2.5 h-2.5 rounded-full bg-[#ff4b4b] absolute top-0.5 right-0.5 border border-white dark:border-[#131f24]" />
      </div>
    );
  }

  if (id === 'shop') {
    // Storefront awning icon (9156)
    return (
      <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0">
        <path
          d="M6 13 L8 7 H24 L26 13"
          fill={active ? '#ff4b4b' : 'none'}
          stroke={active ? '#ff4b4b' : '#afafaf'}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M6 13 C6 15.5 11 15.5 11 13 C11 15.5 16 15.5 16 13 C16 15.5 21 15.5 21 13 C21 15.5 26 15.5 26 13"
          fill={active ? '#ffc800' : 'none'}
          stroke={active ? '#ff4b4b' : '#afafaf'}
          strokeWidth="2.2"
        />
        <path
          d="M8 15 V25 H24 V15"
          fill={active ? '#fff3d1' : 'none'}
          stroke={active ? '#ff9600' : '#afafaf'}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <rect
          x="13"
          y="18"
          width="6"
          height="7"
          fill={active ? '#ff9600' : 'none'}
          stroke={active ? '#ff9600' : '#afafaf'}
          strokeWidth="2"
        />
      </svg>
    );
  }

  return null;
}

const PRIMARY_FIVE_TABS = [
  { id: 'path', label: "O'rganish" },
  { id: 'profile', label: 'Profil' },
  { id: 'leagues', label: 'Ligalar' },
  { id: 'news', label: 'Yangiliklar' },
  { id: 'shop', label: "Do'kon" },
];

const EXTRA_STUDY_TABS = [
  { id: 'alphabet', label: 'Alifbo', icon: Languages, color: 'text-[#1cb0f6]' },
  { id: 'stories', label: 'Hikoyalar', icon: BookOpen, color: 'text-[#ff9600]' },
  { id: 'quests', label: 'Vazifalar', icon: Target, color: 'text-[#58cc02]' },
];

/**
 * Authentic Duolingo iOS 5-Tab Bottom Bar + Desktop Left Sidebar
 * Matches Screenshots 9138, 9141, 9142, 9152, 9153, 9156
 */
export default function Navigation({
  activeTab,
  onSelectTab,
  onOpenStore,
  script = 'lat',
  unclaimedQuests = 0,
}) {
  return (
    <>
      {/* Desktop Left Sidebar */}
      <aside
        aria-label={t('Asosiy navigatsiya', script)}
        className="hidden lg:flex flex-col w-64 shrink-0 border-r-2 border-[#e5e5e5] dark:border-[#37464f] bg-white dark:bg-[#131f24] p-4 gap-2 sticky top-[57px] h-[calc(100vh-57px)] justify-between z-20"
      >
        <nav className="space-y-1.5">
          {PRIMARY_FIVE_TABS.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  playTokenTap();
                  onSelectTab(item.id);
                }}
                className={`btn-tactile w-full flex items-center gap-3.5 px-4 py-3 rounded-2xl text-xs uppercase tracking-wider font-extrabold transition-all whitespace-nowrap ${
                  active
                    ? 'ios-card-selected'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5 border-2 border-transparent'
                }`}
              >
                <DuolingoTabIcon id={item.id} active={active} />
                <span>{t(item.label, script)}</span>
              </button>
            );
          })}

          <div className="pt-2 mt-2 border-t-2 border-[#e5e5e5] dark:border-[#37464f] space-y-1.5">
            {EXTRA_STUDY_TABS.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    playTokenTap();
                    onSelectTab(item.id);
                  }}
                  className={`btn-tactile w-full flex items-center justify-between px-4 py-2.5 rounded-2xl text-xs uppercase tracking-wider font-extrabold transition-all whitespace-nowrap ${
                    active
                      ? 'ios-card-selected'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5 border-2 border-transparent'
                  }`}
                >
                  <span className="flex items-center gap-3.5">
                    <Icon className={`w-5 h-5 ${active ? 'text-[#1cb0f6]' : item.color}`} />
                    <span>{t(item.label, script)}</span>
                  </span>
                  {item.id === 'quests' && unclaimedQuests > 0 && (
                    <span className="px-2 py-0.5 text-xs font-extrabold rounded-lg bg-[#ff4b4b] text-white tabular-nums">
                      {unclaimedQuests}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </nav>

        {/* Billing Terminal Quick Card */}
        <div className="p-4 rounded-3xl apple-glass space-y-2.5">
          <div className="text-xs font-black uppercase tracking-wider text-[#1cb0f6]">
            {t('LingoUz Plus / Super', script)}
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-300 leading-relaxed font-medium">
            {t('Click, Payme, Uzum orqali cheksiz yuraklar', script)}
          </p>
          <button
            type="button"
            onClick={() => {
              playTokenTap();
              onOpenStore();
            }}
            className="btn-tactile btn-cyan w-full py-2.5 px-4 rounded-xl text-xs uppercase tracking-wider font-extrabold whitespace-nowrap"
          >
            {t('TRY PLUS', script)}
          </button>
        </div>
      </aside>

      {/* Mobile 5-Tab Duolingo iOS Bottom Bar (Exact Match to Screenshots 9138, 9141, 9142, 9152, 9153, 9156) */}
      <nav
        aria-label={t('Mobil navigatsiya', script)}
        className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white dark:bg-[#131f24] border-t-2 border-[#e5e5e5] dark:border-[#37464f] px-3 pt-2 pb-safe flex items-center justify-around"
      >
        {PRIMARY_FIVE_TABS.map((item) => {
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                playTokenTap();
                onSelectTab(item.id);
              }}
              aria-label={t(item.label, script)}
              className={`p-2 rounded-2xl transition-transform active:scale-95 flex flex-col items-center justify-center ${
                active ? 'bg-[#ddf4ff]/50 dark:bg-white/10' : ''
              }`}
            >
              <DuolingoTabIcon id={item.id} active={active} />
            </button>
          );
        })}
      </nav>
    </>
  );
}
