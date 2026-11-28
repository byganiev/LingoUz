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


