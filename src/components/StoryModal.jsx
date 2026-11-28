import React, { Suspense, lazy, useEffect, useState } from 'react';
import { CheckCircle2, Eye, Gem, Volume2, X } from 'lucide-react';
import { MascotFallback } from './Mascot';
import { t } from '../data/courses';

const LazyMascot3D = lazy(() => import('./Mascot3D'));

function Mascot3D({ mood = 'idle', size = 136, onClick = undefined }) {
  return (
    <Suspense fallback={<MascotFallback mood={mood} size={size} onClick={onClick} />}>
      <LazyMascot3D mood={mood} size={size} onClick={onClick} />
    </Suspense>
  );
}
import {
  playError,
  playFanfare,
  playSuccess,
  playTokenTap,
  speakText,
} from '../utils/audio';

/**
 * iOS Duolingo-Style Interactive Audio Dialogue Story Player
 */
export default function StoryModal({
  story,
  script = 'lat',
  onCompleteStory,
  onClose,
}) {
  const [visibleCount, setVisibleCount] = useState(1);
  const [revealedTranslations, setRevealedTranslations] = useState({});
  const [answeredCheckpoints, setAnsweredCheckpoints] = useState({});
  const [wrongOptionId, setWrongOptionId] = useState(null);
  const [completed, setCompleted] = useState(false);

  const lines = story?.lines || [];
  const currentLine = lines[visibleCount - 1];
  const activeCheckpoint = currentLine?.checkpoint;
  const checkpointSolved =
    !activeCheckpoint || Boolean(answeredCheckpoints[currentLine.id]);

  useEffect(() => {
    if (!currentLine || completed) return;
    speakText(currentLine.text, currentLine.lang || 'en-US');
  }, [visibleCount, completed]);

  if (!story) return null;

  const handleSelectOption = (lineId, option) => {
    if (answeredCheckpoints[lineId]) return;
    if (option.correct) {
      playSuccess();
      setAnsweredCheckpoints((prev) => ({ ...prev, [lineId]: option.id }));
      setWrongOptionId(null);
    } else {
      playError();
      setWrongOptionId(option.id);
    }
  };

  const handleNextLine = () => {
    playTokenTap();
    if (visibleCount < lines.length) {
      setVisibleCount((c) => c + 1);
    } else {
      playFanfare();
      setCompleted(true);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t(story.title, script)}
      className="fixed inset-0 z-50 bg-white dark:bg-[#131f24] flex flex-col justify-between overflow-y-auto"
    >
      {/* Top Bar */}
      <div className="max-w-3xl w-full mx-auto px-4 sm:px-6 pt-5 pb-3 flex items-center gap-4 border-b-2 border-[#e5e5e5] dark:border-[#37464f]">
        <button
          type="button"
          onClick={onClose}
          aria-label={t('Hikoyadan chiqish', script)}
          className="btn-tactile p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-white"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="flex-1">
          <div className="flex items-center justify-between text-xs font-black text-slate-600 dark:text-slate-300 mb-1.5">
            <span>
              <span className="font-mono text-[#58cc02] mr-1.5">{story.number}</span>
              {t(story.title, script)}
            </span>
            <span className="tabular-nums">
              {visibleCount} / {lines.length}
            </span>
          </div>
          <div className="ios-progress-track h-4">
            <div
              className="ios-progress-fill"
              style={{
                width: `${completed ? 100 : Math.round((visibleCount / lines.length) * 100)}%`,
              }}
            />
          </div>
        </div>
      </div>

      {/* Main Story Transcript or Completion Screen */}
      {completed ? (
        <div className="max-w-lg w-full mx-auto px-6 py-8 my-auto flex flex-col items-center text-center space-y-6 animate-pop">
          <div className="apple-glass-well p-4 rounded-3xl">
            <Mascot3D mood="celebrating" size={185} />
          </div>
          <div className="space-y-1.5">
            <span className="text-xs font-black text-[#ff9600] uppercase tracking-wider">
              {t('Hikoya Tugallandi', script)}
            </span>
            <h2 className="text-3xl font-black text-slate-900 dark:text-white">
              {t(story.title, script)}
            </h2>
            <p className="text-sm font-bold text-slate-500 dark:text-slate-300">
              {t("Siz barcha dialoglarni tinglab, tushunish savollariga to'g'ri javob berdingiz.", script)}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 w-full">
            <div className="rounded-2xl border-2 border-[#ffc800] bg-[#ffc800] p-1 shadow-[0_4px_0_0_#e5b400]">
              <div className="text-[11px] font-black uppercase tracking-wider text-slate-900 py-1">
                {t('Hikoya XP', script)}
              </div>
              <div className="bg-white dark:bg-[#131f24] rounded-xl py-3 px-2 text-2xl font-black text-[#ff9600] tabular-nums">
                +{story.xpReward} XP
              </div>
            </div>
            <div className="rounded-2xl border-2 border-[#1cb0f6] bg-[#1cb0f6] p-1 shadow-[0_4px_0_0_#1899d6]">
              <div className="text-[11px] font-black uppercase tracking-wider text-white py-1">
                {t('Bonus Olmos', script)}
              </div>
              <div className="bg-white dark:bg-[#131f24] rounded-xl py-3 px-2 text-2xl font-black text-[#1cb0f6] tabular-nums flex items-center justify-center gap-1.5">
                <span>+{story.gemReward}</span>
                <Gem className="w-5 h-5 text-[#1cb0f6]" />
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              playTokenTap();
              onCompleteStory(story);
            }}
            className="btn-tactile btn-emerald w-full py-4 rounded-2xl text-base font-black uppercase tracking-wider"
          >
            {t('Mukofotni olish', script)}
          </button>
        </div>
      ) : (
        <div className="max-w-2xl w-full mx-auto px-4 sm:px-6 py-6 flex-1 space-y-4 overflow-y-auto">
          {lines.slice(0, visibleCount).map((line) => {
            const showTrans = Boolean(revealedTranslations[line.id]);
            const solvedOptionId = answeredCheckpoints[line.id];

            return (
              <div key={line.id} className="space-y-3 animate-pop">
                {/* Dialogue Line Card */}
                <div className="p-4 rounded-2xl apple-glass flex items-start gap-3.5">
                  <div className="w-11 h-11 rounded-2xl apple-glass-amber flex items-center justify-center font-mono text-xs font-black text-[#b46900] dark:text-amber-300 shrink-0">
                    {line.monogram}
                  </div>

                  <div className="flex-1 space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-black text-[#ff9600]">
                        {t(line.speaker, script)}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() =>
                            setRevealedTranslations((prev) => ({
                              ...prev,
                              [line.id]: !prev[line.id],
                            }))
                          }
                          className="btn-tactile px-2.5 py-1 rounded-xl apple-glass-pill text-[11px] font-black text-slate-600 dark:text-slate-200 flex items-center gap-1"
                        >
                          <Eye className="w-3 h-3" />
                          <span>{t('Tarjima', script)}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => speakText(line.text, line.lang || 'en-US')}
                          aria-label={t('Qayta eshitish', script)}
                          className="btn-tactile btn-cyan p-1.5 rounded-xl"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <p className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white leading-relaxed">
                      {line.text}
                    </p>

                    {showTrans && (
                      <p className="text-xs font-bold text-[#58cc02] pt-1 border-t border-[#e5e5e5] dark:border-[#37464f]">
                        {t(line.translation, script)}
                      </p>
                    )}
                  </div>
                </div>

                {/* Comprehension Question Checkpoint */}
                {line.checkpoint && (
                  <div className="p-5 rounded-2xl apple-glass-amber space-y-3">
                    <div className="text-xs font-black text-[#b46900] dark:text-amber-300 uppercase tracking-wide">
                      {t('Tushunish savoli', script)}
                    </div>
                    <h3 className="text-sm sm:text-base font-black text-slate-900 dark:text-white">
                      {t(line.checkpoint.question, script)}
                    </h3>

                    <div className="space-y-2 pt-1">
                      {line.checkpoint.options.map((opt) => {
                        const isPickedCorrect = solvedOptionId === opt.id;
                        const isPickedWrong = wrongOptionId === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            disabled={Boolean(solvedOptionId)}
                            onClick={() => handleSelectOption(line.id, opt)}
                            className={`btn-tactile w-full text-left px-4 py-3 rounded-xl text-xs sm:text-sm font-extrabold flex items-center justify-between ${
                              isPickedCorrect
                                ? 'btn-emerald'
                                : isPickedWrong
                                ? 'btn-rose animate-shake'
                                : 'btn-surface'
                            }`}
                          >
                            <span>{t(opt.text, script)}</span>
                            {isPickedCorrect && <CheckCircle2 className="w-4 h-4 shrink-0" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Bottom Continue Tray */}
      {!completed && (
        <div className="apple-glass-bar border-t-2 border-[#e5e5e5] dark:border-[#37464f] px-4 sm:px-6 py-4">
          <div className="max-w-2xl mx-auto flex items-center justify-between gap-4">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-300">
              {checkpointSolved
                ? t('Keyingi jumlaga oʻtish uchun bosing', script)
                : t('Davom etish uchun savolga javob bering', script)}
            </span>

            <button
              type="button"
              disabled={!checkpointSolved}
              onClick={handleNextLine}
              className={`btn-tactile px-8 py-3.5 rounded-2xl text-sm font-black uppercase tracking-wider ${
                checkpointSolved
                  ? 'btn-emerald'
                  : 'bg-[#e5e5e5] dark:bg-[#37464f] text-slate-400 cursor-not-allowed'
              }`}
            >
              {visibleCount < lines.length
                ? t('Davom etish', script)
                : t('Hikoyani yakunlash', script)}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
