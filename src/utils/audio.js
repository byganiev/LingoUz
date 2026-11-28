/**
 * Zero-Latency Web Audio API Synthesizer & Speech Synthesis Helper for LingoUz
 */

export const BUTTON_SOUND_URL =
  '/assets/aistudio/emilianodleon-button-ui-sound-effect-395762_d42066a9.mp3';

let audioCtx = null;
let soundEnabled = true;
let buttonSoundRawBuffer = null;
let buttonSoundBuffer = null;
let buttonSoundLoading = false;
let buttonAudioTemplate = null;
let lastButtonSoundAt = 0;

function getAudioContext() {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function preloadButtonSound() {
  if (typeof window === 'undefined') return;

  if (!buttonAudioTemplate && typeof Audio !== 'undefined') {
    try {
      buttonAudioTemplate = new Audio(BUTTON_SOUND_URL);
      buttonAudioTemplate.preload = 'auto';
    } catch {
      // Ignore Audio constructor errors
    }
  }

  if (buttonSoundRawBuffer || buttonSoundBuffer || buttonSoundLoading) return;
  if (typeof fetch !== 'function') return;

  buttonSoundLoading = true;
  fetch(BUTTON_SOUND_URL)
    .then((res) => (res.ok ? res.arrayBuffer() : Promise.reject(new Error('Failed to load audio'))))
    .then((arrayBuffer) => {
      buttonSoundRawBuffer = arrayBuffer;
      buttonSoundLoading = false;
      if (audioCtx && !buttonSoundBuffer) {
        audioCtx
          .decodeAudioData(arrayBuffer.slice(0))
          .then((decoded) => {
            buttonSoundBuffer = decoded;
          })
          .catch(() => {});
      }
    })
    .catch(() => {
      buttonSoundLoading = false;
    });
}

if (typeof window !== 'undefined') {
  preloadButtonSound();
}

export function setSoundEnabled(enabled) {
  soundEnabled = Boolean(enabled);
}

export function isSoundEnabled() {
  return soundEnabled;
}

/**
 * Native haptic feedback helper
 */
export function triggerHaptic(pattern = 12) {
  try {
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      navigator.vibrate(pattern);
    }
  } catch {
    // Ignore on unsupported devices
  }
}

/**
 * Plays the custom button UI sound effect (/assets/aistudio/emilianodleon-button-ui-sound-effect-395762_d42066a9.mp3)
 * using decoded Web Audio API buffer for zero-latency polyphony, with HTMLAudioElement fallback.
 */
export function playButtonSound({ playbackRate = 1.0, volume = 0.85 } = {}) {
  if (!soundEnabled) return;
  preloadButtonSound();

  const ctx = getAudioContext();
  if (ctx && !buttonSoundBuffer && buttonSoundRawBuffer) {
    const bufferCopy = buttonSoundRawBuffer.slice(0);
    ctx
      .decodeAudioData(bufferCopy)
      .then((decoded) => {
        buttonSoundBuffer = decoded;
      })
      .catch(() => {});
  }

  if (ctx && buttonSoundBuffer) {
    try {
      const source = ctx.createBufferSource();
      const gain = ctx.createGain();
      source.buffer = buttonSoundBuffer;
      source.playbackRate.setValueAtTime(playbackRate, ctx.currentTime);
      gain.gain.setValueAtTime(volume, ctx.currentTime);
      source.connect(gain);
      gain.connect(ctx.destination);
      source.start(0);
      return;
    } catch {
      // Fall through to HTMLAudioElement fallback
    }
  }

  if (typeof Audio !== 'undefined') {
    try {
      const sound = buttonAudioTemplate
        ? buttonAudioTemplate.cloneNode(true)
        : new Audio(BUTTON_SOUND_URL);
      sound.volume = Math.max(0, Math.min(1, volume));
      sound.playbackRate = playbackRate;
      const playPromise = sound.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {});
      }
    } catch {
      // Ignore audio playback errors
    }
  }
}

/**
 * Plays the button UI sound effect when pressing a button or selecting a word token
 */
export function playTokenTap() {
  if (!soundEnabled) return;
  const nowMs = typeof performance !== 'undefined' ? performance.now() : Date.now();
  if (nowMs - lastButtonSoundAt < 35) return;
  lastButtonSoundAt = nowMs;

  triggerHaptic(8);
  playButtonSound({ playbackRate: 1.0, volume: 0.85 });
}

/**
 * Plays the button UI sound effect when removing a word token back to bank
 */
export function playTokenRemove() {
  if (!soundEnabled) return;
  const nowMs = typeof performance !== 'undefined' ? performance.now() : Date.now();
  lastButtonSoundAt = nowMs;

  triggerHaptic(6);
  playButtonSound({ playbackRate: 0.94, volume: 0.78 });
}

