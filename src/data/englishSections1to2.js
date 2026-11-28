import { buildMasterEnglishUnit } from './englishCurriculumHelper';

/**
 * SECTION 1 (Rookie — CEFR A0 to A1.1, Units 1–6) &
 * SECTION 2 (Explorer — CEFR A1.2, Units 7–12)
 */
export const ENGLISH_UNITS_1_TO_12 = [
  // ============================================================================
  // UNIT 1
  // ============================================================================
  buildMasterEnglishUnit({
    number: 1,
    sectionNumber: 1,
    sectionTitle: "Section 1: Rookie (Boshlang'ich — A0–A1.1)",
    cefr: 'A0',
    title: "Salomlashish, Olmoshlar va 'To Be' Fe'li",
    enTitle: "First Words, Greetings & The Verb 'To Be'",
    color: 'emerald',
    xpReward: 150,
    communicativeGoal:
      "Salomlashish, kishilik olmoshlarini ajratish va 'am / is / are' yordamida o'zini tanishtirish.",
    grammarExplanation:
      "O'zbek tilida hozirgi zamonda ot-kesim ko'pincha qo'shimchasiz yoki shaxs-son qo'shimchalari (-man, -san, -miz) bilan ifodalanadi: «Men talabaman», «U shifokor». Ingliz tilida esa gapda fe'l bo'lishi shart! Shuning uchun «to be» fe'lining hozirgi zamon shakllari — am (I bilan), is (he/she/it bilan) va are (you/we/they bilan) — hech qachon tushirib qoldirilmaydi. Bundan tashqari, o'zbek tilidagi yagona «u» olmoshi ingliz tilida uchga bo'linadi: erkaklar uchun «he», ayollar uchun «she», jonsiz narsalar uchun esa «it».",
    patterns: [
      {
        type: 'Affirmative (+)',
        formula: 'Subject + am / is / are + Complement',
        example: 'I am from Tashkent. / She is a teacher.',
        uz: "Men Toshkentlikman. / U (ayol) o'qituvchi.",
      },
      {
        type: 'Negative (-)',
        formula: 'Subject + am / is / are + not + Complement',
        example: "He is not (isn't) tired. / We are not (aren't) late.",
        uz: 'U (erkak) charchamagan. / Biz kechikmadik.',
      },
      {
        type: 'Question (?)',
        formula: 'Am / Is / Are + Subject + Complement?',
        example: 'Are you from Uzbekistan? — Yes, I am.',
        uz: "Siz O'zbekistondanmisiz? — Ha.",
      },
    ],
    commonMistakes: [
      {
        wrong: 'I student. / She doctor.',
        right: 'I am a student. / She is a doctor.',
        why: "Ingliz tilida 'am/is/are' bog'lamasi va birlikdagi kasb otlari oldidan 'a/an' artikli tushib qolmasligi shart.",
      },
      {
        wrong: 'My brother is student. She is 20.',
        right: 'My brother is a student. He is 20.',
        why: "Erkak jinsidagi shaxslar uchun har doim 'he', ayollar uchun 'she' ishlatiladi.",
      },
      {
        wrong: "Are you happy? — Yes, I'm.",
        right: 'Are you happy? — Yes, I am.',
        why: "Tasdiq qisqa javoblarda (Yes, I am / Yes, he is) qisqartma (I'm, he's) ishlatilmaydi.",
      },
    ],
    lexicon: [
      { term: 'hello / hi', ipa: '/həˈloʊ/ • /haɪ/', pos: 'interj.', uz: 'salom, assalomu alaykum', context: 'Hello, my name is Jasur. — Salom, mening ismim Jasur.' },
      { term: 'good morning', ipa: '/ɡʊd ˈmɔːrnɪŋ/', pos: 'phr.', uz: 'xayrli tong', context: 'Good morning, teacher! — Xayrli tong, ustoz!' },
      { term: 'good evening', ipa: '/ɡʊd ˈiːvnɪŋ/', pos: 'phr.', uz: 'xayrli kech', context: 'Good evening, welcome to Samarkand. — Xayrli kech, Samarqandga xush kelibsiz.' },
      { term: 'I / you', ipa: '/aɪ/ • /juː/', pos: 'pron.', uz: 'men / siz, sen', context: 'I am Sardor, and you are my friend. — Men Sardorman, siz esa mening doʻstimsiz.' },
      { term: 'he / she / it', ipa: '/hiː/ • /ʃiː/ • /ɪt/', pos: 'pron.', uz: 'u (erkak / ayol / narsa)', context: 'He is a doctor, she is an engineer, and it is a book.' },
      { term: 'we / they', ipa: '/wiː/ • /ðeɪ/', pos: 'pron.', uz: 'biz / ular', context: 'We are from Bukhara, and they are from London.' },
      { term: 'student', ipa: '/ˈstuːdnt/', pos: 'noun', uz: "talaba, o'quvchi", context: 'Nilufar is a university student.' },
      { term: 'teacher', ipa: '/ˈtiːtʃər/', pos: 'noun', uz: "o'qituvchi, ustoz", context: 'Our English teacher is very kind.' },
      { term: 'doctor', ipa: '/ˈdɑːktər/', pos: 'noun', uz: 'shifokor, vrach', context: 'Is your father a doctor?' },
      { term: 'from', ipa: '/frʌm/', pos: 'prep.', uz: '-dan (kelib chiqish)', context: 'Where are you from? — Qayerdansiz?' },
      { term: 'city', ipa: '/ˈsɪti/', pos: 'noun', uz: 'shahar', context: 'Tashkent is a big and modern city.' },
      { term: 'welcome', ipa: '/ˈwelkəm/', pos: 'interj.', uz: 'xush kelibsiz', context: 'Welcome to our English course!' },
    ],
    exercises: {
      pairs: [
        { en: 'he', uz: 'u (erkak)' },
        { en: 'she', uz: 'u (ayol)' },
        { en: 'it', uz: 'u (jonsiz narsa)' },
        { en: 'we', uz: 'biz' },
        { en: 'they', uz: 'ular' },
        { en: 'student', uz: 'talaba' },
      ],
      wbUzToEn: {
        prompt: "U (ayol) Samarqandlik o'qituvchi.",
        answer: 'She is a teacher from Samarkand',
        bank: ['She', 'He', 'is', 'are', 'a', 'teacher', 'from', 'Samarkand', 'in'],
        explanation: "Ayol kishi uchun 'She', birlikda 'is a teacher', kelib chiqish uchun 'from Samarkand'.",
      },
      wbEnToUz: {
        prompt: 'Are they university students from Tashkent?',
        answer: 'Ular Toshkentlik universitet talabalarimi',
        bank: ['Ular', 'Toshkentlik', 'universitet', 'talabalarimi', 'talabami', 'Biz', 'shifokormi'],
        explanation: "'Are they ...?' — Ular ...-mi?",
      },
      fillBlanks: [
        {
          sentence: 'Hello! I ___ Dilshod, and this is my sister Malika.',
          translation: 'Salom! Men Dilshodman va bu mening singlim Malika.',
          options: ['am', 'is', 'are'],
          answer: 'am',
          explanation: "'I' olmoshi bilan har doim 'am' ishlatiladi.",
        },
        {
          sentence: '___ you from Uzbekistan? — Yes, we are.',
          translation: "Siz O'zbekistondanmisiz? — Ha.",
          options: ['Are', 'Is', 'Am'],
          answer: 'Are',
          explanation: "'You' va 'we' olmoshlari bilan 'are' bog'lamasi keladi.",
        },
      ],
      listenSpeak: {
        text: 'Good morning I am an engineer from Tashkent and she is a doctor',
        uz: 'Xayrli tong! Men Toshkentlik muhandisman va u shifokor.',
        ipa: '/ɡʊd ˈmɔːrnɪŋ | aɪ æm ən ˌendʒɪˈnɪr frʌm tæʃˈkent/',
        focus: "'am' va 'is' bog'lamalarini tushirib qoldirmang.",
        bank: ['Good', 'morning', 'I', 'am', 'an', 'engineer', 'from', 'Tashkent', 'and', 'she', 'is', 'a', 'doctor'],
      },
      transform: {
        prompt: "Inkor (-) shaklga o'tkazing: «He is a student from Bukhara.»",
        answer: 'He is not a student from Bukhara',
        alternatives: ["He isn't a student from Bukhara"],
        bank: ['He', 'is', 'not', 'a', 'student', 'from', 'Bukhara', 'are', 'am'],
        explanation: "Inkor shaklda 'is' dan keyin 'not' qo'shiladi: He is not (isn't) a student from Bukhara.",
      },
    },
  }),

  // ============================================================================
  // UNIT 2
  // ============================================================================
  buildMasterEnglishUnit({
    number: 2,
    sectionNumber: 1,
    sectionTitle: "Section 1: Rookie (Boshlang'ich — A0–A1.1)",
    cefr: 'A1.1',
    title: 'Noaniq va Aniq Artikllar: A, An, The',
    enTitle: 'Indefinite & Definite Articles: A, An, The',
    color: 'emerald',
    xpReward: 150,
    communicativeGoal:
      "O'zbek tilida mavjud bo'lmagan 'a', 'an', 'the' artikllarini tovush va ma'no aniqligiga ko'ra xatosiz qo'llash.",
    grammarExplanation:
      "O'zbek tilida artikl yo'q, ammo aniqlik tushunchasi bor! «Menga kitob bering» (har qanday bitta kitob = Give me a book) va «Menga kitobni bering» (ma'lum kitob = Give me the book). Demak, o'zbek tilidagi tushum kelishigi (-ni) ko'pincha ingliz tilidagi «the» artikliga mos keladi! Birlikdagi sanaladigan ot undosh tovush bilan boshlansa «a» (a book, a university — /juː/), unli tovush bilan boshlansa «an» (an apple, an hour — 'h' o'qilmaydi!) qo'yiladi.",
    patterns: [
      {
        type: 'Indefinite Consonant Sound',
        formula: 'a + consonant sound (/b/, /k/, /j/, /w/)',
        example: 'a car, a student, a university (/juː/)',
        uz: 'bitta (qandaydir) mashina, talaba, universitet',
      },
      {
        type: 'Indefinite Vowel Sound',
        formula: 'an + vowel sound (/æ/, /e/, /ɪ/, /ʌ/, /aʊ/)',
        example: 'an apple, an engineer, an umbrella, an hour',
        uz: 'bitta (qandaydir) olma, muhandis, soyabon, bir soat',
      },
      {
        type: 'Definite Specific / Unique',
        formula: 'the + singular / plural / uncountable noun',
        example: 'Open the door! / The sun is bright.',
        uz: "(O'sha ma'lum) eshikni oching! / Quyosh yorqin.",
      },
    ],
    commonMistakes: [
      {
        wrong: 'He is studying at an university.',
        right: 'He is studying at a university.',
        why: "'University' so'zi 'u' harfi bilan yozilsa-da, /juː/ ('y') undosh tovushi bilan talaffuz qilinadi.",
      },
      {
        wrong: 'Wait for a hour, please.',
        right: 'Wait for an hour, please.',
        why: "'Hour' (/aʊər/) so'zida 'h' harfi o'qilmaydi, so'z unli tovush bilan boshlanadi.",
      },
      {
        wrong: 'I bought a new phone. A phone is very fast.',
        right: 'I bought a new phone. The phone is very fast.',
        why: "Birinchi gapda narsa yangi ('a phone'), ikkinchi gapda esa endi u aniq ('the phone').",
      },
    ],
    lexicon: [
      { term: 'apple', ipa: '/ˈæpl/', pos: 'noun', uz: 'olma', context: 'She eats an apple every morning.' },
      { term: 'umbrella', ipa: '/ʌmˈbrelə/', pos: 'noun', uz: 'soyabon', context: 'Take an umbrella; it is raining.' },
      { term: 'university', ipa: '/ˌjuːnɪˈvɜːrsəti/', pos: 'noun', uz: 'universitet', context: 'My sister studies at a university in Tashkent.' },
      { term: 'hour', ipa: '/ˈaʊər/', pos: 'noun', uz: 'soat (vaqt birligi)', context: 'The lesson lasts an hour.' },
      { term: 'book', ipa: '/bʊk/', pos: 'noun', uz: 'kitob', context: 'Please give me the book on the desk.' },
      { term: 'key', ipa: '/kiː/', pos: 'noun', uz: 'kalit', context: 'Where is the key to the front door?' },
      { term: 'window', ipa: '/ˈwɪndoʊ/', pos: 'noun', uz: 'deraza, oyna', context: 'Could you close the window, please?' },
      { term: 'computer', ipa: '/kəmˈpjuːtər/', pos: 'noun', uz: 'kompyuter', context: 'I need a new computer for work.' },
      { term: 'orange', ipa: '/ˈɔːrɪndʒ/', pos: 'noun', uz: 'apelsin', context: 'Would you like an orange?' },
      { term: 'child / children', ipa: '/tʃaɪld/ • /ˈtʃɪldrən/', pos: 'noun', uz: 'bola / bolalar', context: 'The children are playing in the garden.' },
      { term: 'person / people', ipa: '/ˈpɜːrsn/ • /ˈpiːpl/', pos: 'noun', uz: 'odam / odamlar', context: 'Many people learn English on their phones.' },
      { term: 'moon / sun', ipa: '/muːn/ • /sʌn/', pos: 'noun', uz: 'oy / quyosh', context: 'The sun is hot in July.' },
    ],
    exercises: {
      pairs: [
        { en: 'an umbrella', uz: 'soyabon' },
        { en: 'a university', uz: 'universitet' },
        { en: 'an hour', uz: 'bir soat' },
        { en: 'the sun', uz: 'quyosh' },
        { en: 'children', uz: 'bolalar' },
        { en: 'people', uz: 'odamlar' },
      ],
      wbUzToEn: {
        prompt: 'U (erkak) yangi kompyuter sotib oldi. Kompyuter juda tez.',
        answer: 'He bought a new computer The computer is very fast',
        bank: ['He', 'bought', 'a', 'an', 'new', 'computer', 'The', 'is', 'very', 'fast'],
        explanation: "Ilk bor aytilganda 'a new computer', ikkinchi gapda aniq bo'lgani uchun 'The computer'.",
      },
      wbEnToUz: {
        prompt: 'Please close the window and open the door.',
        answer: 'Iltimos derazani yoping va eshikni oching',
        bank: ['Iltimos', 'derazani', 'yoping', 'va', 'eshikni', 'oching', 'bitta', 'deraza'],
        explanation: "'the window' — (o'sha aniq) derazani, 'the door' — eshikni.",
      },
      fillBlanks: [
        {
          sentence: 'My uncle is ___ honest person and works at a university.',
          translation: 'Mening amakim halol inson va universitetda ishlaydi.',
          options: ['an', 'a', 'the'],
          answer: 'an',
          explanation: "'Honest' (/ˈɒnɪst/) so'zida 'h' o'qilmaydi, unli tovush bilan boshlangani uchun 'an' keladi.",
        },
        {
          sentence: 'Look at ___ moon in the sky!',
          translation: 'Osmondagi oyga qarang!',
          options: ['the', 'a', 'an'],
          answer: 'the',
          explanation: "Dunyo bo'yicha yagona bo'lgan narsalar (the sun, the moon, the sky) oldidan 'the' qo'yiladi.",
        },
      ],
      listenSpeak: {
        text: 'I have an apple a banana and an orange in the bag',
        uz: 'Sumkada bitta olma, banan va apelsin bor.',
        ipa: '/aɪ hæv ən ˈæpl | ə bəˈnænə | ænd ən ˈɔːrɪndʒ ɪn ðə bæɡ/',
        focus: "'an_apple' va 'an_orange' birikmalarini ravon ulab o'qing.",
        bank: ['I', 'have', 'an', 'apple', 'a', 'banana', 'and', 'an', 'orange', 'in', 'the', 'bag'],
      },
      transform: {
        prompt: "Ko'plik shaklga o'tkazing: «A child is reading a book in the library.»",
        answer: 'The children are reading books in the library',
        bank: ['The', 'children', 'childs', 'are', 'is', 'reading', 'books', 'in', 'the', 'library'],
        explanation: "'child' ko'plikda 'children' bo'ladi, 'is' -> 'are', 'a book' -> 'books'.",
      },
    },
  }),

  // ============================================================================
  // UNIT 3
  // ============================================================================
  buildMasterEnglishUnit({
    number: 3,
    sectionNumber: 1,
    sectionTitle: "Section 1: Rookie (Boshlang'ich — A0–A1.1)",
    cefr: 'A1.1',
    title: "Oila, Egalik va Ko'rsatish Olmoshlari",
    enTitle: 'Family, Possessives & Demonstratives',
    color: 'emerald',
    xpReward: 160,
    communicativeGoal:
      "Oila a'zolari haqida gapirish, egalikni ('s va my/his/her) hamda yaqin/uzoq ko'rsatish olmoshlarini qo'llash.",
    grammarExplanation:
      "O'zbek tilida qaratqich-egalik birikmasi ikkita qo'shimcha bilan yasaladi: «akamning mashinasi». Ingliz tilida esa jonli egalar uchun otdan keyin apostrof va -s ('s) qo'shiladi: «my brother's car». Shuningdek, «uning kitobi» egasining jinsiga qarab «his book» (erkakning) yoki «her book» (ayolning) deb farqlanadi. Ko'rsatish olmoshlarida ham son farqlanadi: this (bu) → these (bular); that (anavi) → those (anavilar).",
    patterns: [
      {
        type: "Possessive Noun ('s)",
        formula: "Owner (Singular) + 's + Possession",
        example: "Anvar's father / my sister's phone",
        uz: 'Anvarning otasi / opamning telefoni',
      },
      {
        type: 'Possessive Adjectives',
        formula: 'my / your / his / her / its / our / their + Noun',
        example: 'This is her laptop, and that is his bag.',
        uz: 'Bu uning (ayolning) noutbuki, anavi esa uning (erkakning) sumkasi.',
      },
      {
        type: 'Demonstratives',
        formula: 'This / These (near) vs. That / Those (far)',
        example: "This is my key. / Those are our parents' suitcases.",
        uz: 'Bu mening kalitim. / Anavilar ota-onamizning jomadonlari.',
      },
    ],
    commonMistakes: [
      {
        wrong: 'This is my brother. Her name is Otabek.',
        right: 'This is my brother. His name is Otabek.',
        why: "Erkak kishiga tegishli narsa/ism uchun har doim 'his' ishlatiladi.",
      },
      {
        wrong: 'These book is very interesting.',
        right: 'This book is very interesting. / These books are very interesting.',
        why: "'This' faqat birlik bilan, 'these' esa faqat ko'plik bilan keladi.",
      },
      {
        wrong: 'The car of my father is white.',
        right: "My father's car is white.",
        why: "Insonlarga tegishlilikni ifodalashda '-’s' qo'shimchasi tabiiyroqdir.",
      },
    ],
    lexicon: [
      { term: 'parents', ipa: '/ˈperənts/', pos: 'noun pl.', uz: 'ota-ona', context: 'My parents live in Fergana.' },
      { term: 'mother / father', ipa: '/ˈmʌðər/ • /ˈfɑːðər/', pos: 'noun', uz: 'ona / ota', context: 'Her mother is a pharmacist and her father is an architect.' },
      { term: 'sister / brother', ipa: '/ˈsɪstər/ • /ˈbrʌðər/', pos: 'noun', uz: 'opa-singil / aka-uka', context: 'I have two brothers and one sister.' },
      { term: 'husband / wife', ipa: '/ˈhʌzbənd/ • /waɪf/', pos: 'noun', uz: "er / xotin (rafiqa)", context: 'Kamola and her husband work at the same bank.' },
      { term: 'son / daughter', ipa: '/sʌn/ • /ˈdɔːtər/', pos: 'noun', uz: "o'g'il / qiz farzand", context: 'Their daughter is seven years old.' },
      { term: 'uncle / aunt', ipa: '/ˈʌŋkl/ • /ænt/', pos: 'noun', uz: "amaki, tog'a / amma, xola", context: "My uncle's house is near the park." },
      { term: 'cousin', ipa: '/ˈkʌzn/', pos: 'noun', uz: 'amakivachcha, xolavachcha', context: 'My cousin speaks three languages.' },
      { term: 'my / your', ipa: '/maɪ/ • /jʊr/', pos: 'det.', uz: 'mening / sizning', context: 'Is this your notebook or my notebook?' },
      { term: 'his / her', ipa: '/hɪz/ • /hɜːr/', pos: 'det.', uz: 'uning (erkak / ayol)', context: 'Rustam loves his job, and Aziza loves her job.' },
      { term: 'our / their', ipa: '/ɑːr/ • /ðer/', pos: 'det.', uz: 'bizning / ularning', context: 'Our classroom is on the second floor.' },
      { term: 'this / these', ipa: '/ðɪs/ • /ðiːz/', pos: 'det.', uz: 'bu / bular', context: 'This bag is heavy, but these boxes are light.' },
      { term: 'that / those', ipa: '/ðæt/ • /ðoʊz/', pos: 'det.', uz: 'anavi / anavilar', context: 'Who are those people over there?' },
    ],
    exercises: {
      pairs: [
        { en: 'his', uz: 'uning (erkak)' },
        { en: 'her', uz: 'uning (ayol)' },
        { en: 'their', uz: 'ularning' },
        { en: 'these', uz: 'bular' },
        { en: 'those', uz: 'anavilar' },
        { en: 'cousin', uz: 'xolavachcha' },
      ],
      wbUzToEn: {
        prompt: 'Bular mening opamning kitoblari, anavi esa akamning noutbuki.',
        answer: "These are my sister's books and that is my brother's laptop",
        alternatives: ["These are my sister's books and that is brother's laptop"],
        bank: ['These', 'This', 'are', 'my', "sister's", 'books', 'and', 'that', 'is', "brother's", 'laptop'],
        explanation: "Yaqin ko'plik uchun 'These are', uzoq birlik uchun 'that is' va egalik uchun '-’s' ishlatiladi.",
      },
      wbEnToUz: {
        prompt: "What is your uncle's name, and where do his parents live?",
        answer: "Tog'angizning ismi nima va uning ota-onasi qayerda yashaydilar",
        bank: ["Tog'angizning", 'ismi', 'nima', 'va', 'uning', 'ota-onasi', 'qayerda', 'yashaydilar', 'kim'],
        explanation: "your uncle's name = tog'angizning ismi, his parents = uning ota-onasi.",
      },
      fillBlanks: [
        {
          sentence: 'Look at ___ shoes here and that jacket over there.',
          translation: 'Mana bu yerdagi poyabzallarga va anavi yerdagi kurtkaga qarang.',
          options: ['these', 'this', 'those'],
          answer: 'these',
          explanation: "'Shoes' ko'plikda va yaqinda ('here') bo'lgani uchun 'these' tanlanadi.",
        },
        {
          sentence: 'This is Sevara, and ___ husband is a pilot.',
          translation: 'Bu Sevara va uning turmush oʻrtogʻi uchuvchi.',
          options: ['her', 'his', 'their'],
          answer: 'her',
          explanation: "Sevara ayol bo'lgani uchun 'uning eri' = 'her husband' bo'ladi.",
        },
      ],
      listenSpeak: {
        text: "These are my parents and that is my brother's new car",
        uz: 'Bular mening ota-onam, anavi esa akamning yangi mashinasi.',
        ipa: '/ðiːz ɑːr maɪ ˈperənts | ænd ðæt ɪz maɪ ˈbrʌðərz nuː kɑːr/',
        focus: "'this' (/ɪ/) qisqa, 'these' (/iː/) esa cho'ziq unli bilan aytiladi.",
        bank: ['These', 'are', 'my', 'parents', 'and', 'that', 'is', 'my', "brother's", 'new', 'car'],
      },
      transform: {
        prompt: "Egalik '-’s' va ko'plikka o'tkazing: «This is the bag of my friend.»",
        answer: "These are my friend's bags",
        bank: ['These', 'This', 'are', 'my', "friend's", 'bags', 'bag', 'of'],
        explanation: "'This is' -> 'These are', 'the bag of my friend' -> 'my friend's bags'.",
      },
    },
  }),

  // ============================================================================
  // UNIT 4
  // ============================================================================
  buildMasterEnglishUnit({
    number: 4,
    sectionNumber: 1,
    sectionTitle: "Section 1: Rookie (Boshlang'ich — A0–A1.1)",
    cefr: 'A1.1',
    title: 'Hozirgi Zamon va SVO Gap Qurilishi',
    enTitle: 'Present Simple Affirmative & SVO Word Order',
    color: 'emerald',
    xpReward: 170,
    communicativeGoal:
      "O'zbekcha SOV tartibidan inglizcha SVO tartibiga o'tish va He/She/It uchun fe'lga '-s/-es' qo'shish.",
    grammarExplanation:
      "O'zbek va ingliz tillari orasidagi eng katta sintaktik farq gap bo'laklari tartibidadir: O'zbekcha (SOV): [Men] + [ingliz tilini] + [o'rganaman]. Inglizcha (SVO): [I] + [learn] + [English]. Ikkinchi muhim qoida: Present Simple zamonida ega III shaxs birlikda (he, she, it) bo'lsa, fe'l oxiriga -s yoki -es qo'shiladi: «I work → He works», «We watch → She watches», «I have → She has».",
    patterns: [
      {
        type: 'I / You / We / They (+)',
        formula: 'Subject + Base Verb (V1) + Object + Place + Time',
        example: 'We drink green tea after dinner every day.',
        uz: "Biz har kuni kechki ovqatdan keyin ko'k choy ichamiz.",
      },
      {
        type: 'He / She / It (+)',
        formula: 'Subject + Verb-s / -es / -ies + Object',
        example: 'My brother works at a bank and studies English at night.',
        uz: "Mening akam bankda ishlaydi va kechqurun ingliz tilini o'rganadi.",
      },
      {
        type: 'Spelling Rules (-s/-es)',
        formula: 'ch/sh/ss/x/o → +es | consonant + y → -ies | have → has',
        example: 'watches, washes, goes, does, studies, has',
        uz: "tomosha qiladi, yuvadi, boradi, bajaradi, o'qiydi, bor",
      },
    ],
    commonMistakes: [
      {
        wrong: 'I English speak very well.',
        right: 'I speak English very well.',
        why: "Ingliz tilida fe'l (speak) har doim egadan (I) keyin, to'ldiruvchidan (English) oldin keladi.",
      },
      {
        wrong: 'My mother cook delicious palov.',
        right: 'My mother cooks delicious palov.',
        why: "'My mother' = 'she' (III shaxs birlik), shuning uchun fe'lga '-s' qo'shilishi shart: cooks.",
      },
      {
        wrong: 'He have a big family.',
        right: 'He has a big family.',
        why: "'Have' fe'lining he/she/it uchun shakli 'has' bo'ladi ('haves' emas).",
      },
    ],
    lexicon: [
      { term: 'work', ipa: '/wɜːrk/', pos: 'verb/noun', uz: 'ishlamoq / ish', context: 'I work in an office from Monday to Friday.' },
      { term: 'live', ipa: '/lɪv/', pos: 'verb', uz: 'yashamoq', context: 'They live in a quiet neighborhood.' },
      { term: 'speak', ipa: '/spiːk/', pos: 'verb', uz: 'gapirmoq', context: 'She speaks Uzbek, Russian, and English.' },
      { term: 'study', ipa: '/ˈstʌdi/', pos: 'verb', uz: "o'qimoq, o'rganmoq", context: 'Davron studies computer science at university.' },
      { term: 'watch', ipa: '/wɑːtʃ/', pos: 'verb', uz: 'tomosha qilmoq', context: 'He watches the news every evening.' },
      { term: 'read', ipa: '/riːd/', pos: 'verb', uz: "o'qimoq", context: 'We read books before bed.' },
      { term: 'write', ipa: '/raɪt/', pos: 'verb', uz: 'yozmoq', context: 'She writes emails to international clients.' },
      { term: 'cook', ipa: '/kʊk/', pos: 'verb', uz: 'pishirmoq', context: 'My grandmother cooks traditional food on Sundays.' },
      { term: 'drink', ipa: '/drɪŋk/', pos: 'verb', uz: 'ichmoq', context: 'Uzbek people drink a lot of hot green tea.' },
      { term: 'go', ipa: '/ɡoʊ/', pos: 'verb', uz: 'bormoq', context: 'My sister goes to work by metro.' },
      { term: 'have / has', ipa: '/hæv/ • /hæz/', pos: 'verb', uz: "ega bo'lmoq (bor)", context: 'Our company has fifty employees.' },
      { term: 'every day', ipa: '/ˈevri deɪ/', pos: 'adv. phr.', uz: 'har kuni', context: 'I practice English on the app every day.' },
    ],
    exercises: {
      pairs: [
        { en: 'He studies', uz: 'I study (III shaxs)' },
        { en: 'She goes', uz: 'We go (III shaxs)' },
        { en: 'He watches', uz: 'They watch (III shaxs)' },
        { en: 'It has', uz: 'You have (III shaxs)' },
        { en: 'She works', uz: 'I work (III shaxs)' },
        { en: 'He reads', uz: 'We read (III shaxs)' },
      ],
      wbUzToEn: {
        prompt: 'Mening opam xalqaro bankda ishlaydi va har kuni ingliz tilida gapiradi.',
        answer: 'My sister works at an international bank and speaks English every day',
        bank: ['My', 'sister', 'works', 'work', 'at', 'an', 'international', 'bank', 'and', 'speaks', 'English', 'every', 'day'],
        explanation: "'My sister' (she) bo'lgani uchun 'works' va 'speaks' (-s bilan) ishlatiladi.",
      },
      wbEnToUz: {
        prompt: 'My father reads the newspaper in the morning and watches football in the evening.',
        answer: "Mening otam ertalab gazeta o'qiydi va kechqurun futbol tomosha qiladi",
        bank: ['Mening', 'otam', 'ertalab', 'gazeta', "o'qiydi", 'va', 'kechqurun', 'futbol', 'tomosha', 'qiladi'],
        explanation: "reads the newspaper = gazeta o'qiydi, watches football = futbol tomosha qiladi.",
      },
      fillBlanks: [
        {
          sentence: 'Bekzod ___ economics and has two classes today.',
          translation: "Bekzod iqtisodiyotni o'rganadi va bugun ikkita darsi bor.",
          options: ['studies', 'study', 'studys'],
          answer: 'studies',
          explanation: "Undosh + y bilan tugagan fe'l III shaxs birlikda '-ies' oladi: study -> studies.",
        },
        {
          sentence: 'We drink coffee, but our mother ___ green tea.',
          translation: "Biz qahva ichamiz, lekin onamiz ko'k choy ichadilar.",
          options: ['drinks', 'drink', 'drinking'],
          answer: 'drinks',
          explanation: "'Our mother' (she) III shaxs birlikda bo'lgani uchun 'drinks' bo'ladi.",
        },
      ],
      listenSpeak: {
        text: 'She teaches mathematics goes to the gym and watches movies on weekends',
        uz: "U matematikadan dars beradi, sport zaliga boradi va dam olish kunlari kino ko'radi.",
        ipa: '/ʃiː ˈtiːtʃɪz ˌmæθəˈmætɪks | ɡoʊz tə ðə dʒɪm | ænd ˈwɑːtʃɪz ˈmuːviz/',
        focus: "'teaches' va 'watches' so'zlaridagi /-ɪz/ qo'shimchasini aniq talaffuz qiling.",
        bank: ['She', 'teaches', 'mathematics', 'goes', 'to', 'the', 'gym', 'and', 'watches', 'movies', 'on', 'weekends'],
      },
      transform: {
        prompt: "Egani 'My brother' ga o'zgartiring: «I have a bike, I go to university early, and I study hard.»",
        answer: 'My brother has a bike he goes to university early and he studies hard',
        bank: ['My', 'brother', 'has', 'have', 'a', 'bike', 'he', 'goes', 'go', 'to', 'university', 'early', 'and', 'studies', 'study', 'hard'],
        explanation: "have -> has, go -> goes, study -> studies.",
      },
    },
  }),

  // ============================================================================
  // UNIT 5
  // ============================================================================
  buildMasterEnglishUnit({
    number: 5,
    sectionNumber: 1,
    sectionTitle: "Section 1: Rookie (Boshlang'ich — A0–A1.1)",
    cefr: 'A1.1',
    title: 'Sonlar, Vaqt va In / On / At Predloglari',
    enTitle: 'Numbers, Time, Days & Prepositions',
    color: 'emerald',
    xpReward: 170,
    communicativeGoal:
      "Vaqt va sanalarni aytish hamda o'zbekcha '-da' kelishigini inglizcha 'in', 'on', 'at' predloglariga to'g'ri ajratish.",
    grammarExplanation:
      "O'zbek tilida bitta «-da» o'rin-payt kelishigi ham vaqtga, ham makonga birdek qo'shilaveradi: «soat 7-da», «dushanba-da», «may oyi-da», «Toshkent-da». Ingliz tilida esa «-da» vazifasini uchta predlog bajaradi: 1. AT (aniq soat va nuqta): at 7:00, at night, at home, at work. 2. ON (kunlar, sanalar va yuza): on Monday, on May 15th, on the table, on the 4th floor. 3. IN (oy, yil, fasl, kun qismi va shahar/davlat): in the morning, in July, in winter, in Tashkent.",
    patterns: [
      {
        type: 'AT (Exact Time / Point)',
        formula: 'at + clock time / night / weekend / specific point',
        example: 'at 8:30 AM, at midnight, at the bus stop, at school',
        uz: 'soat 8:30 da, yarim tunda, bekatda, maktabda',
      },
      {
        type: 'ON (Days / Dates / Surfaces)',
        formula: 'on + day of the week / full date / surface',
        example: 'on Friday, on October 27th, on the desk, on the 4th floor',
        uz: 'juma kuni, 27-oktabrda, parta ustida, 4-qavatda',
      },
      {
        type: 'IN (Months / Years / Enclosed Spaces)',
        formula: 'in + part of day / month / season / year / city',
        example: 'in the morning, in winter, in 2026, in Uzbekistan',
        uz: "ertalab, qishda, 2026-yilda, O'zbekistonda",
      },
    ],
    commonMistakes: [
      {
        wrong: "Our class starts in 9 o'clock in Monday.",
        right: "Our class starts at 9 o'clock on Monday.",
        why: "Aniq soatlar oldidan 'at', hafta kunlari oldidan esa 'on' ishlatiladi.",
      },
      {
        wrong: 'I study English at the evening.',
        right: 'I study English in the evening. (lekin: at night)',
        why: "Kun qismlari (in the morning/afternoon/evening) 'in' oladi, faqat 'at night' bundan mustasno.",
      },
      {
        wrong: 'He is going in Tashkent.',
        right: 'He is going to Tashkent.',
        why: "Harakat yo'nalishi (-ga) uchun 'to', ichida joylashuv (-da) uchun 'in' qo'llanadi.",
      },
    ],
    lexicon: [
      { term: 'Monday / Tuesday', ipa: '/ˈmʌndeɪ/ • /ˈtuːzdeɪ/', pos: 'noun', uz: 'dushanba / seshanba', context: "The bank opens at nine o'clock on Monday." },
      { term: 'Wednesday / Thursday', ipa: '/ˈwenzdeɪ/ • /ˈθɜːrzdeɪ/', pos: 'noun', uz: 'chorshanba / payshanba', context: 'We have English lessons on Wednesday and Friday.' },
      { term: 'Friday / Saturday / Sunday', ipa: '/ˈfraɪdeɪ/ • /ˈsætərdeɪ/ • /ˈsʌndeɪ/', pos: 'noun', uz: 'juma / shanba / yakshanba', context: 'Most people rest on Sunday.' },
      { term: 'morning / afternoon', ipa: '/ˈmɔːrnɪŋ/ • /ˌæftərˈnuːn/', pos: 'noun', uz: 'ertalab / tushdan keyin', context: 'She drinks coffee in the morning.' },
      { term: 'evening / night', ipa: '/ˈiːvnɪŋ/ • /naɪt/', pos: 'noun', uz: 'oqshom / tun', context: 'I read in the evening and sleep at night.' },
      { term: 'half past / quarter to', ipa: '/hæf pæst/ • /ˈkwɔːrtər tuː/', pos: 'phr.', uz: 'yarim / chorak kam', context: 'The train leaves at half past seven (7:30).' },
      { term: 'month / year', ipa: '/mʌnθ/ • /jɪr/', pos: 'noun', uz: 'oy / yil', context: 'There are twelve months in a year.' },
      { term: 'spring / summer', ipa: '/sprɪŋ/ • /ˈsʌmər/', pos: 'noun', uz: 'bahor / yoz', context: 'Navruz is in spring, in March.' },
      { term: 'autumn / winter', ipa: '/ˈɔːtəm/ • /ˈwɪntər/', pos: 'noun', uz: 'kuz / qish', context: 'It snows in the mountains in winter.' },
      { term: 'floor', ipa: '/flɔːr/', pos: 'noun', uz: 'qavat / pol', context: 'My apartment is on the fourth floor.' },
      { term: 'early / late', ipa: '/ˈɜːrli/ • /leɪt/', pos: 'adj./adv.', uz: 'erta / kech', context: 'He wakes up early on weekdays.' },
      { term: "o'clock", ipa: '/əˈklɑːk/', pos: 'adv.', uz: 'aniq soat (...da)', context: "Dinner is at seven o'clock." },
    ],
    exercises: {
      pairs: [
        { en: 'at 6:30', uz: 'soat 6:30 da' },
        { en: 'on Wednesday', uz: 'chorshanba kuni' },
        { en: 'in the morning', uz: 'ertalab' },
        { en: 'at night', uz: 'tunda' },
        { en: 'on the 3rd floor', uz: '3-qavatda' },
        { en: 'in winter', uz: 'qishda' },
      ],
      wbUzToEn: {
        prompt: "Uchrashuv chorshanba kuni ertalab soat to'qqiz yarimda boshlanadi.",
        answer: 'The meeting starts at half past nine in the morning on Wednesday',
        bank: ['The', 'meeting', 'starts', 'at', 'half', 'past', 'nine', 'in', 'the', 'morning', 'on', 'Wednesday'],
        explanation: "Soat uchun 'at half past nine', kun qismi uchun 'in the morning', hafta kuni uchun 'on Wednesday'.",
      },
      wbEnToUz: {
        prompt: 'My birthday is on the fifteenth of May, in spring.',
        answer: "Mening tug'ilgan kunim bahorda o'n beshinchi mayda",
        bank: ['Mening', "tug'ilgan", 'kunim', 'bahorda', "o'n", 'beshinchi', 'mayda', 'qishda', 'soat'],
        explanation: "on the fifteenth of May = o'n beshinchi mayda, in spring = bahorda.",
      },
      fillBlanks: [
        {
          sentence: 'The flight arrives ___ 11:45 PM on Friday in Tashkent.',
          translation: 'Reys juma kuni soat 23:45 da Toshkentga yetib keladi.',
          options: ['at', 'on', 'in'],
          answer: 'at',
          explanation: "Aniq soat vaqti (11:45 PM) oldidan har doim 'at' ishlatiladi.",
        },
        {
          sentence: 'My keys are ___ the kitchen table, and my coat is in the closet.',
          translation: 'Kalitlarim oshxona stoli ustida, paltom esa shkaf ichida.',
          options: ['on', 'in', 'at'],
          answer: 'on',
          explanation: "Yuza/sirt ustida ('the kitchen table') bo'lgani uchun 'on' qo'llanadi.",
        },
      ],
      listenSpeak: {
        text: 'On Wednesday I wake up at six thirty in the morning and finish work at five',
        uz: "Chorshanba kuni ertalab 6:30 da uyg'onaman va ishni 5 da tugataman.",
        ipa: '/ɑːn ˈwenzdeɪ | aɪ weɪk ʌp æt sɪks ˈθɜːrti ɪn ðə ˈmɔːrnɪŋ/',
        focus: "'Wednesday' (/ˈwenzdeɪ/) so'zidagi 'd' harfi o'qilmaydi!",
        bank: ['On', 'Wednesday', 'I', 'wake', 'up', 'at', 'six', 'thirty', 'in', 'the', 'morning', 'and', 'finish', 'work', 'at', 'five'],
      },
      transform: {
        prompt: "O'zbekcha '-da' o'rniga to'g'ri predloglarni qo'ying: «We meet (soat 4-da) 4:00 (juma-da) Friday (avgust-da) August.»",
        answer: 'We meet at 4:00 on Friday in August',
        bank: ['We', 'meet', 'at', '4:00', 'on', 'Friday', 'in', 'August', 'to'],
        explanation: "at 4:00 (soat), on Friday (kun), in August (oy).",
      },
    },
  }),

  // ============================================================================
  // UNIT 6 (+ SECTION 1 BOSS CHECKPOINT)
  // ============================================================================
  buildMasterEnglishUnit({
    number: 6,
    sectionNumber: 1,
    sectionTitle: "Section 1: Rookie (Boshlang'ich — A0–A1.1)",
    cefr: 'A1.1',
    title: 'Taomlar va Sanaladigan/Sanalmaydigan Otlar',
    enTitle: 'Food, Café Ordering & Countable/Uncountable Nouns',
    color: 'emerald',
    xpReward: 180,
    communicativeGoal:
      "Sanaladigan va sanalmaydigan otlarni ajratish, 'some/any' ishlatish va kafeda 'I would like...' orqali xushmuomalalik bilan buyurtma berish.",
    grammarExplanation:
      "O'zbek tilida barcha otlar bir xil sanaladi («ikkita non», «ikkita ma'lumot»). Ingliz tilida esa suyuqliklar (water, tea, milk), donador va kesiladigan mahsulotlar (rice, bread, meat, sugar, cheese) hamda mavhum otlar (money, information, advice) SANALMAYDIGAN (uncountable) hisoblanadi! Ular 'a/an' olmaydi, ko'plik (-s) bo'lmaydi, darak gapda 'some', inkor va so'roqda 'any' bilan keladi.",
    patterns: [
      {
        type: 'Countable Nouns',
        formula: 'a / an / two / some / any + plural (-s)',
        example: 'an egg, three apples, Are there any chairs?',
        uz: 'bitta tuxum, uchta olma, stullar bormi?',
      },
      {
        type: 'Uncountable Nouns',
        formula: 'some / any / much / a cup of + singular noun',
        example: "some bread, a cup of green tea, There isn't any sugar.",
        uz: "bir oz non, bir piyola ko'k choy, umuman shakar yo'q.",
      },
      {
        type: 'Polite Ordering',
        formula: "I would like (I'd like) + noun / to + V1",
        example: 'I would like a cup of coffee and some water, please.',
        uz: 'Menga bir finjon qahva va bir oz suv bersangiz, iltimos.',
      },
    ],
    commonMistakes: [
      {
        wrong: 'Please bring me two breads and a tea.',
        right: 'Please bring me two pieces of bread and a cup of tea.',
        why: "'Bread' va 'tea' sanalmaydi; o'lchov idishlari (a cup of, a piece of) ishlatiladi.",
      },
      {
        wrong: 'Do you have some milk in the fridge?',
        right: 'Do you have any milk in the fridge?',
        why: "Ma'lumot so'ralayotgan so'roq gaplarda 'some' emas, 'any' ishlatiladi.",
      },
      {
        wrong: 'I like a salad right now, waiter.',
        right: 'I would like a salad right now, please.',
        why: "'I like' = umumiy yoqtiraman; hozir buyurtma berish uchun 'I would like' deyiladi.",
      },
    ],
    lexicon: [
      { term: 'bread', ipa: '/bred/', pos: 'noun [U]', uz: 'non', context: 'Uzbekistan is famous for its warm Samarkand bread.' },
      { term: 'rice / meat', ipa: '/raɪs/ • /miːt/', pos: 'noun [U]', uz: "guruch / go'sht", context: 'Palov has rice, meat, carrots, and onions.' },
      { term: 'water / milk', ipa: '/ˈwɔːtər/ • /mɪlk/', pos: 'noun [U]', uz: 'suv / sut', context: 'Can I have a glass of cold water, please?' },
      { term: 'sugar / salt', ipa: '/ˈʃʊɡər/ • /sɔːlt/', pos: 'noun [U]', uz: 'shakar / tuz', context: 'I drink coffee without sugar.' },
      { term: 'cheese / butter', ipa: '/tʃiːz/ • /ˈbʌtər/', pos: 'noun [U]', uz: "pishloq / sariyog'", context: 'There is some cheese and butter on the plate.' },
      { term: 'vegetable / fruit', ipa: '/ˈvedʒtəbl/ • /fruːt/', pos: 'noun', uz: 'sabzavot / meva', context: 'Fresh vegetables are healthy.' },
      { term: 'breakfast / lunch / dinner', ipa: '/ˈbrekfəst/ • /lʌntʃ/ • /ˈdɪnər/', pos: 'noun', uz: 'nonushta / tushlik / kechki ovqat', context: 'We have breakfast at 7:30 AM.' },
      { term: 'menu / bill', ipa: '/ˈmenjuː/ • /bɪl/', pos: 'noun', uz: 'taomnoma / hisob', context: 'Could we have the bill, please?' },
      { term: 'waiter / waitress', ipa: '/ˈweɪtər/ • /ˈweɪtrəs/', pos: 'noun', uz: 'ofitsiant', context: 'The waiter brings the menu quickly.' },
      { term: 'delicious', ipa: '/dɪˈlɪʃəs/', pos: 'adj.', uz: 'mazali, shirin', context: 'This soup is really delicious!' },
      { term: 'hungry / thirsty', ipa: '/ˈhʌŋɡri/ • /ˈθɜːrsti/', pos: 'adj.', uz: 'qorni och / chanqagan', context: 'Are you hungry or thirsty?' },
      { term: 'would like', ipa: '/wʊd laɪk/', pos: 'phr. verb', uz: 'xohlamoq (xushmuomalalik bilan)', context: 'What would you like for dessert?' },
    ],
    exercises: {
      pairs: [
        { en: 'a glass of water', uz: 'bir stakan suv' },
        { en: 'some bread', uz: 'bir oz non' },
        { en: 'the bill', uz: 'hisob' },
        { en: 'delicious', uz: 'mazali' },
        { en: 'hungry', uz: 'qorni och' },
        { en: 'thirsty', uz: 'chanqagan' },
      ],
      wbUzToEn: {
        prompt: "Menga bir choynak ko'k choy va bir oz yangi non bersangiz, iltimos.",
        answer: 'I would like a pot of green tea and some fresh bread please',
        bank: ['I', 'would', 'like', 'a', 'pot', 'of', 'green', 'tea', 'and', 'some', 'any', 'fresh', 'bread', 'please'],
        explanation: "'a pot of green tea' (bir choynak ko'k choy) va 'some fresh bread' (bir oz yangi non).",
      },
      wbEnToUz: {
        prompt: "We don't have any milk, but there is some cheese in the fridge.",
        answer: "Bizda umuman sut yo'q lekin muzlatkichda bir oz pishloq bor",
        bank: ['Bizda', 'umuman', 'sut', "yo'q", 'lekin', 'muzlatkichda', 'bir', 'oz', 'pishloq', 'bor'],
        explanation: "don't have any milk = umuman sut yo'q, some cheese = bir oz pishloq.",
      },
      fillBlanks: [
        {
          sentence: 'Would you like ___ coffee? — No, thanks. Do you have any herbal tea?',
          translation: 'Bir oz qahva xohlaysizmi? — Yoʻq, rahmat. Giyohli choyingiz bormi?',
          options: ['some', 'any', 'a'],
          answer: 'some',
          explanation: "Taklif savollarida ('Would you like...?') 'some' ishlatiladi.",
        },
        {
          sentence: 'Do you have ___ herbal tea?',
          translation: 'Sizda giyohli choy bormi?',
          options: ['any', 'a', 'many'],
          answer: 'any',
          explanation: "Oddiy so'roq gaplarda sanalmaydigan ot ('tea') bilan 'any' keladi.",
        },
      ],
      listenSpeak: {
        text: "Excuse me I'd like the chicken soup a green salad and a bottle of mineral water please",
        uz: "Kechirasiz, menga tovuqli sho'rva, yashil salat va bir shisha mineral suv bersangiz.",
        ipa: '/ɪkˈskjuːz miː | aɪd laɪk ðə ˈtʃɪkɪn suːp/',
        focus: "'vegetable' so'zi 4 bo'g'in emas, 3 bo'g'inda (/ˈvedʒtəbl/) o'qiladi!",
        bank: ['Excuse', 'me', "I'd", 'like', 'the', 'chicken', 'soup', 'a', 'green', 'salad', 'and', 'a', 'bottle', 'of', 'mineral', 'water', 'please'],
      },
      transform: {
        prompt: "3 ta sanalmaydigan ot xatosini tuzating: «I bought a bread, two milks, and some sugars.»",
        answer: 'I bought a loaf of bread two bottles of milk and some sugar',
        alternatives: ['I bought some bread two bottles of milk and some sugar'],
        bank: ['I', 'bought', 'a', 'loaf', 'of', 'bread', 'two', 'bottles', 'of', 'milk', 'and', 'some', 'sugar', 'sugars'],
        explanation: "bread, milk, sugar ko'plik (-s) olmaydi va o'lchov birligi bilan sanaladi.",
      },
    },
    checkpoint: {
      title: 'Section 1 Boss Checkpoint (A0–A1.1 Yakuniy Sinov)',
      chestTitle: 'Rookie A1.1 Oltin Xazinasi',
      challenges: [
        {
          type: 'translate_to_target',
          prompt: "Mening akam Toshkentdagi universitetda muhandis bo'lib ishlaydi va u ertalab soat sakkizda qahva ichadi.",
          sherikLine: 'Boss Checkpoint 1/3 (SVO + Articles + Prepositions):',
          correctAnswer: "My brother works as an engineer at a university in Tashkent and he drinks coffee at eight o'clock in the morning",
          wordBank: ['My', 'brother', 'works', 'as', 'an', 'engineer', 'at', 'a', 'university', 'in', 'Tashkent', 'and', 'he', 'drinks', 'coffee', 'at', 'eight', "o'clock", 'in', 'the', 'morning'],
          explanation: "an engineer (unli), a university (/juː/ undosh), in Tashkent, at eight o'clock, in the morning.",
        },
        {
          type: 'translate_to_target',
          prompt: "4 ta xatoni tuzating: «She have two childs, and her husband work in Sunday.»",
          sherikLine: 'Boss Checkpoint 2/3 (4 ta grammatik xatoni toping va tuzating):',
          correctAnswer: 'She has two children and her husband works on Sunday',
          wordBank: ['She', 'has', 'have', 'two', 'children', 'childs', 'and', 'her', 'husband', 'works', 'work', 'on', 'in', 'Sunday'],
          explanation: "have -> has, childs -> children, work -> works, in Sunday -> on Sunday.",
        },
        {
          type: 'fill_in_the_blank',
          prompt: 'Boss Checkpoint 3/3: Artikllar va Some/Any',
          sherikLine: "Bo'sh joylarga mos keluvchi ketma-ketlikni tanlang:",
          sentence: "I bought ___ umbrella and ___ bread. ___ umbrella is in my bag, but we don't have ___ butter.",
          translation: 'Men soyabon va bir oz non sotib oldim. Soyabon sumkamda, lekin bizda sariyogʻ yoʻq.',
          options: ['an, some, The, any', 'a, a, The, some', 'an, a, A, any'],
          answer: 'an, some, The, any',
          explanation: "an umbrella (ilk marta), some bread ([U] darak), The umbrella (ikkinchi marta aniq), any butter ([U] inkor).",
        },
      ],
    },
  }),

  // ============================================================================
  // UNIT 7
  // ============================================================================
  buildMasterEnglishUnit({
    number: 7,
    sectionNumber: 2,
    sectionTitle: 'Section 2: Explorer (Kashfiyotchi — A1.2)',
    cefr: 'A1.2',
    title: 'Kun Tartibi, Ravishlar va Inkor Gaplar',
    enTitle: 'Daily Routines, Frequency Adverbs & Negation',
    color: 'cyan',
    xpReward: 180,
    communicativeGoal:
      "Doimiylik ravishlarining (always, usually, never) gapdagi o'rnini bilish va 'don't / doesn't' bilan inkor gaplar tuzish.",
    grammarExplanation:
      "O'zbek tilida fe'lning bo'lishsiz shakli «-ma» qo'shimchasi bilan yasaladi. Ingliz tilida esa asosiy fe'ldan oldin «don't» yoki III shaxs birlikda «doesn't» qo'yiladi. ENG MUHIM QOIDA: «doesn't» qatnashgan gapda asosiy fe'ldagi «-s» tushib qoladi: «He works → He doesn't work» (✗ He doesn't works). Doimiylik ravishlari asosiy fe'ldan OLDIN (I always wake up), ammo «am/is/are» dan KEYIN (He is never late) keladi!",
    patterns: [
      {
        type: 'Negative I/You/We/They',
        formula: "Subject + do not (don't) + Base Verb (V1)",
        example: "We don't watch television in the morning.",
        uz: "Biz ertalab televizor ko'rmaymiz.",
      },
      {
        type: 'Negative He/She/It',
        formula: "Subject + does not (doesn't) + Base Verb (V1 — NO -s!)",
        example: "She doesn't drink coffee at night.",
        uz: 'U (ayol) kechasi qahva ichmaydi.',
      },
      {
        type: 'Frequency Adverb Placement',
        formula: 'Subject + Adverb + Main Verb | Subject + am/is/are + Adverb',
        example: 'I usually go to bed at 11:00. / He is always on time.',
        uz: "Men odatda 11:00 da uxlayman. / U doimo o'z vaqtida keladi.",
      },
    ],
    commonMistakes: [
      {
        wrong: "My brother doesn't likes fast food.",
        right: "My brother doesn't like fast food.",
        why: "'Doesn't' dan keyin fe'l har doim V1 shaklda keladi, '-s' qo'shilmaydi.",
      },
      {
        wrong: "I don't never arrive late.",
        right: "I never arrive late. / I don't ever arrive late.",
        why: "Ingliz tilida bitta gapda ikkita inkor ('don't' + 'never') ishlatilmaydi!",
      },
      {
        wrong: 'She goes always to work by bus.',
        right: 'She always goes to work by bus.',
        why: "Doimiylik ravishi (always) asosiy fe'ldan (goes) oldin turishi shart.",
      },
    ],
    lexicon: [
      { term: 'wake up / get up', ipa: '/weɪk ʌp/ • /ɡet ʌp/', pos: 'phr. verb', uz: "uyg'onmoq / o'rnidan turmoq", context: 'I wake up at 6:00, but I get up at 6:15.' },
      { term: 'take a shower', ipa: '/teɪk ə ˈʃaʊər/', pos: 'phr.', uz: 'dush qabul qilmoq', context: 'He takes a shower every morning.' },
      { term: 'get dressed', ipa: '/ɡet drest/', pos: 'phr.', uz: 'kiyinmoq', context: 'The children get dressed quickly before school.' },
      { term: 'leave home', ipa: '/liːv hoʊm/', pos: 'phr.', uz: 'uydan chiqmoq', context: 'She leaves home at 8:00 AM.' },
      { term: 'arrive at', ipa: '/əˈraɪv æt/', pos: 'verb', uz: 'yetib kelmoq', context: 'We always arrive at the office on time.' },
      { term: 'always (100%)', ipa: '/ˈɔːlweɪz/', pos: 'adv.', uz: 'har doim, doimo', context: 'My mother always makes breakfast for us.' },
      { term: 'usually (80%)', ipa: '/ˈjuːʒuəli/', pos: 'adv.', uz: 'odatda', context: 'I usually walk to the metro station.' },
      { term: 'often (60%)', ipa: '/ˈɔːfn/', pos: 'adv.', uz: 'tez-tez', context: 'They often visit their grandparents on Sundays.' },
      { term: 'sometimes (40%)', ipa: '/ˈsʌmtaɪmz/', pos: 'adv.', uz: "ba'zan, gohida", context: 'He sometimes works from home on Fridays.' },
      { term: 'rarely / seldom (10%)', ipa: '/ˈrerli/ • /ˈseldəm/', pos: 'adv.', uz: 'kamdan-kam', context: 'She rarely eats sweet desserts.' },
      { term: 'never (0%)', ipa: '/ˈnevər/', pos: 'adv.', uz: 'hech qachon', context: 'My father never smokes.' },
      { term: 'clean / tidy', ipa: '/kliːn/ • /ˈtaɪdi/', pos: 'verb/adj.', uz: 'tozalamoq, tartibga keltirmoq', context: 'We clean our house on Saturday morning.' },
    ],
    exercises: {
      pairs: [
        { en: 'always', uz: 'har doim' },
        { en: 'usually', uz: 'odatda' },
        { en: 'often', uz: 'tez-tez' },
        { en: 'sometimes', uz: "ba'zan" },
        { en: 'rarely', uz: 'kamdan-kam' },
        { en: 'never', uz: 'hech qachon' },
      ],
      wbUzToEn: {
        prompt: 'U (erkak) yakshanba kuni ishlamaydi va hech qachon darsga kechikmaydi.',
        answer: "He doesn't work on Sunday and he is never late for class",
        bank: ['He', "doesn't", "don't", 'work', 'works', 'on', 'Sunday', 'and', 'he', 'is', 'never', 'late', 'for', 'class'],
        explanation: "'doesn't work' (V1) va 'is never late' ('is' dan keyin 'never').",
      },
      wbEnToUz: {
        prompt: "My sister usually wakes up early, but she doesn't drink coffee.",
        answer: "Mening opam odatda erta uyg'onadi lekin u qahva ichmaydi",
        bank: ['Mening', 'opam', 'odatda', 'erta', "uyg'onadi", 'lekin', 'u', 'qahva', 'ichmaydi', 'ichadi'],
        explanation: "usually wakes up early = odatda erta uyg'onadi, doesn't drink = ichmaydi.",
      },
      fillBlanks: [
        {
          sentence: 'Farhod ___ have a car, so he always takes the metro.',
          translation: "Farhodning mashinasi yo'q, shuning uchun u doim metroda yuradi.",
          options: ["doesn't", "don't", "isn't"],
          answer: "doesn't",
          explanation: "Farhod (he) III shaxs birlikda bo'lgani uchun 'doesn't have' ishlatiladi.",
        },
        {
          sentence: 'Our teacher ___ patient with beginners.',
          translation: "Bizning o'qituvchimiz yangi boshlovchilarga doimo sabrli.",
          options: ['is always', 'always is', 'always be'],
          answer: 'is always',
          explanation: "Doimiylik ravishi 'am/is/are' fe'lidan KEYIN keladi: 'is always'.",
        },
      ],
      listenSpeak: {
        text: "I usually wake up at six I never skip breakfast and my sister doesn't work on Saturdays",
        uz: "Men odatda oltida uyg'onaman, nonushtani hech qachon o'tkazib yubormayman va opam shanba kunlari ishlamaydi.",
        ipa: '/aɪ ˈjuːʒuəli weɪk ʌp æt sɪks/',
        focus: "'often' (/ˈɔːfn/) so'zida 't' tovushi ko'pincha o'qilmaydi.",
        bank: ['I', 'usually', 'wake', 'up', 'at', 'six', 'I', 'never', 'skip', 'breakfast', 'and', 'my', 'sister', "doesn't", 'work', 'on', 'Saturdays'],
      },
      transform: {
        prompt: "Ikkita xatoni tuzating: «She doesn't never eats fast food.»",
        answer: 'She never eats fast food',
        alternatives: ["She doesn't ever eat fast food"],
        bank: ['She', 'never', 'eats', 'eat', 'fast', 'food', "doesn't"],
        explanation: "Qo'sh inkor ishlatilmaydi: 'She never eats fast food' (yoki 'She doesn't ever eat fast food').",
      },
    },
  }),

  // ============================================================================
  // UNIT 8
  // ============================================================================
  buildMasterEnglishUnit({
    number: 8,
    sectionNumber: 2,
    sectionTitle: 'Section 2: Explorer (Kashfiyotchi — A1.2)',
    cefr: 'A1.2',
    title: "So'roq Gaplar: Do / Does va So'roq So'zlar",
    enTitle: 'Asking Questions: Yes/No & Wh- Questions',
    color: 'cyan',
    xpReward: 190,
    communicativeGoal:
      "Present Simple zamonida 'Do/Does' va maxsus so'roq so'zlar (What, Where, When, Why, How) yordamida ravon savol berish.",
    grammarExplanation:
      "O'zbek tilida so'roq gap kesimga «-mi» qo'shish bilan yasaladi va gap tartibi o'zgarmaydi. Ingliz tilida esa EGAdan oldin yordamchi fe'l (Do yoki Does) chiqishi SHART (inversiya): «Do you speak English?», «Does she live here?». Maxsus so'roq so'z (Where, What time, Why, How often) esa «Do/Does» dan ham oldin, gapning eng boshiga qo'yiladi: [Wh- Word] + [do / does] + [Subject] + [Base Verb (V1)]?",
    patterns: [
      {
        type: 'Yes/No Question',
        formula: 'Do (I/you/we/they) / Does (he/she/it) + Subject + V1?',
        example: "Does your brother work in IT? — Yes, he does. / No, he doesn't.",
        uz: "Akangiz IT sohasida ishlaydimi? — Ha. / Yo'q.",
      },
      {
        type: 'Wh- Question',
        formula: 'Question Word + do / does + Subject + V1?',
        example: 'Where do you live? / What time does the train leave?',
        uz: "Qayerda yashaysiz? / Poyezd soat nechada jo'naydi?",
      },
      {
        type: 'Be vs. Do Contrast',
        formula: 'Are you ready? (Adj/Noun) vs. Do you work here? (Verb)',
        example: 'Why are you tired? vs. Why do you wake up so early?',
        uz: "Nega charchagansiz? vs. Nega bunchalik erta uyg'onasiz?",
      },
    ],
    commonMistakes: [
      {
        wrong: 'Where you live? / What time the lesson starts?',
        right: 'Where do you live? / What time does the lesson start?',
        why: "So'roq gaplarda egadan oldin 'do' yoki 'does' yordamchi fe'li tushib qolmasligi kerak.",
      },
      {
        wrong: 'Are you speak English?',
        right: 'Do you speak English?',
        why: "'Speak' harakat fe'li bo'lgani uchun 'Are' emas, 'Do' bilan so'raladi.",
      },
      {
        wrong: 'Does she lives in Samarkand?',
        right: 'Does she live in Samarkand?',
        why: "'Does' bor joyda asosiy fe'lga '-s' qo'shilmaydi.",
      },
    ],
    lexicon: [
      { term: 'what / which', ipa: '/wʌt/ • /wɪtʃ/', pos: 'pron./det.', uz: 'nima, qanday / qaysi', context: 'Which language do you want to learn next?' },
      { term: 'where', ipa: '/wer/', pos: 'adv.', uz: 'qayerda, qayerga', context: 'Where does your best friend work?' },
      { term: 'when / what time', ipa: '/wen/ • /wʌt taɪm/', pos: 'adv./phr.', uz: 'qachon / soat nechada', context: 'What time do you finish work on Fridays?' },
      { term: 'why / because', ipa: '/waɪ/ • /bɪˈkɔːz/', pos: 'adv./conj.', uz: 'nega / chunki', context: 'Why do you study English? — Because I want an international job.' },
      { term: 'who / whose', ipa: '/huː/ • /huːz/', pos: 'pron./det.', uz: 'kim / kimning', context: 'Whose dictionary is this on the table?' },
      { term: 'how / how often', ipa: '/haʊ/ • /haʊ ˈɔːfn/', pos: 'adv.', uz: 'qanday / qanchalik tez-tez', context: 'How often do you practice speaking?' },
      { term: 'how much / how many', ipa: '/haʊ mʌtʃ/ • /haʊ ˈmeni/', pos: 'phr.', uz: 'qancha / nechta', context: 'How much does this jacket cost?' },
      { term: 'spend (time/money)', ipa: '/spend/', pos: 'verb', uz: 'sarflamoq (vaqt/pul)', context: 'How much time do you spend on your phone?' },
      { term: 'mean', ipa: '/miːn/', pos: 'verb', uz: "anglatmoq, ma'no bildirmoq", context: 'What does this word mean in Uzbek?' },
      { term: 'spell', ipa: '/spel/', pos: 'verb', uz: 'harflab aytmoq', context: 'How do you spell your surname?' },
      { term: 'prefer', ipa: '/prɪˈfɜːr/', pos: 'verb', uz: "afzal ko'rmoq", context: 'Do you prefer tea or coffee?' },
      { term: 'free time', ipa: '/friː taɪm/', pos: 'noun phr.', uz: "bo'sh vaqt", context: 'What do you do in your free time?' },
    ],
    exercises: {
      pairs: [
        { en: 'What time', uz: 'Soat nechada' },
        { en: 'How often', uz: 'Qanchalik tez-tez' },
        { en: 'Whose', uz: 'Kimning' },
        { en: 'Why', uz: 'Nega' },
        { en: 'Because', uz: 'Chunki' },
        { en: 'How many', uz: 'Nechta' },
      ],
      wbUzToEn: {
        prompt: "Bu so'z o'zbek tilida nimani anglatadi va uni qanday talaffuz qilasiz?",
        answer: 'What does this word mean in Uzbek and how do you pronounce it',
        bank: ['What', 'does', 'do', 'this', 'word', 'mean', 'means', 'in', 'Uzbek', 'and', 'how', 'you', 'pronounce', 'it'],
        explanation: "'this word' (it) uchun 'What does this word mean', 'you' uchun 'how do you pronounce it'.",
      },
      wbEnToUz: {
        prompt: 'How often does your brother go to the gym after work?',
        answer: 'Akangiz ishdan keyin sport zaliga qanchalik tez-tez boradi',
        bank: ['Akangiz', 'ishdan', 'keyin', 'sport', 'zaliga', 'qanchalik', 'tez-tez', 'boradi', 'qachon'],
        explanation: "How often = qanchalik tez-tez, after work = ishdan keyin.",
      },
      fillBlanks: [
        {
          sentence: 'Where ___ your parents live, and how often do you visit them?',
          translation: 'Ota-onangiz qayerda yashaydilar va ularni qanchalik tez-tez koʻrgani borasiz?',
          options: ['do', 'does', 'are'],
          answer: 'do',
          explanation: "'Your parents' (they) ko'plikda va 'live' harakat fe'li bo'lgani uchun 'do' ishlatiladi.",
        },
        {
          sentence: 'Why is Nodira learning English? — ___ she works in tourism.',
          translation: "Nega Nodira ingliz tilini o'rganyapti? — Chunki u turizm sohasida ishlaydi.",
          options: ['Because', 'Why', 'How'],
          answer: 'Because',
          explanation: "'Why' (nega) savoliga javob berishda 'Because' (chunki) ishlatiladi.",
        },
      ],
      listenSpeak: {
        text: 'What time does the library open and how many books can I borrow',
        uz: 'Kutubxona soat nechada ochiladi va nechta kitob olib turishim mumkin?',
        ipa: '/wʌt taɪm dʌz ðə ˈlaɪbreri ˈoʊpən/',
        focus: "Wh- so'roq gaplarning oxirida ohang pasayadi (falling intonation).",
        bank: ['What', 'time', 'does', 'the', 'library', 'open', 'and', 'how', 'many', 'books', 'can', 'I', 'borrow'],
      },
      transform: {
        prompt: "Ajratib ko'rsatilgan qismga savol tuzing: «Jasur goes to work [by metro] every morning.»",
        answer: 'How does Jasur go to work every morning',
        bank: ['How', 'Where', 'does', 'do', 'Jasur', 'go', 'goes', 'to', 'work', 'every', 'morning'],
        explanation: "'by metro' (qanday?) uchun 'How does Jasur go...' (goes -> go!).",
      },
    },
  }),

  // ============================================================================
  // UNIT 9
  // ============================================================================
  buildMasterEnglishUnit({
    number: 9,
    sectionNumber: 2,
    sectionTitle: 'Section 2: Explorer (Kashfiyotchi — A1.2)',
    cefr: 'A1.2',
    title: 'Hozirgi Davomli va Oddiy Zamon Farqi',
    enTitle: 'Present Continuous vs. Present Simple',
    color: 'cyan',
    xpReward: 190,
    communicativeGoal:
      "Ayni damda davom etayotgan harakatni (am/is/are + V-ing) doimiy odatdan farqlash va Stative fe'llarni bilish.",
    grammarExplanation:
      "O'zbek tilida «-yap-» / «-moqda» qo'shimchasi («Men o'qiyapman») ayni damda sodir bo'layotgan harakatni bildiradi — ingliz tilida bunga Present Continuous (am / is / are + V-ing) mos keladi. Doimiy odatlar («Men har kuni o'qiyman») esa Present Simple (I read every day) zamonida bo'ladi. DIQQAT: His-tuyg'u va aqliy holat fe'llari (Stative Verbs: know, understand, want, need, like, believe) hech qachon -ing olmaydi!",
    patterns: [
      {
        type: 'Present Continuous (Now)',
        formula: 'Subject + am / is / are + V-ing (now, right now, Look!)',
        example: 'Look! It is snowing outside, and the children are playing.',
        uz: "Qarang! Tashqarida qor yog'yapti va bolalar o'ynashyapti.",
      },
      {
        type: 'Present Simple (Habit/Fact)',
        formula: 'Subject + V1 / V-s (every day, usually, on Mondays)',
        example: 'It often snows in January, and children love snow.',
        uz: "Yanvarda tez-tez qor yog'adi va bolalar qorni yaxshi ko'radilar.",
      },
      {
        type: 'Stative Verbs (NO -ing)',
        formula: 'know, understand, want, need, like, love, believe',
        example: 'I need your help right now. / Do you understand this rule now?',
        uz: 'Menga hozirning oʻzida yordamingiz kerak. / Hozir bu qoidani tushunyapsizmi?',
      },
    ],
    commonMistakes: [
      {
        wrong: 'Listen! Someone knocks at the door.',
        right: 'Listen! Someone is knocking at the door.',
        why: "'Listen!' ayni damda sodir bo'layotgan jarayonni ko'rsatadi (Present Continuous).",
      },
      {
        wrong: 'I am wanting to drink water right now.',
        right: 'I want to drink water right now.',
        why: "'Want', 'need', 'know', 'understand' kabi holat fe'llari (-ing) davomli zamonda ishlatilmaydi.",
      },
      {
        wrong: 'She working at the moment.',
        right: 'She is working at the moment.',
        why: "Present Continuous zamonida 'am/is/are' yordamchi fe'li tushib qolmasligi shart.",
      },
    ],
    lexicon: [
      { term: 'right now / at the moment', ipa: '/raɪt naʊ/ • /æt ðə ˈmoʊmənt/', pos: 'adv. phr.', uz: "hozirning o'zida / ayni damda", context: "She can't answer the phone because she is driving right now." },
      { term: 'wear', ipa: '/wer/', pos: 'verb', uz: 'kiymoq', context: 'He usually wears a suit, but today he is wearing jeans.' },
      { term: 'rain / snow', ipa: '/reɪn/ • /snoʊ/', pos: 'verb/noun', uz: "yomg'ir / qor yog'moq", context: 'Take your coat; it is raining heavily outside.' },
      { term: 'wait for', ipa: '/weɪt fɔːr/', pos: 'phr. verb', uz: 'kutmoq (...ni)', context: 'Who are you waiting for at the entrance?' },
      { term: 'listen to', ipa: '/ˈlɪsn tuː/', pos: 'phr. verb', uz: 'tinglamoq (...ni)', context: 'I am listening to an English podcast right now.' },
      { term: 'look at / look for', ipa: '/lʊk æt/ • /lʊk fɔːr/', pos: 'phr. verb', uz: 'qaramoq / qidirmoq', context: 'What are you looking for? — I am looking for my glasses.' },
      { term: 'understand', ipa: '/ˌʌndərˈstænd/', pos: 'verb [stative]', uz: 'tushunmoq', context: 'Do you understand the difference between these two tenses now?' },
      { term: 'know', ipa: '/noʊ/', pos: 'verb [stative]', uz: 'bilmoq, tanimoq', context: 'I know the answer to this question.' },
      { term: 'need', ipa: '/niːd/', pos: 'verb [stative]', uz: 'muhtoj boʻlmoq, kerak', context: 'We need more time to finish the project.' },
      { term: 'believe', ipa: '/bɪˈliːv/', pos: 'verb [stative]', uz: 'ishonmoq', context: 'I believe you are telling the truth.' },
      { term: 'prepare', ipa: '/prɪˈper/', pos: 'verb', uz: 'tayyorlanmoq', context: 'The students are preparing for their final exam this week.' },
      { term: 'call', ipa: '/kɔːl/', pos: 'verb/noun', uz: "qo'ng'iroq qilmoq", context: 'Quiet, please! My boss is calling me right now.' },
    ],
    exercises: {
      pairs: [
        { en: 'I read every day', uz: "Men har kuni o'qiyman" },
        { en: 'I am reading now', uz: "Men hozir o'qiyapman" },
        { en: 'look at', uz: 'qaramoq' },
        { en: 'look for', uz: 'qidirmoq' },
        { en: 'wait for', uz: 'kutmoq' },
        { en: 'understand', uz: 'tushunmoq' },
      ],
      wbUzToEn: {
        prompt: 'Odatda u ishga avtobusda boradi, lekin bugun u taksida ketyapti.',
        answer: 'Usually he goes to work by bus but today he is going by taxi',
        bank: ['Usually', 'he', 'goes', 'go', 'to', 'work', 'by', 'bus', 'but', 'today', 'is', 'going', 'taxi'],
        explanation: "Odatda (Usually) -> goes (Present Simple); bugun (today) -> is going (Present Continuous).",
      },
      wbEnToUz: {
        prompt: 'What are you looking for? — I am looking for my passport, and I need it right now!',
        answer: "Nima qidiryapsiz Men pasportimni qidiryapman va u menga hozirning o'zida kerak",
        bank: ['Nima', 'qidiryapsiz', 'Men', 'pasportimni', 'qidiryapman', 'va', 'u', 'menga', 'hozirning', "o'zida", 'kerak'],
        explanation: "looking for = qidiryapman, need = kerak (stative verb).",
      },
      fillBlanks: [
        {
          sentence: 'Be quiet! The baby ___ right now.',
          translation: 'Tinchlaning! Chaqaloq hozir uxlayapti.',
          options: ['is sleeping', 'sleeps', 'sleeping'],
          answer: 'is sleeping',
          explanation: "'Be quiet!' va 'right now' ayni damdagi jarayonni bildiradi: is sleeping.",
        },
        {
          sentence: 'Excuse me, I ___ this word; what does it mean?',
          translation: "Kechirasiz, men bu so'zni tushunmayapman; u nimani anglatadi?",
          options: ["don't understand", 'am not understanding', "doesn't understand"],
          answer: "don't understand",
          explanation: "'Understand' va 'mean' stative fe'llar bo'lgani uchun '-ing' olmaydi!",
        },
      ],
      listenSpeak: {
        text: 'Look It is raining outside so I am taking an umbrella and waiting for a taxi',
        uz: "Qarang! Tashqarida yomg'ir yog'yapti, shuning uchun soyabon olyapman va taksi kutyapman.",
        ipa: '/lʊk | ɪt ɪz ˈreɪnɪŋ aʊtˈsaɪd/',
        focus: "'-ing' qo'shimchasini burun orqali /ŋ/ deb talaffuz qiling, oxirida qattiq /ɡ/ aytmang.",
        bank: ['Look', 'It', 'is', 'raining', 'outside', 'so', 'I', 'am', 'taking', 'an', 'umbrella', 'and', 'waiting', 'for', 'a', 'taxi'],
      },
      transform: {
        prompt: "Hozirgi davomli zamonga ('right now') o'tkazing: «She writes reports every afternoon.»",
        answer: 'She is writing reports right now',
        alternatives: ['She is writing a report right now'],
        bank: ['She', 'is', 'are', 'writing', 'writes', 'reports', 'right', 'now'],
        explanation: "writes -> is writing ... right now.",
      },
    },
  }),

  // ============================================================================
  // UNIT 10
  // ============================================================================
  buildMasterEnglishUnit({
    number: 10,
    sectionNumber: 2,
    sectionTitle: 'Section 2: Explorer (Kashfiyotchi — A1.2)',
    cefr: 'A1.2',
    title: 'Qobiliyat, Ruxsat va Buyruq Mayli: Can / Could',
    enTitle: "Can / Can't, Abilities, Polite Requests & Imperatives",
    color: 'cyan',
    xpReward: 180,
    communicativeGoal:
      "O'zbekcha '-(a) olmoq' konstruksiyasini 'can / can't' bilan ifodalash, 'Could you...?' orqali iltimos qilish va buyruq gaplar tuzish.",
    grammarExplanation:
      "O'zbek tilida qobiliyat «-(a) olmoq» yordamida ifodalanadi («suza olaman», «gapira oladi»). Ingliz tilida buning uchun «can» (inkori: cannot / can't) modal fe'li ishlatiladi. 3 ta oltin qoida: 1. Barcha shaxslar uchun bir xil — «he cans» deb «-s» qo'shilmaydi! 2. Undan keyin fe'l «to» yuklamasisiz keladi: «I can swim» (✗ I can to swim). 3. So'roq va inkorda «do/does» ishlatilmaydi: «Can you help me?».",
    patterns: [
      {
        type: 'Ability (+ / -)',
        formula: "Subject + can / cannot (can't) + Base Verb (V1)",
        example: "She can speak three languages, but she can't drive a car.",
        uz: 'U uchta tilda gapira oladi, lekin mashina hayday olmaydi.',
      },
      {
        type: 'Polite Requests (?)',
        formula: 'Can / Could + you + V1, please?',
        example: 'Could you speak more slowly, please? / Can I pay by card?',
        uz: "Iltimos, sekinroq gapira olasizmi? / Karta orqali to'lasam bo'ladimi?",
      },
      {
        type: 'Imperatives (+ / -)',
        formula: "Base Verb (V1)! / Don't + Base Verb (V1)!",
        example: "Turn left at the traffic lights. / Don't forget your ticket!",
        uz: 'Svetoforda chapga buriling. / Chiptangizni unutmang!',
      },
    ],
    commonMistakes: [
      {
        wrong: 'He cans play the guitar very well.',
        right: 'He can play the guitar very well.',
        why: "Modal fe'llarga (can, could, must, should) he/she/it bilan '-s' qo'shilmaydi.",
      },
      {
        wrong: 'Can you to send me the document?',
        right: 'Can you send me the document?',
        why: "'Can' va 'could' dan keyin 'to' ishlatilmaydi.",
      },
      {
        wrong: 'Not open the window, it is cold!',
        right: "Don't open the window, it is cold!",
        why: "Bo'lishsiz buyruq gaplar 'Don't + V1' bilan yasaladi.",
      },
    ],
    lexicon: [
      { term: "can / can't", ipa: '/kæn/ • /kænt/', pos: 'modal verb', uz: '...-a olmoq / ...-a olmaslik', context: "I can swim well, but I can't ski." },
      { term: 'could', ipa: '/kʊd/', pos: 'modal verb', uz: '...-a olardingizmi (xushmuomala)', context: 'Could you repeat that sentence, please?' },
      { term: 'drive', ipa: '/draɪv/', pos: 'verb', uz: 'haydamoq', context: 'Can your sister drive a manual car?' },
      { term: 'swim', ipa: '/swɪm/', pos: 'verb', uz: 'suzmoq', context: 'The children can swim across the pool.' },
      { term: 'play (an instrument)', ipa: '/pleɪ/', pos: 'verb', uz: 'chalmoq / oʻynamoq', context: 'My grandfather can play the dutar beautifully.' },
      { term: 'fix / repair', ipa: '/fɪks/ • /rɪˈper/', pos: 'verb', uz: "tuzatmoq, ta'mirlamoq", context: 'Can you fix this broken printer?' },
      { term: 'translate', ipa: '/trænzˈleɪt/', pos: 'verb', uz: 'tarjima qilmoq', context: 'She can translate legal documents from English into Uzbek.' },
      { term: 'remember / forget', ipa: '/rɪˈmembər/ • /fərˈɡet/', pos: 'verb', uz: 'eslamoq / unutmoq', context: "Don't forget to lock the door!" },
      { term: 'slowly / quickly', ipa: '/ˈsloʊli/ • /ˈkwɪkli/', pos: 'adv.', uz: 'sekin / tez', context: 'Please read the instructions carefully and slowly.' },
      { term: 'well / badly', ipa: '/wel/ • /ˈbædli/', pos: 'adv.', uz: 'yaxshi / yomon (ravish)', context: 'He cooks very well.' },
      { term: 'loudly / quietly', ipa: '/ˈlaʊdli/ • /ˈkwaɪətli/', pos: 'adv.', uz: 'baland / past ovozda', context: 'Please speak quietly in the library.' },
      { term: 'borrow / lend', ipa: '/ˈbɑːroʊ/ • /lend/', pos: 'verb', uz: 'vaqtincha olmoq / berib turmoq', context: 'Can I borrow your pen for a minute?' },
    ],
    exercises: {
      pairs: [
        { en: 'can speak', uz: 'gapira oladi' },
        { en: "can't drive", uz: 'hayday olmaydi' },
        { en: "Don't forget!", uz: 'Unutmang!' },
        { en: 'slowly', uz: 'sekin' },
        { en: 'well', uz: 'yaxshi (ravish)' },
        { en: 'borrow', uz: 'vaqtincha olmoq' },
      ],
      wbUzToEn: {
        prompt: 'Iltimos, sekinroq gapira olasizmi? Men sizni yaxshi eshita olmayapman.',
        answer: "Could you speak more slowly please I can't hear you well",
        bank: ['Could', 'you', 'speak', 'more', 'slowly', 'please', 'I', "can't", "don't", 'hear', 'well', 'good'],
        explanation: "'Could you speak more slowly, please?' va fe'lni tavsiflash uchun 'well' ravishi ('good' emas).",
      },
      wbEnToUz: {
        prompt: "Don't park your car here; you can park behind the building.",
        answer: "Mashinangizni bu yerga qo'ymang uni bino orqasiga qo'yishingiz mumkin",
        bank: ['Mashinangizni', 'bu', 'yerga', "qo'ymang", 'uni', 'bino', 'orqasiga', "qo'yishingiz", 'mumkin'],
        explanation: "Don't park = qo'ymang, you can park = qo'yishingiz mumkin.",
      },
      fillBlanks: [
        {
          sentence: 'Rustam speaks English very ___, and he can translate fast.',
          translation: 'Rustam ingliz tilida juda yaxshi gapiradi va tez tarjima qila oladi.',
          options: ['well', 'good', 'best'],
          answer: 'well',
          explanation: "'Speaks' fe'lini sifat ('good') emas, ravish ('well') aniqlab keladi.",
        },
        {
          sentence: '___ touch the hot stove!',
          translation: 'Issiq plitaga tegmang!',
          options: ["Don't", 'Not', "Doesn't"],
          answer: "Don't",
          explanation: "Bo'lishsiz buyruq gap 'Don't + V1' bilan boshlanadi.",
        },
      ],
      listenSpeak: {
        text: "I can understand spoken English well but I can't write formal letters yet",
        uz: "Og'zaki ingliz tilini yaxshi tushuna olaman, lekin hali rasmiy xatlar yoza olmayman.",
        ipa: '/aɪ kən ˌʌndərˈstænd ˈspoʊkən ˈɪŋɡlɪʃ wel | bʌt aɪ kænt raɪt/',
        focus: "Darak gapda 'can' urg'usiz (/kən/), inkorda 'can't' kuchli urg'uli (/kænt/) aytiladi!",
        bank: ['I', 'can', 'understand', 'spoken', 'English', 'well', 'but', 'I', "can't", 'write', 'formal', 'letters', 'yet'],
      },
      transform: {
        prompt: "'Could' yordamida xushmuomala iltimosga aylantiring: «Open the window!»",
        answer: 'Could you open the window please',
        bank: ['Could', 'you', 'to', 'open', 'opens', 'the', 'window', 'please'],
        explanation: "Could you + V1 (open) ..., please?",
      },
    },
  }),

  // ============================================================================
  // UNIT 11
  // ============================================================================
  buildMasterEnglishUnit({
    number: 11,
    sectionNumber: 2,
    sectionTitle: 'Section 2: Explorer (Kashfiyotchi — A1.2)',
    cefr: 'A1.2',
    title: "Shahar Bo'ylab Harakat va Yo'nalishlar: There Is / Are",
    enTitle: "City Navigation, 'There Is / There Are' & Directions",
    color: 'cyan',
    xpReward: 190,
    communicativeGoal:
      "Biror joyda narsa/ob'ekt borligini 'There is / There are' orqali aytish va shahar ichida yo'l ko'rsatish.",
    grammarExplanation:
      "O'zbek tilida biror joyda narsa borligini aytishda gap O'RIN bilan boshlanib, «bor / yo'q» bilan tugaydi: «Ko'chamizda yangi dorixona bor». Ingliz tilida esa bunday gaplar maxsus «There is» (birlik) yoki «There are» (ko'plik) bilan boshlanadi, joy esa gapning OXIRIGA qo'yiladi: «There is a new pharmacy on our street». Eslab qoling: «Have/has» shaxsning mulki uchun, «There is/are» esa makondagi mavjudlik uchun ishlatiladi!",
    patterns: [
      {
        type: 'Existence Singular / Uncountable',
        formula: "There is (There's) / There isn't + a/an/some + Noun + Place",
        example: 'There is a metro station next to the museum.',
        uz: 'Muzey yonida metro bekati bor.',
      },
      {
        type: 'Existence Plural',
        formula: "There are / There aren't + some/many/any + Plural Noun + Place",
        example: "There aren't any banks on this street.",
        uz: "Bu ko'chada umuman banklar yo'q.",
      },
      {
        type: 'Existential Questions',
        formula: 'Is there a/any...? / Are there any...? / How many... are there?',
        example: 'Is there a pharmacy near here? — Yes, there is.',
        uz: 'Bu yerning yaqinida dorixona bormi? — Ha, bor.',
      },
    ],
    commonMistakes: [
      {
        wrong: 'In our city has many beautiful parks.',
        right: 'There are many beautiful parks in our city.',
        why: "Biror joyda narsa borligini aytishda 'has' emas, 'There is / There are' ishlatiladi.",
      },
      {
        wrong: 'There is three bedrooms in this apartment.',
        right: 'There are three bedrooms in this apartment.',
        why: "Ot ko'plikda ('three bedrooms') bo'lgani uchun 'There are' bo'lishi shart.",
      },
      {
        wrong: 'Go straight and turn to right.',
        right: 'Go straight and turn right.',
        why: "'Turn left' va 'turn right' birikmalarida 'to' predlogi ishlatilmaydi.",
      },
    ],
    lexicon: [
      { term: 'pharmacy (drugstore)', ipa: '/ˈfɑːrməsi/', pos: 'noun', uz: 'dorixona', context: 'Is there a 24-hour pharmacy near the hospital?' },
      { term: 'hospital', ipa: '/ˈhɑːspɪtl/', pos: 'noun', uz: 'shifoxona, kasalxona', context: 'The hospital is across from the park.' },
      { term: 'post office / bank', ipa: '/poʊst ˈɔːfɪs/ • /bæŋk/', pos: 'noun', uz: 'pochta / bank', context: 'The bank is between the post office and the hotel.' },
      { term: 'supermarket / bazaar', ipa: '/ˈsuːpərmɑːrkɪt/ • /bəˈzɑːr/', pos: 'noun', uz: 'supermarket / bozor', context: 'You can buy fresh fruit at the bazaar.' },
      { term: 'bridge / crossroads', ipa: '/brɪdʒ/ • /ˈkrɔːsroʊdz/', pos: 'noun', uz: "ko'prik / chorraha", context: 'Go over the bridge and stop at the crossroads.' },
      { term: 'traffic lights', ipa: '/ˈtræfɪk laɪts/', pos: 'noun pl.', uz: 'svetofor', context: 'Turn left at the second traffic lights.' },
      { term: 'next to / beside', ipa: '/nekst tuː/ • /bɪˈsaɪd/', pos: 'prep.', uz: 'yonida, shundoq yonboshida', context: 'Our office is right next to the metro entrance.' },
      { term: 'between', ipa: '/bɪˈtwiːn/', pos: 'prep.', uz: "orasida, o'rtasida (ikki narsa)", context: 'The café is between the bookstore and the cinema.' },
      { term: 'opposite / across from', ipa: '/ˈɑːpəzɪt/ • /əˈkrɔːs frʌm/', pos: 'prep.', uz: "ro'parasida", context: 'The bus stop is opposite the university gate.' },
      { term: 'behind / in front of', ipa: '/bɪˈhaɪnd/ • /ɪn frʌnt ʌv/', pos: 'prep.', uz: 'orqasida / oldida', context: 'There is a small garden behind our house.' },
      { term: 'go straight (ahead)', ipa: '/ɡoʊ streɪt/', pos: 'phr.', uz: "to'g'riga yurmoq", context: 'Go straight ahead for two hundred meters.' },
      { term: 'on the corner (of)', ipa: '/ɑːn ðə ˈkɔːrnər/', pos: 'phr.', uz: 'burchagida', context: 'There is a bakery on the corner of Navoi Street.' },
    ],
    exercises: {
      pairs: [
        { en: 'next to', uz: 'yonida' },
        { en: 'between', uz: "o'rtasida" },
        { en: 'opposite', uz: "ro'parasida" },
        { en: 'behind', uz: 'orqasida' },
        { en: 'go straight', uz: "to'g'riga yurmoq" },
        { en: 'traffic lights', uz: 'svetofor' },
      ],
      wbUzToEn: {
        prompt: "Kechirasiz, bu yerning yaqinida bank bormi? — Ha, muzeyning ro'parasida bitta bank bor.",
        answer: 'Excuse me is there a bank near here Yes there is one opposite the museum',
        bank: ['Excuse', 'me', 'is', 'there', 'a', 'bank', 'near', 'here', 'Yes', 'one', 'opposite', 'the', 'museum'],
        explanation: "Savolda 'Is there a bank near here?', javobda 'Yes, there is one opposite the museum'.",
      },
      wbEnToUz: {
        prompt: 'Go straight ahead, pass the library, and turn right at the traffic lights.',
        answer: "To'g'riga yuring kutubxonadan o'ting va svetoforda o'ngga buriling",
        bank: ["To'g'riga", 'yuring', 'kutubxonadan', "o'ting", 'va', 'svetoforda', "o'ngga", 'buriling', 'chapga'],
        explanation: "Go straight ahead = to'g'riga yuring, turn right = o'ngga buriling.",
      },
      fillBlanks: [
        {
          sentence: 'How many metro stations ___ in Tashkent?',
          translation: 'Toshkentda nechta metro bekati bor?',
          options: ['are there', 'is there', 'have'],
          answer: 'are there',
          explanation: "'Metro stations' ko'plikda bo'lgani va so'roq gap bo'lgani uchun 'are there' keladi.",
        },
        {
          sentence: 'The pharmacy is ___ the bank and the supermarket.',
          translation: 'Dorixona bank va supermarketning oʻrtasida joylashgan.',
          options: ['between', 'opposite', 'behind'],
          answer: 'between',
          explanation: "Ikki narsa ('the bank and the supermarket') o'rtasida bo'lsa 'between' ishlatiladi.",
        },
      ],
      listenSpeak: {
        text: 'Excuse me how can I get to the train station Go straight and turn left at the corner',
        uz: "Kechirasiz, temiryo'l vokzaliga qanday borsam bo'ladi? To'g'riga yuring va burchakda chapga buriling.",
        ipa: '/ɪkˈskjuːz miː | haʊ kæn aɪ ɡet tə ðə treɪn ˈsteɪʃn/',
        focus: "'there is' birikmasidagi jarangli /ð/ tovushini til uchini tishlar orasiga qo'yib ayting.",
        bank: ['Excuse', 'me', 'how', 'can', 'I', 'get', 'to', 'the', 'train', 'station', 'Go', 'straight', 'and', 'turn', 'left', 'at', 'the', 'corner'],
      },
      transform: {
        prompt: "'has' xatosidan qochib ingliz tiliga o'giring: «Bizning mahallada ikkita maktab va katta bog' bor.»",
        answer: 'There are two schools and a big park in our neighborhood',
        bank: ['There', 'are', 'is', 'has', 'two', 'schools', 'and', 'a', 'big', 'park', 'in', 'our', 'neighborhood'],
        explanation: "Birinchi ot ('two schools') ko'plikda bo'lgani uchun 'There are ... in our neighborhood'.",
      },
    },
  }),

  // ============================================================================
  // UNIT 12 (+ SECTION 2 BOSS CHECKPOINT)
  // ============================================================================
  buildMasterEnglishUnit({
    number: 12,
    sectionNumber: 2,
    sectionTitle: 'Section 2: Explorer (Kashfiyotchi — A1.2)',
    cefr: 'A1.2',
    title: 'Xarid Qilish va Sifat Darajalari',
    enTitle: 'Shopping, Prices, Comparatives & Superlatives',
    color: 'cyan',
    xpReward: 200,
    communicativeGoal:
      "Xarid paytida narx va o'lchamlarni so'rash hamda sifatning qiyosiy (-roq) va orttirma (eng ...) darajalarini qo'llash.",
    grammarExplanation:
      "O'zbek tilida barcha sifatlarga qiyosiy darajada «-roq», orttirma darajada «eng» qo'shiladi. Ingliz tilida esa sifatning BO'G'IN SONIGA qarab ikki xil yo'l tutiladi: 1. Qisqa sifatlar (1 bo'g'inli va -y bilan tugagan 2 bo'g'inli): «-er than» va «the -est» (cheap → cheaper than → the cheapest; easy → easier → the easiest). 2. Uzun sifatlar (2+ bo'g'inli): «more ... than» va «the most ...» (expensive → more expensive than → the most expensive). 3. Noto'g'ri sifatlar: good → better → the best; bad → worse → the worst.",
    patterns: [
      {
        type: 'Short Adjectives (1 syllable)',
        formula: 'Adj-er + than | the + Adj-est',
        example: 'Tashkent is bigger than Samarkand. / This is the fastest train.',
        uz: 'Toshkent Samarqanddan kattaroq. / Bu eng tez poyezd.',
      },
      {
        type: 'Long Adjectives (2+ syllables)',
        formula: 'more + Adj + than | the most + Adj',
        example: 'Silk is more expensive than cotton. / This is the most comfortable hotel.',
        uz: 'Ipak paxtadan qimmatroq. / Bu eng qulay mehmonxona.',
      },
      {
        type: 'Irregular Adjectives',
        formula: 'good → better → the best | bad → worse → the worst',
        example: 'Your pronunciation is better today than yesterday!',
        uz: 'Bugun talaffuzingiz kechagidan yaxshiroq!',
      },
    ],
    commonMistakes: [
      {
        wrong: 'This phone is more cheaper than that one.',
        right: 'This phone is cheaper than that one.',
        why: "Bir vaqtning o'zida ham 'more', ham '-er' ishlatilmaydi (double comparative xatosi).",
      },
      {
        wrong: 'Everest is highest mountain in the world.',
        right: 'Everest is the highest mountain in the world.',
        why: "Orttirma darajadagi sifat (superlative) oldidan har doim 'the' artikli qo'yiladi.",
      },
      {
        wrong: 'My city is bigger from your city.',
        right: 'My city is bigger than your city.',
        why: "O'zbek tilida «-dan kattaroq» deyilsa-da, ingliz tilida 'from' emas, har doim 'than' ishlatiladi!",
      },
    ],
    lexicon: [
      { term: 'cheap / expensive', ipa: '/tʃiːp/ • /ɪkˈspensɪv/', pos: 'adj.', uz: 'arzon / qimmat', context: 'Fresh fruit is cheaper at the bazaar than at the supermarket.' },
      { term: 'comfortable', ipa: '/ˈkʌmftəbl/', pos: 'adj.', uz: 'qulay, shinam', context: 'These leather shoes are the most comfortable ones in the shop.' },
      { term: 'modern / traditional', ipa: '/ˈmɑːdərn/ • /trəˈdɪʃənl/', pos: 'adj.', uz: 'zamonaviy / anʼanaviy', context: 'Bukhara has some of the most traditional architecture in Central Asia.' },
      { term: 'heavy / light', ipa: '/ˈhevi/ • /laɪt/', pos: 'adj.', uz: "og'ir / yengil", context: 'My new laptop is lighter and faster than my old one.' },
      { term: 'size / medium / large', ipa: '/saɪz/ • /ˈmiːdiəm/ • /lɑːrdʒ/', pos: 'noun/adj.', uz: "o'lcham / o'rtacha / katta", context: 'Do you have this shirt in a larger size?' },
      { term: 'try on', ipa: '/traɪ ɑːn/', pos: 'phr. verb', uz: "kiyib ko'rmoq", context: 'Can I try on this jacket in the fitting room?' },
      { term: 'cash / credit card', ipa: '/kæʃ/ • /ˈkredɪt kɑːrd/', pos: 'noun', uz: 'naqd pul / bank kartasi', context: 'Would you like to pay in cash or by card?' },
      { term: 'discount / sale', ipa: '/ˈdɪskaʊnt/ • /seɪl/', pos: 'noun', uz: 'chegirma / savdo', context: 'There is a twenty percent discount on winter coats today.' },
      { term: 'better / the best', ipa: '/ˈbetər/ • /ðə best/', pos: 'adj./adv.', uz: 'yaxshiroq / eng yaxshi', context: 'Spring is the best season to visit Khiva.' },
      { term: 'worse / the worst', ipa: '/wɜːrs/ • /ðə wɜːrst/', pos: 'adj./adv.', uz: 'yomonroq / eng yomon', context: 'Traffic is worse at 6:00 PM than at noon.' },
      { term: 'customer', ipa: '/ˈkʌstəmər/', pos: 'noun', uz: 'xaridor, mijoz', context: 'The shop assistant helps the customer choose a gift.' },
      { term: 'than', ipa: '/ðæn/', pos: 'conj./prep.', uz: '...ga qaraganda (...-dan)', context: 'Health is more important than money.' },
    ],
    exercises: {
      pairs: [
        { en: 'cheaper than', uz: '...dan arzonroq' },
        { en: 'more expensive', uz: 'qimmatroq' },
        { en: 'the best', uz: 'eng yaxshi' },
        { en: 'the worst', uz: 'eng yomon' },
        { en: 'try on', uz: "kiyib ko'rmoq" },
        { en: 'discount', uz: 'chegirma' },
      ],
      wbUzToEn: {
        prompt: "Bu ko'k kurtka qorasidan chiroyliroq, lekin u do'kondagi eng qimmat kurtka.",
        answer: 'This blue jacket is nicer than the black one but it is the most expensive in the shop',
        bank: ['This', 'blue', 'jacket', 'is', 'nicer', 'than', 'the', 'black', 'one', 'but', 'it', 'most', 'expensive', 'in', 'shop'],
        explanation: "Qisqa sifat: 'nicer than', uzun sifat orttirma darajada: 'the most expensive'.",
      },
      wbEnToUz: {
        prompt: 'Can I try on these shoes in a smaller size, please?',
        answer: "Iltimos bu oyoq kiyimlarni kichikroq o'lchamda kiyib ko'rsam maylimi",
        bank: ['Iltimos', 'bu', 'oyoq', 'kiyimlarni', 'kichikroq', "o'lchamda", 'kiyib', "ko'rsam", 'maylimi', 'kattaroq'],
        explanation: "try on = kiyib ko'rmoq, in a smaller size = kichikroq o'lchamda.",
      },
      fillBlanks: [
        {
          sentence: 'The Afrosiyob train is faster and ___ than a bus.',
          translation: 'Afrosiyob poyezdi avtobusdan tezroq va qulayroq.',
          options: ['more comfortable', 'comfortabler', 'most comfortable'],
          answer: 'more comfortable',
          explanation: "'Comfortable' ko'p bo'g'inli sifat bo'lgani uchun 'more comfortable' bo'ladi.",
        },
        {
          sentence: 'Which is ___ city in Uzbekistan?',
          translation: "O'zbekistondagi eng katta shahar qaysi?",
          options: ['the biggest', 'the big', 'bigger'],
          answer: 'the biggest',
          explanation: "Orttirma darajada 'the + biggest' ishlatiladi.",
        },
      ],
      listenSpeak: {
        text: 'This cotton shirt is cheaper and more comfortable than the synthetic one',
        uz: "Bu paxtali ko'ylak sintetik ko'ylakdan arzonroq va qulayroq.",
        ipa: '/ðɪs ˈkɑːtn ʃɜːrt ɪz ˈtʃiːpər ænd mɔːr ˈkʌmftəbl/',
        focus: "'Comfortable' so'zi /ˈkʌmftəbl/ deb ixcham 3 bo'g'inda talaffuz qilinadi.",
        bank: ['This', 'cotton', 'shirt', 'is', 'cheaper', 'and', 'more', 'comfortable', 'than', 'the', 'synthetic', 'one'],
      },
      transform: {
        prompt: "Qarama-qarshi ma'noli sifat bilan qayta yozing: «The blue suitcase is heavier than the red suitcase.»",
        answer: 'The red suitcase is lighter than the blue suitcase',
        bank: ['The', 'red', 'suitcase', 'is', 'lighter', 'heavier', 'than', 'the', 'blue', 'from'],
        explanation: "heavier (og'irroq) <-> lighter (yengilroq) + than.",
      },
    },
    checkpoint: {
      title: 'Section 2 Boss Checkpoint (A1.2 Yakuniy Sinov)',
      chestTitle: 'Explorer A1.2 Oltin Xazinasi',
      challenges: [
        {
          type: 'translate_to_target',
          prompt: 'Nega akangiz bugun kostyum kiymayapti? — Chunki u shanba kunlari ofisda ishlamaydi.',
          sherikLine: 'Boss Checkpoint 1/3 (Present Continuous vs. Present Simple):',
          correctAnswer: "Why isn't your brother wearing a suit today Because he doesn't work in the office on Saturdays",
          wordBank: ['Why', "isn't", 'your', 'brother', 'wearing', 'a', 'suit', 'today', 'Because', 'he', "doesn't", 'work', 'in', 'the', 'office', 'on', 'Saturdays'],
          explanation: "Bugun (today) -> Why isn't ... wearing; shanba kunlari odat (on Saturdays) -> doesn't work.",
        },
        {
          type: 'translate_to_target',
          prompt: "4 ta xatoni tuzating: «In my neighborhood has a supermarket, and it is more cheaper from the small shop.»",
          sherikLine: 'Boss Checkpoint 2/3 (There is/are + Comparatives):',
          correctAnswer: 'There is a supermarket in my neighborhood and it is cheaper than the small shop',
          wordBank: ['There', 'is', 'has', 'a', 'supermarket', 'in', 'my', 'neighborhood', 'and', 'it', 'cheaper', 'more', 'than', 'from', 'the', 'small', 'shop'],
          explanation: "There is ... in my neighborhood, va 'cheaper than' ('more cheaper from' emas!).",
        },
        {
          type: 'fill_in_the_blank',
          prompt: 'Boss Checkpoint 3/3: Polite Requests & Stative Verbs',
          sherikLine: "Dialogdagi bo'sh joylarni to'ldiring:",
          sentence: '___ you speak more slowly, please? I ___ fast speech.',
          translation: 'Iltimos, sekinroq gapira olasizmi? Men tez nutqni tushunmayman.',
          options: ["Could, don't understand", 'Do, not understand', 'Are, am not understanding'],
          answer: "Could, don't understand",
          explanation: "Xushmuomala iltimos uchun 'Could you...', stative fe'l inkori uchun 'don't understand'.",
        },
      ],
    },
  }),
];
