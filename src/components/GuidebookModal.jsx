import React from 'react';
import { AlertTriangle, BookOpen, CheckCircle2, Layers, Lightbulb, Volume2, X, XCircle } from 'lucide-react';
import { t } from '../data/courses';
import { playTokenTap, speakText } from '../utils/audio';

/**
 * iOS Duolingo-Style Unit Guidebook Modal
 */
export default function GuidebookModal({ unit, course, script = 'lat', onClose }) {
  if (!unit || !unit.guidebook) return null;
  const { guidebook } = unit;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t(guidebook.title, script)}
      className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
    >
      <div className="apple-glass rounded-3xl max-w-3xl w-full max-h-[88vh] overflow-y-auto p-5 sm:p-6 space-y-6 animate-pop">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b-2 border-[#e5e5e5] dark:border-[#37464f] pb-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl apple-glass-emerald flex items-center justify-center text-[#58cc02] shrink-0">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-black text-[#58cc02] uppercase tracking-wider">
                  {t(`${unit.number}-Bo'lim Grammatikasi`, script)}
                </span>
                {unit.stageCode && (
                  <span className="px-2 py-0.5 rounded-md bg-[#d7ffb8] dark:bg-emerald-400/20 border border-[#58cc02] font-mono text-[10px] font-black text-[#46a302] dark:text-emerald-200">
                    CEFR {unit.stageCode}
                  </span>
                )}
              </div>
              <h2 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white mt-0.5">
                {t(guidebook.title, script)}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              playTokenTap();
              onClose();
            }}
            aria-label={t('Yopish', script)}
            className="btn-tactile p-2 rounded-xl apple-glass-pill text-slate-500 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cultural & Contrastive Tip Callout */}
        <div className="p-4 rounded-2xl apple-glass-amber flex items-start gap-3">
          <Lightbulb className="w-5 h-5 text-[#ff9600] shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h3 className="text-xs font-black text-[#b46900] dark:text-amber-300 uppercase tracking-wide">
              {t('Qiyosiy Fokus & Maslahat', script)}
            </h3>
            <p className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-100 leading-relaxed">
              {t(guidebook.culturalTip, script)}
            </p>
          </div>
        </div>

        {/* Contrastive Grammar Breakdown Rules */}
        <div className="space-y-4">
          {guidebook.grammarRules.map((ruleItem, idx) => (
            <div key={idx} className="p-4 sm:p-5 rounded-2xl apple-glass-pill space-y-3">
              <h3 className="text-sm sm:text-base font-black text-[#58cc02]">
                {t(ruleItem.rule, script)}
              </h3>
              <p className="text-xs sm:text-sm font-bold text-slate-600 dark:text-slate-200 leading-relaxed whitespace-pre-line">
                {t(ruleItem.explanation, script)}
              </p>

              <div className="space-y-2 pt-1">
                {ruleItem.examples.map((ex, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between gap-3 p-3 rounded-xl apple-glass-well"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-black text-slate-900 dark:text-white">{ex.target}</p>
                      <p className="text-xs font-bold text-slate-500 dark:text-slate-300 mt-0.5">
                        {t(ex.uz, script)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => speakText(ex.target, course?.speechLang || 'en-US')}
                      aria-label={`${ex.target} talaffuzini eshitish`}
                      className="btn-tactile btn-cyan p-2 rounded-xl shrink-0"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Structural Formula Table (if present) */}
        {guidebook.patterns && guidebook.patterns.length > 0 && (
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#1cb0f6]" />
              <h3 className="text-xs sm:text-sm font-black text-[#1cb0f6] uppercase tracking-wide">
                {t('Grammatik Qoliplar va Formulalar Jadvali', script)}
              </h3>
            </div>
            <div className="overflow-x-auto rounded-2xl apple-glass-well">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b-2 border-[#e5e5e5] dark:border-[#37464f] text-[11px] font-black text-slate-500 dark:text-slate-300 uppercase">
                    <th className="py-2.5 px-3">{t('Shakl', script)}</th>
                    <th className="py-2.5 px-3">{t('Formula', script)}</th>
                    <th className="py-2.5 px-3">{t('Misol va Tarjima', script)}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e5e5e5] dark:divide-[#37464f]">
                  {guidebook.patterns.map((p, idx) => (
                    <tr key={idx}>
                      <td className="py-3 px-3 font-black text-[#58cc02] whitespace-nowrap">
                        {p.form}
                      </td>
                      <td className="py-3 px-3 font-mono text-[11px] font-bold text-[#ff9600]">
                        {p.formula}
                      </td>
                      <td className="py-3 px-3">
                        <div className="flex items-center justify-between gap-2">
                          <div>
                            <p className="font-black text-slate-900 dark:text-white">{p.example}</p>
                            <p className="font-bold text-slate-500 dark:text-slate-300 mt-0.5">
                              {t(p.uz, script)}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => speakText(p.example, course?.speechLang || 'en-US')}
                            className="btn-tactile btn-cyan p-1.5 rounded-lg shrink-0"
                            aria-label="Misolni eshitish"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Common Mistakes by Uzbek Learners (if present) */}
        {guidebook.commonMistakes && guidebook.commonMistakes.length > 0 && (
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-[#ff4b4b]" />
              <h3 className="text-xs sm:text-sm font-black text-[#ff4b4b] uppercase tracking-wide">
                {t("O'zbek O'rganuvchilari Uchun Keng Tarqalgan Xatolar", script)}
              </h3>
            </div>
            <div className="space-y-2.5">
              {guidebook.commonMistakes.map((m, idx) => (
                <div key={idx} className="p-3.5 rounded-2xl apple-glass-well space-y-2">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <div className="flex items-start gap-2 p-2.5 rounded-xl apple-glass-rose">
                      <XCircle className="w-4 h-4 text-[#ff4b4b] shrink-0 mt-0.5" />
                      <div>
                        <span className="text-[10px] font-mono font-black text-[#ea2b2b] uppercase">
                          {t('Xato (Word-for-Word)', script)}
                        </span>
                        <p className="text-xs font-extrabold text-slate-900 dark:text-rose-100 line-through decoration-[#ff4b4b]">
                          {m.wrong}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2 p-2.5 rounded-xl apple-glass-emerald">
                      <CheckCircle2 className="w-4 h-4 text-[#58cc02] shrink-0 mt-0.5" />
                      <div>
                        <span className="text-[10px] font-mono font-black text-[#46a302] uppercase">
                          {t("To'g'ri (Natural English)", script)}
                        </span>
                        <p className="text-xs font-extrabold text-slate-900 dark:text-emerald-100">
                          {m.right}
                        </p>
                      </div>
                    </div>
                  </div>
                  <p className="text-xs font-bold text-slate-600 dark:text-slate-300 leading-relaxed pl-1">
                    <span className="font-black text-[#ff9600]">{t('Sababi:', script)} </span>
                    {t(m.explanation, script)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Core Vocabulary Lexicon */}
        <div className="space-y-3">
          <h3 className="text-sm font-black text-slate-900 dark:text-white">
            {t(`Asosiy Lug'at va Talaffuz (${guidebook.keyPhrases.length} ta so'z)`, script)}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {guidebook.keyPhrases.map((phrase, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => speakText(phrase.target, course?.speechLang || 'en-US')}
                className="btn-tactile text-left p-3.5 rounded-2xl apple-glass-pill flex items-start justify-between gap-3"
              >
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <p className="text-sm font-black text-slate-900 dark:text-white">
                      {phrase.target}
                    </p>
                    {phrase.pos && (
                      <span className="px-1.5 py-0.5 rounded bg-[#ddf4ff] dark:bg-sky-500/20 text-[10px] font-mono font-black text-[#1cb0f6]">
                        {phrase.pos}
                      </span>
                    )}
                  </div>
                  <p className="text-xs font-extrabold text-[#58cc02]">{t(phrase.uz, script)}</p>
                  {phrase.phonetic && (
                    <p className="text-[11px] font-bold text-slate-500 dark:text-slate-300 font-mono">
                      {phrase.phonetic}
                    </p>
                  )}
                  {phrase.exampleEn && (
                    <div className="pt-1 border-t border-[#e5e5e5] dark:border-[#37464f] mt-1">
                      <p className="text-[11px] font-bold text-slate-700 dark:text-slate-200 italic">
                        “{phrase.exampleEn}”
                      </p>
                      {phrase.exampleUz && (
                        <p className="text-[10px] font-bold text-slate-500 dark:text-slate-400">
                          {t(phrase.exampleUz, script)}
                        </p>
                      )}
                    </div>
                  )}
                </div>
                <Volume2 className="w-4 h-4 text-[#1cb0f6] shrink-0 mt-1" />
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            playTokenTap();
            onClose();
          }}
          className="btn-tactile btn-emerald w-full py-3.5 rounded-2xl text-sm font-black uppercase tracking-wider"
        >
          {t("Tushunarli, o'rganishga qaytamiz!", script)}
        </button>
      </div>
    </div>
  );
}
