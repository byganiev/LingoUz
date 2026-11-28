/**
 * Interactive Duolingo Stories (Part IX: All 7 English Stories A1.1 to C1.2 + Korean Story)
 * & Appendix B Contrastive Phonetics / Hangul / Russian Phonics drill tables for LingoUz
 */

export const STORIES = [
  // ============================================================================
  // STORY 1 (CEFR A1.1 — AFTER SECTION 1): AT THE CHORSU CAFÉ
  // ============================================================================
  {
    id: 'story-1-chorsu-cafe',
    number: '01',
    title: 'Chorsudagi Kafeda',
    subtitle: 'At the Chorsu Café',
    courseId: 'en',
    level: 'A1.1 · 1-Boʻlimdan soʻng',
    xpReward: 30,
    gemReward: 15,
    duration: '3 daqiqa',
    accentColor: 'emerald',
    description:
      'Toshkentdagi Chorsu bozori yonidagi shinam qahvaxonada talaba Madina londonlik sayyoh Oliverni uchratib qoladi.',
    lines: [
      {
        id: 's1-1',
        speaker: 'Hikoyachi',
        monogram: 'HK',
        lang: 'en-US',
        text: 'Madina is a student in Tashkent. She is at a small café near Chorsu Bazaar.',
        translation: 'Madina Toshkentda talaba. U Chorsu bozori yaqinidagi kichik kafeda.',
      },
      {
        id: 's1-2',
        speaker: 'Oliver',
        monogram: 'OL',
        lang: 'en-US',
        text: 'Excuse me, is this chair free?',
        translation: 'Kechirasiz, bu stul boʻshmi?',
      },
      {
        id: 's1-3',
        speaker: 'Madina',
        monogram: 'MA',
        lang: 'en-US',
        text: 'Yes, it is! Please sit down. Are you a tourist?',
        translation: 'Ha, boʻsh! Marhamat, oʻtiring. Siz sayyohmisiz?',
      },
      {
        id: 's1-4',
        speaker: 'Oliver',
        monogram: 'OL',
        lang: 'en-US',
        text: 'Yes, I am from London. My name is Oliver. This is my first day in Uzbekistan.',
        translation: 'Ha, men Londondanman. Ismim Oliver. Bu Oʻzbekistondagi birinchi kunim.',
        checkpoint: {
          question: 'Where is Oliver from? (Oliver qayerdan?)',
          options: [
            { id: 'a', text: 'He is from Samarkand.', correct: false },
            { id: 'b', text: 'He is from London.', correct: true },
            { id: 'c', text: 'He is from New York.', correct: false },
          ],
        },
      },
      {
        id: 's1-5',
        speaker: 'Madina',
        monogram: 'MA',
        lang: 'en-US',
        text: 'Welcome to Tashkent, Oliver! My name is Madina. I study English at university.',
        translation: 'Toshkentga xush kelibsiz, Oliver! Ismim Madina. Men universitetda ingliz tilini oʻrganaman.',
      },
      {
        id: 's1-6',
        speaker: 'Waiter',
        monogram: 'WT',
        lang: 'en-US',
        text: 'Good morning! Are you ready to order?',
        translation: 'Xayrli tong! Buyurtma berishga tayyormisiz?',
      },
      {
        id: 's1-7',
        speaker: 'Oliver',
        monogram: 'OL',
        lang: 'en-US',
        text: 'Yes, please. I want a black coffee and two hot samsas with meat.',
        translation: 'Ha, iltimos. Men bitta qora qahva va ikkita issiq goʻshtli somsa xohlayman.',
        checkpoint: {
          question: 'What does Madina order? (Madina nima buyurtma qiladi — keyingi qatorga eʼtibor bering!)',
          options: [
            { id: 'a', text: 'Green tea with lemon.', correct: true },
            { id: 'b', text: 'Black coffee and bread.', correct: false },
            { id: 'c', text: 'Cold water and cake.', correct: false },
          ],
        },
      },
      {
        id: 's1-8',
        speaker: 'Madina',
        monogram: 'MA',
        lang: 'en-US',
        text: 'And I would like a pot of green tea with lemon, please.',
        translation: 'Menga esa bir choynak limonli koʻk choy bersangiz, iltimos.',
      },
      {
        id: 's1-9',
        speaker: 'Oliver',
        monogram: 'OL',
        lang: 'en-US',
        text: 'Madina, your English is very good! Where is the Registan Square? Is it near here?',
        translation: 'Madina, ingliz tilingiz juda yaxshi ekan! Registon maydoni qayerda? U shu yerga yaqinmi?',
      },
      {
        id: 's1-10',
        speaker: 'Madina',
        monogram: 'MA',
        lang: 'en-US',
        text: 'Oh, Oliver! Registan is not in Tashkent! It is in Samarkand — two hours by fast train!',
        translation: 'Voy, Oliver! Registon Toshkentda emas! U Samarqandda — tezyurar poyezdda ikki soatlik yoʻl!',
        checkpoint: {
          question: 'Why does Madina laugh at the end? (Nima uchun Madina oxirida kulib yuboradi?)',
          options: [
            { id: 'a', text: 'Because Oliver does not have money.', correct: false },
            { id: 'b', text: 'Because Oliver thinks Registan Square is in Tashkent, not Samarkand.', correct: true },
            { id: 'c', text: 'Because the café does not have samsa.', correct: false },
          ],
        },
      },
    ],
  },

  // ============================================================================
  // STORY 2 (CEFR A1.2 — AFTER SECTION 2): THE LOST SUITCASE AT TASHKENT AIRPORT
  // ============================================================================
  {
    id: 'story-2-lost-suitcase',
    number: '02',
    title: 'Aeroportda Yoʻqolgan Jomadon',
    subtitle: 'The Lost Suitcase at Tashkent Airport',
    courseId: 'en',
    level: 'A1.2 · 2-Boʻlimdan soʻng',
    xpReward: 35,
    gemReward: 20,
    duration: '3 daqiqa',
    accentColor: 'teal',
    description:
      'Sardor Londondan Toshkent aeroportiga uchib keldi, ammo yuk lentasida uning koʻk jomadoni koʻrinmayapti.',
    lines: [
      {
        id: 's2-1',
        speaker: 'Sardor',
        monogram: 'SR',
        lang: 'en-US',
        text: 'Excuse me, miss. Can you help me? I can\'t find my suitcase.',
        translation: 'Kechirasiz, singlim. Menga yordam bera olasizmi? Jomadonimni topa olmayapman.',
      },
      {
        id: 's2-2',
        speaker: 'Agent',
        monogram: 'AG',
        lang: 'en-US',
        text: 'Of course, sir. Which flight are you arriving from?',
        translation: 'Albatta, janob. Qaysi reysdan uchib kelyapsiz?',
      },
      {
        id: 's2-3',
        speaker: 'Sardor',
        monogram: 'SR',
        lang: 'en-US',
        text: 'Flight HY-202 from London. There are many black bags on the belt, but my bag isn\'t there.',
        translation: 'Londondan HY-202 reysi. Lentada qora sumkalar koʻp, lekin mening sumkam u yerda yoʻq.',
      },
      {
        id: 's2-4',
        speaker: 'Agent',
        monogram: 'AG',
        lang: 'en-US',
        text: 'What does your suitcase look like? Is it big or small?',
        translation: 'Jomadoningizning koʻrinishi qanday? U kattami yoki kichkinami?',
      },
      {
        id: 's2-5',
        speaker: 'Sardor',
        monogram: 'SR',
        lang: 'en-US',
        text: 'It is a large dark-blue suitcase with a yellow ribbon on the handle.',
        translation: 'U dastasida sariq tasmasi bor katta toʻq koʻk jomadon.',
        checkpoint: {
          question: 'What color is Sardor\'s suitcase? (Sardorning jomadoni qanday rangda?)',
          options: [
            { id: 'a', text: 'Small and black.', correct: false },
            { id: 'b', text: 'Large and dark-blue with a yellow ribbon.', correct: true },
            { id: 'c', text: 'Bright red with no handle.', correct: false },
          ],
        },
      },
      {
        id: 's2-6',
        speaker: 'Agent',
        monogram: 'AG',
        lang: 'en-US',
        text: 'What is inside the suitcase?',
        translation: 'Jomadonning ichida nima bor?',
      },
      {
        id: 's2-7',
        speaker: 'Sardor',
        monogram: 'SR',
        lang: 'en-US',
        text: 'There are some winter clothes, three English books, and a box of chocolates for my mother.',
        translation: 'U yerda qishki kiyimlar, uchta inglizcha kitob va onam uchun bir quti shokolad bor.',
        checkpoint: {
          question: 'What gift is inside the suitcase for his mother? (Onasi uchun qanday sovgʻa bor?)',
          options: [
            { id: 'a', text: 'A winter coat.', correct: false },
            { id: 'b', text: 'A box of chocolates.', correct: true },
            { id: 'c', text: 'A gold watch.', correct: false },
          ],
        },
      },
      {
        id: 's2-8',
        speaker: 'Agent',
        monogram: 'AG',
        lang: 'en-US',
        text: 'Look behind you, sir! A gentleman in a grey coat is pulling a dark-blue suitcase with a yellow ribbon right now!',
        translation: 'Orqangizga qarang, janob! Kulrang paltoli bir kishi hozirgina sariq tasmali toʻq koʻk jomadonni tortib ketyapti!',
      },
      {
        id: 's2-9',
        speaker: 'Sardor',
        monogram: 'SR',
        lang: 'en-US',
        text: 'Oh! That\'s my brother Rustam! He is helping me carry it! Thank you so much!',
        translation: 'Voy! Bu mening akam Rustam-ku! U menga jomadonni tashishga yordam beryapti! Katta rahmat!',
        checkpoint: {
          question: 'Who was taking Sardor\'s suitcase? (Sardorning jomadonini kim olib ketayotgan edi?)',
          options: [
            { id: 'a', text: 'His brother Rustam.', correct: true },
            { id: 'b', text: 'The airport pilot.', correct: false },
            { id: 'c', text: 'A stranger from London.', correct: false },
          ],
        },
      },
    ],
  },

  // ============================================================================
  // STORY 3 (CEFR A2.2 — AFTER SECTION 3): A TRAIN JOURNEY FROM SAMARKAND TO TASHKENT
  // ============================================================================
  {
    id: 'story-3-afrosiyob-train',
    number: '03',
    title: 'Samarqanddan Toshkentga Poyezd Sayohati',
    subtitle: 'A Train Journey from Samarkand to Tashkent',
    courseId: 'en',
    level: 'A2.2 · 3-Boʻlimdan soʻng',
    xpReward: 40,
    gemReward: 20,
    duration: '4 daqiqa',
    accentColor: 'blue',
    description:
      '«Afrosiyob» tezyurar poyezdida arxitektor Aziza va xorijlik mehmon Devid Samarqand xotiralari haqida suhbatlashadilar.',
    lines: [
      {
        id: 's3-1',
        speaker: 'Hikoyachi',
        monogram: 'HK',
        lang: 'en-US',
        text: 'The Afrosiyob high-speed train was leaving Samarkand at 5:00 PM while the sun was setting.',
        translation: 'Quyosh botayotgan paytda «Afrosiyob» tezyurar poyezdi soat 17:00 da Samarqanddan joʻnab ketayotgan edi.',
      },
      {
        id: 's3-2',
        speaker: 'David',
        monogram: 'DV',
        lang: 'en-US',
        text: 'Excuse me, I think my seat is next to the window — Seat 14A.',
        translation: 'Kechirasiz, menimcha mening joyim deraza yonida — 14A oʻrindiq.',
      },
      {
        id: 's3-3',
        speaker: 'Aziza',
        monogram: 'AZ',
        lang: 'en-US',
        text: 'Oh, I\'m sorry! I was looking at my photos and didn\'t check the number. Here you go.',
        translation: 'Voy, uzr! Rasmlarimga qarab oʻtirib raqamni tekshirmabman. Marhamat, oʻtiring.',
      },
      {
        id: 's3-4',
        speaker: 'David',
        monogram: 'DV',
        lang: 'en-US',
        text: 'No problem at all! Did you take those photos at the Shah-i-Zinda complex?',
        translation: 'Hechqisi yoʻq! Bu suratlarni Shohi Zinda majmuasida oldingizmi?',
      },
      {
        id: 's3-5',
        speaker: 'Aziza',
        monogram: 'AZ',
        lang: 'en-US',
        text: 'Yes, I did! I went there early this morning before the tour groups arrived. I\'m an architect, so I love studying historical tiles.',
        translation: 'Ha! Bugun ertalab sayyohlik guruhlari kelishidan oldin u yerga bordim. Men meʼmorman, shuning uchun tarixiy koshinlarni oʻrganishni yaxshi koʻraman.',
        checkpoint: {
          question: 'Why did Aziza go to Shah-i-Zinda early in the morning? (Nima uchun Aziza Shohi Zindaga erta tongda bordi?)',
          options: [
            { id: 'a', text: 'Because the tickets were cheaper.', correct: false },
            { id: 'b', text: 'To study and photograph the historical tiles before the tour groups arrived.', correct: true },
            { id: 'c', text: 'Because her train was at 7:00 AM.', correct: false },
          ],
        },
      },
      {
        id: 's3-6',
        speaker: 'David',
        monogram: 'DV',
        lang: 'en-US',
        text: 'That\'s fascinating! While I was walking near Bibi-Khanym Mosque yesterday, I bought this handmade ceramic plate, but I\'m afraid it will break in my backpack.',
        translation: 'Ajoyib! Kecha Bibixonim masjidi yonida yurganimda mana shu qoʻlda yasalgan sopol laganni sotib oldim, lekin ryukzagimda sinib qoladimi deb qoʻrqyapman.',
        checkpoint: {
          question: 'What did David buy yesterday? (Devid kecha nima sotib oldi?)',
          options: [
            { id: 'a', text: 'A silk carpet.', correct: false },
            { id: 'b', text: 'A handmade ceramic plate.', correct: true },
            { id: 'c', text: 'An architecture book.', correct: false },
          ],
        },
      },
      {
        id: 's3-7',
        speaker: 'Aziza',
        monogram: 'AZ',
        lang: 'en-US',
        text: 'If you wrap it in a thick scarf and put it on the top shelf, it won\'t break. Here, you can use my extra bubble wrap!',
        translation: 'Agar uni qalin sharfga oʻrab, yuqori tokchaga qoʻysangiz, u sinmaydi. Mana, mening ortiqcha pufakchali oʻramimdan foydalanishingiz mumkin!',
        checkpoint: {
          question: 'How does Aziza help David protect the plate? (Aziza laganni himoyalashga qanday yordam berdi?)',
          options: [
            { id: 'a', text: 'She buys it from him.', correct: false },
            { id: 'b', text: 'She gives him her extra bubble wrap and advises him to wrap it.', correct: true },
            { id: 'c', text: 'She calls the train conductor.', correct: false },
          ],
        },
      },
    ],
  },

  // ============================================================================
  // STORY 4 (CEFR B1.1 — AFTER SECTION 4): THE REMOTE SOFTWARE ENGINEERING INTERVIEW
  // ============================================================================
  {
    id: 'story-4-remote-interview',
    number: '04',
    title: 'Masofaviy Dasturchi Ish Suhbati',
    subtitle: 'The Remote Software Engineering Interview',
    courseId: 'en',
    level: 'B1.1 · 4-Boʻlimdan soʻng',
    xpReward: 45,
    gemReward: 25,
    duration: '4 daqiqa',
    accentColor: 'violet',
    description:
      'Toshkentlik dasturchi Bekzod London kompaniyasi vakili Xanna bilan Zoom orqali ish suhbatidan oʻtmoqda.',
    lines: [
      {
        id: 's4-1',
        speaker: 'Hannah',
        monogram: 'HN',
        lang: 'en-US',
        text: 'Good afternoon, Bekzod! Can you hear me clearly?',
        translation: 'Xayrli kun, Bekzod! Meni aniq eshityapsizmi?',
      },
      {
        id: 's4-2',
        speaker: 'Bekzod',
        monogram: 'BK',
        lang: 'en-US',
        text: 'Good afternoon, Hannah! Yes, the connection is great. Thank you for inviting me to this interview.',
        translation: 'Xayrli kun, Xanna! Ha, aloqa aʼlo darajada. Meni ushbu suhbatga taklif qilganingiz uchun rahmat.',
      },
      {
        id: 's4-3',
        speaker: 'Hannah',
        monogram: 'HN',
        lang: 'en-US',
        text: 'I see on your CV that you have worked as a backend developer at Tashkent Tech Park for three years.',
        translation: 'Rezyumeingizda Toshkent Texnoparkida uch yildan beri bekend-dasturchi boʻlib ishlayotganingizni koʻryapman.',
      },
      {
        id: 's4-4',
        speaker: 'Bekzod',
        monogram: 'BK',
        lang: 'en-US',
        text: 'That\'s right. I joined the team in 2023, just after I had graduated from university. Since then, three major payment platforms have been built by our department.',
        translation: 'Xuddi shunday. Men jamoaga 2023-yilda, universitetni bitirganimdan darhol keyin qoʻshilganman. Oʻshandan beri boʻlimimiz tomonidan uchta yirik toʻlov platformasi yaratildi.',
        checkpoint: {
          question: 'How long has Bekzod worked at Tashkent Tech Park? (Bekzod qancha vaqtdan beri Texnoparkda ishlaydi?)',
          options: [
            { id: 'a', text: 'For six months.', correct: false },
            { id: 'b', text: 'For three years (since 2023).', correct: true },
            { id: 'c', text: 'For ten years.', correct: false },
          ],
        },
      },
      {
        id: 's4-5',
        speaker: 'Hannah',
        monogram: 'HN',
        lang: 'en-US',
        text: 'Impressive! Can you tell me about a difficult technical problem which you managed to solve recently?',
        translation: 'Qoyilmaqom! Yaqinda oʻzingiz hal qilishga muvaffaq boʻlgan qiyin texnik muammo haqida gapirib bera olasizmi?',
      },
      {
        id: 's4-6',
        speaker: 'Bekzod',
        monogram: 'BK',
        lang: 'en-US',
        text: 'Certainly. Last month, our server response time slowed down during peak hours. Instead of buying expensive hardware, I suggested optimizing the database queries.',
        translation: 'Albatta. Oʻtgan oyda tigʻiz soatlarda serverimizning javob berish vaqti sekinlashib qoldi. Qimmat uskuna sotib olish oʻrniga, maʼlumotlar bazasi soʻrovlarini optimallashtirishni taklif qildim.',
        checkpoint: {
          question: 'How did Bekzod solve the slow server problem? (Bekzod sekin server muammosini qanday hal qildi?)',
          options: [
            { id: 'a', text: 'By buying new expensive computers.', correct: false },
            { id: 'b', text: 'By optimizing the database queries instead of buying hardware.', correct: true },
            { id: 'c', text: 'By closing the app at night.', correct: false },
          ],
        },
      },
      {
        id: 's4-7',
        speaker: 'Hannah',
        monogram: 'HN',
        lang: 'en-US',
        text: 'And what was the result?',
        translation: 'Natija qanday boʻldi?',
      },
      {
        id: 's4-8',
        speaker: 'Bekzod',
        monogram: 'BK',
        lang: 'en-US',
        text: 'Once the code had been updated, transaction speed increased by 40 percent.',
        translation: 'Kod yangilangach, tranzaksiya tezligi 40 foizga oshdi.',
        checkpoint: {
          question: 'By how much did transaction speed increase? (Tranzaksiya tezligi necha foizga oshdi?)',
          options: [
            { id: 'a', text: 'By 40 percent.', correct: true },
            { id: 'b', text: 'By 5 percent.', correct: false },
            { id: 'c', text: 'It did not change.', correct: false },
          ],
        },
      },
    ],
  },

  // ============================================================================
  // STORY 5 (CEFR B1+ — AFTER SECTION 5): PITCHING A FINTECH STARTUP IN SILICON VALLEY
  // ============================================================================
  {
    id: 'story-5-silicon-valley-pitch',
    number: '05',
    title: 'Kremniy Vodiysida Startap Taqdimoti',
    subtitle: 'Pitching a FinTech Startup in Silicon Valley',
    courseId: 'en',
    level: 'B1+ · 5-Boʻlimdan soʻng',
    xpReward: 50,
    gemReward: 25,
    duration: '4 daqiqa',
    accentColor: 'cyan',
    description:
      'Laylo va Diyorbek San-Fransiskoda investorlar oldida taqdimot qilishga tayyorlanmoqda, biroq kutilmaganda proyektor buzilib qoladi.',
    lines: [
      {
        id: 's5-1',
        speaker: 'Laylo',
        monogram: 'LY',
        lang: 'en-US',
        text: 'Diyorbek, our pitch to the venture capital partners starts in fifteen minutes, and the projector still isn\'t working!',
        translation: 'Diyorbek, venchur fond hamkorlariga taqdimotimiz oʻn besh daqiqadan keyin boshlanadi, proyektor esa haliyam ishlamayapti!',
      },
      {
        id: 's5-2',
        speaker: 'Diyorbek',
        monogram: 'DY',
        lang: 'en-US',
        text: 'Calm down, Laylo. The technician must have left an adapter in the conference drawer. Let me look for it.',
        translation: 'Xotirjam boʻl, Laylo. Texnik xodim konferensiya tortmasida adapter qoldirgan boʻlsa kerak. Qarab koʻray-chi.',
      },
      {
        id: 's5-3',
        speaker: 'Laylo',
        monogram: 'LY',
        lang: 'en-US',
        text: 'If we didn\'t have our interactive tablet demos ready, we would be in serious trouble right now.',
        translation: 'Agar interaktiv planshet demolarimiz tayyor boʻlmaganida edi, hozir jiddiy muammoga duch kelgan boʻlardik.',
      },
      {
        id: 's5-4',
        speaker: 'Diyorbek',
        monogram: 'DY',
        lang: 'en-US',
        text: 'Exactly! Yesterday the event organizer told me that we could share the live link directly to the investors\' tablets if the screen failed.',
        translation: 'Xuddi shunday! Kecha tadbir tashkilotchisi menga ekran ishlamay qolsa, jonli havolani toʻgʻridan-toʻgʻri investorlarning planshetlariga ulashishimiz mumkinligini aytgan edi.',
        checkpoint: {
          question: 'Why are Laylo and Diyorbek worried before the pitch? (Taqdimot oldidan ular nega xavotirda?)',
          options: [
            { id: 'a', text: 'They forgot their passports.', correct: false },
            { id: 'b', text: 'The conference room projector is not working.', correct: true },
            { id: 'c', text: 'The investors cancelled the meeting.', correct: false },
          ],
        },
      },
      {
        id: 's5-5',
        speaker: 'Laylo',
        monogram: 'LY',
        lang: 'en-US',
        text: 'Oh, thank goodness we had the pitch deck proofread and redesigned by a professional agency last week!',
        translation: 'Xudoga shukur, oʻtgan hafta taqdimot slaydlarimizni professional agentlikka tekshirtirib va qaytadan dizayn qildirib olgan ekanmiz!',
        checkpoint: {
          question: 'What did they have done last week? (Oʻtgan hafta ular nimani qildirib olgan edilar?)',
          options: [
            { id: 'a', text: 'They had their pitch deck proofread and redesigned by a professional agency.', correct: true },
            { id: 'b', text: 'They bought a new projector.', correct: false },
            { id: 'c', text: 'They hired a new CEO.', correct: false },
          ],
        },
      },
      {
        id: 's5-6',
        speaker: 'Diyorbek',
        monogram: 'DY',
        lang: 'en-US',
        text: 'Look — I found the HDMI adapter and plugged it in! The screen is on! Never give up!',
        translation: 'Qara — HDMI adapterni topdim va uladim! Ekran yondi! Hech qachon taslim boʻlma!',
      },
      {
        id: 's5-7',
        speaker: 'Laylo',
        monogram: 'LY',
        lang: 'en-US',
        text: 'Awesome! By five o\'clock this afternoon, we will have presented our startup to ten global investors!',
        translation: 'Ajoyib! Bugun soat beshgacha startapimizni oʻn nafar global investorga taqdim etib boʻlgan boʻlamiz!',
        checkpoint: {
          question: 'What will they have achieved by 5:00 PM? (Soat 17:00 gacha ular nimaga erishgan boʻladilar?)',
          options: [
            { id: 'a', text: 'They will have presented their startup to ten global investors.', correct: true },
            { id: 'b', text: 'They will have flown back to Tashkent.', correct: false },
            { id: 'c', text: 'They will have sold their laptops.', correct: false },
          ],
        },
      },
    ],
  },

  // ============================================================================
  // STORY 6 (CEFR B2.2 — AFTER SECTION 6): THE ARAL SEA ECOLOGICAL RESTORATION PANEL
  // ============================================================================
  {
    id: 'story-6-aral-sea-panel',
    number: '06',
    title: 'Orolboʻyi Ekologik Anjumani',
    subtitle: 'The Aral Sea Ecological Restoration Panel',
    courseId: 'en',
    level: 'B2.2 · 6-Boʻlimdan soʻng',
    xpReward: 55,
    gemReward: 30,
    duration: '4 daqiqa',
    accentColor: 'rose',
    description:
      'Xalqaro iqlim simpoziumida ekolog-olima Doktor Karimova Orol dengizi tubida saksovul oʻrmonlarini barpo etish natijalarini taqdim etadi.',
    lines: [
      {
        id: 's6-1',
        speaker: 'Dr. Clark',
        monogram: 'DC',
        lang: 'en-US',
        text: 'Dr. Karimova, having led the afforestation initiative in Karakalpakstan for five years, what do you consider the most significant breakthrough?',
        translation: 'Doktor Karimova, Qoraqalpogʻistondagi oʻrmonlashtirish tashabbusiga besh yil rahbarlik qilgach, eng muhim ilmiy burilish deb nimani hisoblaysiz?',
      },
      {
        id: 's6-2',
        speaker: 'Dr. Karimova',
        monogram: 'DK',
        lang: 'en-US',
        text: 'Thank you, Dr. Clark. What truly transformed our results was combining satellite soil analysis with drought-resistant saxaul saplings.',
        translation: 'Rahmat, doktor Klark. Natijalarimizni haqiqatan ham tubdan oʻzgartirgan narsa — sunʼiy yoʻldosh tuproq tahlilini qurgʻoqchilikka chidamli saksovul koʻchatlari bilan birlashtirish boʻldi.',
        checkpoint: {
          question: 'What transformed the results of the afforestation project? (Loyiha natijalarini nima tubdan oʻzgartirdi?)',
          options: [
            { id: 'a', text: 'Combining satellite soil analysis with drought-resistant saxaul saplings.', correct: true },
            { id: 'b', text: 'Importing tropical trees from Brazil.', correct: false },
            { id: 'c', text: 'Building a wall around the desert.', correct: false },
          ],
        },
      },
      {
        id: 's6-3',
        speaker: 'Dr. Clark',
        monogram: 'DC',
        lang: 'en-US',
        text: 'It was once thought that nothing could grow on the salty seabed.',
        translation: 'Bir vaqtlar shoʻr dengiz tubida hech narsa oʻsmaydi deb hisoblangan edi.',
      },
      {
        id: 's6-4',
        speaker: 'Dr. Karimova',
        monogram: 'DK',
        lang: 'en-US',
        text: 'Indeed. Had we relied solely on traditional planting methods, the survival rate of the trees would have remained below 20 percent.',
        translation: 'Darhaqiqat. Agar biz faqat anʼanaviy ekish usullariga tayanganimizda edi, daraxtlarning tutib ketish koʻrsatkichi 20 foizdan pastligicha qolgan boʻlar edi.',
        checkpoint: {
          question: 'What would have happened if they had relied only on traditional methods? (Faqat anʼanaviy usulga tayanilganda nima boʻlardi?)',
          options: [
            { id: 'a', text: 'The survival rate would have remained below 20 percent.', correct: true },
            { id: 'b', text: 'All trees would have grown twice as fast.', correct: false },
            { id: 'c', text: 'The sea would have refilled in one month.', correct: false },
          ],
        },
      },
      {
        id: 's6-5',
        speaker: 'Dr. Clark',
        monogram: 'DC',
        lang: 'en-US',
        text: 'And how has this impacted local communities, despite the harsh climate?',
        translation: 'Qattiq iqlimga qaramay, bu mahalliy aholiga qanday taʼsir koʻrsatdi?',
      },
      {
        id: 's6-6',
        speaker: 'Dr. Karimova',
        monogram: 'DK',
        lang: 'en-US',
        text: 'Despite extreme summer temperatures, over 1.7 million hectares of green cover have been established, significantly reducing toxic dust storms.',
        translation: 'Yozgi jazirama haroratga qaramay, 1,7 million gektardan ortiq yashil qoplama barpo etildi va bu zaharli chang boʻronlarini sezilarli darajada kamaytirdi.',
        checkpoint: {
          question: 'What environmental benefit has the green cover achieved? (Yashil qoplama qanday ekologik foyda keltirdi?)',
          options: [
            { id: 'a', text: 'It has significantly reduced toxic dust storms.', correct: true },
            { id: 'b', text: 'It has increased summer temperatures.', correct: false },
            { id: 'c', text: 'It has eliminated winter snow.', correct: false },
          ],
        },
      },
    ],
  },

  // ============================================================================
  // STORY 7 (CEFR C1.2 — AFTER SECTION 7): INTERNATIONAL TRADE & AI GOVERNANCE NEGOTIATION
  // ============================================================================
  {
    id: 'story-7-ai-governance-negotiation',
    number: '07',
    title: 'Xalqaro Savdo va Sunʼiy Intellekt Muzokaralari',
    subtitle: 'International Trade & AI Governance Negotiation',
    courseId: 'en',
    level: 'C1.2 · 7-Boʻlim Yakuni',
    xpReward: 65,
    gemReward: 35,
    duration: '5 daqiqa',
    accentColor: 'amber',
    description:
      'Jenevadagi sammitda Oʻzbekiston vakili Elchi Ortiqov va komissar Vagner transchegaraviy raqamli savdo hamda sunʼiy intellekt xavfsizligi boʻyicha muzokara olib boradilar.',
    lines: [
      {
        id: 's7-1',
        speaker: 'Commissioner Wagner',
        monogram: 'CW',
        lang: 'en-US',
        text: 'Ambassador Ortiqov, while we welcome cross-border digital trade, we remain concerned that rapid automation may outpace regulatory oversight.',
        translation: 'Elchi Ortiqov, biz transchegaraviy raqamli savdoni olqishlasak-da, tezkor avtomatlashtirish nazorat mexanizmlaridan oʻzib ketishi mumkinligidan xavotirdamiz.',
      },
      {
        id: 's7-2',
        speaker: 'Ambassador Ortiqov',
        monogram: 'AO',
        lang: 'en-US',
        text: 'Your point is well taken, Commissioner. Under no circumstances should we cut corners on algorithmic transparency.',
        translation: 'Fikringiz oʻrinli, komissar. Biz hech qanday holatda algoritmik shaffoflik masalasida sifatdan tejab qoʻl uchida ish qilmasligimiz shart.',
        checkpoint: {
          question: 'What does Ambassador Ortiqov insist must never be compromised? (Elchi Ortiqov nimada aslo yon bosmaslik kerakligini taʼkidlaydi?)',
          options: [
            { id: 'a', text: 'Algorithmic transparency and data privacy.', correct: true },
            { id: 'b', text: 'Paper-based customs forms.', correct: false },
            { id: 'c', text: 'Short-term profit margins.', correct: false },
          ],
        },
      },
      {
        id: 's7-3',
        speaker: 'Commissioner Wagner',
        monogram: 'CW',
        lang: 'en-US',
        text: 'Precisely. Were we to sign the protocol without an audit clause, public trust could be undermined.',
        translation: 'Aynan shunday. Agar protokolni audit bandisiz imzolaganimizda, jamoatchilik ishonchiga putur yetishi mumkin edi.',
      },
      {
        id: 's7-4',
        speaker: 'Ambassador Ortiqov',
        monogram: 'AO',
        lang: 'en-US',
        text: 'Therefore, our delegation proposes that an independent ethics committee be established and that its annual reports be made publicly accessible.',
        translation: 'Shu bois, delegatsiyamiz mustaqil etika qoʻmitasi tuzilishini va uning yillik hisobotlari jamoatchilik uchun ochiq boʻlishini taklif etadi.',
        checkpoint: {
          question: 'What mandative subjunctive proposal does the Ambassador make? (Elchi qanday rasmiy taklif kiritadi?)',
          options: [
            { id: 'a', text: 'That an independent ethics committee be established and its reports be made public.', correct: true },
            { id: 'b', text: 'That all AI research be suspended for ten years.', correct: false },
            { id: 'c', text: 'That tariffs be doubled immediately.', correct: false },
          ],
        },
      },
      {
        id: 's7-5',
        speaker: 'Commissioner Wagner',
        monogram: 'CW',
        lang: 'en-US',
        text: 'Seldom have I seen a proposal that balances innovation and compliance so effectively. The compliance standards of this draft far surpass those of the 2021 treaty.',
        translation: 'Innovatsiya va qoidalarga muvofiqlikni shu qadar samarali muvozanatlashtirgan taklifni kamdan-kam koʻrganman. Ushbu loyihaning standartlari 2021-yilgi shartnomanikidan ancha ustun turadi.',
      },
      {
        id: 's7-6',
        speaker: 'Ambassador Ortiqov',
        monogram: 'AO',
        lang: 'en-US',
        text: 'Indeed. The more closely our institutions collaborate, the more resilient our digital economy will become.',
        translation: 'Darhaqiqat. Institutlarimiz qanchalik yaqin hamkorlik qilsa, raqamli iqtisodiyotimiz shunchalik barqaror boʻladi.',
        checkpoint: {
          question: 'How does Commissioner Wagner compare the new draft to the 2021 treaty? (Komissar yangi loyihani 2021-yilgi shartnoma bilan qanday qiyoslaydi?)',
          options: [
            { id: 'a', text: 'Its standards are weaker than those of the 2021 treaty.', correct: false },
            { id: 'b', text: 'Its compliance standards far surpass those of the 2021 treaty.', correct: true },
            { id: 'c', text: 'It is identical to the 2021 treaty.', correct: false },
          ],
        },
      },
    ],
  },

  // ============================================================================
  // KOREAN STORY (PRESERVED FOR KOREAN LEARNERS)
  // ============================================================================
  {
    id: 'story-seoul-bakery',
    number: '08',
    title: 'Seuldagi Nonvoyxona',
    subtitle: '서울의 빵집 (Bakery in Seoul)',
    courseId: 'ko',
    level: 'EPS-TOPIK 1',
    xpReward: 30,
    gemReward: 20,
    duration: '2 daqiqa',
    accentColor: 'rose',
    description:
      'Seulda ishlayotgan Diyor ertalab koreys nonvoyxonasiga kirib koreys tilida buyurtma beradi.',
    lines: [
      {
        id: 'k1',
        speaker: 'Sotuvchi',
        monogram: 'ST',
        lang: 'ko-KR',
        text: '어서 오세요! 무엇을 드릴까요?',
        translation: 'Xush kelibsiz! Sizga nima beray?',
      },
      {
        id: 'k2',
        speaker: 'Diyor',
        monogram: 'DY',
        lang: 'ko-KR',
        text: '안녕하세요! 따뜻한 빵하고 우유 주세요.',
        translation: 'Assalomu alaykum! Iliq non va sut bering, iltimos.',
        checkpoint: {
          question: 'Diyor non bilan birga nima soʻradi?',
          options: [
            { id: 'a', text: 'Sut (우유)', correct: true },
            { id: 'b', text: 'Choy (차)', correct: false },
            { id: 'c', text: 'Olma (사과)', correct: false },
          ],
        },
      },
      {
        id: 'k3',
        speaker: 'Sotuvchi',
        monogram: 'ST',
        lang: 'ko-KR',
        text: '네, 여기 있습니다. 한국어를 아주 잘하시네요!',
        translation: 'Marhamat, mana. Koreys tilida juda yaxshi gapirar ekansiz!',
      },
      {
        id: 'k4',
        speaker: 'Diyor',
        monogram: 'DY',
        lang: 'ko-KR',
        text: '감사합니다! 좋은 하루 보내세요.',
        translation: 'Rahmat! Kuningiz xayrli oʻtsin.',
        checkpoint: {
          question: 'Sotuvchi Diyorni nima deb maqtadi?',
          options: [
            { id: 'a', text: 'Koreys tilida juda yaxshi gapirishi haqida', correct: true },
            { id: 'b', text: 'Yangi mashina olgani haqida', correct: false },
          ],
        },
      },
    ],
  },
];

