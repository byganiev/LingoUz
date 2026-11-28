import React from 'react';
import { Volume2 } from 'lucide-react';
import Mascot3D from './Mascot3D';
import { t } from '../data/courses';

/**
 * Wrapper around Mascot3D with optional speech bubble and interactive audio trigger
 */
export default function Mascot({
  mood = 'idle',
  size = 136,
  speechText = '',
  subText = '',
  script = 'lat',
  onSpeak,
  onClick,
  compact = false,
}) {
  return (
    <div
      className={`flex ${
        compact ? 'items-center gap-3' : 'flex-col sm:flex-row items-center gap-4'
      }`}
    >
      <div className="relative shrink-0">
        <div
          className="absolute inset-2 rounded-full pointer-events-none"
          style={{
            background:
              mood === 'sad'
                ? 'radial-gradient(circle, rgba(244,63,94,0.16) 0%, transparent 70%)'
                : mood === 'happy' || mood === 'celebrating'
                ? 'radial-gradient(circle, rgba(16,185,129,0.22) 0%, transparent 70%)'
                : 'radial-gradient(circle, rgba(245,158,11,0.16) 0%, transparent 70%)',
          }}
        />
        <Mascot3D mood={mood} size={size} onClick={onClick} />
      </div>

      {speechText && (
        <div className="relative bg-[#131b2e] border border-white/10 rounded-2xl px-4 py-3.5 shadow-lg max-w-md w-full">
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-1">
              <p className="text-xs font-semibold tracking-wide text-amber-400">
                {t('Sherik — Doʻppi kiygan arslon', script)}
              </p>
              <p className="text-sm sm:text-base font-bold text-slate-100 leading-snug">
                {t(speechText, script)}
              </p>
              {subText && (
                <p className="text-xs text-slate-400 leading-relaxed">
                  {t(subText, script)}
                </p>
              )}
            </div>
            {onSpeak && (
              <button
                type="button"
                onClick={onSpeak}
                aria-label={t('Ovozni eshitish', script)}
                className="btn-tactile btn-cyan p-2.5 rounded-xl shrink-0"
              >
                <Volume2 className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
