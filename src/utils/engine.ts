/**
 * Pure Logic Engine for LingoUz:
 * - Uzbek Latin <-> Cyrillic bidirectional transliteration
 * - Challenge answer normalization & grading
 * - Duolingo Ghost Slot word bank state transitions
 * - Mistake recycling queue logic
 */

export interface GhostToken {
  id: string;
  word: string;
  taken: boolean;
}

const PRESERVED_TERMS = [
  'IELTS Foundation',
  'Present Simple',
  'Past Simple',
  'Future Simple',
  'Irregular verbs',
  'Streak Freeze',
  'Super Lingo',
  'EPS-TOPIK',
  'Click Up',
  'Uzum Pay',
  'Would like',
  'Digraphs',
  'Roleplay',
  'Phonics',
  'Batchim',
  'LingoUz',
  'Hangul',
  'To be',
  'Click',
  'Payme',
  'IELTS',
  'SOV',
  'SVO',
  'A1',
  'A2',
  'B1',
  'XP',
];

const MULTI_CHAR_MAP: Array<[string, string]> = [
  ["O'", 'Ў'],
  ["o'", 'ў'],
  ["O‘", 'Ў'],
  ["o‘", 'ў'],
  ['O’', 'Ў'],
  ['o’', 'ў'],
  ['Oʻ', 'Ў'],
  ['oʻ', 'ў'],
  ["G'", 'Ғ'],
  ["g'", 'ғ'],
  ["G‘", 'Ғ'],
  ["g‘", 'ғ'],
  ['G’', 'Ғ'],
  ['g’', 'ғ'],
  ['Gʻ', 'Ғ'],
  ['gʻ', 'ғ'],
  ['Sh', 'Ш'],
  ['SH', 'Ш'],
  ['sh', 'ш'],
  ['Ch', 'Ч'],
  ['CH', 'Ч'],
  ['ch', 'ч'],
  ['Yo', 'Ё'],
  ['YO', 'Ё'],
  ['yo', 'ё'],
  ['Yu', 'Ю'],
  ['YU', 'Ю'],
  ['yu', 'ю'],
  ['Ya', 'Я'],
  ['YA', 'Я'],
  ['ya', 'я'],
  ['Ye', 'Е'],
  ['YE', 'Е'],
  ['ye', 'е'],
  ['Ts', 'Ц'],
  ['ts', 'ц'],
];

const SINGLE_CHAR_MAP: Record<string, string> = {
  A: 'А', a: 'а',
  B: 'Б', b: 'б',
  D: 'Д', d: 'д',
  E: 'Э', e: 'е',
  F: 'Ф', f: 'ф',
  G: 'Г', g: 'г',
  H: 'Ҳ', h: 'ҳ',
  I: 'И', i: 'и',
  J: 'Ж', j: 'ж',
  K: 'К', k: 'к',
  L: 'Л', l: 'л',
  M: 'М', m: 'м',
  N: 'Н', n: 'н',
  O: 'О', o: 'о',
  P: 'П', p: 'п',
  Q: 'Қ', q: 'қ',
  R: 'Р', r: 'р',
  S: 'С', s: 'с',
  T: 'Т', t: 'т',
  U: 'У', u: 'у',
  V: 'В', v: 'в',
  X: 'Х', x: 'х',
  Y: 'Й', y: 'й',
  Z: 'З', z: 'з',
  "'": 'ъ',
  '’': 'ъ',
  '‘': 'ъ',
  'ʻ': 'ъ',
};

/**
 * Converts Uzbek Latin text to Uzbek Cyrillic when script === 'cyr'.
 * Preserves brand names, acronyms, and phonetic symbols.
 */