export const ALPHABET_SYSTEMS = {
  en: {
    id: 'en',
    code: 'EN',
    title: 'Ingliz Qiyosiy Fonetikasi va Urgʻu Qoidalari (Appendix B)',
    subtitle:
      'Oʻzbek oʻrganuvchilari eng koʻp adashadigan 10 ta fonetik tuzoq, IPA transkripsiya va bogʻlama nutq (Connected Speech) qoidalari.',
    speechLang: 'en-US',
    sections: [
      {
        name: '10 Qiyosiy Fonetik Tuzoq (Contrastive Phonetics & Stress Guide)',
        description: 'Har bir karta ustiga bosib haqiqiy talaffuzni eshiting va oʻzbek tili bilan farqini oʻrganing:',
        items: [
          {
            char: 'TH /θ/ · /ð/',
            roman: 'think /θɪŋk/ · this /ðɪs/',
            uzSound: 'Til uchi yuqori va pastki tishlar ORASIDA (S yoki Z emas!)',
            example: 'Think · Three · This · Mother · Weather',
            audioText: 'Think about this weather',
          },
          {
            char: 'W /w/ vs V /v/',
            roman: 'west /west/ · vest /vest/',
            uzSound: '/w/ — lablar dumaloq; /v/ — yuqori tish pastki labga tegadi',
            example: 'West vs Vest · Wine vs Vine · Very well',
            audioText: 'Very well in the west',
          },
          {
            char: '/ɪ/ vs /iː/',
            roman: 'ship /ʃɪp/ · sheep /ʃiːp/',
            uzSound: 'Qisqa /ɪ/ (kema) va choʻziq /iː/ (qoʻy) maʼnoni oʻzgartiradi',
            example: 'Ship vs Sheep · Live vs Leave · Sit vs Seat',
            audioText: 'Please sit on this seat',
          },
          {
            char: '/æ/ vs /e/',
            roman: 'bad /bæd/ · bed /bed/',
            uzSound: '/æ/ — jagʻ keng ochiladi (bad, man); /e/ — oʻrtacha (bed, men)',
            example: 'Man vs Men · Bad vs Bed · Sat vs Set',
            audioText: 'The man sat on the bed',
          },
          {
            char: 'Silent Letters',
            roman: 'kn- · wr- · -mb · -bt · -gh',
            uzSound: 'Yoziladi, lekin OʻQILMAYDI (know, write, climb, doubt, night)',
            example: 'Know /nəʊ/ · Write /raɪt/ · Doubt /daʊt/ · Island /ˈaɪlənd/',
            audioText: 'I know how to write without a doubt',
          },
          {
            char: '-ED Endings',
            roman: '/t/ · /d/ · /ɪd/',
            uzSound: 'Jarangsizdan keyin /t/ (worked), jaranglidan /d/ (played), t/d dan keyin /ɪd/ (wanted)',
            example: 'Worked /wɜːkt/ · Lived /lɪvd/ · Wanted /ˈwɒntɪd/',
            audioText: 'He worked hard and wanted to succeed',
          },
          {
            char: 'Stress Shift',
            roman: 'PREsent (ot) vs preSENT (feʼl)',
            uzSound: '2 boʻgʻinli soʻzlarda urgʻu 1-boʻgʻinda boʻlsa OT, 2-boʻgʻinda boʻlsa FEʼL',
            example: 'REcord (n) / reCORD (v) · EXport (n) / exPORT (v)',
            audioText: 'Please present the present and record the record',
          },
          {
            char: 'Schwa /ə/',
            roman: 'about /əˈbaʊt/ · teacher /ˈtiːtʃə/',
            uzSound: 'Urgʻusiz boʻgʻindagi unlilar qisqa, boʻshashgan /ə/ ga aylanadi',
            example: 'About · Photograph /ˈfəʊtəɡrɑːf/ · Photography /fəˈtɒɡrəfi/',
            audioText: 'Photography is about capturing moments',
          },
          {
            char: 'Aspiration /pʰ tʰ kʰ/',
            roman: 'pen /pʰen/ · ten /tʰen/ · key /kʰiː/',
            uzSound: 'Soʻz boshida P, T, K harflari kuchli nafas zarbi bilan aytiladi',
            example: 'Take time · Keep calm · Pay attention',
            audioText: 'Please take your time',
          },
          {
            char: 'Connected Speech',
            roman: 'must\'ve · would\'ve · going to',
            uzSound: 'Ogʻzaki nutqda soʻzlar ulanib ketadi: must have → /ˈmʌstəv/',
            example: 'Must\'ve forgotten · Would\'ve called · Turn it off',
            audioText: 'He must have forgotten to turn it off',
          },
        ],
      },
    ],
  },
  ko: {
    id: 'ko',
    code: 'KO',
    title: 'Koreys Hangul Alifbosi (한글)',
    subtitle: 'Qirol Sejong tomonidan yaratilgan ilmiy alifbo. Har bir harf ustiga bosib talaffuzini eshiting.',
    speechLang: 'ko-KR',
    sections: [
      {
        name: 'Asosiy Unlilar (모음 — Vowels)',
        description: 'Oʻzbek tilidagi unlilarga juda yaqin tovushlar:',
        items: [
          { char: 'ㅏ', roman: 'a', uzSound: 'A (Anor)', example: '아이 (ai) — Bola', audioText: '아' },
          { char: 'ㅑ', roman: 'ya', uzSound: 'Ya (Yaxshi)', example: '야구 (yagu) — Beysbol', audioText: '야' },
          { char: 'ㅓ', roman: 'eo', uzSound: 'Oʻ va O oraligʻi', example: '어머니 (eomeoni) — Ona', audioText: '어' },
          { char: 'ㅕ', roman: 'yeo', uzSound: 'Yo (Yumshoq)', example: '여름 (yeoreum) — Yoz', audioText: '여' },
          { char: 'ㅗ', roman: 'o', uzSound: 'Oʻ (Oʻrik)', example: '오이 (oi) — Bodring', audioText: '오' },
          { char: 'ㅛ', roman: 'yo', uzSound: 'Yo (Yoʻl)', example: '요리 (yori) — Ovqat pishirish', audioText: '요' },
          { char: 'ㅜ', roman: 'u', uzSound: 'U (Uzum)', example: '우유 (uyu) — Sut', audioText: '우' },
          { char: 'ㅠ', roman: 'yu', uzSound: 'Yu (Yulduz)', example: '유리 (yuri) — Oyna', audioText: '유' },
          { char: 'ㅡ', roman: 'eu', uzSound: 'Qisqa I (Tishlar orasidan)', example: '으뜸 (eutteum) — Aʼlo', audioText: '으' },
          { char: 'ㅣ', roman: 'i', uzSound: 'I (Ilm)', example: '이름 (ireum) — Ism', audioText: '이' },
        ],
      },
      {
        name: 'Asosiy Undoshlar (자음 — Consonants)',
        description: 'Boʻgʻin boshida va oxirida keluvchi asosiy undosh harflar:',
        items: [
          { char: 'ㄱ', roman: 'g / k', uzSound: 'G / K', example: '가방 (gabang) — Sumka', audioText: '가' },
          { char: 'ㄴ', roman: 'n', uzSound: 'N (Non)', example: '나라 (nara) — Mamlakat', audioText: '나' },
          { char: 'ㄷ', roman: 'd / t', uzSound: 'D / T', example: '다리 (dari) — Koʻprik', audioText: '다' },
          { char: 'ㄹ', roman: 'r / l', uzSound: 'R / L', example: '라디오 (radio) — Radio', audioText: '라' },
          { char: 'ㅁ', roman: 'm', uzSound: 'M (Meva)', example: '마음 (maeum) — Qalb', audioText: '마' },
          { char: 'ㅂ', roman: 'b / p', uzSound: 'B / P', example: '바다 (bada) — Dengiz', audioText: '바' },
          { char: 'ㅅ', roman: 's / sh', uzSound: 'S / Sh', example: '사람 (saram) — Inson', audioText: '사' },
          { char: 'ㅇ', roman: 'ng / -', uzSound: 'Soqov / NG', example: '아기 (agi) — Chaqaloq', audioText: '아' },
          { char: 'ㅈ', roman: 'j', uzSound: 'J (Joʻja)', example: '자동차 (jadongcha) — Mashina', audioText: '자' },
          { char: 'ㅎ', roman: 'h', uzSound: 'H (Havo)', example: '하늘 (haneul) — Osmon', audioText: '하' },
        ],
      },
    ],
  },
  ru: {
    id: 'ru',
    code: 'RU',
    title: 'Rus Tovushlari va Urgʻu Qoidalari (Фонетика)',
    subtitle: 'Oʻzbek kirill alifbosida uchramaydigan yoki maxsus talaffuz qilinadigan rus harflari.',
    speechLang: 'ru-RU',
    sections: [
      {
        name: 'Maxsus Rus Harflari va Yumshoqlik Belgisi',
        description: 'Toʻgʻri talaffuz qilish uchun eshitib takrorlang:',
        items: [
          { char: 'Ы', roman: 'y', uzSound: 'Chuqur I (Tomoqdan)', example: 'Мы (Biz) · Вы (Siz)', audioText: 'Вы' },
          { char: 'Щ', roman: 'shch', uzSound: 'Yumshoq choʻziq Shch', example: 'Борщ · Ещё (Yana)', audioText: 'Ещё' },
          { char: 'Ц', roman: 'ts', uzSound: 'Ts (Sirk / Markaz)', example: 'Центр (Markaz)', audioText: 'Центр' },
          { char: 'Ь', roman: 'yumshoq', uzSound: 'Oldingi undoshni yumshatadi', example: 'День (Kun) · Мать', audioText: 'День' },
          { char: 'Ё', roman: 'yo', uzSound: 'Har doim urgʻuli YO', example: 'Всё (Hammasi)', audioText: 'Всё' },
          { char: 'Ж', roman: 'zh', uzSound: 'Qalin J (Jurnal)', example: 'Жизнь (Hayot)', audioText: 'Жизнь' },
        ],
      },
    ],
  },
};
