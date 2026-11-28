import React, { useState } from 'react';
import { Check, CreditCard, Crown, Flame, Gem, Heart, ShieldCheck, Sparkles } from 'lucide-react';
import { t } from '../data/courses';
import { playError, playFanfare, playSuccess, playTokenTap } from '../utils/audio';

/**
 * Authentic Duolingo iOS Shop Tab (Matches Screenshot 9156) + Uzbek Billing Terminal Integration
 */
export default function ShopView({
  gems = 500,
  hearts = 5,
  isSuper = false,
  streakFreezeOwned = true,
  doubleOrNothingActive = false,
  script = 'lat',
  onBuyStreakFreeze,
  onToggleDoubleOrNothing,
  onRefillHearts,
  onOpenBillingTerminal,
}) {
  const [feedbackMsg, setFeedbackMsg] = useState('');

  const showToast = (msg) => {
    setFeedbackMsg(msg);
    setTimeout(() => setFeedbackMsg(''), 2800);
  };

  return (
    <div className="relative z-10 max-w-2xl mx-auto px-4 sm:px-6 py-5 pb-28 lg:pb-12 space-y-6">
      {/* Top iOS Shop Header with Centered Title & Right Gem Counter (Matches Screenshot 9156) */}
      <div className="border-b-2 border-[#e5e5e5] dark:border-[#37464f] pb-3 flex items-center justify-between">
        <div className="w-16" />
        <h1 className="text-lg sm:text-xl font-extrabold text-slate-400 dark:text-slate-300">
          {t("Do'kon (Shop)", script)}
        </h1>
        <div className="flex items-center gap-1.5 text-[#1cb0f6] font-black text-base tabular-nums">
          <Gem className="w-5 h-5 fill-[#1cb0f6]/25 text-[#1cb0f6]" />
          <span>{gems}</span>
        </div>
      </div>

      {feedbackMsg && (
        <div className="p-3.5 rounded-2xl bg-[#d7ffb8] border-2 border-[#58cc02] text-[#2b5900] text-xs sm:text-sm font-extrabold flex items-center gap-2 animate-pop">
          <Check className="w-4 h-4 shrink-0" />
          <span>{t(feedbackMsg, script)}</span>
        </div>
      )}

      {/* Power-Ups Section (Exact Match to Screenshot 9156) */}
      <section className="space-y-3">
        <h2 className="text-xl sm:text-2xl font-black text-slate-800 dark:text-white">
          {t('Kuchaytirgichlar (Power-Ups)', script)}
        </h2>

        {/* Card 1: Streak Freeze (200 Gems · 1/2 EQUIPPED) */}
        <div className="rounded-3xl bg-white dark:bg-[#1b2b32] border-2 border-[#e5e5e5] dark:border-[#37464f] shadow-[0_3px_0_0_#e5e5e5] dark:shadow-[0_3px_0_0_#0f171a] p-4 sm:p-5 flex items-start gap-4">
          {/* Icy Blue Streak Freeze Crystal SVG (Matches 9156 & 9139) */}
          <div className="w-20 h-20 rounded-2xl bg-[#ddf4ff] dark:bg-sky-950/60 flex items-center justify-center shrink-0">
            <svg viewBox="0 0 80 80" className="w-16 h-16">
              <polygon points="40,6 66,24 58,66 22,66 14,24" fill="#38bdf8" />
              <polygon points="40,6 66,24 40,42 14,24" fill="#7dd3fc" />
              <polygon points="40,14 56,26 50,58 30,58 24,26" fill="#0284c7" />
              {/* Inner Frozen Flame */}
              <path
                d="M40 22 C46 32 50 38 46 48 C44 53 36 53 34 48 C30 38 34 32 40 22 Z"
                fill="#e0f2fe"
              />
            </svg>
          </div>

          <div className="flex-1 min-w-0 space-y-1.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-block px-2.5 py-0.5 rounded-lg bg-[#d7ffb8] text-[#58cc02] text-[11px] font-black uppercase tracking-wider">
                {streakFreezeOwned ? '1 / 2 EQUIPPED' : '0 / 2 EQUIPPED'}
              </span>

              <button
                type="button"
                onClick={() => {
                  if (streakFreezeOwned) {
                    playTokenTap();
                    showToast('Streak Freeze allaqachon faollashtirilgan (1/2)!');
                    return;
                  }
                  if (gems < 200) {
                    playError();
                    showToast("Olmoslar yetarli emas (200 olmos kerak). Do'kondan to'ldiring!");
                    return;
                  }
                  playFanfare();
                  if (onBuyStreakFreeze) onBuyStreakFreeze(200);
                  showToast('Streak Freeze muvaffaqiyatli xarid qilindi!');
                }}
                className="flex items-center gap-1 text-[#1cb0f6] font-black text-base tabular-nums hover:opacity-80"
              >
                <Gem className="w-4 h-4 fill-[#1cb0f6]/25 text-[#1cb0f6]" />
                <span>200</span>
              </button>
            </div>

            <h3 className="text-base sm:text-lg font-black text-slate-800 dark:text-white">
              Streak Freeze
            </h3>
            <p className="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400 leading-relaxed">
              {t(
                'Streak Freeze sizga bir kun dars qoldirganingizda ham kunlik zarbingizni (streak) yoʻqotmasdan saqlab qolish imkonini beradi.',
                script
              )}
            </p>
          </div>
        </div>

        {/* Card 2: Double or Nothing (50 Gems · 7-Day Calendar Icon) */}
        <div className="rounded-3xl bg-white dark:bg-[#1b2b32] border-2 border-[#e5e5e5] dark:border-[#37464f] shadow-[0_3px_0_0_#e5e5e5] dark:shadow-[0_3px_0_0_#0f171a] p-4 sm:p-5 flex items-start gap-4">
          {/* 7-Day Flame Calendar SVG (Matches 9156) */}
          <div className="w-20 h-20 rounded-2xl bg-[#fff3d1] dark:bg-amber-950/50 flex items-center justify-center shrink-0">
            <div className="w-14 h-16 rounded-xl bg-[#ff9600] border-b-4 border-[#e07900] flex flex-col items-center justify-center text-white relative">
              <div className="w-full h-3 bg-[#ff4b4b] rounded-t-xl absolute top-0 inset-x-0" />
              <Flame className="w-4 h-4 fill-yellow-300 text-yellow-200 mt-2" />
              <span className="text-lg font-black leading-none">7</span>
            </div>
          </div>

          <div className="flex-1 min-w-0 space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-base sm:text-lg font-black text-slate-800 dark:text-white">
                Double or Nothing
              </h3>

              <button
                type="button"
                onClick={() => {
                  if (doubleOrNothingActive) {
                    playTokenTap();
                    showToast('7 kunlik garov allaqachon faol! Har kuni dars qilib 100 olmos yuting.');
                    return;
                  }
                  if (gems < 50) {
                    playError();
                    showToast('Kamida 50 olmos kerak!');
                    return;
                  }
                  playSuccess();
                  if (onToggleDoubleOrNothing) onToggleDoubleOrNothing(50);
                  showToast('Double or Nothing (50 olmos) faollashtirildi!');
                }}
                className="flex items-center gap-1 text-[#1cb0f6] font-black text-base tabular-nums hover:opacity-80"
              >
                {doubleOrNothingActive ? (
                  <span className="px-2.5 py-0.5 rounded-lg bg-[#d7ffb8] text-[#58cc02] text-xs font-black uppercase">
                    ACTIVE
                  </span>
                ) : (
                  <>
                    <Gem className="w-4 h-4 fill-[#1cb0f6]/25 text-[#1cb0f6]" />
                    <span>50</span>
                  </>
                )}
              </button>
            </div>

            <p className="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400 leading-relaxed">
              {t(
                '7 kunlik zarbni (streak) uzluksiz saqlab qolish orqali 50 olmos tikishingizni ikki barobar (100 olmos) qilib qaytarib oling.',
                script
              )}
            </p>
          </div>
        </div>

        {/* Card 3: Heart Refill (FULL / 350 Gems) */}
        <div className="rounded-3xl bg-white dark:bg-[#1b2b32] border-2 border-[#e5e5e5] dark:border-[#37464f] shadow-[0_3px_0_0_#e5e5e5] dark:shadow-[0_3px_0_0_#0f171a] p-4 sm:p-5 flex items-start gap-4">
          <div className="w-20 h-20 rounded-2xl bg-[#ffdfe0] dark:bg-rose-950/50 flex items-center justify-center shrink-0">
            <Heart className="w-11 h-11 text-[#ff4b4b] fill-[#ff4b4b]" />
          </div>

          <div className="flex-1 min-w-0 space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-base sm:text-lg font-black text-slate-800 dark:text-white">
                {t("Yuraklarni to'ldirish (Heart Refill)", script)}
              </h3>

              {hearts >= 5 || isSuper ? (
                <span className="text-xs font-black uppercase tracking-wider text-slate-400">
                  FULL
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    if (gems < 350) {
                      playError();
                      showToast('Yuraklarni toʻldirish uchun 350 olmos kerak!');
                      return;
                    }
                    playSuccess();
                    if (onRefillHearts) onRefillHearts(350);
                    showToast("Yuraklaringiz 5/5 to'liq tiklandi!");
                  }}
                  className="flex items-center gap-1 text-[#1cb0f6] font-black text-base tabular-nums"
                >
                  <Gem className="w-4 h-4 fill-[#1cb0f6]/25 text-[#1cb0f6]" />
                  <span>350</span>
                </button>
              )}
            </div>

            <p className="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400 leading-relaxed">
              {t(
                "Darsda xato qilishdan xavotirlanmaslik uchun to'liq yuraklarni tiklab oling.",
                script
              )}
            </p>
          </div>
        </div>
      </section>

      {/* Duolingo Plus / Super Lingo & Uzbek National Payment Terminal Card */}
      <section className="space-y-3 pt-2">
        <h2 className="text-xl sm:text-2xl font-black text-slate-800 dark:text-white">
          {t("Super Lingo & Milliy To'lov Terminali", script)}
        </h2>

        <div className="rounded-3xl bg-gradient-to-br from-[#1cb0f6] to-[#0284c7] text-white p-6 shadow-[0_5px_0_0_#0369a1] space-y-4">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-lg bg-white/20 text-xs font-black uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                <span>PLUS / SUPER LINGO</span>
              </span>
              <h3 className="text-xl sm:text-2xl font-black leading-tight">
                {t('Cheksiz yuraklar, Mastery Quiz va Reklamasiz taʼlim', script)}
              </h3>
              <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
                {t(
                  'Click Up, Payme, Uzum Pay hamda Uzcard / Humo kartalari orqali rasmiy Soliq.uz fiskal QR-cheki bilan xarid qiling.',
                  script
                )}
              </p>
            </div>
            <Crown className="w-12 h-12 text-[#ffc800] fill-[#ffc800] shrink-0" />
          </div>

          <div className="flex flex-wrap items-center gap-2 text-[11px] font-black">
            <span className="px-2.5 py-1 rounded-lg bg-white/20">CLICK UP</span>
            <span className="px-2.5 py-1 rounded-lg bg-white/20">PAYME</span>
            <span className="px-2.5 py-1 rounded-lg bg-white/20">UZUM PAY</span>
            <span className="px-2.5 py-1 rounded-lg bg-white/20">UZCARD · HUMO</span>
            <span className="px-2.5 py-1 rounded-lg bg-white/20">VISA · MASTERCARD</span>
          </div>

          <button
            type="button"
            onClick={() => {
              playTokenTap();
              if (onOpenBillingTerminal) onOpenBillingTerminal();
            }}
            className="btn-tactile w-full py-4 rounded-2xl bg-white text-[#1cb0f6] border-2 border-white shadow-[0_4px_0_0_rgba(0,0,0,0.2)] text-sm font-black uppercase tracking-wider flex items-center justify-center gap-2"
          >
            <CreditCard className="w-4 h-4" />
            <span>{t("TO'LOV TERMINALINI OCHISH (FREE TRIAL & GEMS)", script)}</span>
          </button>
        </div>
      </section>
    </div>
  );
}
