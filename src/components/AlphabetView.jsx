import React, { useState } from 'react';
import { CheckCircle2, Languages, Sparkles, Volume2 } from 'lucide-react';
import { ALPHABET_SYSTEMS } from '../data/stories';
import { t } from '../data/courses';
import { playError, playSuccess, playTokenTap, speakText } from '../utils/audio';

/**
 * iOS Duolingo-Style Korean Hangul, English Phonics & Russian Phonetics Drill Hub
 */
export default function AlphabetView({
  activeCourseId = 'en',
  script = 'lat',
  onEarnXp,
}) {
  const [selectedLang, setSelectedLang] = useState(
    ALPHABET_SYSTEMS[activeCourseId] ? activeCourseId : 'ko'
  );
  const [activeChar, setActiveChar] = useState(null);
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizSolved, setQuizSolved] = useState(false);

  const system = ALPHABET_SYSTEMS[selectedLang] || ALPHABET_SYSTEMS.ko;
  const allItems = system.sections.flatMap((s) => s.items);
  const currentQuizItem = allItems[quizIndex % allItems.length];

  const quizOptions = [
    currentQuizItem,
    allItems[(quizIndex + 2) % allItems.length],
    allItems[(quizIndex + 5) % allItems.length],
  ];

  const handleTapCard = (item) => {
    playTokenTap();
    setActiveChar(item.char);
    speakText(item.audioText || item.char, system.speechLang);
  };

  return (
    <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 py-6 pb-24 lg:pb-12 space-y-8">
      {/* Header & Language Switcher */}
      <div className="rounded-3xl apple-glass p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-[#1cb0f6] text-xs font-black uppercase tracking-wide">
            <Languages className="w-4 h-4" />
            <span>{t('Alifbo va Talaffuz Mashqi', script)}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
            {t(system.title, script)}
          </h1>
          <p className="text-xs sm:text-sm font-bold text-slate-500 dark:text-slate-300 max-w-xl leading-relaxed">
            {t(system.subtitle, script)}
          </p>
        </div>

        {/* iOS Segmented Switcher with ISO Codes */}
        <div className="flex items-center gap-1.5 apple-glass-well p-1.5 rounded-2xl self-start">
          {[
            { id: 'ko', code: 'KO', label: 'Hangul' },
            { id: 'en', code: 'EN', label: 'Phonics' },
            { id: 'ru', code: 'RU', label: 'Фонетика' },
          ].map((tab) => {
            const active = selectedLang === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  playTokenTap();
                  setSelectedLang(tab.id);
                  setQuizIndex(0);
                  setQuizSolved(false);
                }}
                className={`btn-tactile px-3.5 py-2 rounded-xl text-xs font-black whitespace-nowrap flex items-center gap-1.5 ${
                  active
                    ? 'btn-cyan'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <span className="font-mono text-[10px] opacity-80">{tab.code}</span>
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Sound Check Mini-Drill */}
      {currentQuizItem && (
        <div className="rounded-3xl apple-glass-cyan p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-black text-[#1899d6] dark:text-sky-300 uppercase tracking-wider">
              <Sparkles className="w-4 h-4" />
              <span>{t('Tezkor Tovush Sinovi · +5 XP', script)}</span>
            </div>
            <h2 className="text-lg font-black text-slate-900 dark:text-white">
              “{currentQuizItem.roman}” ({t(currentQuizItem.uzSound, script)}) —{' '}
              {t('qaysi harfga tegishli?', script)}
            </h2>
            <button
              type="button"
              onClick={() => speakText(currentQuizItem.audioText, system.speechLang)}
              className="btn-tactile btn-cyan px-4 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider inline-flex items-center gap-1.5"
            >
              <Volume2 className="w-4 h-4" />
              <span>{t('Tovushni eshitish', script)}</span>
            </button>
          </div>

          <div className="flex items-center gap-3">
            {quizOptions.map((opt, i) => (
              <button
                key={`${opt.char}-${i}`}
                type="button"
                onClick={() => {
                  if (opt.char === currentQuizItem.char) {
                    playSuccess();
                    speakText(opt.audioText, system.speechLang);
                    setQuizSolved(true);
                    if (onEarnXp) onEarnXp(5);
                    setTimeout(() => {
                      setQuizSolved(false);
                      setQuizIndex((idx) => idx + 1);
                    }, 900);
                  } else {
                    playError();
                  }
                }}
                className={`btn-tactile w-20 h-20 rounded-2xl text-2xl font-black flex flex-col items-center justify-center ${
                  quizSolved && opt.char === currentQuizItem.char
                    ? 'btn-emerald'
                    : 'btn-surface'
                }`}
              >
                <span>{opt.char}</span>
                {quizSolved && opt.char === currentQuizItem.char && (
                  <CheckCircle2 className="w-4 h-4 mt-1" />
                )}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Character Sections Grid */}
      {system.sections.map((section, sIdx) => (
        <section key={sIdx} className="space-y-4">
          <div>
            <h2 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white">
              {t(section.name, script)}
            </h2>
            <p className="text-xs sm:text-sm font-bold text-slate-500 dark:text-slate-300">
              {t(section.description, script)}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3.5">
            {section.items.map((item) => {
              const isSelected = activeChar === item.char;
              return (
                <button
                  key={item.char}
                  type="button"
                  onClick={() => handleTapCard(item)}
                  className={`btn-tactile p-4 rounded-2xl text-left flex flex-col justify-between transition-all ${
                    isSelected ? 'ios-card-selected' : 'btn-surface'
                  }`}
                >
                  <div className="flex items-start justify-between w-full">
                    <span className="text-3xl font-black text-slate-900 dark:text-white">
                      {item.char}
                    </span>
                    <Volume2 className="w-4 h-4 text-[#1cb0f6] shrink-0" />
                  </div>

                  <div className="mt-3 space-y-0.5">
                    <div className="text-xs font-black text-[#1cb0f6] font-mono">
                      [{item.roman}]
                    </div>
                    <div className="text-xs font-extrabold text-slate-700 dark:text-slate-100">
                      {t(item.uzSound, script)}
                    </div>
                    <div className="text-[11px] font-bold text-slate-500 dark:text-slate-300 pt-1 border-t border-[#e5e5e5] dark:border-[#37464f] mt-1">
                      {selectedLang === 'en' ? item.example : t(item.example, script)}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
