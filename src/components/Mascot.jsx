import React, { Suspense, lazy } from 'react';
import { Volume2 } from 'lucide-react';
import { t } from '../data/courses';

const LazyMascot3D = lazy(() => import('./Mascot3D'));

/**
 * Lightweight SVG/CSS Sherik Mascot Fallback rendered while 3D (three.js) initializes
 */
export function MascotFallback({ mood = 'idle', size = 136, onClick }) {
  const isSad = mood === 'sad';
  const isHappy = mood === 'happy' || mood === 'celebrating' || mood === 'speaking';

  return (
    <div
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      aria-label="Sherik Maskoti"
      style={{ width: size, height: size }}
      className={`relative inline-flex items-center justify-center select-none ${
        onClick ? 'cursor-pointer' : ''
      }`}
    >
      <svg
        viewBox="0 0 120 120"
        className="w-full h-full drop-shadow-md transition-transform duration-300"
      >
        {/* Soft Ground Shadow */}
        <ellipse cx="60" cy="108" rx="28" ry="6" fill="rgba(15,23,42,0.18)" />
        {/* Golden Mane Petals */}
        <circle cx="60" cy="58" r="36" fill="#b45309" />
        <circle cx="36" cy="40" r="13" fill="#d97706" />
        <circle cx="84" cy="40" r="13" fill="#d97706" />
        <circle cx="28" cy="60" r="13" fill="#b45309" />
        <circle cx="92" cy="60" r="13" fill="#b45309" />
        <circle cx="38" cy="80" r="13" fill="#d97706" />
        <circle cx="82" cy="80" r="13" fill="#d97706" />
        {/* Ears */}
        <circle cx="37" cy="34" r="9" fill="#f59e0b" />
        <circle cx="37" cy="34" r="5" fill="#fde68a" />
        <circle cx="83" cy="34" r="9" fill="#f59e0b" />
        <circle cx="83" cy="34" r="5" fill="#fde68a" />
        {/* Lion Head */}
        <circle cx="60" cy="58" r="26" fill="#f59e0b" />
        {/* Uzbek Do'ppi Cap */}
        <path d="M42 33 L78 33 L74 21 L46 21 Z" fill="#0f172a" />
        <rect x="41" y="31" width="38" height="3.5" rx="1.5" fill="#10b981" />
        <path
          d="M52 27 Q55 23 58 27 M62 27 Q65 23 68 27"
          stroke="#ffffff"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
        />
        {/* Muzzle */}
        <ellipse cx="60" cy="64" rx="13" ry="10" fill="#fef3c7" />
        {/* Eyes */}
        <circle cx="49" cy="53" r="4.2" fill="#0f172a" />
        <circle cx="71" cy="53" r="4.2" fill="#0f172a" />
        <circle cx="47.8" cy="51.5" r="1.4" fill="#ffffff" />
        <circle cx="69.8" cy="51.5" r="1.4" fill="#ffffff" />
        {/* Nose */}
        <polygon points="56,60 64,60 60,65" fill="#7c2d12" />
        {/* Mouth expression */}
        {isSad ? (
          <path
            d="M53 71 Q60 66 67 71"
            stroke="#7c2d12"
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
          />
        ) : (
          <path
            d={isHappy ? 'M51 67 Q60 75 69 67' : 'M53 68 Q60 72 67 68'}
            stroke="#7c2d12"
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
          />
        )}
        {/* Body & Chapan Collar */}
        <ellipse cx="60" cy="92" rx="16" ry="13" fill="#f59e0b" />
        <path d="M49 82 Q60 90 71 82" stroke="#06b6d4" strokeWidth="3.5" fill="none" />
      </svg>
    </div>
  );
}

/**
 * Wrapper around lazy-loaded Mascot3D with lightweight SVG/CSS fallback,
 * optional speech bubble, and interactive audio trigger.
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
        <Suspense fallback={<MascotFallback mood={mood} size={size} onClick={onClick} />}>
          <LazyMascot3D mood={mood} size={size} onClick={onClick} />
        </Suspense>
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