/**
 * Authentic triple harmonic bell chime (D5 587Hz -> A5 880Hz -> D6 1174Hz)
 */
export function playSuccess() {
  if (!soundEnabled) return;
  triggerHaptic([15, 30, 25]);
  const ctx = getAudioContext();
  if (!ctx) return;

  const notes = [
    { freq: 587.33, delay: 0, duration: 0.22 },    // D5
    { freq: 880.0, delay: 0.075, duration: 0.24 }, // A5
    { freq: 1174.66, delay: 0.15, duration: 0.42 } // D6
  ];

  notes.forEach(({ freq, delay, duration }) => {
    const start = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const overtone = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, start);

    overtone.type = 'sine';
    overtone.frequency.setValueAtTime(freq * 2, start);

    gain.gain.setValueAtTime(0.001, start);
    gain.gain.linearRampToValueAtTime(0.2, start + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0008, start + duration);

    osc.connect(gain);
    overtone.connect(gain);
    gain.connect(ctx.destination);

    osc.start(start);
    overtone.start(start);
    osc.stop(start + duration + 0.02);
    overtone.stop(start + duration + 0.02);
  });
}

/**
 * Dual-oscillator low boing dissonance (F3/Eb3 descent) on mistake
 */
export function playError() {
  if (!soundEnabled) return;
  triggerHaptic([40, 40, 60]);
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc1 = ctx.createOscillator();
  const osc2 = ctx.createOscillator();
  const gain = ctx.createGain();

  // F3 (174.61Hz) and Eb3 (155.56Hz) descending
  osc1.type = 'sawtooth';
  osc1.frequency.setValueAtTime(174.61, now);
  osc1.frequency.linearRampToValueAtTime(130.81, now + 0.32);

  osc2.type = 'triangle';
  osc2.frequency.setValueAtTime(155.56, now);
  osc2.frequency.linearRampToValueAtTime(116.54, now + 0.32);

  gain.gain.setValueAtTime(0.16, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.34);

  osc1.connect(gain);
  osc2.connect(gain);
  gain.connect(ctx.destination);

  osc1.start(now);
  osc2.start(now);
  osc1.stop(now + 0.35);
  osc2.stop(now + 0.35);
}

/**
 * Multi-chord victory arpeggio on lesson or story completion
 */
export function playFanfare() {
  if (!soundEnabled) return;
  triggerHaptic([20, 40, 20, 40, 60]);
  const ctx = getAudioContext();
  if (!ctx) return;

  const sequence = [
    { freq: 523.25, delay: 0.0, dur: 0.16 },  // C5
    { freq: 659.25, delay: 0.1, dur: 0.16 },  // E5
    { freq: 783.99, delay: 0.2, dur: 0.18 },  // G5
    { freq: 1046.5, delay: 0.32, dur: 0.55 }, // C6
    { freq: 783.99, delay: 0.32, dur: 0.55 }, // G5 harmony
    { freq: 1318.5, delay: 0.46, dur: 0.65 }  // E6 sparkle
  ];

  sequence.forEach(({ freq, delay, dur }) => {
    const start = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, start);

    gain.gain.setValueAtTime(0.001, start);
    gain.gain.linearRampToValueAtTime(0.18, start + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0008, start + dur);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(start);
    osc.stop(start + dur + 0.02);
  });
}

/**
 * Fast 900Hz pop for XP tally animations
 */
export function playTick() {
  if (!soundEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(900, now);
  osc.frequency.exponentialRampToValueAtTime(1250, now + 0.03);

  gain.gain.setValueAtTime(0.11, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.032);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + 0.035);
}

/**
 * Web Speech Synthesis at 0.88x speed for language learners
 */
export function speakText(text, lang = 'en-US', onStart, onEnd) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    if (onStart) onStart();
    setTimeout(() => {
      if (onEnd) onEnd();
    }, 600);
    return;
  }

  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    const langMap = {
      en: 'en-US',
      ru: 'ru-RU',
      ko: 'ko-KR',
      uz: 'tr-TR'
    };
    utterance.lang = langMap[lang] || lang || 'en-US';
    utterance.rate = 0.88;
    utterance.pitch = 1.02;

    utterance.onstart = () => {
      if (onStart) onStart();
    };
    utterance.onend = () => {
      if (onEnd) onEnd();
    };
    utterance.onerror = () => {
      if (onEnd) onEnd();
    };

    window.speechSynthesis.speak(utterance);
  } catch {
    if (onEnd) onEnd();
  }
}
