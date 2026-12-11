window.TABI_DATA = (() => {
  const STUDY_PLAN = [
    {
      day: 1,
      week: 1,
      title: 'Vowels & K-Row + Essential Greetings',
      minutes: '30 min',
      summary: 'Master the 5 pure Japanese vowels (a-i-u-e-o) and the ka-row (ka-ki-ku-ke-ko), plus the 4 politeness phrases you will say every hour in Japan.',
      yue: '先搞掂 5 個母音 + か行（由漢字「加幾久計己」演變），加 4 句最常用禮貌用語。',
      tasks: [
        'Learn あいうえお (a-i-u-e-o) and かきくけこ (ka-ki-ku-ke-ko) step by step in Guided Learn mode.',
        'Score 10/10 in the Kana Quiz on the a and ka rows.',
        'Listen to and repeat Sumimasen, Arigatō gozaimasu, Onegaishimasu, and Daijōbu desu.'
      ],
      jumpAction: { tab: 'kana', script: 'hiragana', mode: 'learn', learnRow: 'a', rows: ['a', 'ka'], label: 'Start Guided a & ka Lesson →' }
    },
    {
      day: 2,
      week: 1,
      title: 'Hiragana S, T, N Rows + Yes / No / Please',
      minutes: '35 min',
      summary: 'Add 15 more hiragana including shi, chi, and tsu, and lock in polite requests at shops and counters.',
      yue: '學埋 さ・た・な 三行（注意 し=shi、ち=chi、つ=tsu），加埋點餐必講「これをください」。',
      tasks: [
        'Study さしすせそ (sa-shi-su-se-so), たちつてと (ta-chi-tsu-te-to), and なにぬねの (na-ni-nu-ne-no) in Guided Learn mode.',
        'Run a Multiple Choice + Type Romaji quiz on rows a through na.',
        'Practice Hai / Iie and Kore o kudasai ("This one, please") in the Phrasebook.'
      ],
      jumpAction: { tab: 'kana', script: 'hiragana', mode: 'learn', learnRow: 'sa', rows: ['sa', 'ta', 'na'], label: 'Start Guided sa, ta, na Lesson →' }
    },
    {
      day: 3,
      week: 1,
      title: 'Finish All 46 Hiragana + Dakuten Sounds',
      minutes: '40 min',
      summary: 'Complete the remaining hiragana rows (ha, ma, ya, ra, wa, n) and learn how two tiny marks turn ka into ga.',
      yue: '完成晒 46 個平假名（はまやらわ・ん），再睇兩點濁音點樣將 ka 變 ga（加點變濁音）。',
      tasks: [
        'Explore は (ha-hi-fu-he-ho), ま (ma-mi-mu-me-mo), や (ya-yu-yo), ら (ra-ri-ru-re-ro), and わ・を・ん (wa-wo-n) in Guided Learn.',
        'Switch to Dakuten and preview how が (ga), ざ (za), だ (da), ば (ba), and ぱ (pa) work.',
        'Read 8 real hiragana food & greeting words in the Word Drill.'
      ],
      jumpAction: { tab: 'kana', script: 'hiragana', mode: 'learn', learnRow: 'ha', rows: ['ha', 'ma', 'ya', 'ra', 'wa', 'n'], label: 'Finish Hiragana Rows →' }
    },
    {
      day: 4,
      week: 1,
      title: 'Katakana Part 1: Menus & Café Words',
      minutes: '35 min',
      summary: 'Katakana unlocks half of Japanese restaurant menus and café boards because foreign words are written in it.',
      yue: '片假名主要寫外來詞——餐牌上面嘅咖啡、雪糕、的士全部靠佢，先學 ア 至 ナ 行。',
      tasks: [
        'Study katakana rows ア (a) through ナ (na) (25 characters) in Guided Learn mode.',
        'Spot the visual differences between tricky pairs like シ (shi) vs ツ (tsu).',
        'Quiz yourself on katakana rows a through na.'
      ],
      jumpAction: { tab: 'kana', script: 'katakana', mode: 'learn', learnRow: 'a', rows: ['a', 'ka', 'sa', 'ta', 'na'], label: 'Start Katakana Part 1 →' }
    },
    {
      day: 5,
      week: 1,
      title: 'Katakana Part 2: Hotels, Trains & Shopping',
      minutes: '35 min',
      summary: 'Finish all 46 katakana characters and decode signs like ホテル (hotel), トイレ (toilet), and チケット (ticket).',
      yue: '學埋 ハ 至 ン 行，即刻睇得明 ホテル（酒店）、トイレ（廁所）、コンビニ（便利店）。',
      tasks: [
        'Learn katakana rows ハ (ha) through ン (n) in Guided Learn mode.',
        'Run the Listening quiz across full Katakana so your ear matches each shape.',
        'Practice 10 loanwords in the Katakana Word Drill.'
      ],
      jumpAction: { tab: 'kana', script: 'katakana', mode: 'learn', learnRow: 'ha', rows: ['ha', 'ma', 'ya', 'ra', 'wa', 'n'], label: 'Finish Katakana Rows →' }
    },
    {
      day: 6,
      week: 1,
      title: 'Long Vowels, Small っ & Restaurant Basics',
      minutes: '30 min',
      summary: 'Understand the dash ー in katakana (コーヒー = kōhī) and small っ pause (チケット = chiketto), then learn to order.',
      yue: '認住長音「ー」同促音小「っ」停一拍，再用萬能句式「〜をください」練習落單。',
      tasks: [
        'Review Restaurant phrases: table for two, menu, water, and bill.',
        'Use the Pattern Builder to make 5 different "X o kudasai" orders out loud.',
        'Star your top 5 personal food phrases in the Phrasebook.'
      ],
      jumpAction: { tab: 'phrases', category: 'restaurant', pattern: 'wo_kudasai', label: 'Open Restaurant Builder →' }
    },
    {
      day: 7,
      week: 1,
      title: 'Week 1 Checkpoint: Mixed Kana & Polite Core',
      minutes: '35 min',
      summary: 'Consolidate all 92 basic kana with weakest-first drilling so no sticky character slows you down later.',
      yue: '第一週總複習：開「優先練習未熟字」清晒成日認錯嘅假名，再試讀實戰單字。',
      tasks: [
        'Turn on "Prioritize unmastered / missed kana" and pass 20 questions in Hiragana.',
        'Repeat 20 weakest-first questions in Katakana.',
        'Do a quick no-romaji scan of 10 Words in the Word Drill.'
      ],
      jumpAction: { tab: 'kana', script: 'hiragana', mode: 'quiz', rows: ['a', 'ka', 'sa', 'ta', 'na', 'ha', 'ma', 'ya', 'ra', 'wa', 'n'], label: 'Week 1 Kana Checkpoint →' }
    },
    {
      day: 8,
      week: 2,
      title: 'Pattern 1 & 2: "Please Give Me" & "Where Is?"',
      minutes: '30 min',
      summary: 'Two sentence frames cover 60% of tourist interactions: asking for things and finding stations, exits, and toilets.',
      yue: '兩句萬能框架搞掂 60% 對話：「唔該俾我…」同「唔好意思，…喺邊？」加埋方向漢字。',
      tasks: [
        'Build 6 sentences with "X o kudasai" and 6 with "X wa doko desu ka?" in the Pattern Builder.',
        'Learn the direction kanji: 出, 入, 口, 駅, 北, 南, 東, 西.',
        'Read the Essentials & Trains phrases and practice "Show Local" mode.'
      ],
      jumpAction: { tab: 'phrases', category: 'essentials', pattern: 'wa_dokodesuka', label: 'Practice "Where Is?" →' }
    },
    {
      day: 9,
      week: 2,
      title: 'Numbers 1–10,000 & "How Much Is This?"',
      minutes: '35 min',
      summary: 'Master Japanese prices (100 yen, 500 yen, 1,000 yen) and counters for people and items.',
      yue: '記熟銀碼（百円、五百円、千円、一万円），留意「万」係四個零；粵語人認漢字銀碼超快！',
      tasks: [
        'Study the Numbers section in the Phrasebook (1–10, 100 hyaku, 1,000 sen, 10,000 man).',
        'Practice "Kore wa ikura desu ka?" in the Pattern Builder and Shopping phrases.',
        'Learn money & size kanji: 円, 安, 高, 大, 小, 無, 有, 料.'
      ],
      jumpAction: { tab: 'phrases', category: 'numbers', pattern: 'wa_ikuradesuka', label: 'Master Numbers & Prices →' }
    },
    {
      day: 10,
      week: 2,
      title: 'Trains, IC Cards & Station Signs',
      minutes: '35 min',
      summary: 'Navigate Tokyo and Kyoto stations smoothly: platforms, transfers, Suica/IC cards, and North/South exits.',
      yue: '搭鐵路必學：問月台（何番線）、轉車（乗り換え）、Suica 增值同分清「駅/出口/北南東西」。',
      tasks: [
        'Study Trains phrases: asking for the platform, last train, and IC card top-up.',
        'Study all Station & Sign kanji (18 characters) in the Kanji tab.',
        'Score 8/10 in the Kanji Sign Quiz.'
      ],
      jumpAction: { tab: 'kanji', category: 'signs', mode: 'cards', label: 'Study Station Kanji →' }
    },
    {
      day: 11,
      week: 2,
      title: 'Food Kanji: Reading Real Menus',
      minutes: '35 min',
      summary: 'Recognize beef, pork, chicken, fish, spicy, hot, iced, noodles, and rice bowls on picture-free menus.',
      yue: '食飯睇餐牌無難度：牛・豚（豬）・鳥（雞）・魚・辛（辣）・熱・冷・麺・飯・丼，粵語人一睇就明！',
      tasks: [
        'Study the 18 Food & Menu kanji: 肉, 魚, 牛, 豚, 鳥, 水, 茶, 酒, 辛, 甘, 熱, 冷, 麺, 飯, 丼.',
        'Listen to every menu compound word and mark the ones you recognize.',
        'Play the Food Kanji Sign Quiz until you hit a 6+ streak.'
      ],
      jumpAction: { tab: 'kanji', category: 'food', mode: 'cards', label: 'Study Menu Kanji →' }
    },
    {
      day: 12,
      week: 2,
      title: 'Convenience Stores & Shopping Etiquette',
      minutes: '30 min',
      summary: 'Handle rapid-fire Japanese konbini questions: plastic bag, heating your bento, chopsticks, and contactless pay.',
      yue: '便利店收銀三連問：叮熱便當、要唔要膠袋（唔使=大丈夫です）、要唔要筷子、拍卡俾錢。',
      tasks: [
        'Read all Shopping phrases including bag, tax-free, card payment, and fitting room.',
        'Use the "X wa arimasu ka?" (Do you have X?) Pattern Builder.',
        'Complete the Konbini Checkout roleplay in Speak mode.'
      ],
      jumpAction: { tab: 'phrases', category: 'shopping', pattern: 'wa_arimasuka', label: 'Open Shopping & "Do You Have?" →' }
    },
    {
      day: 13,
      week: 2,
      title: 'Hotel, Luggage & Door Kanji',
      minutes: '30 min',
      summary: 'Check in smoothly, ask to hold luggage before check-in, and never push a Pull door or enter the wrong restroom.',
      yue: '酒店寄存行李同 Check-in，記緊日文漢字假朋友：「押」係推門、「引」係拉門，「無料」係免費！',
      tasks: [
        'Learn Hotel phrases (check-in, luggage storage, Wi-Fi, late checkout).',
        'Master Practical kanji: 男, 女, 押, 引, 開, 閉, 休, 営, 業, 禁, 止, 薬, 病.',
        'Run the Hotel Check-in roleplay out loud.'
      ],
      jumpAction: { tab: 'kanji', category: 'practical', mode: 'cards', label: 'Learn Door & Urgent Kanji →' }
    },
    {
      day: 14,
      week: 2,
      title: 'Week 2 Checkpoint: 54 Kanji + 4 Core Patterns',
      minutes: '40 min',
      summary: 'Test your sign-reading reflexes across all 54 survival kanji and switch speeds to natural 1.0x.',
      yue: '第二週驗收：54 個旅遊漢字快速測驗 + 用 1.0× 正常語速重溫心水句子。',
      tasks: [
        'Score 15+ in the full All-Categories Kanji Sign Quiz.',
        'Practice 10 random phrases from your Saved list at 1.0x speed.',
        'Review any unmastered kana with Dakuten Listening Quiz.'
      ],
      jumpAction: { tab: 'kanji', category: 'all', mode: 'quiz', label: 'Take Week 2 Kanji Quiz →' }
    },
    {
      day: 15,
      week: 3,
      title: 'Roleplay Immersion: Ramen Shop & Café',
      minutes: '35 min',
      summary: 'Move from single phrases to full 4-turn conversations: seat count, broth/noodle choice, and paying at the register.',
      yue: '進入實戰對話！模擬拉麵店入座點餐同 Café 堂食/外賣，記得讀出聲練口型。',
      tasks: [
        'Complete the Ramen Shop roleplay and say every chosen line out loud.',
        'Complete the Café & Bill roleplay (hot vs iced, dine-in vs takeout).',
        'Try the Mic Pronunciation Check or shadow the audio 3 times.'
      ],
      jumpAction: { tab: 'practice', scenario: 'ramen', label: 'Start Ramen Roleplay →' }
    },
    {
      day: 16,
      week: 3,
      title: 'Roleplay Immersion: Station & Hotel',
      minutes: '35 min',
      summary: 'Practice asking staff for the right platform, buying tickets, and handling check-in & luggage storage.',
      yue: '模擬車站問月台、IC 卡增值同酒店 Check-in 問 Wi-Fi 密碼，盡量先唔睇英文/中文提示。',
      tasks: [
        'Complete the Train Station roleplay without peeking at English hints first.',
        'Complete the Hotel Check-in roleplay.',
        'Star 5 transit & hotel phrases for instant access on arrival day.'
      ],
      jumpAction: { tab: 'practice', scenario: 'station', label: 'Start Station Roleplay →' }
    },
    {
      day: 17,
      week: 3,
      title: 'Rescue Phrases & Polite Clarification',
      minutes: '30 min',
      summary: 'Knowing how to pause a fast speaker ("Slower, please", "One more time, please") prevents panic in real life.',
      yue: '聽唔切唔洗驚：學熟「唔該講慢少少」「請講多一次」同「可唔可以寫低」三句救命句。',
      tasks: [
        'Practice "Mō ichido onegaishimasu" and "Yukkuri onegaishimasu" in Essentials.',
        'Practice dietary/allergy and "Please write it down" phrases with Show Local.',
        'Replay the Konbini roleplay at 1.0x speed.'
      ],
      jumpAction: { tab: 'phrases', category: 'essentials', label: 'Practice Rescue Phrases →' }
    },
    {
      day: 18,
      week: 3,
      title: 'No-Romaji Reading Challenge',
      minutes: '35 min',
      summary: 'Turn off the romaji crutch using the top header toggle so your brain reads genuine Japanese script on signs.',
      yue: '關掉頂部「Romaji」輔助，迫自己直接認讀真實日本街牌同餐牌文字！',
      tasks: [
        'Click "Romaji: On" in the top bar to hide romaji across the whole app.',
        'Read 15 words in the Kana Word Drill using kana alone.',
        'Read 10 starred phrases in the Phrasebook before toggling audio to verify.'
      ],
      jumpAction: { tab: 'kana', script: 'katakana', mode: 'words', label: 'Try No-Romaji Word Drill →' }
    },
    {
      day: 19,
      week: 3,
      title: 'Fast Listening & Real-World Sign Sprint',
      minutes: '35 min',
      summary: 'Train your ear to catch words cleanly without reading first, then spot kanji meanings under 3 seconds.',
      yue: '聽力＋反應衝刺：先用耳仔聽假名測驗，再 3 秒內極速認出漢字意思。',
      tasks: [
        'Complete 15 Listening Quiz questions in Kana (Hiragana or Katakana).',
        'Complete 15 Kanji Sign Quiz questions across all categories.',
        'Say 10 numbers and prices (¥150, ¥880, ¥1,200, ¥3,500) aloud.'
      ],
      jumpAction: { tab: 'kana', script: 'hiragana', mode: 'quiz', label: 'Run Listening Sprint →' }
    },
    {
      day: 20,
      week: 3,
      title: 'Full Dress Rehearsal: All 5 Scenarios',
      minutes: '45 min',
      summary: 'Run every travel scenario back-to-back with Romaji hidden to simulate your first full day in Japan.',
      yue: '出發前總彩排：關掉拼音一口氣過晒 5 個日本場景，當自己已經落機！',
      tasks: [
        'Toggle Romaji off and replay Ramen, Konbini, Station, Hotel, and Café roleplays.',
        'Review your Saved Phrases list and practice opening Show Local in 2 taps.',
        'Verify your offline readiness: Add Tabi21 to your phone Home Screen.'
      ],
      jumpAction: { tab: 'practice', scenario: 'konbini', label: 'Start Full Dress Rehearsal →' }
    },
    {
      day: 21,
      week: 3,
      title: 'Flight-Ready Final Polish & Offline Check',
      minutes: '25 min',
      summary: 'Light, confident review before departure. Your goal is connection and clarity—locals deeply appreciate the effort.',
      yue: '上機前最後熱身：加 Tabi21 去手機主畫面、開飛航模式測試離線功能，放心出發！',
      tasks: [
        'Set your Trip Departure Date in Settings and install Tabi21 to your Home Screen.',
        'Do one relaxed 10-question Kana warm-up and 10-question Kanji warm-up.',
        'Test Airplane Mode on your phone with Tabi21 open—you are ready for Japan!'
      ],
      jumpAction: { tab: 'phrases', category: 'saved', label: 'Review Saved Travel Cards →' }
    }
  ];

  const HIRAGANA = [
    { char: 'あ', romaji: 'a', row: 'a', col: 0, origin: '安', yue: '粵音似「啊」(aa，短促)', sayIt: '"ah" in father', strokes: '3 strokes: ① top bar left-to-right, ② curved vertical stem down, ③ sweeping loop around', mnemonic: 'Looks like an apple with a stem on top ("a" for apple).', example: { jp: 'あさ', romaji: 'asa', en: 'morning' } },
    { char: 'い', romaji: 'i', row: 'a', col: 1, origin: '以', yue: '粵音似「衣」(ji，短促)', sayIt: '"ee" in meet', strokes: '2 strokes: ① curved down-left with upward hook, ② shorter vertical curve on right', mnemonic: 'Two standing eels side by side ("ee" sound).', example: { jp: 'いいえ', romaji: 'iie', en: 'no' } },
    { char: 'う', romaji: 'u', row: 'a', col: 2, origin: '宇', yue: '粵音似「烏」(wu，嘴唇放鬆)', sayIt: '"oo" in food (relaxed lips)', strokes: '2 strokes: ① short slanted top tick, ② wide sweeping arc curving down-left', mnemonic: 'A curved ear tilted sideways ("oo" sound).', example: { jp: 'うどん', romaji: 'udon', en: 'udon noodles' } },
    { char: 'え', romaji: 'e', row: 'a', col: 3, origin: '衣', yue: '粵音短「eh」(似「誒」開頭，唔好拉長)', sayIt: '"eh" in pet', strokes: '2 strokes: ① short top tick, ② zig-zag Z-shape stepping right then tailing out', mnemonic: 'Looks like an exotic dancer in motion ("eh").', example: { jp: 'えき', romaji: 'eki', en: 'train station' } },
    { char: 'お', romaji: 'o', row: 'a', col: 4, origin: '於', yue: '粵音似「柯」(o，圓口)', sayIt: '"oh" in more', strokes: '3 strokes: ① short top bar, ② vertical drop swinging into wide bottom loop, ③ short dot upper-right', mnemonic: 'A golfer swinging around a ball and tee ("oh!").', example: { jp: 'おちゃ', romaji: 'ocha', en: 'green tea' } },

    { char: 'か', romaji: 'ka', row: 'ka', col: 0, origin: '加', yue: '粵音似「卡」(kaa，輕氣唔好太重)', sayIt: '"ka" in car', strokes: '3 strokes: ① curved horizontal-down hook, ② diagonal slash through, ③ short drop on right', mnemonic: 'A sharp blade cutting with a little chip flying off.', example: { jp: 'かさ', romaji: 'kasa', en: 'umbrella' } },
    { char: 'き', romaji: 'ki', row: 'ka', col: 1, origin: '幾', yue: '粵音似「奇／機」(ki)', sayIt: '"key"', strokes: '4 strokes: ① top bar, ② second bar, ③ angled stem down-right, ④ curved base bottom-left', mnemonic: 'Shaped like an old-fashioned skeleton key.', example: { jp: 'きっぷ', romaji: 'kippu', en: 'train ticket' } },
    { char: 'く', romaji: 'ku', row: 'ka', col: 2, origin: '久', yue: '粵音似「咕／庫」(ku)', sayIt: '"koo" in cool', strokes: '1 stroke: single sharp angle slanting down-left then down-right', mnemonic: 'A bird beak going "cuckoo!"', example: { jp: 'くち', romaji: 'kuchi', en: 'mouth / exit' } },
    { char: 'け', romaji: 'ke', row: 'ka', col: 3, origin: '計', yue: '粵音短「ke」(似「騎」開頭，唔係 kay)', sayIt: '"ke" in kept (not "kay")', strokes: '3 strokes: ① left vertical with slight hook, ② short top-right bar, ③ curved vertical sweeping left', mnemonic: 'Looks like a wooden sake keg with staves.', example: { jp: 'けいたいでんわ', romaji: 'keitai denwa', en: 'mobile phone' } },
    { char: 'こ', romaji: 'ko', row: 'ka', col: 4, origin: '己', yue: '粵音似「哥」(ko)', sayIt: '"ko" in coffee', strokes: '2 strokes: ① top horizontal curve with small flick, ② wider bottom curve', mnemonic: 'Two little koi fish swimming in parallel.', example: { jp: 'これ', romaji: 'kore', en: 'this one' } },

    { char: 'さ', romaji: 'sa', row: 'sa', col: 0, origin: '左', yue: '粵音似「沙」(saa)', sayIt: '"sa" in salsa', strokes: '3 strokes: ① horizontal bar, ② diagonal stem down-right, ③ curved bottom smile', mnemonic: 'A smiling face or samurai sword ("sa").', example: { jp: 'さけ', romaji: 'sake', en: 'sake / alcohol' } },
    { char: 'し', romaji: 'shi', row: 'sa', col: 1, origin: '之', yue: '粵音似「詩」(si，注意唔讀死板 si)', sayIt: '"she"', strokes: '1 stroke: straight down then sweeping gently up to the right like a J-hook', mnemonic: 'A fishing hook — "she" goes fishing.', example: { jp: 'しお', romaji: 'shio', en: 'salt' } },
    { char: 'す', romaji: 'su', row: 'sa', col: 2, origin: '寸', yue: '粵音似「蘇」(su，嘴放鬆)', sayIt: '"sue" (relaxed lips)', strokes: '2 strokes: ① horizontal bar, ② vertical stem looping mid-way then tailing left', mnemonic: 'A curly loop like slurping sushi noodles ("su").', example: { jp: 'すし', romaji: 'sushi', en: 'sushi' } },
    { char: 'せ', romaji: 'se', row: 'sa', col: 3, origin: '世', yue: '粵音似「些」(se)', sayIt: '"se" in set', strokes: '3 strokes: ① long horizontal bar, ② right vertical with inward hook, ③ left vertical curving right', mnemonic: 'Looks like a mouth saying "say something!"', example: { jp: 'せき', romaji: 'seki', en: 'seat' } },
    { char: 'そ', romaji: 'so', row: 'sa', col: 4, origin: '曾', yue: '粵音似「梳／疏」(so)', sayIt: '"so" in soda', strokes: '1 stroke: top zig-zag Z-shape flowing smoothly into a bottom C-curve', mnemonic: 'A zig-zag sewing stitch ("sew" = so).', example: { jp: 'そば', romaji: 'soba', en: 'soba noodles' } },

    { char: 'た', romaji: 'ta', row: 'ta', col: 0, origin: '太', yue: '粵音似「他」(taa)', sayIt: '"ta" in taco', strokes: '4 strokes: ① top bar, ② slanted cross stem, ③ upper-right curve, ④ bottom-right curve', mnemonic: 'Literally spells the letters "t" and "a" side by side!', example: { jp: 'たべもの', romaji: 'tabemono', en: 'food' } },
    { char: 'ち', romaji: 'chi', row: 'ta', col: 1, origin: '知', yue: '粵音似「知／遲」(ci，輕送氣)', sayIt: '"chee" in cheese', strokes: '2 strokes: ① short horizontal bar, ② drop down then big loop curving right like a 5', mnemonic: 'Looks like the number 5 — think "chi-5" or cheerleader.', example: { jp: 'ちかてつ', romaji: 'chikatetsu', en: 'subway' } },
    { char: 'つ', romaji: 'tsu', row: 'ta', col: 2, origin: '川', yue: '粵音似「次＋烏」(tsu，似「粗」但舌尖頂齒)', sayIt: '"tsoo" in tsunami', strokes: '1 stroke: start left, rise slightly right, then curl smoothly down-left', mnemonic: 'A curling ocean tsunami wave.', example: { jp: 'つくえ', romaji: 'tsukue', en: 'desk / table' } },
    { char: 'て', romaji: 'te', row: 'ta', col: 3, origin: '天', yue: '粵音似「爹」(te，輕音)', sayIt: '"te" in ten', strokes: '1 stroke: horizontal bar right, then curve down into a wide C-arc', mnemonic: 'Looks like a curved dog tail ("te").', example: { jp: 'て', romaji: 'te', en: 'hand' } },
    { char: 'と', romaji: 'to', row: 'ta', col: 4, origin: '止', yue: '粵音似「多」(to，輕氣)', sayIt: '"to" in Tokyo', strokes: '2 strokes: ① short slanted tick down-right, ② curved loop starting top-right and swinging bottom-right', mnemonic: 'A splinter stuck inside a toe.', example: { jp: 'とり', romaji: 'tori', en: 'chicken / bird' } },

    { char: 'な', romaji: 'na', row: 'na', col: 0, origin: '奈', yue: '粵音似「那」(naa)', sayIt: '"na" in nacho', strokes: '4 strokes: ① top bar, ② slanted stem, ③ short dot upper-right, ④ vertical loop curling across', mnemonic: 'A knot tied in a rope ("na" = knot).', example: { jp: 'なまえ', romaji: 'namae', en: 'name' } },
    { char: 'に', romaji: 'ni', row: 'na', col: 1, origin: '仁', yue: '粵音似「呢／尼」(ni)', sayIt: '"knee"', strokes: '3 strokes: ① left vertical with slight hook, ② top-right curve, ③ bottom-right curve', mnemonic: 'Looks like a bent knee with a kneecap ("ni").', example: { jp: 'にく', romaji: 'niku', en: 'meat' } },
    { char: 'ぬ', romaji: 'nu', row: 'na', col: 2, origin: '奴', yue: '粵音似「奴」(nu)', sayIt: '"noo" in noodle', strokes: '2 strokes: ① curved vertical slant, ② sweeping arc looping over then tying a small tail loop', mnemonic: 'Chopsticks tangled in curly noodles ("nu").', example: { jp: 'ぬの', romaji: 'nuno', en: 'cloth' } },
    { char: 'ね', romaji: 'ne', row: 'na', col: 3, origin: '祢', yue: '粵音似「呢」(ne)', sayIt: '"ne" in net', strokes: '2 strokes: ① straight vertical spine, ② zig-zag across spine sweeping right then tying a small bottom loop', mnemonic: 'A cat curled up by a post ("neko" = cat).', example: { jp: 'ねだん', romaji: 'nedan', en: 'price' } },
    { char: 'の', romaji: 'no', row: 'na', col: 4, origin: '乃', yue: '粵音似「糯」(no)', sayIt: '"no" in note', strokes: '1 stroke: start near center-top, sweep down-left, then circle clockwise around', mnemonic: 'Looks like a "No Entry" sign spiral.', example: { jp: 'のみもの', romaji: 'nomimono', en: 'drinks' } },

    { char: 'は', romaji: 'ha', row: 'ha', col: 0, origin: '波', yue: '粵音似「哈」(haa；做助詞讀 wa)', sayIt: '"ha" in haha', strokes: '3 strokes: ① left vertical with hook, ② short top-right bar, ③ vertical drop ending in a loop', mnemonic: 'Looks like an uppercase H with a joyful loop ("Ha!").', example: { jp: 'はい', romaji: 'hai', en: 'yes' } },
    { char: 'ひ', romaji: 'hi', row: 'ha', col: 1, origin: '比', yue: '粵音似「嘻」(hi)', sayIt: '"hee" in heed', strokes: '1 stroke: short bar right, big U-dip down and up, finishing with a slant down-right', mnemonic: 'A wide smiling mouth laughing "hee-hee!"', example: { jp: 'ひだり', romaji: 'hidari', en: 'left' } },
    { char: 'ふ', romaji: 'fu', row: 'ha', col: 2, origin: '不', yue: '粵音似「呼」(fu，唔咬下唇輕輕吹氣)', sayIt: 'soft "hu/fu" (blow air gently)', strokes: '4 strokes: ① top tick, ② curved center hook, ③ left side dot, ④ right side dot', mnemonic: 'Mount Fuji with little puffs of cloud beside it.', example: { jp: 'ふろ', romaji: 'furo', en: 'bath' } },
    { char: 'へ', romaji: 'he', row: 'ha', col: 3, origin: '部', yue: '粵音似「嘿」(he，短促；做助詞讀 e)', sayIt: '"he" in help', strokes: '1 stroke: rise sharply up to a peak, then slope longer down to the right', mnemonic: 'A mountain peak pointing up to heaven.', example: { jp: 'へや', romaji: 'heya', en: 'room' } },
    { char: 'ほ', romaji: 'ho', row: 'ha', col: 4, origin: '保', yue: '粵音似「好／呵」(ho)', sayIt: '"ho" in hotel', strokes: '4 strokes: ① left vertical, ② top bar, ③ lower bar, ④ vertical through bars ending in a loop', mnemonic: 'Like は with an extra roof — a cozy "ho"me.', example: { jp: 'ほん', romaji: 'hon', en: 'book' } },

    { char: 'ま', romaji: 'ma', row: 'ma', col: 0, origin: '末', yue: '粵音似「媽」(maa)', sayIt: '"ma" in mama', strokes: '3 strokes: ① top horizontal bar, ② shorter second bar, ③ vertical down ending in a bottom loop', mnemonic: 'A mast with two horizontal sails ("ma").', example: { jp: 'まど', romaji: 'mado', en: 'window' } },
    { char: 'み', romaji: 'mi', row: 'ma', col: 1, origin: '美', yue: '粵音似「咪／米」(mi)', sayIt: '"me"', strokes: '2 strokes: ① sweep right, drop down, tie a small loop and sweep right, ② curved diagonal slash on right', mnemonic: 'Cursive number 21 — "Me" turning 21!', example: { jp: 'みず', romaji: 'mizu', en: 'water' } },
    { char: 'む', romaji: 'mu', row: 'ma', col: 2, origin: '武', yue: '粵音似「模」(mu)', sayIt: '"moo"', strokes: '3 strokes: ① short bar, ② vertical drop with middle loop sweeping right-up, ③ small dot top-right', mnemonic: 'A cow face saying "Mooo!"', example: { jp: 'むりょう', romaji: 'muryō', en: 'free of charge' } },
    { char: 'め', romaji: 'me', row: 'ma', col: 3, origin: '女', yue: '粵音似「咩」(me)', sayIt: '"me" in menu', strokes: '2 strokes: ① curved slant down-right, ② tall oval arc crossing over and sweeping around', mnemonic: 'Looks like an eye ("me" means eye in Japanese!).', example: { jp: 'めがね', romaji: 'megane', en: 'glasses' } },
    { char: 'も', romaji: 'mo', row: 'ma', col: 4, origin: '毛', yue: '粵音似「摸／摩」(mo)', sayIt: '"mo" in more', strokes: '3 strokes: ① tall J-curve down then up, ② top cross bar, ③ second cross bar', mnemonic: 'A fishhook trying to catch "mo"re fish.', example: { jp: 'もち', romaji: 'mochi', en: 'mochi rice cake' } },

    { char: 'や', romaji: 'ya', row: 'ya', col: 0, origin: '也', yue: '粵音似「也／呀」(jaa)', sayIt: '"ya" in yacht', strokes: '3 strokes: ① sweeping curve up and looping down, ② short top-right dot, ③ slanted stem cutting left', mnemonic: 'A yak with curved horns.', example: { jp: 'やすい', romaji: 'yasui', en: 'inexpensive' } },
    { char: 'ゆ', romaji: 'yu', row: 'ya', col: 2, origin: '由', yue: '粵音似「U / 由」(ju)', sayIt: '"you"', strokes: '2 strokes: ① vertical drop curving up into a wide round arch, ② straight stem cutting down-left', mnemonic: 'Famous Japanese hot-spring onsen symbol for "yu" (hot water).', example: { jp: 'ゆ', romaji: 'yu', en: 'hot water / bath' } },
    { char: 'よ', romaji: 'yo', row: 'ya', col: 4, origin: '与', yue: '粵音似「唷」(jo)', sayIt: '"yo" in yogurt', strokes: '2 strokes: ① short horizontal arm to the right, ② vertical drop tying a tidy bottom loop', mnemonic: 'A yo-yo dangling from a finger.', example: { jp: 'よやく', romaji: 'yoyaku', en: 'reservation' } },

    { char: 'ら', romaji: 'ra', row: 'ra', col: 0, origin: '良', yue: '粵音似「啦」(laa，輕彈舌)', sayIt: 'light "ra" (tap tongue like a soft d)', strokes: '2 strokes: ① short slanted tick at top, ② drop down and swing into a wide round arch', mnemonic: 'A bunny rabbit sitting with floppy ears.', example: { jp: 'らく', romaji: 'raku', en: 'comfortable' } },
    { char: 'り', romaji: 'ri', row: 'ra', col: 1, origin: '利', yue: '粵音似「哩」(li，輕彈舌)', sayIt: 'light "ree"', strokes: '2 strokes: ① shorter left vertical with tiny upward flick, ② taller right stroke curving down-left', mnemonic: 'Two tall reeds swaying beside a river.', example: { jp: 'りょこう', romaji: 'ryokō', en: 'travel' } },
    { char: 'る', romaji: 'ru', row: 'ra', col: 2, origin: '留', yue: '粵音似「路／魯」(lu，輕彈舌)', sayIt: 'light "roo"', strokes: '1 stroke: short bar right, diagonal down-left, wide arch right, finish with a small closed loop', mnemonic: 'A loop like a kangaroo pouch holding a ruby.', example: { jp: 'るす', romaji: 'rusu', en: 'away / out' } },
    { char: 'れ', romaji: 're', row: 'ra', col: 3, origin: '礼', yue: '粵音似「呢」(le，輕彈舌)', sayIt: 'light "reh" in red', strokes: '2 strokes: ① tall vertical spine, ② zig-zag across spine sweeping up-right then kicking down-right', mnemonic: 'A reindeer kicking out its hind leg.', example: { jp: 'れいぞうこ', romaji: 'reizōko', en: 'refrigerator' } },
    { char: 'ろ', romaji: 'ro', row: 'ra', col: 4, origin: '呂', yue: '粵音似「囉」(lo，輕彈舌)', sayIt: 'light "ro" in road', strokes: '1 stroke: identical to る, but stops open at the bottom with no loop', mnemonic: 'Just like る without the loop — a rocky road.', example: { jp: 'ろく', romaji: 'roku', en: 'six' } },

    { char: 'わ', romaji: 'wa', row: 'wa', col: 0, origin: '和', yue: '粵音似「哇」(waa)', sayIt: '"wa" in water', strokes: '2 strokes: ① tall vertical spine, ② zig-zag across spine sweeping into a big graceful arch', mnemonic: 'A white swan gliding gracefully.', example: { jp: 'わたし', romaji: 'watashi', en: 'I / me' } },
    { char: 'を', romaji: 'wo (o)', row: 'wa', col: 4, origin: '遠', yue: '只用作賓語助詞，實際讀音同 お (o)', sayIt: '"oh" (pronounced just like お)', strokes: '3 strokes: ① top bar, ② step down like ち, ③ sweeping C-curve hooking through the middle', mnemonic: 'Used as the object marker particle (pronounced "o").', example: { jp: 'これをください', romaji: 'kore o kudasai', en: 'this please' } },

    { char: 'ん', romaji: 'n', row: 'n', col: 0, origin: '无', yue: '鼻音「嗯」(n/m，自己佔一拍)', sayIt: '"n" hummed cleanly', strokes: '1 stroke: slanted stem down-left, bounce up in a round hump, and tail up-right', mnemonic: 'Looks just like the lowercase letter "n"!', example: { jp: 'すみません', romaji: 'sumimasen', en: 'excuse me' } }
  ];

  const HIRAGANA_DAKUTEN = [
    { char: 'が', romaji: 'ga', row: 'ga', col: 0, yue: '粵音似「加」(gaa)' },
    { char: 'ぎ', romaji: 'gi', row: 'ga', col: 1, yue: '粵音似「基」(gi)' },
    { char: 'ぐ', romaji: 'gu', row: 'ga', col: 2, yue: '粵音似「姑」(gu)' },
    { char: 'げ', romaji: 'ge', row: 'ga', col: 3, yue: '粵音短「ge」(似「偈」開頭)' },
    { char: 'ご', romaji: 'go', row: 'ga', col: 4, yue: '粵音似「高」(go)' },

    { char: 'ざ', romaji: 'za', row: 'za', col: 0, yue: '粵音似「揸」(zaa)' },
    { char: 'じ', romaji: 'ji', row: 'za', col: 1, yue: '粵音似「知」(zi)' },
    { char: 'ず', romaji: 'zu', row: 'za', col: 2, yue: '粵音似「租」(zu)' },
    { char: 'ぜ', romaji: 'ze', row: 'za', col: 3, yue: '粵音似「啫」(ze)' },
    { char: 'ぞ', romaji: 'zo', row: 'za', col: 4, yue: '粵音似「咗」(zo)' },

    { char: 'だ', romaji: 'da', row: 'da', col: 0, yue: '粵音似「打」(daa)' },
    { char: 'ぢ', romaji: 'ji (di)', row: 'da', col: 1, yue: '讀音同 じ（知 zi）' },
    { char: 'づ', romaji: 'zu (du)', row: 'da', col: 2, yue: '讀音同 ず（租 zu）' },
    { char: 'で', romaji: 'de', row: 'da', col: 3, yue: '粵音似「爹」(de)' },
    { char: 'ど', romaji: 'do', row: 'da', col: 4, yue: '粵音似「多/都」(do)' },

    { char: 'ば', romaji: 'ba', row: 'ba', col: 0, yue: '粵音似「巴」(baa)' },
    { char: 'び', romaji: 'bi', row: 'ba', col: 1, yue: '粵音似「比」(bi)' },
    { char: 'ぶ', romaji: 'bu', row: 'ba', col: 2, yue: '粵音似「布」(bu)' },
    { char: 'べ', romaji: 'be', row: 'ba', col: 3, yue: '粵音短「be」' },
    { char: 'ぼ', romaji: 'bo', row: 'ba', col: 4, yue: '粵音似「波」(bo)' },

    { char: 'ぱ', romaji: 'pa', row: 'pa', col: 0, yue: '粵音似「怕/趴」(paa，送氣)' },
    { char: 'ぴ', romaji: 'pi', row: 'pa', col: 1, yue: '粵音似「批/皮」(pi)' },
    { char: 'ぷ', romaji: 'pu', row: 'pa', col: 2, yue: '粵音似「鋪」(pu)' },
    { char: 'ぺ', romaji: 'pe', row: 'pa', col: 3, yue: '粵音短「pe」' },
    { char: 'ぽ', romaji: 'po', row: 'pa', col: 4, yue: '粵音似「坡」(po)' }
  ];

  const KATAKANA = [
    { char: 'ア', romaji: 'a', row: 'a', col: 0, origin: '阿', yue: '粵音似「啊」(aa，短促)', sayIt: '"ah" in father', strokes: '2 strokes: ① flat bar right then sharp hook down-left, ② curved stem down-left', mnemonic: 'Looks like a tilted capital letter A ("a").', example: { jp: 'アイス', romaji: 'aisu', en: 'iced / ice cream' } },
    { char: 'イ', romaji: 'i', row: 'a', col: 1, origin: '伊', yue: '粵音似「衣」(ji，短促)', sayIt: '"ee" in meet', strokes: '2 strokes: ① slanted diagonal down-left, ② straight vertical spine from middle', mnemonic: 'An artist easel ("ee"-sel).', example: { jp: 'イラスト', romaji: 'irasuto', en: 'illustration' } },
    { char: 'ウ', romaji: 'u', row: 'a', col: 2, origin: '宇', yue: '粵音似「烏」(wu，嘴唇放鬆)', sayIt: '"oo" in food', strokes: '3 strokes: ① top vertical tick, ② left vertical tick, ③ flat roof turning sharp down-left', mnemonic: 'Angular version of hiragana う.', example: { jp: 'ウイスキー', romaji: 'uisukī', en: 'whisky' } },
    { char: 'エ', romaji: 'e', row: 'a', col: 3, origin: '江', yue: '粵音短「eh」(似「工」字形)', sayIt: '"eh" in pet', strokes: '3 strokes: ① top bar, ② center vertical down, ③ wider bottom bar', mnemonic: 'Looks like an elevator door or I-beam ("eh"-levator).', example: { jp: 'エレベーター', romaji: 'erebētā', en: 'elevator' } },
    { char: 'オ', romaji: 'o', row: 'a', col: 4, origin: '於', yue: '粵音似「柯」(o，圓口)', sayIt: '"oh" in more', strokes: '3 strokes: ① horizontal bar, ② straight vertical hook, ③ short diagonal slash bottom-left', mnemonic: 'An opera singer raising an arm ("oh!").', example: { jp: 'オレンジ', romaji: 'orenji', en: 'orange' } },

    { char: 'カ', romaji: 'ka', row: 'ka', col: 0, origin: '加', yue: '粵音似「卡」(kaa，即「加」左邊力字)', sayIt: '"ka" in car', strokes: '2 strokes: ① horizontal bar hooking sharp down-left, ② diagonal slash cutting through', mnemonic: 'Sharp version of hiragana か without the small tick.', example: { jp: 'カフェ', romaji: 'kafe', en: 'cafe' } },
    { char: 'キ', romaji: 'ki', row: 'ka', col: 1, origin: '幾', yue: '粵音似「奇／機」(ki)', sayIt: '"key"', strokes: '3 strokes: ① short top bar, ② wider second bar, ③ tilted vertical stem down-right', mnemonic: 'Top half of hiragana き — still looks like a key!', example: { jp: 'キッチン', romaji: 'kitchin', en: 'kitchen' } },
    { char: 'ク', romaji: 'ku', row: 'ka', col: 2, origin: '久', yue: '粵音似「咕／庫」(ku)', sayIt: '"koo" in cool', strokes: '2 strokes: ① slanted left tick, ② short bar right turning into long diagonal down-left', mnemonic: 'A sharp bird beak or cook hat.', example: { jp: 'クレジットカード', romaji: 'kurejitto kādo', en: 'credit card' } },
    { char: 'ケ', romaji: 'ke', row: 'ka', col: 3, origin: '介', yue: '粵音短「ke」(似「騎」開頭)', sayIt: '"ke" in kept', strokes: '3 strokes: ① slanted left tick, ② horizontal bar right, ③ curved stroke down-left from middle', mnemonic: 'Looks like the letter K turned slightly.', example: { jp: 'ケーキ', romaji: 'kēki', en: 'cake' } },
    { char: 'コ', romaji: 'ko', row: 'ka', col: 4, origin: '己', yue: '粵音似「哥」(ko)', sayIt: '"ko" in coffee', strokes: '2 strokes: ① top bar turning sharp 90° down, ② bottom horizontal bar closing the corner', mnemonic: 'A sharp 90-degree corner ("ko"-rner).', example: { jp: 'コーヒー', romaji: 'kōhī', en: 'coffee' } },

    { char: 'サ', romaji: 'sa', row: 'sa', col: 0, origin: '散', yue: '粵音似「沙」(saa，似草花頭)', sayIt: '"sa" in salsa', strokes: '3 strokes: ① horizontal bar, ② left vertical tick, ③ taller right stem curving down-left', mnemonic: 'A saddle resting on two posts ("sa").', example: { jp: 'サラダ', romaji: 'sarada', en: 'salad' } },
    { char: 'シ', romaji: 'shi', row: 'sa', col: 1, origin: '之', yue: '粵音似「詩」(si，兩點企直，由下往上挑)', sayIt: '"she"', strokes: '3 strokes: ① upper dot, ② lower dot, ③ long sweep UP from bottom-left to top-right', mnemonic: 'A smiling face looking up sideways — "she" smiles up (bottom-to-top stroke).', example: { jp: 'シャワー', romaji: 'shawā', en: 'shower' } },
    { char: 'ス', romaji: 'su', row: 'sa', col: 2, origin: '須', yue: '粵音似「蘇」(su)', sayIt: '"sue"', strokes: '2 strokes: ① flat bar right then long slant down-left, ② short leg kicking down-right', mnemonic: 'A person skiing down a slope ("su"-ki).', example: { jp: 'スープ', romaji: 'sūpu', en: 'soup' } },
    { char: 'セ', romaji: 'se', row: 'sa', col: 3, origin: '世', yue: '粵音似「些」(se)', sayIt: '"se" in set', strokes: '2 strokes: ① horizontal bar hooking sharp down-left at end, ② vertical drop turning flat right', mnemonic: 'Simplified angular version of hiragana せ.', example: { jp: 'セット', romaji: 'setto', en: 'combo set' } },
    { char: 'ソ', romaji: 'so', row: 'sa', col: 4, origin: '曾', yue: '粵音似「梳」(so，由上向下斜撇)', sayIt: '"so" in soda', strokes: '2 strokes: ① short downward tick on left, ② steep stroke dropping DOWN from top-right to bottom-left', mnemonic: 'One dot + one steep stroke dropping down (vs ン which goes up).', example: { jp: 'ソフトクリーム', romaji: 'sofuto kurīmu', en: 'soft-serve ice cream' } },

    { char: 'タ', romaji: 'ta', row: 'ta', col: 0, origin: '多', yue: '粵音似「他」(taa，即「多」字一半)', sayIt: '"ta" in taco', strokes: '3 strokes: ① slanted left tick, ② short bar turning long down-left, ③ short tick crossing center', mnemonic: 'A crisp taco shell with a cross line ("ta").', example: { jp: 'タクシー', romaji: 'takushī', en: 'taxi' } },
    { char: 'チ', romaji: 'chi', row: 'ta', col: 1, origin: '千', yue: '粵音似「知／遲」(ci，即「千」字變形)', sayIt: '"chee" in cheese', strokes: '3 strokes: ① slanted top tick right-to-left, ② wide center bar, ③ center drop curving left', mnemonic: 'A cheerleader holding pom-poms.', example: { jp: 'チケット', romaji: 'chiketto', en: 'ticket' } },
    { char: 'ツ', romaji: 'tsu', row: 'ta', col: 2, origin: '川', yue: '粵音似「次＋烏」(tsu，三點似「川」由上向下)', sayIt: '"tsoo" in tsunami', strokes: '3 strokes: ① left downward tick, ② middle downward tick, ③ long stroke dropping DOWN from top-right', mnemonic: 'Two vertical drops falling down from the top (vs シ which goes sideways).', example: { jp: 'ツアー', romaji: 'tsuā', en: 'tour' } },
    { char: 'テ', romaji: 'te', row: 'ta', col: 3, origin: '天', yue: '粵音似「爹」(te)', sayIt: '"te" in ten', strokes: '3 strokes: ① short top bar, ② longer second bar, ③ center vertical curving slightly left', mnemonic: 'A telephone pole ("te").', example: { jp: 'テーブル', romaji: 'tēburu', en: 'table' } },
    { char: 'ト', romaji: 'to', row: 'ta', col: 4, origin: '止', yue: '粵音似「多」(to)', sayIt: '"to" in Tokyo', strokes: '2 strokes: ① straight vertical spine, ② short branch kicking down-right from middle', mnemonic: 'A tall totem pole ("to").', example: { jp: 'トイレ', romaji: 'toire', en: 'restroom' } },

    { char: 'ナ', romaji: 'na', row: 'na', col: 0, origin: '奈', yue: '粵音似「那」(naa)', sayIt: '"na" in nacho', strokes: '2 strokes: ① wide horizontal bar, ② vertical drop curving gracefully bottom-left', mnemonic: 'A sharp knife blade ("na").', example: { jp: 'ナイフ', romaji: 'naifu', en: 'knife' } },
    { char: 'ニ', romaji: 'ni', row: 'na', col: 1, origin: '二', yue: '粵音似「呢／尼」(ni，即漢字「二」)', sayIt: '"knee"', strokes: '2 strokes: ① shorter top horizontal bar, ② wider bottom horizontal bar', mnemonic: 'Two horizontal needles — also the kanji for "two" (ni)!', example: { jp: 'ニュース', romaji: 'nyūsu', en: 'news' } },
    { char: 'ヌ', romaji: 'nu', row: 'na', col: 2, origin: '奴', yue: '粵音似「奴」(nu，即「奴」右邊又字)', sayIt: '"noo" in noodle', strokes: '2 strokes: ① bar right then long diagonal slant left, ② short slash crossing through', mnemonic: 'Chopsticks crossing over a bowl of noodles.', example: { jp: 'カヌー', romaji: 'kanū', en: 'canoe' } },
    { char: 'ネ', romaji: 'ne', row: 'na', col: 3, origin: '祢', yue: '粵音似「呢」(ne，即示字旁)', sayIt: '"ne" in net', strokes: '4 strokes: ① top tick, ② bar hooking down-left, ③ straight vertical spine, ④ short kick right', mnemonic: 'A bird nest perched on a tree trunk.', example: { jp: 'インターネット', romaji: 'intānetto', en: 'internet' } },
    { char: 'ノ', romaji: 'no', row: 'na', col: 4, origin: '乃', yue: '粵音似「糯」(no，即「乃」字一撇)', sayIt: '"no" in note', strokes: '1 stroke: single clean diagonal stroke from top-right to bottom-left', mnemonic: 'A single diagonal slash saying "No!"', example: { jp: 'ノート', romaji: 'nōto', en: 'notebook' } },

    { char: 'ハ', romaji: 'ha', row: 'ha', col: 0, origin: '八', yue: '粵音似「哈」(haa，即漢字「八」)', sayIt: '"ha" in haha', strokes: '2 strokes: ① slanted leg down-left, ② slanted leg down-right', mnemonic: 'A pitched house roof or big mustache ("Ha!").', example: { jp: 'ハンバーガー', romaji: 'hanbāgā', en: 'hamburger' } },
    { char: 'ヒ', romaji: 'hi', row: 'ha', col: 1, origin: '比', yue: '粵音似「嘻」(hi，即「比」右邊匕字)', sayIt: '"hee" in heed', strokes: '2 strokes: ① slanted bar right-to-left, ② straight vertical turning flat right with soft curve', mnemonic: 'Looks like someone bending over saying "he-he".', example: { jp: 'ヒーター', romaji: 'hītā', en: 'heater' } },
    { char: 'フ', romaji: 'fu', row: 'ha', col: 2, origin: '不', yue: '粵音似「呼」(fu，輕吹氣)', sayIt: 'soft "hu/fu"', strokes: '1 stroke: flat horizontal bar turning into a sweeping curve down-left', mnemonic: 'The curved snowy slope of Mt. Fuji.', example: { jp: 'フォーク', romaji: 'fōku', en: 'fork' } },
    { char: 'ヘ', romaji: 'he', row: 'ha', col: 3, origin: '部', yue: '粵音似「嘿」(he，同平假名 へ 一樣)', sayIt: '"he" in help', strokes: '1 stroke: rise sharply up to a peak, then slope longer down-right', mnemonic: 'Identical to hiragana へ — easiest character!', example: { jp: 'ヘルメット', romaji: 'herumetto', en: 'helmet' } },
    { char: 'ホ', romaji: 'ho', row: 'ha', col: 4, origin: '保', yue: '粵音似「好／呵」(ho，即「保」右下木字)', sayIt: '"ho" in hotel', strokes: '4 strokes: ① horizontal bar, ② center vertical hook, ③ left dot, ④ right dot', mnemonic: 'A holy cross on a pedestal.', example: { jp: 'ホテル', romaji: 'hoteru', en: 'hotel' } },

    { char: 'マ', romaji: 'ma', row: 'ma', col: 0, origin: '末', yue: '粵音似「媽」(maa)', sayIt: '"ma" in mama', strokes: '2 strokes: ① wide bar hooking sharp down-left, ② short downward tick meeting the tip', mnemonic: 'A manta ray gliding diagonally.', example: { jp: 'マップ', romaji: 'mappu', en: 'map' } },
    { char: 'ミ', romaji: 'mi', row: 'ma', col: 1, origin: '三', yue: '粵音似「咪／米」(mi，三劃似漢字「三」)', sayIt: '"me"', strokes: '3 strokes: ① top slanted dash, ② middle slanted dash, ③ longer bottom slanted dash', mnemonic: 'Three slanted missiles flying ("mi").', example: { jp: 'ミルク', romaji: 'miruku', en: 'milk' } },
    { char: 'ム', romaji: 'mu', row: 'ma', col: 2, origin: '牟', yue: '粵音似「模」(mu)', sayIt: '"moo"', strokes: '2 strokes: ① slant down-left then flat right, ② short tick anchoring the bottom-right corner', mnemonic: 'Looks like a bull horn or nose ("Mooo").', example: { jp: 'アイスクリーム', romaji: 'aisukurīmu', en: 'ice cream' } },
    { char: 'メ', romaji: 'me', row: 'ma', col: 3, origin: '女', yue: '粵音似「咩」(me)', sayIt: '"me" in menu', strokes: '2 strokes: ① long curved slash down-left, ② shorter slash crossing through the middle', mnemonic: 'An X mark across an eye ("me" = eye).', example: { jp: 'メニュー', romaji: 'menyū', en: 'menu' } },
    { char: 'モ', romaji: 'mo', row: 'ma', col: 4, origin: '毛', yue: '粵音似「摸／摩」(mo)', sayIt: '"mo" in more', strokes: '3 strokes: ① short top bar, ② wider second bar, ③ vertical drop turning sharp right at base', mnemonic: 'Angular twin of hiragana も.', example: { jp: 'モーニング', romaji: 'mōningu', en: 'breakfast set' } },

    { char: 'ヤ', romaji: 'ya', row: 'ya', col: 0, origin: '也', yue: '粵音似「也／呀」(jaa)', sayIt: '"ya" in yacht', strokes: '2 strokes: ① bar up-right hooking down-left, ② straight slanted stem down-right', mnemonic: 'Angular twin of hiragana や.', example: { jp: 'タイヤ', romaji: 'taiya', en: 'tire' } },
    { char: 'ユ', romaji: 'yu', row: 'ya', col: 2, origin: '由', yue: '粵音似「U / 由」(ju)', sayIt: '"you"', strokes: '2 strokes: ① bar right then straight drop down, ② wider bottom base bar', mnemonic: 'Looks like a blocky U-turn sign ("you").', example: { jp: 'ユニクロ', romaji: 'yunikuro', en: 'Uniqlo' } },
    { char: 'ヨ', romaji: 'yo', row: 'ya', col: 4, origin: '與', yue: '粵音似「唷」(jo)', sayIt: '"yo" in yogurt', strokes: '3 strokes: ① top bar dropping straight down right side, ② middle bar, ③ bottom bar', mnemonic: 'A backwards letter E doing yoga.', example: { jp: 'ヨーグルト', romaji: 'yōguruto', en: 'yogurt' } },

    { char: 'ラ', romaji: 'ra', row: 'ra', col: 0, origin: '良', yue: '粵音似「啦」(laa，輕彈舌)', sayIt: 'light "ra"', strokes: '2 strokes: ① short top bar, ② wider second bar curving sharp down-left', mnemonic: 'A futuristic ramen bowl with a lid.', example: { jp: 'ラーメン', romaji: 'rāmen', en: 'ramen' } },
    { char: 'リ', romaji: 'ri', row: 'ra', col: 1, origin: '利', yue: '粵音似「哩」(li，即「利」右邊刀字旁)', sayIt: 'light "ree"', strokes: '2 strokes: ① straight left vertical tick, ② taller right vertical curving down-left', mnemonic: 'Two river reeds, nearly identical to hiragana り.', example: { jp: 'レストラン', romaji: 'resutoran', en: 'restaurant' } },
    { char: 'ル', romaji: 'ru', row: 'ra', col: 2, origin: '流', yue: '粵音似「路／魯」(lu)', sayIt: 'light "roo"', strokes: '2 strokes: ① left vertical curving out-left, ② right vertical with a sharp bottom-up kick', mnemonic: 'Two tree roots spreading out ("ru"-ts).', example: { jp: 'ビール', romaji: 'bīru', en: 'beer' } },
    { char: 'レ', romaji: 're', row: 'ra', col: 3, origin: '礼', yue: '粵音似「呢」(le)', sayIt: 'light "reh"', strokes: '1 stroke: straight drop down, then sharp kick up-right like a check mark', mnemonic: 'A razor sharp hockey stick ("re").', example: { jp: 'レジ', romaji: 'reji', en: 'cash register / checkout' } },
    { char: 'ロ', romaji: 'ro', row: 'ra', col: 4, origin: '呂', yue: '粵音似「囉」(lo，四方似「口」字)', sayIt: 'light "ro" in road', strokes: '3 strokes: ① left vertical, ② top bar + right vertical down, ③ bottom bar closing square', mnemonic: 'A square robot mouth ("ro"-bot).', example: { jp: 'ロビー', romaji: 'robī', en: 'hotel lobby' } },

    { char: 'ワ', romaji: 'wa', row: 'wa', col: 0, origin: '和', yue: '粵音似「哇」(waa)', sayIt: '"wa" in water', strokes: '2 strokes: ① short left vertical tick, ② top bar turning into a sweeping curve down-left', mnemonic: 'Looks like a wide wine glass ("wa").', example: { jp: 'ワイン', romaji: 'wain', en: 'wine' } },
    { char: 'ヲ', romaji: 'wo (o)', row: 'wa', col: 4, origin: '乎', yue: '讀音同 オ (o)，極少出現', sayIt: '"oh"', strokes: '3 strokes: ① top bar, ② second bar, ③ long slant cutting down-left from top-right', mnemonic: 'Rarely seen katakana version of を.', example: { jp: 'ヲタク', romaji: 'otaku', en: 'enthusiast / fan' } },

    { char: 'ン', romaji: 'n', row: 'n', col: 0, origin: '尓', yue: '鼻音「嗯」(n/m，由下往上挑，注意同 ソ 區分)', sayIt: '"n" hummed cleanly', strokes: '2 strokes: ① top-left tick, ② long stroke sweeping UP from bottom-left to top-right', mnemonic: 'One dot + an upward swoop like a winking eye (vs ソ which drops down).', example: { jp: 'コンビニ', romaji: 'konbini', en: 'convenience store' } }
  ];

  const KATAKANA_DAKUTEN = [
    { char: 'ガ', romaji: 'ga', row: 'ga', col: 0, yue: '粵音似「加」(gaa)' },
    { char: 'ギ', romaji: 'gi', row: 'ga', col: 1, yue: '粵音似「基」(gi)' },
    { char: 'グ', romaji: 'gu', row: 'ga', col: 2, yue: '粵音似「姑」(gu)' },
    { char: 'ゲ', romaji: 'ge', row: 'ga', col: 3, yue: '粵音短「ge」' },
    { char: 'ゴ', romaji: 'go', row: 'ga', col: 4, yue: '粵音似「高」(go)' },

    { char: 'ザ', romaji: 'za', row: 'za', col: 0, yue: '粵音似「揸」(zaa)' },
    { char: 'ジ', romaji: 'ji', row: 'za', col: 1, yue: '粵音似「知」(zi)' },
    { char: 'ズ', romaji: 'zu', row: 'za', col: 2, yue: '粵音似「租」(zu)' },
    { char: 'ゼ', romaji: 'ze', row: 'za', col: 3, yue: '粵音似「啫」(ze)' },
    { char: 'ゾ', romaji: 'zo', row: 'za', col: 4, yue: '粵音似「咗」(zo)' },

    { char: 'ダ', romaji: 'da', row: 'da', col: 0, yue: '粵音似「打」(daa)' },
    { char: 'ヂ', romaji: 'ji (di)', row: 'da', col: 1, yue: '讀音同 ジ（知 zi）' },
    { char: 'ヅ', romaji: 'zu (du)', row: 'da', col: 2, yue: '讀音同 ズ（租 zu）' },
    { char: 'デ', romaji: 'de', row: 'da', col: 3, yue: '粵音似「爹」(de)' },
    { char: 'ド', romaji: 'do', row: 'da', col: 4, yue: '粵音似「多/都」(do)' },

    { char: 'バ', romaji: 'ba', row: 'ba', col: 0, yue: '粵音似「巴」(baa)' },
    { char: 'ビ', romaji: 'bi', row: 'ba', col: 1, yue: '粵音似「比」(bi)' },
    { char: 'ブ', romaji: 'bu', row: 'ba', col: 2, yue: '粵音似「布」(bu)' },
    { char: 'ベ', romaji: 'be', row: 'ba', col: 3, yue: '粵音短「be」' },
    { char: 'ボ', romaji: 'bo', row: 'ba', col: 4, yue: '粵音似「波」(bo)' },

    { char: 'パ', romaji: 'pa', row: 'pa', col: 0, yue: '粵音似「怕/趴」(paa，送氣)' },
    { char: 'ピ', romaji: 'pi', row: 'pa', col: 1, yue: '粵音似「批/皮」(pi)' },
    { char: 'プ', romaji: 'pu', row: 'pa', col: 2, yue: '粵音似「鋪」(pu)' },
    { char: 'ペ', romaji: 'pe', row: 'pa', col: 3, yue: '粵音短「pe」' },
    { char: 'ポ', romaji: 'po', row: 'pa', col: 4, yue: '粵音似「坡」(po)' }
  ];

  const KANA_WORDS = [
    { word: 'ラーメン', script: 'katakana', romaji: 'rāmen', en: 'Ramen noodles', yue: '拉麵', context: 'Menu Sign' },
    { word: 'コーヒー', script: 'katakana', romaji: 'kōhī', en: 'Coffee', yue: '咖啡', context: 'Café' },
    { word: 'トイレ', script: 'katakana', romaji: 'toire', en: 'Restroom / Toilet', yue: '洗手間／廁所', context: 'Public Sign' },
    { word: 'コンビニ', script: 'katakana', romaji: 'konbini', en: 'Convenience store', yue: '便利店', context: 'Street' },
    { word: 'ホテル', script: 'katakana', romaji: 'hoteru', en: 'Hotel', yue: '酒店', context: 'Lodging' },
    { word: 'チケット', script: 'katakana', romaji: 'chiketto', en: 'Ticket', yue: '門票／車飛', context: 'Station / Museum' },
    { word: 'タクシー', script: 'katakana', romaji: 'takushī', en: 'Taxi', yue: '的士（粵音直譯！）', context: 'Transit' },
    { word: 'バス', script: 'katakana', romaji: 'basu', en: 'Bus', yue: '巴士', context: 'Transit' },
    { word: 'エレベーター', script: 'katakana', romaji: 'erebētā', en: 'Elevator', yue: '升降機／𨋢', context: 'Station Sign' },
    { word: 'エスカレーター', script: 'katakana', romaji: 'esukarētā', en: 'Escalator', yue: '扶手電梯', context: 'Station Sign' },
    { word: 'メニュー', script: 'katakana', romaji: 'menyū', en: 'Menu', yue: '餐牌', context: 'Restaurant' },
    { word: 'ビール', script: 'katakana', romaji: 'bīru', en: 'Beer', yue: '啤酒', context: 'Izakaya' },
    { word: 'アイス', script: 'katakana', romaji: 'aisu', en: 'Iced (drink) / Ice cream', yue: '凍飲／雪糕', context: 'Café' },
    { word: 'ホット', script: 'katakana', romaji: 'hotto', en: 'Hot (drink)', yue: '熱飲', context: 'Café' },
    { word: 'パン', script: 'katakana', romaji: 'pan', en: 'Bread / Bakery', yue: '麵包', context: 'Bakery' },
    { word: 'クレジットカード', script: 'katakana', romaji: 'kurejitto kādo', en: 'Credit card', yue: '信用卡', context: 'Checkout' },
    { word: 'チェックイン', script: 'katakana', romaji: 'chekku in', en: 'Check-in', yue: '登記入住', context: 'Hotel' },
    { word: 'ロッカー', script: 'katakana', romaji: 'rokkā', en: 'Coin locker', yue: '儲物櫃', context: 'Train Station' },
    { word: 'レジ', script: 'katakana', romaji: 'reji', en: 'Cashier / Register', yue: '收銀處', context: 'Shop' },
    { word: 'サラダ', script: 'katakana', romaji: 'sarada', en: 'Salad', yue: '沙律', context: 'Menu' },
    { word: 'ケーキ', script: 'katakana', romaji: 'kēki', en: 'Cake', yue: '蛋糕', context: 'Café' },
    { word: 'すし', script: 'hiragana', romaji: 'sushi', en: 'Sushi', yue: '壽司', context: 'Restaurant' },
    { word: 'うどん', script: 'hiragana', romaji: 'udon', en: 'Udon noodles', yue: '烏冬', context: 'Menu' },
    { word: 'そば', script: 'hiragana', romaji: 'soba', en: 'Buckwheat soba noodles', yue: '蕎麥麵', context: 'Menu' },
    { word: 'みず', script: 'hiragana', romaji: 'mizu', en: 'Water', yue: '水', context: 'Restaurant' },
    { word: 'おちゃ', script: 'hiragana', romaji: 'ocha', en: 'Green tea', yue: '茶（讀音似粵語！）', context: 'Restaurant' },
    { word: 'えき', script: 'hiragana', romaji: 'eki', en: 'Train station', yue: '車站（驛）', context: 'Directions' },
    { word: 'きっぷ', script: 'hiragana', romaji: 'kippu', en: 'Paper train ticket', yue: '車票', context: 'Station' },
    { word: 'すみません', script: 'hiragana', romaji: 'sumimasen', en: 'Excuse me / Sorry', yue: '唔好意思／唔該', context: 'Everyday' },
    { word: 'ありがとう', script: 'hiragana', romaji: 'arigatō', en: 'Thank you', yue: '多謝／唔該', context: 'Everyday' },
    { word: 'おはよう', script: 'hiragana', romaji: 'ohayō', en: 'Good morning', yue: '早晨', context: 'Greeting' },
    { word: 'こんにちは', script: 'hiragana', romaji: 'konnichiwa', en: 'Hello (daytime)', yue: '你好', context: 'Greeting' },
    { word: 'こんばんは', script: 'hiragana', romaji: 'konbanwa', en: 'Good evening', yue: '晚上好', context: 'Greeting' },
    { word: 'おいしい', script: 'hiragana', romaji: 'oishii', en: 'Delicious!', yue: '好好味！', context: 'Dining' },
    { word: 'いくら', script: 'hiragana', romaji: 'ikura', en: 'How much?', yue: '幾錢？', context: 'Shopping' },
    { word: 'どこ', script: 'hiragana', romaji: 'doko', en: 'Where?', yue: '喺邊？', context: 'Directions' }
  ];

  const PATTERN_TEMPLATES = [
    {
      id: 'wo_kudasai',
      label: 'X をください',
      title: 'X o kudasai ("X, please")',
      build: (chip) => ({
        jp: `${chip.jp} をください。`,
        kana: `${chip.kana} を ください。`,
        romaji: `${chip.romaji} o kudasai.`,
        en: `${chip.en}, please.`,
        yue: `「唔該俾${chip.yue}我。」`
      }),
      chips: [
        { jp: 'これ', kana: 'これ', romaji: 'Kore', en: 'This one', yue: '呢個' },
        { jp: 'お水', kana: 'おみず', romaji: 'Omizu', en: 'Water', yue: '水' },
        { jp: 'ホットコーヒー', kana: 'ホットコーヒー', romaji: 'Hotto kōhī', en: 'A hot coffee', yue: '一杯熱咖啡' },
        { jp: 'アイスコーヒー', kana: 'アイスコーヒー', romaji: 'Aisu kōhī', en: 'An iced coffee', yue: '一杯凍咖啡' },
        { jp: 'ラーメン', kana: 'ラーメン', romaji: 'Rāmen', en: 'Ramen', yue: '一碗拉麵' },
        { jp: '生ビール', kana: 'なまビール', romaji: 'Nama bīru', en: 'A draft beer', yue: '一杯生啤' },
        { jp: 'お会計', kana: 'おかいけい', romaji: 'Okaikei', en: 'The check / bill', yue: '埋單' },
        { jp: '袋', kana: 'ふくろ', romaji: 'Fukuro', en: 'A bag', yue: '一個膠袋' },
        { jp: 'レシート', kana: 'レシート', romaji: 'Reshīto', en: 'A receipt', yue: '一張單據' }
      ]
    },
    {
      id: 'wa_dokodesuka',
      label: 'X はどこですか',
      title: 'X wa doko desu ka? ("Where is X?")',
      build: (chip) => ({
        jp: `すみません、${chip.jp} はどこですか？`,
        kana: `すみません、${chip.kana} は どこですか？`,
        romaji: `Sumimasen, ${chip.romaji} wa doko desu ka?`,
        en: `Excuse me, where is ${chip.en}?`,
        yue: `「唔好意思，${chip.yue}喺邊？」`
      }),
      chips: [
        { jp: 'トイレ', kana: 'トイレ', romaji: 'toire', en: 'the restroom', yue: '洗手間' },
        { jp: '駅', kana: 'えき', romaji: 'eki', en: 'the station', yue: '車站' },
        { jp: '出口', kana: 'でぐち', romaji: 'deguchi', en: 'the exit', yue: '出口' },
        { jp: '北口', kana: 'きたぐち', romaji: 'kitaguchi', en: 'the North Exit', yue: '北口' },
        { jp: 'エレベーター', kana: 'エレベーター', romaji: 'erebētā', en: 'the elevator', yue: '升降機' },
        { jp: 'コインロッカー', kana: 'コインロッカー', romaji: 'koin rokkā', en: 'a coin locker', yue: '儲物櫃' },
        { jp: '乗り場', kana: 'のりば', romaji: 'noriba', en: 'the boarding platform', yue: '乘車月台' },
        { jp: 'コンビニ', kana: 'コンビニ', romaji: 'konbini', en: 'a convenience store', yue: '便利店' }
      ]
    },
    {
      id: 'wa_ikuradesuka',
      label: 'X はいくらですか',
      title: 'X wa ikura desu ka? ("How much is X?")',
      build: (chip) => ({
        jp: `${chip.jp} はいくらですか？`,
        kana: `${chip.kana} は いくらですか？`,
        romaji: `${chip.romaji} wa ikura desu ka?`,
        en: `How much is ${chip.en}?`,
        yue: `「${chip.yue}幾錢？」`
      }),
      chips: [
        { jp: 'これ', kana: 'これ', romaji: 'Kore', en: 'this', yue: '呢個' },
        { jp: 'それ', kana: 'それ', romaji: 'Sore', en: 'that (by you)', yue: '嗰個' },
        { jp: 'チケット', kana: 'チケット', romaji: 'Chiketto', en: 'a ticket', yue: '一張飛' },
        { jp: 'このバッグ', kana: 'このバッグ', romaji: 'Kono baggu', en: 'this bag', yue: '呢個袋' },
        { jp: '抹茶アイス', kana: 'まっちゃアイス', romaji: 'Matcha aisu', en: 'matcha ice cream', yue: '抹茶雪糕' },
        { jp: 'お土産', kana: 'おみやげ', romaji: 'Omiyage', en: 'this souvenir', yue: '手信' },
        { jp: '一泊', kana: 'いっぱく', romaji: 'Ippaku', en: 'one night', yue: '住一晚' },
        { jp: '全部', kana: 'ぜんぶ', romaji: 'Zenbu', en: 'everything together', yue: '全部夾埋' }
      ]
    },
    {
      id: 'wa_arimasuka',
      label: 'X はありますか',
      title: 'X wa arimasu ka? ("Do you have X?")',
      build: (chip) => ({
        jp: `${chip.jp} はありますか？`,
        kana: `${chip.kana} は ありますか？`,
        romaji: `${chip.romaji} wa arimasu ka?`,
        en: `Do you have ${chip.en}?`,
        yue: `「有冇${chip.yue}？」`
      }),
      chips: [
        { jp: '英語のメニュー', kana: 'えいごのメニュー', romaji: 'Eigo no menyū', en: 'an English menu', yue: '英文餐牌' },
        { jp: 'Wi-Fi', kana: 'ワイファイ', romaji: 'Waifai', en: 'Wi-Fi', yue: 'Wi-Fi' },
        { jp: 'お箸', kana: 'おはし', romaji: 'Ohashi', en: 'chopsticks', yue: '筷子' },
        { jp: 'フォーク', kana: 'フォーク', romaji: 'Fōku', en: 'a fork', yue: '叉' },
        { jp: 'ベジタリアン料理', kana: 'ベジタリアンりょうり', romaji: 'Bejitarian ryōri', en: 'vegetarian dishes', yue: '素食菜式' },
        { jp: '大きいサイズ', kana: 'おおきいサイズ', romaji: 'Ōkii saizu', en: 'a larger size', yue: '大碼' },
        { jp: '免税', kana: 'めんぜい', romaji: 'Menzei', en: 'tax-free shopping', yue: '免稅' },
        { jp: '空き部屋', kana: 'あきべや', romaji: 'Akibeya', en: 'an available room', yue: '空房' }
      ]
    }
  ];

  const PHRASES = [
    // ESSENTIALS (18)
    { id: 'ess-1', category: 'essentials', jp: 'すみません。', kana: 'すみません。', romaji: 'Sumimasen.', en: 'Excuse me / I\'m sorry.', yue: '唔好意思／唔該借借', note: 'Your #1 Swiss-army word: use to get staff attention, pass through crowds, or apologize lightly.' },
    { id: 'ess-2', category: 'essentials', jp: 'ありがとうございます。', kana: 'ありがとうございます。', romaji: 'Arigatō gozaimasu.', en: 'Thank you very much.', yue: '唔該晒／多謝晒', note: 'Polite everyday thank you for shops, cafés, and hotels.' },
    { id: 'ess-3', category: 'essentials', jp: 'お願いします。', kana: 'おねがいします。', romaji: 'Onegaishimasu.', en: 'Please.', yue: '唔該你／拜託', note: 'Used when handing over a ticket, card, or confirming an order.' },
    { id: 'ess-4', category: 'essentials', jp: 'はい / いいえ', kana: 'はい / いいえ', romaji: 'Hai / Iie', en: 'Yes / No', yue: '係／唔係', note: 'Often "Daijōbu desu" (I\'m fine) is used politely instead of blunt "Iie".' },
    { id: 'ess-5', category: 'essentials', jp: '大丈夫です。', kana: 'だいじょうぶです。', romaji: 'Daijōbu desu.', en: 'It\'s okay / No thank you, I\'m good.', yue: 'OK 冇問題／唔使喇，唔該', note: 'Very handy when declining a plastic bag or saying you\'re fine.' },
    { id: 'ess-6', category: 'essentials', jp: 'おはようございます。', kana: 'おはようございます。', romaji: 'Ohayō gozaimasu.', en: 'Good morning.', yue: '早晨', note: 'Use until around 10:30 AM at hotel breakfast or cafés.' },
    { id: 'ess-7', category: 'essentials', jp: 'こんにちは。', kana: 'こんにちは。', romaji: 'Konnichiwa.', en: 'Hello (daytime).', yue: '你好', note: 'Friendly daytime greeting when entering smaller shops or ryokans.' },
    { id: 'ess-8', category: 'essentials', jp: 'こんばんは。', kana: 'こんばんは。', romaji: 'Konbanwa.', en: 'Good evening.', yue: '晚上好', note: 'Used after sunset.' },
    { id: 'ess-9', category: 'essentials', jp: '分かりません。', kana: 'わかりません。', romaji: 'Wakarimasen.', en: 'I don\'t understand.', yue: '我唔明／唔知道', note: 'Pair with a gentle shake of the hand or smile.' },
    { id: 'ess-10', category: 'essentials', jp: 'もう一度お願いします。', kana: 'もういちど おねがいします。', romaji: 'Mō ichido onegaishimasu.', en: 'One more time, please.', yue: '唔該講多一次', note: 'Lifesaver when staff speak quickly.' },
    { id: 'ess-11', category: 'essentials', jp: 'ゆっくりお願いします。', kana: 'ゆっくり おねがいします。', romaji: 'Yukkuri onegaishimasu.', en: 'Slowly, please.', yue: '唔該講慢少少', note: 'Asks the speaker to slow down.' },
    { id: 'ess-12', category: 'essentials', jp: '英語を話せますか？', kana: 'えいごを はなせますか？', romaji: 'Eigo o hanasemasu ka?', en: 'Do you speak English?', yue: '請問識唔識講英文？', note: 'Polite way to check before switching to English.' },
    { id: 'ess-13', category: 'essentials', jp: '書いていただけますか？', kana: 'かいて いただけますか？', romaji: 'Kaite itadakemasu ka?', en: 'Could you write it down?', yue: '可唔可以寫低俾我睇？', note: 'Helpful for numbers, addresses, or departure times.' },
    { id: 'ess-14', category: 'essentials', jp: '写真を撮ってもいいですか？', kana: 'しゃしんを とっても いいですか？', romaji: 'Shashin o totte mo ii desu ka?', en: 'May I take a photo?', yue: '請問可唔可以影相？', note: 'Always ask at shrines, small shops, or around people.' },
    { id: 'ess-15', category: 'essentials', jp: 'トイレはどこですか？', kana: 'トイレは どこですか？', romaji: 'Toire wa doko desu ka?', en: 'Where is the restroom?', yue: '洗手間喺邊？', note: 'Always clear and understood anywhere.' },
    { id: 'ess-16', category: 'essentials', jp: '助けてください！', kana: 'たすけて ください！', romaji: 'Tasukete kudasai!', en: 'Please help me!', yue: '唔該幫幫手！', note: 'Use in urgent situations.' },
    { id: 'ess-17', category: 'essentials', jp: '日本は初めてです。', kana: 'にほんは はじめてです。', romaji: 'Nihon wa hajimete desu.', en: 'It\'s my first time in Japan.', yue: '我第一次嚟日本', note: 'Warm icebreaker for taxi drivers or small izakayas.' },
    { id: 'ess-18', category: 'essentials', jp: '失礼します。', kana: 'しつれいします。', romaji: 'Shitsurei shimasu.', en: 'Excuse me (entering or leaving).', yue: '唔好意思（入房／離開時講）', note: 'Polite phrase when stepping into a room or passing closely.' },

    // RESTAURANT (18)
    { id: 'res-1', category: 'restaurant', jp: '二人です。', kana: 'ふたりです。', romaji: 'Futari desu.', en: 'Two people (table for two).', yue: '兩位', note: 'For 1 person: Hitori desu. For 3: Sannin desu. For 4: Yonin desu.' },
    { id: 'res-2', category: 'restaurant', jp: '一人です。', kana: 'ひとりです。', romaji: 'Hitori desu.', en: 'One person (just me).', yue: '一位', note: 'Solo dining is very common and welcomed in Japan.' },
    { id: 'res-3', category: 'restaurant', jp: '予約しています。', kana: 'よやく しています。', romaji: 'Yoyaku shite imasu.', en: 'I have a reservation.', yue: '我訂咗位（預約）', note: 'Follow up with your name.' },
    { id: 'res-4', category: 'restaurant', jp: '英語のメニューはありますか？', kana: 'えいごの メニューは ありますか？', romaji: 'Eigo no menyū wa arimasu ka?', en: 'Do you have an English menu?', yue: '有冇英文餐牌？', note: 'Many tourist spots have one behind the counter.' },
    { id: 'res-5', category: 'restaurant', jp: 'これをください。', kana: 'これを ください。', romaji: 'Kore o kudasai.', en: 'This one, please.', yue: '我要呢個，唔該', note: 'Point at the menu item or plastic food display.' },
    { id: 'res-6', category: 'restaurant', jp: 'これを二つください。', kana: 'これを ふたつ ください。', romaji: 'Kore o futatsu kudasai.', en: 'Two of these, please.', yue: '呢個要兩份，唔該', note: '1 = hitotsu, 2 = futatsu, 3 = mittsu, 4 = yottsu.' },
    { id: 'res-7', category: 'restaurant', jp: 'おすすめは何ですか？', kana: 'おすすめは なんですか？', romaji: 'Osusume wa nan desu ka?', en: 'What do you recommend?', yue: '有咩推介？', note: 'Great when everything on the menu looks good.' },
    { id: 'res-8', category: 'restaurant', jp: 'お水をお願いします。', kana: 'おみずを おねがいします。', romaji: 'Omizu o onegaishimasu.', en: 'Water, please.', yue: '唔該俾杯水我', note: 'Most restaurants provide complimentary ice water or tea.' },
    { id: 'res-9', category: 'restaurant', jp: 'おいしいです！', kana: 'おいしいです！', romaji: 'Oishii desu!', en: 'It\'s delicious!', yue: '好好味！', note: 'Chefs and small-shop owners love hearing this.' },
    { id: 'res-10', category: 'restaurant', jp: 'ごちそうさまでした。', kana: 'ごちそうさまでした。', romaji: 'Gochisōsama deshita.', en: 'Thank you for the meal.', yue: '多謝款待（食完離開時講）', note: 'Say this when handing over payment or leaving the restaurant.' },
    { id: 'res-11', category: 'restaurant', jp: 'お会計お願いします。', kana: 'おかいけい おねがいします。', romaji: 'Okaikei onegaishimasu.', en: 'Check / bill, please.', yue: '唔該埋單', note: 'In many places you pay at the front register rather than the table.' },
    { id: 'res-12', category: 'restaurant', jp: '別々にお願いします。', kana: 'べつべつに おねがいします。', romaji: 'Betsubetsu ni onegaishimasu.', en: 'Separate checks, please.', yue: '唔該分開計', note: 'Some busy ramen shops prefer one bill per table.' },
    { id: 'res-13', category: 'restaurant', jp: '持ち帰りできますか？', kana: 'もちかえり できますか？', romaji: 'Mochikaeri dekimasu ka?', en: 'Can I get this for takeout?', yue: '可唔可以外賣？', note: 'Useful at bakeries, cafés, and bento counters.' },
    { id: 'res-14', category: 'restaurant', jp: 'ここで食べます。', kana: 'ここで たべます。', romaji: 'Koko de tabemasu.', en: 'I\'ll eat here (dine-in).', yue: '堂食（喺度食）', note: 'Eat-in carries 10% tax vs 8% for takeout.' },
    { id: 'res-15', category: 'restaurant', jp: '肉は食べられません。', kana: 'にくは たべられません。', romaji: 'Niku wa taberaremasen.', en: 'I can\'t eat meat.', yue: '我唔食得肉', note: 'Swap 肉 (niku) with 魚 (sakana, fish) or えび (ebi, shrimp).' },
    { id: 'res-16', category: 'restaurant', jp: 'アレルギーがあります。', kana: 'アレルギーが あります。', romaji: 'Arerugī ga arimasu.', en: 'I have an allergy.', yue: '我有食物敏感', note: 'Use "Show Local" or point to a translated card for specific allergens.' },
    { id: 'res-17', category: 'restaurant', jp: '辛くないですか？', kana: 'からくないですか？', romaji: 'Karakunai desu ka?', en: 'Is it not spicy?', yue: '辣唔辣㗎？', note: 'Helpful at curry shops or izakayas.' },
    { id: 'res-18', category: 'restaurant', jp: 'フォークはありますか？', kana: 'フォークは ありますか？', romaji: 'Fōku wa arimasu ka?', en: 'Do you have a fork?', yue: '請問有冇叉？', note: 'Casual shops almost always keep forks or spoons on hand.' },

    // TRAINS & DIRECTIONS (14)
    { id: 'trn-1', category: 'trains', jp: '駅はどこですか？', kana: 'えきは どこですか？', romaji: 'Eki wa doko desu ka?', en: 'Where is the train station?', yue: '車站喺邊？', note: 'Combine with a station name: "Shinjuku-eki wa doko desu ka?"' },
    { id: 'trn-2', category: 'trains', jp: 'この電車は東京に行きますか？', kana: 'このでんしゃは とうきょうに いきますか？', romaji: 'Kono densha wa Tōkyō ni ikimasu ka?', en: 'Does this train go to Tokyo?', yue: '呢架車去唔去東京？', note: 'Swap Tōkyō with your destination station.' },
    { id: 'trn-3', category: 'trains', jp: '何番線ですか？', kana: 'なんばんせんですか？', romaji: 'Nanbansen desu ka?', en: 'Which platform is it?', yue: '請問幾號月台？', note: 'The station attendant will hold up fingers or point.' },
    { id: 'trn-4', category: 'trains', jp: '乗り換えはどこですか？', kana: 'のりかえは どこですか？', romaji: 'Norikae wa doko desu ka?', en: 'Where do I transfer?', yue: '喺邊度轉車？', note: 'Norikae signs are everywhere inside major hubs.' },
    { id: 'trn-5', category: 'trains', jp: '切符売り場はどこですか？', kana: 'きっぷうりばは どこですか？', romaji: 'Kippu-uriba wa doko desu ka?', en: 'Where is the ticket counter / machines?', yue: '售票處／買飛機喺邊？', note: 'Useful when buying Shinkansen or limited express seats.' },
    { id: 'trn-6', category: 'trains', jp: 'ICカードをチャージしたいです。', kana: 'アイシーカードを チャージ したいです。', romaji: 'Aishī kādo o chāji shitai desu.', en: 'I want to top up my IC card (Suica/Pasmo).', yue: '我想幫張 IC 卡增值', note: 'You can also recharge IC cards at convenience store registers.' },
    { id: 'trn-7', category: 'trains', jp: '自由席 / 指定席', kana: 'じゆうせき / していせき', romaji: 'Jiyūseki / Shiteiseki', en: 'Non-reserved seat / Reserved seat', yue: '自由席／對號指定席', note: 'Important distinction on Shinkansen bullet trains.' },
    { id: 'trn-8', category: 'trains', jp: '終電は何時ですか？', kana: 'しゅうでんは なんじですか？', romaji: 'Shūden wa nanji desu ka?', en: 'When is the last train?', yue: '尾班車幾點開？', note: 'Most city trains stop around midnight.' },
    { id: 'trn-9', category: 'trains', jp: 'ここまでお願いします。', kana: 'ここまで おねがいします。', romaji: 'Koko made onegaishimasu.', en: 'To here, please (showing a map/address).', yue: '唔該去呢度（指住地圖講）', note: 'Best phrase for taxi drivers while showing Google Maps.' },
    { id: 'trn-10', category: 'trains', jp: 'まっすぐ行ってください。', kana: 'まっすぐ いって ください。', romaji: 'Massugu itte kudasai.', en: 'Go straight ahead.', yue: '唔該直行', note: 'Useful if directing a taxi near your hotel entrance.' },
    { id: 'trn-11', category: 'trains', jp: '右に曲がってください。', kana: 'みぎに まがって ください。', romaji: 'Migi ni magatte kudasai.', en: 'Turn right, please.', yue: '唔該轉右', note: 'Left is "Hidari ni magatte kudasai".' },
    { id: 'trn-12', category: 'trains', jp: 'ここで降ります。', kana: 'ここで おります。', romaji: 'Koko de orimasu.', en: 'I\'ll get off here.', yue: '我喺度落車，唔該', note: 'Tell the taxi driver when you spot your destination.' },
    { id: 'trn-13', category: 'trains', jp: '空港行きバスはどれですか？', kana: 'くうこういき バスは どれですか？', romaji: 'Kūkō-iki basu wa dore desu ka?', en: 'Which bus goes to the airport?', yue: '邊架巴士去機場？', note: 'Airport limousine buses are stress-free with heavy luggage.' },
    { id: 'trn-14', category: 'trains', jp: '出口はどちらですか？', kana: 'でぐちは どちらですか？', romaji: 'Deguchi wa dochira desu ka?', en: 'Which way is the exit?', yue: '出口喺邊邊？', note: '"Dochira" is a polite way to ask "which way".' },

    // SHOPPING & KONBINI (13)
    { id: 'shp-1', category: 'shopping', jp: 'これはいくらですか？', kana: 'これは いくらですか？', romaji: 'Kore wa ikura desu ka?', en: 'How much is this?', yue: '呢件幾錢？', note: 'Staff may show the total on a calculator or register screen.' },
    { id: 'shp-2', category: 'shopping', jp: '見ているだけです。', kana: 'みている だけです。', romaji: 'Mite iru dake desu.', en: 'I\'m just looking, thank you.', yue: '我睇下先，唔該', note: 'Polite reply if boutique staff greet you closely.' },
    { id: 'shp-3', category: 'shopping', jp: '袋はいりません。', kana: 'ふくろは いりません。', romaji: 'Fukuro wa irimasen.', en: 'I don\'t need a bag.', yue: '唔使膠袋喇', note: 'Bags cost ¥3–¥5 at konbini and supermarkets.' },
    { id: 'shp-4', category: 'shopping', jp: '袋をお願いします。', kana: 'ふくろを おねがいします。', romaji: 'Fukuro o onegaishimasu.', en: 'A bag, please.', yue: '唔該要個袋', note: 'Say this when staff ask "Fukuro wa goriyō desu ka?"' },
    { id: 'shp-5', category: 'shopping', jp: '温めてください。', kana: 'あたためて ください。', romaji: 'Atatamete kudasai.', en: 'Please heat it up.', yue: '唔該幫我叮熱佢', note: 'For bento boxes or rice balls at convenience stores.' },
    { id: 'shp-6', category: 'shopping', jp: 'カードは使えますか？', kana: 'カードは つかえますか？', romaji: 'Kādo wa tsukaemasu ka?', en: 'Can I pay by card?', yue: '可唔可以碌卡？', note: 'Some rural ramen stalls and shrines are cash-only.' },
    { id: 'shp-7', category: 'shopping', jp: '現金だけです。', kana: 'げんきん だけです。', romaji: 'Genkin dake desu.', en: 'Cash only.', yue: '只收現金', note: 'What you may hear or see on a small counter sign.' },
    { id: 'shp-8', category: 'shopping', jp: '試着してもいいですか？', kana: 'しちゃく しても いいですか？', romaji: 'Shichaku shite mo ii desu ka?', en: 'May I try this on?', yue: '可唔可以試身？', note: 'Remember to take off shoes before stepping inside fitting booths.' },
    { id: 'shp-9', category: 'shopping', jp: '大きいサイズはありますか？', kana: 'おおきい サイズは ありますか？', romaji: 'Ōkii saizu wa arimasu ka?', en: 'Do you have a larger size?', yue: '有冇大啲嘅碼數？', note: 'For smaller size, replace Ōkii with Chiisai (ちいさい).' },
    { id: 'shp-10', category: 'shopping', jp: '免税できますか？', kana: 'めんぜい できますか？', romaji: 'Menzei dekimasu ka?', en: 'Can I get tax-free shopping?', yue: '請問可唔可以退稅（免稅）？', note: 'Bring your physical passport when shopping at department stores or Uniqlo.' },
    { id: 'shp-11', category: 'shopping', jp: 'プレゼント用にお願いします。', kana: 'プレゼントように おねがいします。', romaji: 'Purezento-yō ni onegaishimasu.', en: 'Please wrap it as a gift.', yue: '唔該幫我包禮物裝', note: 'Japanese gift wrapping is remarkably fast and neat.' },
    { id: 'shp-12', category: 'shopping', jp: 'レシートをください。', kana: 'レシートを ください。', romaji: 'Reshīto o kudasai.', en: 'A receipt, please.', yue: '唔該俾張單據我', note: 'Keep receipts for tax-free checks or expense tracking.' },
    { id: 'shp-13', category: 'shopping', jp: 'Suicaで払えますか？', kana: 'スイカで はらえますか？', romaji: 'Suika de haraemasu ka?', en: 'Can I pay with Suica?', yue: '可唔可以用 Suica 拍卡？', note: 'Tap your IC card or Apple Wallet Suica on the reader.' },

    // HOTEL & EMERGENCIES (11)
    { id: 'hot-1', category: 'hotel', jp: 'チェックインをお願いします。', kana: 'チェックインを おねがいします。', romaji: 'Chekku in o onegaishimasu.', en: 'I\'d like to check in, please.', yue: '唔該，我要 Check-in 登記入住', note: 'Have your passport ready—hotels are required to copy it.' },
    { id: 'hot-2', category: 'hotel', jp: 'チェックアウトをお願いします。', kana: 'チェックアウトを おねがいします。', romaji: 'Chekku auto o onegaishimasu.', en: 'I\'d like to check out, please.', yue: '唔該，我要 Check-out 退房', note: 'Hand over your key card or drop it in the express box.' },
    { id: 'hot-3', category: 'hotel', jp: '荷物を預かってもらえますか？', kana: 'にもつを あずかって もらえますか？', romaji: 'Nimotsu o azukatte moraemasu ka?', en: 'Could you hold my luggage?', yue: '可唔可以幫我寄存行李？', note: 'Almost every hotel holds bags before check-in or after check-out.' },
    { id: 'hot-4', category: 'hotel', jp: 'Wi-Fiのパスワードは何ですか？', kana: 'ワイファイの パスワードは なんですか？', romaji: 'Waifai no pasuwādo wa nan desu ka?', en: 'What is the Wi-Fi password?', yue: '請問 Wi-Fi 密碼係咩？', note: 'Often printed inside the room key sleeve too.' },
    { id: 'hot-5', category: 'hotel', jp: '禁煙の部屋がいいです。', kana: 'きんえんの へやが いいです。', romaji: 'Kin\'en no heya ga ii desu.', en: 'I\'d prefer a non-smoking room.', yue: '我想要非吸煙房', note: 'Look for 禁煙 (non-smoking) vs 喫煙 (smoking).' },
    { id: 'hot-6', category: 'hotel', jp: '朝食は何時からですか？', kana: 'ちょうしょくは なんじからですか？', romaji: 'Chōshoku wa nanji kara desu ka?', en: 'What time does breakfast start?', yue: '早餐幾點開始？', note: 'Check-out time question: Chekku auto wa nanji desu ka?' },
    { id: 'hot-7', category: 'hotel', jp: 'タオルをもう一枚ください。', kana: 'タオルを もういちまい ください。', romaji: 'Taoru o mō ichimai kudasai.', en: 'One more towel, please.', yue: '唔該俾多條毛巾我', note: '-mai is the counter for flat items like towels or tickets.' },
    { id: 'hot-8', category: 'hotel', jp: 'タクシーを呼んでもらえますか？', kana: 'タクシーを よんで もらえますか？', romaji: 'Takushī o yonde moraemasu ka?', en: 'Could you call a taxi for me?', yue: '可唔可以幫我叫部的士？', note: 'Hotels can summon a cab directly to the lobby.' },
    { id: 'hot-9', category: 'hotel', jp: '薬局はどこですか？', kana: 'やっきょくは どこですか？', romaji: 'Yakkyoku wa doko desu ka?', en: 'Where is a pharmacy / drugstore?', yue: '藥房喺邊？', note: 'Look for the kanji 薬 (medicine).' },
    { id: 'hot-10', category: 'hotel', jp: '体調が悪いです。', kana: 'たいちょうが わるいです。', romaji: 'Taichō ga warui desu.', en: 'I\'m not feeling well.', yue: '我身體唔太舒服', note: 'Useful at hotel desks if you need clinic advice.' },
    { id: 'hot-11', category: 'hotel', jp: '財布をなくしました。', kana: 'さいふを なくしました。', romaji: 'Saifu o nakushimashita.', en: 'I lost my wallet.', yue: '我唔見咗銀包', note: 'Swap さいふ (wallet) with パスポート (passport) or スマホ (phone) at a police box (kōban).' },

    // NUMBERS & TIME (12)
    { id: 'num-1', category: 'numbers', jp: '一・二・三・四・五', kana: 'いち・に・さん・よん・ご', romaji: 'ichi, ni, san, yon, go', en: '1, 2, 3, 4, 5', yue: '一二三四五（讀音同粵語好似！）', note: 'Four can be yon or shi; yon is preferred for safety and clarity.' },
    { id: 'num-2', category: 'numbers', jp: '六・七・八・九・十', kana: 'ろく・なな・はち・きゅう・じゅう', romaji: 'roku, nana, hachi, kyū, jū', en: '6, 7, 8, 9, 10', yue: '六七八九十', note: 'Seven can be nana or shichi; nana is clearer.' },
    { id: 'num-3', category: 'numbers', jp: '百円 (100円)', kana: 'ひゃくえん', romaji: 'hyaku-en', en: '100 yen', yue: '一百円', note: 'The classic 100-yen coin and 100-yen shop price.' },
    { id: 'num-4', category: 'numbers', jp: '三百円 / 六百円 / 八百円', kana: 'さんびゃくえん / ろっぴゃくえん / はっぴゃくえん', romaji: 'sanbyaku-en / roppyaku-en / happyaku-en', en: '300 / 600 / 800 yen', yue: '三百 / 六百 / 八百円（留意變音 byaku / pyaku）', note: 'Notice the slight sound shifts: byaku and pyaku.' },
    { id: 'num-5', category: 'numbers', jp: '五百円 (500円)', kana: 'ごひゃくえん', romaji: 'gohyaku-en', en: '500 yen', yue: '五百円銀仔', note: 'Japan\'s heaviest coin—great for gachapon and lockers.' },
    { id: 'num-6', category: 'numbers', jp: '千円 (1,000円)', kana: 'せんえん', romaji: 'sen-en', en: '1,000 yen', yue: '一千円紙幣', note: 'Your everyday bill (~$6.50–$7 USD).' },
    { id: 'num-7', category: 'numbers', jp: '三千円 (3,000円)', kana: 'さんぜんえん', romaji: 'sanzen-en', en: '3,000 yen', yue: '三千円', note: 'Three thousand shifts "sen" to "zen".' },
    { id: 'num-8', category: 'numbers', jp: '一万円 (10,000円)', kana: 'いちまんえん', romaji: 'ichiman-en', en: '10,000 yen', yue: '一万円（即係一萬円）', note: 'Man (万) means 10,000 — watch the extra zero!' },
    { id: 'num-9', category: 'numbers', jp: '一つ・二つ・三つ・四つ', kana: 'ひとつ・ふたつ・みっつ・よっつ', romaji: 'hitotsu, futatsu, mittsu, yottsu', en: '1, 2, 3, 4 items', yue: '一個、兩個、三個、四個（萬用點餐量詞）', note: 'General counter for ordering food or pastries without memorizing special counters.' },
    { id: 'num-10', category: 'numbers', jp: '今何時ですか？', kana: 'いま なんじですか？', romaji: 'Ima nanji desu ka?', en: 'What time is it now?', yue: '而家幾點？', note: '-ji means o\'clock, -fun/-pun means minutes.' },
    { id: 'num-11', category: 'numbers', jp: '今日 / 明日 / 昨日', kana: 'きょう / あした / きのう', romaji: 'kyō / ashita / kinō', en: 'Today / Tomorrow / Yesterday', yue: '今日／聽日／尋日', note: 'Essential time words for reservations and trains.' },
    { id: 'num-12', category: 'numbers', jp: '分 (ふん / ぷん)', kana: 'いっぷん / ごふん / じゅっぷん', romaji: 'ippun (1m) / gofun (5m) / juppun (10m)', en: 'Minutes', yue: '分鐘（1分／5分／10分）', note: 'You\'ll hear this on train announcements: "Atto gofun" (5 min left).' }
  ];

  const KANJI = [
    // SIGNS & STATIONS (18)
    { id: 'k-de', char: '出', category: 'signs', meaning: 'Exit / Go Out', yue: '出口／出去（出口讀 deguchi）', reading: 'で / しゅつ', romaji: 'de / shutsu', hint: 'Two mountains stacked — pushing out into the open.', example: { jp: '出口', kana: 'でぐち', romaji: 'deguchi', en: 'Exit' } },
    { id: 'k-iri', char: '入', category: 'signs', meaning: 'Enter / Put In', yue: '入口／入去（入口讀 iriguchi）', reading: 'い / にゅう', romaji: 'i / nyū', hint: 'A tent flap sloping inward (notice the top curves right, unlike 人).', example: { jp: '入口', kana: 'いりぐち', romaji: 'iriguchi', en: 'Entrance' } },
    { id: 'k-kuchi', char: '口', category: 'signs', meaning: 'Mouth / Gate / Opening', yue: '出口閘口（北口、東口等）', reading: 'くち / ぐち', romaji: 'kuchi / guchi', hint: 'Literally a wide-open square mouth or doorway.', example: { jp: '東口', kana: 'ひがしぐち', romaji: 'higashiguchi', en: 'East Exit' } },
    { id: 'k-eki', char: '駅', category: 'signs', meaning: 'Train Station', yue: '車站（即繁體「驛」字）', reading: 'えき', romaji: 'eki', hint: 'Horse radical on the left (historic relay post) + scale on right.', example: { jp: '東京駅', kana: 'とうきょうえき', romaji: 'Tōkyō-eki', en: 'Tokyo Station' } },
    { id: 'k-kita', char: '北', category: 'signs', meaning: 'North', yue: '北邊／北口', reading: 'きた / ほく', romaji: 'kita / hoku', hint: 'Two people turning their backs to the cold north wind.', example: { jp: '北口', kana: 'きたぐち', romaji: 'kitaguchi', en: 'North Exit' } },
    { id: 'k-minami', char: '南', category: 'signs', meaning: 'South', yue: '南邊／南口', reading: 'みなみ / なん', romaji: 'minami / nan', hint: 'A warm southern lantern hanging under a shelter.', example: { jp: '南口', kana: 'みなみぐち', romaji: 'minamiguchi', en: 'South Exit' } },
    { id: 'k-higashi', char: '東', category: 'signs', meaning: 'East', yue: '東邊（東京＝Tōkyō，讀音似粵語）', reading: 'ひがし / とう', romaji: 'higashi / tō', hint: 'The sun (日) rising behind a tree (木) in the east.', example: { jp: '東京', kana: 'とうきょう', romaji: 'Tōkyō', en: 'Tokyo (Eastern Capital)' } },
    { id: 'k-nishi', char: '西', category: 'signs', meaning: 'West', yue: '西邊（關西＝大阪／京都地區）', reading: 'にし / せい', romaji: 'nishi / sei', hint: 'A bird settling back into its nest at sunset in the west.', example: { jp: '関西', kana: 'かんさい', romaji: 'Kansai', en: 'Kansai (Osaka/Kyoto region)' } },
    { id: 'k-hidari', char: '左', category: 'signs', meaning: 'Left', yue: '左邊', reading: 'ひだり', romaji: 'hidari', hint: 'Hand holding an I-beam carpenter square ("エ" looks like the E in "left").', example: { jp: '左側', kana: 'ひだりがわ', romaji: 'hidarigawa', en: 'Left side' } },
    { id: 'k-migi', char: '右', category: 'signs', meaning: 'Right', yue: '右邊', reading: 'みぎ', romaji: 'migi', hint: 'Hand bringing food to the mouth (口 inside = eat with Right hand).', example: { jp: '右折', kana: 'うせつ', romaji: 'usetsu', en: 'Right turn' } },
    { id: 'k-ue', char: '上', category: 'signs', meaning: 'Up / Above / Floor', yue: '向上／扶手電梯上行', reading: 'うえ / じょう', romaji: 'ue / jō', hint: 'A marker pointing UP above the ground line.', example: { jp: '上り', kana: 'のぼり', romaji: 'nobori', en: 'Upbound / Escalator Up' } },
    { id: 'k-shita', char: '下', category: 'signs', meaning: 'Down / Below', yue: '向下／地下鐵（地底）', reading: 'した / か', romaji: 'shita / ka', hint: 'A marker hanging DOWN beneath the ceiling line.', example: { jp: '地下鉄', kana: 'ちかてつ', romaji: 'chikatetsu', en: 'Subway (underground rail)' } },
    { id: 'k-naka', char: '中', category: 'signs', meaning: 'Middle / Inside / Central', yue: '中間／中央口（主出口）', reading: 'なか / ちゅう', romaji: 'naka / chū', hint: 'A vertical arrow slicing straight through the center of a box.', example: { jp: '中央口', kana: 'ちゅうおうぐち', romaji: 'chūōguchi', en: 'Central Exit' } },
    { id: 'k-to', char: '止', category: 'signs', meaning: 'Stop', yue: '停車／禁止（止まれ＝停步）', reading: 'と / し', romaji: 'to / shi', hint: 'A footprint stopping flat on the road.', example: { jp: '止まれ', kana: 'とまれ', romaji: 'tomare', en: 'STOP (road sign)' } },
    { id: 'k-kin', char: '禁', category: 'signs', meaning: 'Forbidden / Prohibited', yue: '禁止（禁煙＝唔准食煙，讀音似粵語）', reading: 'きん', romaji: 'kin', hint: 'Two trees over an altar — sacred "Do Not Enter" sign.', example: { jp: '禁煙', kana: 'きんえん', romaji: 'kin\'en', en: 'No Smoking' } },
    { id: 'k-shin', char: '新', category: 'signs', meaning: 'New', yue: '新（新幹線＝子彈火車，讀音似粵語）', reading: 'しん / あたら', romaji: 'shin / atara', hint: 'Standing tree + axe cutting fresh new wood.', example: { jp: '新幹線', kana: 'しんかんせん', romaji: 'Shinkansen', en: 'Bullet Train' } },
    { id: 'k-den', char: '電', category: 'signs', meaning: 'Electricity / Electric', yue: '電（電車＝火車／地鐵，讀音似粵語）', reading: 'でん', romaji: 'den', hint: 'Rain clouds above + a lightning bolt trailing below.', example: { jp: '電車', kana: 'でんしゃ', romaji: 'densha', en: 'Train' } },
    { id: 'k-hito', char: '人', category: 'signs', meaning: 'Person / People', yue: '人／成人（大人＝成人票）', reading: 'ひと / じん / にん', romaji: 'hito / jin / nin', hint: 'Two legs walking upright.', example: { jp: '大人', kana: 'おとな', romaji: 'otona', en: 'Adult (big person)' } },

    // FOOD & MENUS (18)
    { id: 'k-mizu', char: '水', category: 'food', meaning: 'Water', yue: '水（お水＝飲用水）', reading: 'みず / すい', romaji: 'mizu / sui', hint: 'A flowing river in the middle with splashes on both sides.', example: { jp: 'お水', kana: 'おみず', romaji: 'omizu', en: 'Drinking water' } },
    { id: 'k-cha', char: '茶', category: 'food', meaning: 'Tea', yue: '茶（讀音「cha」直頭同粵語一樣！）', reading: 'ちゃ', romaji: 'cha', hint: 'Leaves under a roof — dried tea leaves.', example: { jp: 'お茶', kana: 'おちゃ', romaji: 'ocha', en: 'Green tea' } },
    { id: 'k-sake', char: '酒', category: 'food', meaning: 'Alcohol / Sake', yue: '酒（お酒＝各式酒精飲品）', reading: 'さけ / しゅ', romaji: 'sake / shu', hint: 'Water drops on the left + a fermentation jar on the right.', example: { jp: 'お酒', kana: 'おさけ', romaji: 'osake', en: 'Alcoholic drinks' } },
    { id: 'k-niku', char: '肉', category: 'food', meaning: 'Meat', yue: '肉（焼肉＝日式燒肉）', reading: 'にく', romaji: 'niku', hint: 'Slices of meat hanging inside a butcher frame.', example: { jp: '焼肉', kana: 'やきにく', romaji: 'yakiniku', en: 'Grilled BBQ meat' } },
    { id: 'k-sakana', char: '魚', category: 'food', meaning: 'Fish', yue: '魚（焼き魚＝燒魚）', reading: 'さかな / ぎょ', romaji: 'sakana / gyo', hint: 'Fish head, scaled body, and four tail fins at the bottom.', example: { jp: '焼き魚', kana: 'やきざかな', romaji: 'yakizakana', en: 'Grilled fish' } },
    { id: 'k-ushi', char: '牛', category: 'food', meaning: 'Beef / Cow', yue: '牛／牛肉（牛丼＝牛肉飯）', reading: 'うし / ぎゅう', romaji: 'ushi / gyū', hint: 'A cow head with one horn sticking out on top left.', example: { jp: '牛肉', kana: 'ぎゅうにく', romaji: 'gyūniku', en: 'Beef' } },
    { id: 'k-buta', char: '豚', category: 'food', meaning: 'Pork / Pig', yue: '豬肉（日文「豚」= 豬！豚カツ = 吉列豬扒）', reading: 'ぶた / とん', romaji: 'buta / ton', hint: 'Meat radical on left + plump piglet body on right.', example: { jp: '豚カツ', kana: 'とんかつ', romaji: 'tonkatsu', en: 'Breaded pork cutlet' } },
    { id: 'k-tori', char: '鳥', category: 'food', meaning: 'Chicken / Bird', yue: '雞肉／鳥（焼き鳥＝串燒雞肉）', reading: 'とり / ちょう', romaji: 'tori / chō', hint: 'A bird perched with beak, eye, feathers, and four claws.', example: { jp: '焼き鳥', kana: 'やきとり', romaji: 'yakitori', en: 'Grilled chicken skewers' } },
    { id: 'k-kara', char: '辛', category: 'food', meaning: 'Spicy / Hot', yue: '辣味（辛口＝辣／清酒乾身）', reading: 'から', romaji: 'kara', hint: 'A sharp chili needle standing upright.', example: { jp: '辛口', kana: 'からくち', romaji: 'karakuchi', en: 'Spicy (or dry sake)' } },
    { id: 'k-ama', char: '甘', category: 'food', meaning: 'Sweet', yue: '甜味／唔辣（甘口咖哩＝唔辣）', reading: 'あま', romaji: 'ama', hint: 'Something sweet resting inside a mouth.', example: { jp: '甘口', kana: 'あまくち', romaji: 'amakuchi', en: 'Mild / sweet flavor' } },
    { id: 'k-atsu', char: '熱', category: 'food', meaning: 'Hot (temperature)', yue: '熱辣辣（溫度，唔係辣）', reading: 'あつ / ねつ', romaji: 'atsu / netsu', hint: 'Four little flames burning across the bottom!', example: { jp: '熱い', kana: 'あつい', romaji: 'atsui', en: 'Hot (drink / dish)' } },
    { id: 'k-tsume', char: '冷', category: 'food', meaning: 'Cold / Iced / Chilled', yue: '凍／冷（凍飲或冷麵）', reading: 'つめ / れい', romaji: 'tsume / rei', hint: 'Two ice drops on the left chilling the frame.', example: { jp: '冷たい', kana: 'つめたい', romaji: 'tsumetai', en: 'Cold / iced' } },
    { id: 'k-men', char: '麺', category: 'food', meaning: 'Noodles', yue: '麵條（麺大盛り＝加大麵底）', reading: 'めん', romaji: 'men', hint: 'Wheat radical on the left + face/dough on right.', example: { jp: '麺大盛り', kana: 'めんおおもり', romaji: 'men ōmori', en: 'Large portion of noodles' } },
    { id: 'k-meshi', char: '飯', category: 'food', meaning: 'Cooked Rice / Meal', yue: '白飯／餐（ご飯＝白飯）', reading: 'はん / めし', romaji: 'han / meshi', hint: 'Food radical on left — every set meal has rice.', example: { jp: 'ご飯', kana: 'ごはん', romaji: 'gohan', en: 'Steamed rice / meal' } },
    { id: 'k-don', char: '丼', category: 'food', meaning: 'Rice Bowl (Donburi)', yue: '蓋飯／丼飯（一碗飯上面鋪餸）', reading: 'どん', romaji: 'don', hint: 'A deep well/bowl with a morsel dropped inside!', example: { jp: '牛丼', kana: 'ぎゅうどん', romaji: 'gyūdon', en: 'Beef rice bowl' } },
    { id: 'k-dai', char: '大', category: 'food', meaning: 'Large / Big', yue: '大／大份（大盛り＝加飯／加麵）', reading: 'おお / だい', romaji: 'ō / dai', hint: 'A person stretching arms wide to show "BIG".', example: { jp: '大盛り', kana: 'おおもり', romaji: 'ōmori', en: 'Large size / extra portion' } },
    { id: 'k-sho', char: '小', category: 'food', meaning: 'Small', yue: '細份（小盛り＝少飯）', reading: 'ちい / しょう', romaji: 'chii / shō', hint: 'A small pinched piece flanked by tiny dots.', example: { jp: '小盛り', kana: 'こもり', romaji: 'komori', en: 'Small size' } },
    { id: 'k-yasu', char: '安', category: 'food', meaning: 'Cheap / Inexpensive / Safe', yue: '抵買／平（注意：日文「安」= 平靚正，唔係貴！）', reading: 'やす / あん', romaji: 'yasu / an', hint: 'A roof keeping things calm and affordable.', example: { jp: '安い', kana: 'やすい', romaji: 'yasui', en: 'Good value / cheap' } },

    // DOORS, MONEY & PRACTICAL SIGNS (18)
    { id: 'k-en', char: '円', category: 'practical', meaning: 'Yen (Currency)', yue: '日圓（即係「圓」簡寫，銀碼必睇）', reading: 'えん', romaji: 'en', hint: 'A tidy window frame holding a coin.', example: { jp: '五百円', kana: 'ごひゃくえん', romaji: 'gohyaku-en', en: '500 yen' } },
    { id: 'k-taka', char: '高', category: 'practical', meaning: 'Expensive / Tall / High', yue: '貴／高（高い＝貴）', reading: 'たか / こう', romaji: 'taka / kō', hint: 'A tall multi-story pagoda tower.', example: { jp: '高い', kana: 'たかい', romaji: 'takai', en: 'Expensive / tall' } },
    { id: 'k-mu', char: '無', category: 'practical', meaning: 'None / Free / Without', yue: '冇／免費（無料＝唔使錢！超常用）', reading: 'む / な', romaji: 'mu / na', hint: 'Look for 無料 (Free!) on Wi-Fi or museum signs.', example: { jp: '無料', kana: 'むりょう', romaji: 'muryō', en: 'Free (no fee)' } },
    { id: 'k-yu', char: '有', category: 'practical', meaning: 'Available / Paid / Exists', yue: '有／收費（有料＝要俾錢）', reading: 'ゆう / あ', romaji: 'yū / a', hint: 'Paired with 料 as 有料 ("fee required").', example: { jp: '有料', kana: 'ゆうりょう', romaji: 'yūryō', en: 'Paid / Fee required' } },
    { id: 'k-ryo', char: '料', category: 'practical', meaning: 'Fee / Charge / Ingredient', yue: '費用／收費（入場料＝門票費）', reading: 'りょう', romaji: 'ryō', hint: 'Rice grains measured out by a ladle.', example: { jp: '入場料', kana: 'にゅうじょうりょう', romaji: 'nyūjōryō', en: 'Admission fee' } },
    { id: 'k-otoko', char: '男', category: 'practical', meaning: 'Men (Restroom)', yue: '男廁（通常藍色牌）', reading: 'おとこ / だん', romaji: 'otoko / dan', hint: 'Rice field (田) over strength (力). Usually blue at restrooms.', example: { jp: '男性', kana: 'だんせい', romaji: 'dansei', en: 'Men\'s restroom' } },
    { id: 'k-onna', char: '女', category: 'practical', meaning: 'Women (Restroom)', yue: '女廁（通常紅色牌）', reading: 'おんな / じょ', romaji: 'onna / jo', hint: 'Graceful kneeling silhouette. Usually red at restrooms.', example: { jp: '女性', kana: 'じょせい', romaji: 'josei', en: 'Women\'s restroom' } },
    { id: 'k-osu', char: '押', category: 'practical', meaning: 'Push (Door / Button)', yue: '推門（注意：日文「押」= 推，唔係「撳」！）', reading: 'お', romaji: 'o', hint: 'Hand radical on the left pushing flat against a panel.', example: { jp: '押す', kana: 'おす', romaji: 'osu', en: 'Push' } },
    { id: 'k-hiku', char: '引', category: 'practical', meaning: 'Pull (Door)', yue: '拉門', reading: 'ひ', romaji: 'hi', hint: 'A bow being pulled taut with a vertical string.', example: { jp: '引く', kana: 'ひく', romaji: 'hiku', en: 'Pull' } },
    { id: 'k-aku', char: '開', category: 'practical', meaning: 'Open (Door / Shop)', yue: '開／開門（升降機開門掣）', reading: 'あ / ひら / かい', romaji: 'a / hira / kai', hint: 'Two hands pushing open double gate doors (門).', example: { jp: '開く', kana: 'ひらく', romaji: 'hiraku', en: 'Open (elevator button)' } },
    { id: 'k-shi', char: '閉', category: 'practical', meaning: 'Close / Shut', yue: '閂／關門（升降機關門掣）', reading: 'し / へい', romaji: 'shi / hei', hint: 'Double gate doors (門) latched shut with a bolt.', example: { jp: '閉まる', kana: 'しまる', romaji: 'shimaru', en: 'Close (elevator button)' } },
    { id: 'k-yasumi', char: '休', category: 'practical', meaning: 'Closed / Holiday / Rest', yue: '休息／例休唔開門（定休日＝固定休息日）', reading: 'やす / きゅう', romaji: 'yasu / kyū', hint: 'A person (亻) resting beside a shade tree (木).', example: { jp: '定休日', kana: 'ていきゅうび', romaji: 'teikyūbi', en: 'Regular closed day' } },
    { id: 'k-ei', char: '営', category: 'practical', meaning: 'Operate / In Business', yue: '營業中（見到「営業中」即係開緊門！）', reading: 'えい', romaji: 'ei', hint: 'Lights glowing above a shop counter.', example: { jp: '営業中', kana: 'えいぎょうちゅう', romaji: 'eigyōchū', en: 'Open for business!' } },
    { id: 'k-gyo', char: '業', category: 'practical', meaning: 'Business / Trade', yue: '營業時間', reading: 'ぎょう', romaji: 'gyō', hint: 'Seen together with 営 as 営業中 (Open Now).', example: { jp: '営業時間', kana: 'えいぎょうじかん', romaji: 'eigyō jikan', en: 'Business hours' } },
    { id: 'k-ji', char: '時', category: 'practical', meaning: 'Hour / O\'Clock / Time', yue: '幾點／小時（何時＝幾點）', reading: 'じ / とき', romaji: 'ji / toki', hint: 'Sun (日) measuring out temple bell hours.', example: { jp: '何時', kana: 'なんじ', romaji: 'nanji', en: 'What time?' } },
    { id: 'k-fun', char: '分', category: 'practical', meaning: 'Minute / Part / Understand', yue: '分鐘（五分＝5 分鐘）', reading: 'ふん / ぷん / わ', romaji: 'fun / pun / wa', hint: 'A knife dividing an hour into smaller minutes.', example: { jp: '五分', kana: 'ごふん', romaji: 'gofun', en: '5 minutes' } },
    { id: 'k-byo', char: '病', category: 'practical', meaning: 'Illness / Hospital', yue: '醫院（病院＝醫院／診所）', reading: 'びょう', romaji: 'byō', hint: 'Sickness shelter radical wrapping around inside.', example: { jp: '病院', kana: 'びょういん', romaji: 'byōin', en: 'Hospital' } },
    { id: 'k-kusuri', char: '薬', category: 'practical', meaning: 'Medicine / Pharmacy', yue: '藥／藥房（薬局＝藥房，松本清等）', reading: 'くすり / やく', romaji: 'kusuri / yaku', hint: 'Healing grass herbs over "comfort/pleasure" (楽).', example: { jp: '薬局', kana: 'やっきょく', romaji: 'yakkyoku', en: 'Pharmacy' } }
  ];

  const ROLEPLAYS = [
    {
      id: 'ramen',
      title: 'Ramen Shop',
      subtitle: 'Seating, ordering & bill',
      location: 'Shinjuku Ramen Counter',
      turns: [
        {
          staffJp: 'いらっしゃいませ！何名様ですか？',
          staffRomaji: 'Irasshaimase! Nanmei-sama desu ka?',
          staffEn: 'Welcome! How many people in your party?',
          staffYue: '歡迎光臨！請問幾多位？',
          choices: [
            { jp: '二人です。', romaji: 'Futari desu.', en: 'Two people.', yue: '兩位。', isCorrect: true, feedback: 'Perfect! "Futari desu" (two people) or "Hitori desu" (one person) is natural and clear.' },
            { jp: 'お会計お願いします。', romaji: 'Okaikei onegaishimasu.', en: 'Check, please.', yue: '唔該埋單。', isCorrect: false, feedback: 'Not yet — you just walked in! First tell them how many people.' },
            { jp: '駅はどこですか？', romaji: 'Eki wa doko desu ka?', en: 'Where is the station?', yue: '車站喺邊？', isCorrect: false, feedback: 'That asks for the train station instead of seating.' }
          ]
        },
        {
          staffJp: 'こちらへどうぞ。ご注文はお決まりですか？',
          staffRomaji: 'Kochira e dōzo. Gochūmon wa okimari desu ka?',
          staffEn: 'Right this way. Are you ready to order?',
          staffYue: '呢邊請。請問諗好食咩未？',
          choices: [
            { jp: 'とんこつラーメンを二つください。', romaji: 'Tonkotsu rāmen o futatsu kudasai.', en: 'Two tonkotsu ramen, please.', yue: '唔該要兩碗豬骨拉麵。', isCorrect: true, feedback: 'Spot on! Using "X o [count] kudasai" works at almost every restaurant.' },
            { jp: '袋はいりません。', romaji: 'Fukuro wa irimasen.', en: 'I don\'t need a bag.', yue: '唔使膠袋。', isCorrect: false, feedback: 'That is for convenience store checkout, not ordering a bowl of ramen.' },
            { jp: 'チェックインをお願いします。', romaji: 'Chekku in o onegaishimasu.', en: 'I\'d like to check in.', yue: '我要 Check-in。', isCorrect: false, feedback: 'Save check-in for your hotel desk!' }
          ]
        },
        {
          staffJp: 'はい、かしこまりました。お水はセルフサービスです。',
          staffRomaji: 'Hai, kashikomarimashita. Omizu wa serufu sābisu desu.',
          staffEn: 'Understood. Water is self-service.',
          staffYue: '好嘅明白。飲水要自助斟㗎。',
          choices: [
            { jp: '分かりました。ありがとうございます。', romaji: 'Wakarimashita. Arigatō gozaimasu.', en: 'Got it. Thank you.', yue: '明白，唔該晒。', isCorrect: true, feedback: 'Great natural response! Many ramen shops have water pitchers on the counter.' },
            { jp: '千円札だけですか？', romaji: 'Sen\'ensatsu dake desu ka?', en: 'Only 1,000-yen bills?', yue: '只收一千円紙幣？', isCorrect: false, feedback: 'They were telling you where the water is, not asking about cash.' },
            { jp: '禁煙ですか？', romaji: 'Kin\'en desu ka?', en: 'Is it non-smoking?', yue: '係咪非吸煙區？', isCorrect: false, feedback: 'That asks about smoking rules rather than acknowledging self-service water.' }
          ]
        },
        {
          staffJp: 'お待たせしました！ごゆっくりどうぞ。',
          staffRomaji: 'Omatase shimashita! Goyukkuri dōzo.',
          staffEn: 'Sorry for the wait! Please enjoy your meal.',
          staffYue: '唔好意思久等喇！請慢慢享用。',
          choices: [
            { jp: 'いただきます！おいしいです！', romaji: 'Itadakimasu! Oishii desu!', en: 'Thank you for the food! Delicious!', yue: '我開動喇！好好味！', isCorrect: true, feedback: 'Scenario complete! And when you leave, say "Gochisōsama deshita!"' },
            { jp: '終電は何時ですか？', romaji: 'Shūden wa nanji desu ka?', en: 'When is the last train?', yue: '尾班車幾點？', isCorrect: false, feedback: 'Wait until after dinner to check train times!' },
            { jp: '試着してもいいですか？', romaji: 'Shichaku shite mo ii desu ka?', en: 'May I try this on?', yue: '可唔可以試身？', isCorrect: false, feedback: 'Haha — you definitely don\'t try on ramen!' }
          ]
        }
      ]
    },
    {
      id: 'konbini',
      title: 'Konbini Checkout',
      subtitle: 'Heating, bag & IC card',
      location: '7-Eleven / Lawson Register',
      turns: [
        {
          staffJp: 'お弁当は温めますか？',
          staffRomaji: 'Obentō wa atatamemasu ka?',
          staffEn: 'Would you like your bento box heated up?',
          staffYue: '便當要唔要幫你叮熱？',
          choices: [
            { jp: 'はい、お願いします。', romaji: 'Hai, onegaishimasu.', en: 'Yes, please.', yue: '要呀，唔該。', isCorrect: true, feedback: 'Quick and polite! If you don\'t want it heated, say "Daijōbu desu".' },
            { jp: '二人です。', romaji: 'Futari desu.', en: 'Two people.', yue: '兩位。', isCorrect: false, feedback: 'They asked if you want your bento microwaved, not party size.' },
            { jp: '北口はどこですか？', romaji: 'Kitaguchi wa doko desu ka?', en: 'Where is the North Exit?', yue: '北口喺邊？', isCorrect: false, feedback: 'They are asking about heating your meal.' }
          ]
        },
        {
          staffJp: 'レジ袋はご利用ですか？',
          staffRomaji: 'Rejibukuro wa goriyō desu ka?',
          staffEn: 'Would you like a shopping bag?',
          staffYue: '請問要唔要膠袋？',
          choices: [
            { jp: 'いいえ、大丈夫です。', romaji: 'Iie, daijōbu desu.', en: 'No, I\'m fine (no bag needed).', yue: '唔使喇，冇問題。', isCorrect: true, feedback: 'Natural! "Daijōbu desu" is the smoothest polite way to decline a bag.' },
            { jp: 'お会計お願いします。', romaji: 'Okaikei onegaishimasu.', en: 'Check, please.', yue: '唔該埋單。', isCorrect: false, feedback: 'You are already at the register — answer about the bag.' },
            { jp: 'チェックアウトをお願いします。', romaji: 'Chekku auto o onegaishimasu.', en: 'Check out, please.', yue: '我要退房。', isCorrect: false, feedback: 'That\'s for hotels, not convenience store registers.' }
          ]
        },
        {
          staffJp: 'お箸はお付けしますか？',
          staffRomaji: 'Ohashi wa otsuke shimasu ka?',
          staffEn: 'Do you need chopsticks?',
          staffYue: '要唔要俾筷子你？',
          choices: [
            { jp: 'はい、一つお願いします。', romaji: 'Hai, hitotsu onegaishimasu.', en: 'Yes, one pair please.', yue: '好，唔該俾一對。', isCorrect: true, feedback: 'Great! Telling them "hitotsu" (one) helps if you bought multiple items.' },
            { jp: 'ホテルに荷物を預けたいです。', romaji: 'Hoteru ni nimotsu o azuketai desu.', en: 'I want to store luggage at the hotel.', yue: '我想喺酒店寄存行李。', isCorrect: false, feedback: 'They offered chopsticks ("ohashi").' },
            { jp: '試着室はどこですか？', romaji: 'Shichakushitsu wa doko desu ka?', en: 'Where is the fitting room?', yue: '試身室喺邊？', isCorrect: false, feedback: 'Not at a convenience store!' }
          ]
        },
        {
          staffJp: '合計で680円になります。お支払い方法は？',
          staffRomaji: 'Gōkei de roppyaku-hachijū-en ni narimasu. Oshiharai hōhō wa?',
          staffEn: 'The total is 680 yen. How would you like to pay?',
          staffYue: '總共 680 円。請問點樣俾錢？',
          choices: [
            { jp: 'Suicaでお願いします。', romaji: 'Suika de onegaishimasu.', en: 'With Suica (IC card), please.', yue: '用 Suica 拍卡，唔該。', isCorrect: true, feedback: 'Scenario complete! Just tap your card or phone on the glowing terminal.' },
            { jp: '英語のメニューはありますか？', romaji: 'Eigo no menyū wa arimasu ka?', en: 'Do you have an English menu?', yue: '有冇英文餐牌？', isCorrect: false, feedback: 'They asked how you\'d like to pay the ¥680 total.' },
            { jp: 'おいしいです！', romaji: 'Oishii desu!', en: 'It\'s delicious!', yue: '好好味！', isCorrect: false, feedback: 'Wait until you eat the bento first!' }
          ]
        }
      ]
    },
    {
      id: 'station',
      title: 'Train Station',
      subtitle: 'Platforms, IC card & exits',
      location: 'Tokyo Station Info Booth',
      turns: [
        {
          staffJp: 'はい、どうなさいましたか？',
          staffRomaji: 'Hai, dō nasaimashita ka?',
          staffEn: 'Yes, how can I help you?',
          staffYue: '請問有咩可以幫到你？',
          choices: [
            { jp: 'すみません、渋谷行きの電車は何番線ですか？', romaji: 'Sumimasen, Shibuya-iki no densha wa nanbansen desu ka?', en: 'Excuse me, which platform is the train to Shibuya?', yue: '唔好意思，去澀谷嘅車喺幾號月台？', isCorrect: true, feedback: 'Crystal clear! "[Destination]-iki no densha wa nanbansen desu ka?" works at every station.' },
            { jp: 'ラーメンをください。', romaji: 'Rāmen o kudasai.', en: 'Ramen, please.', yue: '我要拉麵。', isCorrect: false, feedback: 'Ask the station attendant about your train or platform instead.' },
            { jp: '温めてください。', romaji: 'Atatamete kudasai.', en: 'Heat it up, please.', yue: '幫我叮熱佢。', isCorrect: false, feedback: 'That\'s for konbini food, not station info!' }
          ]
        },
        {
          staffJp: '山手線の3番線ですよ。あちらのエスカレーターで上がってください。',
          staffRomaji: 'Yamanote-sen no sanbansen desu yo. Achira no esukarētā de agatte kudasai.',
          staffEn: 'It\'s Yamanote Line, Platform 3. Please go up that escalator over there.',
          staffYue: '係山手線 3 號月台呀。由嗰邊條扶手電梯上去就係。',
          choices: [
            { jp: 'ありがとうございます。乗り換えは必要ですか？', romaji: 'Arigatō gozaimasu. Norikae wa hitsuyō desu ka?', en: 'Thank you. Do I need to transfer?', yue: '唔該晒。請問洗唔洗轉車？', isCorrect: true, feedback: 'Smart follow-up! Confirming transfers ("norikae") saves you from missed stops.' },
            { jp: 'いいえ、袋はいりません。', romaji: 'Iie, fukuro wa irimasen.', en: 'No, I don\'t need a bag.', yue: '唔使膠袋。', isCorrect: false, feedback: 'They just gave you Platform 3 directions.' },
            { jp: '別々にお願いします。', romaji: 'Betsubetsu ni onegaishimasu.', en: 'Separate checks, please.', yue: '唔該分開計。', isCorrect: false, feedback: 'No restaurant bill here.' }
          ]
        },
        {
          staffJp: '乗り換えなしで行けますよ。ICカードはお持ちですか？',
          staffRomaji: 'Norikae nashi de ikemasu yo. Aishī kādo wa omochi desu ka?',
          staffEn: 'You can go directly with no transfers. Do you have an IC card?',
          staffYue: '唔使轉車直達㗎。你有冇 IC 卡（Suica 等）？',
          choices: [
            { jp: 'はい、チャージしたいですが、どこですか？', romaji: 'Hai, chāji shitai desu ga, doko desu ka?', en: 'Yes, I want to top it up—where is the machine?', yue: '有呀，我想增值，部機喺邊？', isCorrect: true, feedback: 'Great! Look for the pink or green IC Charge kiosks near the ticket gates.' },
            { jp: 'アレルギーがあります。', romaji: 'Arerugī ga arimasu.', en: 'I have an allergy.', yue: '我有食物敏感。', isCorrect: false, feedback: 'They asked if you have an IC card (Suica/Pasmo).' },
            { jp: 'お箸をお願いします。', romaji: 'Ohashi o onegaishimasu.', en: 'Chopsticks, please.', yue: '唔該俾筷子。', isCorrect: false, feedback: 'Focus on the IC transit card question!' }
          ]
        },
        {
          staffJp: 'あそこの緑の券売機でチャージできます。気をつけて！',
          staffRomaji: 'Asoko no midori no kenbaiki de chāji dekimasu. Ki o tsukete!',
          staffEn: 'You can top up at the green ticket machine over there. Have a safe trip!',
          staffYue: '喺嗰部綠色售票機就可以增值㗎喇。小心行！',
          choices: [
            { jp: '助かりました！ありがとうございます。', romaji: 'Tasukarimashita! Arigatō gozaimasu.', en: 'You saved me! Thank you very much.', yue: '幫大忙呀！唔該晒！', isCorrect: true, feedback: 'Scenario complete! "Tasukarimashita" is a warm, natural way to thank someone who helped.' },
            { jp: '見ているだけです。', romaji: 'Mite iru dake desu.', en: 'I\'m just looking.', yue: '我睇下先。', isCorrect: false, feedback: 'Thank them before heading to the green ticket machine.' },
            { jp: 'ごちそうさまでした。', romaji: 'Gochisōsama deshita.', en: 'Thanks for the meal.', yue: '多謝款待。', isCorrect: false, feedback: 'Save "Gochisōsama" for after eating!' }
          ]
        }
      ]
    },
    {
      id: 'hotel',
      title: 'Hotel Check-in',
      subtitle: 'Passport, luggage & breakfast',
      location: 'Kyoto Boutique Hotel',
      turns: [
        {
          staffJp: 'いらっしゃいませ。ご宿泊のお客様ですか？',
          staffRomaji: 'Irasshaimase. Goshukuhaku no okyakusama desu ka?',
          staffEn: 'Welcome. Are you checking in as a guest today?',
          staffYue: '歡迎光臨。請問係今日入住嘅住客嗎？',
          choices: [
            { jp: 'はい、予約しています。チェックインをお願いします。', romaji: 'Hai, yoyaku shite imasu. Chekku in o onegaishimasu.', en: 'Yes, I have a reservation. Check-in, please.', yue: '係呀，我有訂房。唔該 Check-in。', isCorrect: true, feedback: 'Smooth and polite! Have your passport handy next.' },
            { jp: '辛くないですか？', romaji: 'Karakunai desu ka?', en: 'Is it not spicy?', yue: '辣唔辣㗎？', isCorrect: false, feedback: 'You\'re at the hotel front desk, not a curry shop!' },
            { jp: '何番線ですか？', romaji: 'Nanbansen desu ka?', en: 'Which platform is it?', yue: '幾號月台？', isCorrect: false, feedback: 'Confirm your reservation and check-in first.' }
          ]
        },
        {
          staffJp: '恐れ入りますが、パスポートを拝見できますか？',
          staffRomaji: 'Osoreirimasu ga, pasupōto o haiken dekimasu ka?',
          staffEn: 'Excuse me, may I see your passport?',
          staffYue: '唔好意思，可唔可以睇下你本護照？',
          choices: [
            { jp: 'はい、どうぞ。禁煙の部屋ですよね？', romaji: 'Hai, dōzo. Kin\'en no heya desu yo ne?', en: 'Here you go. It\'s a non-smoking room, right?', yue: '好，呢度。係非吸煙房啱唔啱？', isCorrect: true, feedback: 'Nice! Always good to double-check "Kin\'en" (non-smoking) when checking in.' },
            { jp: 'いいえ、分かりません。', romaji: 'Iie, wakarimasen.', en: 'No, I don\'t understand.', yue: '唔係，我唔明。', isCorrect: false, feedback: 'They politely asked for your "pasupōto" (passport).' },
            { jp: '持ち帰りできますか？', romaji: 'Mochikaeri dekimasu ka?', en: 'Can I take it to go?', yue: '可唔可以外賣？', isCorrect: false, feedback: 'You can\'t take a hotel room for takeout!' }
          ]
        },
        {
          staffJp: 'はい、禁煙のお部屋です。朝食は7時から9時半までです。',
          staffRomaji: 'Hai, kin\'en no oheya desu. Chōshoku wa shichiji kara kujihan made desu.',
          staffEn: 'Yes, it\'s non-smoking. Breakfast is from 7:00 to 9:30.',
          staffYue: '係呀，係非吸煙房。早餐時間係 7 點至 9 點半。',
          choices: [
            { jp: 'ありがとうございます。Wi-Fiのパスワードは何ですか？', romaji: 'Arigatō gozaimasu. Waifai no pasuwādo wa nan desu ka?', en: 'Thank you. What is the Wi-Fi password?', yue: '唔該晒。請問 Wi-Fi 密碼係咩？', isCorrect: true, feedback: 'Very practical question to ask right at check-in!' },
            { jp: '財布をなくしました。', romaji: 'Saifu o nakushimashita.', en: 'I lost my wallet.', yue: '我唔見咗銀包。', isCorrect: false, feedback: 'Only say this if you actually lost your wallet!' },
            { jp: 'ここで降ります。', romaji: 'Koko de orimasu.', en: 'I\'ll get off here.', yue: '我喺度落車。', isCorrect: false, feedback: 'That\'s for stepping out of a taxi.' }
          ]
        },
        {
          staffJp: 'カードキーのケースに書いてあります。ごゆっくりお休みください。',
          staffRomaji: 'Kādo kī no kēsu ni kaite arimasu. Goyukkuri oyasumi kudasai.',
          staffEn: 'It\'s written on your key card sleeve. Please rest comfortably.',
          staffYue: '寫咗喺房卡套上面。祝你住得舒適！',
          choices: [
            { jp: 'ありがとうございます。荷物を部屋に運んでもいいですか？', romaji: 'Arigatō gozaimasu. Nimotsu o heya ni hakonde mo ii desu ka?', en: 'Thank you. May I take my bags up to the room now?', yue: '唔該晒。我可以搬行李上房未？', isCorrect: true, feedback: 'Scenario complete! Enjoy your stay in Kyoto.' },
            { jp: '生ビールをください。', romaji: 'Nama bīru o kudasai.', en: 'A draft beer, please.', yue: '唔該俾杯生啤。', isCorrect: false, feedback: 'Save the draft beer for dinner!' },
            { jp: '免税できますか？', romaji: 'Menzei dekimasu ka?', en: 'Is tax-free available?', yue: '有冇免稅？', isCorrect: false, feedback: 'Hotel rooms are not tax-free.' }
          ]
        }
      ]
    },
    {
      id: 'cafe',
      title: 'Café & Takeout',
      subtitle: 'Hot vs iced & eat-in vs to-go',
      location: 'Neighborhood Kissaten / Café',
      turns: [
        {
          staffJp: 'こんにちは！ご注文をお伺いします。',
          staffRomaji: 'Konnichiwa! Gochūmon o oukagai shimasu.',
          staffEn: 'Hello! What can I get for you today?',
          staffYue: '你好！請問想飲咩食咩？',
          choices: [
            { jp: 'アイスコーヒーを一つください。', romaji: 'Aisu kōhī o hitotsu kudasai.', en: 'One iced coffee, please.', yue: '唔該要一杯凍咖啡。', isCorrect: true, feedback: 'Clear and easy! Use "Hotto kōhī" if you prefer hot.' },
            { jp: '薬局はどこですか？', romaji: 'Yakkyoku wa doko desu ka?', en: 'Where is the pharmacy?', yue: '藥房喺邊？', isCorrect: false, feedback: 'Order your drink at the café counter first.' },
            { jp: '荷物を預かってもらえますか？', romaji: 'Nimotsu o azukatte moraemasu ka?', en: 'Can you hold my luggage?', yue: '可唔可以寄存行李？', isCorrect: false, feedback: 'Cafés generally don\'t hold suitcases like hotels do.' }
          ]
        },
        {
          staffJp: '店内でお召し上がりですか？お持ち帰りですか？',
          staffRomaji: 'Tennai de omeshiagari desu ka? Omochikaeri desu ka?',
          staffEn: 'Is that for here (dine-in) or to go?',
          staffYue: '請問堂食定外賣？',
          choices: [
            { jp: 'ここで飲みます。', romaji: 'Koko de nomimasu.', en: 'I\'ll drink it here (dine-in).', yue: '堂食（喺度飲）。', isCorrect: true, feedback: 'Spot on! Or say "Mochikaeri de" (Takeout) if you\'re walking out.' },
            { jp: '見ているだけです。', romaji: 'Mite iru dake desu.', en: 'I\'m just looking.', yue: '我睇下先。', isCorrect: false, feedback: 'You already ordered coffee — let them know here or to-go.' },
            { jp: '左に曲がってください。', romaji: 'Hidari ni magatte kudasai.', en: 'Please turn left.', yue: '唔該轉左。', isCorrect: false, feedback: 'That\'s a taxi direction.' }
          ]
        },
        {
          staffJp: 'かしこまりました。520円です。',
          staffRomaji: 'Kashikomarimashita. Gohyaku-nijū-en desu.',
          staffEn: 'Certainly. That is 520 yen.',
          staffYue: '好嘅，一共 520 円。',
          choices: [
            { jp: 'クレジットカードは使えますか？', romaji: 'Kurejitto kādo wa tsukaemasu ka?', en: 'Can I use a credit card?', yue: '可唔可以碌信用卡？', isCorrect: true, feedback: 'Smart check—smaller retro cafés in Japan are sometimes cash-only.' },
            { jp: '終電は何時ですか？', romaji: 'Shūden wa nanji desu ka?', en: 'When is the last train?', yue: '尾班車幾點？', isCorrect: false, feedback: 'Focus on paying the ¥520 bill first.' },
            { jp: '肉は食べられません。', romaji: 'Niku wa taberaremasen.', en: 'I can\'t eat meat.', yue: '我唔食肉。', isCorrect: false, feedback: 'Only coffee was ordered!' }
          ]
        },
        {
          staffJp: 'はい、使えますよ！レシートはいかがですか？',
          staffRomaji: 'Hai, tsukaemasu yo! Reshīto wa ikaga desu ka?',
          staffEn: 'Yes, cards are fine! Would you like a receipt?',
          staffYue: '收呀，可以碌卡！要唔要單據？',
          choices: [
            { jp: 'お願いします。ありがとうございます！', romaji: 'Onegaishimasu. Arigatō gozaimasu!', en: 'Yes please. Thank you!', yue: '要呀唔該，多謝！', isCorrect: true, feedback: 'Scenario complete! You just ordered, chose dine-in, and paid smoothly.' },
            { jp: 'トイレはどこですか？', romaji: 'Toire wa doko desu ka?', en: 'Where is the restroom?', yue: '洗手間喺邊？', isCorrect: false, feedback: 'Answer about the receipt first, then ask for the restroom.' },
            { jp: '自由席ですか？', romaji: 'Jiyūseki desu ka?', en: 'Is it non-reserved seating?', yue: '係咪自由席？', isCorrect: false, feedback: 'That\'s for Shinkansen bullet trains!' }
          ]
        }
      ]
    }
  ];

  const KANA_ROW_LESSONS = {
    a: {
      id: 'a',
      rows: ['a'],
      title: 'The Vowels',
      formula: 'The 5 pure Japanese vowels: a · i · u · e · o — every single sound in Japanese uses one of these 5 endings.',
      tip: 'Say them crisp and short ("ah · ee · oo · eh · oh"). Unlike English, vowels never glide or stretch unless doubled.',
      yueTip: '粵語速記：5 個母音好接近廣東話短音「啊・衣・烏・誒・柯」，由漢字「安以宇衣於」草書變出嚟，嘴型唔好郁，短促有力就準！',
      hiraganaWords: [
        { jp: 'あさ', romaji: 'asa', en: 'morning', yue: '朝早' },
        { jp: 'いいえ', romaji: 'iie', en: 'no', yue: '唔係' },
        { jp: 'うどん', romaji: 'udon', en: 'udon noodles', yue: '烏冬' },
        { jp: 'えき', romaji: 'eki', en: 'train station', yue: '車站（驛）' },
        { jp: 'おちゃ', romaji: 'ocha', en: 'green tea', yue: '綠茶（讀音似粵語！）' }
      ],
      katakanaWords: [
        { jp: 'アイス', romaji: 'aisu', en: 'iced / ice cream', yue: '凍飲／雪糕' },
        { jp: 'エレベーター', romaji: 'erebētā', en: 'elevator', yue: '升降機／𨋢' },
        { jp: 'オレンジ', romaji: 'orenji', en: 'orange', yue: '橙' }
      ]
    },
    ka: {
      id: 'ka',
      rows: ['ka'],
      title: 'The Ka-Row',
      formula: 'Consonant "k" + the 5 pure vowels (a, i, u, e, o) → ka · ki · ku · ke · ko',
      tip: 'Keep vowels short ("kah · kee · koo · keh · koh"). Say け as short "keh" (like kept), never English "kay". Remember く looks like a cuckoo beak!',
      yueTip: '粵語速記：由「加幾久計己」五個漢字簡化而成（睇「か／カ」仲見到個「力」字！）。留意 け 讀短音「ke」（唔好讀成 kay），記住 五個音係「卡・奇・咕・ke・哥」。',
      hiraganaWords: [
        { jp: 'かさ', romaji: 'kasa', en: 'umbrella', yue: '雨遮' },
        { jp: 'きっぷ', romaji: 'kippu', en: 'train ticket', yue: '車票' },
        { jp: 'くち', romaji: 'kuchi', en: 'mouth / exit', yue: '出口／口' },
        { jp: 'これ', romaji: 'kore', en: 'this one', yue: '呢個' },
        { jp: 'ください', romaji: 'kudasai', en: 'please give me', yue: '唔該俾我' }
      ],
      katakanaWords: [
        { jp: 'カフェ', romaji: 'kafe', en: 'café', yue: 'Café 咖啡店' },
        { jp: 'ケーキ', romaji: 'kēki', en: 'cake', yue: '蛋糕' },
        { jp: 'コーヒー', romaji: 'kōhī', en: 'coffee', yue: '咖啡' },
        { jp: 'クレジットカード', romaji: 'kurejitto kādo', en: 'credit card', yue: '信用卡' }
      ]
    },
    sa: {
      id: 'sa',
      rows: ['sa'],
      title: 'The Sa-Row',
      formula: 'Consonant "s" + the 5 vowels → sa · shi · su · se · so (note: "si" becomes "shi")',
      tip: 'There is no "si" sound in Japanese — し / シ is pronounced "shi" (like "she"). In Katakana, シ smiles UP from bottom-left while ツ falls DOWN from top.',
      yueTip: '粵語速記：由「左之寸世曾」演變。注意冇「si」音，し/シ 讀似「詩」(shi)！睇片假名 シ 兩點企直、由下往上挑（似微笑）；ツ 兩點橫排、由上往下滴。',
      hiraganaWords: [
        { jp: 'すし', romaji: 'sushi', en: 'sushi', yue: '壽司' },
        { jp: 'そば', romaji: 'soba', en: 'soba noodles', yue: '蕎麥麵' },
        { jp: 'せき', romaji: 'seki', en: 'seat', yue: '座位' },
        { jp: 'しお', romaji: 'shio', en: 'salt', yue: '鹽' }
      ],
      katakanaWords: [
        { jp: 'サラダ', romaji: 'sarada', en: 'salad', yue: '沙律' },
        { jp: 'シャワー', romaji: 'shawā', en: 'shower', yue: '花灑沖涼' },
        { jp: 'スープ', romaji: 'sūpu', en: 'soup', yue: '湯' },
        { jp: 'セット', romaji: 'setto', en: 'combo set', yue: '套餐' }
      ]
    },
    ta: {
      id: 'ta',
      rows: ['ta'],
      title: 'The Ta-Row',
      formula: 'Consonant "t" + the 5 vowels → ta · chi · tsu · te · to (two sound shifts: "chi" & "tsu")',
      tip: 'Watch the two irregular sounds: ち is "chi" (cheese) and つ is "tsu" (tsunami — touch your tongue behind top teeth and release with "s").',
      yueTip: '粵語速記：由「太知川天止」演變（チ 即係「千」、ツ 似「川」三劃）。兩個特別音：ち＝「知/chi」，つ＝舌尖頂上牙放出「tsu」（唔係普通话「次」咁死板）。',
      hiraganaWords: [
        { jp: 'たべもの', romaji: 'tabemono', en: 'food', yue: '食物' },
        { jp: 'ちかてつ', romaji: 'chikatetsu', en: 'subway', yue: '地下鐵' },
        { jp: 'とり', romaji: 'tori', en: 'chicken', yue: '雞肉' }
      ],
      katakanaWords: [
        { jp: 'タクシー', romaji: 'takushī', en: 'taxi', yue: '的士（粵語直譯！）' },
        { jp: 'チケット', romaji: 'chiketto', en: 'ticket', yue: '飛／門票' },
        { jp: 'テーブル', romaji: 'tēburu', en: 'table', yue: '檯' },
        { jp: 'トイレ', romaji: 'toire', en: 'restroom', yue: '廁所' }
      ]
    },
    na: {
      id: 'na',
      rows: ['na'],
      title: 'The Na-Row',
      formula: 'Consonant "n" + the 5 vowels → na · ni · nu · ne · no',
      tip: 'All five are regular "n" + vowel. Look for the tiny loop on ぬ (nu) and ね (ne) — while の (no) is one smooth spiral you will spot on street signs everywhere.',
      yueTip: '粵語速記：由「奈仁奴祢乃」演變（片假名 ニ 直接就係漢字「二」讀 ni！）。の（no）喺香港街頭同日本招牌都經常見，等於中文「的」。',
      hiraganaWords: [
        { jp: 'なまえ', romaji: 'namae', en: 'name', yue: '名' },
        { jp: 'にく', romaji: 'niku', en: 'meat', yue: '肉' },
        { jp: 'ねだん', romaji: 'nedan', en: 'price', yue: '價錢' },
        { jp: 'のみもの', romaji: 'nomimono', en: 'drinks', yue: '飲品' }
      ],
      katakanaWords: [
        { jp: 'ナイフ', romaji: 'naifu', en: 'knife', yue: '刀' },
        { jp: 'ニュース', romaji: 'nyūsu', en: 'news', yue: '新聞' },
        { jp: 'ノート', romaji: 'nōto', en: 'notebook', yue: '筆記簿' }
      ]
    },
    ha: {
      id: 'ha',
      rows: ['ha'],
      title: 'The Ha-Row',
      formula: 'Consonant "h" + the 5 vowels → ha · hi · fu · he · ho (note: "hu" softens to "fu")',
      tip: 'ふ / フ is a soft, breathy "fu" made without biting your lower lip — just blow air gently between relaxed lips. Also note は reads "wa" when used as a grammar marker!',
      yueTip: '粵語速記：由「波比不部保」演變（片假名 ハ 即漢字「八」、ヘ 同 へ 一樣！）。注意 ふ/フ 讀「fu」唔好咬下唇，雙唇放鬆輕輕吹氣；做句子主題助詞時 は 讀「wa」。',
      hiraganaWords: [
        { jp: 'はい', romaji: 'hai', en: 'yes', yue: '係' },
        { jp: 'ひだり', romaji: 'hidari', en: 'left', yue: '左邊' },
        { jp: 'ふろ', romaji: 'furo', en: 'bath', yue: '浴池／浸浴' },
        { jp: 'へや', romaji: 'heya', en: 'room', yue: '房間' }
      ],
      katakanaWords: [
        { jp: 'ハンバーガー', romaji: 'hanbāgā', en: 'hamburger', yue: '漢堡包' },
        { jp: 'フォーク', romaji: 'fōku', en: 'fork', yue: '叉' },
        { jp: 'ホテル', romaji: 'hoteru', en: 'hotel', yue: '酒店' }
      ]
    },
    ma: {
      id: 'ma',
      rows: ['ma'],
      title: 'The Ma-Row',
      formula: 'Consonant "m" + the 5 vowels → ma · mi · mu · me · mo',
      tip: 'Clean "m" sounds across the board! Don\'t mix up ま (ma, horizontal bars on top of vertical) with は/ほ (vertical on left).',
      yueTip: '粵語速記：由「末美武女毛」演變（片假名 ミ 即「三」字三劃讀 mi！）。全行都係純 m 音：「媽・咪・模・咩・摸」，超級好記！',
      hiraganaWords: [
        { jp: 'まど', romaji: 'mado', en: 'window', yue: '窗' },
        { jp: 'みず', romaji: 'mizu', en: 'water', yue: '水' },
        { jp: 'めがね', romaji: 'megane', en: 'glasses', yue: '眼鏡' },
        { jp: 'もち', romaji: 'mochi', en: 'mochi', yue: '麻糬／年糕' }
      ],
      katakanaWords: [
        { jp: 'マップ', romaji: 'mappu', en: 'map', yue: '地圖' },
        { jp: 'ミルク', romaji: 'miruku', en: 'milk', yue: '牛奶' },
        { jp: 'メニュー', romaji: 'menyū', en: 'menu', yue: '餐牌' }
      ]
    },
    ya: {
      id: 'ya',
      rows: ['ya'],
      title: 'The Ya-Row (3 Characters)',
      formula: 'Only 3 characters in modern Japanese: ya · yu · yo (no "yi" or "ye")',
      tip: 'You\'ll see ゆ everywhere at Japanese hot springs (onsen) and bathhouses — and small ゃ/ゅ/ょ combine with other rows (like おちゃ ocha).',
      yueTip: '粵語速記：得 3 個字，由「也由与」演變。去日本浸溫泉見到簾上面寫住「ゆ」，就係熱水湯池！細粒 ゃ/ゅ/ょ 會拼出「ちゃ(cha)、りょ(ryo)」等音。',
      hiraganaWords: [
        { jp: 'やすい', romaji: 'yasui', en: 'inexpensive', yue: '平（抵買）' },
        { jp: 'ゆ', romaji: 'yu', en: 'hot water / bath', yue: '熱水／溫泉池' },
        { jp: 'よやく', romaji: 'yoyaku', en: 'reservation', yue: '預約／訂位' }
      ],
      katakanaWords: [
        { jp: 'タイヤ', romaji: 'taiya', en: 'tire', yue: '車胎' },
        { jp: 'ユニクロ', romaji: 'yunikuro', en: 'Uniqlo', yue: 'Uniqlo 優衣庫' },
        { jp: 'ヨーグルト', romaji: 'yōguruto', en: 'yogurt', yue: '乳酪' }
      ]
    },
    ra: {
      id: 'ra',
      rows: ['ra'],
      title: 'The Ra-Row',
      formula: 'Japanese "r" + the 5 vowels → ra · ri · ru · re · ro',
      tip: 'Japanese "r" sits right between English "r", "l", and a quick soft "d" (like the "tt" in "butter"). Keep る (loop at bottom = "roo"by) separate from ろ (open bottom = "ro"ad).',
      yueTip: '粵語速記：由「良利留礼呂」演變（リ 似刀字旁、ロ 似「口」字）。日文 r 音唔好捲舌，好似廣東話「啦・哩・路・呢・囉」輕輕彈一下舌尖就得！',
      hiraganaWords: [
        { jp: 'らく', romaji: 'raku', en: 'comfortable', yue: '舒服輕鬆' },
        { jp: 'りょこう', romaji: 'ryokō', en: 'travel', yue: '旅行' },
        { jp: 'ろく', romaji: 'roku', en: 'six', yue: '六（6）' }
      ],
      katakanaWords: [
        { jp: 'ラーメン', romaji: 'rāmen', en: 'ramen', yue: '拉麵' },
        { jp: 'レストラン', romaji: 'resutoran', en: 'restaurant', yue: '餐廳' },
        { jp: 'ビール', romaji: 'bīru', en: 'beer', yue: '啤酒' },
        { jp: 'レジ', romaji: 'reji', en: 'cash register', yue: '收銀機／收銀台' }
      ]
    },
    wa_n: {
      id: 'wa_n',
      rows: ['wa', 'n'],
      title: 'The Wa-Row & Standalone N',
      formula: 'Final 3 basic kana: wa · wo (pronounced "o") · n',
      tip: 'を (wo) is used strictly as the object marker in sentences like これをください ("this, please") and sounds like "o". ん (n) is the only standalone consonant and adds one full beat.',
      yueTip: '粵語速記：最後 3 個字由「和遠无」演變。を 只做賓語助詞，讀「o」；ん 係鼻音「嗯」（好似廣東話入聲尾音 -n/-m，佔一拍）。小心片假名 ン 由下往上挑（同 ソ 由上往下跌相反）！',
      hiraganaWords: [
        { jp: 'わたし', romaji: 'watashi', en: 'I / me', yue: '我' },
        { jp: 'これをください', romaji: 'kore o kudasai', en: 'this one, please', yue: '唔該俾呢個我' },
        { jp: 'すみません', romaji: 'sumimasen', en: 'excuse me', yue: '唔好意思／唔該' }
      ],
      katakanaWords: [
        { jp: 'ワイン', romaji: 'wain', en: 'wine', yue: '紅白餐酒' },
        { jp: 'コンビニ', romaji: 'konbini', en: 'convenience store', yue: '便利店' },
        { jp: 'パン', romaji: 'pan', en: 'bread', yue: '麵包' }
      ]
    },
    ga: {
      id: 'ga',
      rows: ['ga'],
      title: 'Dakuten: Ka → Ga',
      formula: 'Add two tiny marks (゛ dakuten) to かきくけこ → がぎぐげご (ga · gi · gu · ge · go)',
      tip: 'Two little quote marks turn voiceless "k" into voiced "g" (always a hard "g" as in "go", never soft "j").',
      yueTip: '粵語速記：か行右上加兩點（濁音符號）就變 g 音！永遠讀硬音 g（似粵語「加・基・姑・ge・高」），睇到「ありがとう」就係咁嚟。',
      hiraganaWords: [
        { jp: 'ありがとう', romaji: 'arigatō', en: 'thank you', yue: '多謝／唔該' },
        { jp: 'えいご', romaji: 'eigo', en: 'English language', yue: '英文' },
        { jp: 'ぎゅうにゅう', romaji: 'gyūnyū', en: 'milk', yue: '鮮奶' }
      ],
      katakanaWords: [
        { jp: 'ガイド', romaji: 'gaido', en: 'guide', yue: '導遊／指南' },
        { jp: 'グルメ', romaji: 'gurume', en: 'gourmet food', yue: '美食' }
      ]
    },
    za: {
      id: 'za',
      rows: ['za'],
      title: 'Dakuten: Sa → Za',
      formula: 'Add ゛ to さしすせそ → ざじずぜぞ (za · ji · zu · ze · zo)',
      tip: 'Notice that し (shi) with dakuten becomes じ ("ji" as in "jeans"), giving us じかん (time) and オレンジ (orange).',
      yueTip: '粵語速記：さ行加兩點變 z 音，而 し(shi) 加點變 じ(ji，讀似「知/zi」)，所以「時間」寫成 じかん，「橙汁」係 オレンジ。',
      hiraganaWords: [
        { jp: 'ございます', romaji: 'gozaimasu', en: 'polite "is/thank you"', yue: '禮貌敬語後綴' },
        { jp: 'じかん', romaji: 'jikan', en: 'time / hours', yue: '時間' },
        { jp: 'ぜんぶ', romaji: 'zenbu', en: 'everything', yue: '全部' }
      ],
      katakanaWords: [
        { jp: 'オレンジ', romaji: 'orenji', en: 'orange', yue: '橙' },
        { jp: 'サイズ', romaji: 'saizu', en: 'size', yue: '碼數（Size）' }
      ]
    },
    da: {
      id: 'da',
      rows: ['da'],
      title: 'Dakuten: Ta → Da',
      formula: 'Add ゛ to たちつてと → だぢづでど (da · ji · zu · de · do)',
      tip: 'だ・で・ど are daily survival all-stars: です (desu), どこ (where?), ください (please). ぢ and づ are rare and match じ / ず in sound.',
      yueTip: '粵語速記：たちつてと 加兩點變成 だ・で・ど（似「打・爹・多」）。日日必講嘅 です (desu)、どこ (喺邊？)、ください (唔該俾我) 都靠佢哋！',
      hiraganaWords: [
        { jp: 'だいじょうぶ', romaji: 'daijōbu', en: 'it\'s okay', yue: 'OK／唔使喇' },
        { jp: 'どこ', romaji: 'doko', en: 'where?', yue: '邊度？' },
        { jp: 'うどん', romaji: 'udon', en: 'udon noodles', yue: '烏冬' }
      ],
      katakanaWords: [
        { jp: 'サラダ', romaji: 'sarada', en: 'salad', yue: '沙律' },
        { jp: 'クレジットカード', romaji: 'kurejitto kādo', en: 'credit card', yue: '信用卡' }
      ]
    },
    ba: {
      id: 'ba',
      rows: ['ba'],
      title: 'Dakuten: Ha → Ba',
      formula: 'Add ゛ to はひふへほ → ばびぶべぼ (ba · bi · bu · be · bo)',
      tip: 'Voicing the breathy "h" row turns it into a clean "b" sound — heard in そば (soba), ばんごう (number), and コンビニ (konbini).',
      yueTip: '粵語速記：は行加兩點變成「巴・比・布・be・波」(b 音)。旅行一定見到 バス (巴士)、ビール (啤酒)、コンビニ (便利店)。',
      hiraganaWords: [
        { jp: 'そば', romaji: 'soba', en: 'soba noodles', yue: '蕎麥麵' },
        { jp: 'たべもの', romaji: 'tabemono', en: 'food', yue: '食物' },
        { jp: 'ばんごう', romaji: 'bangō', en: 'number', yue: '號碼（番號）' }
      ],
      katakanaWords: [
        { jp: 'バス', romaji: 'basu', en: 'bus', yue: '巴士' },
        { jp: 'ビール', romaji: 'bīru', en: 'beer', yue: '啤酒' },
        { jp: 'コンビニ', romaji: 'konbini', en: 'convenience store', yue: '便利店' }
      ]
    },
    pa: {
      id: 'pa',
      rows: ['pa'],
      title: 'Handakuten: Ha → Pa',
      formula: 'Add a tiny circle (゜ handakuten) to はひふへほ → ぱぴぷぺぽ (pa · pi · pu · pe · po)',
      tip: 'Only the h-row takes the little circle mark (゜) to make a crisp "p" sound — super common in Katakana words like パン (bread) and パスポート (passport)!',
      yueTip: '粵語速記：得 は 行先有「小圓圈 ゜（半濁音）」，一加圈就變「怕・批・鋪・pe・坡」(p 音)！パン（麵包）、パスポート（護照）全靠個小圓圈。',
      hiraganaWords: [
        { jp: 'きっぷ', romaji: 'kippu', en: 'train ticket', yue: '車票' },
        { jp: 'いっぱい', romaji: 'ippai', en: 'full / one cup', yue: '滿／一杯' }
      ],
      katakanaWords: [
        { jp: 'パン', romaji: 'pan', en: 'bread', yue: '麵包' },
        { jp: 'パスポート', romaji: 'pasupōto', en: 'passport', yue: '護照' },
        { jp: 'マップ', romaji: 'mappu', en: 'map', yue: '地圖' }
      ]
    }
  };

  return {
    STUDY_PLAN,
    HIRAGANA,
    HIRAGANA_DAKUTEN,
    KATAKANA,
    KATAKANA_DAKUTEN,
    KANA_ROW_LESSONS,
    KANA_WORDS,
    PATTERN_TEMPLATES,
    PHRASES,
    KANJI,
    ROLEPLAYS
  };
})();
