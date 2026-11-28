import React from 'react';
import {
  BookOpen,
  CheckCircle2,
  Compass,
  Gem,
  Gift,
  Sparkles,
  Target,
  Zap,
} from 'lucide-react';
import { t } from '../data/courses';
import { playFanfare } from '../utils/audio';

/**
 * iOS Duolingo-Style Daily Quests & Milestone Tracker View
 */
export default function QuestsView({
  dailyXp = 0,
  lessonsCompletedCount = 0,
  storiesCompletedCount = 0,
  claimedQuestIds = [],
  onClaimQuest,
  script = 'lat',
}) {
  const quests = [
    {
      id: 'q-xp-30',
      title: '30 XP Jamgʻaring',
      description: "Istalgan dars yoki alifbo mashqini bajarib 30 XP yig'ing.",
      progress: Math.min(30, dailyXp),
      target: 30,
      gemReward: 25,
      icon: Zap,
      iconColor: 'text-[#ff9600]',
    },
    {
      id: 'q-lesson-1',
      title: '1 ta Darsni Yakunlang',
      description: "Yo'lakdagi bitta darsni 100% aniqlik bilan tugating.",
      progress: Math.min(1, lessonsCompletedCount),
      target: 1,
      gemReward: 30,
      icon: Compass,
      iconColor: 'text-[#58cc02]',
    },
    {
      id: 'q-story-1',
      title: '1 ta Interaktiv Hikoya Oʻqing',
      description: "Hikoyalar bo'limidan bitta dialogni tinglab savollariga javob bering.",
      progress: Math.min(1, storiesCompletedCount),
      target: 1,
      gemReward: 35,
      icon: BookOpen,
      iconColor: 'text-[#1cb0f6]',
    },
  ];

  return (
    <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 py-6 pb-24 lg:pb-12 space-y-6">
      {/* Header Banner */}
      <div className="rounded-3xl apple-glass p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-[#ff4b4b] text-xs font-black uppercase tracking-wide">
            <Target className="w-4 h-4" />
            <span>{t('Kunlik Vazifalar va Mukofotlar', script)}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
            {t('Har Kuni Mashq Qilib Olmos Yigʻing', script)}
          </h1>
          <p className="text-xs sm:text-sm font-bold text-slate-500 dark:text-slate-300 max-w-xl">
            {t(
              "Vazifalarni yakunlab, mukofot sandiqlarini oching va olmoslaringizni do'konda ishlating.",
              script
            )}
          </p>
        </div>

        <div className="px-5 py-3.5 rounded-2xl apple-glass-emerald shrink-0 text-center">
          <div className="text-xs font-black text-[#46a302] dark:text-emerald-300 uppercase tracking-wider">
            {t('Bugungi XP', script)}
          </div>
          <div className="text-2xl font-black text-[#58cc02] mt-0.5 tabular-nums">
            {dailyXp} XP
          </div>
        </div>
      </div>

      {/* Quests List */}
      <div className="space-y-4">
        {quests.map((quest) => {
          const Icon = quest.icon;
          const isDone = quest.progress >= quest.target;
          const isClaimed = claimedQuestIds.includes(quest.id);
          const pct = Math.min(100, Math.round((quest.progress / quest.target) * 100));

          return (
            <div
              key={quest.id}
              className="rounded-3xl apple-glass p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5"
            >
              <div className="flex items-start gap-4 flex-1">
                <div className="w-12 h-12 rounded-2xl apple-glass-well flex items-center justify-center shrink-0">
                  <Icon className={`w-6 h-6 ${quest.iconColor}`} />
                </div>

                <div className="space-y-2 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-base sm:text-lg font-black text-slate-900 dark:text-white">
                      {t(quest.title, script)}
                    </h2>
                    <span className="text-xs font-black text-slate-600 dark:text-slate-200 tabular-nums">
                      {quest.progress} / {quest.target}
                    </span>
                  </div>

                  <p className="text-xs font-bold text-slate-500 dark:text-slate-300">
                    {t(quest.description, script)}
                  </p>

                  <div className="ios-progress-track h-4">
                    <div
                      className="ios-progress-fill"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="shrink-0">
                {isClaimed ? (
                  <div className="px-4 py-2.5 rounded-2xl apple-glass-emerald text-xs font-black text-[#46a302] dark:text-emerald-200 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{t('Olindi', script)}</span>
                  </div>
                ) : isDone ? (
                  <button
                    type="button"
                    onClick={() => {
                      playFanfare();
                      onClaimQuest(quest);
                    }}
                    className="btn-tactile btn-amber px-5 py-3 rounded-2xl text-xs sm:text-sm font-black uppercase tracking-wider flex items-center gap-2"
                  >
                    <Gift className="w-4 h-4" />
                    <span>+{quest.gemReward}</span>
                    <Gem className="w-3.5 h-3.5" />
                    <span>{t('Olish', script)}</span>
                  </button>
                ) : (
                  <div className="px-4 py-2.5 rounded-2xl apple-glass-pill text-xs font-black text-[#1cb0f6] flex items-center gap-1.5 tabular-nums">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>+{quest.gemReward}</span>
                    <Gem className="w-3.5 h-3.5 text-[#1cb0f6]" />
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
