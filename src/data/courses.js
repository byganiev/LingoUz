import { toUzbekScript } from '../utils/engine';
import { ENGLISH_UNITS_1_TO_12 } from './englishSections1to2';
import { ENGLISH_UNITS_13_TO_24 } from './englishSections3to4';
import { ENGLISH_UNITS_25_TO_36 } from './englishSections5to6';
import {
  ENGLISH_UNITS_37_TO_42,
  ENGLISH_SECTIONS,
  CONTRASTIVE_MATRIX_14,
  IRREGULAR_VERBS_50,
} from './englishSection7AndRef';

export { ENGLISH_SECTIONS, CONTRASTIVE_MATRIX_14, IRREGULAR_VERBS_50 };

/**
 * Helper to transliterate Uzbek strings dynamically based on active script ('lat' | 'cyr')
 */
export function t(text, script = 'lat') {
  return toUzbekScript(text, script);
}

/**
 * 6 Core Interactive Task Mechanics (Vazifalar va Mashqlar Turlari)
 */
export const TASK_MECHANICS = [
  {
    id: 'translate_tokens',
    code: '01',
    title: "So'z banki orqali tarjima",
    tag: 'translate_tokens',
    description:
      "O'zbekcha gap beriladi, talaba ghost-slotlar bilan ingliz, rus yoki koreyscha so'zlarni to'g'ri grammatik tartibda yig'adi.",
  },
  {
    id: 'pair_matching',
    code: '02',
    title: 'Interaktiv Juftliklar',
    tag: 'pair_matching',
    description:
      "5 ta o'zbekcha so'z va ularning xorijiy tarjimalari 2x5 kartochkalar panjarasida topiladi.",
  },
  {
    id: 'listen_and_tap',
    code: '03',
    title: 'Ovozli Diktant',
    tag: 'listen_and_tap',
    description:
      "Dastur iborani talaffuz qiladi, o'quvchi eshitgan jumlasini so'z bankidan teradi.",
  },
  {
    id: 'speak',
    code: '04',
    title: 'Talaffuzni Baholash',
    tag: 'speak',
    description:
      'Talaba mikrofonga gapiradi, Web Speech API uning talaffuzini fonetik jihatdan solishtiradi.',
  },
  {
    id: 'fill_in_the_blank',
    code: '05',
    title: "Kontekstual Bo'sh Joy",
    tag: 'fill_in_the_blank',
    description:
      "Gap ichidagi tushirib qoldirilgan predlog, artikl, kelishik qo'shimchasi yoki ko'makchi fe'lni variantlar ichidan tanlash.",
  },
  {
    id: 'mistake_recycling',
    code: '06',
    title: 'Xatolar ustida ishlash',
    tag: 'mistake_recycling',
    description:
      "Darsda yo'l qo'yilgan barcha xatolar dars oxirida qayta so'ralib, 100% o'zlashtirilmaguncha dars tugatilmaydi.",
  },
];

/**
 * Helper to construct a complete Unit with rich Guidebook & Interactive Nodes (including fill_in_the_blank, pair_matching, translate, listen, speak)
 */
function buildCurriculumUnit({
  id,
  number,
  stageCode,
  title,
  description,
  color,
  grammarFocus,
  vocabularySummary,
  taskTypesSummary,
  speechLang,
  culturalTip,
  grammarRuleTitle,
  grammarExplanation,
  examples,
  keyPhrases,
  lesson1,
  lesson2,
  chestTitle,
  chestGems = 45,
  isCheckpoint = false,
}) {
  const rawLesson1Challenges = [...(lesson1.challenges || [])];
  if (
    Array.isArray(keyPhrases) &&
    keyPhrases.length >= 4 &&
    !rawLesson1Challenges.some((c) => c.type === 'select_picture')
  ) {
    const picItems = keyPhrases.slice(0, 4);
    const targetPic = picItems[0];
    rawLesson1Challenges.unshift({
      type: 'select_picture',
      isNewWord: true,
      prompt: `Qaysi biri «${targetPic.uz}»?`,
      sherikLine: `Yangi so'zni surat orqali toping: «${targetPic.uz}»`,
      correctAnswer: targetPic.target,
      options: picItems.map((kp, idx) => ({
        id: `${id}-pic-${idx + 1}`,
        label: kp.target,
        uz: kp.uz,
        iconKey: String(kp.target || kp.uz).toLowerCase(),
      })),
      explanation: `«${targetPic.uz}» — ${targetPic.target}.`,
    });
  }

  const isBossUnit = Boolean(isCheckpoint || (typeof number === 'number' && number > 0 && number % 6 === 0));

  const nodes = [
    {
      id: `${id}-n1`,
      title: lesson1.title,
      subtitle: lesson1.subtitle || `01-dars · ${grammarFocus.split(',')[0]}`,
      type: isCheckpoint && !lesson2 ? 'crown' : 'lesson',
      isBoss: Boolean(isBossUnit && !lesson2),
      timeLimitSeconds: isBossUnit && !lesson2 ? 90 : undefined,
      xpReward: isBossUnit && !lesson2 ? 50 : isCheckpoint ? 30 : 20,
      gemReward: isBossUnit && !lesson2 ? 50 : isCheckpoint ? 25 : 12,
      crownBonus: isBossUnit && !lesson2 ? 1 : 0,
      challenges: rawLesson1Challenges.map((c, idx) => ({
        id: `${id}-1-${idx + 1}`,
        targetLang: speechLang,
        ...c,
      })),
    },
  ];

  if (lesson2) {
    nodes.push({
      id: `${id}-n2`,
      title: lesson2.title,
      subtitle: lesson2.subtitle || '02-dars · Amaliy mashq va nutq',
      type: isCheckpoint ? 'crown' : 'lesson',
      xpReward: 25,
      gemReward: 15,
      challenges: lesson2.challenges.map((c, idx) => ({
        id: `${id}-2-${idx + 1}`,
        targetLang: speechLang,
        ...c,
      })),
    });
  }

  if (isBossUnit && lesson2) {
    const bossChallenges = [
      ...(rawLesson1Challenges.slice(0, 2) || []),
      ...((lesson2.challenges || []).slice(0, 2) || []),
    ].map((c, idx) => ({
      ...c,
      id: `${id}-boss-${idx + 1}`,
      targetLang: speechLang,
    }));
    nodes.push({
      id: `${id}-boss`,
      title: `${number}-Bo'lim Boss Checkpoint: ${title}`,
      subtitle: `Bo'lim Yakuniy Sinovi (Boss Checkpoint) · +50 XP · +50 Olmos`,
      type: 'crown',
      isBoss: true,
      timeLimitSeconds: 90,
      xpReward: 50,
      gemReward: 50,
      crownBonus: 1,
      challenges: bossChallenges,
    });
  }

  if (chestTitle) {
    nodes.push({
      id: `${id}-chest`,
      title: chestTitle,
      subtitle: isCheckpoint ? 'Sertifikat sandigʻi' : 'Bosqich mukofoti',
      type: 'chest',
      gemReward: chestGems,
    });
  }

  return {
    id,
    number,
    stageCode,
    title,
    description,
    color,
    grammarFocus,
    vocabularySummary,
    taskTypesSummary,
    isCheckpoint: isBossUnit,
    isBoss: isBossUnit,
    guidebook: {
      title: `${number}-Bo'lim Qo'llanmasi: ${title}`,
      culturalTip,
      grammarRules: [
        {
          rule: grammarRuleTitle,
          explanation: grammarExplanation,
          examples,
        },
      ],
      keyPhrases,
    },
    nodes,
  };
}

