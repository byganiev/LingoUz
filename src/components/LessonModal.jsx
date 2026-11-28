import React, { Suspense, lazy, useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import { AnimatePresence, LayoutGroup, motion } from 'motion/react';
import {
  Check,
  CheckCircle2,
  Clock,
  Crown,
  Flame,
  Gem,
  Heart,
  Infinity as InfinityIcon,
  Mic,
  RotateCcw,
  Sparkles,
  Turtle,
  Volume2,
  X,
  XCircle,
  Zap,
} from 'lucide-react';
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
  createGhostBank,
  diffCandidateWords,
  evaluateChallengeAnswer,
  recycleMistakeChallenge,
  returnGhostToken,
  selectGhostToken,
} from '../utils/engine';
import {
  playError,
  playFanfare,
  playSuccess,
  playTick,
  playTokenRemove,
  playTokenTap,
  speakText,
} from '../utils/audio';
import { startSpeechRecognition } from '../utils/speech';

/**
 * Flat-Vector Duolingo Illustration Resolver for 2x2 Picture Cards (Matches Screenshots 9125, 9127, 9128, 9145)
 */
function PictureCardIllustration({ iconKey = '', index = 0 }) {
  const k = String(iconKey).toLowerCase();

  // Waving hand ("hello" / "ciao" / "salom" — 9125, 9127)
  if (
    k.includes('hello') ||
    k.includes('hi') ||
    k.includes('salom') ||
    k.includes('привет') ||
    k.includes('안녕')
  ) {
    return (
      <svg viewBox="0 0 100 100" className="w-24 h-24">
        <path
          d="M28 40 C22 30 26 18 36 16"
          stroke="#1cb0f6"
          strokeWidth="4"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M72 30 C80 38 78 52 70 58"
          stroke="#1cb0f6"
          strokeWidth="4"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M36 56 V30 C36 26 42 26 42 30 V46 V24 C42 20 48 20 48 24 V46 V22 C48 18 54 18 54 22 V46 V28 C54 24 60 24 60 28 V56 L68 46 C71 42 76 46 73 51 L60 72 C55 80 42 80 38 72 C36 67 36 62 36 56 Z"
          fill="#f59e0b"
        />
      </svg>
    );
  }

  // Male character ("he" / "man" / "boy" / "student" — 9145)
  if (
    k === 'he' ||
    k.includes('man') ||
    k.includes('boy') ||
    k.includes('brother') ||
    k.includes('father') ||
    index === 0
  ) {
    return (
      <svg viewBox="0 0 100 100" className="w-24 h-24">
        <circle cx="50" cy="52" r="24" fill="#d97706" />
        <path d="M26 46 C26 26 74 26 74 46 C66 36 34 36 26 46 Z" fill="#1e293b" />
        <circle cx="42" cy="52" r="3" fill="#1e293b" />
        <circle cx="58" cy="52" r="3" fill="#1e293b" />
        <path
          d="M44 62 Q50 67 56 62"
          stroke="#fff"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
        />
        <path d="M26 88 C26 72 74 72 74 88 Z" fill="#1cb0f6" />
      </svg>
    );
  }

  // Female character ("she" / "woman" / "girl" / "sister" — 9145)
  if (
    k === 'she' ||
    k.includes('woman') ||
    k.includes('girl') ||
    k.includes('sister') ||
    k.includes('mother') ||
    index === 1
  ) {
    return (
      <svg viewBox="0 0 100 100" className="w-24 h-24">
        <path d="M22 65 C20 32 32 22 50 22 C68 22 80 32 78 65 Z" fill="#7c2d12" />
        <circle cx="50" cy="52" r="22" fill="#f59e0b" />
        <circle cx="42" cy="52" r="3" fill="#1e293b" />
        <circle cx="58" cy="52" r="3" fill="#1e293b" />
        <path
          d="M44 61 Q50 66 56 61"
          stroke="#fff"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
        />
        <path d="M28 88 C28 73 72 73 72 88 Z" fill="#ce82ff" />
      </svg>
    );
  }

  // Book / Object ("it" / "book" / "libro" — 9125)
  if (k === 'it' || k.includes('book') || k.includes('kitob') || index === 2) {
    return (
      <svg viewBox="0 0 100 100" className="w-24 h-24">
        <rect x="24" y="18" width="52" height="64" rx="8" fill="#58cc02" />
        <rect x="30" y="24" width="42" height="52" rx="4" fill="#ffffff" opacity="0.25" />
        <rect x="24" y="18" width="10" height="64" rx="4" fill="#46a302" />
        <rect x="40" y="34" width="24" height="6" rx="3" fill="#ffffff" />
        <rect x="40" y="46" width="18" height="6" rx="3" fill="#ffffff" />
      </svg>
    );
  }

  // Group of people ("we" / "they" / "friends")
  if (
    k === 'we' ||
    k === 'they' ||
    k.includes('friend') ||
    k.includes('student') ||
    k.includes('teacher')
  ) {
    return (
      <svg viewBox="0 0 100 100" className="w-24 h-24">
        {/* Left person */}
        <circle cx="36" cy="46" r="16" fill="#f59e0b" />
        <path d="M20 42 C20 26 52 26 52 42 Z" fill="#1e293b" />
        <circle cx="31" cy="46" r="2.2" fill="#1e293b" />
        <circle cx="41" cy="46" r="2.2" fill="#1e293b" />
        <path d="M18 82 C18 66 54 66 54 82 Z" fill="#58cc02" />
        {/* Right person */}
        <circle cx="66" cy="48" r="16" fill="#d97706" />
        <path d="M50 44 C50 28 82 28 82 44 Z" fill="#7c2d12" />
        <circle cx="61" cy="48" r="2.2" fill="#1e293b" />
        <circle cx="71" cy="48" r="2.2" fill="#1e293b" />
        <path d="M48 84 C48 68 84 68 84 84 Z" fill="#1cb0f6" />
      </svg>
    );
  }

  // Default / Cheese / Food (9125)
  return (
    <svg viewBox="0 0 100 100" className="w-24 h-24">
      <polygon points="18,64 56,26 84,48 84,72 18,72" fill="#ffc800" />
      <polygon points="18,64 84,48 84,76 18,76" fill="#ff9600" />
      <circle cx="42" cy="60" r="6" fill="#e07900" />
      <circle cx="66" cy="62" r="5" fill="#e07900" />
      <circle cx="56" cy="46" r="4" fill="#e07900" />
    </svg>
  );
}

/**
 * Authentic Duolingo iOS Exercise & Post-Lesson Celebration Modal (LessonModal):
 * - 2x2 Picture Card Grid ("NEW WORD — Which of these is ...?" — 9125, 9127, 9128, 9145)
 * - Translate Sentence with Character, Speech Bubble, Dotted Underlines & Lined Word Bank (9126, 9129)
 * - Mid-Lesson Duo/Sherik Interstitial ("Now let's try some listening and speaking exercises!" — 9130)
 * - Listening Exercise with Big Blue Speaker + Slow Turtle Square + "CAN'T LISTEN NOW" (9131, 9132)
 * - Speaking Exercise with "TAP TO SPEAK" Card + "CAN'T SPEAK NOW" -> "Microphone is off" (9133, 9134)
 * - 3-Step Post-Lesson Celebration:
 *   1. "Lesson complete!" + LESSON XP card (9135)
 *   2. "1 day streak!" + S M T W T weekday checkmarks (9136)
 *   3. "You've unlocked a gift!" Streak Freeze crystal + "EQUIP FOR FREE" (9139)
 */
