import { buildMasterEnglishUnit } from './englishCurriculumHelper';

/**
 * SECTION 3 (Traveler — CEFR A2.1–A2.2, Units 13–18) &
 * SECTION 4 (Trailblazer — CEFR B1.1, Units 19–24)
 */
export const ENGLISH_UNITS_13_TO_24 = [
  // ============================================================================
  // UNIT 13
  // ============================================================================
  buildMasterEnglishUnit({
    number: 13,
    sectionNumber: 3,
    sectionTitle: 'Section 3: Traveler (Sayohatchi — A2.1–A2.2)',
    cefr: 'A2.1',
    title: "O'tgan Oddiy Zamon: Was/Were, -ed va Noto'g'ri Fe'llar",
    enTitle: 'Past Simple: Was/Were, Regular (-ed) & Irregular Verbs',
    color: 'amber',
    xpReward: 200,
    communicativeGoal:
      "O'zbekcha '-di' yaqin o'tgan zamon qo'shimchasini inglizcha Past Simple (was/were, V-ed/V2, did/didn't) orqali ifodalash.",
    grammarExplanation:
      "O'zbek tilida o'tgan zamon fe'lga «-di» qo'shish bilan yasaladi. Ingliz tilida esa Past Simple ikki guruhga bo'linadi: 1. To'g'ri fe'llar (Regular verbs): oxiriga «-ed» oladi (work → worked, study → studied). 2. Noto'g'ri fe'llar (Irregular verbs): o'zagi o'zgaradi (go → went, see → saw, buy → bought). ENG MUHIM QOIDA: Inkor (didn't) va so'roq (Did ...?) gaplarda barcha fe'llar BIRINCHI SHAKLIGA (V1) qaytadi: «I went → I didn't go → Did you go?» (✗ Did you went?).",
    patterns: [
      {
        type: "Past of 'To Be'",
        formula: "I/he/she/it + was (wasn't) | you/we/they + were (weren't)",
        example: 'Were you at the conference yesterday? — Yes, I was.',
        uz: 'Kecha anjumanda edingizmi? — Ha, u yerda edim.',
      },
      {
        type: 'Past Simple Affirmative (+)',
        formula: 'Subject + V-ed / V2 (yesterday, last week, two days ago)',
        example: 'We visited Samarkand last month and saw Registan Square.',
        uz: "Biz o'tgan oyda Samarqandga bordik va Registon maydonini ko'rdik.",
      },
      {
        type: 'Past Simple (-) and (?)',
        formula: "Subject + didn't + V1 | Did + Subject + V1?",
        example: "She didn't buy the ticket. / What time did the flight land?",
        uz: "U chiptani sotib olmadi. / Samolyot soat nechada qo'ndi?",
      },
    ],
    commonMistakes: [
      {
        wrong: 'Did you went to the bazaar yesterday?',
        right: 'Did you go to the bazaar yesterday?',
        why: "'Did' o'tgan zamonni bildirib bo'ldi, shuning uchun asosiy fe'l V1 ('go') shaklida turadi.",
      },
      {
        wrong: 'Were you arrive on time?',
        right: 'Did you arrive on time?',
        why: "'Arrive' harakat fe'li bo'lgani uchun 'Were' bilan emas, 'Did' bilan so'raladi.",
      },
      {
        wrong: 'I was borned in 2001.',
        right: 'I was born in 2001.',
        why: "Tug'ilganlik doimo 'was/were born' shaklida aytiladi ('borned' so'zi yo'q).",
      },
    ],
    lexicon: [
      { term: 'yesterday / ago', ipa: '/ˈjestərdeɪ/ • /əˈɡoʊ/', pos: 'adv.', uz: 'kecha / ... oldin', context: 'He graduated from university three years ago.' },
      { term: 'last (night/week/year)', ipa: '/læst/', pos: 'det.', uz: "o'tgan (kecha/hafta/yil)", context: 'Did you watch the match last night?' },
      { term: 'go → went', ipa: '/ɡoʊ/ → /went/', pos: 'verb [irreg.]', uz: 'bormoq → bordi', context: 'We went to the mountains last weekend.' },
      { term: 'see → saw', ipa: '/siː/ → /sɔː/', pos: 'verb [irreg.]', uz: "ko'rmoq → ko'rdi", context: 'I saw an old friend at the metro station.' },
      { term: 'buy → bought', ipa: '/baɪ/ → /bɔːt/', pos: 'verb [irreg.]', uz: 'sotib olmoq → sotib oldi', context: 'She bought a new coat for winter.' },
      { term: 'take → took', ipa: '/teɪk/ → /tʊk/', pos: 'verb [irreg.]', uz: 'olmoq → oldi', context: 'It took two hours to reach Samarkand by fast train.' },
      { term: 'make → made', ipa: '/meɪk/ → /meɪd/', pos: 'verb [irreg.]', uz: 'yasamoq → qildi', context: 'Who made this delicious cake?' },
      { term: 'give → gave', ipa: '/ɡɪv/ → /ɡeɪv/', pos: 'verb [irreg.]', uz: 'bermoq → berdi', context: 'My teacher gave me great advice.' },
      { term: 'find → found', ipa: '/faɪnd/ → /faʊnd/', pos: 'verb [irreg.]', uz: 'topmoq → topdi', context: 'Luckily, I found my wallet in my coat pocket.' },
      { term: 'leave → left', ipa: '/liːv/ → /left/', pos: 'verb [irreg.]', uz: "jo'nab ketmoq", context: 'The bus left five minutes ago.' },
      { term: 'meet → met', ipa: '/miːt/ → /met/', pos: 'verb [irreg.]', uz: 'uchrashmoq → uchrashdi', context: 'We met our partners at the exhibition yesterday.' },
      { term: 'be born', ipa: '/biː bɔːrn/', pos: 'phr.', uz: "tug'ilmoq", context: 'Alisher Navoi was born in 1441.' },
    ],
    exercises: {
      pairs: [
        { en: 'went', uz: 'go (oʻtgan zamon)' },
        { en: 'bought', uz: 'buy (oʻtgan zamon)' },
        { en: 'saw', uz: 'see (oʻtgan zamon)' },
        { en: 'took', uz: 'take (oʻtgan zamon)' },
        { en: 'left', uz: 'leave (oʻtgan zamon)' },
        { en: 'found', uz: 'find (oʻtgan zamon)' },
      ],
      wbUzToEn: {
        prompt: "Kecha qayerga bordingiz va u yerda kimni ko'rdingiz?",
        answer: 'Where did you go yesterday and who did you see there',
        bank: ['Where', 'did', 'were', 'you', 'go', 'went', 'yesterday', 'and', 'who', 'see', 'saw', 'there'],
        explanation: "'did' qatnashgan so'roq gaplarda fe'l V1 ('go', 'see') shaklida turadi!",
      },
      wbEnToUz: {
        prompt: "We didn't take a taxi because the weather was warm and sunny.",
        answer: 'Biz taksi olmadik chunki ob-havo iliq va quyoshli edi',
        bank: ['Biz', 'taksi', 'olmadik', 'chunki', 'ob-havo', 'iliq', 'va', 'quyoshli', 'edi', "bo'ladi"],
        explanation: "didn't take a taxi = taksi olmadik, was warm and sunny = iliq va quyoshli edi.",
      },
      fillBlanks: [
        {
          sentence: 'My grandparents ___ teachers, and they built this house forty years ago.',
          translation: 'Buva-buvim oʻqituvchi edilar va bu uyni qirq yil oldin qurganlar.',
          options: ['were', 'was', 'did'],
          answer: 'were',
          explanation: "'My grandparents' (they) ko'plikda bo'lgani uchun 'were' keladi.",
        },
        {
          sentence: 'Why ___ me last night?',
          translation: 'Nega kecha tunda menga qoʻngʻiroq qilmadingiz?',
          options: ["didn't you call", "wasn't you call", "didn't you called"],
          answer: "didn't you call",
          explanation: "Harakat fe'lining o'tgan zamon so'roq-inkori 'didn't + Subject + V1' bo'ladi.",
        },
      ],
      listenSpeak: {
        text: 'I worked until six walked home and needed a long rest',
        uz: 'Oltigacha ishladim, uyga piyoda bordim va uzoq dam olishga muhtoj edim.',
        ipa: '/wɜːrkt (/t/) | wɔːkt (/t/) | ˈniːdɪd (/ɪd/)/',
        focus: "'-ed' jarangsiz tovushdan keyin /t/ (worked), faqat /t/ va /d/ dan keyin /ɪd/ (needed) o'qiladi!",
        bank: ['I', 'worked', 'until', 'six', 'walked', 'home', 'and', 'needed', 'a', 'long', 'rest'],
      },
      transform: {
        prompt: "Past Simple inkor (-) shaklga o'tkazing: «She bought a laptop two days ago.»",
        answer: "She didn't buy a laptop two days ago",
        alternatives: ['She did not buy a laptop two days ago'],
        bank: ['She', "didn't", 'buy', 'bought', 'a', 'laptop', 'two', 'days', 'ago'],
        explanation: "bought -> didn't buy (V1!).",
      },
    },
  }),

  // ============================================================================
  // UNIT 14
  // ============================================================================
  buildMasterEnglishUnit({
    number: 14,
    sectionNumber: 3,
    sectionTitle: 'Section 3: Traveler (Sayohatchi — A2.1–A2.2)',
    cefr: 'A2.1',
    title: "O'tgan Davomli Zamon: When & While",
    enTitle: 'Past Continuous & Interrupted Narratives (When & While)',
    color: 'amber',
    xpReward: 200,
    communicativeGoal:
      "O'tgan zamonda ma'lum bir vaqtda davom etayotgan jarayonni ('was/were + V-ing' = '-yotgan edi') qisqa hodisa (Past Simple) bilan bog'lash.",
    grammarExplanation:
      "«Men kitob o'qiyotgan edim, birdan telefon jiringladi»: 1. Uzoq davom etayotgan fon harakati («o'qiyotgan edim») = Past Continuous (was / were + V-ing): «I was reading a book». 2. Uni bo'lib qo'ygan qisqa hodisa («telefon jiringladi») = Past Simple (V2): «when the phone rang». «while» (...-yotgan paytda) dan keyin Past Continuous, «when» (...-ganda) dan keyin ko'pincha Past Simple keladi.",
    patterns: [
      {
        type: 'Past Continuous (Background)',
        formula: 'Subject + was / were + V-ing (at 8 PM yesterday)',
        example: 'At 7:00 PM yesterday, we were having dinner.',
        uz: 'Kecha kechqurun soat 7:00 da biz kechki ovqatni yeyayotgan edik.',
      },
      {
        type: 'Interrupted Action',
        formula: 'While + Past Continuous, Past Simple',
        example: 'While I was walking to work, it started to rain.',
        uz: "Men ishga piyoda ketayotganimda, yomg'ir yog'a boshladi.",
      },
      {
        type: 'Parallel Past Actions',
        formula: 'Past Continuous + while + Past Continuous',
        example: 'She was cooking dinner while her husband was setting the table.',
        uz: "Turmush o'rtog'i dasturxon tuzayotgan paytda u kechki ovqat pishirayotgan edi.",
      },
    ],
    commonMistakes: [
      {
        wrong: 'When I arrived, they watched a movie.',
        right: 'When I arrived, they were watching a movie.',
        why: "Men kelgan paytda jarayon davom etayotgan bo'lsa, Past Continuous ('were watching') ishlatiladi.",
      },
      {
        wrong: 'While I was knowing him, he worked here.',
        right: 'When I knew him, he worked here.',
        why: "Stative verbs (know, want, like, understand) Past Continuousda ham '-ing' olmaydi!",
      },
      {
        wrong: 'What did you doing at 9 PM last night?',
        right: 'What were you doing at 9 PM last night?',
        why: "Past Continuous so'rog'i 'was/were' bilan yasaladi, 'did' bilan emas.",
      },
    ],
    lexicon: [
      { term: 'while', ipa: '/waɪl/', pos: 'conj.', uz: '...-yotgan paytda, davomida', context: 'Did anyone call while I was sleeping?' },
      { term: 'suddenly', ipa: '/ˈsʌdənli/', pos: 'adv.', uz: "to'satdan, birdan", context: 'We were talking in the yard when suddenly the lights went out.' },
      { term: 'happen', ipa: '/ˈhæpən/', pos: 'verb', uz: "sodir bo'lmoq", context: 'How did the accident happen?' },
      { term: 'drop', ipa: '/drɑːp/', pos: 'verb', uz: 'tushirib yubormoq', context: 'He dropped his phone while he was running for the bus.' },
      { term: 'ring → rang', ipa: '/rɪŋ/ → /ræŋ/', pos: 'verb [irreg.]', uz: 'jiringlamoq → jiringladi', context: 'The alarm clock rang at six in the morning.' },
      { term: 'fall → fell (asleep)', ipa: '/fɔːl/ → /fel/', pos: 'verb [irreg.]', uz: 'yiqilmoq / uxlab qolmoq', context: 'He fell asleep while he was reading on the train.' },
      { term: 'break → broke', ipa: '/breɪk/ → /broʊk/', pos: 'verb [irreg.]', uz: 'sindirmoq → sindi', context: 'My glasses broke when they fell on the floor.' },
      { term: 'lose → lost', ipa: '/luːz/ → /lɔːst/', pos: 'verb [irreg.]', uz: "yo'qotmoq → yo'qotdi", context: 'She lost her keys while she was shopping.' },
      { term: 'hear → heard', ipa: '/hɪr/ → /hɜːrd/', pos: 'verb [irreg.]', uz: 'eshitmoq → eshitdi', context: 'We heard a strange noise outside last night.' },
      { term: 'shine → shone', ipa: '/ʃaɪn/ → /ʃoʊn/', pos: 'verb [irreg.]', uz: 'charaqlamoq', context: 'The sun was shining brightly when we left the hotel.' },
      { term: 'cross (the street)', ipa: '/krɔːs/', pos: 'verb', uz: "kesib o'tmoq (ko'chani)", context: 'Never look at your phone while you are crossing the street!' },
      { term: 'fortunately / luckily', ipa: '/ˈfɔːrtʃənətli/ • /ˈlʌkɪli/', pos: 'adv.', uz: "baxtga ko'ra, xayriyatki", context: 'Fortunately, nobody was hurt in the storm.' },
    ],
    exercises: {
      pairs: [
        { en: 'rang', uz: 'ring (oʻtgan zamon)' },
        { en: 'fell', uz: 'fall (oʻtgan zamon)' },
        { en: 'broke', uz: 'break (oʻtgan zamon)' },
        { en: 'lost', uz: 'lose (oʻtgan zamon)' },
        { en: 'heard', uz: 'hear (oʻtgan zamon)' },
        { en: 'while', uz: '...-yotgan paytda' },
      ],
      wbUzToEn: {
        prompt: 'Men kechki ovqat pishirayotgan paytimda akam uyga keldi.',
        answer: 'While I was cooking dinner my brother arrived home',
        bank: ['While', 'I', 'was', 'were', 'cooking', 'dinner', 'my', 'brother', 'arrived', 'arriving', 'home'],
        explanation: "'While + I was cooking' (davomli fon) + 'my brother arrived' (qisqa hodisa).",
      },
      wbEnToUz: {
        prompt: 'What were you doing when the electricity went out last night?',
        answer: "Kecha tunda elektr o'chib qolganda nima qilayotgan edingiz",
        bank: ['Kecha', 'tunda', 'elektr', "o'chib", 'qolganda', 'nima', 'qilayotgan', 'edingiz', 'qildingiz'],
        explanation: "What were you doing = nima qilayotgan edingiz, went out = o'chib qoldi.",
      },
      fillBlanks: [
        {
          sentence: 'While Kamola ___ through the park, she met her former teacher.',
          translation: "Kamola bog' ichidan yurib ketayotganida sobiq o'qituvchisini uchratib qoldi.",
          options: ['was walking', 'walked', 'were walking'],
          answer: 'was walking',
          explanation: "'While' dan keyin davom etayotgan fon harakati Past Continuous ('was walking') bo'ladi.",
        },
        {
          sentence: 'They ___ when the guide explained the rule.',
          translation: 'Gid qoidani tushuntirganda ular tinglamayotgan edilar.',
          options: ["weren't listening", "didn't listen", "wasn't listening"],
          answer: "weren't listening",
          explanation: "'They' bilan Past Continuous inkori 'weren't listening' bo'ladi.",
        },
      ],
      listenSpeak: {
        text: 'While we were waiting at the station the fast train arrived on Platform Two',
        uz: 'Biz vokzalda kutib turganimizda tezyurar poyezd ikkinchi perronga kelib toʻxtadi.',
        ipa: '/waɪl wiː wər ˈweɪtɪŋ æt ðə ˈsteɪʃn/',
        focus: "Darak gapda 'was' (/wəz/) va 'were' (/wər/) kuchsiz ohangda aytiladi.",
        bank: ['While', 'we', 'were', 'waiting', 'at', 'the', 'station', 'the', 'fast', 'train', 'arrived', 'on', 'Platform', 'Two'],
      },
      transform: {
        prompt: "'While' yordamida birlashtiring: «I walked down the street. I saw an old bookstore.»",
        answer: 'While I was walking down the street I saw an old bookstore',
        bank: ['While', 'I', 'was', 'walking', 'walked', 'down', 'the', 'street', 'saw', 'an', 'old', 'bookstore'],
        explanation: "While I was walking down the street, I saw an old bookstore.",
      },
    },
  }),

  // ============================================================================
  // UNIT 15
  // ============================================================================
  buildMasterEnglishUnit({
    number: 15,
    sectionNumber: 3,
    sectionTitle: 'Section 3: Traveler (Sayohatchi — A2.1–A2.2)',
    cefr: 'A2.1',
    title: 'Kelasi Zamon Ifodalari: Going To, Will va Present Continuous',
    enTitle: 'Future Forms: Going To, Will & Present Continuous',
    color: 'amber',
    xpReward: 210,
    communicativeGoal:
      'Kelasi zamonning 3 ta asosiy shaklini (be going to, will, Present Continuous) vaziyatga qarab aniq tanlash.',
    grammarExplanation:
      "Ingliz tilida kelasi zamon qarorning QACHON qabul qilinganiga qarab uch xil shaklda aytiladi: 1. BE GOING TO + V1: Gapirishdan OLDIN rejalashtirilgan niyat («-moqchi») yoki aniq belgi asosidagi bashorat («Look at those black clouds! It's going to rain»). 2. WILL ('ll) / WON'T + V1: Gapirayotgan paytda spontan qabul qilingan qaror, va'da, taklif yoki shaxsiy fikr (I think / probably). 3. PRESENT CONTINUOUS (am/is/are + V-ing): Kelishib qo'yilgan aniq jadval/uchrashuv («I am meeting the director at 3:00 PM tomorrow»).",
    patterns: [
      {
        type: 'Prior Plan / Intention',
        formula: 'Subject + am / is / are + going to + V1',
        example: 'She is going to study medicine next year.',
        uz: "U kelasi yili tibbiyotni o'rganmoqchi.",
      },
      {
        type: 'Spontaneous Decision / Promise',
        formula: "Subject + will ('ll) / will not (won't) + V1",
        example: "Don't worry, I won't tell anyone. / Wait, I'll open the door for you.",
        uz: 'Xavotir olmang, hech kimga aytmayman. / Shoshmang, eshikni ochib beraman.',
      },
      {
        type: 'Fixed Arrangement',
        formula: 'Subject + am / is / are + V-ing + Future Time',
        example: 'We are flying to Istanbul tomorrow morning at 6:00.',
        uz: 'Biz ertaga ertalab soat 6:00 da Istanbulga uchyapmiz (chiptalar olingan).',
      },
    ],
    commonMistakes: [
      {
        wrong: 'Look! Your phone rings — I am going to answer it.',
        right: "Look! Your phone is ringing — I'll answer it.",
        why: "Ayni damda qabul qilingan tezkor qaror uchun 'be going to' emas, 'will ('ll)' ishlatiladi.",
      },
      {
        wrong: 'I will going to buy a new car next year.',
        right: 'I am going to buy a new car next year.',
        why: "'Will' va 'going to' birga qorishtirib yuborilmaydi; 'am/is/are going to + V1' ishlatiladi.",
      },
      {
        wrong: 'Maybe she wills come tomorrow.',
        right: 'Maybe she will come tomorrow.',
        why: "'Will' modal fe'l bo'lgani uchun hech qachon '-s' yoki 'to' olmaydi.",
      },
    ],
    lexicon: [
      { term: 'tomorrow / the day after tomorrow', ipa: '/təˈmɑːroʊ/', pos: 'adv.', uz: 'ertaga / indinga', context: 'We are leaving the day after tomorrow.' },
      { term: 'next (week/month/year)', ipa: '/nekst/', pos: 'det.', uz: 'kelasi (hafta/oy/yil)', context: 'Are you going to move to a new apartment next month?' },
      { term: 'soon / tonight', ipa: '/suːn/ • /təˈnaɪt/', pos: 'adv.', uz: 'tez orada / bugun kechqurun', context: 'I will call you back soon.' },
      { term: 'plan / intend', ipa: '/plæn/ • /ɪnˈtend/', pos: 'verb/noun', uz: 'rejalashtirmoq, niyat qilmoq', context: 'What are your plans for the holidays?' },
      { term: 'promise', ipa: '/ˈprɑːmɪs/', pos: 'verb/noun', uz: "va'da bermoq", context: "I promise I won't be late again." },
      { term: 'decide / decision', ipa: '/dɪˈsaɪd/ • /dɪˈsɪʒn/', pos: 'verb/noun', uz: 'qaror qilmoq / qaror', context: "Have you decided what to order? — Yes, I'll have the fish." },
      { term: 'probably / definitely', ipa: '/ˈprɑːbəbli/ • /ˈdefɪnətli/', pos: 'adv.', uz: 'ehtimol / albatta (aniq)', context: 'It will probably snow in the mountains tonight.' },
      { term: 'hope / expect', ipa: '/hoʊp/ • /ɪkˈspekt/', pos: 'verb', uz: 'umid qilmoq / kutmoq', context: 'I hope you will pass the exam with flying colors.' },
      { term: 'graduate (from)', ipa: '/ˈɡrædʒueɪt/', pos: 'verb', uz: "bitirmoq (o'qishni)", context: 'My sister is going to graduate from university in June.' },
      { term: 'book / reserve', ipa: '/bʊk/ • /rɪˈzɜːrv/', pos: 'verb', uz: 'band qilmoq (chipta, joy)', context: 'I already booked the hotel; we are staying near the center.' },
      { term: 'flight / passenger', ipa: '/flaɪt/ • /ˈpæsɪndʒər/', pos: 'noun', uz: "parvoz (reys) / yo'lovchi", context: 'All passengers must show their boarding passes.' },
      { term: 'pack (luggage)', ipa: '/pæk/', pos: 'verb', uz: 'joylamoq (yukni)', context: 'I am going to pack my suitcase tonight.' },
    ],
    exercises: {
      pairs: [
        { en: 'be going to', uz: '-moqchi (oldindan reja)' },
        { en: "I'll help you!", uz: 'Yordam beraman! (shu ongi qaror)' },
        { en: "won't", uz: 'will not' },
        { en: 'probably', uz: 'ehtimol' },
        { en: 'book a hotel', uz: 'mehmonxona band qilmoq' },
        { en: 'tonight', uz: 'bugun kechqurun' },
      ],
      wbUzToEn: {
        prompt: "Ana u qora bulutlarga qarang! Hozir yomg'ir yog'moqchi.",
        answer: 'Look at those black clouds It is going to rain now',
        bank: ['Look', 'at', 'those', 'black', 'clouds', 'It', 'is', 'going', 'to', 'will', 'rain', 'now'],
        explanation: "Ko'zga ko'rinib turgan dalil ('black clouds') asosidagi bashorat uchun 'is going to rain' ishlatiladi.",
      },
      wbEnToUz: {
        prompt: 'Wait a second, your bag looks very heavy — I will carry it for you.',
        answer: "Bir soniya shoshmang sumkangiz juda og'ir ko'rinyapti uni siz uchun ko'tarib olaman",
        bank: ['Bir', 'soniya', 'shoshmang', 'sumkangiz', 'juda', "og'ir", "ko'rinyapti", 'uni', 'siz', 'uchun', "ko'tarib", 'olaman'],
        explanation: "Spontan taklif ('I will carry it') = uni siz uchun ko'tarib olaman.",
      },
      fillBlanks: [
        {
          sentence: 'Why did you buy flour and eggs? — Because I ___ a birthday cake for my mother.',
          translation: 'Nega un va tuxum sotib oldingiz? — Chunki onamga tugʻilgan kun tortini pishirmoqchiman.',
          options: ['am going to make', 'will make', 'make'],
          answer: 'am going to make',
          explanation: "Un va tuxum oldindan olingan (oldindan rejalashtirilgan niyat) -> 'am going to make'.",
        },
        {
          sentence: 'I think electric cars ___ much cheaper in ten years.',
          translation: "Menimcha, elektromobillar o'n yildan keyin ancha arzon bo'ladi.",
          options: ['will be', 'are going to be', 'are being'],
          answer: 'will be',
          explanation: "'I think' bilan shaxsiy fikr/bashorat aytilganda 'will be' ishlatiladi.",
        },
      ],
      listenSpeak: {
        text: "I'm meeting the client at two and I'm going to present our new design",
        uz: 'Soat ikkida mijoz bilan uchrashyapman va yangi dizaynimizni taqdim etmoqchiman.',
        ipa: '/aɪm ˈmiːtɪŋ ðə ˈklaɪənt æt tuː/',
        focus: "'won't' (/woʊnt/) diftong bilan, 'want' (/wɑːnt/) esa ochiq unli bilan aytiladi.",
        bank: ["I'm", 'meeting', 'the', 'client', 'at', 'two', 'and', "I'm", 'going', 'to', 'present', 'our', 'new', 'design'],
      },
      transform: {
        prompt: "'won't' yordamida qayta yozing ('probably' o'rniga e'tibor bering): «He will probably not agree.»",
        answer: "He probably won't agree",
        bank: ['He', 'probably', "won't", 'will', 'not', 'agree'],
        explanation: "Inkor qisqartmada 'probably' 'won't' dan OLDIN keladi: He probably won't agree.",
      },
    },
  }),

  // ============================================================================
  // UNIT 16
  // ============================================================================
  buildMasterEnglishUnit({
    number: 16,
    sectionNumber: 3,
    sectionTitle: 'Section 3: Traveler (Sayohatchi — A2.1–A2.2)',
    cefr: 'A2.2',
    title: "Salomatlik va Modal Fe'llar: Must, Have To, Should",
    enTitle: 'Health, Obligations & Advice: Must, Have To, Should',
    color: 'amber',
    xpReward: 210,
    communicativeGoal:
      "Salomatlik haqida gapirish, 'should' bilan maslahat berish hamda 'mustn't' (taqiqlanadi!) va 'don't have to' (shart emas) orasidagi muhim farqni o'zlashtirish.",
    grammarExplanation:
      "Bo'lishli shaklda «must» va «have to» ma'nosi juda yaqin («shart / kerak»). AMMO bo'lishsiz shaklda ularning ma'nosi butunlay BOSHQA-BOSHQA: 1. MUSTN'T + V1 = QAT'IY TAQIQ («mumkin emas / taqiqlanadi!»): «You mustn't smoke in the hospital». 2. DON'T / DOESN'T HAVE TO + V1 = ZARURAT YO'Q («shart emas»): «Tomorrow is Sunday, so I don't have to wake up early». 3. SHOULD / SHOULDN'T + V1 = Maslahat («ma'qul / kerak»).",
    patterns: [
      {
        type: 'Advice (Maslahat)',
        formula: "Subject + should / shouldn't + Base Verb (V1)",
        example: "You have a fever; you should see a doctor and shouldn't go outside.",
        uz: "Isitmangiz bor; shifokorga ko'rinishingiz kerak va ko'chaga chiqmasligingiz ma'qul.",
      },
      {
        type: "Prohibition (Qat'iy taqiq)",
        formula: "Subject + must not (mustn't) + Base Verb (V1)",
        example: "Passengers mustn't open the doors while the train is moving.",
        uz: "Poyezd harakatlanayotganda yo'lovchilar eshiklarni ochmasliklari shart (taqiqlanadi).",
      },
      {
        type: 'Lack of Necessity (Shart emas)',
        formula: "Subject + don't / doesn't have to + Base Verb (V1)",
        example: "Entrance is free today, so you don't have to buy a ticket.",
        uz: 'Bugun kirish bepul, shuning uchun chipta sotib olishingiz shart emas.',
      },
    ],
    commonMistakes: [
      {
        wrong: "Tomorrow is a holiday, so you mustn't go to work.",
        right: "Tomorrow is a holiday, so you don't have to go to work.",
        why: "Dam olish kuni ishga borish taqiqlanmagan, shunchaki zarurat yo'q ('don't have to').",
      },
      {
        wrong: 'You should to take this medicine twice a day.',
        right: 'You should take this medicine twice a day.',
        why: "'Should' va 'must' modal fe'llaridan keyin 'to' qo'yilmaydi.",
      },
      {
        wrong: 'Does he must wear a uniform?',
        right: 'Does he have to wear a uniform?',
        why: "'Must' bilan 'does' hech qachon birga ishlatilmaydi.",
      },
    ],
    lexicon: [
      { term: 'headache / toothache / stomachache', ipa: '/ˈhedeɪk/ • /ˈtuːθeɪk/', pos: 'noun', uz: "bosh / tish / qorin og'rig'i", context: 'I have a terrible headache today.' },
      { term: 'fever / temperature', ipa: '/ˈfiːvər/ • /ˈtemprətʃər/', pos: 'noun', uz: 'isitma / harorat', context: 'The child has a high fever.' },
      { term: 'cough / sore throat', ipa: '/kɔːf/ • /sɔːr θroʊt/', pos: 'noun/verb', uz: "yo'tal / tomoq og'rig'i", context: 'Drink warm tea with honey for your sore throat.' },
      { term: 'medicine / prescription', ipa: '/ˈmedɪsn/ • /prɪˈskrɪpʃn/', pos: 'noun', uz: 'dori / shifokor retsepti', context: 'Take this medicine after meals twice a day.' },
      { term: 'pain / hurt', ipa: '/peɪn/ • /hɜːrt/', pos: 'noun/verb', uz: "og'riq / og'rimoq", context: 'My back hurts when I sit for eight hours.' },
      { term: 'rest / recover', ipa: '/rest/ • /rɪˈkʌvər/', pos: 'verb/noun', uz: 'dam olmoq / tuzalmoq', context: 'You need to rest at home to recover quickly.' },
      { term: "should / shouldn't", ipa: '/ʃʊd/ • /ˈʃʊdnt/', pos: 'modal verb', uz: 'kerak (maslahat) / kerak emas', context: "You shouldn't look at bright screens before sleeping." },
      { term: "must / mustn't", ipa: '/mʌst/ • /ˈmʌsnt/', pos: 'modal verb', uz: "shart / qat'iyan mumkin emas", context: "Drivers must stop at a red light and mustn't use their phones." },
      { term: "have to / don't have to", ipa: '/hæv tuː/', pos: 'modal phr.', uz: 'majbur / shart emas', context: 'Do we have to bring our passports?' },
      { term: 'healthy / unhealthy', ipa: '/ˈhelθi/ • /ʌnˈhelθi/', pos: 'adj.', uz: "sog'lom / nosog'lom", context: 'Regular exercise keeps your heart healthy.' },
      { term: 'appointment', ipa: '/əˈpɔɪntmənt/', pos: 'noun', uz: 'qabul vaqti (shifokor)', context: 'I made an appointment with the dentist for Thursday.' },
      { term: 'symptom', ipa: '/ˈsɪmptəm/', pos: 'noun', uz: 'belgi, alomat (kasallik)', context: 'What are your symptoms?' },
    ],
    exercises: {
      pairs: [
        { en: "mustn't", uz: "qat'iyan mumkin emas" },
        { en: "don't have to", uz: 'shart emas' },
        { en: 'should', uz: 'maslahat beriladi' },
        { en: 'sore throat', uz: "tomoq og'rig'i" },
        { en: 'prescription', uz: 'shifokor retsepti' },
        { en: 'appointment', uz: 'qabul vaqti' },
      ],
      wbUzToEn: {
        prompt: 'Siz bu dorini och qoringa ichmasligingiz kerak, lekin shifoxonada qolishingiz shart emas.',
        answer: "You shouldn't take this medicine on an empty stomach but you don't have to stay in the hospital",
        bank: ['You', "shouldn't", 'take', 'this', 'medicine', 'on', 'an', 'empty', 'stomach', 'but', 'you', "don't", 'have', 'to', 'stay', 'in', 'the', 'hospital'],
        explanation: "Maslahat: shouldn't take, zarurat yo'qligi: don't have to stay.",
      },
      wbEnToUz: {
        prompt: "Visitors must not take photos inside the museum, and children don't have to pay for tickets.",
        answer: "Tashrif buyuruvchilar muzey ichida rasmga olmasliklari shart bolalar esa chipta uchun to'lashlari shart emas",
        bank: ['Tashrif', 'buyuruvchilar', 'muzey', 'ichida', 'rasmga', 'olmasliklari', 'shart', 'bolalar', 'esa', 'chipta', 'uchun', "to'lashlari", 'emas'],
        explanation: "must not take photos = rasmga olmasliklari shart, don't have to pay = to'lashlari shart emas.",
      },
      fillBlanks: [
        {
          sentence: "You ___ tell anyone my password — it's a secret!",
          translation: 'Parolimni hech kimga aytmasligingiz shart — bu sir!',
          options: ["mustn't", "don't have to", "doesn't have to"],
          answer: "mustn't",
          explanation: "Sirni aytish qat'iyan man etiladi -> 'mustn't'.",
        },
        {
          sentence: 'My sister works remotely, so she ___ commute to the office every day.',
          translation: 'Opam masofadan ishlaydi, shuning uchun har kuni ofisga qatnashi shart emas.',
          options: ["doesn't have to", "mustn't", "don't have to"],
          answer: "doesn't have to",
          explanation: "Zarurat yo'qligi (she bilan) -> 'doesn't have to'.",
        },
      ],
      listenSpeak: {
        text: "You should drink plenty of water and you mustn't drive after taking this medicine",
        uz: "Siz ko'p suv ichishingiz kerak va bu dorini ichgandan keyin mashina haydamasligingiz shart.",
        ipa: '/juː ʃʊd drɪŋk ˈplenti əv ˈwɔːtər | ænd juː ˈmʌsnt draɪv/',
        focus: "'should' (/ʃʊd/) da 'l' harfi, 'mustn't' (/ˈmʌsnt/) da birinchi 't' harfi o'qilmaydi!",
        bank: ['You', 'should', 'drink', 'plenty', 'of', 'water', 'and', 'you', "mustn't", 'drive', 'after', 'taking', 'this', 'medicine'],
      },
      transform: {
        prompt: "Mos modal fe'l bilan qayta yozing: «It isn't necessary for you to wait for me.»",
        answer: "You don't have to wait for me",
        bank: ['You', "don't", 'have', 'to', "mustn't", 'wait', 'for', 'me'],
        explanation: "It isn't necessary (zarur emas) = You don't have to wait for me.",
      },
    },
  }),

  // ============================================================================
  // UNIT 17
  // ============================================================================
  buildMasterEnglishUnit({
    number: 17,
    sectionNumber: 3,
    sectionTitle: 'Section 3: Traveler (Sayohatchi — A2.1–A2.2)',
    cefr: 'A2.2',
    title: 'Hayotiy Tajriba va Present Perfect (Have/Has + V3)',
    enTitle: 'Life Experiences & Present Perfect Intro',
    color: 'amber',
    xpReward: 220,
    communicativeGoal:
      "O'tgan zamonda sodir bo'lgan, ammo aniq vaqti aytilmasdan HOZIRGI natijasi yoki tajribasi muhim bo'lgan harakatlarni Present Perfect (have/has + V3) orqali ifodalash.",
    grammarExplanation:
      "«Men Xivaga borganman» (hayotiy tajriba = Present Perfect: I have been to Khiva) va «Men 2022-yilda Xivaga bordim» (aniq o'tgan vaqt = Past Simple: I went to Khiva in 2022) farqiga e'tibor bering! Muhim farq: «has been to» = borib kelgan (hozir shu yerda); «has gone to» = ketgan va hali qaytmagan (hozir u yerda). Kalit so'zlar: ever, never, just, already, yet.",
    patterns: [
      {
        type: 'Life Experience',
        formula: 'Have / Has + Subject + ever + V3? — Yes, I have. / No, I have never + V3.',
        example: 'Have you ever ridden a camel? — No, I have never ridden one.',
        uz: "Umringizda hech tuya minganmisiz? — Yo'q, hech qachon minmaganman.",
      },
      {
        type: 'Recent Result (Just / Already)',
        formula: 'Subject + have / has + just / already + V3',
        example: 'We have already booked the tickets, and the train has just arrived.',
        uz: 'Biz chiptalarni allaqachon band qilganmiz va poyezd hozirgina yetib keldi.',
      },
      {
        type: 'Unfinished Expectation (Yet)',
        formula: "Subject + haven't / hasn't + V3 + yet",
        example: "Has the meeting started yet? — No, the director hasn't arrived yet.",
        uz: "Yig'ilish boshlandimi? — Yo'q, direktor hali kelmadi.",
      },
    ],
    commonMistakes: [
      {
        wrong: 'I have seen that movie yesterday.',
        right: 'I saw that movie yesterday.',
        why: "Aniq o'tgan vaqt ko'rsatkichi ('yesterday', 'in 2020', '... ago') bor gapda faqat Past Simple ishlatiladi!",
      },
      {
        wrong: 'Have you ever went to Bukhara?',
        right: 'Have you ever been to Bukhara?',
        why: "'Have/has' dan keyin V2 ('went') emas, fe'lning 3-shakli V3 ('been', 'seen', 'written') keladi.",
      },
      {
        wrong: "She didn't finish her homework yet.",
        right: "She hasn't finished her homework yet.",
        why: "'Yet' hozirgi paytgacha bo'lgan natijani bildirgani uchun Present Perfect talab qiladi.",
      },
    ],
    lexicon: [
      { term: 'ever / never', ipa: '/ˈevər/ • /ˈnevər/', pos: 'adv.', uz: 'umrida hech / hech qachon', context: 'Have you ever tried traditional Uzbek halva?' },
      { term: 'just / already / yet', ipa: '/dʒʌst/ • /ɔːlˈredi/ • /jet/', pos: 'adv.', uz: 'hozirgina / allaqachon / hali', context: "I have already sent the email, but he hasn't replied yet." },
      { term: 'be → been (to)', ipa: '/biː/ → /bɪn/', pos: 'verb [V3]', uz: "bo'lmoq (borib kelgan)", context: 'My parents have been to Mecca and Medina.' },
      { term: 'write → written', ipa: '/raɪt/ → /ˈrɪtn/', pos: 'verb [V3]', uz: 'yozmoq → yozgan', context: 'She has written three articles this month.' },
      { term: 'eat → eaten', ipa: '/iːt/ → /ˈiːtn/', pos: 'verb [V3]', uz: 'yemoq → yegan', context: 'Have you eaten lunch yet?' },
      { term: 'speak → spoken', ipa: '/spiːk/ → /ˈspoʊkən/', pos: 'verb [V3]', uz: 'gapirmoq → gapirgan', context: 'I have never spoken in front of five hundred people.' },
      { term: 'take → taken', ipa: '/teɪk/ → /ˈteɪkən/', pos: 'verb [V3]', uz: 'olmoq → olgan', context: 'Someone has taken my umbrella by mistake.' },
      { term: 'forget → forgotten', ipa: '/fərˈɡet/ → /fərˈɡɑːtn/', pos: 'verb [V3]', uz: 'unutmoq → unutgan', context: "Oh no, I have forgotten my colleague's phone number!" },
      { term: 'abroad / overseas', ipa: '/əˈbrɔːd/ • /ˌoʊvərˈsiːz/', pos: 'adv.', uz: 'xorijda, chet elga', context: 'Has your brother ever studied abroad?' },
      { term: 'once / twice / three times', ipa: '/wʌns/ • /twaɪs/', pos: 'adv.', uz: 'bir marta / ikki marta / uch marta', context: 'I have read this novel twice because it is a masterpiece.' },
      { term: 'experience', ipa: '/ɪkˈspɪriəns/', pos: 'noun/verb', uz: 'tajriba / boshdan kechirmoq', context: 'Traveling gives you unforgettable experiences.' },
      { term: 'recently / lately', ipa: '/ˈriːsntli/ • /ˈleɪtli/', pos: 'adv.', uz: 'yaqinda, oxirgi paytlarda', context: 'Have you seen any good documentaries recently?' },
    ],
    exercises: {
      pairs: [
        { en: 'written', uz: 'write (V3 shakli)' },
        { en: 'spoken', uz: 'speak (V3 shakli)' },
        { en: 'eaten', uz: 'eat (V3 shakli)' },
        { en: 'forgotten', uz: 'forget (V3 shakli)' },
        { en: 'been to', uz: 'borib kelgan' },
        { en: 'gone to', uz: 'ketgan (hali u yerda)' },
      ],
      wbUzToEn: {
        prompt: 'Siz hech xorijga borganmisiz? — Ha, men Turkiyaga ikki marta borib kelganman.',
        answer: 'Have you ever been abroad Yes I have been to Turkey twice',
        bank: ['Have', 'you', 'ever', 'been', 'gone', 'abroad', 'Yes', 'I', 'have', 'to', 'Turkey', 'twice'],
        explanation: "Borib qaytib kelgan tajriba uchun 'been abroad' va 'been to Turkey twice' ishlatiladi.",
      },
      wbEnToUz: {
        prompt: "Where is Nilufar? — She has gone to the bank, and she hasn't returned yet.",
        answer: 'Nilufar qayerda U bankka ketgan va hali qaytib kelmadi',
        bank: ['Nilufar', 'qayerda', 'U', 'bankka', 'ketgan', 'va', 'hali', 'qaytib', 'kelmadi'],
        explanation: "has gone to = ketgan (hali qaytmagan), hasn't returned yet = hali qaytib kelmadi.",
      },
      fillBlanks: [
        {
          sentence: 'I ___ this coat two weeks ago, and I have worn it three times so far.',
          translation: 'Men bu paltoni ikki hafta oldin sotib oldim va shu paytgacha uch marta kiydim.',
          options: ['bought', 'have bought', 'buy'],
          answer: 'bought',
          explanation: "'Two weeks ago' aniq o'tgan vaqt bo'lgani uchun Past Simple ('bought') keladi.",
        },
        {
          sentence: '___ the report yet? — Yes, I have just sent it.',
          translation: 'Hisobotni tugatdingizmi? — Ha, uni hozirgina yubordim.',
          options: ['Have you finished', 'Did you finish', 'Do you finish'],
          answer: 'Have you finished',
          explanation: "'Yet' bilan hozirgi natija so'ralganda Present Perfect ('Have you finished') ishlatiladi.",
        },
      ],
      listenSpeak: {
        text: "Have you ever been to Khiva Yes I've been there twice and I've just booked my third trip",
        uz: 'Hech Xivaga borganmisiz? Ha, u yerda ikki marta boʻlganman va hozirgina uchinchi safarimni band qildim!',
        ipa: '/hæv juː ˈevər bɪn tə ˈxiːvə/',
        focus: "Og'zaki nutqda 'I have' -> 'I've' (/aɪv/) qisqartmasi ravon aytiladi.",
        bank: ['Have', 'you', 'ever', 'been', 'to', 'Khiva', 'Yes', "I've", 'been', 'there', 'twice', 'and', "I've", 'just', 'booked', 'my', 'third', 'trip'],
      },
      transform: {
        prompt: "'been' yoki 'gone' bilan to'ldiring: «Sardor isn't in the office right now; he is in Samarkand.»",
        answer: 'Sardor has gone to Samarkand',
        bank: ['Sardor', 'has', 'have', 'gone', 'been', 'to', 'Samarkand'],
        explanation: "Sardor hozir ofisda emas, hali Samarqandda -> 'has gone to Samarkand'.",
      },
    },
  }),

  // ============================================================================
  // UNIT 18 (+ SECTION 3 BOSS CHECKPOINT)
  // ============================================================================
  buildMasterEnglishUnit({
    number: 18,
    sectionNumber: 3,
    sectionTitle: 'Section 3: Traveler (Sayohatchi — A2.1–A2.2)',
    cefr: 'A2.2',
    title: "Miqdor So'zlar, Gerundiy va Infinitiv",
    enTitle: 'Quantifiers & Gerunds vs. Infinitives',
    color: 'amber',
    xpReward: 220,
    communicativeGoal:
      "'Much/many/a few/a little/too/enough' miqdor so'zlarini hamda fe'ldan keyin 'V-ing' (Gerund) yoki 'to + V1' (Infinitive) kelish qoidalarini egallash.",
    grammarExplanation:
      "1. MIQDOR SO'ZLAR: Sanaladigan ko'plik otlar bilan «many» va «a few»; sanalmaydigan otlar bilan «much» va «a little». «Too» sifatdan oldin (too cold), «enough» esa sifatdan KEYIN, otdan OLDIN keladi (warm enough; enough time)! 2. GERUND vs. INFINITIVE: • V-ing oluvchilar: enjoy, finish, avoid, mind, suggest, keep + V-ing. • to + V1 oluvchilar: want, decide, plan, hope, promise, offer, refuse, afford + to V1. • Har qanday PREDLOGdan keyin (interested in, good at, without, look forward to) fe'l har doim V-ing oladi!",
    patterns: [
      {
        type: 'Quantifiers',
        formula: 'many / a few + Plural | much / a little + Uncountable',
        example: 'We have a few minutes and a little water left.',
        uz: 'Bizda bir necha daqiqa va bir oz suv qoldi.',
      },
      {
        type: 'Too vs. Enough',
        formula: 'too + Adjective | Adjective + enough | enough + Noun',
        example: "This coffee is too hot; it isn't cool enough to drink.",
        uz: 'Bu qahva haddan tashqari issiq; ichish uchun yetarlicha ilimagan.',
      },
      {
        type: 'Gerund vs. Infinitive',
        formula: 'enjoy / avoid + V-ing | decide / plan + to V1 | Prep + V-ing',
        example: 'She enjoys learning languages and plans to study in London.',
        uz: "U tillarni o'rganishdan zavqlanadi va Londonda o'qishni rejalashtirmoqda.",
      },
    ],
    commonMistakes: [
      {
        wrong: 'I enjoy to play football with my friends.',
        right: 'I enjoy playing football with my friends.',
        why: "'Enjoy', 'finish', 'mind', 'avoid', 'suggest' fe'llaridan keyin faqat 'V-ing' keladi!",
      },
      {
        wrong: 'He is not enough old to drive a car.',
        right: 'He is not old enough to drive a car.',
        why: "'Enough' sifatdan ('old') keyin qo'yilishi shart: old enough.",
      },
      {
        wrong: 'Thank you for help me yesterday.',
        right: 'Thank you for helping me yesterday.',
        why: "'For', 'in', 'at', 'without', 'before' predloglaridan keyin fe'l har doim '-ing' oladi.",
      },
    ],
    lexicon: [
      { term: 'a few / a little', ipa: '/ə fjuː/ • /ə ˈlɪtl/', pos: 'det./pron.', uz: 'bir nechta / bir oz', context: 'I know a few English idioms and a little Spanish.' },
      { term: 'too / enough', ipa: '/tuː/ • /ɪˈnʌf/', pos: 'adv./det.', uz: 'haddan tashqari / yetarlicha', context: 'Is the room warm enough, or is it too cold?' },
      { term: 'enjoy', ipa: '/ɪnˈdʒɔɪ/', pos: 'verb [+ -ing]', uz: 'zavqlanmoq, yoqtirmoq', context: 'Do you enjoy working with international teams?' },
      { term: 'mind', ipa: '/maɪnd/', pos: 'verb [+ -ing]', uz: "qarshi bo'lmoq", context: 'Would you mind opening the window for a few minutes?' },
      { term: 'avoid', ipa: '/əˈvɔɪd/', pos: 'verb [+ -ing]', uz: 'qochmoq, saqlanmoq', context: 'He avoids driving in heavy traffic at 6:00 PM.' },
      { term: 'suggest', ipa: '/səɡˈdʒest/', pos: 'verb [+ -ing]', uz: 'taklif qilmoq', context: 'She suggested meeting at the café near the park.' },
      { term: 'offer / refuse', ipa: '/ˈɔːfər/ • /rɪˈfjuːz/', pos: 'verb [+ to V]', uz: 'taklif qilmoq / rad etmoq', context: 'My colleague offered to drive me to the airport.' },
      { term: 'afford', ipa: '/əˈfɔːrd/', pos: 'verb [+ to V]', uz: 'qurbi yetmoq', context: "We can't afford to buy a new house right now." },
      { term: 'look forward to', ipa: '/lʊk ˈfɔːrwərd tuː/', pos: 'phr. verb [+ -ing]', uz: 'intizorlik bilan kutmoq', context: 'I look forward to hearing from you soon!' },
      { term: 'be interested in', ipa: '/ˈɪntrəstɪd ɪn/', pos: 'adj. phr. [+ -ing]', uz: 'qiziqmoq (...ga)', context: 'Are you interested in learning computer programming?' },
      { term: 'be good at', ipa: '/ɡʊd æt/', pos: 'adj. phr. [+ -ing]', uz: '...da mahoratli boʻlmoq', context: 'Dilnoza is very good at solving complex math problems.' },
      { term: 'without', ipa: '/wɪˈðaʊt/', pos: 'prep. [+ -ing]', uz: '...-masdan, ...-siz', context: 'He left the restaurant without paying the bill by mistake.' },
    ],
    exercises: {
      pairs: [
        { en: 'enjoy + V-ing', uz: 'zavqlanmoq' },
        { en: 'decide + to V', uz: 'qaror qilmoq' },
        { en: 'good at + V-ing', uz: '...da mahoratli' },
        { en: 'a few', uz: 'bir nechta' },
        { en: 'a little', uz: 'bir oz' },
        { en: 'look forward to + V-ing', uz: 'intizorlik bilan kutmoq' },
      ],
      wbUzToEn: {
        prompt: "U (ayol) yangi til o'rganishdan zavqlanadi va kelasi yili Londonga borishni rejalashtiryapti.",
        answer: 'She enjoys learning a new language and plans to go to London next year',
        bank: ['She', 'enjoys', 'learning', 'to', 'learn', 'a', 'new', 'language', 'and', 'plans', 'go', 'going', 'London', 'next', 'year'],
        explanation: "'enjoys + learning' (V-ing) va 'plans + to go' (to V1).",
      },
      wbEnToUz: {
        prompt: "We don't have enough time to finish this task without asking for help.",
        answer: "Yordam so'ramasdan bu vazifani tugatish uchun bizda yetarli vaqt yo'q",
        bank: ['Yordam', "so'ramasdan", 'bu', 'vazifani', 'tugatish', 'uchun', 'bizda', 'yetarli', 'vaqt', "yo'q"],
        explanation: "without asking for help = yordam so'ramasdan, enough time = yetarli vaqt.",
      },
      fillBlanks: [
        {
          sentence: 'Would you mind ___ for a few minutes?',
          translation: 'Bir necha daqiqa kutib turishga qarshi emasmisiz?',
          options: ['waiting', 'to wait', 'wait'],
          answer: 'waiting',
          explanation: "'Mind' fe'lidan keyin har doim Gerund ('waiting') keladi.",
        },
        {
          sentence: 'I look forward to ___ your team, and I promise to be on time.',
          translation: 'Jamoangiz bilan uchrashishni intizorlik bilan kutaman va vaqtida boʻlishga vaʼda beraman.',
          options: ['meeting', 'meet', 'be meeting'],
          answer: 'meeting',
          explanation: "'Look forward to' iborasidagi 'to' predlog bo'lgani uchun undan keyin 'V-ing' ('meeting') keladi!",
        },
      ],
      listenSpeak: {
        text: 'I am interested in improving my English so I practice speaking every day without worrying about mistakes',
        uz: "Men ingliz tilimni yaxshilashga qiziqaman, shuning uchun xatolardan cho'chimasdan har kuni gapirishni mashq qilaman.",
        ipa: '/aɪ æm ˈɪntrəstɪd ɪn ɪmˈpruːvɪŋ maɪ ˈɪŋɡlɪʃ/',
        focus: "'in improving', 'practice speaking', 'without worrying' — barchasida V-ing ishlatiladi!",
        bank: ['I', 'am', 'interested', 'in', 'improving', 'my', 'English', 'so', 'I', 'practice', 'speaking', 'every', 'day', 'without', 'worrying', 'about', 'mistakes'],
      },
      transform: {
        prompt: "'enough' yordamida qayta yozing: «This suitcase is too small for all my clothes.»",
        answer: "This suitcase isn't big enough for all my clothes",
        alternatives: ["This suitcase isn't large enough for all my clothes"],
        bank: ['This', 'suitcase', "isn't", 'big', 'enough', 'too', 'for', 'all', 'my', 'clothes'],
        explanation: "too small = isn't big enough ('enough' sifatdan keyin keladi!).",
      },
    },
    checkpoint: {
      title: 'Section 3 Boss Checkpoint (A2.1–A2.2 Yakuniy Sinov)',
      chestTitle: 'Traveler A2 Oltin Xazinasi',
      challenges: [
        {
          type: 'translate_to_target',
          prompt: "Men ko'chani kesib o'tayotganimda eski do'stimni ko'rdim, lekin u meni ko'rmadi.",
          sherikLine: 'Boss Checkpoint 1/3 (Past Continuous + Past Simple):',
          correctAnswer: "While I was crossing the street I saw my old friend but he didn't see me",
          wordBank: ['While', 'I', 'was', 'crossing', 'the', 'street', 'saw', 'my', 'old', 'friend', 'but', 'he', "didn't", 'see', 'me'],
          explanation: "While I was crossing (davomli) + I saw (V2) + he didn't see (didn't + V1).",
        },
        {
          type: 'translate_to_target',
          prompt: "4 ta xatoni tuzating: «Have you ever went to London? — Yes, I have been there in 2023, and I enjoyed to visit the museums.»",
          sherikLine: 'Boss Checkpoint 2/3 (Present Perfect vs. Past Simple + Gerund):',
          correctAnswer: 'Have you ever been to London Yes I went there in 2023 and I enjoyed visiting the museums',
          wordBank: ['Have', 'you', 'ever', 'been', 'went', 'to', 'London', 'Yes', 'I', 'there', 'in', '2023', 'and', 'enjoyed', 'visiting', 'visit', 'the', 'museums'],
          explanation: "ever been (V3), in 2023 -> went (Past Simple), enjoyed + visiting (V-ing).",
        },
        {
          type: 'fill_in_the_blank',
          prompt: 'Boss Checkpoint 3/3: Modals & Enough',
          sherikLine: "Bo'sh joylarni to'ldiring:",
          sentence: "You ___ pay for this app update — it's free! Also, the text is big ___ to read easily.",
          translation: "Bu ilova yangilanishi uchun pul to'lashingiz shart emas — u bepul! Matn ham o'qish uchun yetarlicha katta.",
          options: ["don't have to, enough", "mustn't, too", "don't have to, too"],
          answer: "don't have to, enough",
          explanation: "Bepul bo'lgani uchun zarurat yo'q ('don't have to'), sifatdan keyin 'big enough'.",
        },
      ],
    },
  }),

  // ============================================================================
  // UNIT 19
  // ============================================================================
  buildMasterEnglishUnit({
    number: 19,
    sectionNumber: 4,
    sectionTitle: "Section 4: Trailblazer (Yo'lboshchi — B1.1)",
    cefr: 'B1.1',
    title: 'Davomiylik: Present Perfect (For va Since)',
    enTitle: 'Present Perfect vs. Past Simple & Duration: For / Since',
    color: 'emerald',
    xpReward: 230,
    communicativeGoal:
      "O'zbek tilida Hozirgi zamonda aytiladigan («5 yildan beri yashayman») gaplarni ingliz tilida Present Perfect ('I have lived here for 5 years') bilan ifodalash.",
    grammarExplanation:
      "O'ZBEK O'RGANUVCHILARI UCHUN ENG MUHIM QOIDA: O'zbek tilida o'tmishda boshlanib, hozir ham davom etayotgan holat Hozirgi zamonda aytiladi: «Men Toshkentda 2020-yildan beri yashayman». Ingliz tilida bunday gaplarda Present Simple yoki Continuous ISHLATILMAYDI (✗ I live here for 5 years)! Buning uchun faqat PRESENT PERFECT ishlatiladi: «I have lived in Tashkent since 2020». • FOR + vaqt miqdori (for five years). • SINCE + boshlanish nuqtasi (since 2019, since I graduated).",
    patterns: [
      {
        type: 'Duration with FOR',
        formula: 'Subject + have / has + V3 + for + time period',
        example: 'We have known each other for twelve years.',
        uz: "Biz bir-birimizni o'n ikki yildan beri taniymiz.",
      },
      {
        type: 'Duration with SINCE',
        formula: 'Subject + have / has + V3 + since + point in time / Past Simple',
        example: 'She has worked at this company since she moved to Tashkent.',
        uz: "U Toshkentga ko'chib kelganidan beri shu kompaniyada ishlaydi.",
      },
      {
        type: 'Unfinished vs. Finished Time',
        formula: 'Present Perfect (today, this week) vs. Past Simple (yesterday, in 2022)',
        example: 'I have had two meetings this morning. vs. I had two meetings yesterday.',
        uz: "Bugun ertalab ikkita uchrashuv o'tkazdim. vs. Kecha ikkita uchrashuv o'tkazdim.",
      },
    ],
    commonMistakes: [
      {
        wrong: 'I am living in Tashkent for five years.',
        right: 'I have lived in Tashkent for five years.',
        why: "'For' va 'since' bilan o'tmishdan hozirgacha davom etgan muddatda Present Perfect ishlatiladi.",
      },
      {
        wrong: 'He has worked here since three months.',
        right: 'He has worked here for three months.',
        why: "'Three months' vaqt davomiyligi bo'lgani uchun 'for' oladi.",
      },
      {
        wrong: 'How long do you know your best friend?',
        right: 'How long have you known your best friend?',
        why: "'How long...?' (qancha vaqtdan beri?) savoli Present Perfectda beriladi.",
      },
    ],
    lexicon: [
      { term: 'for / since', ipa: '/fɔːr/ • /sɪns/', pos: 'prep./conj.', uz: '... davomida / ...-dan buyon', context: 'He has been a pilot since 2018 — for eight years.' },
      { term: 'how long', ipa: '/haʊ lɔːŋ/', pos: 'phr.', uz: 'qancha vaqtdan beri', context: 'How long have you had this laptop?' },
      { term: 'so far / up to now', ipa: '/soʊ fɑːr/', pos: 'adv. phr.', uz: 'shu paytgacha, hozircha', context: 'We have completed four modules so far.' },
      { term: 'own / belong to', ipa: '/oʊn/ • /bɪˈlɔːŋ tuː/', pos: 'verb [stative]', uz: 'egalik qilmoq / tegishli boʻlmoq', context: 'My uncle has owned this bakery for twenty years.' },
      { term: 'be married (to)', ipa: '/ˈmærid/', pos: 'adj. phr.', uz: 'turmush qurgan boʻlmoq', context: 'They have been married since they were twenty-four.' },
      { term: 'employ / employee / employer', ipa: '/ɪmˈplɔɪ/ • /ɪmˈplɔɪiː/', pos: 'verb/noun', uz: 'ishga olmoq / xodim / ish beruvchi', context: 'The firm has employed fifty new engineers this year.' },
      { term: 'promote / promotion', ipa: '/prəˈmoʊt/ • /prəˈmoʊʃn/', pos: 'verb/noun', uz: "lavozimini oshirmoq / ko'tarilish", context: 'She has just received a promotion to senior manager.' },
      { term: 'retire / retired', ipa: '/rɪˈtaɪər/ • /rɪˈtaɪərd/', pos: 'verb/adj.', uz: 'nafaqaga chiqmoq', context: 'My grandfather retired five years ago.' },
      { term: 'colleague / partner', ipa: '/ˈkɑːliːɡ/ • /ˈpɑːrtnər/', pos: 'noun', uz: 'hamkasb / hamkor', context: 'We have been business partners since university.' },
      { term: 'century / decade', ipa: '/ˈsentʃəri/ • /ˈdekeɪd/', pos: 'noun', uz: "asr (100 yil) / o'n yillik (10 yil)", context: 'Technology has changed dramatically over the last decade.' },
      { term: 'entire / whole', ipa: '/ɪnˈtaɪər/ • /hoʊl/', pos: 'adj.', uz: "butun, to'liq", context: 'He has lived in Bukhara his entire life.' },
      { term: 'still', ipa: '/stɪl/', pos: 'adv.', uz: 'hali ham', context: "They still haven't signed the contract." },
    ],
    exercises: {
      pairs: [
        { en: 'for ten years', uz: '10 yildan beri (muddat)' },
        { en: 'since 2020', uz: '2020-yildan buyon (boshlanish)' },
        { en: 'so far', uz: 'shu paytgacha' },
        { en: 'employee', uz: 'xodim' },
        { en: 'employer', uz: 'ish beruvchi' },
        { en: 'decade', uz: "o'n yillik" },
      ],
      wbUzToEn: {
        prompt: 'Biz bir-birimizni universitetni bitirganimizdan buyon taniymiz.',
        answer: 'We have known each other since we graduated from university',
        bank: ['We', 'have', 'known', 'knew', 'each', 'other', 'since', 'for', 'we', 'graduated', 'from', 'university'],
        explanation: "Asosiy gapda Present Perfect ('We have known'), 'since' dan keyin Past Simple ('we graduated').",
      },
      wbEnToUz: {
        prompt: 'My father worked at that factory for fifteen years, and now he works at a bank.',
        answer: "Mening otam o'sha zavodda o'n besh yil ishlagan hozir esa bankda ishlaydi",
        bank: ['Mening', 'otam', "o'sha", 'zavodda', "o'n", 'besh', 'yil', 'ishlagan', 'hozir', 'esa', 'bankda', 'ishlaydi'],
        explanation: "worked (tugagan o'tgan ish) = ishlagan, now he works = hozir ishlaydi.",
      },
      fillBlanks: [
        {
          sentence: "How long ___ your driver's license? — I have had it for three years.",
          translation: 'Haydovchilik guvohnomangiz borligiga qancha vaqt boʻldi? — Uch yildan beri bor.',
          options: ['have you had', 'do you have', 'did you have'],
          answer: 'have you had',
          explanation: "'How long' bilan hozirgacha davom etgan holat Present Perfect ('have you had') bilan so'raladi.",
        },
        {
          sentence: 'Since she ___ the course, her English has improved a lot.',
          translation: "U kursni boshlaganidan buyon ingliz tili ancha yaxshilandi.",
          options: ['started', 'has started', 'starts'],
          answer: 'started',
          explanation: "'Since' bog'lovchisidan keyingi ergash gapda Past Simple ('started') keladi!",
        },
      ],
      listenSpeak: {
        text: "I've lived in Tashkent for six years since I started university in 2020",
        uz: "2020-yilda universitetni boshlaganimdan buyon, olti yildan beri Toshkentda yashayman.",
        ipa: '/aɪv lɪvd ɪn tæʃˈkent fər sɪks jɪrz/',
        focus: "'for six years' (muddat) va 'since I started' (boshlanish nuqtasi).",
        bank: ["I've", 'lived', 'in', 'Tashkent', 'for', 'six', 'years', 'since', 'I', 'started', 'university', 'in', '2020'],
      },
      transform: {
        prompt: "Present Perfect + 'for' yordamida qayta yozing: «She arrived here two hours ago, and she is still here.»",
        answer: 'She has been here for two hours',
        bank: ['She', 'has', 'have', 'been', 'is', 'here', 'for', 'since', 'two', 'hours'],
        explanation: "2 soat oldin kelgan va hali ham shu yerda = She has been here for two hours.",
      },
    },
  }),

  // ============================================================================
  // UNIT 20
  // ============================================================================
  buildMasterEnglishUnit({
    number: 20,
    sectionNumber: 4,
    sectionTitle: "Section 4: Trailblazer (Yo'lboshchi — B1.1)",
    cefr: 'B1.1',
    title: 'Present Perfect Continuous (Have/Has Been + V-ing)',
    enTitle: 'Present Perfect Continuous & Ongoing Processes',
    color: 'emerald',
    xpReward: 230,
    communicativeGoal:
      "'Have/has been + V-ing' yordamida jarayonning davomiyligiga urg'u berish va uni miqdor/natija bildiruvchi Present Perfect Simpledan farqlash.",
    grammarExplanation:
      "Present Perfect Simple (have/has + V3) va Present Perfect Continuous (have/has been + V-ing) farqi: 1. JARAYON DAVOMIYLIGI (How long? → Continuous): «I have been writing emails all morning». 2. MIQDOR NATIJASI (How many? → Simple): «I have written ten emails this morning» (aniq son bor!). 3. TASHQI BELGI: «You are out of breath — have you been running?». Stative fe'llar (know, have, be) hech qachon Continuous bo'lmaydi!",
    patterns: [
      {
        type: 'Ongoing Process (+ / - / ?)',
        formula: 'Subject + have / has (not) + been + V-ing',
        example: 'We have been waiting for the bus for twenty minutes.',
        uz: 'Biz yigirma daqiqadan beri avtobus kutyapmiz.',
      },
      {
        type: 'Process (Continuous) vs. Quantity (Simple)',
        formula: 'have/has been + V-ing (all day) vs. have/has + V3 (50 pages)',
        example: 'She has been reading all afternoon, and she has read fifty pages.',
        uz: "U tushdan keyin tinmay kitob o'qiyapti va ellik bet o'qib bo'ldi.",
      },
      {
        type: 'Visible Present Side-Effect',
        formula: 'Present Evidence ← Subject + have/has been + V-ing',
        example: 'His hands are covered in paint because he has been painting the room.',
        uz: "Uning qo'llari bo'yoq bo'lib ketibdi, chunki u xonani bo'yayotgan edi.",
      },
    ],
    commonMistakes: [
      {
        wrong: 'I have been writing three reports today.',
        right: 'I have written three reports today.',
        why: "Aniq son yoki miqdor ('three reports') aytilganda Simple ('have written') ishlatiladi!",
      },
      {
        wrong: 'We have been knowing each other since childhood.',
        right: 'We have known each other since childhood.',
        why: "'Know' holat fe'li (stative verb) bo'lgani uchun '-ing' olmaydi.",
      },
      {
        wrong: 'It is raining since morning.',
        right: 'It has been raining since morning.',
        why: "'Since morning' (ertalabdan beri) bo'lgani uchun 'has been raining' bo'lishi shart.",
      },
    ],
    lexicon: [
      { term: 'all day / all morning', ipa: '/ɔːl deɪ/', pos: 'adv. phr.', uz: "kun bo'yi / ertalabdan beri", context: 'He has been coding all day without a break.' },
      { term: 'lately / recently', ipa: '/ˈleɪtli/ • /ˈriːsntli/', pos: 'adv.', uz: 'oxirgi paytlarda', context: "I haven't been sleeping well lately." },
      { term: 'out of breath', ipa: '/aʊt əv breθ/', pos: 'adj. phr.', uz: 'nafasi tiqilib, hansirab', context: "Why are you out of breath? — I've been running upstairs!" },
      { term: 'exhausted', ipa: '/ɪɡˈzɔːstɪd/', pos: 'adj.', uz: 'qattiq charchagan, holdan toygan', context: 'She is exhausted because she has been working on the audit all week.' },
      { term: 'negotiate', ipa: '/nɪˈɡoʊʃieɪt/', pos: 'verb', uz: 'muzokara olib bormoq', context: 'The two companies have been negotiating the contract since March.' },
      { term: 'develop / development', ipa: '/dɪˈveləp/ • /dɪˈveləpmənt/', pos: 'verb/noun', uz: 'rivojlantirmoq / rivojlanish', context: 'Our team has been developing a language app for Uzbek learners.' },
      { term: 'save up (money)', ipa: '/seɪv ʌp/', pos: 'phr. verb', uz: "pul yig'moq", context: 'We have been saving up to buy an apartment.' },
      { term: 'train (for)', ipa: '/treɪn/', pos: 'verb', uz: "mashq qilmoq, shug'ullanmoq", context: 'How long have you been training for the marathon?' },
      { term: 'discuss / discussion', ipa: '/dɪˈskʌs/ • /dɪˈskʌʃn/', pos: 'verb/noun', uz: 'muhokama qilmoq', context: "Note: 'discuss' takes NO preposition ('discuss the plan')!" },
      { term: 'solve / solution', ipa: '/sɑːlv/ • /səˈluːʃn/', pos: 'verb/noun', uz: 'hal qilmoq / yechim', context: 'Engineers have been trying to find a solution for hours.' },
      { term: 'increase / decrease', ipa: '/ɪnˈkriːs/ • /dɪˈkriːs/', pos: 'verb/noun', uz: 'oshmoq / kamaymoq', context: 'Exports have been increasing steadily this year.' },
      { term: 'improve / improvement', ipa: '/ɪmˈpruːv/ • /ɪmˈpruːvmənt/', pos: 'verb/noun', uz: "yaxshilanmoq / o'sish", context: 'Your fluency has been improving every week!' },
    ],
    exercises: {
      pairs: [
        { en: 'have been working', uz: 'ishlab kelyapman (jarayon)' },
        { en: 'have written 5 pages', uz: '5 bet yozdim (miqdor)' },
        { en: 'exhausted', uz: 'holdan toygan' },
        { en: 'out of breath', uz: 'hansirab' },
        { en: 'save up', uz: "pul yig'moq" },
        { en: 'negotiate', uz: 'muzokara olib bormoq' },
      ],
      wbUzToEn: {
        prompt: "U (ayol) ertalabdan beri hisobot yozyapti va hozirgacha o'n sahifa yozib bo'ldi.",
        answer: 'She has been writing the report all morning and she has written ten pages so far',
        bank: ['She', 'has', 'been', 'writing', 'the', 'report', 'all', 'morning', 'and', 'she', 'written', 'ten', 'pages', 'so', 'far'],
        explanation: "Jarayon ('all morning') -> has been writing; aniq miqdor ('ten pages') -> has written.",
      },
      wbEnToUz: {
        prompt: 'Why are your clothes wet? — Because I have been walking in the rain without an umbrella.',
        answer: "Nega kiyimlaringiz ho'l Chunki men yomg'irda soyabonsiz yurib kelayotgan edim",
        bank: ['Nega', 'kiyimlaringiz', "ho'l", 'Chunki', 'men', "yomg'irda", 'soyabonsiz', 'yurib', 'kelayotgan', 'edim'],
        explanation: "have been walking in the rain = yomg'irda yurib kelayotgan edim.",
      },
      fillBlanks: [
        {
          sentence: 'We ___ the budget for two hours, and we have made three key decisions.',
          translation: 'Ikki soatdan beri budjetni muhokama qilyapmiz va uchta asosiy qaror qabul qildik.',
          options: ['have been discussing', 'have discussed', 'are discussing'],
          answer: 'have been discussing',
          explanation: "'For two hours' jarayon davomiyligini ko'rsatgani uchun 'have been discussing' tanlanadi.",
        },
        {
          sentence: 'Yesterday we ___ the contract in detail.',
          translation: 'Kecha biz shartnomani batafsil muhokama qildik.',
          options: ['discussed', 'discussed about', 'have discussed'],
          answer: 'discussed',
          explanation: "'Discuss' fe'lidan keyin hech qachon 'about' predlogi qo'yilmaydi!",
        },
      ],
      listenSpeak: {
        text: 'How long have you been learning English and how many units have you completed so far',
        uz: "Qancha vaqtdan beri ingliz tilini o'rganyapsiz va hozirgacha nechta bo'limni tugatdingiz?",
        ipa: '/haʊ lɔːŋ hæv juː bɪn ˈlɜːrnɪŋ ˈɪŋɡlɪʃ/',
        focus: "'been' so'zi og'zaki nutqda qisqa /bɪn/ deb talaffuz qilinadi.",
        bank: ['How', 'long', 'have', 'you', 'been', 'learning', 'English', 'and', 'how', 'many', 'units', 'have', 'you', 'completed', 'so', 'far'],
      },
      transform: {
        prompt: "Continuous (jarayon) va Simple (miqdor) ni birlashtiring: «He started reading this book two hours ago. He is on page 80 now.»",
        answer: 'He has been reading for two hours and he has read 80 pages',
        bank: ['He', 'has', 'been', 'reading', 'for', 'two', 'hours', 'and', 'he', 'read', '80', 'pages'],
        explanation: "Jarayon: has been reading for two hours; Miqdor: has read 80 pages.",
      },
    },
  }),

  // ============================================================================
  // UNIT 21
  // ============================================================================
  buildMasterEnglishUnit({
    number: 21,
    sectionNumber: 4,
    sectionTitle: "Section 4: Trailblazer (Yo'lboshchi — B1.1)",
    cefr: 'B1.1',
    title: 'Shart va Payt Ergash Gaplar: If, Unless, As Soon As',
    enTitle: 'Zero & First Conditionals and Time Clauses',
    color: 'emerald',
    xpReward: 230,
    communicativeGoal:
      "Umumiy qonuniyatlar (Zero Conditional) va kelajakdagi real shartlarni (First Conditional) ifodalash hamda 'if/when/as soon as/unless' qatnashgan qismda 'will' ishlatmaslik qoidasini o'zlashtirish.",
    grammarExplanation:
      "1. ZERO CONDITIONAL (Ilmiy fakt): [If/When + Present Simple], [Present Simple]: «If you heat ice, it melts». 2. FIRST CONDITIONAL (Kelajakdagi real ehtimol): [If + Present Simple], [will + V1]: «If it rains tomorrow, we will stay at home». OLTIN QOIDA: Kelasi zamon ma'nosida bo'lsa ham, «if», «unless» (agar ...-masa), «when», «as soon as» (...-ishi bilanoq), «until» bog'lovchilaridan keyingi ergash gapda HECH QACHON «will» ishlatilmaydi — faqat Present Simple keladi!",
    patterns: [
      {
        type: 'Zero Conditional (100% Fact)',
        formula: 'If / When + Present Simple, Present Simple',
        example: 'If you mix blue and yellow, you get green.',
        uz: "Agar ko'k va sariq rangni aralashtirsangiz, yashil hosil bo'ladi.",
      },
      {
        type: 'First Conditional (Real Future)',
        formula: "If + Present Simple (NO will!), Subject + will / won't + V1",
        example: 'If you study every day, you will reach C1 level.',
        uz: "Agar har kuni o'qisangiz, C1 darajasiga yetasiz.",
      },
      {
        type: 'Unless & Future Time Clauses',
        formula: 'Unless (= If not) / As soon as / Until + Present Simple, Future Clause',
        example: "I will call you as soon as my flight lands. / You won't pass unless you practice.",
        uz: "Samolyotim qo'nishi bilanoq qo'ng'iroq qilaman. / Mashq qilmasangiz, o'ta olmaysiz.",
      },
    ],
    commonMistakes: [
      {
        wrong: 'If the weather will be nice tomorrow, we will go for a walk.',
        right: 'If the weather is nice tomorrow, we will go for a walk.',
        why: "'If' qatnashgan shart qismida kelajak uchun ham Present Simple ('is') ishlatiladi, 'will be' emas!",
      },
      {
        wrong: "Unless you don't hurry, we will miss the train.",
        right: 'Unless you hurry, we will miss the train.',
        why: "'Unless' so'zining o'zi 'agar ...-masangiz' (if not) degan inkor ma'noni beradi; undan keyin 'don't' qo'yilmaydi.",
      },
      {
        wrong: 'Please wait here until the manager will return.',
        right: 'Please wait here until the manager returns.',
        why: "'Until', 'as soon as', 'when' payt bog'lovchilaridan keyin 'will' ishlatilmaydi.",
      },
    ],
    lexicon: [
      { term: 'unless', ipa: '/ənˈles/', pos: 'conj.', uz: 'agar ...-masa (if ... not)', context: "We won't finish on time unless everyone helps." },
      { term: 'as soon as', ipa: '/æz suːn æz/', pos: 'conj.', uz: '...-ishi bilanoq, hamono', context: "I'll send you the document as soon as I get to the office." },
      { term: 'until (till)', ipa: '/ənˈtɪl/', pos: 'conj./prep.', uz: '...-gacha, to ...-maguncha', context: "Don't get off the bus until it stops completely." },
      { term: 'in case', ipa: '/ɪn keɪs/', pos: 'conj.', uz: 'ehtiyot sharti bilan (...-ib qolsa deb)', context: "Take some cash in case the shop doesn't accept cards." },
      { term: 'provided (that) / as long as', ipa: '/prəˈvaɪdɪd/ • /æz lɔːŋ æz/', pos: 'conj.', uz: 'faqat ... sharti bilan', context: 'You can borrow my laptop as long as you bring it back tonight.' },
      { term: 'melt / freeze', ipa: '/melt/ • /friːz/', pos: 'verb', uz: 'erimoq / muzlamoq', context: 'Water freezes if the temperature drops below zero.' },
      { term: 'succeed / success', ipa: '/səkˈsiːd/ • /səkˈses/', pos: 'verb/noun', uz: 'muvaffaqiyat qozonmoq', context: 'If you work systematically, you will succeed.' },
      { term: 'fail / failure', ipa: '/feɪl/ • /ˈfeɪljər/', pos: 'verb/noun', uz: 'muvaffaqiyatsizlikka uchramoq', context: 'Never be afraid of making mistakes or failing at first.' },
      { term: 'delay / cancel', ipa: '/dɪˈleɪ/ • /ˈkænsl/', pos: 'verb/noun', uz: 'kechiktirmoq / bekor qilmoq', context: 'If the fog gets thicker, the airline will delay the flight.' },
      { term: 'opportunity / chance', ipa: '/ˌɑːpərˈtuːnəti/ • /tʃæns/', pos: 'noun', uz: 'imkoniyat', context: "If I get this opportunity, I'll do my very best." },
      { term: 'remind', ipa: '/rɪˈmaɪnd/', pos: 'verb', uz: 'eslatmoq', context: 'Please remind me if I forget to attach the file.' },
      { term: 'depend on', ipa: '/dɪˈpend ɑːn/', pos: 'phr. verb', uz: "bog'liq bo'lmoq (...ga)", context: 'Our picnic tomorrow depends on the weather.' },
    ],
    exercises: {
      pairs: [
        { en: 'unless', uz: 'agar ...-masa' },
        { en: 'as soon as', uz: '...-ishi bilanoq' },
        { en: 'until', uz: 'to ...-maguncha' },
        { en: 'in case', uz: 'ehtiyot sharti bilan' },
        { en: 'depend on', uz: "...ga bog'liq bo'lmoq" },
        { en: 'remind', uz: 'eslatmoq' },
      ],
      wbUzToEn: {
        prompt: "U (erkak) Toshkentga yetib kelishi bilanoq bizga qo'ng'iroq qiladi.",
        answer: 'He will call us as soon as he arrives in Tashkent',
        bank: ['He', 'will', 'call', 'us', 'as', 'soon', 'he', 'arrives', 'arrive', 'in', 'Tashkent'],
        explanation: "'as soon as' dan keyin 'will arrive' emas, Present Simple ('he arrives') keladi!",
      },
      wbEnToUz: {
        prompt: "You won't make progress unless you review your vocabulary regularly.",
        answer: "Agar lug'atingizni muntazam takrorlamasangiz oldinga siljimaysiz",
        bank: ['Agar', "lug'atingizni", 'muntazam', 'takrorlamasangiz', 'oldinga', 'siljimaysiz', 'takrorlasangiz'],
        explanation: "unless you review = agar takrorlamasangiz, won't make progress = oldinga siljimaysiz.",
      },
      fillBlanks: [
        {
          sentence: 'If the client ___ the proposal tomorrow, we will sign the contract on Friday.',
          translation: 'Agar mijoz ertaga taklifni maʼqullasa, juma kuni shartnomani imzolaymiz.',
          options: ['approves', 'will approve', 'approved'],
          answer: 'approves',
          explanation: "First Conditionalning 'If' qismida kelajak uchun ham Present Simple ('approves') ishlatiladi.",
        },
        {
          sentence: 'Take a charger ___ your phone battery runs out during the trip.',
          translation: 'Safar davomida telefon quvvati tugab qolsa deb (ehtiyot sharti bilan) quvvatlagich oling.',
          options: ['in case', 'unless', 'until'],
          answer: 'in case',
          explanation: "Oldindan ehtiyot chorasini ko'rishda 'in case' (...-ib qolsa deb) ishlatiladi.",
        },
      ],
      listenSpeak: {
        text: "As soon as the meeting finishes I'll send you the summary unless the director changes the plan",
        uz: "Yig'ilish tugashi bilanoq, agar direktor rejani o'zgartirmasa, sizga qisqacha xulosani yuboraman.",
        ipa: '/æz suːn æz ðə ˈmiːtɪŋ ˈfɪnɪʃɪz | aɪl send juː ðə ˈsʌməri/',
        focus: "Ergash gapni bosh gapdan ajratuvchi vergulda qisqa pauza qiling.",
        bank: ['As', 'soon', 'as', 'the', 'meeting', 'finishes', "I'll", 'send', 'you', 'the', 'summary', 'unless', 'the', 'director', 'changes', 'the', 'plan'],
      },
      transform: {
        prompt: "'Unless' yordamida qayta yozing: «If you don't reserve a table in advance, we won't find a seat.»",
        answer: "Unless you reserve a table in advance we won't find a seat",
        bank: ['Unless', 'you', 'reserve', "don't", 'a', 'table', 'in', 'advance', 'we', "won't", 'find', 'seat'],
        explanation: "If you don't reserve = Unless you reserve (bo'lishli fe'l bilan!).",
      },
    },
  }),

  // ============================================================================
  // UNIT 22
  // ============================================================================
  buildMasterEnglishUnit({
    number: 22,
    sectionNumber: 4,
    sectionTitle: "Section 4: Trailblazer (Yo'lboshchi — B1.1)",
    cefr: 'B1.1',
    title: 'Aniqlovchi Ergash Gaplar: Who, Which, That, Whose, Where',
    enTitle: 'Defining & Non-Defining Relative Clauses',
    color: 'emerald',
    xpReward: 240,
    communicativeGoal:
      "O'zbek tilida otdan OLDIN sifatdosh ('-gan/-ayotgan') bilan aytiladigan aniqlovchilarni ingliz tilida otdan KEYIN 'who, which, that, whose, where' yordamida tuzish.",
    grammarExplanation:
      "O'zbek tilida aniqlovchi otdan OLDIN keladi: «[Kecha menga qo'ng'iroq qilgan] mijoz». Ingliz tilida esa aniqlovchi ergash gap otdan KEYIN keladi: «The client [who called me yesterday]»! 1. WHO (insonlar uchun). 2. WHICH (narsalar va kompaniyalar uchun). 3. WHOSE (egalik: «...-ning ...-i»). 4. WHERE (joyda harakat sodir bo'lganda: «u yerda»). 5. Vergul bilan ajratilgan (Non-defining) gaplarda «that» hech qachon ishlatilmaydi, faqat «who» yoki «which» qo'yiladi!",
    patterns: [
      {
        type: 'Subject Relative Clause',
        formula: 'Noun + who (person) / which (thing) / that + Verb',
        example: 'I admire people who speak several languages fluently.',
        uz: 'Men bir nechta tilda ravon gapiradigan insonlarga havas qilaman.',
      },
      {
        type: 'Object Relative Clause',
        formula: 'Noun + (who / which / that) + Subject + Verb',
        example: 'The book (that) you recommended is fascinating.',
        uz: 'Siz tavsiya qilgan kitob juda qiziqarli ekan.',
      },
      {
        type: 'Whose & Where',
        formula: 'Noun + whose + Noun + Verb | Place + where + Subject + Verb',
        example: 'That is the woman whose son is a surgeon. / Samarkand is the city where I grew up.',
        uz: "Anavi o'g'li jarroh bo'lgan ayol. / Samarqand — men ulg'aygan shahar.",
      },
    ],
    commonMistakes: [
      {
        wrong: 'The man which lives next door is a professor.',
        right: 'The man who (or that) lives next door is a professor.',
        why: "Insonlar uchun 'which' emas, 'who' yoki 'that' ishlatiladi.",
      },
      {
        wrong: 'The laptop that I bought it yesterday is very fast.',
        right: 'The laptop that I bought yesterday is very fast.',
        why: "Relative clause ichida 'that/which' allaqachon to'ldiruvchi bo'lgani uchun yana 'it' takrorlanmaydi!",
      },
      {
        wrong: 'Tashkent, that is the capital of Uzbekistan, is growing rapidly.',
        right: 'Tashkent, which is the capital of Uzbekistan, is growing rapidly.',
        why: "Vergul bilan ajratilgan (non-defining) gaplarda 'that' qo'llanmaydi, faqat 'which' yoki 'who' keladi.",
      },
    ],
    lexicon: [
      { term: 'who / whom', ipa: '/huː/ • /huːm/', pos: 'pron.', uz: 'kimki (...-gan shaxs)', context: 'An architect is a professional who designs buildings.' },
      { term: 'which / that', ipa: '/wɪtʃ/ • /ðæt/', pos: 'pron.', uz: 'qaysiki (...-gan narsa)', context: 'Here is the key which opens the main gate.' },
      { term: 'whose', ipa: '/huːz/', pos: 'det./pron.', uz: 'kimningki (...-ning ...-i)', context: 'We interviewed a candidate whose CV was outstanding.' },
      { term: 'where', ipa: '/wer/', pos: 'adv./conj.', uz: 'qayerdaki (u yerda)', context: 'This is the café where we first met.' },
      { term: 'admire', ipa: '/ədˈmaɪər/', pos: 'verb', uz: 'havas qilmoq, qoyil qolmoq', context: 'I really admire people who stay calm under pressure.' },
      { term: 'recommend', ipa: '/ˌrekəˈmend/', pos: 'verb', uz: 'tavsiya qilmoq', context: 'Can you recommend a dictionary that explains idioms clearly?' },
      { term: 'invent / inventor', ipa: '/ɪnˈvent/ • /ɪnˈventər/', pos: 'verb/noun', uz: 'ixtiro qilmoq / ixtirochi', context: "Al-Khwarizmi was the scholar whose works gave us the word 'algorithm'." },
      { term: 'customer / client', ipa: '/ˈkʌstəmər/ • /ˈklaɪənt/', pos: 'noun', uz: 'xaridor / mijoz', context: 'The client who called this morning wants to sign the deal.' },
      { term: 'bilingual / fluent', ipa: '/baɪˈlɪŋɡwəl/ • /ˈfluːənt/', pos: 'adj.', uz: 'ikki tilli / ravon', context: 'We need an assistant who is fluent in both Uzbek and English.' },
      { term: 'reliable', ipa: '/rɪˈlaɪəbl/', pos: 'adj.', uz: 'ishonchli', context: 'A reliable friend is someone who supports you in difficult times.' },
      { term: 'contain / include', ipa: '/kənˈteɪn/ • /ɪnˈkluːd/', pos: 'verb', uz: "o'z ichiga olmoq", context: 'This course, which contains forty-two units, covers A0 to C1.' },
      { term: 'valuable', ipa: '/ˈvæljuəbl/', pos: 'adj.', uz: 'qimmatli, qadrli', context: 'Experience is something that money cannot buy.' },
    ],
    exercises: {
      pairs: [
        { en: 'who', uz: 'insonlar uchun' },
        { en: 'which', uz: 'narsalar uchun' },
        { en: 'whose', uz: 'egalik (...-ning ...-i)' },
        { en: 'where', uz: 'joy (u yerda)' },
        { en: 'reliable', uz: 'ishonchli' },
        { en: 'fluent', uz: 'ravon' },
      ],
      wbUzToEn: {
        prompt: "Kecha men sotib olgan kitob o'zbek tarixi haqida.",
        answer: 'The book that I bought yesterday is about Uzbek history',
        bank: ['The', 'book', 'that', 'who', 'I', 'bought', 'it', 'yesterday', 'is', 'about', 'Uzbek', 'history'],
        explanation: "'The book [that I bought yesterday]' — 'it' olmoshini qayta qo'shmang!",
      },
      wbEnToUz: {
        prompt: 'Do you know the engineer whose team developed this mobile application?',
        answer: 'Jamoasi ushbu mobil ilovani ishlab chiqqan muhandisni taniysizmi',
        bank: ['Jamoasi', 'ushbu', 'mobil', 'ilovani', 'ishlab', 'chiqqan', 'muhandisni', 'taniysizmi', 'qaysi'],
        explanation: "the engineer whose team developed... = jamoasi ... ishlab chiqqan muhandis.",
      },
      fillBlanks: [
        {
          sentence: 'Samarkand, ___ is famous for Registan Square, attracts millions of tourists who love history.',
          translation: 'Registon maydoni bilan mashhur boʻlgan Samarqand tarixni sevadigan millionlab sayyohlarni jalb qiladi.',
          options: ['which', 'that', 'who'],
          answer: 'which',
          explanation: "Vergul bilan ajratilgan (non-defining) gapda shahar uchun faqat 'which' ishlatiladi ('that' emas!).",
        },
        {
          sentence: 'That is the restaurant ___ we celebrated our graduation.',
          translation: 'Anavi biz bitiruv kechamizni nishonlagan restoran.',
          options: ['where', 'which', 'whose'],
          answer: 'where',
          explanation: "Restoranda ('u yerda') harakat sodir bo'lgani uchun 'where' tanlanadi.",
        },
      ],
      listenSpeak: {
        text: 'The applicant whose portfolio impressed the director speaks three foreign languages',
        uz: "Portfoliosi direktorda katta taassurot qoldirgan nomzod uchta xorijiy tilda gapiradi.",
        ipa: '/ði ˈæplɪkənt huːz pɔːrtˈfoʊlioʊ ɪmˈprest ðə dəˈrektər/',
        focus: "Defining relative clauselarda vergul va pauza bo'lmaydi.",
        bank: ['The', 'applicant', 'whose', 'portfolio', 'impressed', 'the', 'director', 'speaks', 'three', 'foreign', 'languages'],
      },
      transform: {
        prompt: "'whose' yordamida bitta gapga birlashtiring: «I met a programmer. Her startup won an international award.»",
        answer: 'I met a programmer whose startup won an international award',
        bank: ['I', 'met', 'a', 'programmer', 'whose', 'who', 'her', 'startup', 'won', 'an', 'international', 'award'],
        explanation: "'Her startup' -> 'whose startup'.",
      },
    },
  }),

  // ============================================================================
  // UNIT 23
  // ============================================================================
  buildMasterEnglishUnit({
    number: 23,
    sectionNumber: 4,
    sectionTitle: "Section 4: Trailblazer (Yo'lboshchi — B1.1)",
    cefr: 'B1.1',
    title: 'Majhul Nisbat: Be + Past Participle (V3)',
    enTitle: 'The Passive Voice Across Tenses',
    color: 'emerald',
    xpReward: 240,
    communicativeGoal:
      "O'zbek tilidagi '-il/-in' majhul nisbat qo'shimchasini ingliz tilida 'to be (tegishli zamonda) + V3' formulasi orqali barcha zamonlarda qo'llash.",
    grammarExplanation:
      "O'zbek tilida majhul nisbat fe'lga «-il» yoki «-in» qo'shish bilan yasaladi: «yozildi» (was written), «qurilyapti» (is being built), «hal qilinadi» (will be solved). Ingliz tilida universal formula: PASSIVE = [TO BE (kerakli zamonda)] + [V3]! • Present Simple: am/is/are + V3. • Past Simple: was/were + V3. • Present Perfect: have/has been + V3. • Future/Modal: will/must/can + be + V3. Bajaruvchi «by» bilan, qurol/vosita esa «with» bilan ko'rsatiladi.",
    patterns: [
      {
        type: 'Present & Past Simple Passive',
        formula: 'am/is/are + V3 | was/were + V3',
        example: 'English is spoken worldwide. / The contract was signed yesterday.',
        uz: 'Ingliz tilida butun dunyoda gaplashiladi. / Shartnoma kecha imzolandi.',
      },
      {
        type: 'Continuous & Perfect Passive',
        formula: 'am/is/are being + V3 | have/has been + V3',
        example: 'A new metro line is being built now. / All tickets have been sold.',
        uz: "Hozir yangi metro liniyasi qurilyapti. / Barcha chiptalar sotib bo'lindi.",
      },
      {
        type: 'Future & Modal Passive',
        formula: 'will be + V3 | can / must / should + be + V3',
        example: 'The results will be announced tomorrow. / Passwords must be kept secret.',
        uz: "Natijalar ertaga e'lon qilinadi. / Parollar sir saqlanishi shart.",
      },
    ],
    commonMistakes: [
      {
        wrong: 'This bridge built ten years ago.',
        right: 'This bridge was built ten years ago.',
        why: "'To be' (was/were) yordamchi fe'lisiz V3 ning o'zi majhul nisbat bo'la olmaydi.",
      },
      {
        wrong: 'The package has sent this morning.',
        right: 'The package has been sent this morning.',
        why: "Present Perfect Passive tarkibida 'been' tushib qolmasligi kerak (has been sent = yuborildi).",
      },
      {
        wrong: 'The window was broken by a stone.',
        right: 'The window was broken with a stone.',
        why: "Inson (bajaruvchi) uchun 'by', jonsiz qurol/vosita uchun 'with' ishlatiladi.",
      },
    ],
    lexicon: [
      { term: 'build → built → built', ipa: '/bɪld/ → /bɪlt/', pos: 'verb', uz: 'qurmoq → qurilgan', context: 'The Minor Mosque was built with white marble.' },
      { term: 'grow → grew → grown', ipa: '/ɡroʊ/ → /ɡruː/ → /ɡroʊn/', pos: 'verb', uz: 'yetishtirmoq → yetishtirilgan', context: 'Delicious melons are grown in Khorezm.' },
      { term: 'produce / manufacture', ipa: '/prəˈduːs/ • /ˌmænjuˈfæktʃər/', pos: 'verb', uz: 'ishlab chiqarmoq', context: 'Thousands of cars are manufactured at this plant every year.' },
      { term: 'deliver / delivery', ipa: '/dɪˈlɪvər/ • /dɪˈlɪvəri/', pos: 'verb/noun', uz: 'yetkazib bermoq', context: 'Your order will be delivered within twenty-four hours.' },
      { term: 'submit', ipa: '/səbˈmɪt/', pos: 'verb', uz: 'topshirmoq, taqdim etmoq', context: 'Applications must be submitted online before Friday.' },
      { term: 'announce / announcement', ipa: '/əˈnaʊns/ • /əˈnaʊnsmənt/', pos: 'verb/noun', uz: "e'lon qilmoq / e'lon", context: 'The winner of the competition has just been announced.' },
      { term: 'publish', ipa: '/ˈpʌblɪʃ/', pos: 'verb', uz: 'nashr etmoq, chop etmoq', context: 'When was this dictionary first published?' },
      { term: 'export / import', ipa: '/ɪkˈspɔːrt/ • /ɪmˈpɔːrt/', pos: 'verb/noun', uz: 'eksport / import qilmoq', context: 'Uzbek textiles are exported to more than fifty countries.' },
      { term: 'invite / invitation', ipa: '/ɪnˈvaɪt/ • /ˌɪnvɪˈteɪʃn/', pos: 'verb/noun', uz: 'taklif qilmoq / taklifnoma', context: 'Were you invited to the wedding ceremony?' },
      { term: 'damage / destroy', ipa: '/ˈdæmɪdʒ/ • /dɪˈstrɔɪ/', pos: 'verb', uz: 'zarar yetkazmoq / vayron qilmoq', context: "Fortunately, the historical monument wasn't damaged by the earthquake." },
      { term: 'discover', ipa: '/dɪˈskʌvər/', pos: 'verb', uz: 'kashf qilmoq', context: 'Penicillin was discovered by Alexander Fleming in 1928.' },
      { term: 'require / requirement', ipa: '/rɪˈkwaɪər/ • /rɪˈkwaɪərmənt/', pos: 'verb/noun', uz: 'talab qilmoq / talab', context: 'A visa is not required for short visits to many neighboring countries.' },
    ],
    exercises: {
      pairs: [
        { en: 'is built', uz: 'quriladi' },
        { en: 'was built', uz: 'qurildi' },
        { en: 'is being built', uz: 'qurilyapti' },
        { en: 'has been built', uz: "qurib bo'lindi" },
        { en: 'will be built', uz: 'quriladi (kelajakda)' },
        { en: 'must be built', uz: 'qurilishi shart' },
      ],
      wbUzToEn: {
        prompt: 'Yangi xalqaro aeroport kelasi yili ochiladi va barcha chiptalar onlayn sotiladi.',
        answer: 'The new international airport will be opened next year and all tickets will be sold online',
        bank: ['The', 'new', 'international', 'airport', 'will', 'be', 'opened', 'open', 'next', 'year', 'and', 'all', 'tickets', 'sold', 'online'],
        explanation: "Kelasi zamon majhul nisbati: 'will be opened' va 'will be sold'.",
      },
      wbEnToUz: {
        prompt: 'Our flight has been delayed because the runway is being cleaned right now.',
        answer: "Bizning reysimiz kechiktirildi chunki hozir uchish-qo'nish yo'lagi tozalanyapti",
        bank: ['Bizning', 'reysimiz', 'kechiktirildi', 'chunki', 'hozir', "uchish-qo'nish", "yo'lagi", 'tozalanyapti'],
        explanation: "has been delayed = kechiktirildi, is being cleaned = tozalanyapti.",
      },
      fillBlanks: [
        {
          sentence: 'This medieval observatory ___ by Ulugh Beg in the 1420s.',
          translation: 'Ushbu oʻrta asr rasadxonasi 1420-yillarda Ulugʻbek tomonidan qurilgan.',
          options: ['was built', 'built', 'has built'],
          answer: 'was built',
          explanation: "O'tmishdagi aniq davr ('in the 1420s') va majhul nisbat -> 'was built'.",
        },
        {
          sentence: 'All safety rules must ___ by every employee.',
          translation: 'Barcha xavfsizlik qoidalariga har bir xodim tomonidan rioya qilinishi shart.',
          options: ['be followed', 'follow', 'been followed'],
          answer: 'be followed',
          explanation: "Modal fe'lli majhul nisbat formulasi: 'must + be + V3' ('must be followed').",
        },
      ],
      listenSpeak: {
        text: 'The documents have already been translated into Uzbek and will be sent to the ministry tomorrow',
        uz: "Hujjatlar allaqachon o'zbek tiliga tarjima qilib bo'lindi va ertaga vazirlikka yuboriladi.",
        ipa: '/ðə ˈdɑːkjəmənts hæv ɔːlˈredi bɪn trænzˈleɪtɪd ˈɪntuː ˈʊzbek/',
        focus: "Ot 'EXport' da urg'u 1-bo'g'inga, fe'l 'exPORT' da 2-bo'g'inga tushadi.",
        bank: ['The', 'documents', 'have', 'already', 'been', 'translated', 'into', 'Uzbek', 'and', 'will', 'be', 'sent', 'to', 'the', 'ministry', 'tomorrow'],
      },
      transform: {
        prompt: "Aniq nisbatdan Majhul (Passive) nisbatga o'tkazing: «Our developers have fixed the software bug.»",
        answer: 'The software bug has been fixed by our developers',
        bank: ['The', 'software', 'bug', 'has', 'have', 'been', 'fixed', 'by', 'our', 'developers'],
        explanation: "have fixed -> has been fixed (chunki 'The software bug' birlikda!).",
      },
    },
  }),

  // ============================================================================
  // UNIT 24 (+ SECTION 4 BOSS CHECKPOINT)
  // ============================================================================
  buildMasterEnglishUnit({
    number: 24,
    sectionNumber: 4,
    sectionTitle: "Section 4: Trailblazer (Yo'lboshchi — B1.1)",
    cefr: 'B1.1',
    title: "O'tmish Odatlari (Used To) va Past Perfect (Had + V3)",
    enTitle: 'Past Habits (Used To / Would) & Past Perfect (Had + V3)',
    color: 'emerald',
    xpReward: 240,
    communicativeGoal:
      "Avval bo'lib, hozir to'xtagan odatlarni ('used to + V1') va o'tgan zamondagi bir voqeadan ham OLDIN sodir bo'lgan ishni (Past Perfect: 'had + V3' = '-gan edi') ifodalash.",
    grammarExplanation:
      "1. USED TO + V1 vs. BE/GET USED TO + V-ING: • «used to + V1» = o'tmishda doimiy bo'lgan, lekin hozir to'xtagan odat («I used to play chess every day»). So'roq va inkorda 'd' tushib qoladi: «Did you use to...? / I didn't use to...». • «be/get used to + Noun / V-ing» = ko'nikib qolmoq («I am used to waking up early»). 2. PAST PERFECT (had + V3 = «-gan edi»): O'tgan zamonda ikkita voqeadan OLDINROQ sodir bo'lganini ko'rsatadi: «When we arrived at the station, the train had already left».",
    patterns: [
      {
        type: 'Discontinued Past Habit/State',
        formula: "Subject + used to + V1 | didn't use to + V1 | Did + S + use to + V1?",
        example: "There used to be a small cinema here, but now it's a bank.",
        uz: 'Avval bu yerda kichik kinoteatr boʻlar edi, lekin hozir u bank.',
      },
      {
        type: 'Familiarity / Adaptation',
        formula: 'Subject + am/is/are/got + used to + Noun / V-ing',
        example: 'She quickly got used to driving on the left in London.',
        uz: "U Londonda chap tomonda mashina haydashga tez ko'nikib ketdi.",
      },
      {
        type: 'Past Perfect (Earlier Past)',
        formula: 'Earlier Action (had + V3) ← Later Past Action (Past Simple V2)',
        example: 'By the time I opened the email, the deadline had already passed.',
        uz: "Men xatni ochgan paytimda, muddat allaqachon o'tib bo'lgan edi.",
      },
    ],
    commonMistakes: [
      {
        wrong: 'I use to live in Bukhara now.',
        right: 'I usually live in Bukhara now. (Past: I used to live...)',
        why: "'Used to' faqat o'tgan zamon uchun! Hozirgi odat uchun 'usually + Present Simple' ishlatiladi.",
      },
      {
        wrong: 'I am used to wake up at 6:00 AM.',
        right: 'I am used to waking up at 6:00 AM.',
        why: "Oldida 'am/is/are/get' bo'lsa, 'used to' dan keyin fe'l '-ing' oladi ('ko'nikkanman').",
      },
      {
        wrong: 'When I got home, I realized I forgot my keys at the office.',
        right: 'When I got home, I realized I had forgotten my keys at the office.',
        why: "Kalitni unutish uyga yetib kelishdan OLDIN sodir bo'lgani uchun Past Perfect ('had forgotten') bo'lishi kerak.",
      },
    ],
    lexicon: [
      { term: 'used to', ipa: '/ˈjuːst tuː/', pos: 'modal phr.', uz: 'avval ...-ar edi (hozir unday emas)', context: 'My father used to work as a journalist in the 1990s.' },
      { term: 'get used to', ipa: '/ɡet ˈjuːst tuː/', pos: 'phr. [+ -ing/N]', uz: "ko'nikmoq, o'rganib qolmoq", context: 'It took me a month to get used to the new software.' },
      { term: 'by the time', ipa: '/baɪ ðə taɪm/', pos: 'conj. phr.', uz: '...-gan paytga kelib', context: 'By the time the firefighters arrived, the neighbors had put out the fire.' },
      { term: 'realize', ipa: '/ˈriːəlaɪz/', pos: 'verb', uz: 'anglab yetmoq, payqamoq', context: 'She suddenly realized that she had left her passport at the hotel desk.' },
      { term: 'recognize', ipa: '/ˈrekəɡnaɪz/', pos: 'verb', uz: "tanimoq (ko'rib/eshitib)", context: "I didn't recognize Timur because he had grown a beard." },
      { term: 'childhood', ipa: '/ˈtʃaɪldhʊd/', pos: 'noun', uz: 'bolalik', context: 'Where did you use to spend your summer holidays in your childhood?' },
      { term: 'habit', ipa: '/ˈhæbɪt/', pos: 'noun', uz: 'odat', context: 'Reading twenty pages every evening is a wonderful habit.' },
      { term: 'previously / formerly', ipa: '/ˈpriːviəsli/ • /ˈfɔːrmərli/', pos: 'adv.', uz: 'avval, ilgari', context: 'He had previously worked at two international banks before joining us.' },
      { term: 'disappear', ipa: '/ˌdɪsəˈpɪr/', pos: 'verb', uz: "g'oyib bo'lmoq, yo'qolmoq", context: 'When I looked back, the cat had completely disappeared.' },
      { term: 'prepare → had prepared', ipa: '/prɪˈper/', pos: 'verb', uz: "tayyorlab qo'ygan edi", context: 'She passed the interview easily because she had prepared thoroughly.' },
      { term: 'apologize (for)', ipa: '/əˈpɑːlədʒaɪz/', pos: 'verb', uz: "uzr so'ramoq", context: 'He apologized because he had forgotten our meeting.' },
      { term: "change one's mind", ipa: '/tʃeɪndʒ wʌnz maɪnd/', pos: 'idiom', uz: "fikridan qaytmoq, fikrini o'zgartirmoq", context: 'We had planned to drive, but we changed our minds and took the train.' },
    ],
    exercises: {
      pairs: [
        { en: 'used to live', uz: 'avval yashar edi' },
        { en: 'am used to living', uz: "yashashga ko'nikkanman" },
        { en: 'had already left', uz: "allaqachon ketib bo'lgan edi" },
        { en: 'by the time', uz: '...-gan paytga kelib' },
        { en: 'realize', uz: 'anglab yetmoq' },
        { en: 'recognize', uz: "ko'rib tanimoq" },
      ],
      wbUzToEn: {
        prompt: "Biz kinoteatrga yetib kelgan paytimizda film allaqachon boshlanib bo'lgan edi.",
        answer: 'By the time we arrived at the cinema the movie had already started',
        bank: ['By', 'the', 'time', 'we', 'arrived', 'at', 'cinema', 'movie', 'had', 'has', 'already', 'started'],
        explanation: "'By the time we arrived' (2-voqea: V2) -> 'the movie had already started' (1-voqea: had + V3).",
      },
      wbEnToUz: {
        prompt: "I didn't use to like coffee without sugar, but now I am used to drinking it black.",
        answer: "Men avval shakarsiz qahvani yoqtirmas edim lekin hozir uni qora holda ichishga o'rganib qolganman",
        bank: ['Men', 'avval', 'shakarsiz', 'qahvani', 'yoqtirmas', 'edim', 'lekin', 'hozir', 'uni', 'qora', 'holda', 'ichishga', "o'rganib", 'qolganman'],
        explanation: "didn't use to like = avval yoqtirmas edim, am used to drinking = ichishga o'rganib qolganman.",
      },
      fillBlanks: [
        {
          sentence: '___ play football at school?',
          translation: 'Maktabda futbol oʻynar edingizmi?',
          options: ['Did you use to', 'Were you used to', 'Did you used to'],
          answer: 'Did you use to',
          explanation: "O'tmishdagi odat so'rog'ida 'Did + subject + use to + V1' ('d' tushib qoladi!).",
        },
        {
          sentence: 'The streets were wet because it ___ heavily during the night.',
          translation: "Ko'chalar ho'l edi, chunki tunda qattiq yomg'ir yog'gan edi.",
          options: ['had rained', 'rained', 'has rained'],
          answer: 'had rained',
          explanation: "Ko'chalar ho'l bo'lishidan (were wet) oldin sodir bo'lgan sabab Past Perfect ('had rained') bo'ladi.",
        },
      ],
      listenSpeak: {
        text: 'By the time I reached the airport gate the plane had already taken off',
        uz: "Aeroport chiqish darvozasiga yetib borgan paytimda samolyot allaqachon uchib ketib bo'lgan edi.",
        ipa: '/baɪ ðə taɪm aɪ riːtʃt ði ˈerpɔːrt ɡeɪt | ðə pleɪn həd ɔːlˈredi ˈteɪkən ɔːf/',
        focus: "'used to' birikmasi /ˈjuːstə/ deb jarangsiz /s/ bilan talaffuz qilinadi.",
        bank: ['By', 'the', 'time', 'I', 'reached', 'the', 'airport', 'gate', 'the', 'plane', 'had', 'already', 'taken', 'off'],
      },
      transform: {
        prompt: "Past Perfect ('After') yordamida birlashtiring: «First, she finished her master's degree. Then, she started her own company.»",
        answer: "After she had finished her master's degree she started her own company",
        bank: ['After', 'she', 'had', 'has', 'finished', 'her', "master's", 'degree', 'started', 'own', 'company'],
        explanation: "1-voqea ('had finished') -> 2-voqea ('started').",
      },
    },
    checkpoint: {
      title: 'Section 4 Boss Checkpoint (B1.1 Yakuniy Sinov)',
      chestTitle: 'Trailblazer B1.1 Oltin Xazinasi',
      challenges: [
        {
          type: 'translate_to_target',
          prompt: "Men bu loyiha ustida dushanbadan beri ishlayapman va hozirgacha uchta bo'limni tugatdim.",
          sherikLine: 'Boss Checkpoint 1/3 (Present Perfect Continuous + Simple):',
          correctAnswer: 'I have been working on this project since Monday and I have finished three sections so far',
          alternatives: ['I have been working on this project since Monday and I have completed three sections so far'],
          wordBank: ['I', 'have', 'been', 'working', 'on', 'this', 'project', 'since', 'Monday', 'and', 'finished', 'three', 'sections', 'so', 'far'],
          explanation: "Jarayon ('since Monday') -> have been working; miqdor ('three sections') -> have finished.",
        },
        {
          type: 'translate_to_target',
          prompt: "4 ta xatoni tuzating: «The woman which car was stolen called the police as soon as she will notice it, because the thief escaped.»",
          sherikLine: 'Boss Checkpoint 2/3 (Relative Clauses + Time Clauses + Past Perfect):',
          correctAnswer: 'The woman whose car was stolen called the police as soon as she noticed it because the thief had escaped',
          wordBank: ['The', 'woman', 'whose', 'which', 'car', 'was', 'stolen', 'called', 'the', 'police', 'as', 'soon', 'she', 'noticed', 'will', 'it', 'because', 'thief', 'had', 'escaped'],
          explanation: "whose car (egalik), as soon as she noticed (no will!), had escaped (oldinroq qochib ketgan edi).",
        },
        {
          type: 'fill_in_the_blank',
          prompt: 'Boss Checkpoint 3/3: Used to, Passive & Unless',
          sherikLine: "To'g'ri ketma-ketlikni tanlang:",
          sentence: "I ___ working late now, and the report has ___ approved, so we won't change it ___ the client asks.",
          translation: "Men hozir kechgacha ishlashga ko'nikkanman va hisobot tasdiqlangan, shuning uchun mijoz so'ramasa uni o'zgartirmaymiz.",
          options: ['am used to, been, unless', 'used to, be, if', 'am used to, be, unless'],
          answer: 'am used to, been, unless',
          explanation: "am used to + V-ing (ko'nikkanman), has been approved (Perfect Passive), unless (agar ...-masa).",
        },
      ],
    },
  }),
];
