import React, { useEffect, useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronUp,
  CreditCard,
  Crown,
  Flame,
  Gem,
  Heart,
  Infinity as InfinityIcon,
  Receipt,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { t } from '../data/courses';
import { GEM_PACKS, formatMoney } from '../data/pricing';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import { playError, playFanfare, playSuccess, playTokenTap } from '../utils/audio';
import { MascotFallback } from './Mascot';

/**
 * Authentic Duolingo iOS Shop Tab + Super Lingo Hero, Gem Packs Grid & Recent Orders
 */
export default function ShopView({
  gems = 500,
  hearts = 5,
  isSuper = false,
  streakFreezeOwned = true,
  doubleOrNothingActive = false,
  script = 'lat',
  transactions = [],
  userId = null,
  onBuyStreakFreeze,
  onToggleDoubleOrNothing,
  onRefillHearts,
  onOpenBillingTerminal,
  onSelectGemPack,
}) {
  const [feedbackMsg, setFeedbackMsg] = useState('');
  const [cloudOrders, setCloudOrders] = useState([]);
  const [loadingOrders, setLoadingOrders] = useState(false);
  const [ordersExpanded, setOrdersExpanded] = useState(true);

  const showToast = (msg) => {
    setFeedbackMsg(msg);
    setTimeout(() => setFeedbackMsg(''), 2800);
  };

  // Query recent payment_orders from Supabase when authenticated & configured
  useEffect(() => {
    let cancelled = false;
    if (!isSupabaseConfigured || !supabase || !userId) {
      setCloudOrders([]);
      return;
    }

    const fetchOrders = async () => {
      setLoadingOrders(true);
      try {
        const { data, error } = await supabase
          .from('payment_orders')
          .select('*')
          .eq('user_id', userId)
          .order('created_at', { ascending: false })
          .limit(8);

        if (!cancelled && !error && Array.isArray(data)) {
          setCloudOrders(data);
        }
      } catch {
        // graceful fallback to local transactions
      } finally {
        if (!cancelled) setLoadingOrders(false);
      }
    };

    fetchOrders();
    return () => {
      cancelled = true;
    };
  }, [userId, transactions.length]);

  const handleOpenSuperCheckout = () => {
    playTokenTap();
    if (onOpenBillingTerminal) {
      onOpenBillingTerminal({ tab: 'plans', planId: 'super' });
    }
  };

  const handleOpenGemPackCheckout = (pack) => {
    playTokenTap();
    if (onSelectGemPack) {
      onSelectGemPack(pack.id);
      return;
    }
    if (onOpenBillingTerminal) {
      onOpenBillingTerminal({ tab: 'gems', gemPackId: pack.id });
    }
  };

  // Merge local transactions and cloud payment_orders into a unified recent list
  const mergedRecentOrders = [
    ...transactions.map((tx) => ({
      id: tx.id || tx.invoiceId,
      title: tx.itemTitle || 'Super Lingo',
      provider: tx.provider || 'Click Up',
      amountDisplay: tx.amountFormatted || '',
      dateDisplay: tx.date || '',
      status: 'paid',
    })),
    ...cloudOrders.map((ord) => {
      const pack = GEM_PACKS.find((g) => g.id === ord.item_id);
      const itemLabel =
        ord.item_id === 'family'
          ? 'Oilaviy & Guruh Obunasi'
          : ord.item_id === 'super'
          ? 'Super Lingo Obunasi'
          : pack
          ? `${pack.title} (+${pack.gems + (pack.bonus || 0)} olmos)`
          : ord.item_id;
      return {
        id: ord.id.slice(0, 8).toUpperCase(),
        title: itemLabel,
        provider: String(ord.provider || 'click').toUpperCase(),
        amountDisplay: formatMoney(ord.amount_uzs || 0, 0, 'UZS'),
        dateDisplay: ord.created_at
          ? new Date(ord.created_at).toLocaleDateString('uz-UZ')
          : '',
        status: ord.status || 'pending',
      };
    }),
  ].slice(0, 8);

  return (
    <div className="relative z-10 max-w-2xl mx-auto px-4 sm:px-6 py-5 pb-28 lg:pb-12 space-y-7">
      {/* Top iOS Shop Header with Centered Title & Right Gem Counter */}
      <div className="border-b-2 border-[#e5e5e5] dark:border-[#37464f] pb-3 flex items-center justify-between">
        <div className="w-16" />
        <h1 className="text-lg sm:text-xl font-extrabold text-slate-500 dark:text-slate-300">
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

      {/* =====================================================================
          1. SUPER LINGO HERO CARD (TOP OF SHOP)
         ===================================================================== */}
      <section aria-label={t('Super Lingo Obunasi', script)}>
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-purple-600 to-cyan-500 text-white p-5 sm:p-6 border-2 border-indigo-400/50 shadow-[0_5px_0_0_#3730a3] space-y-5">
          <div className="flex items-center justify-between gap-4">
            <div className="space-y-2 flex-1 min-w-0">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-white/20 backdrop-blur-sm text-[11px] font-black uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-[#ffc800] fill-[#ffc800]" />
                <span>SUPER LINGO</span>
              </div>

              <h2 className="text-xl sm:text-2xl font-black leading-tight text-white">
                {isSuper
                  ? t('Super Lingo obunangiz faol!', script)
                  : t('Til oʻrganishni 2 barobar tezlashtiring', script)}
              </h2>

              <p className="text-xs sm:text-sm font-bold text-white/95">
                {t('Cheksiz yuraklar · Reklamasiz · Boss Checkpointlar', script)}
              </p>
            </div>

            {/* Sherik Mascot Celebrating Badge */}
            <div className="relative shrink-0 w-20 h-20 sm:w-24 sm:h-24 rounded-3xl bg-white/15 border-2 border-white/25 flex items-center justify-center shadow-inner">
              <MascotFallback mood="celebrating" size={78} />
              <div className="absolute -top-2 -right-2 w-7 h-7 rounded-xl bg-[#ffc800] text-slate-950 flex items-center justify-center shadow">
                <Crown className="w-4 h-4 fill-slate-950" />
              </div>
            </div>
          </div>

          {/* 3 Crisp Super Perks Strip */}
          <div className="grid grid-cols-3 gap-2 pt-1">
            <div className="p-2.5 rounded-2xl bg-slate-950/25 border border-white/15 flex items-center gap-2">
              <InfinityIcon className="w-4 h-4 text-[#58cc02] shrink-0" />
              <span className="text-[11px] sm:text-xs font-extrabold leading-tight">
                {t('Cheksiz yuraklar', script)}
              </span>
            </div>
            <div className="p-2.5 rounded-2xl bg-slate-950/25 border border-white/15 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-cyan-300 shrink-0" />
              <span className="text-[11px] sm:text-xs font-extrabold leading-tight">
                {t('100% Reklamasiz', script)}
              </span>
            </div>
            <div className="p-2.5 rounded-2xl bg-slate-950/25 border border-white/15 flex items-center gap-2">
              <Crown className="w-4 h-4 text-[#ffc800] shrink-0" />
              <span className="text-[11px] sm:text-xs font-extrabold leading-tight">
                {t('Boss Checkpointlar', script)}
              </span>
            </div>
          </div>

          {/* 3D Tactile CTA Button */}
          <button
            type="button"
            onClick={handleOpenSuperCheckout}
            className={`btn-tactile w-full py-3.5 px-5 rounded-2xl text-sm sm:text-base font-black uppercase tracking-wider flex items-center justify-center gap-2 transition-transform active:translate-y-0.5 ${
              isSuper
                ? 'bg-[#58cc02] text-white border-2 border-[#58cc02] shadow-[0_4px_0_0_#46a302]'
                : 'bg-white text-indigo-700 border-2 border-white shadow-[0_4px_0_0_rgba(15,23,42,0.28)] hover:bg-indigo-50'
            }`}
          >
            {isSuper ? (
              <>
                <Check className="w-5 h-5 stroke-[3]" />
                <span>{t('FAOL OBUNA', script)}</span>
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5 text-indigo-600" />
                <span>{t('7 KUN BEPUL SINASH', script)}</span>
              </>
            )}
          </button>
        </div>
      </section>

      {/* =====================================================================
          2. POWER-UPS SECTION ("Kuchaytirgichlar")
         ===================================================================== */}
      <section className="space-y-3">
        <h2 className="text-xl sm:text-2xl font-black text-slate-800 dark:text-white">
          {t('Kuchaytirgichlar (Power-Ups)', script)}
        </h2>

        {/* Card 1: Streak Freeze (200 Gems · 1/2 EQUIPPED) */}
        <div className="rounded-3xl bg-white dark:bg-[#1b2b32] border-2 border-[#e5e5e5] dark:border-[#37464f] shadow-[0_3px_0_0_#e5e5e5] dark:shadow-[0_3px_0_0_#0f171a] p-4 sm:p-5 flex items-start gap-4">
          <div className="w-20 h-20 rounded-2xl bg-[#ddf4ff] dark:bg-sky-950/60 flex items-center justify-center shrink-0">
            <svg viewBox="0 0 80 80" className="w-16 h-16">
              <polygon points="40,6 66,24 58,66 22,66 14,24" fill="#38bdf8" />
              <polygon points="40,6 66,24 40,42 14,24" fill="#7dd3fc" />
              <polygon points="40,14 56,26 50,58 30,58 24,26" fill="#0284c7" />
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
                    showToast(
                      "Olmoslar yetarli emas (200 olmos kerak). Do'kondan to'ldiring!"
                    );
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
                    showToast(
                      '7 kunlik garov allaqachon faol! Har kuni dars qilib 100 olmos yuting.'
                    );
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

      {/* =====================================================================
          3. GEM PACKS GRID ("Olmos Sandiqlari")
         ===================================================================== */}
      <section className="space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-xl sm:text-2xl font-black text-slate-800 dark:text-white">
            {t('Olmos Sandiqlari', script)}
          </h2>
          <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
            Click · Payme · Uzum · Stripe
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          {GEM_PACKS.map((pack) => {
            const isPopular = Boolean(pack.popular);
            const totalGems = pack.gems + (pack.bonus || 0);
            return (
              <button
                key={pack.id}
                type="button"
                onClick={() => handleOpenGemPackCheckout(pack)}
                className={`group relative text-left rounded-3xl p-4 sm:p-5 flex flex-col justify-between space-y-4 transition-transform active:translate-y-0.5 ${
                  isPopular
                    ? 'bg-gradient-to-b from-[#ddf4ff] to-white dark:from-sky-950/70 dark:to-[#1b2b32] border-2 border-[#1cb0f6] shadow-[0_4px_0_0_#0284c7]'
                    : 'bg-white dark:bg-[#1b2b32] border-2 border-[#e5e5e5] dark:border-[#37464f] shadow-[0_4px_0_0_#e5e5e5] dark:shadow-[0_4px_0_0_#0f171a] hover:border-[#1cb0f6]/60'
                }`}
              >
                {isPopular && (
                  <span className="inline-block self-start px-2.5 py-0.5 rounded-lg bg-[#1cb0f6] text-white text-[10px] font-black uppercase tracking-wider">
                    {t('ENG OMMABOP', script)}
                  </span>
                )}

                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-extrabold text-slate-500 dark:text-slate-300">
                      {t(pack.title, script)}
                    </span>
                    {pack.bonus > 0 && (
                      <span className="text-[11px] font-black text-[#ff9600] tabular-nums">
                        +{pack.bonus} {t('bonus', script)}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="w-11 h-11 rounded-2xl bg-[#1cb0f6]/15 flex items-center justify-center shrink-0">
                      <Gem className="w-6 h-6 text-[#1cb0f6] fill-[#1cb0f6]/30" />
                    </div>
                    <div>
                      <div className="text-2xl font-black text-slate-800 dark:text-white tabular-nums leading-none">
                        {pack.gems.toLocaleString('en-US')}
                      </div>
                      <div className="text-[11px] font-bold text-[#1cb0f6] tabular-nums mt-0.5">
                        {t('Jami:', script)} {totalGems.toLocaleString('en-US')}{' '}
                        {t('olmos', script)}
                      </div>
                    </div>
                  </div>
                </div>

                <div
                  className={`w-full py-2.5 px-3 rounded-2xl text-center text-xs font-black uppercase tracking-wider tabular-nums ${
                    isPopular
                      ? 'bg-[#1cb0f6] text-white shadow-[0_3px_0_0_#0284c7]'
                      : 'bg-[#58cc02] text-white shadow-[0_3px_0_0_#46a302]'
                  }`}
                >
                  {formatMoney(pack.priceUzs, pack.priceUsd, 'UZS')}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* =====================================================================
          4. RECENT TRANSACTIONS / ORDERS ("So'nggi to'lovlar")
         ===================================================================== */}
      <section className="rounded-3xl bg-white dark:bg-[#1b2b32] border-2 border-[#e5e5e5] dark:border-[#37464f] shadow-[0_3px_0_0_#e5e5e5] dark:shadow-[0_3px_0_0_#0f171a] overflow-hidden">
        <button
          type="button"
          onClick={() => {
            playTokenTap();
            setOrdersExpanded((v) => !v);
          }}
          aria-expanded={ordersExpanded}
          className="w-full p-4 sm:p-5 flex items-center justify-between gap-3 text-left hover:bg-slate-50 dark:hover:bg-white/5 transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#58cc02]/15 text-[#58cc02] flex items-center justify-center shrink-0">
              <Receipt className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-black text-slate-800 dark:text-white">
                {t("So'nggi to'lovlar", script)}
              </h2>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {mergedRecentOrders.length > 0
                  ? `${mergedRecentOrders.length} ${t("ta tranzaksiya va fiskal chek", script)}`
                  : t("Click Up, Payme, Uzum va Stripe to'lovlar tarixi", script)}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-slate-400">
            {ordersExpanded ? (
              <ChevronUp className="w-5 h-5" />
            ) : (
              <ChevronDown className="w-5 h-5" />
            )}
          </div>
        </button>

        {ordersExpanded && (
          <div className="px-4 sm:px-5 pb-5 pt-1 border-t border-[#e5e5e5] dark:border-[#37464f] space-y-3">
            {loadingOrders ? (
              <p className="text-xs font-bold text-slate-400 py-3 text-center">
                {t("To'lovlar tarixi yuklanmoqda...", script)}
              </p>
            ) : mergedRecentOrders.length === 0 ? (
              <div className="py-4 text-center space-y-2">
                <p className="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400">
                  {t("Hozircha amalga oshirilgan to'lovlar yo'q.", script)}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    playTokenTap();
                    if (onOpenBillingTerminal) {
                      onOpenBillingTerminal({ tab: 'financials' });
                    }
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#1cb0f6] hover:underline"
                >
                  <CreditCard className="w-3.5 h-3.5" />
                  <span>{t('Rekvizitlar va Soliq.uz OFD maʼlumotlarini koʻrish', script)}</span>
                </button>
              </div>
            ) : (
              <div className="space-y-2">
                {mergedRecentOrders.map((item, idx) => (
                  <div
                    key={`${item.id}-${idx}`}
                    className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200/80 dark:border-slate-800 flex items-center justify-between gap-3 text-xs"
                  >
                    <div className="min-w-0 space-y-0.5">
                      <div className="font-extrabold text-slate-800 dark:text-white truncate">
                        {t(item.title, script)}
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400">
                        <span>{item.provider}</span>
                        {item.dateDisplay ? ` · ${item.dateDisplay}` : ''}
                        {item.id ? ` · #${item.id}` : ''}
                      </div>
                    </div>

                    <div className="text-right shrink-0 space-y-0.5">
                      <div className="font-black text-[#58cc02] tabular-nums">
                        {item.amountDisplay}
                      </div>
                      <div className="text-[10px] font-bold text-slate-500 dark:text-slate-400">
                        {item.status === 'paid'
                          ? t("To'landi ✓", script)
                          : t('Kutilmoqda', script)}
                      </div>
                    </div>
                  </div>
                ))}

                <button
                  type="button"
                  onClick={() => {
                    playTokenTap();
                    if (onOpenBillingTerminal) {
                      onOpenBillingTerminal({ tab: 'financials' });
                    }
                  }}
                  className="w-full pt-1 text-center text-xs font-extrabold text-[#1cb0f6] hover:underline"
                >
                  {t('Barcha fiskal cheklarni yuklab olish →', script)}
                </button>
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
}
