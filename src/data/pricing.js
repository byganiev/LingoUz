/**
 * LingoUz Pricing Tiers, Gem Packs, Payment Gateways & Official Financial Details
 */

export const SUBSCRIPTION_PLANS = [
  {
    id: 'free',
    name: "Boshlang'ich (Standard)",
    badge: 'ABADIY BEPUL',
    shortDesc: 'Har kuni 15 daqiqa tizimli til oʻrganish uchun barcha asosiy darslar',
    monthlyUzs: 0,
    yearlyMonthlyUzs: 0,
    yearlyTotalUzs: 0,
    monthlyUsd: 0,
    yearlyMonthlyUsd: 0,
    yearlyTotalUsd: 0,
    popular: false,
    accent: 'cyan',
    ctaLabel: 'Bepul boshlash',
    features: [
      "CEFR A0 dan C1 gacha barcha 42 ta bo'limga bosqichma-bosqich kirish",
      '14 ta kontrastiv grammatik qolip va 504+ faol lugʻat (IPA bilan)',
      'Kunlik 5 ta yurak (har bir xato 1 ta yurak kamaytiradi)',
      '7 ta interaktiv hikoya va 50 ta notoʻgʻri feʼl jadvali',
      'Lotin va Кирилл yozuvini 1-bosishda almashtirish',
    ],
  },
  {
    id: 'super',
    name: 'Super Lingo',
    badge: 'ENG OMMABOP · 7 KUN BEPUL',
    shortDesc: 'Cheksiz yuraklar, reklamasiz muhit va tezlashtirilgan IELTS / TOPIK tayyorgarlik',
    monthlyUzs: 39000,
    yearlyMonthlyUzs: 25000,
    yearlyTotalUzs: 300000,
    monthlyUsd: 3.49,
    yearlyMonthlyUsd: 2.19,
    yearlyTotalUsd: 26.28,
    popular: true,
    accent: 'emerald',
    ctaLabel: 'Super Lingo ulash',
    features: [
      'Cheksiz yuraklar (∞) — xatolar uchun dars toʻxtab qolmaydi',
      '100% reklamasiz, chalgʻituvchilarsiz toza oʻquv muhiti',
      '7 ta Boss Checkpoint va sertifikat sinovlariga cheklovsiz urinish',
      'Har oy 1 ta bepul Zarb Muzlatkich (Streak Freeze) + 150 bonus olmos',
      'Barcha 42 boʻlim Qoʻllanmalarini (Guidebook) toʻliq yuklab olish',
    ],
  },
  {
    id: 'family',
    name: 'Oilaviy & Guruh',
    badge: '6 TAGACHA PROFIL · -55% ARZON',
    shortDesc: 'Oila aʼzolari, doʻstlar yoki kichik oʻquv guruhlari uchun yagona obuna',
    monthlyUzs: 79000,
    yearlyMonthlyUzs: 49000,
    yearlyTotalUzs: 588000,
    monthlyUsd: 6.99,
    yearlyMonthlyUsd: 4.29,
    yearlyTotalUsd: 51.48,
    popular: false,
    accent: 'amber',
    ctaLabel: 'Oilaviy tarifni ulash',
    features: [
      '6 tagacha alohida oʻquvchi profili (har bir kishi uchun 8,160 soʻm/oy)',
      'Barcha ishtirokchilar uchun Super Lingo (cheksiz yuraklar ∞) imtiyozlari',
      'Oilaviy / Guruh ichki reyting jadvali va haftalik musobaqa',
      'Har bir ulangan profilga 300 ta boshlangʻich bonus olmos',
      'Ota-ona yoki guruh ustozi uchun oʻzlashtirish hisoboti',
    ],
  },
];

export const GEM_PACKS = [
  {
    id: 'gems-250',
    gems: 250,
    bonus: 0,
    title: 'Kichik Sandiq',
    priceUzs: 9000,
    priceUsd: 0.79,
  },
  {
    id: 'gems-750',
    gems: 750,
    bonus: 100,
    title: "O'rta Xazina",
    priceUzs: 19000,
    priceUsd: 1.69,
    popular: true,
  },
  {
    id: 'gems-2000',
    gems: 2000,
    bonus: 400,
    title: 'Samarqand Xazinasi',
    priceUzs: 45000,
    priceUsd: 3.99,
  },
];

export const PAYMENT_METHODS = [
  {
    id: 'click',
    name: 'Click Up',
    tagline: 'Tezkor milliy toʻlov · 0% komissiya',
    badgeColor: 'bg-cyan-400 text-slate-950',
    inputType: 'phone',
    cashback: '2% keshbek',
  },
  {
    id: 'payme',
    name: 'Payme',
    tagline: 'Ishonchli onlayn billing · Fiskal QR-chek',
    badgeColor: 'bg-teal-300 text-slate-950',
    inputType: 'phone',
    cashback: 'Avto-toʻlov',
  },
  {
    id: 'uzum',
    name: 'Uzum Pay',
    tagline: 'Tezkor oʻtkazma va keshbek',
    badgeColor: 'bg-purple-500 text-white',
    inputType: 'phone',
    cashback: '5% keshbek',
  },
  {
    id: 'uzcard_humo',
    name: 'Uzcard / Humo',
    tagline: '8600 / 9860 milliy bank kartalari',
    badgeColor: 'bg-emerald-400 text-slate-950',
    inputType: 'card',
    cashback: 'SMS-tasdiq',
  },
  {
    id: 'visa_mc',
    name: 'Stripe · Visa / MC',
    tagline: 'Xalqaro Stripe billing va xorijdagi kartalar',
    badgeColor: 'bg-amber-400 text-slate-950',
    inputType: 'card',
    cashback: 'Stripe 3DS',
  },
];

export const PROMO_CODES = {
  UZBEK10: {
    code: 'UZBEK10',
    discountPercent: 10,
    label: '10% milliy chegirma faollashtirildi',
  },
  LINGO20: {
    code: 'LINGO20',
    discountPercent: 20,
    label: '20% maxsus chegirma faollashtirildi',
  },
  TALABA30: {
    code: 'TALABA30',
    discountPercent: 30,
    label: 'Talabalar uchun 30% chegirma faollashtirildi',
  },
};

export const FINANCIAL_COMPANY_INFO = {
  legalName: '“LINGOUZ EDTECH” MChJ',
  inn: '310 948 215',
  itParkCert: 'IT-Park Rezidenti № 001482 (QQS 0%)',
  bankName: 'AT “Aloqabank” Toshkent shahar Bosh amaliyot boshqarmasi',
  accountUzs: '2020 8000 9054 8120 0001',
  mfo: '00401',
  oked: '62010 (Dasturiy taʼminot va raqamli taʼlim platformalari)',
  refundPolicy:
    '14 kunlik toʻlovni 100% qaytarish kafolati. Obunani istalgan vaqtda shaxsiy kabinetdan bekor qilish mumkin.',
};

export function formatMoney(amountUzs, amountUsd, currency = 'UZS') {
  if (currency === 'USD') {
    if (amountUsd === 0) return '$0';
    return `$${Number(amountUsd).toFixed(2)}`;
  }
  if (amountUzs === 0) return "0 so'm";
  return `${Number(amountUzs).toLocaleString('en-US')} so'm`;
}
