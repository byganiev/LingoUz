import React, { Suspense, lazy, useState } from 'react';
import { Check, Cloud, Lock, Mail, MapPin, User, X } from 'lucide-react';
import { MascotFallback } from './Mascot';
import { t } from '../data/courses';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import { playError, playSuccess, playTokenTap } from '../utils/audio';

const LazyMascot3D = lazy(() => import('./Mascot3D'));

function Mascot3D({ mood = 'happy', size = 110, onClick = undefined }) {
  return (
    <Suspense fallback={<MascotFallback mood={mood} size={size} onClick={onClick} />}>
      <LazyMascot3D mood={mood} size={size} onClick={onClick} />
    </Suspense>
  );
}

const UZBEK_CITIES = [
  'Toshkent',
  'Samarqand',
  'Buxoro',
  'Fargʻona',
  'Namangan',
  'Andijon',
  'Xiva',
  'Qarshi',
  'Nukus',
];

function translateAuthError(message = '', script = 'lat') {
  const lower = String(message || '').toLowerCase();
  if (lower.includes('invalid login credentials')) {
    return t("Email yoki parol noto'g'ri kiritildi.", script);
  }
  if (lower.includes('already registered') || lower.includes('already exists')) {
    return t("Ushbu email allaqachon ro'yxatdan o'tgan. Kirish bo'limidan foydalaning.", script);
  }
  if (lower.includes('password should be')) {
    return t("Parol kamida 6 ta belgidan iborat bo'lishi kerak.", script);
  }
  if (lower.includes('invalid email') || lower.includes('unable to validate email')) {
    return t("Iltimos, to'g'ri email manzilini kiriting.", script);
  }
  return t(message || "Xatolik yuz berdi. Qaytadan urinib ko'ring.", script);
}

