import React, { useState } from 'react';
import { ArrowUpRight, Flame, MapPin, Shield, Trophy } from 'lucide-react';
import { INITIAL_LEADERBOARD, UZBEK_LEAGUES, t } from '../data/courses';
import { playTokenTap } from '../utils/audio';

/**
 * iOS Duolingo-Style 5-Tier Regional Uzbek Leagues
 */
export default function LeaguesView({ userXp = 510, streak = 7, script = 'lat' }) {
  const [selectedTierId, setSelectedTierId] = useState('gold');

  const sortedLearners = INITIAL_LEADERBOARD.map((entry) =>
    entry.isCurrentUser ? { ...entry, xp: userXp, streak } : entry
  ).sort((a, b) => b.xp - a.xp);

  const selectedLeague =
    UZBEK_LEAGUES.find((l) => l.id === selectedTierId) || UZBEK_LEAGUES[2];

  return (
    <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 py-6 pb-24 lg:pb-12 space-y-6">
      {/* 5-Tier Uzbek Regional League Card */}
      <div className="rounded-3xl apple-glass p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-[#ff9600] text-xs font-black uppercase tracking-wide">
              <Trophy className="w-4 h-4" />
              <span>{t("O'zbekiston Hududiy Ligalari", script)}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mt-1">
              {t(selectedLeague.name, script)} · {t(selectedLeague.city, script)}
            </h1>
          </div>

          <div className="px-4 py-2.5 rounded-2xl apple-glass-emerald text-xs font-black text-[#46a302] dark:text-emerald-300 flex items-center gap-1.5 self-start">
            <ArrowUpRight className="w-4 h-4" />
            <span>{t("Top 3 o'quvchi keyingi ligaga ko'tariladi", script)}</span>
          </div>
        </div>

        {/* 5 Tier Roman Numeral Shields */}
        <div className="grid grid-cols-5 gap-2 sm:gap-3">
          {UZBEK_LEAGUES.map((tier) => {
            const active = tier.id === selectedTierId;
            return (
              <button
                key={tier.id}
                type="button"
                onClick={() => {
                  playTokenTap();
                  setSelectedTierId(tier.id);
                }}
                className={`btn-tactile p-3.5 rounded-2xl flex flex-col items-center text-center transition-all ${
                  active ? 'apple-glass-amber' : 'apple-glass-pill opacity-80 hover:opacity-100'
                }`}
              >
                <div className="w-9 h-9 rounded-xl apple-glass-well flex items-center justify-center font-mono text-xs font-black text-[#ff9600]">
                  {tier.roman}
                </div>
                <span className="text-xs font-black text-slate-900 dark:text-white mt-2 whitespace-nowrap truncate max-w-full">
                  {t(tier.name.replace(' Ligasi', ''), script)}
                </span>
                <span className="text-[10px] font-bold text-slate-500 dark:text-slate-300 hidden sm:block mt-0.5">
                  {t(tier.city, script)}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Leaderboard Standings Container */}
      <div className="rounded-3xl apple-glass overflow-hidden">
        <div className="px-6 py-4 border-b-2 border-[#e5e5e5] dark:border-[#37464f] flex items-center justify-between text-xs font-black text-slate-500 dark:text-slate-300 uppercase tracking-wider">
          <span>{t("O'rin va O'quvchi (Hudud)", script)}</span>
          <span>{t('Haftalik Tajriba (XP)', script)}</span>
        </div>

        <div className="divide-y-2 divide-[#e5e5e5] dark:divide-[#37464f]">
          {sortedLearners.map((learner, index) => {
            const rank = index + 1;
            const isPromotionZone = rank <= 3;

            return (
              <div
                key={learner.id}
                className={`px-5 sm:px-6 py-4 flex items-center justify-between gap-4 transition-colors ${
                  learner.isCurrentUser
                    ? 'bg-[#d7ffb8]/55 dark:bg-[#58cc02]/15'
                    : 'hover:bg-slate-50 dark:hover:bg-white/[0.03]'
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <div
                    className={`w-8 h-8 rounded-xl flex items-center justify-center font-mono text-xs font-black tabular-nums ${
                      rank === 1
                        ? 'btn-amber'
                        : rank === 2
                        ? 'bg-slate-200 text-slate-900'
                        : rank === 3
                        ? 'bg-[#ff9600] text-white'
                        : 'apple-glass-well text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    0{rank}
                  </div>

                  <div className="w-11 h-11 rounded-2xl apple-glass-well flex items-center justify-center font-mono text-xs font-black text-[#58cc02]">
                    {learner.initials}
                  </div>

                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm sm:text-base font-black text-slate-900 dark:text-white">
                        {t(learner.name, script)}
                      </span>
                      {learner.isCurrentUser && (
                        <span className="text-xs font-black text-[#58cc02]">
                          · {t('Siz', script)}
                        </span>
                      )}
                    </div>
                    <div className="text-xs font-bold text-slate-500 dark:text-slate-300 flex items-center gap-2 mt-0.5">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-slate-400" />
                        {t(learner.city, script)}
                      </span>
                      <span>·</span>
                      <span className="flex items-center gap-1 text-[#ff9600] font-extrabold tabular-nums">
                        <Flame className="w-3 h-3 text-[#ff9600] fill-[#ff9600]" />
                        {learner.streak} {t('kun', script)}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-sm sm:text-base font-black text-[#58cc02] tabular-nums">
                    {learner.xp} XP
                  </div>
                  {isPromotionZone && (
                    <div className="text-[11px] text-[#ff9600] font-extrabold flex items-center justify-end gap-1">
                      <Shield className="w-3 h-3" />
                      <span>{t('Keyingi bosqich', script)}</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