export const COURSES = [
  // ============================================================================
  // 1. INGLIZ TILI (MASTER CURRICULUM FOR UZBEK SPEAKERS) — 42 UNITS (A0 TO C1)
  // ============================================================================
  {
    id: 'en',
    code: 'EN',
    name: 'Ingliz tili',
    nativeName: 'English',
    badge: 'CEFR A0 → C1 · 42 Boʻlim · Toʻliq Kurs',
    speechLang: 'en-US',
    learnersCount: '284,500',
    accent: 'emerald',
    methodology:
      "O'zbek (Turkiy SOV, agglyutinativ) va Ingliz (German SVO, analitik) tillarining 14 ta fundamental qiyosiy tafovuti asosida qurilgan 8 bo'lim, 42 unit (A0 dan C1 gacha), 504 ta asosiy lug'at (IPA bilan), 7 ta Boss Checkpoint va 7 ta Duolingo Stories tizimi.",
    comparativeTitle: "O'zbek va Ingliz Tillari Qiyosiy Arxitekturasi (Contrastive Linguistics)",
    comparativePoints: [
      {
        code: 'SOV → SVO',
        title: 'Soʻz tartibi va Inversiya (Word Order & Auxiliaries)',
        detail:
          'O\'zbek tilida fe\'l gap oxirida turadi («Men kitob o\'qiyman»). Ingliz tilida fe\'l egadan darhol keyin 2-o\'rinda keladi («I read a book»), so\'roq va C1 inversiyada esa yordamchi fe\'l egadan oldinga chiqadi.',
      },
      {
        code: 'A / AN / THE / Ø',
        title: 'Artikllar, Predloglar va Sanalmaydigan Otlar',
        detail:
          "O'zbek tilidagi 6 ta kelishik qo'shimchasi (-ga, -da, -dan) ingliz tilida ot oldidan keluvchi predloglar (to, in, at, from) bilan, aniqlik esa a/an/the artikllari bilan ifodalanadi. Advice, information, news sanalmaydi!",
      },
      {
        code: 'A0 → C1 MASTERY',
        title: '12 Zamon, Shart Gaplar, Subjunctive va C1 Ritorika',
        detail:
          "Oddiy 'to be' bog'lamasidan boshlab Present Perfect, Passive Voice, Causative (have sth done), 3-tur va Aralash shart gaplar, Participle Clauses, Cleft Sentences va C1 Subjunctive/Inversion darajasigacha.",
      },
    ],
    sections: ENGLISH_SECTIONS,
    contrastiveMatrix: CONTRASTIVE_MATRIX_14,
    irregularVerbs: IRREGULAR_VERBS_50,
    stages: [
      {
        id: 'sec-1',
        code: 'A0–A1.1',
        step: '1-Boʻlim · 1–6 Unitlar',
        title: 'Rookie (Boshlovchi)',
        stats: '6 Unit · 72 Lugʻat · Boss 1',
        active: true,
      },
      {
        id: 'sec-2',
        code: 'A1.2',
        step: '2-Boʻlim · 7–12 Unitlar',
        title: 'Explorer (Tadqiqotchi)',
        stats: '6 Unit · 72 Lugʻat · Boss 2',
        active: true,
      },
      {
        id: 'sec-3',
        code: 'A2.1–A2.2',
        step: '3-Boʻlim · 13–18 Unitlar',
        title: 'Traveler (Sayohatchi)',
        stats: '6 Unit · 72 Lugʻat · Boss 3',
        active: true,
      },
      {
        id: 'sec-4',
        code: 'B1.1',
        step: '4-Boʻlim · 19–24 Unitlar',
        title: 'Trailblazer (Yoʻlboshchi)',
        stats: '6 Unit · 72 Lugʻat · Boss 4',
        active: true,
      },
      {
        id: 'sec-5',
        code: 'B1.2–B1+',
        step: '5-Boʻlim · 25–30 Unitlar',
        title: 'Navigator (Sardor)',
        stats: '6 Unit · 72 Lugʻat · Boss 5',
        active: true,
      },
      {
        id: 'sec-6',
        code: 'B2.1–B2.2',
        step: '6-Boʻlim · 31–36 Unitlar',
        title: 'Scholar (Olim)',
        stats: '6 Unit · 72 Lugʻat · Boss 6',
        active: true,
      },
      {
        id: 'sec-7',
        code: 'C1.1–C1.2',
        step: '7-Boʻlim · 37–42 Unitlar',
        title: 'Champion (Chempion)',
        stats: '6 Unit · 72 Lugʻat · Boss 7',
        active: true,
      },
    ],
    units: [
      ...ENGLISH_UNITS_1_TO_12,
      ...ENGLISH_UNITS_13_TO_24,
      ...ENGLISH_UNITS_25_TO_36,
      ...ENGLISH_UNITS_37_TO_42,
    ],
    _legacyUnits: [
      // 1-Bo'lim
      buildCurriculumUnit({
        id: 'en-u1',
        number: 1,
        stageCode: 'A1',
        title: 'Salomlashish va Tanishtiruv',
        description: "Ilk suhbat qurish, o'zingizni tanishtirish, To be (am, is, are) va shaxs olmoshlari.",
        color: 'emerald',
        grammarFocus: 'To be (am, is, are), shaxs olmoshlari',
        vocabularySummary: 'Hello, My name is, Good morning, Thank you',
        taskTypesSummary: "Tarjima, Eshitib yig'ish, Juftlash, Talaffuz",
        speechLang: 'en-US',
        culturalTip:
          "Britaniya va AQShda ko'rishganda 'How are you?' deb so'rash xushmuomalalik belgisi bo'lib, unga 'I am fine, thank you!' deb javob qaytariladi.",
        grammarRuleTitle: "Shaxs olmoshlari va 'To be' (am / is / are) bog'lamasi",
        grammarExplanation:
          "O'zbek tilida 'Men talabaman' deb bog'lamasiz aytilsa, ingliz tilida egadan keyin albatta 'am', 'is' yoki 'are' kelishi shart.",
        examples: [
          { target: 'Hello, my name is Sardor.', uz: 'Salom, mening ismim Sardor.' },
          { target: 'I am from Uzbekistan.', uz: "Men O'zbekistondanman." },
          { target: 'Good morning, thank you!', uz: 'Xayrli tong, rahmat!' },
        ],
        keyPhrases: [
          { target: 'Hello, my name is Ali.', uz: 'Salom, mening ismim Ali.', phonetic: 'Хеллоу, май нейм из Али' },
          { target: 'Good morning!', uz: 'Xayrli tong!', phonetic: 'Гуд морнинг' },
          { target: 'Thank you very much.', uz: 'Katta rahmat.', phonetic: 'Сэнк ю вери мач' },
        ],
        chestTitle: 'Samarqand Xazinasi',
        chestGems: 40,
        lesson1: {
          title: 'Salom va Tanishtiruv',
          subtitle: '01-dars · To be (am, is, are)',
          challenges: [
            {
              type: 'translate_to_target',
              prompt: 'Salom, mening ismim Ali.',
              sherikLine: "Keling, ingliz tilida o'zimizni tanishtiramiz:",
              correctAnswer: 'Hello my name is Ali',
              alternatives: ['Hi my name is Ali'],
              wordBank: ['Hello', 'my', 'name', 'is', 'Ali', 'are', 'water', 'good'],
              explanation: "'My name is ...' — 'Mening ismim ...' degan ma'noni bildiradi.",
            },
            {
              type: 'fill_in_the_blank',
              prompt: "Bo'sh joyga mos 'To be' bog'lamasini tanlang",
              sherikLine: "'I' olmoshidan keyin qaysi shakl ishlatiladi?",
              sentence: 'Hello, I ___ from Uzbekistan.',
              translation: "Salom, men O'zbekistondanman.",
              options: ['am', 'is', 'are', 'be'],
              correctAnswer: 'am',
              explanation: "'I' (Men) olmoshidan keyin har doim 'am' ishlatiladi: I am.",
            },
            {
              type: 'pair_matching',
              prompt: "Juftliklarni to'g'ri toping",
              sherikLine: "Inglizcha va o'zbekcha so'zlarni bir-biriga ulang:",
              pairs: [
                { id: 'p1', source: 'Salom', target: 'Hello' },
                { id: 'p2', source: 'Rahmat', target: 'Thank you' },
                { id: 'p3', source: 'Mening ismim', target: 'My name is' },
                { id: 'p4', source: 'Xayrli tong', target: 'Good morning' },
                { id: 'p5', source: 'Xush kelibsiz', target: 'Welcome' },
              ],
            },
            {
              type: 'listen_and_tap',
              prompt: 'Good morning and thank you',
              sherikLine: "Diqqat bilan tinglang va eshitgan so'zlaringizni tering:",
              correctAnswer: 'Good morning and thank you',
              alternatives: [],
              wordBank: ['Good', 'morning', 'and', 'thank', 'you', 'night', 'tea'],
              translationHint: 'Xayrli tong va rahmat',
            },
            {
              type: 'speak',
              prompt: 'Hello my name is Ali',
              translation: 'Salom, mening ismim Ali',
              phonetic: 'Хеллоу май нейм из Али',
              sherikLine: 'Mikrofon tugmasini bosib, aniq talaffuz qiling:',
              correctAnswer: 'Hello my name is Ali',
            },
          ],
        },
        lesson2: {
          title: 'Xushmuomalalik va Suhbat',
          subtitle: '02-dars · Shaxs olmoshlari',
          challenges: [
            {
              type: 'fill_in_the_blank',
              prompt: "Gapdagi bo'sh joyni to'ldiring",
              sherikLine: "'You' olmoshiga mos bog'lamani toping:",
              sentence: 'You ___ my good friend.',
              translation: "Sen mening yaxshi do'stimsan.",
              options: ['are', 'am', 'is', 'be'],
              correctAnswer: 'are',
              explanation: "'You', 'We', 'They' olmoshlari bilan 'are' ishlatiladi.",
            },
            {
              type: 'translate_to_source',
              prompt: 'Nice to meet you my friend',
              sherikLine: "Bu jumlani o'zbek tiliga tarjima qiling:",
              correctAnswer: "Tanishganimdan xursandman mening do'stim",
              alternatives: ["Mening do'stim tanishganimdan xursandman"],
              wordBank: ['Tanishganimdan', 'xursandman', 'mening', "do'stim", 'ertaga', 'kitob'],
              explanation: "'Nice to meet you' — Tanishganimdan xursandman.",
            },
          ],
        },
      }),

      // 2-Bo'lim
      buildCurriculumUnit({
        id: 'en-u2',
        number: 2,
        stageCode: 'A1',
        title: 'Oila va Kasblar',
        description: "Oila a'zolari, kasblar, ko'plik shakli (-s/-es) va noaniq artikl (a/an).",
        color: 'amber',
        grammarFocus: "Ko'plik shakli (-s/-es), noaniq artikl (a/an)",
        vocabularySummary: 'Father, Mother, Student, Doctor, Teacher',
        taskTypesSummary: "So'z yig'ish, Juftlash, Kontekstual bo'sh joy",
        speechLang: 'en-US',
        culturalTip:
          "Ingliz tilida biror shaxsning kasbini aytayotganda albatta 'a' yoki 'an' noaniq artikli qo'yiladi: 'She is a doctor', 'He is an engineer'.",
        grammarRuleTitle: "Noaniq artikl (a / an) va Ko'plik (-s)",
        grammarExplanation:
          "Undosh tovush bilan boshlangan birlikdagi ot oldidan 'a' (a teacher), unli tovushdan oldin esa 'an' (an engineer) qo'yiladi.",
        examples: [
          { target: 'My father is a doctor.', uz: 'Mening otam — shifokor.' },
          { target: 'My mother is a teacher.', uz: "Mening onam — o'qituvchi." },
          { target: 'They are students.', uz: 'Ular — talabalar.' },
        ],
        keyPhrases: [
          { target: 'My father is a doctor.', uz: 'Otam — shifokor.', phonetic: 'Май фазер из э доктор' },
          { target: 'She is a teacher.', uz: "U — o'qituvchi.", phonetic: 'Ши из э тичер' },
          { target: 'I am a student.', uz: 'Men talabaman.', phonetic: 'Ай эм э стюдент' },
        ],
        lesson1: {
          title: 'Oila va Kasb egalari',
          subtitle: '01-dars · a/an va -s koʻplik',
          challenges: [
            {
              type: 'pair_matching',
              prompt: 'Oila va kasb soʻzlarini juftlang',
              sherikLine: "Har bir o'zbekcha so'zning inglizcha juftini toping:",
              pairs: [
                { id: 'p1', source: 'Ota', target: 'Father' },
                { id: 'p2', source: 'Ona', target: 'Mother' },
                { id: 'p3', source: 'Talaba', target: 'Student' },
                { id: 'p4', source: 'Shifokor', target: 'Doctor' },
                { id: 'p5', source: "O'qituvchi", target: 'Teacher' },
              ],
            },
            {
              type: 'fill_in_the_blank',
              prompt: 'Toʻgʻri artiklni tanlang',
              sherikLine: 'Kasb nomidan oldin qaysi artikl qoʻyiladi?',
              sentence: 'My mother is ___ teacher at school.',
              translation: "Mening onam maktabda o'qituvchi.",
              options: ['a', 'an', 'are', 'the'],
              correctAnswer: 'a',
              explanation: "'Teacher' undosh tovush bilan boshlangani uchun 'a teacher' bo'ladi.",
            },
            {
              type: 'translate_to_target',
              prompt: 'Mening otam yaxshi shifokor.',
              sherikLine: 'SVO tartibida inglizcha gap tuzing:',
              correctAnswer: 'My father is a good doctor',
              alternatives: ['My father is a doctor'],
              wordBank: ['My', 'father', 'is', 'a', 'good', 'doctor', 'mother', 'are'],
              explanation: "'My father' (Ega) + 'is' (Fe'l) + 'a good doctor'.",
            },
          ],
        },
      }),

      // 3-Bo'lim
      buildCurriculumUnit({
        id: 'en-u3',
        number: 3,
        stageCode: 'A1',
        title: 'Ovqatlar va Kafe',
        description: 'Kafeda buyurtma berish, buyruq mayli va xushmuomalalik (Would like, Please).',
        color: 'cyan',
        grammarFocus: 'Buyruq mayli, xushmuomalalik (Would like, Please)',
        vocabularySummary: 'Coffee, Tea, Bread, Water, Delicious',
        taskTypesSummary: 'Dialogli hikoya, Eshitish, Mikrofon',
        speechLang: 'en-US',
        culturalTip:
          "Kafeda 'I want coffee' o'rniga 'I would like coffee, please' deyish yuqori madaniyat belgisi hisoblanadi.",
        grammarRuleTitle: "'I would like...' — Xushmuomala buyurtma",
        grammarExplanation:
          "'Would like' — 'xohlamoq' ma'nosini bildirib, barcha shaxslar uchun bir xil shaklda qo'llanadi.",
        examples: [
          { target: 'I would like hot tea, please.', uz: 'Menga issiq choy bersangiz, iltimos.' },
          { target: 'Fresh bread and water.', uz: 'Yangi non va suv.' },
          { target: 'This food is delicious!', uz: 'Bu taom juda mazali!' },
        ],
        keyPhrases: [
          { target: 'I would like coffee, please.', uz: 'Qahva bersangiz, iltimos.', phonetic: 'Ай вуд лайк кофи плиз' },
          { target: 'Hot green tea', uz: "Issiq ko'k choy", phonetic: 'Хот грин ти' },
          { target: 'Delicious bread', uz: 'Mazali non', phonetic: 'Делишес бред' },
        ],
        chestTitle: 'Buxoro Choyxonasi Xazinasi',
        chestGems: 45,
        lesson1: {
          title: 'Kafeda Buyurtma',
          subtitle: '01-dars · Would like & Please',
          challenges: [
            {
              type: 'pair_matching',
              prompt: 'Neʼmatlarni juftlang',
              sherikLine: "Taom va ichimliklarni to'g'ri ulang:",
              pairs: [
                { id: 'p1', source: 'Qahva', target: 'Coffee' },
                { id: 'p2', source: 'Choy', target: 'Tea' },
                { id: 'p3', source: 'Non', target: 'Bread' },
                { id: 'p4', source: 'Suv', target: 'Water' },
                { id: 'p5', source: 'Mazali', target: 'Delicious' },
              ],
            },
            {
              type: 'fill_in_the_blank',
              prompt: 'Xushmuomala buyurtma shaklini tanlang',
              sherikLine: "Kafeda choy so'rash uchun qaysi so'z tushib qolgan?",
              sentence: 'I ___ like hot green tea, please.',
              translation: "Menga issiq ko'k choy bersangiz, iltimos.",
              options: ['would', 'am', 'are', 'has'],
              correctAnswer: 'would',
              explanation: "'I would like ...' — xushmuomalalik bilan buyurtma berish shakli.",
            },
            {
              type: 'translate_to_target',
              prompt: 'Men issiq choy va non xohlayman.',
              sherikLine: "'I would like' yordamida tarjima qiling:",
              correctAnswer: 'I would like hot tea and bread',
              alternatives: ['I want hot tea and bread'],
              wordBank: ['I', 'would', 'like', 'hot', 'tea', 'and', 'bread', 'cold'],
              explanation: "'I would like hot tea and bread' — Men issiq choy va non xohlayman.",
            },
            {
              type: 'speak',
              prompt: 'I would like coffee please',
              translation: 'Menga qahva bersangiz, iltimos',
              phonetic: 'Ай вуд лайк кофи плиз',
              sherikLine: 'Ofitsiantga buyurtmani ovoz chiqarib ayting:',
              correctAnswer: 'I would like coffee please',
            },
          ],
        },
      }),

      // 4-Bo'lim
      buildCurriculumUnit({
        id: 'en-u4',
        number: 4,
        stageCode: 'A1',
        title: 'Raqamlar va Vaqt',
        description: "1 dan 100 gacha sonlar, soatni so'rash va aytish (What time is it?).",
        color: 'rose',
        grammarFocus: 'Soatni aytish, What time is it?',
        vocabularySummary: "1-100, O'clock, Half past, Minute, Hour",
        taskTypesSummary: 'Raqam terish, Tezkor juftlash',
        speechLang: 'en-US',
        culturalTip:
          "Ingliz tilida soat aniq bo'lsa 'o'clock' (It is five o'clock), yarim bo'lsa 'half past' (half past five) ishlatiladi.",
        grammarRuleTitle: "'What time is it?' — Vaqtni ifodalash",
        grammarExplanation:
          "Vaqtni aytishda gap doimo 'It is ...' bilan boshlanadi: It is seven o'clock (Soat yetti).",
        examples: [
          { target: 'What time is it now?', uz: 'Hozir soat nechchi?' },
          { target: "It is eight o'clock.", uz: 'Soat roppa-rosa sakkiz.' },
          { target: 'It is half past nine.', uz: 'Soat toʻqqiz yarim.' },
        ],
        keyPhrases: [
          { target: 'What time is it?', uz: 'Soat nechchi?', phonetic: 'Уот тайм из ит?' },
          { target: 'Half past seven', uz: 'Yetti yarim', phonetic: 'Хаф паст севен' },
          { target: 'One hour and ten minutes', uz: 'Bir soat va oʻn daqiqa', phonetic: 'Уан аур энд тен минитс' },
        ],
        lesson1: {
          title: 'Soat Nechchi va Raqamlar',
          subtitle: "01-dars · What time is it & O'clock",
          challenges: [
            {
              type: 'pair_matching',
              prompt: 'Vaqt birliklarini juftlang',
              sherikLine: "Vaqtga oid so'zlarni birlashtiring:",
              pairs: [
                { id: 'p1', source: 'Soat (vaqt birligi)', target: 'Hour' },
                { id: 'p2', source: 'Daqiqa', target: 'Minute' },
                { id: 'p3', source: 'Yarim (soat)', target: 'Half past' },
                { id: 'p4', source: 'Roppa-rosa (soat)', target: "O'clock" },
                { id: 'p5', source: 'Hozir', target: 'Now' },
              ],
            },
            {
              type: 'fill_in_the_blank',
              prompt: 'Soatni soʻrash savolini toʻldiring',
              sherikLine: 'Qaysi soʻroq soʻzi tushib qolgan?',
              sentence: 'What ___ is it now?',
              translation: 'Hozir soat nechchi?',
              options: ['time', 'hour', 'clock', 'day'],
              correctAnswer: 'time',
              explanation: "'What time is it?' — Soat nechchi?",
            },
            {
              type: 'listen_and_tap',
              prompt: 'What time is it now',
              sherikLine: 'Tinglang va savolni yigʻing:',
              correctAnswer: 'What time is it now',
              alternatives: [],
              wordBank: ['What', 'time', 'is', 'it', 'now', 'where', 'tea'],
              translationHint: 'Hozir soat nechchi?',
            },
          ],
        },
      }),

      // 5-Bo'lim
      buildCurriculumUnit({
        id: 'en-u5',
        number: 5,
        stageCode: 'A1',
        title: 'Kundalik Odatlar',
        description: "Har kungi ish-harakatlar va Present Simple (do/does, don't/doesn't).",
        color: 'emerald',
        grammarFocus: "Present Simple (do/does, don't/doesn't)",
        vocabularySummary: 'Wake up, Go, Work, Study, Usually, Always',
        taskTypesSummary: "Gap tuzish, Xatolarni to'g'rilash",
        speechLang: 'en-US',
        culturalTip:
          "Doimiy takrorlanadigan odatlar haqida gapirganda 'always' (har doim) va 'usually' (odatda) ravishlari asosiy fe'ldan oldin keladi.",
        grammarRuleTitle: 'Present Simple — Hozirgi zamon doimiy feʼllari',
        grammarExplanation:
          "I / You / We / They uchun fe'l o'zgarmaydi (I work), He / She / It uchun esa fe'lga '-s' qo'shiladi (She works). Savolda Do/Does yordamga keladi.",
        examples: [
          { target: 'I usually wake up early.', uz: "Men odatda erta uyg'onaman." },
          { target: 'She always studies English.', uz: "U har doim ingliz tilini o'rganadi." },
          { target: 'Do you work in Tashkent?', uz: 'Siz Toshkentda ishlaysizmi?' },
        ],
        keyPhrases: [
          { target: 'I wake up at seven.', uz: "Men soat yettida uyg'onaman.", phonetic: 'Ай уэйк ап эт севен' },
          { target: 'We study every day.', uz: "Biz har kuni o'qiymiz.", phonetic: 'Уи стади эври дей' },
          { target: 'He works in a bank.', uz: 'U bankda ishlaydi.', phonetic: 'Хи уоркс ин э банк' },
        ],
        lesson1: {
          title: 'Kundalik Tartib va Present Simple',
          subtitle: '01-dars · Do / Does va Harakat feʼllari',
          challenges: [
            {
              type: 'pair_matching',
              prompt: 'Kundalik feʼllarni juftlang',
              sherikLine: "O'zbekcha va inglizcha harakat fe'llarini toping:",
              pairs: [
                { id: 'p1', source: "Uyg'onmoq", target: 'Wake up' },
                { id: 'p2', source: 'Bormoq', target: 'Go' },
                { id: 'p3', source: 'Ishlamoq', target: 'Work' },
                { id: 'p4', source: "O'qimoq", target: 'Study' },
                { id: 'p5', source: 'Har doim', target: 'Always' },
              ],
            },
            {
              type: 'fill_in_the_blank',
              prompt: 'Present Simple savol shaklini toʻldiring',
              sherikLine: "'You' bilan qaysi yordamchi fe'l ishlatiladi?",
              sentence: '___ you study English every day?',
              translation: "Siz har kuni ingliz tilini o'rganasizmi?",
              options: ['Do', 'Does', 'Are', 'Is'],
              correctAnswer: 'Do',
              explanation: "Present Simple'da 'you' uchun yordamchi fe'l — 'Do'.",
            },
            {
              type: 'translate_to_target',
              prompt: "Men har kuni ishga boraman.",
              sherikLine: 'Inglizcha gap tartibida (SVO) yigʻing:',
              correctAnswer: 'I go to work every day',
              alternatives: ['Every day I go to work'],
              wordBank: ['I', 'go', 'to', 'work', 'every', 'day', 'sleep', 'water'],
              explanation: "'I go to work every day' — Men har kuni ishga boraman.",
            },
          ],
        },
      }),

      // 6-Bo'lim
      buildCurriculumUnit({
        id: 'en-u6',
        number: 6,
        stageCode: 'A1',
        title: 'Shahar va Sayohat',
        description: "Shahar bo'ylab yo'nalish so'rash va joy predloglari (in, on, at, next to).",
        color: 'amber',
        grammarFocus: 'Joy predloglari (in, on, at, next to)',
        vocabularySummary: 'Bus, Taxi, Hotel, Airport, Street, Where is',
        taskTypesSummary: 'Xarita yoʻnalishlari, Hikoya',
        speechLang: 'en-US',
        culturalTip:
          "Notanish shaharda yo'l so'rashdan oldin 'Excuse me, where is the ...?' deb murojaat qilish e'tiborni tortishning eng odobli yo'li.",
        grammarRuleTitle: 'Joy predloglari: in, on, at, next to',
        grammarExplanation:
          "O'zbek tilida '-da' qo'shimchasi so'z oxiriga qo'shilsa (mehmonxonada), ingliz tilida predlog otdan oldin keladi (at the hotel, in the city, next to the bank).",
        examples: [
          { target: 'Where is the hotel?', uz: 'Mehmonxona qayerda?' },
          { target: 'The bus stop is next to the bank.', uz: 'Avtobus bekati bankning yonida.' },
          { target: 'We are at the airport.', uz: 'Biz aeroportdamiz.' },
        ],
        keyPhrases: [
          { target: 'Where is the airport?', uz: 'Aeroport qayerda?', phonetic: 'Уэр из зе эйрпорт?' },
          { target: 'Next to the hotel', uz: 'Mehmonxona yonida', phonetic: 'Некст ту зе хотел' },
          { target: 'By bus or by taxi', uz: 'Avtobusda yoki taksida', phonetic: 'Бай бас ор бай такси' },
        ],
        chestTitle: 'Xiva Karvon Xazinasi',
        chestGems: 50,
        lesson1: {
          title: 'Manzil va Transport',
          subtitle: '01-dars · Where is & Joy predloglari',
          challenges: [
            {
              type: 'pair_matching',
              prompt: 'Shahar va transport lugʻati',
              sherikLine: 'Sayohatda kerak boʻladigan soʻzlarni juftlang:',
              pairs: [
                { id: 'p1', source: 'Avtobus', target: 'Bus' },
                { id: 'p2', source: 'Taksi', target: 'Taxi' },
                { id: 'p3', source: 'Mehmonxona', target: 'Hotel' },
                { id: 'p4', source: 'Aeroport', target: 'Airport' },
                { id: 'p5', source: "Ko'cha", target: 'Street' },
              ],
            },
            {
              type: 'fill_in_the_blank',
              prompt: 'Mos joy predlogini tanlang',
              sherikLine: "'Yonida' ma'nosini beruvchi predlog qaysi?",
              sentence: 'The hotel is ___ to the airport.',
              translation: 'Mehmonxona aeroportning yonida.',
              options: ['next', 'in', 'on', 'under'],
              correctAnswer: 'next',
              explanation: "'Next to' — '...ning yonida' degan ma'noni bildiradi.",
            },
            {
              type: 'translate_to_target',
              prompt: 'Kechirasiz, mehmonxona qayerda?',
              sherikLine: "Yo'lovchidan mehmonxona manzilini so'rang:",
              correctAnswer: 'Excuse me where is the hotel',
              alternatives: ['Where is the hotel'],
              wordBank: ['Excuse', 'me', 'where', 'is', 'the', 'hotel', 'bus', 'tea'],
              explanation: "'Excuse me, where is the hotel?' — Kechirasiz, mehmonxona qayerda?",
            },
          ],
        },
      }),

      // 7-Bo'lim
      buildCurriculumUnit({
        id: 'en-u7',
        number: 7,
        stageCode: 'A1',
        title: 'Ranglar va Kiyimlar',
        description: "Kiyim-kechak nomlari, ranglar va sifatlarning otdan oldin kelishi.",
        color: 'cyan',
        grammarFocus: 'Sifatlarning otdan oldin kelishi',
        vocabularySummary: 'Red, Blue, Shirt, Shoes, Warm, Wear',
        taskTypesSummary: 'Rang tanlash, Tasvirlash',
        speechLang: 'en-US',
        culturalTip:
          "Ingliz tilida sifatlar ko'plikda ham o'zgarmaydi: 'blue shirt' (ko'k ko'ylak) -> 'blue shirts' (ko'k ko'ylaklar).",
        grammarRuleTitle: 'Adjective + Noun (Sifat + Ot birikmasi)',
        grammarExplanation:
          "Xuddi o'zbek tilidagidek, ingliz tilida ham rang va sifat otdan oldin keladi: a warm coat (issiq palto), a white shirt (oq ko'ylak).",
        examples: [
          { target: 'I wear a blue shirt.', uz: "Men ko'k ko'ylak kiyaman." },
          { target: 'These shoes are very warm.', uz: 'Bu poyabzallar juda issiq.' },
          { target: 'She likes red dresses.', uz: "U qizil ko'ylaklarni yoqtiradi." },
        ],
        keyPhrases: [
          { target: 'A blue shirt', uz: "Ko'k ko'ylak", phonetic: 'Э блу шёрт' },
          { target: 'Warm winter shoes', uz: 'Issiq qishki poyabzal', phonetic: 'Уорм уинтер шуз' },
          { target: 'What do you wear?', uz: 'Nima kiyib olgansiz?', phonetic: 'Уот ду ю уэр?' },
        ],
        lesson1: {
          title: 'Ranglar va Garderob',
          subtitle: '01-dars · Sifat + Ot tartibi',
          challenges: [
            {
              type: 'pair_matching',
              prompt: 'Ranglar va kiyimlarni juftlang',
              sherikLine: "So'zlarni tarjimasi bilan birlashtiring:",
              pairs: [
                { id: 'p1', source: 'Qizil', target: 'Red' },
                { id: 'p2', source: "Ko'k", target: 'Blue' },
                { id: 'p3', source: "Ko'ylak", target: 'Shirt' },
                { id: 'p4', source: 'Poyabzal', target: 'Shoes' },
                { id: 'p5', source: 'Kiymoq', target: 'Wear' },
              ],
            },
            {
              type: 'translate_to_target',
              prompt: "Men ko'k ko'ylak kiyaman.",
              sherikLine: 'Ingliz tiliga tarjima qiling:',
              correctAnswer: 'I wear a blue shirt',
              alternatives: ['I wear blue shirt'],
              wordBank: ['I', 'wear', 'a', 'blue', 'shirt', 'shoes', 'eat', 'water'],
              explanation: "'Wear' — kiymoq, 'a blue shirt' — ko'k ko'ylak.",
            },
            {
              type: 'fill_in_the_blank',
              prompt: 'Gapni mantiqan toʻldiring',
              sherikLine: 'Qishda qanday kiyim kiyiladi?',
              sentence: 'In winter we wear ___ clothes.',
              translation: 'Qishda biz issiq kiyimlar kiyamiz.',
              options: ['warm', 'cold', 'blue', 'fast'],
              correctAnswer: 'warm',
              explanation: "'Warm clothes' — issiq kiyimlar.",
            },
          ],
        },
      }),

      // 8-Bo'lim
      buildCurriculumUnit({
        id: 'en-u8',
        number: 8,
        stageCode: 'A1',
        title: 'Ob-havo va Fasllar',
        description: "Yil fasllari, ob-havo ma'lumoti (It is sunny/rainy) va sifatlarni taqqoslash.",
        color: 'rose',
        grammarFocus: 'It is sunny/rainy, taqqoslash',
        vocabularySummary: 'Summer, Winter, Cold, Rain, Weather',
        taskTypesSummary: 'Eshitib belgilash, Juftlash',
        speechLang: 'en-US',
        culturalTip:
          "Angliyada suhbatni ob-havo haqida gapirishdan boshlash ('Lovely weather today!') eng mashhur an'analardan biridir.",
        grammarRuleTitle: "'It is...' ob-havo darak gaplari va qiyosiy daraja (-er)",
        grammarExplanation:
          "Ob-havoni tasvirlashda 'It is sunny / rainy / cold' ishlatiladi. Qiyoslashda esa qisqa sifatga '-er + than' qo'shiladi: hotter than (..dan issiqroq).",
        examples: [
          { target: 'It is sunny and warm today.', uz: 'Bugun havo quyoshli va iliq.' },
          { target: 'Summer in Tashkent is hot.', uz: 'Toshkentda yoz issiq.' },
          { target: 'Winter is colder than autumn.', uz: 'Qish kuzdan sovuqroq.' },
        ],
        keyPhrases: [
          { target: 'How is the weather?', uz: 'Ob-havo qanday?', phonetic: 'Хау из зе уэзер?' },
          { target: 'It is sunny today.', uz: 'Bugun havo quyoshli.', phonetic: 'Ит из санни тудей' },
          { target: 'Cold winter rain', uz: 'Sovuq qish yomgʻiri', phonetic: 'Колд уинтер рейн' },
        ],
        lesson1: {
          title: 'Fasllar va Ob-havo',
          subtitle: '01-dars · It is sunny / cold',
          challenges: [
            {
              type: 'pair_matching',
              prompt: 'Ob-havo soʻzlarini juftlang',
              sherikLine: "Fasllar va tabiat hodisalarini bog'lang:",
              pairs: [
                { id: 'p1', source: 'Yoz', target: 'Summer' },
                { id: 'p2', source: 'Qish', target: 'Winter' },
                { id: 'p3', source: 'Sovuq', target: 'Cold' },
                { id: 'p4', source: "Yomg'ir", target: 'Rain' },
                { id: 'p5', source: 'Ob-havo', target: 'Weather' },
              ],
            },
            {
              type: 'fill_in_the_blank',
              prompt: 'Qiyosiy daraja shaklini tanlang',
              sherikLine: "'Sovuqroq' ma'nosini qaysi so'z beradi?",
              sentence: 'Winter is ___ than summer.',
              translation: 'Qish yozdan sovuqroq.',
              options: ['colder', 'cold', 'hot', 'rain'],
              correctAnswer: 'colder',
              explanation: "Cold + -er = colder (sovuqroq).",
            },
            {
              type: 'listen_and_tap',
              prompt: 'The weather is sunny today',
              sherikLine: 'Tinglang va jumlani tering:',
              correctAnswer: 'The weather is sunny today',
              alternatives: [],
              wordBank: ['The', 'weather', 'is', 'sunny', 'today', 'winter', 'book'],
              translationHint: 'Bugun ob-havo quyoshli',
            },
          ],
        },
      }),

      // 9-Bo'lim
      buildCurriculumUnit({
        id: 'en-u9',
        number: 9,
        stageCode: 'A1',
        title: 'Xaridlar va Narxlar',
        description: "Do'konda narx so'rash (How much is...?) va ko'rsatish olmoshlari (this/that).",
        color: 'emerald',
        grammarFocus: "How much is...?, ko'rsatish olmoshlari (this/that)",
        vocabularySummary: 'Buy, Cost, Cheap, Expensive, Money, Dollar',
        taskTypesSummary: 'Savdo dialogi, Roleplay',
        speechLang: 'en-US',
        culturalTip:
          "Yaqindagi bitta buyum uchun 'this' (bu), uzoqdagisi uchun 'that' (u/anavi) ishlatiladi.",
        grammarRuleTitle: "'How much is this / that?' — Narx so'rash",
        grammarExplanation:
          "Birlikdagi narsa narxini so'rashda 'How much is this...?', ko'plikda esa 'How much are these...?' deyiladi.",
        examples: [
          { target: 'How much is this shirt?', uz: "Bu ko'ylak qancha turadi?" },
          { target: 'It is very cheap.', uz: 'Bu juda arzon.' },
          { target: 'That car is expensive.', uz: 'Anavi mashina qimmat.' },
        ],
        keyPhrases: [
          { target: 'How much does it cost?', uz: 'Buning narxi qancha?', phonetic: 'Хау мач даз ит кост?' },
          { target: 'Too expensive', uz: 'Juda qimmat', phonetic: 'Ту экспенсив' },
          { target: 'I want to buy this.', uz: 'Men buni sotib olmoqchiman.', phonetic: 'Ай уонт ту бай зис' },
        ],
        chestTitle: 'Chorsu Bozori Xazinasi',
        chestGems: 50,
        lesson1: {
          title: 'Savdo va Narx-navo',
          subtitle: '01-dars · How much & This/That',
          challenges: [
            {
              type: 'pair_matching',
              prompt: 'Bozor va savdo lugʻati',
              sherikLine: 'Xarid soʻzlarini tarjimasi bilan ulang:',
              pairs: [
                { id: 'p1', source: 'Sotib olmoq', target: 'Buy' },
                { id: 'p2', source: 'Arzon', target: 'Cheap' },
                { id: 'p3', source: 'Qimmat', target: 'Expensive' },
                { id: 'p4', source: 'Pul', target: 'Money' },
                { id: 'p5', source: 'Narx turmoq', target: 'Cost' },
              ],
            },
            {
              type: 'fill_in_the_blank',
              prompt: 'Narx soʻrash savolini toʻldiring',
              sherikLine: "Sanalmaydigan narx so'roq iborasini tanlang:",
              sentence: 'How ___ is this book?',
              translation: 'Bu kitob qancha turadi?',
              options: ['much', 'many', 'old', 'long'],
              correctAnswer: 'much',
              explanation: "'How much is...?' — Narxi qancha?",
            },
            {
              type: 'translate_to_target',
              prompt: "Bu ko'ylak juda arzon.",
              sherikLine: 'Ingliz tiliga oʻgiring:',
              correctAnswer: 'This shirt is very cheap',
              alternatives: ['This shirt is cheap'],
              wordBank: ['This', 'shirt', 'is', 'very', 'cheap', 'expensive', 'buy'],
              explanation: "'This shirt is very cheap' — Bu ko'ylak juda arzon.",
            },
          ],
        },
      }),

      // 10-Bo'lim
      buildCurriculumUnit({
        id: 'en-u10',
        number: 10,
        stageCode: 'A1',
        title: "O'tgan Zamon (Kirish)",
        description: "Kecha va o'tgan haftada bo'lgan voqealar, Past Simple: To be (was/were).",
        color: 'amber',
        grammarFocus: 'Past Simple: To be (was/were)',
        vocabularySummary: 'Yesterday, Was, Were, Last night, Ago',
        taskTypesSummary: "Bo'sh joyni to'ldirish, Tarjima",
        speechLang: 'en-US',
        culturalTip:
          "O'zbek tilidagi 'edim / eding / edi' o'tgan zamon bog'lamasi ingliz tilida birlikda 'was', ko'plikda esa 'were' bo'ladi.",
        grammarRuleTitle: 'Was va Were — Oʻtgan zamonda boʻlmoq',
        grammarExplanation:
          "I / He / She / It -> was (I was at home yesterday). You / We / They -> were (We were happy last night).",
        examples: [
          { target: 'I was in Samarkand yesterday.', uz: 'Men kecha Samarqandda edim.' },
          { target: 'They were at work last night.', uz: 'Ular kecha tunda ishda edilar.' },
          { target: 'Two days ago', uz: 'Ikki kun oldin' },
        ],
        keyPhrases: [
          { target: 'Where were you yesterday?', uz: 'Kecha qayerda edingiz?', phonetic: 'Уэр уёр ю йестердей?' },
          { target: 'I was at home.', uz: 'Men uyda edim.', phonetic: 'Ай уоз эт хоум' },
          { target: 'Last night', uz: 'Kecha tunda', phonetic: 'Ласт найт' },
        ],
        lesson1: {
          title: 'Kecha Qayerda Edingiz?',
          subtitle: '01-dars · Was / Were & Yesterday',
          challenges: [
            {
              type: 'pair_matching',
              prompt: "O'tgan zamon ko'rsatkichlari",
              sherikLine: "Vaqt ravishlarini to'g'ri juftlang:",
              pairs: [
                { id: 'p1', source: 'Kecha', target: 'Yesterday' },
                { id: 'p2', source: 'Edim / Edi (birlik)', target: 'Was' },
                { id: 'p3', source: 'Edilar / Edingiz', target: 'Were' },
                { id: 'p4', source: 'Kecha tunda', target: 'Last night' },
                { id: 'p5', source: 'Oldin (avval)', target: 'Ago' },
              ],
            },
            {
              type: 'fill_in_the_blank',
              prompt: "To'g'ri o'tgan zamon bog'lamasini tanlang",
              sherikLine: "'I' olmoshiga o'tgan zamonda qaysi so'z mos keladi?",
              sentence: 'I ___ in Samarkand yesterday.',
              translation: 'Men kecha Samarqandda edim.',
              options: ['was', 'were', 'am', 'is'],
              correctAnswer: 'was',
              explanation: "'I' bilan o'tgan zamonda 'was' ishlatiladi.",
            },
            {
              type: 'translate_to_target',
              prompt: 'Kecha biz uyda edik.',
              sherikLine: "'We were' birikmasidan foydalanib yig'ing:",
              correctAnswer: 'Yesterday we were at home',
              alternatives: ['We were at home yesterday'],
              wordBank: ['Yesterday', 'we', 'were', 'at', 'home', 'was', 'tomorrow'],
              explanation: "'We were at home yesterday' — Biz kecha uyda edik.",
            },
          ],
        },
      }),

      // 11-Bo'lim
      buildCurriculumUnit({
        id: 'en-u11',
        number: 11,
        stageCode: 'A1',
        title: 'Rejalar va Kelasi Zamon',
        description: "Kelajakdagi maqsad va rejalar: Future Simple (will) va 'going to'.",
        color: 'cyan',
        grammarFocus: 'Future Simple (will) va going to',
        vocabularySummary: 'Tomorrow, Next week, Plan, Travel',
        taskTypesSummary: 'Zamonlarni solishtirish, Talaffuz',
        speechLang: 'en-US',
        culturalTip:
          "Oldindan aniq rejalashtirilgan niyatlar uchun 'I am going to...', suhbat paytida qabul qilingan qaror uchun esa 'I will...' ishlatiladi.",
        grammarRuleTitle: 'Will + Verb va Be going to',
        grammarExplanation:
          "'Will' barcha shaxslar uchun o'zgarmaydi va undan keyin fe'l oddiy shaklda keladi: I will travel tomorrow (Ertaga sayohat qilaman).",
        examples: [
          { target: 'I will travel next week.', uz: 'Men kelasi hafta sayohat qilaman.' },
          { target: 'We have a good plan.', uz: 'Bizning yaxshi rejamiz bor.' },
          { target: 'See you tomorrow!', uz: "Ertaga ko'rishguncha!" },
        ],
        keyPhrases: [
          { target: 'I will call you tomorrow.', uz: "Ertaga sizga qo'ng'iroq qilaman.", phonetic: 'Ай уилл кол ю туморроу' },
          { target: 'Next week', uz: 'Kelasi hafta', phonetic: 'Некст уик' },
          { target: 'Travel the world', uz: 'Dunyo boʻylab sayohat', phonetic: 'Трэвел зе уорлд' },
        ],
        lesson1: {
          title: 'Ertaga va Kelasi Hafta',
          subtitle: '01-dars · Will & Going to',
          challenges: [
            {
              type: 'pair_matching',
              prompt: 'Kelasi zamon soʻzlarini ulang',
              sherikLine: "Kelajak rejalariga oid so'zlarni toping:",
              pairs: [
                { id: 'p1', source: 'Ertaga', target: 'Tomorrow' },
                { id: 'p2', source: 'Kelasi hafta', target: 'Next week' },
                { id: 'p3', source: 'Reja', target: 'Plan' },
                { id: 'p4', source: 'Sayohat qilmoq', target: 'Travel' },
                { id: 'p5', source: 'Kelajakda (-ajak)', target: 'Will' },
              ],
            },
            {
              type: 'fill_in_the_blank',
              prompt: 'Kelasi zamon yordamchi feʼlini tanlang',
              sherikLine: "'Ertaga' so'zi qatnashgan gapga qaysi shakl mos?",
              sentence: 'We ___ travel to Bukhara tomorrow.',
              translation: 'Biz ertaga Buxoroga sayohat qilamiz.',
              options: ['will', 'was', 'did', 'were'],
              correctAnswer: 'will',
              explanation: "'Tomorrow' kelasi zamon bo'lgani uchun 'will' qo'yiladi.",
            },
            {
              type: 'speak',
              prompt: 'I will travel next week',
              translation: 'Men kelasi hafta sayohat qilaman',
              phonetic: 'Ай уилл трэвел некст уик',
              sherikLine: 'Kelajak rejangizni ishonch bilan talaffuz qiling:',
              correctAnswer: 'I will travel next week',
            },
          ],
        },
      }),

      // 12-Bo'lim (A1 Yakuniy Imtihon)
      buildCurriculumUnit({
        id: 'en-u12',
        number: 12,
        stageCode: 'A1',
        title: 'A1 Yakuniy Imtihon',
        description: "Barcha A1 mavzularining yakuniy sinovi va 500 ta asosiy lug'at nazorati.",
        color: 'rose',
        grammarFocus: 'Barcha A1 mavzularining sinovi',
        vocabularySummary: "500 ta asosiy lug'at",
        taskTypesSummary: 'Katta nazorat darsi (Sandiq)',
        speechLang: 'en-US',
        isCheckpoint: true,
        culturalTip:
          "Tabriklaymiz! A1 darajasini muvaffaqiyatli tugatish orqali siz kundalik hayotda eng ko'p ishlatiladigan 500 ta so'z va 3 ta asosiy zamonni to'liq egalladingiz.",
        grammarRuleTitle: 'A1 Grammatik Umumlashtirish: Present, Past, Future',
        grammarExplanation:
          "Hozirgi zamonda am/is/are va do/does, o'tgan zamonda was/were, kelasi zamonda esa will yordamchi fe'llari gapning asosini tashkil etadi.",
        examples: [
          { target: 'I am a student and I study every day.', uz: "Men talabaman va har kuni o'qiyman." },
          { target: 'Yesterday I was in Tashkent.', uz: 'Kecha men Toshkentda edim.' },
          { target: 'Tomorrow I will travel to London.', uz: 'Ertaga men Londonga sayohat qilaman.' },
        ],
        keyPhrases: [
          { target: 'I speak English well.', uz: 'Men ingliz tilida yaxshi gapiraman.', phonetic: 'Ай спик Инглиш уэлл' },
          { target: 'How much is this ticket?', uz: 'Bu chipta qancha turadi?', phonetic: 'Хау мач из зис тикет?' },
          { target: 'Thank you for your help!', uz: 'Yordamingiz uchun rahmat!', phonetic: 'Сэнк ю фор йор хелп' },
        ],
        chestTitle: 'A1 Oltin Sertifikat Sandigʻi',
        chestGems: 100,
        lesson1: {
          title: 'A1 Katta Nazorat Imtihoni',
          subtitle: 'Checkpoint · Barcha A1 koʻnikmalari',
          challenges: [
            {
              type: 'fill_in_the_blank',
              prompt: 'A1 Nazorat 1/4: Grammatik zamonni toping',
              sherikLine: "Gap oxiridagi 'yesterday' so'ziga e'tibor bering:",
              sentence: 'My friend ___ at the airport yesterday.',
              translation: "Mening do'stim kecha aeroportda edi.",
              options: ['was', 'is', 'will', 'are'],
              correctAnswer: 'was',
              explanation: "'My friend' (birlik) + 'yesterday' (o'tgan zamon) = 'was'.",
            },
            {
              type: 'translate_to_target',
              prompt: 'Men har kuni ingliz tilini oʻrganaman.',
              sherikLine: 'A1 Nazorat 2/4: Toʻliq jumlani yigʻing:',
              correctAnswer: 'I study English every day',
              alternatives: ['Every day I study English'],
              wordBank: ['I', 'study', 'English', 'every', 'day', 'was', 'tomorrow'],
              explanation: "'I study English every day' — Present Simple darak gapi.",
            },
            {
              type: 'pair_matching',
              prompt: 'A1 Nazorat 3/4: Asosiy lugʻat',
              sherikLine: 'Barcha boʻlimlardan tanlangan soʻzlarni juftlang:',
              pairs: [
                { id: 'p1', source: 'Aeroport', target: 'Airport' },
                { id: 'p2', source: 'Mazali', target: 'Delicious' },
                { id: 'p3', source: 'Ertaga', target: 'Tomorrow' },
                { id: 'p4', source: 'Qimmat', target: 'Expensive' },
                { id: 'p5', source: 'Shifokor', target: 'Doctor' },
              ],
            },
            {
              type: 'speak',
              prompt: 'I speak English very well',
              translation: 'Men ingliz tilida juda yaxshi gapiraman',
              phonetic: 'Ай спик Инглиш вери уэлл',
              sherikLine: 'A1 Nazorat 4/4: Yakuniy jumlani ravon talaffuz qiling:',
              correctAnswer: 'I speak English very well',
            },
          ],
        },
      }),
    ],
  },

  // ============================================================================
  // 2. RUS TILI (RUSSIAN FOR UZBEK SPEAKERS) — 10 UNITS + 3-STAGE ROADMAP
  // ============================================================================
  {
    id: 'ru',
    code: 'RU',
    name: 'Rus tili',
    nativeName: 'Русский',
    badge: 'Soʻzlashuv, Падежи & Ish',
    speechLang: 'ru-RU',
    learnersCount: '96,450',
    accent: 'cyan',
    methodology:
      "Rus tilidagi jins (род) va 6 ta kelishik (падежи) tizimini o'zbek tilidagi qo'shimchalar bilan qiyoslab o'rgatuvchi interaktiv dastur.",
    comparativeTitle: "O'zbek o'rganuvchilari uchun asosiy qiyinchiliklar",
    comparativePoints: [
      {
        code: 'РОД (ОН/ОНА/ОНО)',
        title: 'Grammatik Jins kategoriyasi',
        detail:
          "O'zbek tilida otlarda jins yo'q. Rus tilida esa erkak (он), ayol (она) va o'rta (оно) jins mavjud bo'lib, sifat va fe'llar unga moslashishi shart.",
      },
      {
        code: '6 ПАДЕЖЕЙ',
        title: 'Kelishiklar va Predloglar',
        detail:
          "6 ta kelishikda ot va sifatlarning oxirgi qo'shimchalari hamda predloglar (в, на, у, с) o'zgaradi.",
      },
      {
        code: 'УДАРЕНИЕ',
        title: "Ko'chib yuruvchi urg'u",
        detail:
          "O'zbek tilida urg'u asosan oxirgi bo'g'inga tushsa, rus tilida urg'u so'z ma'nosini o'zgartirishi mumkin (за́мок — qasr vs замо́к — qulf).",
      },
    ],
    stages: [
      {
        id: 'ru-s1',
        code: 'R1',
        step: '1-Bosqich',
        title: "Boshlang'ich So'zlashuv",
        stats: "10 Bo'lim · 400 So'z",
        active: true,
      },
      {
        id: 'ru-s2',
        code: 'R2',
        step: '2-Bosqich',
        title: 'Kelishiklar & Moslashuv',
        stats: "12 Bo'lim · Падежи",
        active: false,
      },
      {
        id: 'ru-s3',
        code: 'R3',
        step: '3-Bosqich',
        title: 'Ish, Hujjat & Rasmiy Rus Tili',
        stats: "10 Bo'lim · Sertifikat",
        active: false,
      },
    ],
    units: [
      // 1-Bo'lim
      buildCurriculumUnit({
        id: 'ru-u1',
        number: 1,
        stageCode: 'R1',
        title: 'Salomlashish va Odob',
        description: "Rus tilida rasmiy va do'stona salomlashish: Здравствуйте, Привет, Пожалуйста.",
        color: 'cyan',
        grammarFocus: 'Здравствуйте, Привет, Пожалуйста',
        vocabularySummary: 'Привет, Как дела, Хорошо, Спасибо',
        taskTypesSummary: 'Juftlash, Eshitish, Tovush mashqi',
        speechLang: 'ru-RU',
        culturalTip:
          "Yoshi katta yoki notanish kishilarga doimo 'Здравствуйте!' (Assalomu alaykum) va 'Вы' (Siz), yaqin do'stlarga esa 'Привет!' deyiladi.",
        grammarRuleTitle: "'Меня зовут...' va Xushmuomalalik iboralari",
        grammarExplanation:
          "O'z ismingizni aytishda 'Меня зовут [Ism]' qurilmasi ishlatiladi. 'Пожалуйста' so'zi ham 'iltimos', ham 'arzimaydi' ma'nosida keladi.",
        examples: [
          { target: 'Здравствуйте, меня зовут Азиз.', uz: 'Assalomu alaykum, mening ismim Aziz.' },
          { target: 'Привет! Как дела?', uz: 'Salom! Ishlar qanday?' },
          { target: 'Хорошо, большое спасибо!', uz: 'Yaxshi, katta rahmat!' },
        ],
        keyPhrases: [
          { target: 'Здравствуйте!', uz: 'Assalomu alaykum!', phonetic: 'Здрав-ствуй-те' },
          { target: 'Как у вас дела?', uz: 'Ishlaringiz qanday?', phonetic: 'Как у вас дела?' },
          { target: 'Большое спасибо!', uz: 'Katta rahmat!', phonetic: 'Большое спасибо' },
        ],
        chestTitle: 'Toshkent Metro Xazinasi',
        chestGems: 40,
        lesson1: {
          title: 'Salomlashish va Tanishuv',
          subtitle: '01-dars · Привет & Здравствуйте',
          challenges: [
            {
              type: 'pair_matching',
              prompt: "Ruscha-O'zbekcha juftliklar",
              sherikLine: "So'zlarni to'g'ri tarjimasi bilan ulang:",
              pairs: [
                { id: 'p1', source: 'Salom', target: 'Привет' },
                { id: 'p2', source: 'Ishlar qanday?', target: 'Как дела' },
                { id: 'p3', source: 'Yaxshi', target: 'Хорошо' },
                { id: 'p4', source: 'Rahmat', target: 'Спасибо' },
                { id: 'p5', source: 'Iltimos / Marhamat', target: 'Пожалуйста' },
              ],
            },
            {
              type: 'translate_to_target',
              prompt: 'Salom, mening ismim Aziz.',
              sherikLine: "Rus tilida o'z ismingizni tanishtiring:",
              correctAnswer: 'Привет меня зовут Азиз',
              alternatives: ['Здравствуйте меня зовут Азиз'],
              wordBank: ['Привет', 'меня', 'зовут', 'Азиз', 'спасибо', 'хорошо'],
              explanation: "'Меня зовут ...' — Mening ismim ...",
            },
            {
              type: 'fill_in_the_blank',
              prompt: 'Muloqot iborasini toʻldiring',
              sherikLine: "'Ishlar qanday?' deb so'rash uchun qaysi so'z kerak?",
              sentence: 'Привет, как ___?',
              translation: 'Salom, ishlar qanday?',
              options: ['дела', 'зовут', 'утро', 'дом'],
              correctAnswer: 'дела',
              explanation: "'Как дела?' — Ishlar qanday?",
            },
            {
              type: 'speak',
              prompt: 'Здравствуйте меня зовут Азиз',
              translation: 'Assalomu alaykum, mening ismim Aziz',
              phonetic: 'Здравствуйте меня зовут Азиз',
              sherikLine: 'Aniq va ravon talaffuz qiling:',
              correctAnswer: 'Здравствуйте меня зовут Азиз',
            },
          ],
        },
      }),

      // 2-Bo'lim
      buildCurriculumUnit({
        id: 'ru-u2',
        number: 2,
        stageCode: 'R1',
        title: 'Oila va Shaxslar',
        description: "Oila a'zolari va otlarni grammatik jinsga qarab ajratish (Он / Она / Оно).",
        color: 'emerald',
        grammarFocus: 'Jinsga qarab ajratish (Он/Она/Оно)',
        vocabularySummary: 'Отец, Мама, Брат, Сестра, Друг',
        taskTypesSummary: "Rodni topish, So'z yig'ish",
        speechLang: 'ru-RU',
        culturalTip:
          "Rus tilida 'мой' (mening) olmoshi erkak jinsdagi so'zlar uchun (мой брат), 'моя' esa ayol jinsdagi so'zlar uchun (моя мама) ishlatiladi.",
        grammarRuleTitle: 'Grammatik Jins (Род): Мой, Моя, Моё',
        grammarExplanation:
          "Undosh bilan tugagan otlar — erkak jins (он: брат, друг), '-а/-я' bilan tugaganlar — ayol jins (она: мама, сестра), '-о/-е' bilan tugaganlar — o'rta jins (оно: окно).",
        examples: [
          { target: 'Это мой отец и моя мама.', uz: 'Bu mening otam va onam.' },
          { target: 'Он мой старший брат.', uz: 'U mening akam.' },
          { target: 'Она моя сестра.', uz: 'U mening opam (singlim).' },
        ],
        keyPhrases: [
          { target: 'Мой лучший друг', uz: 'Mening eng yaqin doʻstim', phonetic: 'Мой лучший друг' },
          { target: 'Моя семья', uz: 'Mening oilam', phonetic: 'Моя семья' },
          { target: 'Брат и сестра', uz: 'Aka va opa', phonetic: 'Брат и сестра' },
        ],
        lesson1: {
          title: 'Oila va Jins Kategoriyasi',
          subtitle: '01-dars · Он / Она / Оно (Мой / Моя)',
          challenges: [
            {
              type: 'pair_matching',
              prompt: 'Oila aʼzolarini juftlang',
              sherikLine: "O'zbekcha va ruscha so'zlarni birlashtiring:",
              pairs: [
                { id: 'p1', source: 'Ota', target: 'Отец' },
                { id: 'p2', source: 'Ona', target: 'Мама' },
                { id: 'p3', source: 'Aka / Uka', target: 'Брат' },
                { id: 'p4', source: 'Opa / Singil', target: 'Сестра' },
                { id: 'p5', source: "Do'st", target: 'Друг' },
              ],
            },
            {
              type: 'fill_in_the_blank',
              prompt: 'Jinsga mos egalik olmoshini tanlang',
              sherikLine: "'Мама' (Она — ayol jinsi) uchun qaysi shakl to'g'ri?",
              sentence: 'Это ___ мама.',
              translation: 'Bu mening onam.',
              options: ['моя', 'мой', 'моё', 'мои'],
              correctAnswer: 'моя',
              explanation: "'Мама' ayol jinsida bo'lgani uchun 'моя мама' deyiladi.",
            },
            {
              type: 'translate_to_target',
              prompt: "Bu mening otam va do'stim.",
              sherikLine: 'Rus tiliga tarjima qiling:',
              correctAnswer: 'Это мой отец и друг',
              alternatives: ['Это мой отец и мой друг'],
              wordBank: ['Это', 'мой', 'отец', 'и', 'друг', 'моя', 'вода'],
              explanation: "'Отец' va 'друг' erkak jinsida: мой отец и друг.",
            },
          ],
        },
      }),

      // 3-Bo'lim
      buildCurriculumUnit({
        id: 'ru-u3',
        number: 3,
        stageCode: 'R1',
        title: 'Kasblar va Ish',
        description: "Kasb-hunar nomlari va shaxsni tanishtirish (Кто это? Я студент / Я врач).",
        color: 'amber',
        grammarFocus: 'Кто это? Я студент / Я врач',
        vocabularySummary: 'Работа, Инженер, Водитель, Учитель',
        taskTypesSummary: "Tarjima, Bo'sh joyni to'ldirish",
        speechLang: 'ru-RU',
        culturalTip:
          "Jonli shaxslar haqida so'raganda 'Кто это?' (Bu kim?), jonsiz narsalar haqida esa 'Что это?' (Bu nima?) deb so'raladi.",
        grammarRuleTitle: 'Кто это? va Что это?',
        grammarExplanation:
          "Rus tilida hozirgi zamonda 'bo'lmoq' bog'lamasi tushib qoladi: 'Я врач' (Men shifokorman), 'Он инженер' (U muhandis).",
        examples: [
          { target: 'Я инженер, а он водитель.', uz: 'Men muhandisman, u esa haydovchi.' },
          { target: 'Это хорошая работа.', uz: 'Bu yaxshi ish.' },
          { target: 'Она отличный учитель.', uz: "U ajoyib o'qituvchi." },
        ],
        keyPhrases: [
          { target: 'Кто вы по профессии?', uz: 'Kasbingiz nima?', phonetic: 'Кто вы по профессии?' },
          { target: 'Я работаю врачом.', uz: 'Men shifokor boʻlib ishlayman.', phonetic: 'Я работаю врачом' },
          { target: 'Опытный водитель', uz: 'Tajribali haydovchi', phonetic: 'Опытный водитель' },
        ],
        lesson1: {
          title: 'Kasblar va Ish Joyi',
          subtitle: '01-dars · Кто это? & Kasblar',
          challenges: [
            {
              type: 'pair_matching',
              prompt: 'Kasb soʻzlarini juftlang',
              sherikLine: "Ruscha kasb nomlarini o'zbekchasi bilan ulang:",
              pairs: [
                { id: 'p1', source: 'Ish', target: 'Работа' },
                { id: 'p2', source: 'Muhandis', target: 'Инженер' },
                { id: 'p3', source: 'Haydovchi', target: 'Водитель' },
                { id: 'p4', source: "O'qituvchi", target: 'Учитель' },
                { id: 'p5', source: 'Shifokor', target: 'Врач' },
              ],
            },
            {
              type: 'fill_in_the_blank',
              prompt: 'Shaxsga nisbatan soʻroq olmoshini tanlang',
              sherikLine: 'Shifokor shaxs boʻlgani uchun qanday soʻraladi?',
              sentence: '___ это? — Это наш врач.',
              translation: 'Bu kim? — Bu bizning shifokorimiz.',
              options: ['Кто', 'Что', 'Где', 'Когда'],
              correctAnswer: 'Кто',
              explanation: "Inson va jonli mavjudotlar uchun 'Кто?' (Kim?) ishlatiladi.",
            },
            {
              type: 'translate_to_target',
              prompt: "Men talabaman, u esa o'qituvchi.",
              sherikLine: 'Rus tiliga tarjima qiling:',
              correctAnswer: 'Я студент а он учитель',
              alternatives: ['Я студент и он учитель'],
              wordBank: ['Я', 'студент', 'а', 'он', 'учитель', 'работа', 'вода'],
              explanation: "'Я студент, а он учитель' — Men talabaman, u esa o'qituvchi.",
            },
          ],
        },
      }),

      // 4-Bo'lim
      buildCurriculumUnit({
        id: 'ru-u4',
        number: 4,
        stageCode: 'R1',
        title: 'Bosh Kelishik & Sifatlar',
        description: "Sifatlarning ot jinsiga qarab moslashishi (новый / новая / новое).",
        color: 'rose',
        grammarFocus: 'Sifatlarning moslashishi (новый/новая)',
        vocabularySummary: 'Большой, Маленький, Красивый, Город',
        taskTypesSummary: "Sifatlarni to'g'ri moslash, Juftlash",
        speechLang: 'ru-RU',
        culturalTip:
          "O'zbek tilida 'chiroyli shahar' va 'chiroyli ko'cha'da sifat o'zgarmaydi. Rus tilida esa 'красивый город' (erkak) va 'красивая улица' (ayol) bo'lib o'zgaradi.",
        grammarRuleTitle: 'Sifat qoʻshimchalari: -ый/-ий (м.р), -ая (ж.р), -ое (ср.р)',
        grammarExplanation:
          "'Какой?' (erkak jins) -> большой город; 'Какая?' (ayol jins) -> большая машина; 'Какое?' (o'rta jins) -> большое окно.",
        examples: [
          { target: 'Ташкент — большой и красивый город.', uz: 'Toshkent — katta va chiroyli shahar.' },
          { target: 'Это новая работа.', uz: 'Bu yangi ish.' },
          { target: 'Маленький дом', uz: 'Kichkina uy' },
        ],
        keyPhrases: [
          { target: 'Красивый город', uz: 'Chiroyli shahar', phonetic: 'Красивый город' },
          { target: 'Большая страна', uz: 'Katta mamlakat', phonetic: 'Большая страна' },
          { target: 'Новый день', uz: 'Yangi kun', phonetic: 'Новый день' },
        ],
        chestTitle: 'Samarqand Registon Xazinasi',
        chestGems: 45,
        lesson1: {
          title: 'Sifat va Ot Moslashuvi',
          subtitle: '01-dars · Новый / Новая / Большой',
          challenges: [
            {
              type: 'pair_matching',
              prompt: 'Sifat va otlarni juftlang',
              sherikLine: "So'zlarni tarjimasi bilan birlashtiring:",
              pairs: [
                { id: 'p1', source: 'Katta', target: 'Большой' },
                { id: 'p2', source: 'Kichkina', target: 'Маленький' },
                { id: 'p3', source: 'Chiroyli', target: 'Красивый' },
                { id: 'p4', source: 'Shahar', target: 'Город' },
                { id: 'p5', source: 'Yangi', target: 'Новый' },
              ],
            },
            {
              type: 'fill_in_the_blank',
              prompt: "'Город' (erkak jins) uchun mos sifatni tanlang",
              sherikLine: "'Город' — он (erkak jins). Qaysi sifat mos tushadi?",
              sentence: 'Самарканд — очень ___ город.',
              translation: 'Samarqand — juda chiroyli shahar.',
              options: ['красивый', 'красивая', 'красивое', 'красивые'],
              correctAnswer: 'красивый',
              explanation: "'Город' erkak jinsida bo'lgani uchun '-ый' qo'shimchali 'красивый' tanlanadi.",
            },
          ],
        },
      }),

      // 5-Bo'lim
      buildCurriculumUnit({
        id: 'ru-u5',
        number: 5,
        stageCode: 'R1',
        title: "O'rin-payt Kelishigi (П.п)",
        description: "Qayerda? savoliga javob berish: В банке, На работе, В Ташкенте.",
        color: 'cyan',
        grammarFocus: 'Qayerda? (В банке, На работе)',
        vocabularySummary: 'Где, В школе, На вокзале, В Ташкенте',
        taskTypesSummary: 'Predloglarni tanlash, Tarjima',
        speechLang: 'ru-RU',
        culturalTip:
          "Yopiq binolar va shaharlar uchun odatda 'в' (в школе, в Ташкенте), ochiq maydonlar va jarayonlar uchun esa 'на' (на работе, на улице, на вокзале) ishlatiladi.",
        grammarRuleTitle: "Предложный падеж (Где? В / На + -е)",
        grammarExplanation:
          "O'zbek tilidagi '-da' o'rin-payt qo'shimchasi rus tilida 'в' yoki 'на' predlogi hamda ot oxiriga '-е' qo'shish orqali yasaladi: Ташкент -> в Ташкенте.",
        examples: [
          { target: 'Я живу в Ташкенте.', uz: 'Men Toshkentda yashayman.' },
          { target: 'Мой брат сейчас на работе.', uz: 'Akam hozir ishda.' },
          { target: 'Дети в школе.', uz: 'Bolalar maktabda.' },
        ],
        keyPhrases: [
          { target: 'Где вы живёте?', uz: 'Qayerda yashaysiz?', phonetic: 'Где вы живёте?' },
          { target: 'На работе', uz: 'Ishda', phonetic: 'На работе' },
          { target: 'На вокзале', uz: 'Vokzalda', phonetic: 'На вокзале' },
        ],
        lesson1: {
          title: 'Qayerda? В va На Predloglari',
          subtitle: '01-dars · Предложный падеж (-е)',
          challenges: [
            {
              type: 'pair_matching',
              prompt: "O'rin-payt birikmalarini juftlang",
              sherikLine: "Qayerda? savoliga javob bo'luvchi so'zlarni ulang:",
              pairs: [
                { id: 'p1', source: 'Qayerda?', target: 'Где' },
                { id: 'p2', source: 'Maktabda', target: 'В школе' },
                { id: 'p3', source: 'Vokzalda', target: 'На вокзале' },
                { id: 'p4', source: 'Toshkentda', target: 'В Ташкенте' },
                { id: 'p5', source: 'Ishda', target: 'На работе' },
              ],
            },
            {
              type: 'fill_in_the_blank',
              prompt: "To'g'ri kelishik shaklini tanlang",
              sherikLine: "'В' predlogidan keyin 'Ташкент' qanday o'zgaradi?",
              sentence: 'Я живу и работаю в ___.',
              translation: 'Men Toshkentda yashayman va ishlayman.',
              options: ['Ташкенте', 'Ташкент', 'Ташкента', 'Ташкенту'],
              correctAnswer: 'Ташкенте',
              explanation: "Предложный падеж (Где?) da ot oxiriga '-е' qo'shiladi: в Ташкенте.",
            },
            {
              type: 'translate_to_target',
              prompt: 'Men Toshkent shahrida yashayman.',
              sherikLine: 'Ruscha gapni yigʻing:',
              correctAnswer: 'Я живу в городе Ташкент',
              alternatives: ['Я живу в Ташкенте'],
              wordBank: ['Я', 'живу', 'в', 'городе', 'Ташкент', 'хлеб', 'вода'],
              explanation: "'Я живу в ...' — Men ...da yashayman.",
            },
          ],
        },
      }),

      // 6-Bo'lim
      buildCurriculumUnit({
        id: 'ru-u6',
        number: 6,
        stageCode: 'R1',
        title: 'Tushum Kelishigi (В.п)',
        description: "Kimni? Nimani? savollari va o'timli fe'llar (Я читаю книгу).",
        color: 'emerald',
        grammarFocus: 'Kimni? Nimani? (Я читаю книгу)',
        vocabularySummary: 'Вижу, Читаю, Хлеб, Машину, Воду',
        taskTypesSummary: "Qo'shimcha qo'yish, Tarjima",
        speechLang: 'ru-RU',
        culturalTip:
          "Ayol jinsidagi '-а' bilan tugagan otlar Tushum kelishigida (Nimani?) '-у' ga aylanadi: книга -> читаю книгу, вода -> пью воду, машина -> вижу машину.",
        grammarRuleTitle: 'Винительный падеж (Кого? Что? -> -а -> -у)',
        grammarExplanation:
          "O'zbek tilidagi '-ni' tushum kelishigi rus tilida ayol jinsidagi otlarda '-а' qo'shimchasining '-у' ga o'zgarishi bilan ifodalanadi.",
        examples: [
          { target: 'Я читаю интересную книгу.', uz: "Men qiziqarli kitobni o'qiyapman." },
          { target: 'Я пью чистую воду.', uz: 'Men toza suvni ichyapman.' },
          { target: 'Он покупает свежий хлеб.', uz: 'U yangi non sotib olyapti.' },
        ],
        keyPhrases: [
          { target: 'Я читаю книгу.', uz: "Kitob o'qiyapman.", phonetic: 'Я читаю книгу' },
          { target: 'Я вижу машину.', uz: "Mashinani ko'ryapman.", phonetic: 'Я вижу машину' },
          { target: 'Пить воду', uz: 'Suv ichmoq', phonetic: 'Пить воду' },
        ],
        lesson1: {
          title: 'Nimani? Винительный Падеж',
          subtitle: '01-dars · Книга -> Книгу',
          challenges: [
            {
              type: 'pair_matching',
              prompt: 'Tushum kelishigi lugʻati',
              sherikLine: "Fe'l va otlarni tarjimasi bilan ulang:",
              pairs: [
                { id: 'p1', source: "Ko'ryapman", target: 'Вижу' },
                { id: 'p2', source: "O'qiyapman", target: 'Читаю' },
                { id: 'p3', source: 'Non', target: 'Хлеб' },
                { id: 'p4', source: 'Mashinani', target: 'Машину' },
                { id: 'p5', source: 'Suvni', target: 'Воду' },
              ],
            },
            {
              type: 'fill_in_the_blank',
              prompt: "'Книга' so'zining Tushum kelishigi shaklini tanlang",
              sherikLine: "'Я читаю' (Nimani o'qiyapman?) dan keyin qaysi shakl keladi?",
              sentence: 'Вечером я читаю интересную ___.',
              translation: "Kechqurun men qiziqarli kitob o'qiyman.",
              options: ['книгу', 'книга', 'книге', 'книги'],
              correctAnswer: 'книгу',
              explanation: "Книга (ayol jinsi) -> Винительный падежда 'книгу' bo'ladi.",
            },
          ],
        },
      }),

      // 7-Bo'lim
      buildCurriculumUnit({
        id: 'ru-u7',
        number: 7,
        stageCode: 'R1',
        title: 'Qaratqich Kelishigi (Р.п)',
        description: "Borlik ('У меня есть...') va yo'qlik ma'nosi ('У меня нет...').",
        color: 'amber',
        grammarFocus: "Yo'qlik ma'nosi (У меня нет...)",
        vocabularySummary: 'Нет времени, Нет денег, У меня есть',
        taskTypesSummary: 'Eshitib terish, Boʻsh joyni toʻldirish',
        speechLang: 'ru-RU',
        culturalTip:
          "Rus tilida 'Menda ... bor' deyish uchun 'У меня есть...', 'Menda ... yo'q' deyish uchun esa 'У меня нет...' + Qaratqich kelishigi ishlatiladi.",
        grammarRuleTitle: 'Родительный падеж: У меня есть vs У меня нет',
        grammarExplanation:
          "'Нет' so'zidan keyin ot har doim Qaratqich kelishigiga o'tadi: время -> нет времени (vaqt yo'q), машина -> нет машины (mashina yo'q).",
        examples: [
          { target: 'У меня есть вопрос.', uz: 'Menda savol bor.' },
          { target: 'Извините, сегодня нет времени.', uz: 'Kechirasiz, bugun vaqt yoʻq.' },
          { target: 'У меня нет наличных денег.', uz: 'Menda naqd pul yoʻq.' },
        ],
        keyPhrases: [
          { target: 'У меня есть...', uz: 'Menda ... bor', phonetic: 'У меня есть' },
          { target: 'Нет времени', uz: 'Vaqt yoʻq', phonetic: 'Нет времени' },
          { target: 'Нет денег', uz: 'Pul yoʻq', phonetic: 'Нет денег' },
        ],
        lesson1: {
          title: 'Menda Bor va Menda Yoʻq',
          subtitle: '01-dars · У меня есть / нет',
          challenges: [
            {
              type: 'pair_matching',
              prompt: 'Iboralarni juftlang',
              sherikLine: "Borlik va yo'qlik iboralarini toping:",
              pairs: [
                { id: 'p1', source: 'Menda bor', target: 'У меня есть' },
                { id: 'p2', source: 'Vaqt yoʻq', target: 'Нет времени' },
                { id: 'p3', source: 'Pul yoʻq', target: 'Нет денег' },
                { id: 'p4', source: 'Savol', target: 'Вопрос' },
                { id: 'p5', source: 'Bugun', target: 'Сегодня' },
              ],
            },
            {
              type: 'fill_in_the_blank',
              prompt: "'Нет' so'zidan keyin to'g'ri shaklni tanlang",
              sherikLine: "'Vaqt yo'q' rus tilida qanday aytiladi?",
              sentence: 'Извините, у меня сегодня нет ___.',
              translation: 'Kechirasiz, bugun menda vaqt yoʻq.',
              options: ['времени', 'время', 'временем', 'времена'],
              correctAnswer: 'времени',
              explanation: "'Нет' dan keyin 'время' so'zi 'нет времени' shakliga o'tadi.",
            },
          ],
        },
      }),

      // 8-Bo'lim
      buildCurriculumUnit({
        id: 'ru-u8',
        number: 8,
        stageCode: 'R1',
        title: "Do'kon va Bozor",
        description: "Narx so'rash, hisob-kitob va xarid (Сколько стоит, Рубль, Сум, Сдача).",
        color: 'rose',
        grammarFocus: 'Narx soʻrash, hisob-kitob',
        vocabularySummary: 'Сколько стоит, Рубль, Сум, Сдача',
        taskTypesSummary: 'Bozor dialogi, Interaktiv xarid',
        speechLang: 'ru-RU',
        culturalTip:
          "Do'konda karta orqali to'lashni so'rash uchun 'Можно оплатить картой?' (Karta bilan to'lasam bo'ladimi?) iborasi juda qo'l keladi.",
        grammarRuleTitle: "'Сколько стоит...?' — Narx-navo",
        grammarExplanation:
          "Birlikdagi narsa uchun 'Сколько стоит этот хлеб?', ko'plikdagi narsalar uchun esa 'Сколько стоят эти яблоки?' deyiladi.",
        examples: [
          { target: 'Скажите, сколько это стоит?', uz: 'Ayting-chi, bu qancha turadi?' },
          { target: 'Вот ваша сдача.', uz: 'Mana sizning qaytimingiz.' },
          { target: 'Это недорого.', uz: 'Bu qimmat emas.' },
        ],
        keyPhrases: [
          { target: 'Сколько это стоит?', uz: 'Bu qancha turadi?', phonetic: 'Сколько это стоит?' },
          { target: 'Ваша сдача', uz: 'Sizning qaytimingiz', phonetic: 'Ваша сдача' },
          { target: 'Оплата картой', uz: 'Karta orqali toʻlov', phonetic: 'Оплата картой' },
        ],
        chestTitle: 'Oloy Bozori Xazinasi',
        chestGems: 50,
        lesson1: {
          title: 'Xarid va Hisob-kitob',
          subtitle: '01-dars · Сколько стоит?',
          challenges: [
            {
              type: 'pair_matching',
              prompt: 'Xarid soʻzlarini juftlang',
              sherikLine: "Do'konda kerakli so'zlarni birlashtiring:",
              pairs: [
                { id: 'p1', source: 'Qancha turadi?', target: 'Сколько стоит' },
                { id: 'p2', source: 'Qaytim (pul)', target: 'Сдача' },
                { id: 'p3', source: 'Soʻm', target: 'Сум' },
                { id: 'p4', source: 'Rubl', target: 'Рубль' },
                { id: 'p5', source: 'Doʻkon', target: 'Магазин' },
              ],
            },
            {
              type: 'translate_to_target',
              prompt: 'Bu non qancha turadi?',
              sherikLine: 'Sotuvchidan non narxini soʻrang:',
              correctAnswer: 'Сколько стоит этот хлеб',
              alternatives: ['Сколько это стоит'],
              wordBank: ['Сколько', 'стоит', 'этот', 'хлеб', 'вода', 'город'],
              explanation: "'Сколько стоит этот хлеб?' — Bu non qancha turadi?",
            },
          ],
        },
      }),

      // 9-Bo'lim
      buildCurriculumUnit({
        id: 'ru-u9',
        number: 9,
        stageCode: 'R1',
        title: 'Transport va Metro',
        description: "Yo'nalish so'rash, bekatlar va harakat (Метро, Автобус, Остановка, Налево).",
        color: 'cyan',
        grammarFocus: 'Yoʻnalish soʻrash, stansiyalar',
        vocabularySummary: 'Метро, Автобус, Остановка, Налево',
        taskTypesSummary: "Xarita bo'yicha yo'l topish",
        speechLang: 'ru-RU',
        culturalTip:
          "Transportda tushadigan bekatingizni oldindan bilish uchun 'Вы выходите на следующей остановке?' (Keyingi bekatda tushasizmi?) deb so'rash odatiy.",
        grammarRuleTitle: 'Yoʻnalish ravishlari: Прямо, Налево, Направо',
        grammarExplanation:
          "Qayerga? (Куда?) savoliga javob berishda: идите прямо (to'g'riga yuring), поверните налево (chapga buriling), направо (o'ngga).",
        examples: [
          { target: 'Где ближайшая станция метро?', uz: 'Eng yaqin metro bekati qayerda?' },
          { target: 'Идите прямо, потом налево.', uz: "To'g'riga yuring, keyin chapga." },
          { target: 'Остановка автобуса', uz: 'Avtobus bekati' },
        ],
        keyPhrases: [
          { target: 'Станция метро', uz: 'Metro bekati', phonetic: 'Станция метро' },
          { target: 'Прямо и налево', uz: "To'g'riga va chapga", phonetic: 'Прямо и налево' },
          { target: 'Следующая остановка', uz: 'Keyingi bekat', phonetic: 'Следующая остановка' },
        ],
        lesson1: {
          title: 'Metro va Yoʻnalishlar',
          subtitle: '01-dars · Налево, Направо, Прямо',
          challenges: [
            {
              type: 'pair_matching',
              prompt: 'Transport va yoʻnalishlarni ulang',
              sherikLine: "Yo'l topish so'zlarini juftlang:",
              pairs: [
                { id: 'p1', source: 'Metro', target: 'Метро' },
                { id: 'p2', source: 'Avtobus', target: 'Автобус' },
                { id: 'p3', source: 'Bekat', target: 'Остановка' },
                { id: 'p4', source: 'Chapga', target: 'Налево' },
                { id: 'p5', source: "O'ngga", target: 'Направо' },
              ],
            },
            {
              type: 'fill_in_the_blank',
              prompt: 'Yoʻnalish jumlasini toʻldiring',
              sherikLine: "'Avtobus bekati' rus tilida qanday aytiladi?",
              sentence: 'Подскажите, где здесь ___ автобуса?',
              translation: 'Ayting-chi, bu yerda avtobus bekati qayerda?',
              options: ['остановка', 'метро', 'работа', 'сдача'],
              correctAnswer: 'остановка',
              explanation: "'Остановка автобуса' — avtobus bekati.",
            },
          ],
        },
      }),

      // 10-Bo'lim (Boshlang'ich Sertifikat)
      buildCurriculumUnit({
        id: 'ru-u10',
        number: 10,
        stageCode: 'R1',
        title: "Boshlang'ich Sertifikat",
        description: "1-bosqich yakuniy testi va 400 ta asosiy so'z bo'yicha chekpoint sinovi.",
        color: 'emerald',
        grammarFocus: '1-bosqich yakuniy testi',
        vocabularySummary: "400 ta so'z",
        taskTypesSummary: 'Chekpoint sinovi',
        speechLang: 'ru-RU',
        isCheckpoint: true,
        culturalTip:
          "Tabriklaymiz! Rus tilining 1-bosqichini tamomlab, siz kundalik muloqot, jins kategoriyasi va asosiy 3 ta kelishikni (И.п, П.п, В.п, Р.п) muvaffaqiyatli egalladingiz.",
        grammarRuleTitle: '1-Bosqich Yakuniy Grammatik Tekshiruv',
        grammarExplanation:
          "Jins moslashuvi (мой/моя), o'rin-payt (в Ташкенте), tushum (читаю книгу) va qaratqich (нет времени) qoidalarini amalda qo'llash.",
        examples: [
          { target: 'Я живу в красивом городе.', uz: 'Men chiroyli shaharda yashayman.' },
          { target: 'Мой брат работает инженером.', uz: 'Mening akam muhandis boʻlib ishlaydi.' },
          { target: 'Я хорошо говорю по-русски.', uz: 'Men rus tilida yaxshi gapiraman.' },
        ],
        keyPhrases: [
          { target: 'Я говорю по-русски.', uz: 'Men ruscha gapiraman.', phonetic: 'Я говорю по-русски' },
          { target: 'Большое спасибо за помощь!', uz: 'Yordamingiz uchun katta rahmat!', phonetic: 'Большое спасибо за помощь' },
        ],
        chestTitle: 'Rus Tili 1-Bosqich Sertifikat Sandigʻi',
        chestGems: 90,
        lesson1: {
          title: 'Rus Tili Chekpoint Imtihoni',
          subtitle: 'Checkpoint · 400 ta soʻz sinovi',
          challenges: [
            {
              type: 'fill_in_the_blank',
              prompt: 'Chekpoint 1/3: Kelishikni toʻgʻri tanlang',
              sherikLine: "'Я читаю' fe'lidan keyin qaysi shakl keladi?",
              sentence: 'Каждый день я читаю новую ___.',
              translation: "Men har kuni yangi kitob o'qiyman.",
              options: ['книгу', 'книга', 'книге', 'книгой'],
              correctAnswer: 'книгу',
              explanation: "Винительный падеж (Nimani?): новую книгу.",
            },
            {
              type: 'translate_to_target',
              prompt: 'Men Toshkent shahrida yashayman.',
              sherikLine: 'Chekpoint 2/3: Jumlani rus tilida yigʻing:',
              correctAnswer: 'Я живу в городе Ташкент',
              alternatives: ['Я живу в Ташкенте'],
              wordBank: ['Я', 'живу', 'в', 'городе', 'Ташкент', 'книгу', 'метро'],
              explanation: "'Я живу в городе Ташкент' — Men Toshkent shahrida yashayman.",
            },
            {
              type: 'speak',
              prompt: 'Я хорошо говорю по-русски',
              translation: 'Men rus tilida yaxshi gapiraman',
              phonetic: 'Я хорошо говорю по-русски',
              sherikLine: 'Chekpoint 3/3: Yakuniy jumlani ovoz chiqarib ayting:',
              correctAnswer: 'Я хорошо говорю по-русски',
            },
          ],
        },
      }),
    ],
  },

  // ============================================================================
  // 3. KOREYS TILI (KOREAN / EPS-TOPIK) — 10 UNITS + 3-STAGE ROADMAP
  // ============================================================================
  {
    id: 'ko',
    code: 'KO',
    name: 'Koreys tili',
    nativeName: '한국어 (EPS-TOPIK)',
    badge: 'Hangul & EPS-TOPIK',
    speechLang: 'ko-KR',
    learnersCount: '74,900',
    accent: 'rose',
    methodology:
      "O'zbek va koreys tillarining Oltoy tillari oilasiga mansubligi va bir xil SOV gap qurilishidan foydalanib, Hangul va EPS-TOPIK imtihoniga tezlashtirilgan tayyorlov.",
    comparativeTitle: "Nega o'zbeklar koreys tilini oson o'rganadi?",
    comparativePoints: [
      {
        code: 'ALTAIC FAMILY',
        title: 'Oltoy tillari oilasi (Agglutinative)',
        detail:
          "O'zbek va koreys tillari agglyutinativ (so'z o'zagiga qo'shimchalar ketma-ket ulanadigan) tillar oilasiga kiradi.",
      },
      {
        code: 'SOV = SOV',
        title: '100% Bir xil gap tartibi (Ega + Toʻldiruvchi + Kesim)',
        detail:
          'O\'zbekcha: "Men (E) maktabga (T) boraman (K)" = Koreyscha: "나는 (E) 학교에 (T) 갑니다 (K)". So\'z o\'rni umuman almashmaydi!',
      },
      {
        code: '-DA / -GA / -NI',
        title: "Bir xil mantiqdagi qo'shimchalar",
        detail:
          "O'zbekcha kelishik qo'shimchalari koreys tilida ham xuddi shunday so'z oxiriga qo'shiladi: -ga = 에, -da = 에서, -ni = 을/를.",
      },
    ],
    stages: [
      {
        id: 'ko-k1',
        code: 'K1',
        step: '1-Bosqich',
        title: 'Hangul Alifbosi',
        stats: "4 Bo'lim · Unli, Undosh, Batchim",
        active: true,
      },
      {
        id: 'ko-k2',
        code: 'K2',
        step: '2-Bosqich',
        title: 'Asosiy Soʻzlashuv & Odob',
        stats: "10 Bo'lim · SOV Grammatika",
        active: true,
      },
      {
        id: 'ko-k3',
        code: 'K3',
        step: '3-Bosqich',
        title: "EPS-TOPIK Ish Lug'ati",
        stats: 'Ishlab chiqarish & Xavfsizlik',
        active: true,
      },
    ],
    units: [
      // 1-Bo'lim
      buildCurriculumUnit({
        id: 'ko-u1',
        number: 1,
        stageCode: 'K1',
        title: 'Hangul Alifbosi (Unlilar)',
        description: "Asosiy koreys unlilari (ㅏ, ㅓ, ㅗ, ㅜ, ㅡ, ㅣ) va ilk bo'g'inlar.",
        color: 'rose',
        grammarFocus: 'Asosiy unlilar (ㅏ, ㅓ, ㅗ, ㅜ, ㅡ, ㅣ)',
        vocabularySummary: '아이 (bola), 오이 (bodring), 우유 (sut)',
        taskTypesSummary: 'Tovush eshitish, Yozish mashqi',
        speechLang: 'ko-KR',
        culturalTip:
          "Hangul alifbosi 1443-yilda Qirol Sejong tomonidan xalq oson o'qib-yozishi uchun ilmiy asosda yaratilgan. Unli harf boshida tovushsiz 'ㅇ' doirachasi yoziladi.",
        grammarRuleTitle: '6 ta Asosiy Unli va Boʻgʻin Yasalishi',
        grammarExplanation:
          "아 (a), 어 (eo), 오 (o), 우 (u), 으 (eu), 이 (i). Ularning birikishidan oddiy so'zlar hosil bo'ladi: 아이 (a-i = bola), 우유 (u-yu = sut).",
        examples: [
          { target: '아이 (a-i)', uz: 'Bola' },
          { target: '오이 (o-i)', uz: 'Bodring' },
          { target: '우유 (u-yu)', uz: 'Sut' },
        ],
        keyPhrases: [
          { target: '아이', uz: 'Bola', phonetic: 'А-и (ai)' },
          { target: '오이', uz: 'Bodring', phonetic: 'О-и (oi)' },
          { target: '우유', uz: 'Sut', phonetic: 'У-ю (uyu)' },
        ],
        lesson1: {
          title: 'Hangul Unlilari va Ilk Soʻzlar',
          subtitle: '01-dars · ㅏ, ㅓ, ㅗ, ㅜ, ㅡ, ㅣ',
          challenges: [
            {
              type: 'pair_matching',
              prompt: 'Hangul unlilaridan tuzilgan soʻzlarni juftlang',
              sherikLine: "Koreyscha so'zlarni o'qib, ma'nosini toping:",
              pairs: [
                { id: 'p1', source: 'Bola (a-i)', target: '아이' },
                { id: 'p2', source: 'Bodring (o-i)', target: '오이' },
                { id: 'p3', source: 'Sut (u-yu)', target: '우유' },
                { id: 'p4', source: 'Tish / Ikki (i)', target: '이' },
                { id: 'p5', source: 'Besh (o)', target: '오' },
              ],
            },
            {
              type: 'fill_in_the_blank',
              prompt: "'Sut' so'zini hosil qiluvchi bo'g'inni tanlang",
              sherikLine: "'우유' (u-yu) so'zining ikkinchi bo'g'ini qaysi?",
              sentence: '우___ (Sut — u-yu)',
              translation: 'Sut (우유)',
              options: ['유', '이', '아', '오'],
              correctAnswer: '유',
              explanation: "우 (u) + 유 (yu) = 우유 (sut).",
            },
          ],
        },
      }),

      // 2-Bo'lim
      buildCurriculumUnit({
        id: 'ko-u2',
        number: 2,
        stageCode: 'K1',
        title: 'Hangul Alifbosi (Undoshlar)',
        description: 'Asosiy undosh harflar (ㄱ, ㄴ, ㄷ, ㄹ, ㅁ, ㅂ, ㅅ) va kundalik buyumlar.',
        color: 'amber',
        grammarFocus: 'Asosiy undoshlar (ㄱ, ㄴ, ㄷ, ㄹ, ㅁ...)',
        vocabularySummary: '가방 (sumka), 나무 (daraxt), 모자 (shlyapa)',
        taskTypesSummary: 'Juftlash, Eshitib topish',
        speechLang: 'ko-KR',
        culturalTip:
          "Koreys undosh harflarining shakli ularni talaffuz qilganda til va lablarning qanday holatda turishini tasvirlaydi!",
        grammarRuleTitle: 'Undosh + Unli (CV) Boʻgʻin Qolipi',
        grammarExplanation:
          "ㄱ (g/k) + ㅏ (a) = 가 (ga). ㄴ (n) + ㅏ (a) = 나 (na). ㅁ (m) + ㅗ (o) = 모 (mo).",
        examples: [
          { target: '가방 (ga-bang)', uz: 'Sumka' },
          { target: '나무 (na-mu)', uz: 'Daraxt' },
          { target: '모자 (mo-ja)', uz: 'Bosh kiyim / Shlyapa' },
        ],
        keyPhrases: [
          { target: '가방', uz: 'Sumka', phonetic: 'Ка-банг (gabang)' },
          { target: '나무', uz: 'Daraxt', phonetic: 'На-му (namu)' },
          { target: '모자', uz: 'Shlyapa', phonetic: 'Мо-джа (moja)' },
        ],
        lesson1: {
          title: 'Asosiy Undoshlar va Buyumlar',
          subtitle: '01-dars · 가방, 나무, 모자',
          challenges: [
            {
              type: 'pair_matching',
              prompt: 'Koreyscha soʻzlarni juftlang',
              sherikLine: "Undosh va unlilardan yasalgan so'zlarni ulang:",
              pairs: [
                { id: 'p1', source: 'Sumka', target: '가방' },
                { id: 'p2', source: 'Daraxt', target: '나무' },
                { id: 'p3', source: 'Shlyapa', target: '모자' },
                { id: 'p4', source: 'Dengiz', target: '바다' },
                { id: 'p5', source: 'Oyoq kiyim', target: '구두' },
              ],
            },
            {
              type: 'listen_and_tap',
              prompt: '가방 나무 모자',
              sherikLine: 'Tinglang va uchta soʻzni ketma-ket tering:',
              correctAnswer: '가방 나무 모자',
              alternatives: [],
              wordBank: ['가방', '나무', '모자', '우유', '오이'],
              translationHint: 'Sumka, daraxt, shlyapa',
            },
          ],
        },
      }),

      // 3-Bo'lim
      buildCurriculumUnit({
        id: 'ko-u3',
        number: 3,
        stageCode: 'K1',
        title: 'Murakkab Harflar & Batchim',
        description: "Qo'sh undoshlar va bo'g'in ostidagi undosh — Batchim (받침) o'qish qoidalari.",
        color: 'cyan',
        grammarFocus: "Qo'sh undoshlar va ostki bo'g'in (받침)",
        vocabularySummary: '한국 (Koreya), 사람 (odam), 밥 (guruch/ovqat)',
        taskTypesSummary: "Batchim o'qish qoidalari",
        speechLang: 'ko-KR',
        culturalTip:
          "Koreys tilida '밥' (bap) so'zi ham pishirilgan guruchni, ham umuman ovqatni anglatadi. Koreyslar uchrashganda '밥 먹었어요?' (Ovqatlandingizmi?) deb hol-ahvol so'rashadi.",
        grammarRuleTitle: 'Batchim (받침) — Boʻgʻin ostida keluvchi undosh',
        grammarExplanation:
          "Bo'g'in uchta harfdan iborat bo'lsa, uchinchi undosh pastga yoziladi: 한 (ㅎ+ㅏ+ㄴ = han) + 국 (ㄱ+ㅜ+ㄱ = guk) = 한국 (Hanguk — Koreya).",
        examples: [
          { target: '한국 (Han-guk)', uz: 'Koreya' },
          { target: '사람 (sa-ram)', uz: 'Odam / Inson' },
          { target: '밥 (bap)', uz: 'Ovqat / Guruch' },
        ],
        keyPhrases: [
          { target: '한국 사람', uz: 'Koreyalik odam', phonetic: 'Хан-гук са-рам' },
          { target: '우즈베키스탄 사람', uz: "O'zbekistonlik inson", phonetic: 'У-джы-бе-ки-сы-тан са-рам' },
          { target: '물과 밥', uz: 'Suv va ovqat', phonetic: 'Мул-гуа пап' },
        ],
        chestTitle: 'Qirol Sejong Hangul Xazinasi',
        chestGems: 50,
        lesson1: {
          title: 'Batchim va Millat Nomlari',
          subtitle: '01-dars · 한국, 사람, 밥',
          challenges: [
            {
              type: 'pair_matching',
              prompt: 'Batchimli soʻzlarni juftlang',
              sherikLine: "Pastki undoshli koreys so'zlarini toping:",
              pairs: [
                { id: 'p1', source: 'Koreya', target: '한국' },
                { id: 'p2', source: 'Odam / Inson', target: '사람' },
                { id: 'p3', source: 'Ovqat / Guruch', target: '밥' },
                { id: 'p4', source: 'Suv', target: '물' },
                { id: 'p5', source: "Do'st", target: '친구' },
              ],
            },
            {
              type: 'fill_in_the_blank',
              prompt: "'Koreyalik inson' birikmasini to'ldiring",
              sherikLine: "'Inson / odam' koreys tilida qanday aytiladi?",
              sentence: '저는 한국 ___입니다.',
              translation: 'Men koreyalik insonman.',
              options: ['사람', '가방', '우유', '나무'],
              correctAnswer: '사람',
              explanation: "'한국 사람' — Koreya odami (koreyalik).",
            },
          ],
        },
      }),

      // 4-Bo'lim
      buildCurriculumUnit({
        id: 'ko-u4',
        number: 4,
        stageCode: 'K2',
        title: 'Tanishtiruv va Hurmat',
        description: "Rasmiy xushmuomala uslub (-입니다 / -입니까?), salomlashuv va minnatdorchilik.",
        color: 'emerald',
        grammarFocus: '-입니다 / -입니까? (Rasmiy xushmuomala)',
        vocabularySummary: '안녕하세요, 저는 ... 입니다, 감사합니다',
        taskTypesSummary: "So'z terish, Mikrofon talaffuzi",
        speechLang: 'ko-KR',
        culturalTip:
          "Koreyada ish joyida va EPS-TOPIK imtihonida eng yuqori rasmiy hurmat shakli — '-입니다' (darak) va '-입니까?' (so'roq) qo'llanadi.",
        grammarRuleTitle: '저는 [Ot]입니다 — Men ...man',
        grammarExplanation:
          "O'zbek tilidagi 'Men talabaman' gapining koreyscha qolipi: 저는 (Men) + 학생 (talaba) + 입니다 (-man).",
        examples: [
          { target: '안녕하세요! 저는 학생입니다.', uz: 'Assalomu alaykum! Men talabaman.' },
          { target: '감사합니다!', uz: 'Katta rahmat!' },
          { target: '만나서 반갑습니다.', uz: 'Tanishganimdan xursandman.' },
        ],
        keyPhrases: [
          { target: '안녕하세요', uz: 'Assalomu alaykum', phonetic: 'Аннёнг-хасеё' },
          { target: '감사합니다', uz: 'Katta rahmat', phonetic: 'Камса-хамнида' },
          { target: '저는 학생입니다', uz: 'Men talabaman', phonetic: 'Чо-нын хак-сэнг-имнида' },
        ],
        lesson1: {
          title: 'Rasmiy Salomlashuv va -입니다',
          subtitle: '01-dars · 안녕하세요 & 입니다',
          challenges: [
            {
              type: 'pair_matching',
              prompt: 'Rasmiy muloqot iboralari',
              sherikLine: 'Koreyscha salomlashuv iboralarini juftlang:',
              pairs: [
                { id: 'p1', source: 'Assalomu alaykum', target: '안녕하세요' },
                { id: 'p2', source: 'Rahmat', target: '감사합니다' },
                { id: 'p3', source: 'Men (hurmat)', target: '저는' },
                { id: 'p4', source: 'Talaba', target: '학생' },
                { id: 'p5', source: 'Oʻqituvchi', target: '선생님' },
              ],
            },
            {
              type: 'translate_to_target',
              prompt: 'Salom, men talabaman.',
              sherikLine: "Xuddi o'zbek tili (SOV) tartibida koreyscha gap tuzing:",
              correctAnswer: '안녕하세요 저는 학생입니다',
              alternatives: ['안녕하세요 저는 학생이에요'],
              wordBank: ['안녕하세요', '저는', '학생입니다', '감사합니다', '물'],
              explanation: "안녕하세요 (Salom) + 저는 (men) + 학생입니다 (talabaman).",
            },
            {
              type: 'speak',
              prompt: '안녕하세요 감사합니다',
              translation: 'Assalomu alaykum, rahmat',
              phonetic: 'Аннёнг-хасеё камса-хамнида',
              sherikLine: 'Koreyscha salom va minnatdorchilikni talaffuz qiling:',
              correctAnswer: '안녕하세요 감사합니다',
            },
          ],
        },
      }),

      // 5-Bo'lim
      buildCurriculumUnit({
        id: 'ko-u5',
        number: 5,
        stageCode: 'K2',
        title: "O'rin-joy Qo'shimchalari",
        description: "O'zbekcha '-ga' va '-da' qo'shimchalarining koreyscha muqobillari: -에 va -에서.",
        color: 'rose',
        grammarFocus: "Qo'shimchalar: -에 / -에서 (o'zb: -ga, -da)",
        vocabularySummary: '학교 (maktab), 회사 (kompaniya), 병원 (shifoxona)',
        taskTypesSummary: 'Grammatik zanjir, Boʻsh joyni toʻldirish',
        speechLang: 'ko-KR',
        culturalTip:
          "Koreys tilida qo'shimchalar xuddi o'zbek tilidek otning orqasidan qo'shib yoziladi: 학교 (maktab) + 에 (-ga) = 학교에 (maktabga)!",
        grammarRuleTitle: '-에 (-ga / -da) va -에서 (-da harakat bajarish)',
        grammarExplanation:
          "Yo'nalish (-ga) uchun '-에' (회사에 갑니다 — kompaniyaga boraman), biror joyda faol harakat bajarish (-da) uchun esa '-에서' (회사에서 일합니다 — kompaniyada ishlayman) qo'llanadi.",
        examples: [
          { target: '저는 학교에 갑니다.', uz: 'Men maktabga boraman.' },
          { target: '형은 회사에서 일합니다.', uz: 'Akam kompaniyada ishlaydi.' },
          { target: '병원에 있어요.', uz: 'Shifoxonadaman.' },
        ],
        keyPhrases: [
          { target: '학교에 갑니다', uz: 'Maktabga boraman', phonetic: 'Хак-кё-э камнида' },
          { target: '회사에서', uz: 'Kompaniyada / korxonada', phonetic: 'Хве-са-эсо' },
          { target: '병원', uz: 'Shifoxona', phonetic: 'Пёнг-вон' },
        ],
        lesson1: {
          title: 'Joy Otlariga -에 va -에서 Ulash',
          subtitle: '01-dars · 학교에, 회사에서',
          challenges: [
            {
              type: 'pair_matching',
              prompt: 'Muassasa va qoʻshimchalarni juftlang',
              sherikLine: "Koreyscha joy nomlarini o'zbekchasi bilan ulang:",
              pairs: [
                { id: 'p1', source: 'Maktab', target: '학교' },
                { id: 'p2', source: 'Kompaniya / Zavod', target: '회사' },
                { id: 'p3', source: 'Shifoxona', target: '병원' },
                { id: 'p4', source: 'Maktabga (-ga)', target: '학교에' },
                { id: 'p5', source: 'Kompaniyada (-da)', target: '회사에서' },
              ],
            },
            {
              type: 'fill_in_the_blank',
              prompt: "'Maktabga' ma'nosini beruvchi qo'shimchani tanlang",
              sherikLine: "O'zbekcha '-ga' qo'shimchasi koreys tilida qaysi?",
              sentence: '저는 ___ 갑니다. (Men maktabga boraman)',
              translation: 'Men maktabga boraman.',
              options: ['학교에', '학교를', '학교은', '가방'],
              correctAnswer: '학교에',
              explanation: "학교 (maktab) + 에 (-ga) = 학교에 (maktabga).",
            },
          ],
        },
      }),

      // 6-Bo'lim
      buildCurriculumUnit({
        id: 'ko-u6',
        number: 6,
        stageCode: 'K2',
        title: "Harakat Fe'llari",
        description: "Kundalik fe'llar va hozirgi zamon xushmuomala shakli (-아/어요).",
        color: 'amber',
        grammarFocus: "Fe'l zamoni: -아/어요 (Hozirgi zamon)",
        vocabularySummary: '가다 (bormoq), 먹다 (yemoq), 일하다 (ishlamoq)',
        taskTypesSummary: "Fe'llarni tuslash, Tarjima",
        speechLang: 'ko-KR',
        culturalTip:
          "Lug'atda barcha koreys fe'llari '-다' (-moq) bilan tugaydi: 가다 (bormoq), 먹다 (yemoq). Gapda esa '-다' olib tashlanib, '-아요 / -어요' qo'shiladi.",
        grammarRuleTitle: 'Hozirgi zamon: 가요, 먹어요, 일해요',
        grammarExplanation:
          "가다 -> 가요 (boraman), 먹다 -> 먹어요 (yeyman), 일하다 -> 일해요 (ishlayman), 마시다 -> 마셔요 (ichaman).",
        examples: [
          { target: '저는 밥을 먹어요.', uz: 'Men ovqat yeyman.' },
          { target: '물을 마셔요.', uz: 'Suv ichaman.' },
          { target: '공장에서 일해요.', uz: 'Zavodda ishlayman.' },
        ],
        keyPhrases: [
          { target: '가요', uz: 'Boraman / boradi', phonetic: 'Ка-ё (gayo)' },
          { target: '먹어요', uz: 'Yeyman / yeydi', phonetic: 'Мо-го-ё (meogeoyo)' },
          { target: '일해요', uz: 'Ishlayman', phonetic: 'Иль-хэ-ё (ilhaeyo)' },
        ],
        lesson1: {
          title: 'Harakat Feʼllarini Tuslash',
          subtitle: '01-dars · 가다, 먹다, 일하다',
          challenges: [
            {
              type: 'pair_matching',
              prompt: 'Koreys feʼllarini juftlang',
              sherikLine: "Harakat fe'llarini o'zbekcha tarjimasi bilan ulang:",
              pairs: [
                { id: 'p1', source: 'Bormoq', target: '가다' },
                { id: 'p2', source: 'Yemoq', target: '먹다' },
                { id: 'p3', source: 'Ishlamoq', target: '일하다' },
                { id: 'p4', source: 'Ichmoq', target: '마시다' },
                { id: 'p5', source: 'Ishlayman (hozirgi)', target: '일해요' },
              ],
            },
            {
              type: 'translate_to_target',
              prompt: 'Men suv ichaman.',
              sherikLine: 'Men (저는) + suvni (물을) + ichaman (마셔요) tartibida yigʻing:',
              correctAnswer: '저는 물을 마셔요',
              alternatives: ['물을 마셔요'],
              wordBank: ['저는', '물을', '마셔요', '학교에', '가방'],
              explanation: "저는 (Men) + 물을 (suvni) + 마셔요 (ichaman).",
            },
          ],
        },
      }),

      // 7-Bo'lim
      buildCurriculumUnit({
        id: 'ko-u7',
        number: 7,
        stageCode: 'K3',
        title: 'EPS-TOPIK: Ishxona jihozlari',
        description: "Koreyadagi ishlab chiqarish korxonalarida ish qurollari va mehnat xavfsizligi.",
        color: 'cyan',
        grammarFocus: 'Ish qurollari va xavfsizlik',
        vocabularySummary: "망치 (bolg'a), 드라이버 (otvyortka), 안전모 (kaska)",
        taskTypesSummary: 'Ish qurollarini tanish, EPS-TOPIK mashqi',
        speechLang: 'ko-KR',
        culturalTip:
          "EPS-TOPIK imtihonida eng ko'p savollar zavodda xavfsizlik qoidalari (안전 — xavfsizlik) va asbob-uskunalar nomlaridan tushadi.",
        grammarRuleTitle: '-을/를 착용하세요 — Himoya vositasini taqing!',
        grammarExplanation:
          "안전모 (himoya kaskasi), 안전화 (himoya poyabzali), 보안경 (himoya ko'zoynagi) so'zlari bilan '착용하세요' (taqing/kiying) buyruq fe'li keladi.",
        examples: [
          { target: '안전모를 착용하세요.', uz: 'Himoya kaskasini kiying.' },
          { target: '망치와 드라이버를 주세요.', uz: "Bolg'a va otvyortkani bering." },
          { target: '공장이 안전해요.', uz: 'Zavod xavfsiz.' },
        ],
        keyPhrases: [
          { target: '안전모', uz: 'Himoya kaskasi', phonetic: 'Ан-джон-мо' },
          { target: '망치', uz: "Bolg'a", phonetic: 'Манг-чи' },
          { target: '드라이버', uz: 'Buragich (Otvyortka)', phonetic: 'Ды-ра-и-бо' },
        ],
        chestTitle: 'Seul EPS-TOPIK Xazinasi',
        chestGems: 55,
        lesson1: {
          title: 'Zavod Asboblari va Xavfsizlik',
          subtitle: '01-dars · 망치, 드라이버, 안전모',
          challenges: [
            {
              type: 'pair_matching',
              prompt: 'EPS-TOPIK ish qurollarini juftlang',
              sherikLine: 'Imtihonda tushadigan asosiy uskunalarni toping:',
              pairs: [
                { id: 'p1', source: "Bolg'a", target: '망치' },
                { id: 'p2', source: 'Otvyortka', target: '드라이버' },
                { id: 'p3', source: 'Himoya kaskasi', target: '안전모' },
                { id: 'p4', source: 'Himoya qoʻlqopi', target: '안전장갑' },
                { id: 'p5', source: 'Zavod / Sex', target: '공장' },
              ],
            },
            {
              type: 'fill_in_the_blank',
              prompt: 'Xavfsizlik qoidasini toʻldiring',
              sherikLine: "Boshni himoya qilish uchun zavodda nima kiyiladi?",
              sentence: '작업장에서는 꼭 ___를 착용하세요.',
              translation: 'Ish joyida albatta himoya kaskasini kiying.',
              options: ['안전모', '망치', '우유', '오이'],
              correctAnswer: '안전모',
              explanation: "'안전모' (anjeonmo) — mehnat xavfsizligi kaskasi.",
            },
          ],
        },
      }),

      // 8-Bo'lim
      buildCurriculumUnit({
        id: 'ko-u8',
        number: 8,
        stageCode: 'K3',
        title: 'Koreys Sanogʻi va Narxlar',
        description: "Sino-koreys (일, 이, 삼) va sof koreys (하나, 둘, 셋) raqamlari hamda 원 (von).",
        color: 'emerald',
        grammarFocus: 'Sino-koreys va sof koreys raqamlari',
        vocabularySummary: '일, 이, 삼... / 하나, 둘, 셋... 원 (von)',
        taskTypesSummary: 'Narx hisoblash, Xarid',
        speechLang: 'ko-KR',
        culturalTip:
          "Koreys tilida 2 xil sanoq tizimi bor: pul, sana va daqiqalar uchun Sino-koreys (일, 이, 삼), buyumlar soni (dona) va yoshni aytish uchun esa Sof koreys (하나, 둘, 셋) ishlatiladi.",
        grammarRuleTitle: '얼마예요? (Qancha turadi?) va 원 (Von)',
        grammarExplanation:
          "1000 von — 천 원 (cheon won), 10 000 von — 만 원 (man won). '얼마예요?' — Narxi qancha?",
        examples: [
          { target: '이거 얼마예요?', uz: 'Bu qancha turadi?' },
          { target: '천 원입니다.', uz: 'Ming von turadi.' },
          { target: '커피 두 잔 주세요.', uz: 'Ikki finjon qahva bering.' },
        ],
        keyPhrases: [
          { target: '얼마예요?', uz: 'Qancha turadi?', phonetic: 'Оль-ма-йе-ё?' },
          { target: '일, 이, 삼', uz: '1, 2, 3 (Sino-koreys)', phonetic: 'Иль, и, сам' },
          { target: '하나, 둘, 셋', uz: '1, 2, 3 (Sof koreys)', phonetic: 'Ха-на, туль, сет' },
        ],
        lesson1: {
          title: 'Ikki Xil Raqamlar va Von',
          subtitle: '01-dars · 일/이/삼 & 하나/둘/셋',
          challenges: [
            {
              type: 'pair_matching',
              prompt: 'Koreys raqamlari va pul birligini ulang',
              sherikLine: "Sanoq so'zlarini to'g'ri juftlang:",
              pairs: [
                { id: 'p1', source: 'Bir (Sino-koreys)', target: '일' },
                { id: 'p2', source: 'Ikki (Sino-koreys)', target: '이' },
                { id: 'p3', source: 'Birta (Sof koreys)', target: '하나' },
                { id: 'p4', source: 'Ikkita (Sof koreys)', target: '둘' },
                { id: 'p5', source: 'Koreys pul birligi (Von)', target: '원' },
              ],
            },
            {
              type: 'fill_in_the_blank',
              prompt: 'Doʻkonda narx soʻrash savolini tanlang',
              sherikLine: "'Qancha turadi?' koreys tilida qanday bo'ladi?",
              sentence: '사과 한 개에 ___?',
              translation: 'Bitta olma qancha turadi?',
              options: ['얼마예요', '누구예요', '어디예요', '언제예요'],
              correctAnswer: '얼마예요',
              explanation: "'얼마예요?' (eolmayeyo?) — Qancha turadi?",
            },
          ],
        },
      }),

      // 9-Bo'lim
      buildCurriculumUnit({
        id: 'ko-u9',
        number: 9,
        stageCode: 'K3',
        title: 'Koreyada Kundalik Hayot',
        description: "Transport, jamoat joylari, oshxona va dorixona (지하철, 식당, 약국).",
        color: 'amber',
        grammarFocus: 'Yoʻl harakati, doʻkon, transport',
        vocabularySummary: '지하철 (metro), 식당 (oshxona), 약국 (dorixona)',
        taskTypesSummary: 'Dialogli hikoyalar, Eshitish',
        speechLang: 'ko-KR',
        culturalTip:
          "Koreyada barcha avtobus va metrolarda yagona T-money transport kartasi ishlatiladi va boshqa transportga o'tganda chegirma beriladi.",
        grammarRuleTitle: '어디에 있어요? — Qayerda joylashgan?',
        grammarExplanation:
          "Biror joy manzilini so'rashda '[Joy nomi] 어디에 있어요?' (Qayerda joylashgan?) qolipi ishlatiladi.",
        examples: [
          { target: '지하철역이 어디에 있어요?', uz: 'Metro bekati qayerda joylashgan?' },
          { target: '식당에서 밥을 먹어요.', uz: 'Oshxonada ovqat yeyman.' },
          { target: '약국에서 약을 사요.', uz: 'Dorixonadan dori sotib olaman.' },
        ],
        keyPhrases: [
          { target: '지하철', uz: 'Metro', phonetic: 'Чи-ха-чоль' },
          { target: '식당', uz: 'Oshxona / Restoran', phonetic: 'Шик-танг' },
          { target: '약국', uz: 'Dorixona', phonetic: 'Як-кук' },
        ],
        lesson1: {
          title: 'Metro, Oshxona va Dorixona',
          subtitle: '01-dars · 지하철, 식당, 약국',
          challenges: [
            {
              type: 'pair_matching',
              prompt: 'Shahar maskanlarini juftlang',
              sherikLine: "Koreyadagi kundalik joy nomlarini toping:",
              pairs: [
                { id: 'p1', source: 'Metro', target: '지하철' },
                { id: 'p2', source: 'Oshxona / Kafe', target: '식당' },
                { id: 'p3', source: 'Dorixona', target: '약국' },
                { id: 'p4', source: 'Bank', target: '은행' },
                { id: 'p5', source: 'Qayerda?', target: '어디' },
              ],
            },
            {
              type: 'translate_to_source',
              prompt: '물 주세요 감사합니다',
              sherikLine: "Oshxonada eng ko'p ishlatiladigan iborani tarjima qiling:",
              correctAnswer: 'Suv bering rahmat',
              alternatives: ['Suv bering iltimos rahmat'],
              wordBank: ['Suv', 'bering', 'rahmat', 'metro', 'kitob'],
              explanation: "'물 주세요' (Suv bering) + '감사합니다' (rahmat).",
            },
          ],
        },
      }),

      // 10-Bo'lim (EPS-TOPIK Mock Exam)
      buildCurriculumUnit({
        id: 'ko-u10',
        number: 10,
        stageCode: 'K3',
        title: 'EPS-TOPIK Mock Exam',
        description: "Ishchi viza imtihoni simulyatsiyasi va 500 ta ishlab chiqarish so'zlari sinovi.",
        color: 'rose',
        grammarFocus: 'Ishchi viza imtihoni simulyatsiyasi',
        vocabularySummary: '500 ta ishlab chiqarish soʻzlari',
        taskTypesSummary: 'Vaqtli test sinovi (Checkpoint)',
        speechLang: 'ko-KR',
        isCheckpoint: true,
        culturalTip:
          "EPS-TOPIK imtihoni O'qish (20 ta savol) va Tinglash (20 ta savol) qismlaridan iborat. Ushbu nazorat darsi har ikki ko'nikmani jamlaydi!",
        grammarRuleTitle: 'EPS-TOPIK Yakuniy Grammatika va Xavfsizlik',
        grammarExplanation:
          "SOV gap tartibi, -입니다 rasmiy uslubi, -에/-에서 o'rin qo'shimchalari va mehnat xavfsizligi terminlarini yakuniy tekshirish.",
        examples: [
          { target: '저는 우즈베키스탄에서 왔습니다.', uz: "Men O'zbekistondan keldim." },
          { target: '공장에서 안전모를 착용합니다.', uz: 'Zavodda himoya kaskasini taqaman.' },
          { target: '한국어를 열심히 공부합니다.', uz: "Koreys tilini qunt bilan o'rganaman." },
        ],
        keyPhrases: [
          { target: '우즈베키스탄에서 왔습니다', uz: "O'zbekistondan kelganman", phonetic: 'У-джы-бе-ки-сы-тан-эсо ват-сым-ни-да' },
          { target: '안전제일', uz: "Xavfsizlik birinchi o'rinda", phonetic: 'Ан-джон-че-иль' },
        ],
        chestTitle: 'EPS-TOPIK Oltin Sertifikat Sandigʻi',
        chestGems: 100,
        lesson1: {
          title: 'EPS-TOPIK Imtihon Simulyatsiyasi',
          subtitle: 'Checkpoint · 500 ta soʻz nazorati',
          challenges: [
            {
              type: 'pair_matching',
              prompt: 'EPS-TOPIK 1/3: Asosiy atamalar',
              sherikLine: "Imtihonning eng muhim 5 ta so'zini juftlang:",
              pairs: [
                { id: 'p1', source: 'Himoya kaskasi', target: '안전모' },
                { id: 'p2', source: "Bolg'a", target: '망치' },
                { id: 'p3', source: 'Kompaniya / Korxona', target: '회사' },
                { id: 'p4', source: 'Metro', target: '지하철' },
                { id: 'p5', source: 'Dorixona', target: '약국' },
              ],
            },
            {
              type: 'fill_in_the_blank',
              prompt: 'EPS-TOPIK 2/3: Grammatik boʻsh joy',
              sherikLine: "'Kompaniyada ishlayman' jumlasiga mos shakl qaysi?",
              sentence: '저는 한국 ___ 일합니다.',
              translation: 'Men Koreya kompaniyasida ishlayman.',
              options: ['회사에서', '가방을', '우유가', '모자를'],
              correctAnswer: '회사에서',
              explanation: "회사 (kompaniya) + 에서 (-da harakat bajarish) = 회사에서 일합니다.",
            },
            {
              type: 'translate_to_target',
              prompt: 'Salom, men talabaman.',
              sherikLine: 'EPS-TOPIK 3/3: Rasmiy tanishtiruv jumlasini yigʻing:',
              correctAnswer: '안녕하세요 저는 학생입니다',
              alternatives: ['저는 학생입니다'],
              wordBank: ['안녕하세요', '저는', '학생입니다', '망치', '약국'],
              explanation: "안녕하세요 저는 학생입니다 — Assalomu alaykum, men talabaman.",
            },
          ],
        },
      }),
    ],
  },
];