export default function AuthModal({
  script = 'lat',
  initialMode = 'signin', // 'signin' | 'signup'
  currentProfile,
  onAuthSuccess,
  onContinueAsGuest,
  onClose,
}) {
  const [mode, setMode] = useState(initialMode);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState(currentProfile?.name || '');
  const [city, setCity] = useState(currentProfile?.city || 'Toshkent');
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const handleValidate = () => {
    const cleanEmail = email.trim();
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      playError();
      setErrorMessage(t("Iltimos, to'g'ri email manzilini kiriting (masalan: ali@mail.uz).", script));
      return false;
    }
    if (!password || password.length < 6) {
      playError();
      setErrorMessage(t("Parol kamida 6 ta belgidan iborat bo'lishi kerak.", script));
      return false;
    }
    if (mode === 'signup' && !fullName.trim()) {
      playError();
      setErrorMessage(t("Iltimos, ismingizni kiriting.", script));
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');

    if (!handleValidate()) return;

    const cleanEmail = email.trim();
    const resolvedName =
      fullName.trim() || currentProfile?.name || cleanEmail.split('@')[0] || 'LingoUz Oʻquvchisi';

    // Graceful fallback when Supabase env vars are not configured
    if (!isSupabaseConfigured || !supabase) {
      playSuccess();
      if (onAuthSuccess) {
        onAuthSuccess({
          id: `local-${Date.now()}`,
          email: cleanEmail,
          name: resolvedName,
          city,
          isGuest: false,
          isCloudSynced: false,
        });
      }
      if (onClose) onClose();
      return;
    }

    setLoading(true);
    try {
      if (mode === 'signup') {
        const { data, error } = await supabase.auth.signUp({
          email: cleanEmail,
          password,
          options: {
            data: {
              full_name: resolvedName,
              city,
            },
          },
        });
        if (error) {
          playError();
          setErrorMessage(translateAuthError(error.message, script));
          setLoading(false);
          return;
        }
        playSuccess();
        if (data?.user) {
          if (onAuthSuccess) {
            onAuthSuccess({
              id: data.user.id,
              email: data.user.email || cleanEmail,
              name: resolvedName,
              city,
              isGuest: false,
              isCloudSynced: true,
            });
          }
          setSuccessMessage(
            t("Akkaunt muvaffaqiyatli yaratildi va bulutga ulandi!", script)
          );
          setTimeout(() => {
            if (onClose) onClose();
          }, 450);
        }
      } else {
        const { data, error } = await supabase.auth.signInWithPassword({
          email: cleanEmail,
          password,
        });
        if (error) {
          playError();
          setErrorMessage(translateAuthError(error.message, script));
          setLoading(false);
          return;
        }
        playSuccess();
        if (data?.user) {
          const meta = data.user.user_metadata || {};
          if (onAuthSuccess) {
            onAuthSuccess({
              id: data.user.id,
              email: data.user.email || cleanEmail,
              name: meta.full_name || currentProfile?.name || resolvedName,
              city: meta.city || currentProfile?.city || city,
              isGuest: false,
              isCloudSynced: true,
            });
          }
          if (onClose) onClose();
        }
      }
    } catch (err) {
      playError();
      setErrorMessage(translateAuthError(err?.message, script));
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleOAuth = async () => {
    playTokenTap();
    setErrorMessage('');
    setSuccessMessage('');

    if (!isSupabaseConfigured || !supabase) {
      setErrorMessage(
        t(
          "Supabase bulut kalitlari (.env) sozlanmagan. Email orqali yoki Mehmon sifatida davom etishingiz mumkin.",
          script
        )
      );
      return;
    }

    setLoading(true);
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: window.location.origin,
        },
      });
      if (error) {
        playError();
        setErrorMessage(translateAuthError(error.message, script));
      }
    } catch (err) {
      playError();
      setErrorMessage(translateAuthError(err?.message, script));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t('Akkauntga kirish', script)}
      className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto animate-pop"
    >
      <div className="apple-glass rounded-3xl max-w-md w-full p-6 sm:p-7 space-y-5 relative my-auto">
        {/* Top Close & Cloud Status Row */}
        <div className="flex items-center justify-between">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-slate-100 dark:bg-[#131f24] border border-[#e5e5e5] dark:border-[#37464f] text-[11px] font-extrabold text-slate-600 dark:text-slate-300">
            <Cloud
              className={`w-3.5 h-3.5 ${
                isSupabaseConfigured ? 'text-[#58cc02]' : 'text-[#1cb0f6]'
              }`}
            />
            <span>
              {isSupabaseConfigured
                ? t('Supabase Bulut Sinxronizatsiyasi Faol', script)
                : t('Mahalliy Xotira & Mehmon Rejimi', script)}
            </span>
          </div>

          <button
            type="button"
            onClick={() => {
              playTokenTap();
              if (onClose) onClose();
            }}
            aria-label={t('Yopish', script)}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Mascot & Headline */}
        <div className="flex items-center gap-4">
          <div className="shrink-0">
            <Mascot3D mood="happy" size={88} />
          </div>
          <div className="space-y-1">
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white leading-tight">
              {mode === 'signin'
                ? t('Akkauntga kirish', script)
                : t("Yangi profil yaratish", script)}
            </h2>
            <p className="text-xs font-bold text-slate-500 dark:text-slate-400 leading-snug">
              {t(
                "XP, kunlik zarb, yuraklar va 42 bo'lim natijalarini bulutda xavfsiz saqlang.",
                script
              )}
            </p>
          </div>
        </div>

        {/* Sign In / Sign Up Mode Switcher */}
        <div className="grid grid-cols-2 gap-1.5 p-1 rounded-2xl apple-glass-well">
          <button
            type="button"
            onClick={() => {
              playTokenTap();
              setMode('signin');
              setErrorMessage('');
            }}
            className={`py-2.5 rounded-xl text-xs font-extrabold uppercase tracking-wider transition-all ${
              mode === 'signin'
                ? 'btn-cyan'
                : 'text-slate-500 dark:text-slate-300 hover:text-slate-800'
            }`}
          >
            {t('KIRISH (SIGN IN)', script)}
          </button>
          <button
            type="button"
            onClick={() => {
              playTokenTap();
              setMode('signup');
              setErrorMessage('');
            }}
            className={`py-2.5 rounded-xl text-xs font-extrabold uppercase tracking-wider transition-all ${
              mode === 'signup'
                ? 'btn-emerald'
                : 'text-slate-500 dark:text-slate-300 hover:text-slate-800'
            }`}
          >
            {t("RO'YXATDAN O'TISH", script)}
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-3.5" noValidate>
          {mode === 'signup' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-black uppercase tracking-wider text-slate-500 dark:text-slate-300 mb-1">
                  {t('Ismingiz', script)}
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder={t('Masalan: Jasurbek', script)}
                    className="w-full pl-9 pr-3.5 py-3 rounded-2xl bg-[#f7f7f7] dark:bg-[#131f24] border-2 border-[#e5e5e5] dark:border-[#37464f] text-sm font-extrabold text-slate-800 dark:text-white focus:outline-none focus:border-[#58cc02]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-black uppercase tracking-wider text-slate-500 dark:text-slate-300 mb-1">
                  {t('Hududingiz (Liga)', script)}
                </label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <select
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full pl-9 pr-3.5 py-3 rounded-2xl bg-[#f7f7f7] dark:bg-[#131f24] border-2 border-[#e5e5e5] dark:border-[#37464f] text-sm font-extrabold text-slate-800 dark:text-white focus:outline-none focus:border-[#58cc02]"
                  >
                    {UZBEK_CITIES.map((c) => (
                      <option key={c} value={c}>
                        {t(c, script)}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          )}

          <div>
            <label className="block text-[11px] font-black uppercase tracking-wider text-slate-500 dark:text-slate-300 mb-1">
              {t('Email manzil', script)}
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ali@lingouz.uz"
                autoComplete="email"
                className="w-full pl-10 pr-4 py-3 rounded-2xl bg-[#f7f7f7] dark:bg-[#131f24] border-2 border-[#e5e5e5] dark:border-[#37464f] text-sm font-extrabold text-slate-800 dark:text-white focus:outline-none focus:border-[#1cb0f6]"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-black uppercase tracking-wider text-slate-500 dark:text-slate-300 mb-1">
              {t('Parol (kamida 6 belgi)', script)}
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
                className="w-full pl-10 pr-4 py-3 rounded-2xl bg-[#f7f7f7] dark:bg-[#131f24] border-2 border-[#e5e5e5] dark:border-[#37464f] text-sm font-extrabold text-slate-800 dark:text-white focus:outline-none focus:border-[#1cb0f6]"
              />
            </div>
          </div>

          {errorMessage && (
            <div
              role="alert"
              className="p-3 rounded-2xl apple-glass-rose text-xs font-extrabold leading-snug"
            >
              {errorMessage}
            </div>
          )}

          {successMessage && (
            <div
              role="status"
              className="p-3 rounded-2xl apple-glass-emerald text-xs font-extrabold flex items-center gap-2"
            >
              <Check className="w-4 h-4 shrink-0" />
              <span>{successMessage}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className={`btn-tactile w-full py-3.5 px-6 rounded-2xl text-sm font-extrabold uppercase tracking-wider ${
              mode === 'signup' ? 'btn-emerald' : 'btn-cyan'
            }`}
          >
            {loading
              ? t('Yuklanmoqda...', script)
              : mode === 'signup'
              ? t('AKKAUNT YARATISH', script)
              : t('KIRISH', script)}
          </button>
        </form>

        {/* Google OAuth & Guest Mode Fallback */}
        <div className="space-y-2.5 pt-2 border-t-2 border-[#e5e5e5] dark:border-[#37464f]">
          <button
            type="button"
            disabled={loading}
            onClick={handleGoogleOAuth}
            className="btn-tactile btn-surface w-full py-3 px-4 rounded-2xl text-xs sm:text-sm font-extrabold flex items-center justify-center gap-2.5"
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-hidden="true">
              <path
                fill="#4285F4"
                d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
              />
              <path
                fill="#34A853"
                d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
              />
              <path
                fill="#FBBC05"
                d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
              />
              <path
                fill="#EA4335"
                d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
              />
            </svg>
            <span>{t('GOOGLE ORQALI KIRISH', script)}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              playTokenTap();
              if (onContinueAsGuest) {
                onContinueAsGuest();
              } else if (onClose) {
                onClose();
              }
            }}
            className="w-full py-2 text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 hover:text-[#58cc02] transition-colors"
          >
            {t('MEHMON SIFATIDA DAVOM ETISH (GUEST MODE)', script)}
          </button>
        </div>
      </div>
    </div>
  );
}
