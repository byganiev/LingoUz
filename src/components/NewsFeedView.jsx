import React, { useState } from 'react';
import { BookOpen, ExternalLink, Sparkles, Volume2, X } from 'lucide-react';
import { t } from '../data/courses';
import { playSuccess, playTokenTap } from '../utils/audio';

const NEWS_ARTICLES = [
  {
    id: 'silly-sentences',
    title: "Qiziqarli va g'aroyib jumlalar tilni tezroq eslab qolishga yordam beradi",
    enTitle: 'Silly sentences help us learn',
    date: '4 kun oldin',
    enDate: '4 days ago',
    illustrationType: 'horse-apple',
    summary:
      "Nima uchun darslarimizda «Mening otim olma yeyapti» yoki «Mushuk gazetani o'qiyapti» kabi g'ayrioddiy jumlalar uchraydi? Kognitiv tilshunoslik tadqiqotlari shuni ko'rsatadiki, kutilmagan obrazlar miyada kuchliroq neyron bog'lanishlar hosil qiladi!",
    linkText: "Maqolani to'liq o'qish!",
    fullText: [
      "Til o'rganish jarayonida o'quvchilar ko'pincha bir xil qoliplarni mexanik ravishda yodlashga o'rganib qolishadi. Ammo miya kutilmagan yoki kulgili ma'lumotga duch kelganda, diqqat markazi 3 barobar faollashadi.",
      "Masalan, ingliz tilida SVO (Ega + Kesim + To'ldiruvchi) tartibini yoki artikllarni (a/an/the) g'aroyib misollar orqali mashq qilganingizda, grammatik qoida uzoq muddatli xotiraga muhrlanadi.",
      "Shuning uchun keyingi safar darsda noodatiy jumla uchratsangiz, tabassum qiling — bu sizning xotirangiz yanada samarali ishlayotganining belgisidir!",
    ],
  },
  {
    id: 'women-building',
    title: "Ta'lim texnologiyalarini yaratayotgan ilg'or ayollar",
    enTitle: 'The Bright Women Building Duolingo & LingoUz',
    date: '19 kun oldin',
    enDate: '19 days ago',
    illustrationType: 'women-tech',
    summary:
      "Xalqaro xotin-qizlar oyligi munosabati bilan biz sun'iy intellekt, kompyuter lingvistikasi va dizayn sohasida millionlab insonlarga bepul til o'rganish imkonini yaratayotgan mutaxassislarimiz haqida hikoya qilamiz.",
    linkText: 'Blog postimizni',
    fullText: [
      "Har bir dars, ovozli talaffuz mashqi va qiyosiy grammatika jadvali ortida tilshunos olimalar, dasturchi muhandislar hamda pedagoglarning ulkan mehnati yotadi.",
      "O'zbekistonda ham IT va lingvistika yo'nalishida minglab qizlarimiz xalqaro darajadagi ta'lim loyihalarida faol ishtirok etmoqda.",
    ],
  },
  {
    id: 'duolingo-abc',
    title: "Bolalar uchun yangi inglizcha o'qish dasturi — LingoUz Kids ABC!",
    enTitle: "Duolingo's new app ABC teaches kids how to read",
    date: '1 oy oldin',
    enDate: '1 month ago',
    illustrationType: 'abc-kids',
    summary:
      "3 yoshdan 8 yoshgacha bo'lgan bolajonlar uchun harflar, fonetika va ilk inglizcha hikoyalarni o'rgatuvchi maxsus interaktiv dastur — 100% bepul va reklamasiz.",
    linkText: 'Bepul sinab koʻrish',
    isAbcPromo: true,
    fullText: [
      "LingoUz ABC bolalarga harflarni chizish, tovushlarni qo'shib o'qish va qiziqarli ertaklar orqali savod chiqarishga ko'maklashadi.",
    ],
  },
  {
    id: 'sov-svo-guide',
    title: "O'zbek (SOV) va Ingliz (SVO) tillaridagi 14 ta asosiy farq",
    enTitle: 'Mastering Contrastive Grammar: Uzbek vs English',
    date: '1 oy oldin',
    enDate: '1 month ago',
    illustrationType: 'grammar-bridge',
    summary:
      "O'zbek tilida fe'l har doim gap oxirida kelsa («Men kitob o'qiyman»), ingliz tilida kesim egadan darhol keyin 2-o'rinda turadi («I read a book»). Ushbu 14 qoida sizni IELTS 7.5+ darajasiga olib chiqadi.",
    linkText: "Qo'llanmani ko'rish",
    fullText: [
      "1. So'z tartibi: O'zbek tilida Ega + To'ldiruvchi + Kesim (SOV), ingliz tilida esa Ega + Kesim + To'ldiruvchi (SVO).",
      "2. Bog'lama fe'llar: O'zbek tilida «Men talabaman» gapida fe'l yo'q, ingliz tilida esa «am / is / are» tushib qolishi mumkin emas («I am a student»).",
      "3. Predloglar vs Kelishiklar: O'zbekcha -ga, -da, -dan qo'shimchalari ingliz tilida so'z oldidan keluvchi to, in, at, from predloglariga aylanadi.",
    ],
  },
];