export const UZBEK_LEAGUES = [
  {
    id: 'bronze',
    roman: 'I',
    name: 'Bronza Ligasi',
    city: 'Fargʻona vodiysi',
    minXp: 0,
    color: 'amber',
  },
  {
    id: 'silver',
    roman: 'II',
    name: 'Kumush Ligasi',
    city: 'Buxoro Sharif',
    minXp: 200,
    color: 'slate',
  },
  {
    id: 'gold',
    roman: 'III',
    name: 'Oltin Ligasi',
    city: 'Samarqand Registon',
    minXp: 500,
    color: 'amber',
  },
  {
    id: 'sapphire',
    roman: 'IV',
    name: 'Sapfir Ligasi',
    city: 'Xiva Ichan-Qalʼa',
    minXp: 900,
    color: 'cyan',
  },
  {
    id: 'diamond',
    roman: 'V',
    name: 'Olmos Ligasi',
    city: 'Toshkent Poytaxt',
    minXp: 1400,
    color: 'emerald',
  },
];

export const INITIAL_LEADERBOARD = [
  { id: 'u1', name: 'Madina Karimova', initials: 'MK', city: 'Toshkent', xp: 640, streak: 19 },
  { id: 'u2', name: 'Javohir Rustamov', initials: 'JR', city: 'Samarqand', xp: 585, streak: 14 },
  { id: 'u3', name: 'Dilnoza Rahimova', initials: 'DR', city: 'Buxoro', xp: 530, streak: 11 },
  { id: 'user', name: 'Jasurbek Tursunov', initials: 'JT', city: 'Toshkent', xp: 510, streak: 7, isCurrentUser: true },
  { id: 'u4', name: 'Sardorbek Alimov', initials: 'SA', city: 'Namangan', xp: 475, streak: 9 },
  { id: 'u5', name: 'Sevara Usmonova', initials: 'SU', city: 'Xorazm', xp: 430, streak: 6 },
  { id: 'u6', name: 'Bekzod Tursunov', initials: 'BT', city: 'Andijon', xp: 390, streak: 5 },
  { id: 'u7', name: 'Gulnoza Nazarova', initials: 'GN', city: 'Qarshi', xp: 345, streak: 4 },
];