export function toUzbekScript(text: string, script: 'lat' | 'cyr' = 'lat'): string {
  if (!text || script === 'lat') return text;

  let result = text;
  const placeholders: string[] = [];

  for (const term of PRESERVED_TERMS) {
    if (result.includes(term)) {
      const token = `@@${placeholders.length}@@`;
      placeholders.push(term);
      result = result.split(term).join(token);
    }
  }

  for (const [lat, cyr] of MULTI_CHAR_MAP) {
    result = result.split(lat).join(cyr);
  }

  // Handle word-initial E/e -> Э/э vs internal e -> е
  result = result.replace(/\bE/g, 'Э').replace(/\be/g, 'э');

  let out = '';
  for (let i = 0; i < result.length; i++) {
    const ch = result[i];
    out += SINGLE_CHAR_MAP[ch] !== undefined ? SINGLE_CHAR_MAP[ch] : ch;
  }

  placeholders.forEach((term, idx) => {
    out = out.split(`@@${idx}@@`).join(term);
  });

  return out;
}

/**
 * Normalizes a sentence for forgiving comparison (strips punctuation, extra spaces, case, apostrophe variants)
 */
export function normalizeAnswer(input: string): string {
  if (!input) return '';
  return input
    .toLowerCase()
    .replace(/[‘’`']/g, "'")
    .replace(/[.,!?;:"()[\]{}]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Grades whether user's assembled or spoken answer matches the expected target(s)
 */
export function evaluateChallengeAnswer(
  userAnswer: string,
  expectedAnswer: string,
  alternatives: string[] = [],
  script: 'lat' | 'cyr' = 'lat'
): boolean {
  const normUser = normalizeAnswer(userAnswer);
  if (!normUser) return false;

  const candidates = [
    expectedAnswer,
    toUzbekScript(expectedAnswer, script),
    ...alternatives,
    ...alternatives.map((a) => toUzbekScript(a, script)),
  ];

  return candidates.some((cand) => normalizeAnswer(cand) === normUser);
}

/**
 * Initializes Duolingo Ghost Slots from a list of word strings
 */
export function createGhostBank(words: string[]): GhostToken[] {
  return words.map((word, index) => ({
    id: `slot-${index}-${word}`,
    word,
    taken: false,
  }));
}

/**
 * Taps a word from the Ghost Bank -> marks slot as taken and appends to selected list
 */
export function selectGhostToken(
  bank: GhostToken[],
  selectedIds: string[],
  tokenId: string
): { bank: GhostToken[]; selectedIds: string[] } {
  const target = bank.find((t) => t.id === tokenId);
  if (!target || target.taken) {
    return { bank, selectedIds };
  }
  return {
    bank: bank.map((t) => (t.id === tokenId ? { ...t, taken: true } : t)),
    selectedIds: [...selectedIds, tokenId],
  };
}

/**
 * Taps a word in the Answer Bar -> returns it directly to its original Ghost Slot in the bank
 */
export function returnGhostToken(
  bank: GhostToken[],
  selectedIds: string[],
  tokenId: string
): { bank: GhostToken[]; selectedIds: string[] } {
  if (!selectedIds.includes(tokenId)) {
    return { bank, selectedIds };
  }
  return {
    bank: bank.map((t) => (t.id === tokenId ? { ...t, taken: false } : t)),
    selectedIds: selectedIds.filter((id) => id !== tokenId),
  };
}

/**
 * Compares user's candidate answer word-by-word against expected answer
 * so the UI can highlight which specific words were wrong.
 */
export function diffCandidateWords(
  userAnswer: string,
  expectedAnswer: string,
  script: 'lat' | 'cyr' = 'lat'
): Array<{ word: string; isCorrect: boolean; expectedWord?: string }> {
  const userWords = (userAnswer || '').trim().split(/\s+/).filter(Boolean);
  const localizedExpected = toUzbekScript(expectedAnswer || '', script);
  const expectedWords = localizedExpected.trim().split(/\s+/).filter(Boolean);

  return userWords.map((word, idx) => {
    const exp = expectedWords[idx];
    const isCorrect = Boolean(exp && normalizeAnswer(word) === normalizeAnswer(exp));
    return {
      word,
      isCorrect,
      expectedWord: exp,
    };
  });
}

/**
 * Appends a missed challenge to the back of the active lesson queue (Mistake Recycling).
 * Prevents adding duplicate retries for the exact same challenge step.
 */
export function recycleMistakeChallenge<T extends { id: string }>(
  queue: T[],
  currentIndex: number
): T[] {
  if (currentIndex < 0 || currentIndex >= queue.length) return queue;
  const missed = queue[currentIndex];
  const retryPrefix = `${missed.id}-retry-`;
  const alreadyQueuedAfterCurrent = queue
    .slice(currentIndex + 1)
    .some((item) => String(item.id).startsWith(retryPrefix));
  if (alreadyQueuedAfterCurrent) {
    return queue;
  }
  const recycledCopy: T = {
    ...missed,
    id: `${missed.id}-retry-${queue.length}`,
  };
  return [...queue, recycledCopy];
}

/**
 * Calculates pronunciation similarity score (0..100) between spoken transcript and target phrase
 */
export function calculateSpeechSimilarity(transcript: string, expected: string): {
  score: number;
  passed: boolean;
} {
  const normSpoken = normalizeAnswer(transcript);
  const normExpected = normalizeAnswer(expected);

  if (!normSpoken || !normExpected) {
    return { score: 0, passed: false };
  }
  if (normSpoken === normExpected || normSpoken.includes(normExpected)) {
    return { score: 100, passed: true };
  }

  const spokenWords = normSpoken.split(' ');
  const expectedWords = normExpected.split(' ');
  let matched = 0;

  for (const ew of expectedWords) {
    if (spokenWords.some((sw) => sw === ew || levenshteinDistance(sw, ew) <= 1)) {
      matched++;
    }
  }

  const ratio = matched / expectedWords.length;
  const score = Math.min(100, Math.round(ratio * 100));
  return {
    score,
    passed: score >= 60,
  };
}

function levenshteinDistance(a: string, b: string): number {
  const dp: number[][] = Array.from({ length: a.length + 1 }, () =>
    Array(b.length + 1).fill(0)
  );
  for (let i = 0; i <= a.length; i++) dp[i][0] = i;
  for (let j = 0; j <= b.length; j++) dp[0][j] = j;

  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + cost
      );
    }
  }
  return dp[a.length][b.length];
}

/**
 * Calculates horizontal sinusoidal ("ilon izi" / serpentine snake path) offset in pixels
 * for a lesson/unit node at `index`.
 * Sweeps left -> right -> left -> right across a 6-node S-curve so the full snake shape
 * is immediately visible within a single viewport:
 * [-52, +28, +84, +16, -78, -16] (scaled by amplitude / 84)
 */
const SERPENTINE_PATTERN = [-52, 28, 84, 16, -78, -16];

export function getSerpentineNodeOffset(
  index: number,
  amplitude = 84
): {
  xOffset: number;
  direction: 'left' | 'center' | 'right';
} {
  const safeIndex = Math.max(0, Math.floor(index));
  const base = SERPENTINE_PATTERN[safeIndex % SERPENTINE_PATTERN.length];
  const xOffset = Math.round((base * amplitude) / 84);
  const direction =
    xOffset > 20 ? 'right' : xOffset < -20 ? 'left' : 'center';
  return { xOffset, direction };
}

/**
 * Builds an SVG cubic Bezier path string connecting node `index` to `index + 1`
 * inside a connector box of `width` x `height`.
 */
export function buildSerpentineSvgPath(
  fromOffset: number,
  toOffset: number,
  width = 320,
  height = 56
): string {
  const centerX = width / 2;
  const x1 = centerX + fromOffset;
  const x2 = centerX + toOffset;
  const cpY1 = Math.round(height * 0.45);
  const cpY2 = Math.round(height * 0.55);
  return `M ${x1} 0 C ${x1} ${cpY1}, ${x2} ${cpY2}, ${x2} ${height}`;
}

/**
 * Records a missed challenge in the user's `weakChallenges` history (capped at last `maxItems`, default 30).
 * Strips `-retry-*` suffixes so repeated misses on the same item deduplicate cleanly.
 */
export function recordWeakChallenge<T extends { id: string }>(
  existing: T[],
  missed: T,
  maxItems = 30
): T[] {
  if (!missed || !missed.id) return existing || [];
  const baseId = String(missed.id).replace(/-retry-\d+$/, '');
  const cleanMissed: T = { ...missed, id: baseId };
  const filtered = (existing || []).filter(
    (item) => item && String(item.id).replace(/-retry-\d+$/, '') !== baseId
  );
  return [cleanMissed, ...filtered].slice(0, Math.max(1, maxItems));
}

/**
 * Builds a practice lesson node for "Xatolarni mashq qilish (+1 Yurak)" using
 * the user's `weakChallenges` or falling back to Unit 1 review challenges.
 */
export function buildPracticeLesson(
  weakChallenges: any[],
  fallbackUnit: any,
  maxQuestions = 5
): {
  id: string;
  title: string;
  type: string;
  isPractice: boolean;
  xpReward: number;
  gemReward: number;
  challenges: any[];
} {
  let pool: any[] = Array.isArray(weakChallenges) ? weakChallenges.filter(Boolean) : [];

  if (pool.length === 0 && fallbackUnit && Array.isArray(fallbackUnit.nodes)) {
    const unitChallenges: any[] = [];
    fallbackUnit.nodes.forEach((node: any) => {
      if (node?.type !== 'chest' && Array.isArray(node?.challenges)) {
        node.challenges.forEach((ch: any) => {
          if (ch) unitChallenges.push(ch);
        });
      }
    });
    pool = unitChallenges;
  }

  const selected = pool.slice(0, Math.max(1, maxQuestions)).map((ch, idx) => ({
    ...ch,
    id: `${String(ch.id || 'prac').replace(/-retry-\d+$/, '')}-practice-${idx}`,
  }));

  return {
    id: 'practice-hearts-session',
    title: 'Xatolarni mashq qilish (+1 Yurak)',
    type: 'practice',
    isPractice: true,
    xpReward: 10,
    gemReward: 5,
    challenges: selected,
  };
}

/**
 * Returns all non-chest lesson/boss node IDs across all units in strict sequential order.
 */
export function getOrderedCourseLessonIds(units: any[]): string[] {
  if (!Array.isArray(units)) return [];
  const ids: string[] = [];
  units.forEach((u) => {
    if (Array.isArray(u?.nodes)) {
      u.nodes.forEach((n: any) => {
        if (n && n.id && n.type !== 'chest') {
          ids.push(n.id);
        }
      });
    }
  });
  return ids;
}

/**
 * Strictly sequential node unlocking:
 * - Completing node N unlocks node N+1.
 * - Completing the final non-chest node of Unit U unlocks the first node of Unit U+1.
 * - If previewAllUnits is true ("Dev / Preview All Units"), all nodes are unlocked.
 */
export function isSequentialNodeUnlocked(
  units: any[],
  completedNodes: string[],
  unitIndex: number,
  nodeIndex: number,
  previewAllUnits = false
): boolean {
  if (previewAllUnits) return true;
  if (!Array.isArray(units) || unitIndex < 0 || unitIndex >= units.length) return false;
  const unit = units[unitIndex];
  if (!Array.isArray(unit?.nodes) || nodeIndex < 0 || nodeIndex >= unit.nodes.length) {
    return false;
  }
  const node = unit.nodes[nodeIndex];
  if (!node || !node.id) return false;

  const completed = Array.isArray(completedNodes) ? completedNodes : [];
  if (unitIndex === 0 && nodeIndex === 0) return true;
  if (completed.includes(node.id)) return true;

  if (node.type === 'chest') {
    const prevNode = unit.nodes[nodeIndex - 1];
    return prevNode ? completed.includes(prevNode.id) : unitIndex === 0;
  }

  const orderedIds = getOrderedCourseLessonIds(units);
  const idxInLessons = orderedIds.indexOf(node.id);
  if (idxInLessons <= 0) return unitIndex === 0;
  const prevLessonId = orderedIds[idxInLessons - 1];
  return completed.includes(prevLessonId);
}

/**
 * Strictly sequential unit unlocking:
 * - Unit 0 is always unlocked.
 * - Unit U+1 unlocks when the final non-chest node of Unit U is completed (or if previewAllUnits is true).
 */
export function isSequentialUnitUnlocked(
  units: any[],
  completedNodes: string[],
  unitIndex: number,
  previewAllUnits = false
): boolean {
  if (previewAllUnits) return true;
  if (!Array.isArray(units) || unitIndex < 0 || unitIndex >= units.length) return false;
  if (unitIndex === 0) return true;

  const unit = units[unitIndex];
  const nodes = Array.isArray(unit?.nodes) ? unit.nodes : [];
  const completed = Array.isArray(completedNodes) ? completedNodes : [];

  if (nodes.some((n: any) => n && completed.includes(n.id))) {
    return true;
  }

  const firstLessonIdx = nodes.findIndex((n: any) => n && n.type !== 'chest');
  const checkIdx = firstLessonIdx >= 0 ? firstLessonIdx : 0;
  return isSequentialNodeUnlocked(units, completed, unitIndex, checkIdx, false);
}

/**
 * Determines whether a unit is a 6th-unit Boss Checkpoint (`unit.isBoss` or `unitNumber % 6 === 0`).
 */
export function isBossCheckpointUnit(unit: any, unitIndex?: number): boolean {
  if (!unit) return false;
  if (unit.isBoss) return true;
  const unitNumber =
    typeof unit.number === 'number'
      ? unit.number
      : typeof unitIndex === 'number'
      ? unitIndex + 1
      : 0;
  return unitNumber > 0 && unitNumber % 6 === 0;
}

/**
 * Builds or normalizes a timed/mixed Boss Checkpoint lesson node for every 6th unit
 * (`unit.isBoss` or `unitNumber % 6 === 0`), awarding a Special Crown + +50 Gems bonus on completion.
 */
export function buildBossCheckpointLesson(
  unit: any,
  targetNode?: any,
  courseUnits: any[] = [],
  unitIndex?: number
): {
  id: string;
  title: string;
  subtitle: string;
  type: string;
  isBoss: boolean;
  timeLimitSeconds: number;
  xpReward: number;
  gemReward: number;
  crownBonus: number;
  challenges: any[];
} {
  const unitNumber =
    typeof unit?.number === 'number'
      ? unit.number
      : typeof unitIndex === 'number'
      ? unitIndex + 1
      : 6;

  // Prefer explicit boss node if present in the unit
  const explicitBossNode =
    (targetNode && (targetNode.isBoss || String(targetNode.id || '').endsWith('-boss')))
      ? targetNode
      : Array.isArray(unit?.nodes)
      ? unit.nodes.find(
          (n: any) =>
            n &&
            n.type !== 'chest' &&
            (n.isBoss || String(n.id || '').endsWith('-boss') || n.type === 'crown')
        )
      : null;

  const baseNode = explicitBossNode || targetNode || unit?.nodes?.[0] || {};
  const mixedPool: any[] = [];

  if (Array.isArray(baseNode.challenges)) {
    baseNode.challenges.forEach((ch: any) => {
      if (ch) mixedPool.push(ch);
    });
  }

  // Mix in review items from the unit's other lessons or preceding units in the 6-unit block
  if (Array.isArray(unit?.nodes)) {
    unit.nodes.forEach((n: any) => {
      if (n && n.id !== baseNode.id && n.type !== 'chest' && Array.isArray(n.challenges)) {
        n.challenges.slice(0, 2).forEach((ch: any) => {
          if (ch && mixedPool.length < 6) mixedPool.push(ch);
        });
      }
    });
  }

  if (mixedPool.length < 5 && Array.isArray(courseUnits) && courseUnits.length > 0) {
    const idx =
      typeof unitIndex === 'number'
        ? unitIndex
        : courseUnits.findIndex((u: any) => u?.id === unit?.id);
    const startIdx = Math.max(0, (idx >= 0 ? idx : 0) - 5);
    const endIdx = idx >= 0 ? idx : Math.min(courseUnits.length - 1, 5);
    for (let i = startIdx; i <= endIdx; i++) {
      const prevUnit = courseUnits[i];
      const firstLesson = prevUnit?.nodes?.find((n: any) => n?.type !== 'chest');
      if (firstLesson && Array.isArray(firstLesson.challenges) && firstLesson.challenges[0]) {
        if (mixedPool.length < 6) {
          mixedPool.push(firstLesson.challenges[0]);
        }
      }
    }
  }

  return {
    ...baseNode,
    id: baseNode.id || `${unit?.id || `u${unitNumber}`}-boss`,
    title:
      baseNode.title ||
      `${unitNumber}-Bo'lim Boss Checkpoint: ${unit?.title || 'Aralash Sinov'}`,
    subtitle: `Vaqtli Boss Sinovi (90s) · Maxsus Toj + 50 Olmos`,
    type: 'crown',
    isBoss: true,
    timeLimitSeconds: baseNode.timeLimitSeconds || 90,
    xpReward: Math.max(50, baseNode.xpReward || 50),
    gemReward: 50,
    crownBonus: 1,
    challenges: mixedPool.slice(0, 6).map((ch, idx) => ({
      ...ch,
      id: ch.id || `${unit?.id || 'boss'}-ch-${idx + 1}`,
    })),
  };
}

export const HEART_REGEN_INTERVAL_MS = 4 * 60 * 60 * 1000; // 4 hours per heart
export const MAX_HEARTS = 5;

/**
 * Pure helper calculating regenerated hearts (+1 heart every `intervalMs`, default 4 hours, up to 5)
 * and remaining countdown time until the next heart.
 */
export function calculateRegeneratedHearts(
  hearts: number,
  lastHeartLostAt: number | string | null | undefined,
  now: number = Date.now(),
  intervalMs: number = HEART_REGEN_INTERVAL_MS,
  maxHearts: number = MAX_HEARTS
): {
  hearts: number;
  regeneratedCount: number;
  nextLastHeartLostAt: number | null;
  msUntilNextHeart: number;
  formattedCountdown: string;
} {
  const safeMax = Math.max(1, maxHearts);
  const currentHearts = Math.max(0, Math.min(safeMax, Math.floor(hearts ?? safeMax)));
  const safeInterval = Math.max(1000, intervalMs);

  if (currentHearts >= safeMax) {
    return {
      hearts: safeMax,
      regeneratedCount: 0,
      nextLastHeartLostAt: null,
      msUntilNextHeart: 0,
      formattedCountdown: '',
    };
  }

  let parsedTimestamp: number | null = null;
  if (typeof lastHeartLostAt === 'number' && Number.isFinite(lastHeartLostAt)) {
    parsedTimestamp = lastHeartLostAt;
  } else if (typeof lastHeartLostAt === 'string' && lastHeartLostAt.trim()) {
    const t = Date.parse(lastHeartLostAt);
    if (!Number.isNaN(t)) parsedTimestamp = t;
  }

  if (parsedTimestamp === null) {
    return {
      hearts: currentHearts,
      regeneratedCount: 0,
      nextLastHeartLostAt: now,
      msUntilNextHeart: safeInterval,
      formattedCountdown: formatHeartCountdown(safeInterval),
    };
  }

  const elapsed = Math.max(0, now - parsedTimestamp);
  const gained = Math.floor(elapsed / safeInterval);
  const nextHearts = Math.min(safeMax, currentHearts + gained);
  const actualRegenerated = nextHearts - currentHearts;

  if (nextHearts >= safeMax) {
    return {
      hearts: safeMax,
      regeneratedCount: actualRegenerated,
      nextLastHeartLostAt: null,
      msUntilNextHeart: 0,
      formattedCountdown: '',
    };
  }

  const nextBaseTimestamp = parsedTimestamp + gained * safeInterval;
  const remainderElapsed = Math.max(0, now - nextBaseTimestamp);
  const msUntilNextHeart = Math.max(0, safeInterval - remainderElapsed);

  return {
    hearts: nextHearts,
    regeneratedCount: actualRegenerated,
    nextLastHeartLostAt: nextBaseTimestamp,
    msUntilNextHeart,
    formattedCountdown: formatHeartCountdown(msUntilNextHeart),
  };
}

export function formatHeartCountdown(ms: number): string {
  if (!ms || ms <= 0) return '00:00:00';
  const totalSeconds = Math.ceil(ms / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return [
    String(hours).padStart(2, '0'),
    String(minutes).padStart(2, '0'),
    String(seconds).padStart(2, '0'),
  ].join(':');
}