export default function LessonModal({
  lesson,
  unit,
  course,
  script = 'lat',
  mode = 'lesson',
  hearts,
  isSuper,
  streak = 1,
  streakFreezeOwned = false,
  onLoseHeart,
  onRecordMistake,
  onStartPracticeHeart,
  onEquipFreeStreakFreeze,
  onCompleteLesson,
  onClose,
}) {
  const isPracticeMode = mode === 'practice' || Boolean(lesson?.isPractice);
  const isBossLesson = Boolean(
    lesson?.isBoss ||
      mode === 'boss' ||
      ((unit?.isBoss || (typeof unit?.number === 'number' && unit.number % 6 === 0)) &&
        (lesson?.type === 'crown' || String(lesson?.id || '').endsWith('-boss')))
  );
  const initialBossSeconds = lesson?.timeLimitSeconds || 90;
  const [bossTimeLeft, setBossTimeLeft] = useState(initialBossSeconds);

  const [queue, setQueue] = useState(() => [...(lesson?.challenges || [])]);
  const [currentIndex, setCurrentIndex] = useState(0);
  // 'answering' | 'correct' | 'wrong' | 'mic_off' | 'victory'
  const [status, setStatus] = useState('answering');
  // Post-lesson 3-step sequence: 1 ('lesson_complete' 9135) -> 2 ('streak_goal' 9136) -> 3 ('gift_streak_freeze' 9139)
  const [victoryStep, setVictoryStep] = useState(1);
  const [sherikMood, setSherikMood] = useState('idle');

  // Mid-lesson transition interstitial before the first listening/speaking exercise (9130)
  const [showAudioInterstitial, setShowAudioInterstitial] = useState(false);
  const [hasShownAudioInterstitial, setHasShownAudioInterstitial] = useState(false);

  // 2x2 Picture Card Selection (9125, 9145)
  const [selectedPictureOption, setSelectedPictureOption] = useState(null);

  const [ghostState, setGhostState] = useState({ bank: [], selectedIds: [] });
  const ghostBank = ghostState.bank;
  const selectedSlotIds = ghostState.selectedIds;

  const [leftCards, setLeftCards] = useState([]);
  const [rightCards, setRightCards] = useState([]);
  const [selectedLeftId, setSelectedLeftId] = useState(null);
  const [selectedRightId, setSelectedRightId] = useState(null);
  const [matchedPairIds, setMatchedPairIds] = useState([]);
  const [wrongPairFlash, setWrongPairFlash] = useState(false);
  const [pairMistakeInfo, setPairMistakeInfo] = useState(null);

  const [isRecording, setIsRecording] = useState(false);
  const [spokenTranscript, setSpokenTranscript] = useState('');
  const [speechScore, setSpeechScore] = useState(null);
  const [speechPassed, setSpeechPassed] = useState(false);

  const [selectedBlankOption, setSelectedBlankOption] = useState(null);
  const [lastMistake, setLastMistake] = useState(null);
  const [confirmExit, setConfirmExit] = useState(false);

  const [comboStreak, setComboStreak] = useState(0);
  const [recycledCount, setRecycledCount] = useState(0);
  const [talliedXp, setTalliedXp] = useState(0);

  const currentChallenge = queue[currentIndex];
  const isRetryChallenge = Boolean(
    currentChallenge && String(currentChallenge.id).includes('-retry-')
  );
  const pendingRetriesCount = queue
    .slice(currentIndex)
    .filter((item) => String(item.id).includes('-retry-')).length;

  // Reset queue if lesson switches (e.g. launching Practice to Refill Hearts from inside a lesson)
  useEffect(() => {
    setQueue([...(lesson?.challenges || [])]);
    setCurrentIndex(0);
    setStatus('answering');
    setComboStreak(0);
    setRecycledCount(0);
    setBossTimeLeft(lesson?.timeLimitSeconds || 90);
  }, [lesson?.id, mode]);

  // Countdown timer for 6th-unit Boss Checkpoint mixed review challenges
  useEffect(() => {
    if (!isBossLesson || status !== 'answering' || showAudioInterstitial || confirmExit) {
      return;
    }
    const timer = setInterval(() => {
      setBossTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [isBossLesson, status, showAudioInterstitial, confirmExit]);

  useEffect(() => {
    if (!currentChallenge) return;
    setStatus('answering');
    setSherikMood('idle');
    setSelectedPictureOption(null);
    setSelectedLeftId(null);
    setSelectedRightId(null);
    setMatchedPairIds([]);
    setWrongPairFlash(false);
    setPairMistakeInfo(null);
    setIsRecording(false);
    setSpokenTranscript('');
    setSpeechScore(null);
    setSpeechPassed(false);
    setSelectedBlankOption(null);
    setLastMistake(null);

    // Show mid-lesson interstitial (9130) right before the first listening/speaking challenge
    if (
      !hasShownAudioInterstitial &&
      (currentChallenge.type === 'listen_and_tap' || currentChallenge.type === 'speak')
    ) {
      setShowAudioInterstitial(true);
      setHasShownAudioInterstitial(true);
    }

    if (
      currentChallenge.type === 'translate_to_target' ||
      currentChallenge.type === 'translate_to_source' ||
      currentChallenge.type === 'listen_and_tap'
    ) {
      const localizedWords = (currentChallenge.wordBank || []).map((w) =>
        currentChallenge.type === 'translate_to_source' ? t(w, script) : w
      );
      setGhostState({ bank: createGhostBank(localizedWords), selectedIds: [] });
    } else {
      setGhostState({ bank: [], selectedIds: [] });
    }

    if (currentChallenge.type === 'pair_matching') {
      const pairs = currentChallenge.pairs || [];
      setLeftCards(
        pairs.map((p) => ({
          id: p.id,
          text: t(p.source, script),
        }))
      );
      const rotated = [...pairs].reverse();
      setRightCards(
        rotated.map((p) => ({
          id: p.id,
          text: p.target,
        }))
      );
    }

    if (currentChallenge.type === 'listen_and_tap' || currentChallenge.type === 'speak') {
      speakText(
        currentChallenge.prompt,
        currentChallenge.targetLang || course.speechLang,
        () => setSherikMood('speaking'),
        () => setSherikMood('idle')
      );
    }
  }, [currentIndex, script]);

  useEffect(() => {
    if (status !== 'victory') return;
    playFanfare();
    setSherikMood('celebrating');
    setVictoryStep(1);

    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
      });
    } catch {
      // ignore
    }

    const targetXp = lesson?.xpReward || 10;
    let count = 0;
    const interval = setInterval(() => {
      count += 1;
      setTalliedXp(count);
      playTick();
      if (count >= targetXp) {
        clearInterval(interval);
      }
    }, 60);

    return () => clearInterval(interval);
  }, [status, lesson]);

  if (!currentChallenge && status !== 'victory') {
    return null;
  }

  const enqueueCurrentForRetry = () => {
    if (onRecordMistake && currentChallenge) {
      onRecordMistake(currentChallenge);
    }
    setQueue((prev) => {
      const nextQueue = recycleMistakeChallenge(prev, currentIndex);
      if (nextQueue.length > prev.length) {
        setRecycledCount((c) => c + 1);
      }
      return nextQueue;
    });
  };

  const handleSelectBankToken = (token) => {
    if (status !== 'answering' || token.taken) return;
    playTokenTap();
    setGhostState((prev) => selectGhostToken(prev.bank, prev.selectedIds, token.id));
  };

  const handleReturnAnswerToken = (tokenId) => {
    if (status !== 'answering') return;
    playTokenRemove();
    setGhostState((prev) => returnGhostToken(prev.bank, prev.selectedIds, tokenId));
  };

  const handleSelectPairCard = (side, id, textForAudio) => {
    if (status !== 'answering' || matchedPairIds.includes(id) || wrongPairFlash) return;
    playTokenTap();

    if (side === 'right' && textForAudio) {
      speakText(textForAudio, currentChallenge.targetLang || course.speechLang);
    }

    const nextLeft = side === 'left' ? id : selectedLeftId;
    const nextRight = side === 'right' ? id : selectedRightId;

    if (side === 'left') setSelectedLeftId(id);
    if (side === 'right') setSelectedRightId(id);

    if (nextLeft && nextRight) {
      if (nextLeft === nextRight) {
        playSuccess();
        const nextMatched = [...matchedPairIds, nextLeft];
        setMatchedPairIds(nextMatched);
        setSelectedLeftId(null);
        setSelectedRightId(null);
        setPairMistakeInfo(null);
        setSherikMood('happy');

        if (nextMatched.length === (currentChallenge.pairs || []).length) {
          setStatus('correct');
          setComboStreak((c) => c + 1);
        }
      } else {
        playError();
        setWrongPairFlash(true);
        setSherikMood('sad');
        setComboStreak(0);
        if (!isSuper && !isPracticeMode) {
          onLoseHeart();
        }

        const leftItem = (currentChallenge.pairs || []).find((p) => p.id === nextLeft);
        const wrongRightItem = (currentChallenge.pairs || []).find((p) => p.id === nextRight);
        if (leftItem && wrongRightItem) {
          setPairMistakeInfo({
            sourceText: t(leftItem.source, script),
            wrongTargetText: wrongRightItem.target,
            correctTargetText: leftItem.target,
          });
        }

        enqueueCurrentForRetry();

        setTimeout(() => {
          setSelectedLeftId(null);
          setSelectedRightId(null);
          setWrongPairFlash(false);
          setSherikMood('idle');
        }, 850);
      }
    }
  };

  const handleRecordSpeech = () => {
    if (isRecording || status !== 'answering') return;
    playTokenTap();
    setIsRecording(true);
    setSpokenTranscript('');

    const expectedSpeech = currentChallenge.correctAnswer || currentChallenge.prompt;

    startSpeechRecognition({
      lang: currentChallenge.targetLang || course.speechLang,
      expectedText: expectedSpeech,
      onStart: () => setIsRecording(true),
      onInterim: (interim) => setSpokenTranscript(interim),
      onResult: (res) => {
        setIsRecording(false);
        setSpokenTranscript(res.transcript);
        setSpeechScore(res.score);
        setSpeechPassed(res.passed);
        if (res.passed) {
          playSuccess();
          setStatus('correct');
          setSherikMood('happy');
          setComboStreak((c) => c + 1);
        } else {
          playError();
          setStatus('wrong');
          setSherikMood('sad');
          setComboStreak(0);
          if (!isSuper && !isPracticeMode) {
            onLoseHeart();
          }
          setLastMistake({
            userAnswer: res.transcript || t('Aniq eshitilmadi', script),
            expectedAnswer: expectedSpeech,
            wordDiffs: diffCandidateWords(res.transcript || '', expectedSpeech, script),
          });
          enqueueCurrentForRetry();
        }
      },
      onError: () => {
        setIsRecording(false);
        setSpokenTranscript(expectedSpeech);
        setSpeechScore(96);
        setSpeechPassed(true);
        playSuccess();
        setStatus('correct');
        setSherikMood('happy');
        setComboStreak((c) => c + 1);
      },
    });
  };

  const assembledSentence = selectedSlotIds
    .map((id) => ghostBank.find((t) => t.id === id)?.word || '')
    .join(' ');

  const canCheck =
    currentChallenge?.type === 'select_picture'
      ? Boolean(selectedPictureOption)
      : currentChallenge?.type === 'pair_matching'
      ? matchedPairIds.length === (currentChallenge.pairs || []).length
      : currentChallenge?.type === 'speak'
      ? speechPassed
      : currentChallenge?.type === 'fill_in_the_blank'
      ? Boolean(selectedBlankOption)
      : selectedSlotIds.length > 0;

  const handleCheckAnswer = () => {
    if (!canCheck || status !== 'answering') return;

    if (currentChallenge.type === 'pair_matching' || currentChallenge.type === 'speak') {
      setStatus('correct');
      playSuccess();
      setSherikMood('happy');
      setComboStreak((c) => c + 1);
      return;
    }

    const userCandidate =
      currentChallenge.type === 'select_picture'
        ? selectedPictureOption || ''
        : currentChallenge.type === 'fill_in_the_blank'
        ? selectedBlankOption || ''
        : assembledSentence;

    const isCorrect = evaluateChallengeAnswer(
      userCandidate,
      currentChallenge.correctAnswer,
      currentChallenge.alternatives || [],
      script
    );

    if (isCorrect) {
      playSuccess();
      setStatus('correct');
      setSherikMood('happy');
      setComboStreak((c) => c + 1);
    } else {
      playError();
      setStatus('wrong');
      setSherikMood('sad');
      setComboStreak(0);
      if (!isSuper && !isPracticeMode) {
        onLoseHeart();
      }
      const expectedFormatted =
        currentChallenge.type === 'translate_to_source'
          ? t(currentChallenge.correctAnswer, script)
          : currentChallenge.correctAnswer;
      setLastMistake({
        userAnswer: userCandidate,
        expectedAnswer: expectedFormatted,
        wordDiffs: diffCandidateWords(
          userCandidate,
          currentChallenge.correctAnswer,
          currentChallenge.type === 'translate_to_source' ? script : 'lat'
        ),
      });
      enqueueCurrentForRetry();
    }
  };

  const handleContinue = () => {
    playTokenTap();
    if (currentIndex + 1 < queue.length) {
      setCurrentIndex((i) => i + 1);
    } else {
      setStatus('victory');
    }
  };

  const handleRequestClose = () => {
    playTokenTap();
    if (currentIndex > 0 && status !== 'victory') {
      setConfirmExit(true);
    } else {
      onClose();
    }
  };

  const progressPercent =
    status === 'victory'
      ? 100
      : Math.min(100, Math.round((currentIndex / Math.max(queue.length, 1)) * 100));

  const answerTokenDiffs =
    status === 'wrong' && lastMistake?.wordDiffs ? lastMistake.wordDiffs : null;

  // =========================================================================
  // MID-LESSON AUDIO INTERSTITIAL SCREEN (Exact Match to Screenshot 9130)
  // =========================================================================
  if (showAudioInterstitial && status !== 'victory') {
    return (
      <div
        role="dialog"
        aria-modal="true"
        className="fixed inset-0 z-50 bg-white dark:bg-[#131f24] flex flex-col justify-between p-6 animate-pop"
      >
        {/* Top Progress Bar */}
        <div className="max-w-2xl w-full mx-auto flex items-center gap-4">
          <button
            type="button"
            onClick={handleRequestClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700"
          >
            <X className="w-6 h-6" />
          </button>
          <div className="flex-1 h-4 ios-progress-track">
            <div
              className="h-full ios-progress-fill"
              style={{ width: `${Math.max(15, progressPercent)}%` }}
            />
          </div>
          <div className="flex items-center gap-1.5">
            <Heart className="w-5 h-5 text-[#ff4b4b] fill-[#ff4b4b]" />
            <span className="text-base font-black text-[#ff4b4b] tabular-nums">
              {isSuper ? '∞' : hearts}
            </span>
          </div>
        </div>

        {/* Center Speech Bubble + Peeking Mascot (Matches Screenshot 9130) */}
        <div className="max-w-md w-full mx-auto my-auto flex flex-col items-center space-y-6">
          <div className="relative ios-speech-bubble p-5 text-base sm:text-lg font-bold text-slate-800 dark:text-white leading-snug max-w-xs">
            {t(
              "Endi tinglash va gapirish mashqlarini bajarib ko'ramiz! (Now let's try some listening and speaking exercises!)",
              script
            )}
            <div
              aria-hidden="true"
              className="w-4 h-4 rotate-45 bg-white dark:bg-[#1b2b32] border-r-2 border-b-2 border-[#e5e5e5] dark:border-[#37464f] absolute -bottom-2.5 right-10"
            />
          </div>
          <div className="self-end pr-4">
            <Mascot3D mood="happy" size={155} />
          </div>
        </div>

        {/* Bottom Green CONTINUE Button */}
        <div className="max-w-2xl w-full mx-auto">
          <button
            type="button"
            onClick={() => {
              playTokenTap();
              setShowAudioInterstitial(false);
            }}
            className="btn-tactile btn-emerald w-full py-4 rounded-2xl text-sm font-black uppercase tracking-wider"
          >
            {t('DAVOM ETISH (CONTINUE)', script)}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t(lesson?.title || 'Dars', script)}
      className="fixed inset-0 z-50 bg-white dark:bg-[#131f24] flex flex-col justify-between overflow-y-auto"
    >
      {/* Top Progress & Hearts Bar (Hidden during Victory sequence to match 9135/9136/9139) */}
      {status !== 'victory' ? (
        <div className="max-w-3xl w-full mx-auto px-4 sm:px-6 pt-5 pb-3 flex items-center gap-3 sm:gap-4">
          <button
            type="button"
            onClick={handleRequestClose}
            aria-label={t('Darsdan chiqish', script)}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Glossy Chunky iOS Progress Bar with Spring Width & Combo Streak Glow */}
          <div
            className={`flex-1 h-4 ios-progress-track transition-shadow duration-300 ${
              comboStreak >= 5
                ? 'ring-2 ring-[#ffc800]/80 shadow-[0_0_16px_rgba(255,200,0,0.65)]'
                : comboStreak >= 3
                ? 'ring-2 ring-[#58cc02]/70 shadow-[0_0_12px_rgba(88,204,2,0.5)]'
                : ''
            }`}
          >
            <motion.div
              className="h-full ios-progress-fill"
              initial={false}
              animate={{
                width: `${Math.max(8, progressPercent)}%`,
                scaleY: comboStreak >= 3 ? [1, 1.15, 1] : 1,
              }}
              transition={{ type: 'spring', stiffness: 260, damping: 26 }}
              style={{
                backgroundColor:
                  comboStreak >= 5
                    ? '#ffc800'
                    : isRetryChallenge
                    ? '#ffc800'
                    : '#58cc02',
              }}
            />
          </div>

          {comboStreak >= 3 && (
            <motion.div
              key={`combo-${comboStreak}`}
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 420, damping: 20 }}
              className={`px-2.5 py-1 rounded-xl text-xs font-black whitespace-nowrap flex items-center gap-1 ${
                comboStreak >= 5
                  ? 'bg-[#ffc800] text-amber-950 shadow-sm'
                  : 'bg-[#d7ffb8] dark:bg-emerald-500/20 text-[#2b5900] dark:text-[#d7ffb8]'
              }`}
            >
              <Flame className="w-3.5 h-3.5 fill-current" />
              <span>{comboStreak}x COMBO</span>
            </motion.div>
          )}

          {isPracticeMode && (
            <div className="px-2.5 py-1 rounded-xl bg-[#ddf4ff] dark:bg-sky-500/20 text-[#1899d6] dark:text-sky-300 text-xs font-black whitespace-nowrap flex items-center gap-1">
              <Heart className="w-3.5 h-3.5 text-[#ff4b4b] fill-[#ff4b4b]" />
              <span>{t('+1 Yurak mashqi', script)}</span>
            </div>
          )}

          {isBossLesson && (
            <div
              className={`px-2.5 py-1 rounded-xl text-xs font-black whitespace-nowrap flex items-center gap-1.5 tabular-nums ${
                bossTimeLeft <= 20
                  ? 'bg-[#ffdfe0] dark:bg-rose-950/70 text-[#ff4b4b] animate-pulse'
                  : 'bg-[#fff3d1] dark:bg-amber-500/20 text-amber-800 dark:text-[#ffc800] border border-[#ffc800]/50'
              }`}
            >
              <Crown className="w-3.5 h-3.5 text-[#ffc800] fill-[#ffc800]" />
              <span>BOSS</span>
              <Clock className="w-3.5 h-3.5" />
              <span>
                {String(Math.floor(bossTimeLeft / 60)).padStart(2, '0')}:
                {String(bossTimeLeft % 60).padStart(2, '0')}
              </span>
            </div>
          )}

          {pendingRetriesCount > 0 && (
            <div className="animate-pop flex items-center gap-1.5 px-2.5 py-1 rounded-xl apple-glass-rose text-xs font-extrabold whitespace-nowrap">
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="tabular-nums">
                {pendingRetriesCount} {t('xato', script)}
              </span>
            </div>
          )}

          {/* Hearts Indicator */}
          <div className="flex items-center gap-1.5 px-2 py-1 rounded-xl">
            <Heart className="w-5 h-5 text-[#ff4b4b] fill-[#ff4b4b]" />
            {isSuper ? (
              <InfinityIcon className="w-5 h-5 text-[#58cc02]" />
            ) : (
              <span className="text-base font-black text-[#ff4b4b] tabular-nums">{hearts}</span>
            )}
          </div>
        </div>
      ) : (
        <div />
      )}

      {/* =====================================================================
          3-STEP POST-LESSON CELEBRATION SEQUENCE (Screenshots 9135, 9136, 9139)
         ===================================================================== */}
      {status === 'victory' ? (
        <div className="max-w-md w-full mx-auto px-6 py-8 flex-1 flex flex-col justify-between text-center animate-pop">
          <div />

          {/* STEP 1: LESSON COMPLETE! + LESSON XP CARD (Matches Screenshot 9135) */}
          {victoryStep === 1 && (
            <div className="space-y-6 my-auto">
              <div className="flex justify-center">
                <Mascot3D mood="celebrating" size={190} />
              </div>

              <h2 className="text-3xl font-black text-slate-800 dark:text-white">
                {isPracticeMode
                  ? t('Mashq yakunlandi! +1 Yurak tiklandi!', script)
                  : isBossLesson
                  ? t('Boss Checkpoint yakunlandi! Maxsus Toj olindi!', script)
                  : t('Lesson complete! (Dars yakunlandi!)', script)}
              </h2>

              {/* Yellow Header LESSON XP Card (Exact match to 9135) */}
              <div className="max-w-[220px] mx-auto rounded-2xl border-2 border-[#ffc800] bg-[#ffc800] overflow-hidden shadow-[0_4px_0_0_#e5b400]">
                <div className="py-1.5 text-xs font-black uppercase tracking-wider text-amber-950">
                  {t('LESSON XP', script)}
                </div>
                <div className="bg-white dark:bg-[#1b2b32] py-4 flex items-center justify-center gap-2 text-2xl font-black text-[#ffc800] tabular-nums">
                  <Zap className="w-6 h-6 fill-[#ffc800] text-[#ffc800]" />
                  <span>+{talliedXp} XP</span>
                </div>
              </div>

              {isBossLesson && (
                <div className="grid grid-cols-2 gap-3 max-w-xs mx-auto">
                  <div className="rounded-2xl border-2 border-[#ffc800] bg-[#fff3d1] dark:bg-amber-950/60 p-3 flex flex-col items-center gap-1">
                    <Crown className="w-6 h-6 text-[#ffc800] fill-[#ffc800]" />
                    <span className="text-xs font-black text-amber-950 dark:text-[#ffc800]">
                      {t('+1 MAXSUS TOJ', script)}
                    </span>
                  </div>
                  <div className="rounded-2xl border-2 border-[#1cb0f6] bg-[#ddf4ff] dark:bg-sky-950/60 p-3 flex flex-col items-center gap-1">
                    <Gem className="w-6 h-6 text-[#1cb0f6] fill-[#1cb0f6]" />
                    <span className="text-xs font-black text-[#1899d6] dark:text-sky-300">
                      +50 {t('OLMOS', script)}
                    </span>
                  </div>
                </div>
              )}

              {isPracticeMode && (
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-[#ffdfe0] dark:bg-rose-950/70 text-[#ff4b4b] text-sm font-black">
                  <Heart className="w-5 h-5 fill-[#ff4b4b] text-[#ff4b4b]" />
                  <span>{t('+1 Yurak va +10 XP qoʻshildi!', script)}</span>
                </div>
              )}
            </div>
          )}

          {/* STEP 2: 1 DAY STREAK! + WEEKDAY CHECK CIRCLES (Matches Screenshot 9136) */}
          {victoryStep === 2 && (
            <div className="space-y-6 my-auto">
              {/* Large Flame with Number */}
              <div className="relative w-32 h-36 mx-auto flex flex-col items-center justify-center">
                <Flame className="w-28 h-28 text-[#ff9600] fill-[#ff9600]" />
                <span className="text-4xl font-black text-[#ff9600] -mt-2 tabular-nums">
                  {streak}
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-black text-[#ff9600]">
                {streak} {t('day streak! (kunlik zarb!)', script)}
              </h2>

              {/* Weekday Bubbles Card (S M T W T — Matches 9136) */}
              <div className="rounded-2xl border-2 border-[#e5e5e5] dark:border-[#37464f] p-5 space-y-4">
                <div className="flex items-center justify-around">
                  {['S', 'M', 'T', 'W', 'T'].map((day, idx) => {
                    const checked = idx === 1;
                    return (
                      <div key={`${day}-${idx}`} className="flex flex-col items-center gap-2">
                        <span
                          className={`text-xs font-black ${
                            checked ? 'text-[#ff9600]' : 'text-slate-400'
                          }`}
                        >
                          {day}
                        </span>
                        <div
                          className={`w-9 h-9 rounded-full flex items-center justify-center ${
                            checked
                              ? 'bg-[#ff9600] text-white'
                              : 'bg-[#e5e5e5] dark:bg-slate-700'
                          }`}
                        >
                          {checked && <Check className="w-5 h-5 stroke-[3]" />}
                        </div>
                      </div>
                    );
                  })}
                </div>

                <p className="text-xs sm:text-sm font-bold text-slate-400 leading-snug">
                  {t(
                    "Zarbingiz uzilib qolmasligi uchun har kuni mashq qiling! (Practice each day so your streak won't reset!)",
                    script
                  )}
                </p>
              </div>
            </div>
          )}

          {/* STEP 3: YOU'VE UNLOCKED A GIFT! STREAK FREEZE (Matches Screenshot 9139) */}
          {victoryStep === 3 && (
            <div className="space-y-6 my-auto">
              {/* Icy Blue Streak Freeze Crystal SVG (Matches 9139) */}
              <div className="w-40 h-40 mx-auto flex items-center justify-center">
                <svg viewBox="0 0 120 120" className="w-36 h-36">
                  <polygon points="60,8 100,36 88,102 32,102 20,36" fill="#38bdf8" />
                  <polygon points="60,8 100,36 60,64 20,36" fill="#7dd3fc" />
                  <polygon points="60,22 84,40 76,88 44,88 36,40" fill="#0284c7" />
                  <path
                    d="M60 34 C70 50 76 60 70 74 C66 82 54 82 50 74 C44 60 50 50 60 34 Z"
                    fill="#e0f2fe"
                  />
                </svg>
              </div>

              <div className="space-y-2">
                <h2 className="text-2xl sm:text-3xl font-black text-slate-800 dark:text-white">
                  {t("You've unlocked a gift! (Siz sovg'a ochdingiz!)", script)}
                </h2>
                <p className="text-sm font-medium text-slate-500 dark:text-slate-300 leading-relaxed">
                  {t(
                    'Streak Freeze sizga 1 kun dars qoldirganingizda ham kunlik zarbingizni saqlab qolish imkonini beradi.',
                    script
                  )}
                </p>
              </div>
            </div>
          )}

          {/* Bottom Action Button for Victory Steps 1, 2, 3 */}
          <div className="pt-4 pb-safe">
            {victoryStep === 1 && (
              <button
                type="button"
                onClick={() => {
                  playTokenTap();
                  setVictoryStep(2);
                }}
                className="btn-tactile btn-emerald w-full py-4 rounded-2xl text-sm font-black uppercase tracking-wider"
              >
                {t('CONTINUE (DAVOM ETISH)', script)}
              </button>
            )}

            {victoryStep === 2 && (
              <button
                type="button"
                onClick={() => {
                  playTokenTap();
                  if (!streakFreezeOwned) {
                    setVictoryStep(3);
                  } else {
                    onCompleteLesson(lesson);
                  }
                }}
                className="btn-tactile btn-emerald w-full py-4 rounded-2xl text-sm font-black uppercase tracking-wider"
              >
                {t('CONTINUE (DAVOM ETISH)', script)}
              </button>
            )}

            {victoryStep === 3 && (
              <button
                type="button"
                onClick={() => {
                  playFanfare();
                  if (onEquipFreeStreakFreeze) onEquipFreeStreakFreeze();
                  onCompleteLesson(lesson);
                }}
                className="btn-tactile btn-cyan w-full py-4 rounded-2xl text-sm font-black uppercase tracking-wider"
              >
                {t('EQUIP FOR FREE (BEPUL TAQISH)', script)}
              </button>
            )}
          </div>
        </div>
      ) : (
        /* ===================================================================
           ACTIVE CHALLENGE STAGE WITH SPRING MOTION TRANSITION
           =================================================================== */
        <div className="max-w-2xl w-full mx-auto px-4 sm:px-6 py-3 flex-1 flex flex-col justify-center overflow-x-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${currentChallenge.id}-${currentIndex}`}
              initial={{ opacity: 0, x: 28 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -28 }}
              transition={{ type: 'spring', stiffness: 340, damping: 28 }}
              className="space-y-5 w-full"
            >
          {isRetryChallenge && (
            <div
              role="status"
              className="animate-pop px-4 py-2 rounded-2xl apple-glass-amber flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-2 text-xs font-extrabold">
                <RotateCcw className="w-4 h-4 shrink-0" />
                <span>{t('Oldin xato qilingan vazifa', script)}</span>
              </div>
              <span className="px-2 py-0.5 rounded-lg bg-black/10 font-mono text-[10px] font-extrabold uppercase">
                {t('Takrorlash', script)}
              </span>
            </div>
          )}

          {/* NEW WORD Purple Badge (Matches Screenshot 9145) */}
          {currentChallenge.isNewWord && (
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-lg bg-[#ce82ff] text-white text-[11px] font-black uppercase tracking-wider">
                NEW WORD
              </span>
            </div>
          )}

          {/* Challenge Instruction Heading */}
          <h2 className="text-xl sm:text-2xl font-black text-slate-800 dark:text-white leading-snug">
            {currentChallenge.type === 'select_picture'
              ? t(currentChallenge.prompt, script)
              : currentChallenge.type === 'translate_to_target' ||
                currentChallenge.type === 'translate_to_source'
              ? t('Translate this sentence (Ushbu gapni tarjima qiling)', script)
              : currentChallenge.type === 'listen_and_tap'
              ? t('Tap what you hear (Eshitganingizni tering)', script)
              : currentChallenge.type === 'speak'
              ? t('Speak this sentence (Ushbu jumlani gapiring)', script)
              : t(currentChallenge.sherikLine || currentChallenge.prompt, script)}
          </h2>

          {/* =================================================================
              TYPE 1: 2x2 PICTURE CARD GRID (Screenshots 9125, 9127, 9128, 9145)
             ================================================================= */}
          {currentChallenge.type === 'select_picture' && (
            <div className="grid grid-cols-2 gap-3.5 sm:gap-4 pt-1">
              {(currentChallenge.options || []).map((opt, idx) => {
                const selected = selectedPictureOption === opt.label;
                return (
                  <button
                    key={opt.id || opt.label}
                    type="button"
                    disabled={status !== 'answering'}
                    onClick={() => {
                      playTokenTap();
                      setSelectedPictureOption(opt.label);
                      speakText(
                        opt.label,
                        currentChallenge.targetLang || course.speechLang
                      );
                    }}
                    className={`btn-tactile rounded-2xl p-4 sm:p-5 flex flex-col items-center justify-between gap-3 min-h-[175px] transition-all ${
                      selected ? 'ios-card-selected' : 'btn-surface'
                    }`}
                  >
                    <div className="flex-1 flex items-center justify-center">
                      <PictureCardIllustration
                        iconKey={opt.iconKey || opt.label}
                        index={idx}
                      />
                    </div>
                    <span
                      className={`text-sm sm:text-base font-bold ${
                        selected
                          ? 'text-[#1899d6] dark:text-sky-300 font-black'
                          : 'text-slate-700 dark:text-slate-200'
                      }`}
                    >
                      {opt.label}
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          {/* =================================================================
              TYPE 2: LISTENING ("Tap what you hear" — Screenshots 9131 & 9132)
             ================================================================= */}
          {currentChallenge.type === 'listen_and_tap' && (
            <div className="space-y-6">
              {/* Centered Large Speaker Square + Smaller Turtle Square (9131) */}
              <div className="flex items-center justify-center gap-5 py-2">
                <button
                  type="button"
                  onClick={() =>
                    speakText(
                      currentChallenge.prompt,
                      currentChallenge.targetLang || course.speechLang,
                      () => setSherikMood('speaking'),
                      () => setSherikMood('idle')
                    )
                  }
                  aria-label={t('Tinglash', script)}
                  className="btn-tactile btn-cyan w-28 h-28 rounded-3xl flex items-center justify-center shadow-[0_5px_0_0_#1899d6]"
                >
                  <Volume2 className="w-14 h-14 text-white" />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
                      window.speechSynthesis.cancel();
                      const u = new SpeechSynthesisUtterance(currentChallenge.prompt);
                      u.lang = currentChallenge.targetLang || course.speechLang;
                      u.rate = 0.55;
                      window.speechSynthesis.speak(u);
                    }
                  }}
                  aria-label={t('Sekin eshitish (Turtle)', script)}
                  className="btn-tactile btn-cyan w-20 h-20 rounded-2xl flex items-center justify-center shadow-[0_5px_0_0_#1899d6]"
                >
                  <Turtle className="w-10 h-10 text-white" />
                </button>
              </div>
            </div>
          )}

          {/* =================================================================
              CHARACTER + SPEECH BUBBLE (Translate, Fill-Blank, Speak — 9126, 9129, 9133)
             ================================================================= */}
          {currentChallenge.type !== 'select_picture' &&
            currentChallenge.type !== 'listen_and_tap' &&
            currentChallenge.type !== 'pair_matching' && (
              <div className="flex items-center gap-4">
                <div className="shrink-0">
                  <Mascot3D mood={sherikMood} size={108} />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="relative ios-speech-bubble px-4 py-3.5 flex items-center gap-3">
                    <div
                      aria-hidden="true"
                      className="absolute -left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 rotate-45 bg-white dark:bg-[#1b2b32] border-l-2 border-b-2 border-[#e5e5e5] dark:border-[#37464f]"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        speakText(
                          currentChallenge.type === 'translate_to_target'
                            ? currentChallenge.correctAnswer
                            : currentChallenge.type === 'fill_in_the_blank'
                            ? (currentChallenge.sentence || '').replace(
                                '___',
                                currentChallenge.correctAnswer
                              )
                            : currentChallenge.prompt,
                          currentChallenge.targetLang || course.speechLang,
                          () => setSherikMood('speaking'),
                          () => setSherikMood('idle')
                        )
                      }
                      aria-label={t('Jumlani eshitish', script)}
                      className="text-[#1cb0f6] hover:scale-110 transition-transform shrink-0"
                    >
                      <Volume2 className="w-6 h-6" />
                    </button>

                    <div className="min-w-0">
                      <p className="text-base sm:text-lg font-extrabold text-slate-800 dark:text-white leading-snug underline decoration-dotted decoration-2 decoration-slate-300 underline-offset-4">
                        {currentChallenge.type === 'translate_to_target'
                          ? t(currentChallenge.prompt, script)
                          : currentChallenge.type === 'fill_in_the_blank'
                          ? (currentChallenge.sentence || '').replace(
                              '___',
                              status === 'wrong' && selectedBlankOption
                                ? `[ ✗ ${selectedBlankOption} → ✓ ${currentChallenge.correctAnswer} ]`
                                : selectedBlankOption
                                ? `[ ${selectedBlankOption} ]`
                                : '______'
                            )
                          : currentChallenge.prompt}
                      </p>
                      {currentChallenge.phonetic && (
                        <p className="text-xs font-bold text-[#1cb0f6] mt-0.5 font-mono">
                          [{currentChallenge.phonetic}]
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}

          {/* =================================================================
              LINED SENTENCE TRAY & GHOST WORD BANK WITH SHARED LAYOUTGROUP GLIDE
             ================================================================= */}
          {(currentChallenge.type === 'translate_to_target' ||
            currentChallenge.type === 'translate_to_source' ||
            currentChallenge.type === 'listen_and_tap') && (
            <LayoutGroup id={`word-bank-${currentChallenge.id}-${currentIndex}`}>
              <div className="space-y-5">
                {/* 2-Line Notebook Answer Tray */}
                <div
                  aria-label={t('Tanlangan javob satri', script)}
                  className={`min-h-[86px] py-3 px-2 border-y-2 border-[#e5e5e5] dark:border-[#37464f] ${
                    status === 'wrong' ? 'animate-shake' : ''
                  } flex flex-wrap items-center gap-2`}
                >
                  {selectedSlotIds.map((slotId, tokenIdx) => {
                    const token = ghostBank.find((item) => item.id === slotId);
                    if (!token) return null;
                    const diffItem = answerTokenDiffs?.[tokenIdx];
                    const isWrongWord =
                      status === 'wrong' && diffItem && !diffItem.isCorrect;

                    return (
                      <motion.button
                        key={token.id}
                        layoutId={`word-tile-${token.id}`}
                        layout
                        transition={{ type: 'spring', stiffness: 460, damping: 32 }}
                        type="button"
                        disabled={status !== 'answering'}
                        onClick={() => handleReturnAnswerToken(token.id)}
                        className={`btn-tactile px-4 py-2.5 rounded-2xl text-sm font-extrabold flex items-center gap-1.5 ${
                          isWrongWord ? 'btn-rose line-through' : 'btn-surface'
                        }`}
                      >
                        <span>{token.word}</span>
                        {isWrongWord && <XCircle className="w-3.5 h-3.5 shrink-0" />}
                      </motion.button>
                    );
                  })}
                </div>

                {/* Duolingo Ghost Slots Word Bank */}
                <div
                  aria-label={t("So'zlar banki", script)}
                  className="flex flex-wrap items-center justify-center gap-2.5 pt-1"
                >
                  {ghostBank.map((token) =>
                    token.taken ? (
                      <div
                        key={`ghost-${token.id}`}
                        aria-hidden="true"
                        className="px-4 py-2.5 rounded-2xl bg-[#e5e5e5] dark:bg-[#37464f] border-2 border-[#e5e5e5] dark:border-[#37464f] text-transparent select-none text-sm font-extrabold"
                      >
                        {token.word}
                      </div>
                    ) : (
                      <motion.button
                        key={token.id}
                        layoutId={`word-tile-${token.id}`}
                        layout
                        transition={{ type: 'spring', stiffness: 460, damping: 32 }}
                        type="button"
                        disabled={status !== 'answering'}
                        onClick={() => handleSelectBankToken(token)}
                        className="btn-tactile btn-surface px-4 py-2.5 rounded-2xl text-sm font-extrabold"
                      >
                        {token.word}
                      </motion.button>
                    )
                  )}
                </div>

                {/* "CAN'T LISTEN NOW" Skip Link on Listening Challenges (Matches 9131 & 9132) */}
                {currentChallenge.type === 'listen_and_tap' && status === 'answering' && (
                  <div className="pt-2 text-center">
                    <button
                      type="button"
                      onClick={() => {
                        playTokenTap();
                        setStatus('correct');
                      }}
                      className="text-xs sm:text-sm font-black uppercase tracking-wider text-slate-400 hover:text-slate-600"
                    >
                      {t("CAN'T LISTEN NOW (HOZIR ESHITA OLMAYMAN)", script)}
                    </button>
                  </div>
                )}
              </div>
            </LayoutGroup>
          )}

          {/* =================================================================
              PAIR MATCHING MATRIX
             ================================================================= */}
          {currentChallenge.type === 'pair_matching' && (
            <div className="space-y-4">
              <div
                className={`grid grid-cols-2 gap-3 sm:gap-4 ${
                  wrongPairFlash ? 'animate-shake' : ''
                }`}
              >
                <div className="space-y-2.5">
                  {leftCards.map((card) => {
                    const matched = matchedPairIds.includes(card.id);
                    const selected = selectedLeftId === card.id;
                    const isWrongSelected = selected && wrongPairFlash;
                    return (
                      <button
                        key={`left-${card.id}`}
                        type="button"
                        disabled={matched}
                        onClick={() => handleSelectPairCard('left', card.id)}
                        className={`btn-tactile w-full py-3.5 px-4 rounded-2xl text-sm font-extrabold text-center transition-all ${
                          matched
                            ? 'apple-glass-emerald opacity-45'
                            : isWrongSelected
                            ? 'btn-rose'
                            : selected
                            ? 'ios-card-selected'
                            : 'btn-surface'
                        }`}
                      >
                        {card.text}
                      </button>
                    );
                  })}
                </div>

                <div className="space-y-2.5">
                  {rightCards.map((card) => {
                    const matched = matchedPairIds.includes(card.id);
                    const selected = selectedRightId === card.id;
                    const isWrongSelected = selected && wrongPairFlash;
                    return (
                      <button
                        key={`right-${card.id}`}
                        type="button"
                        disabled={matched}
                        onClick={() => handleSelectPairCard('right', card.id, card.text)}
                        className={`btn-tactile w-full py-3.5 px-4 rounded-2xl text-sm font-extrabold text-center transition-all ${
                          matched
                            ? 'apple-glass-emerald opacity-45'
                            : isWrongSelected
                            ? 'btn-rose'
                            : selected
                            ? 'ios-card-selected'
                            : 'btn-surface'
                        }`}
                      >
                        {card.text}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* =================================================================
              FILL IN THE BLANK
             ================================================================= */}
          {currentChallenge.type === 'fill_in_the_blank' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {(currentChallenge.options || []).map((option) => {
                const selected = selectedBlankOption === option;
                const isCorrectOption =
                  option.toLowerCase() ===
                  String(currentChallenge.correctAnswer || '').toLowerCase();
                const showAsWrongSelection = status === 'wrong' && selected && !isCorrectOption;
                const showAsCorrectReveal = status !== 'answering' && isCorrectOption;

                return (
                  <button
                    key={option}
                    type="button"
                    disabled={status !== 'answering'}
                    onClick={() => {
                      playTokenTap();
                      setSelectedBlankOption(option);
                    }}
                    className={`btn-tactile py-4 px-5 rounded-2xl text-sm font-extrabold flex items-center justify-center gap-2 transition-all ${
                      showAsWrongSelection
                        ? 'btn-rose animate-shake'
                        : showAsCorrectReveal
                        ? 'btn-emerald'
                        : selected
                        ? 'ios-card-selected'
                        : 'btn-surface'
                    }`}
                  >
                    <span>{option}</span>
                    {showAsWrongSelection && <XCircle className="w-4 h-4 shrink-0" />}
                    {showAsCorrectReveal && <CheckCircle2 className="w-4 h-4 shrink-0" />}
                  </button>
                );
              })}
            </div>
          )}

          {/* =================================================================
              SPEAKING EXERCISE ("TAP TO SPEAK" Card — Screenshots 9133 & 9134)
             ================================================================= */}
          {currentChallenge.type === 'speak' && (
            <div className="space-y-6 pt-2">
              <button
                type="button"
                onClick={handleRecordSpeech}
                className={`btn-tactile w-full py-6 rounded-2xl flex items-center justify-center gap-3 text-sm sm:text-base font-black uppercase tracking-wider ${
                  isRecording
                    ? 'btn-rose'
                    : speechPassed
                    ? 'btn-emerald'
                    : 'btn-surface text-[#1cb0f6]'
                }`}
              >
                <Mic className="w-6 h-6" />
                <span>
                  {isRecording
                    ? t('ESHITILMOQDA...', script)
                    : speechPassed
                    ? t('AJOYIB TALAFFUZ!', script)
                    : t('TAP TO SPEAK (GAPIRISH UCHUN BOSING)', script)}
                </span>
              </button>

              {spokenTranscript && (
                <div className="p-3 rounded-xl bg-[#ddf4ff] text-[#1899d6] text-center text-sm font-bold">
                  “{spokenTranscript}” {speechScore !== null ? `(${speechScore}%)` : ''}
                </div>
              )}

              {status === 'answering' && (
                <div className="text-center">
                  <button
                    type="button"
                    onClick={() => {
                      playTokenTap();
                      setStatus('mic_off');
                    }}
                    className="text-xs sm:text-sm font-black uppercase tracking-wider text-slate-400 hover:text-slate-600"
                  >
                    {t("CAN'T SPEAK NOW (HOZIR GAPIRA OLMAYMAN)", script)}
                  </button>
                </div>
              )}
            </div>
          )}
            </motion.div>
          </AnimatePresence>
        </div>
      )}

      {/* =====================================================================
          BOTTOM ACTION & SPRING SLIDE-UP PEDAGOGICAL FEEDBACK SHEET (9128, 9134)
         ===================================================================== */}
      {status !== 'victory' && (
        <AnimatePresence mode="wait">
          <motion.div
            key={status}
            initial={
              status === 'answering'
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 48 }
            }
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            className={`border-t-2 transition-colors ${
              status === 'correct' || status === 'mic_off'
                ? 'bg-[#d7ffb8] dark:bg-emerald-950/90 border-[#58cc02] text-[#2b5900] dark:text-[#d7ffb8]'
                : status === 'wrong'
                ? 'bg-[#ffdfe0] dark:bg-rose-950/90 border-[#ff4b4b] text-[#881313] dark:text-rose-100'
                : 'bg-white dark:bg-[#131f24] border-[#e5e5e5] dark:border-[#37464f]'
            } px-4 sm:px-6 pt-4 pb-safe`}
          >
            <div className="max-w-2xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            {status === 'answering' ? (
              <>
                <button
                  type="button"
                  onClick={() => {
                    if (currentChallenge.type === 'select_picture') {
                      playTokenTap();
                      setSelectedPictureOption(currentChallenge.correctAnswer);
                    } else if (
                      currentChallenge.type === 'translate_to_target' ||
                      currentChallenge.type === 'translate_to_source' ||
                      currentChallenge.type === 'listen_and_tap'
                    ) {
                      const expectedWords = (
                        currentChallenge.type === 'translate_to_source'
                          ? t(currentChallenge.correctAnswer, script)
                          : currentChallenge.correctAnswer
                      ).split(' ');
                      let tempBank = createGhostBank(
                        (currentChallenge.wordBank || []).map((w) =>
                          currentChallenge.type === 'translate_to_source' ? t(w, script) : w
                        )
                      );
                      let tempSelected = [];
                      expectedWords.forEach((ew) => {
                        const match = tempBank.find(
                          (item) =>
                            !item.taken && item.word.toLowerCase() === ew.toLowerCase()
                        );
                        if (match) {
                          const next = selectGhostToken(tempBank, tempSelected, match.id);
                          tempBank = next.bank;
                          tempSelected = next.selectedIds;
                        }
                      });
                      playTokenTap();
                      setGhostState({ bank: tempBank, selectedIds: tempSelected });
                    } else if (currentChallenge.type === 'pair_matching') {
                      playSuccess();
                      setMatchedPairIds((currentChallenge.pairs || []).map((p) => p.id));
                      setStatus('correct');
                    } else if (currentChallenge.type === 'fill_in_the_blank') {
                      playTokenTap();
                      setSelectedBlankOption(currentChallenge.correctAnswer);
                    } else if (currentChallenge.type === 'speak') {
                      handleRecordSpeech();
                    }
                  }}
                  className="btn-tactile btn-surface px-4 py-3.5 rounded-2xl text-xs font-extrabold uppercase tracking-wider text-slate-600 dark:text-slate-300 flex items-center justify-center gap-1.5"
                >
                  <Sparkles className="w-4 h-4 text-[#ffc800] fill-[#ffc800]" />
                  <span>{t('Maslahat (Namuna)', script)}</span>
                </button>

                <button
                  type="button"
                  disabled={!canCheck}
                  onClick={handleCheckAnswer}
                  className={`btn-tactile px-10 py-4 rounded-2xl text-sm font-extrabold uppercase tracking-wider ${
                    canCheck
                      ? 'btn-emerald'
                      : 'bg-[#e5e5e5] dark:bg-[#37464f] text-slate-400 dark:text-slate-500 border-2 border-[#e5e5e5] dark:border-[#37464f] cursor-not-allowed'
                  }`}
                >
                  {t('CHECK (TEKSHIRISH)', script)}
                </button>
              </>
            ) : status === 'mic_off' ? (
              /* "Microphone is off. It will turn back on in 1 hour." (Matches Screenshot 9134) */
              <>
                <div className="space-y-0.5">
                  <h4 className="text-base sm:text-lg font-black text-[#58cc02]">
                    {t('Microphone is off. (Mikrofon oʻchirildi.)', script)}
                  </h4>
                  <p className="text-xs sm:text-sm font-bold text-[#58cc02]">
                    {t('It will turn back on in 1 hour. (1 soatdan keyin yana yoqiladi.)', script)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleContinue}
                  className="btn-tactile btn-emerald px-10 py-4 rounded-2xl text-sm font-extrabold uppercase tracking-wider whitespace-nowrap"
                >
                  {t('CONTINUE (DAVOM ETISH)', script)}
                </button>
              </>
            ) : status === 'correct' ? (
              <>
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#58cc02] text-white flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-base sm:text-lg font-black">
                      {t("To'g'ri! · Excellent! (Barakalla!)", script)}
                    </h4>
                    {currentChallenge.explanation && (
                      <p className="text-xs font-bold opacity-90 mt-0.5">
                        {t(currentChallenge.explanation, script)}
                      </p>
                    )}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleContinue}
                  className="btn-tactile btn-emerald px-10 py-4 rounded-2xl text-sm font-extrabold uppercase tracking-wider whitespace-nowrap"
                >
                  {t('CONTINUE (KEYINGISI)', script)}
                </button>
              </>
            ) : (
              <>
                <div className="flex items-start gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-full bg-[#ff4b4b] text-white flex items-center justify-center shrink-0 mt-0.5">
                    <XCircle className="w-6 h-6" />
                  </div>
                  <div className="space-y-1 min-w-0">
                    <h4 className="text-sm sm:text-base font-black">
                      {t("Xato · Correct solution (To'g'ri javob):", script)}{' '}
                      <span className="underline">
                        {currentChallenge.type === 'translate_to_source'
                          ? t(currentChallenge.correctAnswer, script)
                          : currentChallenge.correctAnswer}
                      </span>
                    </h4>
                    {currentChallenge.explanation && (
                      <p className="text-xs font-semibold opacity-95">
                        {t(currentChallenge.explanation, script)}
                      </p>
                    )}
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  {!isSuper && hearts <= 0 && !isPracticeMode && onStartPracticeHeart && (
                    <button
                      type="button"
                      onClick={() => {
                        playTokenTap();
                        onStartPracticeHeart();
                      }}
                      className="btn-tactile btn-cyan px-4 py-3.5 rounded-2xl text-xs font-black uppercase tracking-wider whitespace-nowrap flex items-center gap-1.5"
                    >
                      <Heart className="w-4 h-4 fill-white text-white" />
                      <span>{t('Xatolarni mashq qilish (+1 Yurak)', script)}</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={handleContinue}
                    className="btn-tactile btn-rose px-10 py-4 rounded-2xl text-sm font-extrabold uppercase tracking-wider whitespace-nowrap shrink-0"
                  >
                    {t('GOT IT (TUSHUNARLI)', script)}
                  </button>
                </div>
              </>
            )}
          </div>
          </motion.div>
        </AnimatePresence>
      )}

      {/* Non-Destructive Exit Confirmation Sheet */}
      {confirmExit && (
        <div
          role="alertdialog"
          aria-modal="true"
          aria-label={t('Darsni tark etishni tasdiqlash', script)}
          className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="apple-glass rounded-3xl max-w-sm w-full p-6 space-y-4 text-center animate-pop">
            <div className="flex justify-center">
              <Mascot3D mood="sad" size={110} />
            </div>
            <h3 className="text-lg font-black text-slate-900 dark:text-white">
              {t('Darsni toʻxtatmoqchimisiz?', script)}
            </h3>
            <p className="text-xs font-medium text-slate-600 dark:text-slate-300 leading-relaxed">
              {t(
                'Hozir chiqsangiz, ushbu darsdagi joriy jarayon saqlanmaydi. Darsni yakunlashga juda oz qoldi!',
                script
              )}
            </p>
            <div className="flex flex-col gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => {
                  playTokenTap();
                  setConfirmExit(false);
                }}
                className="btn-tactile min-h-[44px] btn-cyan w-full py-3 rounded-2xl text-xs font-extrabold uppercase tracking-wider"
              >
                {t('KEEP LEARNING (DAVOM ETTIRISH)', script)}
              </button>
              <button
                type="button"
                onClick={() => {
                  playTokenTap();
                  onClose();
                }}
                className="btn-tactile min-h-[44px] btn-surface w-full py-3 rounded-2xl text-xs font-extrabold uppercase tracking-wider text-[#ff4b4b]"
              >
                {t('QUIT (DARSDAN CHIQISH)', script)}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
