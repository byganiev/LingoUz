/**
 * Helper to construct a complete Unit from the 42-Unit Master Curriculum Blueprint (CEFR A0 to C1)
 * Supports both argument schemas (Units 1-24 and Units 25-42):
 * - Contrastive Uzbek-English Grammar Guidebook (explanation, formula patterns, common mistakes table, 12-item vocabulary lexicon with IPA & bilingual context)
 * - 6 Interactive Exercise Mechanics (Tap the Pairs, Word Bank UZ->EN, Word Bank EN->UZ, Fill-in-the-Blank, Listening & Speaking, Sentence Transformation)
 * - 7 Section Boss Checkpoints (+50 XP)
 */
export function buildMasterEnglishUnit(rawConfig) {
  const number = rawConfig.number ?? rawConfig.num;
  const sectionNumber =
    rawConfig.sectionNumber ??
    (rawConfig.sectionId ? Number(String(rawConfig.sectionId).replace('sec-', '')) : Math.ceil(number / 6));
  const sectionId = rawConfig.sectionId || `sec-${sectionNumber}`;
  const sectionTitle = rawConfig.sectionTitle || `${sectionNumber}-Bo'lim`;
  const cefr = rawConfig.cefr || 'A1';
  const title = rawConfig.title;
  const enTitle = rawConfig.enTitle || rawConfig.grammarFocus || title;
  const color = rawConfig.color || 'emerald';
  const xpReward = rawConfig.xpReward || 180;
  const communicativeGoal = rawConfig.communicativeGoal || rawConfig.description || title;
  const grammarExplanation = rawConfig.grammarExplanation || rawConfig.explanation || communicativeGoal;
  const grammarFocus = rawConfig.grammarFocus || enTitle;

  const rawPatterns = rawConfig.patterns || [];
  const patterns = rawPatterns.map((p) => ({
    form: p.form || p.type || 'Pattern',
    type: p.type || p.form || 'Pattern',
    formula: p.formula || '',
    example: p.example || '',
    uz: p.uz || '',
  }));

  const rawMistakes = rawConfig.commonMistakes || [];
  const commonMistakes = rawMistakes.map((m) => ({
    wrong: m.wrong,
    right: m.right,
    explanation: m.explanation || m.why || '',
    why: m.why || m.explanation || '',
  }));

  const rawLexicon = rawConfig.lexicon || rawConfig.vocab || [];
  const normalizedLexicon = rawLexicon.map((item) => {
    const term = item.term || item.en || '';
    const uz = item.uz || '';
    const ipa = item.ipa || '';
    const pos = item.pos || '';
    const exampleEn = item.exEn || (item.context ? item.context.split(' — ')[0] : '');
    const exampleUz = item.exUz || (item.context ? item.context.split(' — ')[1] || '' : '');
    return {
      term,
      uz,
      ipa,
      pos,
      exampleEn,
      exampleUz,
      context: item.context || (exampleEn ? `${exampleEn} — ${exampleUz}` : ''),
    };
  });

  const cleanTokens = (str) =>
    String(str || '')
      .replace(/[.,!?;:«»"']/g, '')
      .trim()
      .split(/\s+/)
      .filter(Boolean);

  // Normalize exercises from either rawConfig.exercises (Units 1-24) or top-level properties (Units 25-42)
  const ex = rawConfig.exercises || {};

  const pairsList =
    ex.pairs ||
    normalizedLexicon.slice(0, 5).map((item) => ({
      uz: item.uz.split(' / ')[0],
      en: item.term.split(' / ')[0],
    }));

  const wbUzToEnRaw = ex.wbUzToEn || rawConfig.wbUzToEn || {};
  const wbUzToEn = {
    prompt: wbUzToEnRaw.prompt || '',
    answer: wbUzToEnRaw.answer || '',
    alternatives: wbUzToEnRaw.alternatives || [],
    bank:
      wbUzToEnRaw.bank ||
      [...cleanTokens(wbUzToEnRaw.answer), ...(wbUzToEnRaw.distractors || [])],
    explanation: wbUzToEnRaw.explanation || communicativeGoal,
  };

  const wbEnToUzRaw = ex.wbEnToUz || rawConfig.wbEnToUz || {};
  const wbEnToUz = {
    prompt: wbEnToUzRaw.prompt || '',
    answer: wbEnToUzRaw.answer || '',
    alternatives: wbEnToUzRaw.alternatives || [],
    bank:
      wbEnToUzRaw.bank ||
      [...cleanTokens(wbEnToUzRaw.answer), ...(wbEnToUzRaw.distractors || [])],
    explanation: wbEnToUzRaw.explanation || communicativeGoal,
  };

  const fillBlanksRaw = ex.fillBlanks || rawConfig.fillBlanks || [];
  const fillBlanks = fillBlanksRaw.map((fb) => ({
    sentence: fb.sentence || fb.prompt || '',
    translation: fb.translation || fb.hint || communicativeGoal,
    options: fb.options || [],
    answer: fb.answer || '',
    hint: fb.hint || fb.explanation || communicativeGoal,
    explanation: fb.explanation || fb.hint || communicativeGoal,
  }));

  const listenRaw = ex.listenSpeak || rawConfig.listen || {};
  const cleanListenAnswer = cleanTokens(listenRaw.text).join(' ');
  const listenSpeak = {
    text: listenRaw.text || '',
    cleanAnswer: cleanListenAnswer,
    uz: listenRaw.uz || communicativeGoal,
    ipa: listenRaw.ipa || listenRaw.focus || '',
    focus: listenRaw.focus || communicativeGoal,
    bank: listenRaw.bank || cleanTokens(listenRaw.text),
  };

  const transformRaw = ex.transform || rawConfig.transform || {};
  const transform = {
    prompt: transformRaw.prompt || transformRaw.sourcePrompt || '',
    answer: transformRaw.answer || transformRaw.targetAnswer || '',
    alternatives: transformRaw.alternatives || [],
    bank:
      transformRaw.bank ||
      transformRaw.words ||
      cleanTokens(transformRaw.answer || transformRaw.targetAnswer),
    explanation: transformRaw.explanation || communicativeGoal,
  };

  const id = `en-u${number}`;
  const vocabularySummary = normalizedLexicon
    .slice(0, 4)
    .map((l) => l.term)
    .join(', ');

  const picSourceList =
    pairsList.length >= 4
      ? pairsList.slice(0, 4)
      : [
          { uz: 'salom', en: 'hello' },
          { uz: 'kitob', en: 'book' },
          { uz: 'mushuk', en: 'cat' },
          { uz: 'pishloq', en: 'cheese' },
        ];
  const picTargetItem = picSourceList[0];

  // Lesson 1: NEW WORD 2x2 Picture Card Grid (9125, 9145), Vocabulary Pairs & Word Bank (UZ -> EN & EN -> UZ)
  const lesson1Challenges = [
    {
      type: 'select_picture',
      isNewWord: true,
      prompt: `Qaysi biri «${picTargetItem.uz}»?`,
      enPrompt: `Which of these is "${picTargetItem.uz}"?`,
      sherikLine: `Yangi so'zni surat orqali toping: «${picTargetItem.uz}»`,
      correctAnswer: picTargetItem.en,
      options: picSourceList.map((item, idx) => ({
        id: `pic-${number}-${idx + 1}`,
        label: item.en,
        uz: item.uz,
        iconKey: item.en.toLowerCase(),
      })),
      explanation: `«${picTargetItem.uz}» — ${picTargetItem.en}.`,
    },
    {
      type: 'pair_matching',
      prompt: `${number}-bo'lim juftliklarini toping (Tap the Pairs)`,
      sherikLine: communicativeGoal,
      pairs: pairsList.map((p, idx) => ({
        id: `u${number}-p${idx + 1}`,
        source: p.uz,
        target: p.en,
      })),
    },
    {
      type: 'translate_to_target',
      prompt: wbUzToEn.prompt,
      sherikLine: "O'zbekcha gapni ingliz tiliga so'zlar bankidan to'g'ri tartibda yig'ing:",
      correctAnswer: wbUzToEn.answer,
      alternatives: wbUzToEn.alternatives,
      wordBank: wbUzToEn.bank,
      explanation: wbUzToEn.explanation,
    },
    {
      type: 'translate_to_source',
      prompt: wbEnToUz.prompt,
      sherikLine: "Inglizcha gapni o'zbek tiliga tarjima qiling:",
      correctAnswer: wbEnToUz.answer,
      alternatives: wbEnToUz.alternatives,
      wordBank: wbEnToUz.bank,
      explanation: wbEnToUz.explanation,
    },
  ];

  // Lesson 2: Grammar Fill-in-the-Blank, Listening/Speaking & Sentence Transformation
  const lesson2Challenges = [
    ...fillBlanks.map((fb) => ({
      type: 'fill_in_the_blank',
      prompt: "Bo'sh joyga grammatik jihatdan to'g'ri shaklni tanlang",
      sherikLine: fb.hint,
      sentence: fb.sentence,
      translation: fb.translation,
      options: fb.options,
      correctAnswer: fb.answer,
      explanation: fb.explanation,
    })),
    {
      type: 'listen_and_tap',
      prompt: listenSpeak.text,
      translation: listenSpeak.uz,
      sherikLine: `Talaffuz fokusi: ${listenSpeak.focus}`,
      audioText: listenSpeak.text,
      phoneticGuide: listenSpeak.ipa,
      correctAnswer: listenSpeak.cleanAnswer,
      alternatives: [listenSpeak.text],
      wordBank: listenSpeak.bank,
      explanation: `${listenSpeak.focus}`,
    },
    {
      type: 'speak',
      prompt: listenSpeak.text,
      targetPhrase: listenSpeak.text,
      correctAnswer: listenSpeak.cleanAnswer,
      translation: listenSpeak.uz,
      phonetic: listenSpeak.ipa,
      sherikLine: listenSpeak.focus,
    },
    {
      type: 'translate_to_target',
      prompt: transform.prompt,
      sherikLine: 'Gapni qayta tuzish (Sentence Transformation):',
      correctAnswer: transform.answer,
      alternatives: transform.alternatives,
      wordBank: transform.bank,
      explanation: transform.explanation,
    },
  ];

  const nodes = [
    {
      id: `${id}-n1`,
      title: `${title} · 1-qism`,
      subtitle: `${number}.1–${number}.3 darslar · Lug'at va Gap Qurilishi (${cefr})`,
      type: 'lesson',
      xpReward: Math.round(xpReward * 0.45),
      gemReward: 15,
      challenges: lesson1Challenges.map((c, idx) => ({
        id: `${id}-1-${idx + 1}`,
        targetLang: 'en-US',
        ...c,
      })),
    },
    {
      id: `${id}-n2`,
      title: `${title} · 2-qism`,
      subtitle: `${number}.4–${number}.5 darslar · Grammatika, Nutq va Transformatsiya`,
      type: number === 42 ? 'crown' : 'lesson',
      xpReward: Math.round(xpReward * 0.55),
      gemReward: 20,
      challenges: lesson2Challenges.map((c, idx) => ({
        id: `${id}-2-${idx + 1}`,
        targetLang: 'en-US',
        ...c,
      })),
    },
  ];

  // Normalize Boss Checkpoint (either rawConfig.checkpoint or rawConfig.boss)
  let checkpointObj = rawConfig.checkpoint || null;
  if (!checkpointObj && rawConfig.boss) {
    const b = rawConfig.boss;
    checkpointObj = {
      title: b.title,
      chestTitle: `${sectionNumber}-Bo'lim Oltin Xazinasi`,
      challenges: [
        {
          type: 'translate_to_target',
          prompt: b.uz1,
          sherikLine: `${b.title} (1/3): Aralash grammatik sinov`,
          correctAnswer: b.en1,
          wordBank: [...cleanTokens(b.en1), ...(b.distractors1 || [])],
          explanation: b.title,
        },
        {
          type: 'translate_to_target',
          prompt: b.uz2,
          sherikLine: `${b.title} (2/3): Murakkab sintez`,
          correctAnswer: b.en2,
          wordBank: [...cleanTokens(b.en2), ...(b.distractors2 || [])],
          explanation: b.title,
        },
        {
          type: 'fill_in_the_blank',
          prompt: `${b.title} (3/3): Yakuniy test`,
          sherikLine: b.fillHint || b.title,
          sentence: b.fillPrompt,
          translation: b.fillHint || '',
          options: b.fillOptions || [],
          correctAnswer: b.fillAnswer,
          explanation: b.fillHint || b.title,
        },
      ],
    };
  }

  if (checkpointObj) {
    nodes.push({
      id: `${id}-boss`,
      title: checkpointObj.title,
      subtitle: `Bo'lim Yakuniy Sinovi (Boss Checkpoint) · +50 XP · +50 Olmos`,
      type: 'crown',
      isBoss: true,
      timeLimitSeconds: 90,
      xpReward: 50,
      gemReward: 50,
      crownBonus: 1,
      challenges: checkpointObj.challenges.map((c, idx) => ({
        id: `${id}-boss-${idx + 1}`,
        targetLang: 'en-US',
        ...c,
      })),
    });
    nodes.push({
      id: `${id}-chest`,
      title: checkpointObj.chestTitle || `${sectionNumber}-Bo'lim Oltin Xazinasi`,
      subtitle: 'CEFR Bosqich Mukofoti',
      type: 'chest',
      gemReward: 60,
    });
  } else if (number % 2 === 0) {
    nodes.push({
      id: `${id}-chest`,
      title: `${number}-Bo'lim Xazinasi`,
      subtitle: 'Bosqich mukofoti',
      type: 'chest',
      gemReward: 40,
    });
  }

  return {
    id,
    number,
    sectionId,
    sectionNumber,
    sectionTitle,
    stageCode: cefr,
    title,
    enTitle,
    description: communicativeGoal,
    color,
    grammarFocus,
    vocabularySummary,
    taskTypesSummary: 'Juftliklar, Soʻz banki (UZ↔EN), Boʻsh joy, Tinglash & Talaffuz, Transformatsiya',
    isCheckpoint: Boolean(checkpointObj) || number % 6 === 0,
    isBoss: Boolean(checkpointObj) || number % 6 === 0,
    xpReward,
    guidebook: {
      title: `Unit ${number}: ${enTitle} (${title})`,
      cefr,
      communicativeGoal,
      culturalTip: commonMistakes[0]
        ? `Ko'p uchraydigan xato: ✗ "${commonMistakes[0].wrong}" → ✓ "${commonMistakes[0].right}". ${commonMistakes[0].explanation}`
        : communicativeGoal,
      patterns,
      commonMistakes,
      grammarRules: [
        {
          rule: `${number}-Bo'lim: Qiyosiy Grammatik Qo'llanma (${cefr})`,
          explanation: grammarExplanation,
          patterns,
          commonMistakes,
          examples: patterns.map((p) => ({
            target: p.example,
            uz: `${p.form} (${p.formula}): ${p.uz}`,
          })),
        },
      ],
      keyPhrases: normalizedLexicon.map((item) => ({
        target: item.term,
        uz: item.uz,
        phonetic: item.ipa,
        pos: item.pos,
        exampleEn: item.exampleEn,
        exampleUz: item.exampleUz,
        context: item.context,
      })),
    },
    nodes,
  };
}