function ArticleHeroIllustration({ type }) {
  if (type === 'horse-apple') {
    return (
      <div className="w-full h-44 bg-[#78c800] relative overflow-hidden flex items-center justify-center">
        {/* Sunburst rays */}
        <svg viewBox="0 0 400 180" className="w-full h-full">
          <rect width="400" height="180" fill="#58cc02" />
          <circle cx="200" cy="90" r="140" fill="#78d919" opacity="0.5" />
          <circle cx="200" cy="90" r="95" fill="#8ee02c" opacity="0.6" />
          {/* Playful Horse & Apple flat Duolingo vector */}
          <g transform="translate(135, 22)">
            {/* Horse neck & head */}
            <path
              d="M30 140 L45 55 C45 35 75 30 85 45 L105 65 C112 72 105 88 92 88 L72 88 L68 140 Z"
              fill="#c67d3b"
            />
            {/* Mane */}
            <path d="M42 48 C30 55 28 75 36 85 C28 95 28 115 35 130" stroke="#5c3415" strokeWidth="12" strokeLinecap="round" fill="none" />
            {/* Ears */}
            <path d="M52 40 L46 20 L62 32 Z" fill="#c67d3b" />
            <path d="M68 38 L70 18 L80 35 Z" fill="#a36227" />
            {/* Eye */}
            <circle cx="70" cy="56" r="6" fill="#fff" />
            <circle cx="72" cy="56" r="3" fill="#1e293b" />
            {/* Snout */}
            <ellipse cx="98" cy="74" rx="12" ry="10" fill="#e6a87c" />
            <circle cx="96" cy="71" r="2" fill="#5c3415" />
            {/* Red Apple */}
            <circle cx="118" cy="95" r="18" fill="#ff4b4b" />
            <path d="M118 77 Q122 68 128 72" stroke="#5c3415" strokeWidth="3" fill="none" />
            <ellipse cx="112" cy="74" rx="6" ry="3" transform="rotate(-20 112 74)" fill="#ffc800" />
            {/* Sparkles */}
            <circle cx="25" cy="40" r="4" fill="#fff" />
            <circle cx="135" cy="45" r="3" fill="#ffc800" />
          </g>
        </svg>
      </div>
    );
  }

  if (type === 'women-tech') {
    return (
      <div className="w-full h-44 bg-[#ddf4ff] relative overflow-hidden flex items-center justify-center">
        <svg viewBox="0 0 400 180" className="w-full h-full">
          <rect width="400" height="180" fill="#ddf4ff" />
          <circle cx="70" cy="40" r="50" fill="#bae6fd" opacity="0.6" />
          <circle cx="340" cy="140" r="65" fill="#c4b5fd" opacity="0.4" />
          {/* 3 Diverse Flat Character Portraits */}
          <g transform="translate(65, 38)">
            <circle cx="45" cy="55" r="38" fill="#ce82ff" />
            <circle cx="45" cy="46" r="16" fill="#f1c27d" />
            <path d="M27 42 C27 25 63 25 63 42" fill="#1e293b" />
            <path d="M22 86 C22 68 68 68 68 86" fill="#58cc02" />
          </g>
          <g transform="translate(155, 28)">
            <circle cx="45" cy="55" r="42" fill="#ffc800" />
            <circle cx="45" cy="46" r="17" fill="#8d5524" />
            <circle cx="45" cy="24" r="12" fill="#1e293b" />
            <path d="M20 88 C20 68 70 68 70 88" fill="#1cb0f6" />
          </g>
          <g transform="translate(250, 38)">
            <circle cx="45" cy="55" r="38" fill="#ff9600" />
            <circle cx="45" cy="46" r="16" fill="#ffdbac" />
            <path d="M26 44 C26 24 64 24 64 44" fill="#b45309" />
            <path d="M22 86 C22 68 68 68 68 86" fill="#ff4b4b" />
          </g>
        </svg>
      </div>
    );
  }

  if (type === 'abc-kids') {
    return (
      <div className="w-full h-44 bg-[#1cb0f6] relative overflow-hidden flex items-center justify-center">
        <svg viewBox="0 0 400 180" className="w-full h-full">
          <rect width="400" height="180" fill="#1cb0f6" />
          <g transform="translate(95, 35)">
            <rect x="0" y="20" width="60" height="60" rx="16" fill="#ff4b4b" />
            <text x="30" y="62" textAnchor="middle" fill="#fff" fontSize="36" fontWeight="900">
              a
            </text>
            <rect x="75" y="10" width="60" height="60" rx="16" fill="#ffc800" />
            <text x="105" y="52" textAnchor="middle" fill="#fff" fontSize="36" fontWeight="900">
              b
            </text>
            <rect x="150" y="20" width="60" height="60" rx="16" fill="#58cc02" />
            <text x="180" y="62" textAnchor="middle" fill="#fff" fontSize="36" fontWeight="900">
              c
            </text>
          </g>
        </svg>
      </div>
    );
  }

  return (
    <div className="w-full h-44 bg-[#ce82ff] relative overflow-hidden flex items-center justify-center">
      <svg viewBox="0 0 400 180" className="w-full h-full">
        <rect width="400" height="180" fill="#ce82ff" />
        <g transform="translate(75, 48)">
          <rect x="0" y="15" width="95" height="54" rx="14" fill="#fff" />
          <text x="47" y="48" textAnchor="middle" fill="#ce82ff" fontSize="22" fontWeight="900">
            SOV (UZ)
          </text>
          <path d="M110 42 H140" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
          <path d="M132 34 L142 42 L132 50" stroke="#fff" strokeWidth="5" strokeLinecap="round" fill="none" />
          <rect x="155" y="15" width="95" height="54" rx="14" fill="#58cc02" />
          <text x="202" y="48" textAnchor="middle" fill="#fff" fontSize="22" fontWeight="900">
            SVO (EN)
          </text>
        </g>
      </svg>
    </div>
  );
}

