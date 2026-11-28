import React from 'react';
import { BookOpen, CheckCircle2, Clock, Gem, Play, Sparkles } from 'lucide-react';
import { STORIES } from '../data/stories';
import { t } from '../data/courses';
import { playTokenTap } from '../utils/audio';

/**
 * iOS Duolingo-Style Stories Catalog Hub
 */
export default function StoriesView({
  script = 'lat',
  completedStories = [],
  onSelectStory,
}) {
  return (
    <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 py-6 pb-24 lg:pb-12 space-y-6">
      {/* Header Card */}
      <div className="rounded-3xl apple-glass p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-[#ff9600] text-xs font-black uppercase tracking-wide">
            <BookOpen className="w-4 h-4" />
            <span>{t('LingoUz Hikoyalar Kutubxonasi', script)}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
            {t('Qiziqarli Dialoglar Orqali Oʻrganing', script)}
          </h1>
          <p className="text-xs sm:text-sm font-bold text-slate-500 dark:text-slate-300 max-w-xl leading-relaxed">
            {t(
              "Jonli suhbatlarni tinglang, qahramonlarning nutqini tushuning va savollarga javob berib qo'shimcha XP hamda olmoslar yutib oling.",
              script
            )}
          </p>
        </div>

        <div className="px-5 py-3.5 rounded-2xl apple-glass-amber shrink-0 text-center">
          <div className="text-xs font-black text-[#b46900] dark:text-amber-300 uppercase tracking-wider">
            {t("O'qilgan hikoyalar", script)}
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white mt-0.5 tabular-nums">
            {completedStories.length} / {STORIES.length}
          </div>
        </div>
      </div>

      {/* Stories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {STORIES.map((story) => {
          const isCompleted = completedStories.includes(story.id);
          return (
            <div
              key={story.id}
              className="rounded-3xl apple-glass p-6 flex flex-col justify-between space-y-5 transition-all"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-2xl apple-glass-emerald flex items-center justify-center font-mono text-sm font-black text-[#58cc02]">
                    {story.number}
                  </div>
                  {isCompleted ? (
                    <span className="flex items-center gap-1 text-xs font-black text-[#58cc02]">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>{t('Tugallangan', script)}</span>
                    </span>
                  ) : (
                    <span className="text-xs font-black text-[#ff9600] flex items-center gap-1 tabular-nums">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>+{story.xpReward} XP</span>
                    </span>
                  )}
                </div>

                <div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 font-extrabold uppercase tracking-wider">
                    {t(story.level, script)} · {t(story.duration, script)}
                  </div>
                  <h2 className="text-lg font-black text-slate-900 dark:text-white mt-1">
                    {t(story.title, script)}
                  </h2>
                  <p className="text-xs font-black text-[#58cc02]">{story.subtitle}</p>
                  <p className="text-xs font-bold text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                    {t(story.description, script)}
                  </p>
                </div>
              </div>

              <div className="pt-2 space-y-3">
                <div className="flex items-center justify-between text-xs font-bold text-slate-500 dark:text-slate-300 border-t-2 border-[#e5e5e5] dark:border-[#37464f] pt-3">
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    <span>{t(story.duration, script)}</span>
                  </span>
                  <span className="font-black text-[#1cb0f6] tabular-nums flex items-center gap-1">
                    <span>+{story.gemReward}</span>
                    <Gem className="w-3.5 h-3.5 text-[#1cb0f6]" />
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    playTokenTap();
                    onSelectStory(story);
                  }}
                  className={`btn-tactile w-full py-3.5 px-4 rounded-2xl text-xs sm:text-sm font-black uppercase tracking-wider flex items-center justify-center gap-2 ${
                    isCompleted ? 'btn-amber' : 'btn-emerald'
                  }`}
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>
                    {isCompleted ? t('Qayta tinglash', script) : t('Hikoyani boshlash', script)}
                  </span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
