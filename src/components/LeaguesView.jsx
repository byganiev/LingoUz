import React, { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, Cloud, Flame, MapPin, Shield, Trophy } from 'lucide-react';
import { INITIAL_LEADERBOARD, UZBEK_LEAGUES, t } from '../data/courses';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import { playTokenTap } from '../utils/audio';

function getInitials(name = '') {
  const parts = String(name || 'LingoUz')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return 'LU';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] || ''}${parts[1][0] || ''}`.toUpperCase();
}

/**
 * iOS Duolingo-Style 5-Tier Regional Uzbek Leagues with Live Supabase Weekly Standings
 */
export default function LeaguesView({
  userXp = 510,
  streak = 7,
  script = 'lat',
  currentUserId = null,
  currentUserProfile = null,
}) {
  const [selectedTierId, setSelectedTierId] = useState(
    currentUserProfile?.leagueTier || 'gold'
  );
  const [remoteLearners, setRemoteLearners] = useState([]);
  const [loadingRemote, setLoadingRemote] = useState(false);

  // Fetch top learners in selected league_tier from Supabase ordered by weekly_xp DESC
  useEffect(() => {
    let cancelled = false;
    if (!isSupabaseConfigured || !supabase) {
      setRemoteLearners([]);
      return () => {
        cancelled = true;
      };
    }

    setLoadingRemote(true);
    supabase
      .from('profiles')
      .select('id, full_name, city, avatar_emoji, league_tier, weekly_xp, total_xp, streak')
      .eq('league_tier', selectedTierId)
      .order('weekly_xp', { ascending: false })
      .limit(30)
      .then(({ data, error }) => {
        if (cancelled) return;
        setLoadingRemote(false);
        if (!error && Array.isArray(data)) {
          const mapped = data.map((row) => ({
            id: row.id,
            name: row.full_name || "LingoUz O'quvchisi",
            city: row.city || 'Toshkent',
            xp: typeof row.weekly_xp === 'number' ? row.weekly_xp : row.total_xp || 0,
            streak: typeof row.streak === 'number' ? row.streak : 1,
            initials: getInitials(row.full_name),
            isCurrentUser: Boolean(currentUserId && row.id === currentUserId),
            isCloudRow: true,
          }));
          setRemoteLearners(mapped);
        }
      })
      .catch(() => {
        if (!cancelled) setLoadingRemote(false);
      });

    return () => {
      cancelled = true;
    };
  }, [selectedTierId, currentUserId, userXp]);

  const sortedLearners = useMemo(() => {
    const userDisplayName = currentUserProfile?.name || 'Jasurbek Tursunov (Siz)';
    const userCity = currentUserProfile?.city || 'Toshkent';

    // Start with Supabase rows if available
    const merged = [...remoteLearners];

    // Ensure the current user is present and reflects latest live XP/streak
    const existingCurrentIdx = merged.findIndex((item) => item.isCurrentUser);
    if (existingCurrentIdx >= 0) {
      merged[existingCurrentIdx] = {
        ...merged[existingCurrentIdx],
        name: userDisplayName,
        city: userCity,
        xp: Math.max(merged[existingCurrentIdx].xp, userXp),
        streak,
        isCurrentUser: true,
      };
    }

    // Merge with regional Uzbek fallback learners if fewer than 15 rows exist
    if (merged.length < 15) {
      INITIAL_LEADERBOARD.forEach((fallback) => {
        if (fallback.isCurrentUser) {
          if (!merged.some((m) => m.isCurrentUser)) {
            merged.push({
              ...fallback,
              name: userDisplayName,
              city: userCity,
              initials: getInitials(userDisplayName),
              xp: userXp,
              streak,
              isCurrentUser: true,
            });
          }
        } else if (merged.length < 15 && !merged.some((m) => m.id === fallback.id)) {
          merged.push(fallback);
        }
      });
    }

    return merged.sort((a, b) => b.xp - a.xp);
  }, [remoteLearners, userXp, streak, currentUserProfile]);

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
              {isSupabaseConfigured && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-[#d7ffb8] dark:bg-emerald-950 text-[#58cc02] text-[10px] font-mono">
                  <Cloud className="w-3 h-3" />
                  <span>{loadingRemote ? 'SYNC...' : 'LIVE'}</span>
                </span>
              )}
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
                    {String(rank).padStart(2, '0')}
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
