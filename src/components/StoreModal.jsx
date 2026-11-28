import React, { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertCircle,
  ArrowLeft,
  Building2,
  Check,
  CheckCircle2,
  Copy,
  CreditCard,
  Crown,
  Download,
  Flame,
  Gem,
  Heart,
  Infinity as InfinityIcon,
  Loader2,
  Lock,
  QrCode,
  Receipt,
  ShieldCheck,
  Smartphone,
  Sparkles,
  X,
} from 'lucide-react';
import { t } from '../data/courses';
import {
  FINANCIAL_COMPANY_INFO,
  GEM_PACKS,
  PAYMENT_METHODS,
  PROMO_CODES,
  SUBSCRIPTION_PLANS,
  formatMoney,
} from '../data/pricing';
import { playError, playFanfare, playSuccess, playTokenTap } from '../utils/audio';
import { MascotFallback } from './Mascot';

function formatCardNumber(value) {
  const digits = value.replace(/\D/g, '').slice(0, 16);
  return digits.replace(/(\d{4})(?=\d)/g, '$1 ');
}

function formatExpiry(value) {
  const digits = value.replace(/\D/g, '').slice(0, 4);
  if (digits.length >= 3) {
    return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  }
  return digits;
}

function detectCardNetwork(cardNumber) {
  const clean = cardNumber.replace(/\D/g, '');
  if (clean.startsWith('8600') || clean.startsWith('5614')) return 'UZCARD';
  if (clean.startsWith('9860')) return 'HUMO';
  if (clean.startsWith('4')) return 'VISA';
  if (clean.startsWith('5')) return 'MASTERCARD';
  return 'BANK CARD';
}

/**
 * Deterministic crisp SVG QR-code generator for invoice & Soliq.uz fiscal receipt
 */
function CrispQrCode({ seed = 'LINGOUZ-2026', size = 112 }) {
  const cells = 15;
  const matrix = [];
  let hash = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }

  const isFinder = (r, c) => {
    const inTopLeft = r < 4 && c < 4;
    const inTopRight = r < 4 && c >= cells - 4;
    const inBottomLeft = r >= cells - 4 && c < 4;
    return inTopLeft || inTopRight || inBottomLeft;
  };

  for (let r = 0; r < cells; r++) {
    const row = [];
    for (let c = 0; c < cells; c++) {
      if (isFinder(r, c)) {
        const localR = r >= cells - 4 ? r - (cells - 4) : r;
        const localC = c >= cells - 4 ? c - (cells - 4) : c;
        const border =
          localR === 0 || localR === 3 || localC === 0 || localC === 3;
        const center = localR >= 1 && localR <= 2 && localC >= 1 && localC <= 2;
        row.push(border || center);
      } else {
        const bit = ((hash >>> ((r * cells + c) % 24)) ^ (r * 7 + c * 13)) & 1;
        row.push(Boolean(bit));
      }
    }
    matrix.push(row);
  }

  return (
    <div
      style={{ width: size, height: size }}
      className="p-2 rounded-2xl bg-white text-slate-950 shadow-md inline-flex items-center justify-center shrink-0"
    >
      <svg
        viewBox={`0 0 ${cells} ${cells}`}
        className="w-full h-full"
        shapeRendering="crispEdges"
        aria-label="Fiskal QR Kod"
      >
        {matrix.map((row, rIdx) =>
          row.map((filled, cIdx) =>
            filled ? (
              <rect
                key={`${rIdx}-${cIdx}`}
                x={cIdx}
                y={rIdx}
                width={1}
                height={1}
                fill="#020617"
              />
            ) : null
          )
        )}
      </svg>
    </div>
  );
}

/**
 * Duolingo-Style In-App Super Checkout & Gem Store Modal:
 * - Smooth AnimatePresence step transitions (Select -> Provider/Details -> OTP/Redirect -> Success Celebration)
 * - Live /api/payments/create-checkout with automatic Sandbox (Test Rejimi) fallback
 * - Instant promo code visual feedback (UZBEK10, LINGO20, TALABA30)
 * - Confetti + Fanfare + Sherik celebrating on completion
 */