/**
 * Authentic Duolingo iOS News Feed Tab (Matches Screenshot 9142 & Duolingo ABC Modal 9137)
 */
export default function NewsFeedView({ script = 'lat' }) {
  const [activeArticle, setActiveArticle] = useState(null);
  const [showAbcModal, setShowAbcModal] = useState(false);

  return (
    <div className="relative z-10 max-w-2xl mx-auto px-4 sm:px-6 py-5 pb-28 lg:pb-12 space-y-5">
      {/* Top iOS Centered Title Header (Matches Screenshot 9142) */}
      <div className="border-b-2 border-[#e5e5e5] dark:border-[#37464f] pb-3 text-center">
        <h1 className="text-lg sm:text-xl font-extrabold text-slate-500 dark:text-slate-300 tracking-tight">
          {t('Yangiliklar lentasi (News Feed)', script)}
        </h1>
      </div>

      {/* Scrollable Feed of Illustrated Cards */}
      <div className="space-y-5">
        {NEWS_ARTICLES.map((article) => (
          <article
            key={article.id}
            className="rounded-3xl bg-white dark:bg-[#1b2b32] border-2 border-[#e5e5e5] dark:border-[#37464f] shadow-[0_4px_0_0_#e5e5e5] dark:shadow-[0_4px_0_0_#0f171a] overflow-hidden transition-transform"
          >
            <ArticleHeroIllustration type={article.illustrationType} />

            <div className="p-5 space-y-2.5">
              <h2 className="text-lg sm:text-xl font-black text-slate-800 dark:text-white leading-snug">
                {t(article.title, script)}
              </h2>

              <p className="text-sm font-medium text-slate-600 dark:text-slate-300 leading-relaxed">
                {t(article.summary, script)}{' '}
                <button
                  type="button"
                  onClick={() => {
                    playTokenTap();
                    if (article.isAbcPromo) {
                      setShowAbcModal(true);
                    } else {
                      setActiveArticle(article);
                    }
                  }}
                  className="text-[#1cb0f6] font-extrabold hover:underline inline-flex items-center gap-1"
                >
                  <span>{t(article.linkText, script)}</span>
                </button>
              </p>

              <div className="pt-1 text-xs font-bold text-slate-400">
                {t(article.date, script)}
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Article Reader Modal */}
      {activeArticle && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white dark:bg-[#1b2b32] border-2 border-[#e5e5e5] dark:border-[#37464f] rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl animate-pop">
            <ArticleHeroIllustration type={activeArticle.illustrationType} />
            <div className="p-6 space-y-4">
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-xl font-black text-slate-900 dark:text-white leading-snug">
                  {t(activeArticle.title, script)}
                </h3>
                <button
                  type="button"
                  onClick={() => {
                    playTokenTap();
                    setActiveArticle(null);
                  }}
                  className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-3 text-sm font-medium text-slate-600 dark:text-slate-300 leading-relaxed">
                {activeArticle.fullText.map((para, idx) => (
                  <p key={idx}>{t(para, script)}</p>
                ))}
              </div>

              <button
                type="button"
                onClick={() => {
                  playTokenTap();
                  setActiveArticle(null);
                }}
                className="btn-tactile btn-cyan w-full py-3.5 rounded-2xl text-sm font-extrabold uppercase tracking-wider"
              >
                {t('Tushunarli', script)}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Duolingo ABC Full Promo Screen (Matches Screenshot 9137) */}
      {showAbcModal && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-white dark:bg-[#131f24] flex flex-col justify-between p-6 text-center animate-pop"
        >
          <div />

          <div className="max-w-sm mx-auto space-y-6">
            {/* Blocks Illustration */}
            <div className="flex flex-col items-center justify-center">
              <div className="flex items-center gap-2">
                <span className="w-14 h-14 rounded-2xl bg-[#ff4b4b] text-white text-3xl font-black flex items-center justify-center shadow-[0_4px_0_0_#d93838]">
                  a
                </span>
                <span className="w-14 h-14 rounded-2xl bg-[#ffc800] text-white text-3xl font-black flex items-center justify-center shadow-[0_4px_0_0_#e5b400]">
                  b
                </span>
                <span className="w-14 h-14 rounded-2xl bg-[#58cc02] text-white text-3xl font-black flex items-center justify-center shadow-[0_4px_0_0_#46a302]">
                  c
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <div className="text-xl font-black text-[#58cc02] lowercase">
                lingouz <span className="text-slate-400 font-bold">ning yangi ilovasi</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-800 dark:text-white leading-tight">
                {t("bolalarga o'qish va harflarni o'rgatadi!", script)}
              </h2>
            </div>

            {/* Child Reading Book Illustration */}
            <div className="w-48 h-48 mx-auto rounded-full bg-[#ddf4ff] dark:bg-sky-950/50 flex items-center justify-center">
              <BookOpen className="w-20 h-20 text-[#1cb0f6]" />
            </div>
          </div>

          <div className="max-w-sm mx-auto w-full space-y-3 pb-4">
            <button
              type="button"
              onClick={() => {
                playSuccess();
                setShowAbcModal(false);
              }}
              className="btn-tactile btn-cyan w-full py-4 rounded-2xl text-sm font-extrabold uppercase tracking-wider"
            >
              {t('ILOVANI BEPUL OLISH (GET APP FOR FREE)', script)}
            </button>
            <button
              type="button"
              onClick={() => {
                playTokenTap();
                setShowAbcModal(false);
              }}
              className="w-full py-2.5 text-sm font-extrabold uppercase tracking-wider text-[#1cb0f6]"
            >
              {t("YO'Q, RAHMAT (NO THANKS)", script)}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