export default function StoreModal({
  gems,
  hearts,
  isSuper,
  activePlanId = 'free',
  streakFreezeOwned,
  script = 'lat',
  initialTab = 'plans',
  initialSelectedPlan = 'super',
  initialBillingCycle = 'yearly',
  initialSelectedGemPack = null,
  transactions = [],
  onRefillHearts,
  onBuyStreakFreeze,
  onActivateSuper,
  onPurchaseGems,
  onClose,
  userId = null,
}) {
  const [activeTab, setActiveTab] = useState(
    initialSelectedGemPack ? 'gems' : initialTab
  ); // 'plans' | 'gems' | 'financials'
  const [selectedPlanId, setSelectedPlanId] = useState(
    initialSelectedPlan === 'free' ? 'super' : initialSelectedPlan
  );
  const [selectedGemPackId, setSelectedGemPackId] = useState(
    initialSelectedGemPack || 'gems-750'
  );
  const [billingCycle, setBillingCycle] = useState(initialBillingCycle); // 'monthly' | 'yearly'
  const [currency, setCurrency] = useState('UZS'); // 'UZS' | 'USD'
  const [selectedProvider, setSelectedProvider] = useState('click');
  const [paymentMode, setPaymentMode] = useState('form'); // 'form' | 'qr'

  // Payer inputs
  const [phoneInput, setPhoneInput] = useState('+998 90 123 45 67');
  const [cardNumber, setCardNumber] = useState('8600 4904 7812 3491');
  const [cardExpiry, setCardExpiry] = useState('09/28');
  const [cardCvv, setCardCvv] = useState('742');
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [promoError, setPromoError] = useState('');
  const [inputError, setInputError] = useState('');

  // Interactive Checkout Step State: 'select' | 'otp' | 'processing' | 'receipt'
  const [checkoutStep, setCheckoutStep] = useState('select');
  const [checkoutMode, setCheckoutMode] = useState('sandbox'); // 'sandbox' | 'live'
  const [isCreatingCheckout, setIsCreatingCheckout] = useState(false);
  const [pendingOrder, setPendingOrder] = useState(null);
  const [generatedOtp, setGeneratedOtp] = useState('749204');
  const [otpInput, setOtpInput] = useState('');
  const [otpError, setOtpError] = useState('');
  const [otpSecondsLeft, setOtpSecondsLeft] = useState(119);
  const [latestReceipt, setLatestReceipt] = useState(null);
  const [copiedAccount, setCopiedAccount] = useState(false);

  const paidPlans = SUBSCRIPTION_PLANS.filter((p) => p.id !== 'free');
  const currentPlan =
    paidPlans.find((p) => p.id === selectedPlanId) || paidPlans[0];
  const currentGemPack =
    GEM_PACKS.find((g) => g.id === selectedGemPackId) || GEM_PACKS[1];
  const providerObj =
    PAYMENT_METHODS.find((m) => m.id === selectedProvider) || PAYMENT_METHODS[0];

  // Countdown timer during OTP verification step
  useEffect(() => {
    if (checkoutStep !== 'otp') return;
    const interval = setInterval(() => {
      setOtpSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, [checkoutStep]);

  // Calculate base price, promo discount, and final total
  const baseUzs =
    billingCycle === 'yearly'
      ? currentPlan.yearlyTotalUzs
      : currentPlan.monthlyUzs;
  const baseUsd =
    billingCycle === 'yearly'
      ? currentPlan.yearlyTotalUsd
      : currentPlan.monthlyUsd;

  const discountRate = appliedPromo ? appliedPromo.discountPercent / 100 : 0;
  const discountUzs = Math.round(baseUzs * discountRate);
  const discountUsd = Number((baseUsd * discountRate).toFixed(2));

  const finalUzs = Math.max(0, baseUzs - discountUzs);
  const finalUsd = Math.max(0, Number((baseUsd - discountUsd).toFixed(2)));

  const handleApplyPromo = (overrideCode) => {
    playTokenTap();
    const raw =
      typeof overrideCode === 'string' ? overrideCode : promoInput;
    const clean = raw.trim().toUpperCase();
    if (!clean) {
      setPromoError("Iltimos, promo-kodni kiriting (masalan: LINGO20)");
      return;
    }
    if (PROMO_CODES[clean]) {
      playSuccess();
      setPromoInput(clean);
      setAppliedPromo(PROMO_CODES[clean]);
      setPromoError('');
    } else {
      playError();
      setAppliedPromo(null);
      setPromoError(
        "Promo-kod topilmadi (Faol kodlar: UZBEK10, LINGO20, TALABA30)"
      );
    }
  };

  const validatePaymentDetails = () => {
    if (providerObj.inputType === 'phone' && paymentMode === 'qr') {
      setInputError('');
      return true;
    }
    if (providerObj.inputType === 'phone') {
      const digits = phoneInput.replace(/\D/g, '');
      if (digits.length < 9) {
        setInputError(
          "Iltimos, to'g'ri telefon raqamini kiriting (+998 XX XXX XX XX)"
        );
        return false;
      }
    } else {
      const cardDigits = cardNumber.replace(/\D/g, '');
      const expDigits = cardExpiry.replace(/\D/g, '');
      if (cardDigits.length < 16) {
        setInputError("Iltimos, 16 xonali karta raqamini to'liq kiriting");
        return false;
      }
      if (expDigits.length < 4) {
        setInputError('Karta amal qilish muddatini kiriting (OO/YY)');
        return false;
      }
      if (
        selectedProvider === 'visa_mc' &&
        cardCvv.replace(/\D/g, '').length < 3
      ) {
        setInputError('CVV kodni kiriting (3 raqam)');
        return false;
      }
    }
    setInputError('');
    return true;
  };

  // Request checkout session from backend with graceful Sandbox fallback
  const requestBackendCheckout = async ({ itemId, cycle }) => {
    setIsCreatingCheckout(true);
    try {
      const response = await fetch('/api/payments/create-checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          itemId,
          billingCycle: cycle,
          provider: selectedProvider,
          promoCode: appliedPromo?.code || undefined,
          userId: userId || undefined,
        }),
      });
      if (response.ok) {
        const data = await response.json();
        return {
          mode: data.mode === 'live' ? 'live' : 'sandbox',
          orderId:
            data.orderId ||
            `INV-${Math.floor(100000 + Math.random() * 900000)}`,
          amountUzs: data.amountUzs,
          checkoutUrl: data.checkoutUrl || null,
        };
      }
    } catch {
      // Static preview or offline fallback -> run Sandbox mode seamlessly
    } finally {
      setIsCreatingCheckout(false);
    }
    return {
      mode: 'sandbox',
      orderId: `INV-${Math.floor(100000 + Math.random() * 900000)}`,
      amountUzs: null,
      checkoutUrl: null,
    };
  };

  // Start checkout / OTP step for subscription plan
  const handleInitiateSubscriptionPayment = async () => {
    if (!validatePaymentDetails()) {
      playError();
      return;
    }
    playSuccess();

    const checkout = await requestBackendCheckout({
      itemId: currentPlan.id,
      cycle: billingCycle,
    });
    setCheckoutMode(checkout.mode);

    if (
      checkout.mode === 'live' &&
      typeof checkout.checkoutUrl === 'string' &&
      checkout.checkoutUrl.startsWith('https://')
    ) {
      window.location.assign(checkout.checkoutUrl);
      return;
    }

    const code = String(Math.floor(100000 + Math.random() * 900000));
    setGeneratedOtp(code);
    setOtpInput(code);
    setOtpError('');
    setOtpSecondsLeft(119);

    const maskedSource =
      providerObj.inputType === 'phone'
        ? paymentMode === 'qr'
          ? `${providerObj.name} QR-Invoys`
          : phoneInput
        : `${detectCardNetwork(cardNumber)} •••• ${cardNumber.replace(/\D/g, '').slice(-4)}`;

    setPendingOrder({
      orderType: 'subscription',
      invoiceId: checkout.orderId,
      mode: checkout.mode,
      planId: currentPlan.id,
      billingCycle,
      itemTitle: `${currentPlan.name} (${
        billingCycle === 'yearly' ? 'Yillik · 12 oy' : 'Oylik · 1 oy'
      })`,
      provider: providerObj.name,
      maskedSource,
      amountFormatted: formatMoney(
        checkout.amountUzs ?? finalUzs,
        finalUsd,
        currency
      ),
      bonusGems: currentPlan.id === 'family' ? 300 : 150,
    });
    setCheckoutStep('otp');
  };

  // Start checkout / OTP step for Gem Pack purchase
  const handleInitiateGemPurchase = async (pack) => {
    const targetPack = pack || currentGemPack;
    setSelectedGemPackId(targetPack.id);
    playSuccess();

    const checkout = await requestBackendCheckout({
      itemId: targetPack.id,
      cycle: null,
    });
    setCheckoutMode(checkout.mode);

    if (
      checkout.mode === 'live' &&
      typeof checkout.checkoutUrl === 'string' &&
      checkout.checkoutUrl.startsWith('https://')
    ) {
      window.location.assign(checkout.checkoutUrl);
      return;
    }

    const code = String(Math.floor(100000 + Math.random() * 900000));
    setGeneratedOtp(code);
    setOtpInput(code);
    setOtpError('');
    setOtpSecondsLeft(119);

    const totalGems = targetPack.gems + (targetPack.bonus || 0);
    setPendingOrder({
      orderType: 'gems',
      invoiceId: checkout.orderId,
      mode: checkout.mode,
      itemTitle: `${targetPack.title} (+${totalGems} olmos)`,
      provider: providerObj.name,
      maskedSource: phoneInput,
      amountFormatted: formatMoney(
        checkout.amountUzs ?? targetPack.priceUzs,
        targetPack.priceUsd,
        currency
      ),
      gemsAdded: totalGems,
    });
    setCheckoutStep('otp');
  };

  // Verify OTP and process payment with celebration fanfare + confetti
  const handleConfirmOtpAndPay = () => {
    const cleanOtp = otpInput.replace(/\D/g, '');
    if (cleanOtp.length < 4) {
      playError();
      setOtpError('Tasdiqlash kodini kiriting');
      return;
    }

    playTokenTap();
    setOtpError('');
    setCheckoutStep('processing');

    setTimeout(() => {
      playFanfare();
      try {
        confetti({
          particleCount: 95,
          spread: 75,
          origin: { y: 0.58 },
        });
      } catch {
        // ignore confetti error in headless environments
      }

      const fiscalId = `UZ-OFD-${Math.floor(10000000 + Math.random() * 90000000)}`;
      const fiscalModule = `LG${Math.floor(1000000000 + Math.random() * 9000000000)}`;
      const receipt = {
        id: fiscalId,
        fiscalModule,
        invoiceId: pendingOrder.invoiceId,
        orderType: pendingOrder.orderType,
        date: new Date().toLocaleString('uz-UZ', {
          year: 'numeric',
          month: '2-digit',
          day: '2-digit',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        }),
        itemTitle: pendingOrder.itemTitle,
        provider: pendingOrder.provider,
        maskedSource: pendingOrder.maskedSource,
        amountFormatted: pendingOrder.amountFormatted,
        taxNote: 'QQS 0% (IT-Park Rezidenti)',
        planId: pendingOrder.planId,
        billingCycle: pendingOrder.billingCycle,
        bonusGems: pendingOrder.bonusGems,
        gemsAdded: pendingOrder.gemsAdded,
      };

      setLatestReceipt(receipt);
      if (pendingOrder.orderType === 'subscription') {
        onActivateSuper(receipt);
      } else if (pendingOrder.orderType === 'gems' && onPurchaseGems) {
        onPurchaseGems(pendingOrder.gemsAdded, receipt);
      }
      setCheckoutStep('receipt');
    }, 850);
  };

  const handleDownloadReceipt = (receipt) => {
    playTokenTap();
    const content = [
      '============================================',
      '     OʻZBEKISTON RESPUBLIKASI SOLIQ QOʻMITASI',
      '             FISKAL ELEKTRON CHEK',
      '============================================',
      `Korxona:        ${FINANCIAL_COMPANY_INFO.legalName}`,
      `STIR (INN):     ${FINANCIAL_COMPANY_INFO.inn}`,
      `Soliq maqomi:   ${FINANCIAL_COMPANY_INFO.itParkCert}`,
      '--------------------------------------------',
      `Fiskal ID:      ${receipt.id}`,
      `Fiskal Modul:   ${receipt.fiscalModule || 'LG9940218490'}`,
      `Invoys raqami:  ${receipt.invoiceId || 'INV-2026'}`,
      `Sana va vaqt:   ${receipt.date}`,
      '--------------------------------------------',
      `Xizmat / Mahsulot: ${receipt.itemTitle}`,
      `Toʻlov tizimi:     ${receipt.provider} (${receipt.maskedSource || ''})`,
      `QQS (0%):          0 soʻm`,
      `JAMI TOʻLANDI:     ${receipt.amountFormatted}`,
      '--------------------------------------------',
      'Toʻlovingiz uchun rahmat! LingoUz — CEFR A0–C1',
      '============================================',
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${receipt.id}-lingouz-chek.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t("LingoUz To'lov Terminali va Do'koni", script)}
      className="fixed inset-0 z-50 bg-slate-950/78 backdrop-blur-xl flex items-center justify-center p-3 sm:p-5 overflow-y-auto"
    >
      <div className="apple-glass rounded-3xl max-w-3xl w-full max-h-[92dvh] overflow-y-auto p-5 sm:p-7 pb-safe space-y-6">
        {/* Top Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl apple-glass-emerald flex items-center justify-center text-[#58cc02]">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-extrabold text-[#58cc02] uppercase tracking-wider">
                  {t("Xavfsiz Milliy va Xalqaro To'lov Terminali", script)}
                </span>
                {checkoutMode === 'sandbox' && (
                  <span className="px-2 py-0.5 rounded-md bg-amber-500/15 border border-amber-500/30 text-amber-700 dark:text-amber-300 font-mono text-[10px] font-extrabold">
                    {t('Sandbox (Test Rejimi)', script)}
                  </span>
                )}
              </div>
              <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white">
                {t("LingoUz Billing & Do'kon", script)}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Currency Switcher (UZS / USD) */}
            <div className="apple-glass-well p-1 rounded-xl flex items-center text-xs font-extrabold">
              <button
                type="button"
                onClick={() => {
                  playTokenTap();
                  setCurrency('UZS');
                }}
                className={`px-2.5 py-1 rounded-lg transition-all ${
                  currency === 'UZS'
                    ? 'bg-emerald-400 text-slate-950'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:text-white'
                }`}
              >
                UZS (soʻm)
              </button>
              <button
                type="button"
                onClick={() => {
                  playTokenTap();
                  setCurrency('USD');
                }}
                className={`px-2.5 py-1 rounded-lg transition-all ${
                  currency === 'USD'
                    ? 'bg-emerald-400 text-slate-950'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:text-white'
                }`}
              >
                USD ($)
              </button>
            </div>

            <div className="px-3 py-1.5 rounded-xl apple-glass-pill text-xs font-extrabold text-[#1cb0f6] tabular-nums flex items-center gap-1.5">
              <Gem className="w-3.5 h-3.5 text-[#1cb0f6]" />
              <span>
                {gems} {t('olmos', script)}
              </span>
            </div>

            <button
              type="button"
              onClick={() => {
                playTokenTap();
                onClose();
              }}
              aria-label={t('Yopish', script)}
              className="btn-tactile p-2 rounded-xl apple-glass-pill text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Navigation Tabs (hidden while in OTP / Processing / Receipt steps to keep focus) */}
        {checkoutStep === 'select' && (
          <div className="grid grid-cols-3 gap-2 p-1.5 rounded-2xl apple-glass-well">
            <button
              type="button"
              onClick={() => {
                playTokenTap();
                setActiveTab('plans');
              }}
              className={`btn-tactile py-2.5 px-3 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 ${
                activeTab === 'plans'
                  ? 'btn-emerald'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:text-white hover:bg-white/5'
              }`}
            >
              <Crown className="w-3.5 h-3.5" />
              <span>{t('Tariflar & Toʻlov', script)}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                playTokenTap();
                setActiveTab('gems');
              }}
              className={`btn-tactile py-2.5 px-3 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 ${
                activeTab === 'gems'
                  ? 'btn-emerald'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:text-white hover:bg-white/5'
              }`}
            >
              <Gem className="w-3.5 h-3.5" />
              <span>{t('Olmoslar & Doʻkon', script)}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                playTokenTap();
                setActiveTab('financials');
              }}
              className={`btn-tactile py-2.5 px-3 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 ${
                activeTab === 'financials'
                  ? 'btn-emerald'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:text-white hover:bg-white/5'
              }`}
            >
              <Receipt className="w-3.5 h-3.5" />
              <span>
                {t('Cheklar & Rekvizit', script)}
                {transactions.length > 0 ? ` (${transactions.length})` : ''}
              </span>
            </button>
          </div>
        )}

        {/* Smooth Duolingo-Style Step Transitions */}
        <AnimatePresence mode="wait">
          {/* =====================================================================
              STEP 2: LIVE SMS OTP / INVOICE VERIFICATION SCREEN
             ===================================================================== */}
          {checkoutStep === 'otp' && pendingOrder && (
            <motion.div
              key="step-otp"
              initial={{ opacity: 0, y: 14, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-5"
            >
              <button
                type="button"
                onClick={() => {
                  playTokenTap();
                  setCheckoutStep('select');
                }}
                className="inline-flex items-center gap-1.5 text-xs font-extrabold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:text-white"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>{t("Orqaga — to'lov ma'lumotlarini o'zgartirish", script)}</span>
              </button>

              {/* Simulated Live SMS Push Notification Banner */}
              <div className="p-4 rounded-2xl apple-glass-emerald border border-emerald-300/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-slate-950/40 flex items-center justify-center text-[#58cc02] shrink-0">
                    <Smartphone className="w-5 h-5" />
                  </div>
                  <div className="space-y-0.5 text-xs">
                    <div className="font-extrabold text-slate-900 dark:text-white flex flex-wrap items-center gap-2">
                      <span>SMS Xabarnoma · {pendingOrder.provider}</span>
                      <span className="px-2 py-0.5 rounded bg-amber-500/20 border border-amber-500/30 text-amber-800 dark:text-amber-300 font-mono text-[10px] font-extrabold">
                        {t('Sandbox (Test Rejimi)', script)}
                      </span>
                    </div>
                    <p className="text-emerald-800 dark:text-emerald-100">
                      {t("LingoUz to'lovini tasdiqlash kodi:", script)}{' '}
                      <span className="font-mono text-sm font-extrabold text-amber-700 dark:text-amber-300 underline">
                        {generatedOtp}
                      </span>
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    playTokenTap();
                    setOtpInput(generatedOtp);
                  }}
                  className="btn-tactile btn-amber px-3.5 py-2 rounded-xl text-xs font-extrabold shrink-0"
                >
                  {t('Kodni kiritish', script)} ({generatedOtp})
                </button>
              </div>

              {/* Invoice Details & OTP Input Card */}
              <div className="p-6 rounded-3xl apple-glass-well space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
                  <div>
                    <span className="font-mono text-[11px] text-emerald-400 font-bold">
                      {pendingOrder.invoiceId} · {pendingOrder.provider}
                    </span>
                    <h3 className="text-lg font-extrabold text-slate-900 dark:text-white mt-0.5">
                      {t(pendingOrder.itemTitle, script)}
                    </h3>
                    <p className="text-xs text-slate-400">
                      {t('Manba:', script)} {pendingOrder.maskedSource}
                    </p>
                  </div>

                  <div className="text-right">
                    <div className="text-xs text-slate-400">{t("To'lov summasi", script)}</div>
                    <div className="text-2xl font-extrabold text-[#58cc02] font-mono tabular-nums">
                      {pendingOrder.amountFormatted}
                    </div>
                  </div>
                </div>

                <div className="space-y-2 max-w-md mx-auto text-center">
                  <label className="text-xs font-extrabold text-slate-700 dark:text-slate-200 block">
                    {t('6 xonali SMS tasdiqlash kodini kiriting:', script)}
                  </label>
                  <input
                    type="text"
                    maxLength={6}
                    value={otpInput}
                    onChange={(e) => {
                      setOtpInput(e.target.value.replace(/\D/g, ''));
                      setOtpError('');
                    }}
                    placeholder="••••••"
                    className="w-full text-center tracking-[0.5em] text-2xl font-mono font-extrabold py-3.5 px-4 rounded-2xl apple-glass-pill text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-400"
                  />
                  <div className="flex items-center justify-between text-[11px] text-slate-400 px-1">
                    <span>
                      {t('Qolgan vaqt:', script)}{' '}
                      <strong className="font-mono text-[#58cc02]">
                        0{Math.floor(otpSecondsLeft / 60)}:
                        {String(otpSecondsLeft % 60).padStart(2, '0')}
                      </strong>
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        playTokenTap();
                        const nextCode = String(
                          Math.floor(100000 + Math.random() * 900000)
                        );
                        setGeneratedOtp(nextCode);
                        setOtpInput(nextCode);
                        setOtpSecondsLeft(119);
                      }}
                      className="text-[#1cb0f6] font-bold hover:underline"
                    >
                      {t('Kodni qayta yuborish', script)}
                    </button>
                  </div>
                  {otpError && (
                    <p className="text-xs text-rose-300 font-bold">{t(otpError, script)}</p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={handleConfirmOtpAndPay}
                  className="btn-tactile btn-emerald w-full py-4 rounded-2xl text-sm sm:text-base font-extrabold flex items-center justify-center gap-2"
                >
                  <Lock className="w-4 h-4" />
                  <span>
                    {pendingOrder.amountFormatted} {t("to'lovni tasdiqlash", script)}
                  </span>
                </button>
              </div>
            </motion.div>
          )}

          {/* =====================================================================
              STEP 3: BANK PROCESSING SCREEN
             ===================================================================== */}
          {checkoutStep === 'processing' && pendingOrder && (
            <motion.div
              key="step-processing"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.16 }}
              className="py-14 px-6 rounded-3xl apple-glass-well text-center space-y-4"
            >
              <div className="w-16 h-16 rounded-2xl apple-glass-emerald mx-auto flex items-center justify-center text-[#58cc02]">
                <Loader2 className="w-8 h-8 animate-spin" />
              </div>
              <div className="space-y-1">
                <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
                  {t("To'lov amalga oshirilmoqda...", script)}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 max-w-md mx-auto">
                  {pendingOrder.provider}{' '}
                  {t(
                    "orqali tranzaksiya tasdiqlanmoqda va Soliq.uz OFD fiskal QR-cheki shakllantirilmoqda.",
                    script
                  )}
                </p>
              </div>
            </motion.div>
          )}

          {/* =====================================================================
              STEP 4: DUOLINGO CELEBRATION & SOLIQ.UZ FISCAL QR RECEIPT SCREEN
             ===================================================================== */}
          {checkoutStep === 'receipt' && latestReceipt && (
            <motion.div
              key="step-receipt"
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-5"
            >
              <div className="p-6 rounded-3xl apple-glass-emerald border border-emerald-300/40 space-y-5">
                {/* Sherik Celebration Banner */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/15 pb-4">
                  <div className="flex items-center gap-4">
                    <div className="w-20 h-20 rounded-3xl bg-slate-950/35 border border-white/20 flex items-center justify-center shrink-0">
                      <MascotFallback mood="celebrating" size={76} />
                    </div>
                    <div className="space-y-1">
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs font-extrabold text-emerald-800 dark:text-emerald-200 uppercase">
                        <CheckCircle2 className="w-4 h-4 text-[#58cc02]" />
                        <span>{t('TABRIKLAYMIZ! TOʻLOV TASDIQLANDI', script)}</span>
                      </span>
                      <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
                        {t(latestReceipt.itemTitle, script)}
                      </h3>
                      <p className="text-xs font-semibold text-emerald-800 dark:text-emerald-100">
                        {t(
                          'Sherik siz bilan faxrlanadi! Barcha imtiyozlar darhol hisobingizga qoʻshildi.',
                          script
                        )}
                      </p>
                    </div>
                  </div>

                  <div className="text-left sm:text-right shrink-0">
                    <span className="text-xs font-semibold text-emerald-800 dark:text-emerald-100">
                      {t("To'langan summa:", script)}
                    </span>
                    <div className="text-2xl font-extrabold text-slate-900 dark:text-white font-mono tabular-nums">
                      {latestReceipt.amountFormatted}
                    </div>
                  </div>
                </div>

                {/* Unlocked Perks / Gems Celebration Summary */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {latestReceipt.orderType === 'gems' ? (
                    <>
                      <div className="p-3 rounded-2xl apple-glass-well flex items-center gap-2.5">
                        <Gem className="w-5 h-5 text-[#1cb0f6] shrink-0" />
                        <div>
                          <div className="text-xs font-black text-slate-900 dark:text-white">
                            +{latestReceipt.gemsAdded} {t('Olmos', script)}
                          </div>
                          <div className="text-[11px] text-slate-400">
                            {t('Balansga qoʻshildi', script)}
                          </div>
                        </div>
                      </div>
                      <div className="p-3 rounded-2xl apple-glass-well flex items-center gap-2.5">
                        <Heart className="w-5 h-5 text-rose-400 shrink-0" />
                        <div>
                          <div className="text-xs font-black text-slate-900 dark:text-white">
                            {t('Yurak & Streak Freeze', script)}
                          </div>
                          <div className="text-[11px] text-slate-400">
                            {t('Doʻkonda tayyor', script)}
                          </div>
                        </div>
                      </div>
                      <div className="p-3 rounded-2xl apple-glass-well flex items-center gap-2.5">
                        <ShieldCheck className="w-5 h-5 text-[#58cc02] shrink-0" />
                        <div>
                          <div className="text-xs font-black text-slate-900 dark:text-white">
                            Soliq.uz OFD
                          </div>
                          <div className="text-[11px] text-slate-400">
                            {t('Rasmiy QR-chek', script)}
                          </div>
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="p-3 rounded-2xl apple-glass-well flex items-center gap-2.5">
                        <InfinityIcon className="w-5 h-5 text-[#58cc02] shrink-0" />
                        <div>
                          <div className="text-xs font-black text-slate-900 dark:text-white">
                            {t('Cheksiz Yuraklar ∞', script)}
                          </div>
                          <div className="text-[11px] text-slate-400">
                            {t('Xatolarsiz erkin dars', script)}
                          </div>
                        </div>
                      </div>
                      <div className="p-3 rounded-2xl apple-glass-well flex items-center gap-2.5">
                        <Crown className="w-5 h-5 text-amber-300 shrink-0" />
                        <div>
                          <div className="text-xs font-black text-slate-900 dark:text-white">
                            {t('Boss Checkpointlar', script)}
                          </div>
                          <div className="text-[11px] text-slate-400">
                            {t('100% reklamasiz muhit', script)}
                          </div>
                        </div>
                      </div>
                      <div className="p-3 rounded-2xl apple-glass-well flex items-center gap-2.5">
                        <Gem className="w-5 h-5 text-[#1cb0f6] shrink-0" />
                        <div>
                          <div className="text-xs font-black text-slate-900 dark:text-white">
                            +{latestReceipt.bonusGems || 150} {t('Bonus Olmos', script)}
                          </div>
                          <div className="text-[11px] text-slate-400">
                            {t('Sovgʻa sifatida berildi', script)}
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                </div>

                {/* Official Fiscal Receipt Breakdown + Crisp QR Code */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center p-4 rounded-2xl apple-glass-well">
                  <div className="md:col-span-8 space-y-2 text-xs">
                    <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                      <span>{t('Soliq.uz Fiskal ID:', script)}</span>
                      <span className="font-mono font-extrabold text-[#58cc02]">
                        {latestReceipt.id}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                      <span>{t('Fiskal modul (FM):', script)}</span>
                      <span className="font-mono font-bold text-slate-900 dark:text-white">
                        {latestReceipt.fiscalModule}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                      <span>{t('Korxona va STIR:', script)}</span>
                      <span className="font-bold text-slate-900 dark:text-white">
                        {FINANCIAL_COMPANY_INFO.legalName} ({FINANCIAL_COMPANY_INFO.inn})
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                      <span>{t("To'lov usuli:", script)}</span>
                      <span className="font-bold text-[#1cb0f6]">
                        {latestReceipt.provider} · {latestReceipt.maskedSource}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                      <span>{t('Sana va vaqt:', script)}</span>
                      <span className="font-mono text-slate-700 dark:text-slate-200">
                        {latestReceipt.date}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                      <span>{t('QQS stavkasi:', script)}</span>
                      <span className="font-mono text-[#58cc02]">{latestReceipt.taxNote}</span>
                    </div>
                  </div>

                  <div className="md:col-span-4 flex flex-col items-center justify-center gap-2 text-center">
                    <CrispQrCode seed={latestReceipt.id} size={112} />
                    <span className="font-mono text-[10px] text-slate-600 dark:text-slate-300">
                      Soliq.uz OFD Tekshiruv QR
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleDownloadReceipt(latestReceipt)}
                    className="btn-tactile apple-glass-pill hover:bg-white/15 px-4 py-3 rounded-xl text-xs font-extrabold text-slate-900 dark:text-white flex items-center gap-2"
                  >
                    <Download className="w-4 h-4 text-[#58cc02]" />
                    <span>{t('Fiskal chekni yuklab olish (.TXT)', script)}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      playTokenTap();
                      setCheckoutStep('select');
                    }}
                    className="btn-tactile apple-glass-pill hover:bg-white/15 px-4 py-3 rounded-xl text-xs font-extrabold text-slate-700 dark:text-slate-200"
                  >
                    {t("Do'konga qaytish", script)}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      playTokenTap();
                      onClose();
                    }}
                    className="btn-tactile btn-amber flex-1 py-3 px-5 rounded-xl text-xs sm:text-sm font-extrabold"
                  >
                    {t("Darsga o'tish (Super Lingo Faol)", script)}
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {/* =====================================================================
              STEP 1 (DEFAULT): TAB 1 — SUBSCRIPTION PLANS & PAYMENT FORM
             ===================================================================== */}
          {checkoutStep === 'select' && activeTab === 'plans' && (
            <motion.div
              key="step-select-plans"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.16 }}
              className="space-y-4"
            >
              {/* Compact Plan + Billing Period Selector Row */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-stretch">
                {/* Plan Selection Cards (Super Lingo vs Family/Group) */}
                <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {paidPlans.map((plan) => {
                    const isSelected = selectedPlanId === plan.id;
                    const monthlyDisplay =
                      billingCycle === 'yearly'
                        ? formatMoney(plan.yearlyMonthlyUzs, plan.yearlyMonthlyUsd, currency)
                        : formatMoney(plan.monthlyUzs, plan.monthlyUsd, currency);
                    const totalDisplay =
                      billingCycle === 'yearly'
                        ? formatMoney(plan.yearlyTotalUzs, plan.yearlyTotalUsd, currency)
                        : formatMoney(plan.monthlyUzs, plan.monthlyUsd, currency);

                    return (
                      <button
                        key={plan.id}
                        type="button"
                        onClick={() => {
                          playTokenTap();
                          setSelectedPlanId(plan.id);
                        }}
                        className={`text-left p-3.5 rounded-2xl transition-all flex flex-col justify-between space-y-2 ${
                          isSelected
                            ? plan.id === 'super'
                              ? 'apple-glass-emerald ring-2 ring-emerald-300'
                              : 'apple-glass-amber ring-2 ring-amber-300'
                            : 'apple-glass-well opacity-80 hover:opacity-100'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1.5">
                          <span className="px-2 py-0.5 rounded-md bg-slate-950/40 font-mono text-[10px] font-extrabold text-emerald-200">
                            {t(plan.badge, script)}
                          </span>
                          {activePlanId === plan.id && isSuper && (
                            <span className="px-2 py-0.5 rounded bg-emerald-400 text-slate-950 text-[10px] font-extrabold">
                              FAOL
                            </span>
                          )}
                        </div>

                        <div className="flex items-baseline justify-between gap-2">
                          <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                            {t(plan.name, script)}
                          </h3>
                          <div className="text-right">
                            <div className="text-base font-extrabold text-slate-900 dark:text-white tabular-nums">
                              {monthlyDisplay}
                              <span className="text-[11px] font-normal text-slate-700 dark:text-slate-200">
                                /{t('oy', script)}
                              </span>
                            </div>
                            {billingCycle === 'yearly' && (
                              <div className="text-[10px] font-mono font-bold text-emerald-700 dark:text-emerald-200 tabular-nums">
                                {t('Jami:', script)} {totalDisplay}
                              </div>
                            )}
                          </div>
                        </div>

                        <p className="text-[11px] text-slate-700 dark:text-slate-200/90 line-clamp-1">
                          {plan.id === 'super'
                            ? t('Cheksiz yuraklar ∞ · Reklamasiz · +150 olmos', script)
                            : t('6 ta profil · Cheksiz yuraklar ∞ · +300 olmos', script)}
                        </p>
                      </button>
                    );
                  })}
                </div>

                {/* Billing Cycle Switcher (Monthly vs Yearly -35%) */}
                <div className="md:col-span-4 p-3.5 rounded-2xl apple-glass-well flex flex-col justify-between space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold text-slate-900 dark:text-white">
                      {t("To'lov davri:", script)}
                    </span>
                    <span className="font-mono text-[10px] font-extrabold text-amber-600 dark:text-amber-300">
                      7 kun bepul sinov
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-1.5 apple-glass-pill p-1 rounded-xl">
                    <button
                      type="button"
                      onClick={() => {
                        playTokenTap();
                        setBillingCycle('monthly');
                      }}
                      className={`py-2 px-2 rounded-lg text-xs font-extrabold transition-all ${
                        billingCycle === 'monthly'
                          ? 'btn-emerald'
                          : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:text-white'
                      }`}
                    >
                      {t('Oylik', script)}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        playTokenTap();
                        setBillingCycle('yearly');
                      }}
                      className={`py-2 px-2 rounded-lg text-xs font-extrabold flex items-center justify-center gap-1 transition-all ${
                        billingCycle === 'yearly'
                          ? 'btn-emerald'
                          : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:text-white'
                      }`}
                    >
                      <span>{t('Yillik', script)}</span>
                      <span className="px-1 py-0.5 rounded bg-amber-400 text-slate-950 font-mono text-[9px] font-extrabold">
                        -35%
                      </span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Payment Method & Interactive Card / Phone / QR Form */}
              <div className="p-4 sm:p-5 rounded-3xl apple-glass-well space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-extrabold text-slate-900 dark:text-slate-100 block">
                    {t("1. To'lov tizimini tanlang:", script)}
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                    {PAYMENT_METHODS.map((provider) => {
                      const selected = selectedProvider === provider.id;
                      return (
                        <button
                          key={provider.id}
                          type="button"
                          onClick={() => {
                            playTokenTap();
                            setSelectedProvider(provider.id);
                            setInputError('');
                            if (provider.id === 'visa_mc') {
                              setCardNumber('4242 4242 4242 8891');
                            } else if (provider.id === 'uzcard_humo') {
                              setCardNumber('8600 4904 7812 3491');
                            }
                          }}
                          className={`btn-tactile p-2.5 rounded-2xl text-left transition-all ${
                            selected
                              ? 'apple-glass-pill border-2 border-emerald-300'
                              : 'apple-glass opacity-75 hover:opacity-100'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-1">
                            <span
                              className={`inline-block px-2 py-0.5 rounded-md text-[11px] font-extrabold ${provider.badgeColor}`}
                            >
                              {provider.name}
                            </span>
                          </div>
                          <p className="text-[10px] text-slate-600 dark:text-slate-300 mt-1.5 font-mono">
                            {t(provider.cashback, script)}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* For Click / Payme / Uzum: Switch between Phone Invoice or QR Scan */}
                {providerObj.inputType === 'phone' && (
                  <div className="flex items-center justify-between gap-2 p-2.5 rounded-2xl apple-glass">
                    <span className="text-xs font-bold text-slate-600 dark:text-slate-300 pl-1">
                      {providerObj.name} {t('toʻlov usuli:', script)}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          playTokenTap();
                          setPaymentMode('form');
                        }}
                        className={`px-3 py-1.5 rounded-xl text-xs font-extrabold flex items-center gap-1.5 ${
                          paymentMode === 'form'
                            ? 'btn-emerald'
                            : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:text-white'
                        }`}
                      >
                        <Smartphone className="w-3.5 h-3.5" />
                        <span>{t('Telefon raqam (SMS)', script)}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          playTokenTap();
                          setPaymentMode('qr');
                        }}
                        className={`px-3 py-1.5 rounded-xl text-xs font-extrabold flex items-center gap-1.5 ${
                          paymentMode === 'qr'
                            ? 'btn-emerald'
                            : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:text-white'
                        }`}
                      >
                        <QrCode className="w-3.5 h-3.5" />
                        <span>{t('QR-kod skanerlash', script)}</span>
                      </button>
                    </div>
                  </div>
                )}

                {/* Dynamic Payment Input Form */}
                {providerObj.inputType === 'phone' && paymentMode === 'qr' ? (
                  <div className="p-4 rounded-2xl apple-glass flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <CrispQrCode
                        seed={`${providerObj.id}-${currentPlan.id}-${finalUzs}`}
                        size={96}
                      />
                      <div className="space-y-1">
                        <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-[#58cc02] font-mono text-[10px] font-bold">
                          {providerObj.name} LIVE QR
                        </span>
                        <h4 className="text-sm font-extrabold text-slate-900 dark:text-white">
                          {t(
                            `${providerObj.name} ilovasida QR-kodni skanerlang yoki pastdagi tugmani bosing`,
                            script
                          )}
                        </h4>
                        <p className="text-xs text-slate-600 dark:text-slate-300">
                          {t('Summa:', script)}{' '}
                          <strong className="text-[#58cc02] font-mono">
                            {formatMoney(finalUzs, finalUsd, currency)}
                          </strong>
                        </p>
                      </div>
                    </div>
                  </div>
                ) : providerObj.inputType === 'phone' ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-extrabold text-slate-700 dark:text-slate-200 block">
                        {t(`${providerObj.name} ulangan telefon raqamingiz:`, script)}
                      </label>
                      <div className="relative">
                        <input
                          type="tel"
                          value={phoneInput}
                          onChange={(e) => {
                            setPhoneInput(e.target.value);
                            setInputError('');
                          }}
                          placeholder="+998 90 123 45 67"
                          className="w-full px-3.5 py-2.5 rounded-xl apple-glass-pill text-xs sm:text-sm font-mono font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-400"
                        />
                        <Smartphone className="w-4 h-4 text-slate-400 absolute right-3.5 top-3" />
                      </div>
                      {inputError && (
                        <p className="text-[11px] text-rose-300 font-bold">
                          {t(inputError, script)}
                        </p>
                      )}
                    </div>

                    {/* Promo Code Input with Instant Feedback Badge */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-extrabold text-slate-700 dark:text-slate-200 block">
                        {t('Promo-kod (UZBEK10, LINGO20, TALABA30):', script)}
                      </label>
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          value={promoInput}
                          onChange={(e) => {
                            setPromoInput(e.target.value);
                            setPromoError('');
                          }}
                          placeholder="LINGO20 / UZBEK10"
                          className="flex-1 px-3.5 py-2.5 rounded-xl apple-glass-pill text-xs sm:text-sm font-mono font-bold text-slate-900 dark:text-white uppercase focus:outline-none focus:ring-2 focus:ring-emerald-400"
                        />
                        <button
                          type="button"
                          onClick={() => handleApplyPromo()}
                          className="btn-tactile btn-cyan px-3.5 py-2.5 rounded-xl text-xs font-extrabold shrink-0"
                        >
                          {t("Qo'llash", script)}
                        </button>
                      </div>

                      {appliedPromo && (
                        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#58cc02]/20 border border-[#58cc02]/50 text-[#58cc02] text-[11px] font-extrabold">
                          <Check className="w-3.5 h-3.5 stroke-[3]" />
                          <span>
                            -{appliedPromo.discountPercent}% ({appliedPromo.code}) ·{' '}
                            {t(appliedPromo.label, script)}
                          </span>
                        </div>
                      )}
                      {promoError && (
                        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-rose-500/20 border border-rose-400/40 text-rose-300 text-[11px] font-bold">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{t(promoError, script)}</span>
                        </div>
                      )}
                    </div>
                  </div>
                ) : (
                  /* Bank Card Form (Uzcard / Humo / Visa / Mastercard) */
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                      <div className="sm:col-span-6 space-y-1.5">
                        <div className="flex items-center justify-between text-xs font-extrabold text-slate-700 dark:text-slate-200">
                          <span>{t('Karta raqami (16 raqam):', script)}</span>
                          <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-[#58cc02]">
                            {detectCardNetwork(cardNumber)}
                          </span>
                        </div>
                        <div className="relative">
                          <input
                            type="text"
                            value={cardNumber}
                            onChange={(e) => {
                              setCardNumber(formatCardNumber(e.target.value));
                              setInputError('');
                            }}
                            placeholder="8600 0000 0000 0000"
                            className="w-full px-3.5 py-2.5 rounded-xl apple-glass-pill text-xs sm:text-sm font-mono font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-400"
                          />
                          <CreditCard className="w-4 h-4 text-slate-400 absolute right-3.5 top-3" />
                        </div>
                      </div>

                      <div className="sm:col-span-3 space-y-1.5">
                        <label className="text-xs font-extrabold text-slate-700 dark:text-slate-200 block">
                          {t('Muddati (OO/YY):', script)}
                        </label>
                        <input
                          type="text"
                          value={cardExpiry}
                          onChange={(e) => {
                            setCardExpiry(formatExpiry(e.target.value));
                            setInputError('');
                          }}
                          placeholder="09/28"
                          className="w-full px-3.5 py-2.5 rounded-xl apple-glass-pill text-xs sm:text-sm font-mono font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-400"
                        />
                      </div>

                      <div className="sm:col-span-3 space-y-1.5">
                        <label className="text-xs font-extrabold text-slate-700 dark:text-slate-200 block">
                          {selectedProvider === 'visa_mc'
                            ? 'CVV / CVC:'
                            : t('SMS raqam:', script)}
                        </label>
                        {selectedProvider === 'visa_mc' ? (
                          <input
                            type="password"
                            maxLength={3}
                            value={cardCvv}
                            onChange={(e) => {
                              setCardCvv(e.target.value.replace(/\D/g, ''));
                              setInputError('');
                            }}
                            placeholder="•••"
                            className="w-full px-3.5 py-2.5 rounded-xl apple-glass-pill text-xs sm:text-sm font-mono font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-400"
                          />
                        ) : (
                          <input
                            type="text"
                            value={phoneInput}
                            onChange={(e) => setPhoneInput(e.target.value)}
                            placeholder="+998 90..."
                            className="w-full px-3 py-2.5 rounded-xl apple-glass-pill text-xs font-mono font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-400"
                          />
                        )}
                      </div>
                    </div>

                    {inputError && (
                      <p className="text-[11px] text-rose-300 font-bold">
                        {t(inputError, script)}
                      </p>
                    )}
                  </div>
                )}

                {/* Itemized Financial Summary */}
                <div className="p-4 rounded-2xl apple-glass space-y-2 text-xs">
                  <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                    <span>
                      {t('Tanlangan tarif:', script)}{' '}
                      <strong className="text-slate-900 dark:text-white">
                        {t(currentPlan.name, script)}
                      </strong>{' '}
                      (
                      {billingCycle === 'yearly'
                        ? t('12 oylik', script)
                        : t('1 oylik', script)}
                      )
                    </span>
                    <span className="font-mono font-bold text-slate-900 dark:text-white tabular-nums">
                      {formatMoney(baseUzs, baseUsd, currency)}
                    </span>
                  </div>

                  {appliedPromo && (
                    <div className="flex items-center justify-between text-[#58cc02]">
                      <span>
                        {t('Promo-kod chegirmasi', script)} ({appliedPromo.code} · -
                        {appliedPromo.discountPercent}%):
                      </span>
                      <span className="font-mono font-bold tabular-nums">
                        -{formatMoney(discountUzs, discountUsd, currency)}
                      </span>
                    </div>
                  )}

                  <div className="flex items-center justify-between text-slate-400">
                    <span>{t('QQS (IT-Park rezidenti imtiyozi — 0%):', script)}</span>
                    <span className="font-mono">
                      0 {currency === 'UZS' ? "so'm" : '$'}
                    </span>
                  </div>

                  <div className="pt-2 border-t border-white/15 flex items-center justify-between text-sm font-extrabold text-slate-900 dark:text-white">
                    <span>{t("Jami to'lov summasi:", script)}</span>
                    <span className="text-base text-[#58cc02] font-mono tabular-nums">
                      {formatMoney(finalUzs, finalUsd, currency)}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  disabled={isCreatingCheckout}
                  onClick={handleInitiateSubscriptionPayment}
                  className="btn-tactile btn-emerald w-full py-4 rounded-2xl text-sm sm:text-base font-extrabold flex items-center justify-center gap-2 disabled:opacity-60"
                >
                  {isCreatingCheckout ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <ShieldCheck className="w-5 h-5" />
                  )}
                  <span>
                    {providerObj.name} {t('orqali hoziroq toʻlash —', script)}{' '}
                    {formatMoney(finalUzs, finalUsd, currency)}
                  </span>
                </button>

                <p className="text-[11px] text-slate-400 text-center">
                  {t(FINANCIAL_COMPANY_INFO.refundPolicy, script)}
                </p>
              </div>
            </motion.div>
          )}

          {/* =====================================================================
              TAB 2: GEM POWER-UPS & GEM TOP-UP PACKS
             ===================================================================== */}
          {checkoutStep === 'select' && activeTab === 'gems' && (
            <motion.div
              key="step-select-gems"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.16 }}
              className="space-y-6"
            >
              {/* Gem Top-Up Packages */}
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-sm font-extrabold text-slate-900 dark:text-slate-100">
                    {t('Olmos Sandiqlari (Click / Payme / Uzum / Stripe)', script)}
                  </h3>
                  <span className="text-xs text-slate-400 font-mono">
                    {t('Joriy balans:', script)} {gems}
                  </span>
                </div>

                {/* Compact Gateway Selector for Gem Checkout */}
                <div className="flex flex-wrap items-center gap-1.5">
                  {PAYMENT_METHODS.map((provider) => {
                    const active = selectedProvider === provider.id;
                    return (
                      <button
                        key={provider.id}
                        type="button"
                        onClick={() => {
                          playTokenTap();
                          setSelectedProvider(provider.id);
                        }}
                        className={`px-3 py-1.5 rounded-xl text-xs font-extrabold transition-all ${
                          active
                            ? 'apple-glass-pill border-2 border-emerald-300 text-slate-900 dark:text-white'
                            : 'apple-glass opacity-75 hover:opacity-100 text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        {provider.name}
                      </button>
                    );
                  })}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                  {GEM_PACKS.map((pack) => {
                    const isFocused = selectedGemPackId === pack.id;
                    return (
                      <div
                        key={pack.id}
                        onClick={() => setSelectedGemPackId(pack.id)}
                        className={`p-4 rounded-2xl flex flex-col justify-between space-y-4 cursor-pointer transition-all ${
                          isFocused
                            ? 'apple-glass-cyan ring-2 ring-[#1cb0f6]'
                            : pack.popular
                            ? 'apple-glass-cyan'
                            : 'apple-glass-well'
                        }`}
                      >
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between gap-1">
                            <span className="text-xs font-extrabold text-[#1cb0f6]">
                              {t(pack.title, script)}
                            </span>
                            {pack.popular ? (
                              <span className="px-2 py-0.5 rounded-md bg-[#1cb0f6] text-white font-mono text-[9px] font-extrabold">
                                {t('ENG OMMABOP', script)}
                              </span>
                            ) : pack.bonus > 0 ? (
                              <span className="px-2 py-0.5 rounded-md bg-amber-400 text-slate-950 font-mono text-[10px] font-extrabold">
                                +{pack.bonus} BONUS
                              </span>
                            ) : null}
                          </div>
                          <div className="text-xl font-extrabold text-slate-900 dark:text-white flex items-center gap-1.5 tabular-nums">
                            <Gem className="w-5 h-5 text-[#1cb0f6]" />
                            <span>{pack.gems + pack.bonus}</span>
                          </div>
                        </div>

                        <button
                          type="button"
                          disabled={isCreatingCheckout}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleInitiateGemPurchase(pack);
                          }}
                          className="btn-tactile btn-emerald w-full py-2.5 px-3 rounded-xl text-xs font-extrabold tabular-nums"
                        >
                          {formatMoney(pack.priceUzs, pack.priceUsd, currency)} ·{' '}
                          {t("Hoziroq to'lash", script)}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Gem Power-Ups */}
              <div className="space-y-3 pt-2 border-t border-white/10">
                <h3 className="text-sm font-extrabold text-slate-900 dark:text-slate-100">
                  {t('Olmoslar Evaziga Kuchaytirgichlar', script)}
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {/* Heart Refill */}
                  <div className="p-4 rounded-2xl apple-glass-pill flex flex-col justify-between space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="w-11 h-11 rounded-2xl apple-glass-rose flex items-center justify-center text-rose-300 shrink-0">
                        <Heart className="w-5 h-5 fill-rose-400" />
                      </div>
                      <div>
                        <h4 className="text-sm font-extrabold text-slate-900 dark:text-white">
                          {t("Yuraklarni To'ldirish (5/5)", script)}
                        </h4>
                        <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                          {t("Dars davomida ko'proq xato qilish imkoniyati", script)}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      disabled={isSuper || hearts >= 5 || gems < 50}
                      onClick={() => {
                        if (gems >= 50 && hearts < 5) {
                          playSuccess();
                          onRefillHearts(50);
                        } else {
                          playError();
                        }
                      }}
                      className={`btn-tactile w-full py-2.5 px-4 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 ${
                        isSuper || hearts >= 5
                          ? 'apple-glass-well text-slate-400 cursor-not-allowed'
                          : gems >= 50
                          ? 'btn-rose'
                          : 'apple-glass-well text-slate-400 cursor-not-allowed'
                      }`}
                    >
                      {isSuper || hearts >= 5 ? (
                        <span>{t("Yuraklar to'la (5/5)", script)}</span>
                      ) : (
                        <>
                          <Gem className="w-3.5 h-3.5" />
                          <span>50 · {t("To'ldirish", script)}</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Streak Freeze */}
                  <div className="p-4 rounded-2xl apple-glass-pill flex flex-col justify-between space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="w-11 h-11 rounded-2xl apple-glass-cyan flex items-center justify-center text-[#1cb0f6] shrink-0">
                        <Flame className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-sm font-extrabold text-slate-900 dark:text-white">
                          {t('Zarb Muzlatkich (Streak Freeze)', script)}
                        </h4>
                        <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                          {t("Bir kun dars qoldirilganda zarbingizni saqlab qoladi", script)}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      disabled={streakFreezeOwned || gems < 80}
                      onClick={() => {
                        if (!streakFreezeOwned && gems >= 80) {
                          playSuccess();
                          onBuyStreakFreeze(80);
                        } else {
                          playError();
                        }
                      }}
                      className={`btn-tactile w-full py-2.5 px-4 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 ${
                        streakFreezeOwned
                          ? 'apple-glass-emerald text-emerald-200 cursor-default'
                          : gems >= 80
                          ? 'btn-cyan'
                          : 'apple-glass-well text-slate-400 cursor-not-allowed'
                      }`}
                    >
                      {streakFreezeOwned ? (
                        <span>{t('Muzlatkich Faol ✓', script)}</span>
                      ) : (
                        <>
                          <Gem className="w-3.5 h-3.5" />
                          <span>80 · {t('Xarid qilish', script)}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* =====================================================================
              TAB 3: FISCAL RECEIPTS HISTORY & COMPANY FINANCIAL REQUISITES
             ===================================================================== */}
          {checkoutStep === 'select' && activeTab === 'financials' && (
            <motion.div
              key="step-select-financials"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.16 }}
              className="space-y-6"
            >
              {/* Fiscal Receipts Table */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                    <QrCode className="w-4 h-4 text-emerald-400" />
                    <span>{t('Fiskal Cheklar va Tranzaksiyalar Tarixi', script)}</span>
                  </h3>
                  <span className="font-mono text-[11px] text-slate-400">
                    Soliq.uz OFD Integratsiyasi
                  </span>
                </div>

                {transactions.length === 0 ? (
                  <div className="p-6 rounded-2xl apple-glass-well text-center space-y-2">
                    <p className="text-xs font-bold text-slate-600 dark:text-slate-300">
                      {t("Hozircha amalga oshirilgan to'lovlar mavjud emas.", script)}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        playTokenTap();
                        setActiveTab('plans');
                      }}
                      className="btn-tactile btn-emerald px-4 py-2 rounded-xl text-xs font-extrabold"
                    >
                      {t("Tarif tanlash va to'lov qilish", script)}
                    </button>
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    {transactions.map((tx) => (
                      <div
                        key={tx.id}
                        className="p-3.5 rounded-2xl apple-glass-well flex flex-wrap items-center justify-between gap-3 text-xs"
                      >
                        <div className="space-y-0.5">
                          <div className="font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                            <span>{tx.itemTitle}</span>
                            <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-[#58cc02] font-mono text-[10px]">
                              {tx.id}
                            </span>
                          </div>
                          <div className="text-[11px] text-slate-400">
                            {tx.date} · {tx.provider} · {tx.taxNote}
                          </div>
                        </div>
                        <div className="flex items-center gap-2.5">
                          <span className="font-mono text-sm font-extrabold text-[#58cc02] tabular-nums">
                            {tx.amountFormatted}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleDownloadReceipt(tx)}
                            title="Chekni yuklab olish"
                            className="btn-tactile p-2 rounded-xl apple-glass-pill text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:text-white"
                          >
                            <Download className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Official Company Banking & Tax Requisites (with Copy Account Button) */}
              <div className="p-5 rounded-3xl apple-glass-well space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs font-extrabold text-amber-300 uppercase tracking-wider">
                    <Building2 className="w-4 h-4" />
                    <span>
                      {t('Bank Shartnomasi / Pul oʻtkazish uchun Rekvizitlar', script)}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      playTokenTap();
                      if (navigator.clipboard) {
                        navigator.clipboard.writeText(
                          `${FINANCIAL_COMPANY_INFO.legalName} | STIR: ${FINANCIAL_COMPANY_INFO.inn} | X/R: ${FINANCIAL_COMPANY_INFO.accountUzs} | MFO: ${FINANCIAL_COMPANY_INFO.mfo}`
                        );
                      }
                      setCopiedAccount(true);
                      setTimeout(() => setCopiedAccount(false), 2000);
                    }}
                    className="btn-tactile apple-glass-pill px-3 py-1.5 rounded-xl text-[11px] font-extrabold text-[#58cc02] flex items-center gap-1.5"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>
                      {copiedAccount
                        ? t('Nusxalandi ✓', script)
                        : t('Rekvizitlarni nusxalash', script)}
                    </span>
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3 rounded-xl apple-glass space-y-0.5">
                    <span className="text-[10px] text-slate-400">{t('Korxona nomi:', script)}</span>
                    <div className="font-extrabold text-slate-900 dark:text-white">
                      {FINANCIAL_COMPANY_INFO.legalName}
                    </div>
                  </div>
                  <div className="p-3 rounded-xl apple-glass space-y-0.5">
                    <span className="text-[10px] text-slate-400">
                      {t('STIR (INN) va Soliq maqomi:', script)}
                    </span>
                    <div className="font-mono font-bold text-[#58cc02]">
                      {FINANCIAL_COMPANY_INFO.inn} · {FINANCIAL_COMPANY_INFO.itParkCert}
                    </div>
                  </div>
                  <div className="p-3 rounded-xl apple-glass space-y-0.5">
                    <span className="text-[10px] text-slate-400">
                      {t('Xizmat koʻrsatuvchi bank:', script)}
                    </span>
                    <div className="font-bold text-slate-700 dark:text-slate-200">
                      {FINANCIAL_COMPANY_INFO.bankName}
                    </div>
                  </div>
                  <div className="p-3 rounded-xl apple-glass space-y-0.5">
                    <span className="text-[10px] text-slate-400">
                      {t('Hisob raqam (X/R) va MFO:', script)}
                    </span>
                    <div className="font-mono font-bold text-[#1cb0f6]">
                      X/R: {FINANCIAL_COMPANY_INFO.accountUzs} · MFO: {FINANCIAL_COMPANY_INFO.mfo}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
