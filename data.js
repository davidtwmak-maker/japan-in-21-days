window.TABI_DATA = (() => {
  const STUDY_PLAN = [
    {
      day: 1,
      week: 1,
      title: 'Vowels & K-Row + Essential Greetings',
      minutes: '30 min',
      summary: 'Master the 5 pure Japanese vowels (a-i-u-e-o) and the ka-row, plus the 4 politeness phrases you will say every hour in Japan.',
      tasks: [
        'Learn あいうえお and かきくけこ in the Hiragana Chart and tap each to hear its sound.',
        'Score 10/10 in the Kana Quiz on the a and ka rows.',
        'Listen to and repeat Sumimasen, Arigatō gozaimasu, Onegaishimasu, and Daijōbu desu.'
      ],
      jumpAction: { tab: 'kana', script: 'hiragana', mode: 'quiz', rows: ['a', 'ka'], label: 'Drill a & ka Rows →' }
    },
    {
      day: 2,
      week: 1,
      title: 'Hiragana S, T, N Rows + Yes / No / Please',
      minutes: '35 min',
      summary: 'Add 15 more hiragana including shi, chi, and tsu, and lock in polite requests at shops and counters.',
      tasks: [
        'Study さしすせそ, たちつてと, and なにぬねの in the Hiragana Chart.',
        'Run a Multiple Choice + Type Romaji quiz on rows a through na.',
        'Practice Hai / Iie and Kore o kudasai ("This one, please") in the Phrasebook.'
      ],
      jumpAction: { tab: 'kana', script: 'hiragana', mode: 'quiz', rows: ['sa', 'ta', 'na'], label: 'Drill s, t, n Rows →' }
    },
    {
      day: 3,
      week: 1,
      title: 'Finish All 46 Hiragana + Dakuten Sounds',
      minutes: '40 min',
      summary: 'Complete the remaining hiragana rows (ha, ma, ya, ra, wa, n) and learn how two tiny marks turn ka into ga.',
      tasks: [
        'Explore は, ま, や, ら, わ, ん in the Hiragana Chart with memory hooks.',
        'Switch to Dakuten and preview how が, ざ, だ, ば, ぱ work.',
        'Read 8 real hiragana food & greeting words in the Word Drill.'
      ],
      jumpAction: { tab: 'kana', script: 'hiragana', mode: 'words', label: 'Start Hiragana Word Drill →' }
    },
    {
      day: 4,
      week: 1,
      title: 'Katakana Part 1: Menus & Café Words',
      minutes: '35 min',
      summary: 'Katakana unlocks half of Japanese restaurant menus and café boards because foreign words are written in it.',
      tasks: [
        'Study katakana rows ア through ナ (25 characters) in the Katakana Chart.',
        'Spot the visual differences between tricky pairs like シ (shi) vs ツ (tsu).',
        'Quiz yourself on katakana rows a through na.'
      ],
      jumpAction: { tab: 'kana', script: 'katakana', mode: 'quiz', rows: ['a', 'ka', 'sa', 'ta', 'na'], label: 'Drill Katakana Part 1 →' }
    },
    {
      day: 5,
      week: 1,
      title: 'Katakana Part 2: Hotels, Trains & Shopping',
      minutes: '35 min',
      summary: 'Finish all 46 katakana characters and decode signs like ホテル (hotel), トイレ (toilet), and チケット (ticket).',
      tasks: [
        'Learn katakana rows ハ through ン in the Katakana Chart.',
        'Run the Listening quiz across full Katakana so your ear matches each shape.',
        'Practice 10 loanwords in the Katakana Word Drill.'
      ],
      jumpAction: { tab: 'kana', script: 'katakana', mode: 'words', label: 'Read Katakana Words →' }
    },
    {
      day: 6,
      week: 1,
      title: 'Long Vowels, Small っ & Restaurant Basics',
      minutes: '30 min',
      summary: 'Understand the dash ー in katakana (コーヒー = kōhī) and small っ pause (チケット = chiketto), then learn to order.',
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
      tasks: [
        'Set your Trip Departure Date in Settings and install Tabi21 to your Home Screen.',
        'Do one relaxed 10-question Kana warm-up and 10-question Kanji warm-up.',
        'Test Airplane Mode on your phone with Tabi21 open—you are ready for Japan!'
      ],
      jumpAction: { tab: 'phrases', category: 'saved', label: 'Review Saved Travel Cards →' }
    }
  ];

  const HIRAGANA = [
    { char: 'あ', romaji: 'a', row: 'a', col: 0, mnemonic: 'Looks like an apple with a stem on top ("a" for apple).', example: { jp: 'あさ', romaji: 'asa', en: 'morning' } },
    { char: 'い', romaji: 'i', row: 'a', col: 1, mnemonic: 'Two standing eels side by side ("ee" sound).', example: { jp: 'いいえ', romaji: 'iie', en: 'no' } },
    { char: 'う', romaji: 'u', row: 'a', col: 2, mnemonic: 'A curved ear tilted sideways ("oo" sound).', example: { jp: 'うどん', romaji: 'udon', en: 'udon noodles' } },
    { char: 'え', romaji: 'e', row: 'a', col: 3, mnemonic: 'Looks like an exotic dancer in motion ("eh").', example: { jp: 'えき', romaji: 'eki', en: 'train station' } },
    { char: 'お', romaji: 'o', row: 'a', col: 4, mnemonic: 'A golfer swinging around a ball and tee ("oh!").', example: { jp: 'おちゃ', romaji: 'ocha', en: 'green tea' } },

    { char: 'か', romaji: 'ka', row: 'ka', col: 0, mnemonic: 'A sharp blade cutting with a little chip flying off.', example: { jp: 'かさ', romaji: 'kasa', en: 'umbrella' } },
    { char: 'き', romaji: 'ki', row: 'ka', col: 1, mnemonic: 'Shaped like an old-fashioned skeleton key.', example: { jp: 'きっぷ', romaji: 'kippu', en: 'train ticket' } },
    { char: 'く', romaji: 'ku', row: 'ka', col: 2, mnemonic: 'A bird beak going "cuckoo!"', example: { jp: 'くち', romaji: 'kuchi', en: 'mouth / exit' } },
    { char: 'け', romaji: 'ke', row: 'ka', col: 3, mnemonic: 'Looks like a wooden sake keg with staves.', example: { jp: 'けいたいでんわ', romaji: 'keitai denwa', en: 'mobile phone' } },
    { char: 'こ', romaji: 'ko', row: 'ka', col: 4, mnemonic: 'Two little koi fish swimming in parallel.', example: { jp: 'これ', romaji: 'kore', en: 'this one' } },

    { char: 'さ', romaji: 'sa', row: 'sa', col: 0, mnemonic: 'A smiling face or samurai sword ("sa").', example: { jp: 'さけ', romaji: 'sake', en: 'sake / alcohol' } },
    { char: 'し', romaji: 'shi', row: 'sa', col: 1, mnemonic: 'A fishing hook — "she" goes fishing.', example: { jp: 'しお', romaji: 'shio', en: 'salt' } },
    { char: 'す', romaji: 'su', row: 'sa', col: 2, mnemonic: 'A curly loop like slurping sushi noodles ("su").', example: { jp: 'すし', romaji: 'sushi', en: 'sushi' } },
    { char: 'せ', romaji: 'se', row: 'sa', col: 3, mnemonic: 'Looks like a mouth saying "say something!"', example: { jp: 'せき', romaji: 'seki', en: 'seat' } },
    { char: 'そ', romaji: 'so', row: 'sa', col: 4, mnemonic: 'A zig-zag sewing stitch ("sew" = so).', example: { jp: 'そば', romaji: 'soba', en: 'soba noodles' } },

    { char: 'た', romaji: 'ta', row: 'ta', col: 0, mnemonic: 'Literally spells the letters "t" and "a" side by side!', example: { jp: 'たべもの', romaji: 'tabemono', en: 'food' } },
    { char: 'ち', romaji: 'chi', row: 'ta', col: 1, mnemonic: 'Looks like the number 5 — think "chi-5" or cheerleader.', example: { jp: 'ちかてつ', romaji: 'chikatetsu', en: 'subway' } },
    { char: 'つ', romaji: 'tsu', row: 'ta', col: 2, mnemonic: 'A curling ocean tsunami wave.', example: { jp: 'つくえ', romaji: 'tsukue', en: 'desk / table' } },
    { char: 'て', romaji: 'te', row: 'ta', col: 3, mnemonic: 'Looks like a curved dog tail ("te").', example: { jp: 'て', romaji: 'te', en: 'hand' } },
    { char: 'と', romaji: 'to', row: 'ta', col: 4, mnemonic: 'A splinter stuck inside a toe.', example: { jp: 'とり', romaji: 'tori', en: 'chicken / bird' } },

    { char: 'な', romaji: 'na', row: 'na', col: 0, mnemonic: 'A knot tied in a rope ("na" = knot).', example: { jp: 'なまえ', romaji: 'namae', en: 'name' } },
    { char: 'に', romaji: 'ni', row: 'na', col: 1, mnemonic: 'Looks like a bent knee with a kneecap ("ni").', example: { jp: 'にく', romaji: 'niku', en: 'meat' } },
    { char: 'ぬ', romaji: 'nu', row: 'na', col: 2, mnemonic: 'Chopsticks tangled in curly noodles ("nu").', example: { jp: 'ぬの', romaji: 'nuno', en: 'cloth' } },
    { char: 'ね', romaji: 'ne', row: 'na', col: 3, mnemonic: 'A cat curled up by a post ("neko" = cat).', example: { jp: 'ねだん', romaji: 'nedan', en: 'price' } },
    { char: 'の', romaji: 'no', row: 'na', col: 4, mnemonic: 'Looks like a "No Entry" sign spiral.', example: { jp: 'のみもの', romaji: 'nomimono', en: 'drinks' } },

    { char: 'は', romaji: 'ha', row: 'ha', col: 0, mnemonic: 'Looks like an uppercase H with a joyful loop ("Ha!").', example: { jp: 'はい', romaji: 'hai', en: 'yes' } },
    { char: 'ひ', romaji: 'hi', row: 'ha', col: 1, mnemonic: 'A wide smiling mouth laughing "hee-hee!"', example: { jp: 'ひだり', romaji: 'hidari', en: 'left' } },
    { char: 'ふ', romaji: 'fu', row: 'ha', col: 2, mnemonic: 'Mount Fuji with little puffs of cloud beside it.', example: { jp: 'ふろ', romaji: 'furo', en: 'bath' } },
    { char: 'へ', romaji: 'he', row: 'ha', col: 3, mnemonic: 'A mountain peak pointing up to heaven.', example: { jp: 'へや', romaji: 'heya', en: 'room' } },
    { char: 'ほ', romaji: 'ho', row: 'ha', col: 4, mnemonic: 'Like は with an extra roof — a cozy "ho"me.', example: { jp: 'ほん', romaji: 'hon', en: 'book' } },

    { char: 'ま', romaji: 'ma', row: 'ma', col: 0, mnemonic: 'A mast with two horizontal sails ("ma").', example: { jp: 'まど', romaji: 'mado', en: 'window' } },
    { char: 'み', romaji: 'mi', row: 'ma', col: 1, mnemonic: 'Cursive number 21 — "Me" turning 21!', example: { jp: 'みず', romaji: 'mizu', en: 'water' } },
    { char: 'む', romaji: 'mu', row: 'ma', col: 2, mnemonic: 'A cow face saying "Mooo!"', example: { jp: 'むりょう', romaji: 'muryō', en: 'free of charge' } },
    { char: 'め', romaji: 'me', row: 'ma', col: 3, mnemonic: 'Looks like an eye ("me" means eye in Japanese!).', example: { jp: 'めがね', romaji: 'megane', en: 'glasses' } },
    { char: 'も', romaji: 'mo', row: 'ma', col: 4, mnemonic: 'A fishhook trying to catch "mo"re fish.', example: { jp: 'もち', romaji: 'mochi', en: 'mochi rice cake' } },

    { char: 'や', romaji: 'ya', row: 'ya', col: 0, mnemonic: 'A yak with curved horns.', example: { jp: 'やすい', romaji: 'yasui', en: 'inexpensive' } },
    { char: 'ゆ', romaji: 'yu', row: 'ya', col: 2, mnemonic: 'Famous Japanese hot-spring onsen symbol for "yu" (hot water).', example: { jp: 'ゆ', romaji: 'yu', en: 'hot water / bath' } },
    { char: 'よ', romaji: 'yo', row: 'ya', col: 4, mnemonic: 'A yo-yo dangling from a finger.', example: { jp: 'よやく', romaji: 'yoyaku', en: 'reservation' } },

    { char: 'ら', romaji: 'ra', row: 'ra', col: 0, mnemonic: 'A bunny rabbit sitting with floppy ears.', example: { jp: 'らく', romaji: 'raku', en: 'comfortable' } },
    { char: 'り', romaji: 'ri', row: 'ra', col: 1, mnemonic: 'Two tall reeds swaying beside a river.', example: { jp: 'りょこう', romaji: 'ryokō', en: 'travel' } },
    { char: 'る', romaji: 'ru', row: 'ra', col: 2, mnemonic: 'A loop like a kangaroo pouch holding a ruby.', example: { jp: 'るす', romaji: 'rusu', en: 'away / out' } },
    { char: 'れ', romaji: 're', row: 'ra', col: 3, mnemonic: 'A reindeer kicking out its hind leg.', example: { jp: 'れいぞうこ', romaji: 'reizōko', en: 'refrigerator' } },
    { char: 'ろ', romaji: 'ro', row: 'ra', col: 4, mnemonic: 'Just like る without the loop — a rocky road.', example: { jp: 'ろく', romaji: 'roku', en: 'six' } },

    { char: 'わ', romaji: 'wa', row: 'wa', col: 0, mnemonic: 'A white swan gliding gracefully.', example: { jp: 'わたし', romaji: 'watashi', en: 'I / me' } },
    { char: 'を', romaji: 'wo (o)', row: 'wa', col: 4, mnemonic: 'Used as the object marker particle (pronounced "o").', example: { jp: 'これをください', romaji: 'kore o kudasai', en: 'this please' } },

    { char: 'ん', romaji: 'n', row: 'n', col: 0, mnemonic: 'Looks just like the lowercase letter "n"!', example: { jp: 'すみません', romaji: 'sumimasen', en: 'excuse me' } }
  ];

  const HIRAGANA_DAKUTEN = [
    { char: 'が', romaji: 'ga', row: 'ga', col: 0 },
    { char: 'ぎ', romaji: 'gi', row: 'ga', col: 1 },
    { char: 'ぐ', romaji: 'gu', row: 'ga', col: 2 },
    { char: 'げ', romaji: 'ge', row: 'ga', col: 3 },
    { char: 'ご', romaji: 'go', row: 'ga', col: 4 },

    { char: 'ざ', romaji: 'za', row: 'za', col: 0 },
    { char: 'じ', romaji: 'ji', row: 'za', col: 1 },
    { char: 'ず', romaji: 'zu', row: 'za', col: 2 },
    { char: 'ぜ', romaji: 'ze', row: 'za', col: 3 },
    { char: 'ぞ', romaji: 'zo', row: 'za', col: 4 },

    { char: 'だ', romaji: 'da', row: 'da', col: 0 },
    { char: 'ぢ', romaji: 'ji (di)', row: 'da', col: 1 },
    { char: 'づ', romaji: 'zu (du)', row: 'da', col: 2 },
    { char: 'で', romaji: 'de', row: 'da', col: 3 },
    { char: 'ど', romaji: 'do', row: 'da', col: 4 },

    { char: 'ば', romaji: 'ba', row: 'ba', col: 0 },
    { char: 'び', romaji: 'bi', row: 'ba', col: 1 },
    { char: 'ぶ', romaji: 'bu', row: 'ba', col: 2 },
    { char: 'べ', romaji: 'be', row: 'ba', col: 3 },
    { char: 'ぼ', romaji: 'bo', row: 'ba', col: 4 },

    { char: 'ぱ', romaji: 'pa', row: 'pa', col: 0 },
    { char: 'ぴ', romaji: 'pi', row: 'pa', col: 1 },
    { char: 'ぷ', romaji: 'pu', row: 'pa', col: 2 },
    { char: 'ぺ', romaji: 'pe', row: 'pa', col: 3 },
    { char: 'ぽ', romaji: 'po', row: 'pa', col: 4 }
  ];

  const KATAKANA = [
    { char: 'ア', romaji: 'a', row: 'a', col: 0, mnemonic: 'Looks like a tilted capital letter A ("a").', example: { jp: 'アイス', romaji: 'aisu', en: 'iced / ice cream' } },
    { char: 'イ', romaji: 'i', row: 'a', col: 1, mnemonic: 'An artist easel ("ee"-sel).', example: { jp: 'イラスト', romaji: 'irasuto', en: 'illustration' } },
    { char: 'ウ', romaji: 'u', row: 'a', col: 2, mnemonic: 'Angular version of hiragana う.', example: { jp: 'ウイスキー', romaji: 'uisukī', en: 'whisky' } },
    { char: 'エ', romaji: 'e', row: 'a', col: 3, mnemonic: 'Looks like an elevator door or I-beam ("eh"-levator).', example: { jp: 'エレベーター', romaji: 'erebētā', en: 'elevator' } },
    { char: 'オ', romaji: 'o', row: 'a', col: 4, mnemonic: 'An opera singer raising an arm ("oh!").', example: { jp: 'オレンジ', romaji: 'orenji', en: 'orange' } },

    { char: 'カ', romaji: 'ka', row: 'ka', col: 0, mnemonic: 'Sharp version of hiragana か without the small tick.', example: { jp: 'カフェ', romaji: 'kafe', en: 'cafe' } },
    { char: 'キ', romaji: 'ki', row: 'ka', col: 1, mnemonic: 'Top half of hiragana き — still looks like a key!', example: { jp: 'キッチン', romaji: 'kitchin', en: 'kitchen' } },
    { char: 'ク', romaji: 'ku', row: 'ka', col: 2, mnemonic: 'A sharp bird beak or cook hat.', example: { jp: 'クレジットカード', romaji: 'kurejitto kādo', en: 'credit card' } },
    { char: 'ケ', romaji: 'ke', row: 'ka', col: 3, mnemonic: 'Looks like the letter K turned slightly.', example: { jp: 'ケーキ', romaji: 'kēki', en: 'cake' } },
    { char: 'コ', romaji: 'ko', row: 'ka', col: 4, mnemonic: 'A sharp 90-degree corner ("ko"-rner).', example: { jp: 'コーヒー', romaji: 'kōhī', en: 'coffee' } },

    { char: 'サ', romaji: 'sa', row: 'sa', col: 0, mnemonic: 'A saddle resting on two posts ("sa").', example: { jp: 'サラダ', romaji: 'sarada', en: 'salad' } },
    { char: 'シ', romaji: 'shi', row: 'sa', col: 1, mnemonic: 'A smiling face looking up sideways — "she" smiles up (bottom-to-top stroke).', example: { jp: 'シャワー', romaji: 'shawā', en: 'shower' } },
    { char: 'ス', romaji: 'su', row: 'sa', col: 2, mnemonic: 'A person skiing down a slope ("su"-ki).', example: { jp: 'スープ', romaji: 'sūpu', en: 'soup' } },
    { char: 'セ', romaji: 'se', row: 'sa', col: 3, mnemonic: 'Simplified angular version of hiragana せ.', example: { jp: 'セット', romaji: 'setto', en: 'combo set' } },
    { char: 'ソ', romaji: 'so', row: 'sa', col: 4, mnemonic: 'One dot + one steep stroke dropping down (vs ン which goes up).', example: { jp: 'ソフトクリーム', romaji: 'sofuto kurīmu', en: 'soft-serve ice cream' } },

    { char: 'タ', romaji: 'ta', row: 'ta', col: 0, mnemonic: 'A crisp taco shell with a cross line ("ta").', example: { jp: 'タクシー', romaji: 'takushī', en: 'taxi' } },
    { char: 'チ', romaji: 'chi', row: 'ta', col: 1, mnemonic: 'A cheerleader holding pom-poms.', example: { jp: 'チケット', romaji: 'chiketto', en: 'ticket' } },
    { char: 'ツ', romaji: 'tsu', row: 'ta', col: 2, mnemonic: 'Two vertical drops falling down from the top (vs シ which goes sideways).', example: { jp: 'ツアー', romaji: 'tsuā', en: 'tour' } },
    { char: 'テ', romaji: 'te', row: 'ta', col: 3, mnemonic: 'A telephone pole ("te").', example: { jp: 'テーブル', romaji: 'tēburu', en: 'table' } },
    { char: 'ト', romaji: 'to', row: 'ta', col: 4, mnemonic: 'A tall totem pole ("to").', example: { jp: 'トイレ', romaji: 'toire', en: 'restroom' } },

    { char: 'ナ', romaji: 'na', row: 'na', col: 0, mnemonic: 'A sharp knife blade ("na").', example: { jp: 'ナイフ', romaji: 'naifu', en: 'knife' } },
    { char: 'ニ', romaji: 'ni', row: 'na', col: 1, mnemonic: 'Two horizontal needles — also the kanji for "two" (ni)!', example: { jp: 'ニュース', romaji: 'nyūsu', en: 'news' } },
    { char: 'ヌ', romaji: 'nu', row: 'na', col: 2, mnemonic: 'Chopsticks crossing over a bowl of noodles.', example: { jp: 'カヌー', romaji: 'kanū', en: 'canoe' } },
    { char: 'ネ', romaji: 'ne', row: 'na', col: 3, mnemonic: 'A bird nest perched on a tree trunk.', example: { jp: 'インターネット', romaji: 'intānetto', en: 'internet' } },
    { char: 'ノ', romaji: 'no', row: 'na', col: 4, mnemonic: 'A single diagonal slash saying "No!"', example: { jp: 'ノート', romaji: 'nōto', en: 'notebook' } },

    { char: 'ハ', romaji: 'ha', row: 'ha', col: 0, mnemonic: 'A pitched house roof or big mustache ("Ha!").', example: { jp: 'ハンバーガー', romaji: 'hanbāgā', en: 'hamburger' } },
    { char: 'ヒ', romaji: 'hi', row: 'ha', col: 1, mnemonic: 'Looks like someone bending over saying "he-he".', example: { jp: 'ヒーター', romaji: 'hītā', en: 'heater' } },
    { char: 'フ', romaji: 'fu', row: 'ha', col: 2, mnemonic: 'The curved snowy slope of Mt. Fuji.', example: { jp: 'フォーク', romaji: 'fōku', en: 'fork' } },
    { char: 'ヘ', romaji: 'he', row: 'ha', col: 3, mnemonic: 'Identical to hiragana へ — easiest character!', example: { jp: 'ヘルメット', romaji: 'herumetto', en: 'helmet' } },
    { char: 'ホ', romaji: 'ho', row: 'ha', col: 4, mnemonic: 'A holy cross on a pedestal.', example: { jp: 'ホテル', romaji: 'hoteru', en: 'hotel' } },

    { char: 'マ', romaji: 'ma', row: 'ma', col: 0, mnemonic: 'A manta ray gliding diagonally.', example: { jp: 'マップ', romaji: 'mappu', en: 'map' } },
    { char: 'ミ', romaji: 'mi', row: 'ma', col: 1, mnemonic: 'Three slanted missiles flying ("mi").', example: { jp: 'ミルク', romaji: 'miruku', en: 'milk' } },
    { char: 'ム', romaji: 'mu', row: 'ma', col: 2, mnemonic: 'Looks like a bull horn or nose ("Mooo").', example: { jp: 'アイスクリーム', romaji: 'aisukurīmu', en: 'ice cream' } },
    { char: 'メ', romaji: 'me', row: 'ma', col: 3, mnemonic: 'An X mark across an eye ("me" = eye).', example: { jp: 'メニュー', romaji: 'menyū', en: 'menu' } },
    { char: 'モ', romaji: 'mo', row: 'ma', col: 4, mnemonic: 'Angular twin of hiragana も.', example: { jp: 'モーニング', romaji: 'mōningu', en: 'breakfast set' } },

    { char: 'ヤ', romaji: 'ya', row: 'ya', col: 0, mnemonic: 'Angular twin of hiragana や.', example: { jp: 'タイヤ', romaji: 'taiya', en: 'tire' } },
    { char: 'ユ', romaji: 'yu', row: 'ya', col: 2, mnemonic: 'Looks like a blocky U-turn sign ("you").', example: { jp: 'ユニクロ', romaji: 'yunikuro', en: 'Uniqlo' } },
    { char: 'ヨ', romaji: 'yo', row: 'ya', col: 4, mnemonic: 'A backwards letter E doing yoga.', example: { jp: 'ヨーグルト', romaji: 'yōguruto', en: 'yogurt' } },

    { char: 'ラ', romaji: 'ra', row: 'ra', col: 0, mnemonic: 'A futuristic ramen bowl with a lid.', example: { jp: 'ラーメン', romaji: 'rāmen', en: 'ramen' } },
    { char: 'リ', romaji: 'ri', row: 'ra', col: 1, mnemonic: 'Two river reeds, nearly identical to hiragana り.', example: { jp: 'レストラン', romaji: 'resutoran', en: 'restaurant' } },
    { char: 'ル', romaji: 'ru', row: 'ra', col: 2, mnemonic: 'Two tree roots spreading out ("ru"-ts).', example: { jp: 'ビール', romaji: 'bīru', en: 'beer' } },
    { char: 'レ', romaji: 're', row: 'ra', col: 3, mnemonic: 'A razor sharp hockey stick ("re").', example: { jp: 'レジ', romaji: 'reji', en: 'cash register / checkout' } },
    { char: 'ロ', romaji: 'ro', row: 'ra', col: 4, mnemonic: 'A square robot mouth ("ro"-bot).', example: { jp: 'ロビー', romaji: 'robī', en: 'hotel lobby' } },

    { char: 'ワ', romaji: 'wa', row: 'wa', col: 0, mnemonic: 'Looks like a wide wine glass ("wa").', example: { jp: 'ワイン', romaji: 'wain', en: 'wine' } },
    { char: 'ヲ', romaji: 'wo (o)', row: 'wa', col: 4, mnemonic: 'Rarely seen katakana version of を.', example: { jp: 'ヲタク', romaji: 'otaku', en: 'enthusiast / fan' } },

    { char: 'ン', romaji: 'n', row: 'n', col: 0, mnemonic: 'One dot + an upward swoop like a winking eye (vs ソ which drops down).', example: { jp: 'コンビニ', romaji: 'konbini', en: 'convenience store' } }
  ];

  const KATAKANA_DAKUTEN = [
    { char: 'ガ', romaji: 'ga', row: 'ga', col: 0 },
    { char: 'ギ', romaji: 'gi', row: 'ga', col: 1 },
    { char: 'グ', romaji: 'gu', row: 'ga', col: 2 },
    { char: 'ゲ', romaji: 'ge', row: 'ga', col: 3 },
    { char: 'ゴ', romaji: 'go', row: 'ga', col: 4 },

    { char: 'ザ', romaji: 'za', row: 'za', col: 0 },
    { char: 'ジ', romaji: 'ji', row: 'za', col: 1 },
    { char: 'ズ', romaji: 'zu', row: 'za', col: 2 },
    { char: 'ゼ', romaji: 'ze', row: 'za', col: 3 },
    { char: 'ゾ', romaji: 'zo', row: 'za', col: 4 },

    { char: 'ダ', romaji: 'da', row: 'da', col: 0 },
    { char: 'ヂ', romaji: 'ji (di)', row: 'da', col: 1 },
    { char: 'ヅ', romaji: 'zu (du)', row: 'da', col: 2 },
    { char: 'デ', romaji: 'de', row: 'da', col: 3 },
    { char: 'ド', romaji: 'do', row: 'da', col: 4 },

    { char: 'バ', romaji: 'ba', row: 'ba', col: 0 },
    { char: 'ビ', romaji: 'bi', row: 'ba', col: 1 },
    { char: 'ブ', romaji: 'bu', row: 'ba', col: 2 },
    { char: 'ベ', romaji: 'be', row: 'ba', col: 3 },
    { char: 'ボ', romaji: 'bo', row: 'ba', col: 4 },

    { char: 'パ', romaji: 'pa', row: 'pa', col: 0 },
    { char: 'ピ', romaji: 'pi', row: 'pa', col: 1 },
    { char: 'プ', romaji: 'pu', row: 'pa', col: 2 },
    { char: 'ペ', romaji: 'pe', row: 'pa', col: 3 },
    { char: 'ポ', romaji: 'po', row: 'pa', col: 4 }
  ];

  const KANA_WORDS = [
    { word: 'ラーメン', script: 'katakana', romaji: 'rāmen', en: 'Ramen noodles', context: 'Menu Sign' },
    { word: 'コーヒー', script: 'katakana', romaji: 'kōhī', en: 'Coffee', context: 'Café' },
    { word: 'トイレ', script: 'katakana', romaji: 'toire', en: 'Restroom / Toilet', context: 'Public Sign' },
    { word: 'コンビニ', script: 'katakana', romaji: 'konbini', en: 'Convenience store', context: 'Street' },
    { word: 'ホテル', script: 'katakana', romaji: 'hoteru', en: 'Hotel', context: 'Lodging' },
    { word: 'チケット', script: 'katakana', romaji: 'chiketto', en: 'Ticket', context: 'Station / Museum' },
    { word: 'タクシー', script: 'katakana', romaji: 'takushī', en: 'Taxi', context: 'Transit' },
    { word: 'バス', script: 'katakana', romaji: 'basu', en: 'Bus', context: 'Transit' },
    { word: 'エレベーター', script: 'katakana', romaji: 'erebētā', en: 'Elevator', context: 'Station Sign' },
    { word: 'エスカレーター', script: 'katakana', romaji: 'esukarētā', en: 'Escalator', context: 'Station Sign' },
    { word: 'メニュー', script: 'katakana', romaji: 'menyū', en: 'Menu', context: 'Restaurant' },
    { word: 'ビール', script: 'katakana', romaji: 'bīru', en: 'Beer', context: 'Izakaya' },
    { word: 'アイス', script: 'katakana', romaji: 'aisu', en: 'Iced (drink) / Ice cream', context: 'Café' },
    { word: 'ホット', script: 'katakana', romaji: 'hotto', en: 'Hot (drink)', context: 'Café' },
    { word: 'パン', script: 'katakana', romaji: 'pan', en: 'Bread / Bakery', context: 'Bakery' },
    { word: 'クレジットカード', script: 'katakana', romaji: 'kurejitto kādo', en: 'Credit card', context: 'Checkout' },
    { word: 'チェックイン', script: 'katakana', romaji: 'chekku in', en: 'Check-in', context: 'Hotel' },
    { word: 'ロッカー', script: 'katakana', romaji: 'rokkā', en: 'Coin locker', context: 'Train Station' },
    { word: 'レジ', script: 'katakana', romaji: 'reji', en: 'Cashier / Register', context: 'Shop' },
    { word: 'サラダ', script: 'katakana', romaji: 'sarada', en: 'Salad', context: 'Menu' },
    { word: 'ケーキ', script: 'katakana', romaji: 'kēki', en: 'Cake', context: 'Café' },
    { word: 'すし', script: 'hiragana', romaji: 'sushi', en: 'Sushi', context: 'Restaurant' },
    { word: 'うどん', script: 'hiragana', romaji: 'udon', en: 'Udon noodles', context: 'Menu' },
    { word: 'そば', script: 'hiragana', romaji: 'soba', en: 'Buckwheat soba noodles', context: 'Menu' },
    { word: 'みず', script: 'hiragana', romaji: 'mizu', en: 'Water', context: 'Restaurant' },
    { word: 'おちゃ', script: 'hiragana', romaji: 'ocha', en: 'Green tea', context: 'Restaurant' },
    { word: 'えき', script: 'hiragana', romaji: 'eki', en: 'Train station', context: 'Directions' },
    { word: 'きっぷ', script: 'hiragana', romaji: 'kippu', en: 'Paper train ticket', context: 'Station' },
    { word: 'すみません', script: 'hiragana', romaji: 'sumimasen', en: 'Excuse me / Sorry', context: 'Everyday' },
    { word: 'ありがとう', script: 'hiragana', romaji: 'arigatō', en: 'Thank you', context: 'Everyday' },
    { word: 'おはよう', script: 'hiragana', romaji: 'ohayō', en: 'Good morning', context: 'Greeting' },
    { word: 'こんにちは', script: 'hiragana', romaji: 'konnichiwa', en: 'Hello (daytime)', context: 'Greeting' },
    { word: 'こんばんは', script: 'hiragana', romaji: 'konbanwa', en: 'Good evening', context: 'Greeting' },
    { word: 'おいしい', script: 'hiragana', romaji: 'oishii', en: 'Delicious!', context: 'Dining' },
    { word: 'いくら', script: 'hiragana', romaji: 'ikura', en: 'How much?', context: 'Shopping' },
    { word: 'どこ', script: 'hiragana', romaji: 'doko', en: 'Where?', context: 'Directions' }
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
        en: `${chip.en}, please.`
      }),
      chips: [
        { jp: 'これ', kana: 'これ', romaji: 'Kore', en: 'This one' },
        { jp: 'お水', kana: 'おみず', romaji: 'Omizu', en: 'Water' },
        { jp: 'ホットコーヒー', kana: 'ホットコーヒー', romaji: 'Hotto kōhī', en: 'A hot coffee' },
        { jp: 'アイスコーヒー', kana: 'アイスコーヒー', romaji: 'Aisu kōhī', en: 'An iced coffee' },
        { jp: 'ラーメン', kana: 'ラーメン', romaji: 'Rāmen', en: 'Ramen' },
        { jp: '生ビール', kana: 'なまビール', romaji: 'Nama bīru', en: 'A draft beer' },
        { jp: 'お会計', kana: 'おかいけい', romaji: 'Okaikei', en: 'The check / bill' },
        { jp: '袋', kana: 'ふくろ', romaji: 'Fukuro', en: 'A bag' },
        { jp: 'レシート', kana: 'レシート', romaji: 'Reshīto', en: 'A receipt' }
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
        en: `Excuse me, where is ${chip.en}?`
      }),
      chips: [
        { jp: 'トイレ', kana: 'トイレ', romaji: 'toire', en: 'the restroom' },
        { jp: '駅', kana: 'えき', romaji: 'eki', en: 'the station' },
        { jp: '出口', kana: 'でぐち', romaji: 'deguchi', en: 'the exit' },
        { jp: '北口', kana: 'きたぐち', romaji: 'kitaguchi', en: 'the North Exit' },
        { jp: 'エレベーター', kana: 'エレベーター', romaji: 'erebētā', en: 'the elevator' },
        { jp: 'コインロッカー', kana: 'コインロッカー', romaji: 'koin rokkā', en: 'a coin locker' },
        { jp: '乗り場', kana: 'のりば', romaji: 'noriba', en: 'the boarding platform' },
        { jp: 'コンビニ', kana: 'コンビニ', romaji: 'konbini', en: 'a convenience store' }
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
        en: `How much is ${chip.en}?`
      }),
      chips: [
        { jp: 'これ', kana: 'これ', romaji: 'Kore', en: 'this' },
        { jp: 'それ', kana: 'それ', romaji: 'Sore', en: 'that (by you)' },
        { jp: 'チケット', kana: 'チケット', romaji: 'Chiketto', en: 'a ticket' },
        { jp: 'このバッグ', kana: 'このバッグ', romaji: 'Kono baggu', en: 'this bag' },
        { jp: '抹茶アイス', kana: 'まっちゃアイス', romaji: 'Matcha aisu', en: 'matcha ice cream' },
        { jp: 'お土産', kana: 'おみやげ', romaji: 'Omiyage', en: 'this souvenir' },
        { jp: '一泊', kana: 'いっぱく', romaji: 'Ippaku', en: 'one night' },
        { jp: '全部', kana: 'ぜんぶ', romaji: 'Zenbu', en: 'everything together' }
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
        en: `Do you have ${chip.en}?`
      }),
      chips: [
        { jp: '英語のメニュー', kana: 'えいごのメニュー', romaji: 'Eigo no menyū', en: 'an English menu' },
        { jp: 'Wi-Fi', kana: 'ワイファイ', romaji: 'Waifai', en: 'Wi-Fi' },
        { jp: 'お箸', kana: 'おはし', romaji: 'Ohashi', en: 'chopsticks' },
        { jp: 'フォーク', kana: 'フォーク', romaji: 'Fōku', en: 'a fork' },
        { jp: 'ベジタリアン料理', kana: 'ベジタリアンりょうり', romaji: 'Bejitarian ryōri', en: 'vegetarian dishes' },
        { jp: '大きいサイズ', kana: 'おおきいサイズ', romaji: 'Ōkii saizu', en: 'a larger size' },
        { jp: '免税', kana: 'めんぜい', romaji: 'Menzei', en: 'tax-free shopping' },
        { jp: '空き部屋', kana: 'あきべや', romaji: 'Akibeya', en: 'an available room' }
      ]
    }
  ];

  const PHRASES = [
    // ESSENTIALS (18)
    { id: 'ess-1', category: 'essentials', jp: 'すみません。', kana: 'すみません。', romaji: 'Sumimasen.', en: 'Excuse me / I\'m sorry.', note: 'Your #1 Swiss-army word: use to get staff attention, pass through crowds, or apologize lightly.' },
    { id: 'ess-2', category: 'essentials', jp: 'ありがとうございます。', kana: 'ありがとうございます。', romaji: 'Arigatō gozaimasu.', en: 'Thank you very much.', note: 'Polite everyday thank you for shops, cafés, and hotels.' },
    { id: 'ess-3', category: 'essentials', jp: 'お願いします。', kana: 'おねがいします。', romaji: 'Onegaishimasu.', en: 'Please.', note: 'Used when handing over a ticket, card, or confirming an order.' },
    { id: 'ess-4', category: 'essentials', jp: 'はい / いいえ', kana: 'はい / いいえ', romaji: 'Hai / Iie', en: 'Yes / No', note: 'Often "Daijōbu desu" (I\'m fine) is used politely instead of blunt "Iie".' },
    { id: 'ess-5', category: 'essentials', jp: '大丈夫です。', kana: 'だいじょうぶです。', romaji: 'Daijōbu desu.', en: 'It\'s okay / No thank you, I\'m good.', note: 'Very handy when declining a plastic bag or saying you\'re fine.' },
    { id: 'ess-6', category: 'essentials', jp: 'おはようございます。', kana: 'おはようございます。', romaji: 'Ohayō gozaimasu.', en: 'Good morning.', note: 'Use until around 10:30 AM at hotel breakfast or cafés.' },
    { id: 'ess-7', category: 'essentials', jp: 'こんにちは。', kana: 'こんにちは。', romaji: 'Konnichiwa.', en: 'Hello (daytime).', note: 'Friendly daytime greeting when entering smaller shops or ryokans.' },
    { id: 'ess-8', category: 'essentials', jp: 'こんばんは。', kana: 'こんばんは。', romaji: 'Konbanwa.', en: 'Good evening.', note: 'Used after sunset.' },
    { id: 'ess-9', category: 'essentials', jp: '分かりません。', kana: 'わかりません。', romaji: 'Wakarimasen.', en: 'I don\'t understand.', note: 'Pair with a gentle shake of the hand or smile.' },
    { id: 'ess-10', category: 'essentials', jp: 'もう一度お願いします。', kana: 'もういちど おねがいします。', romaji: 'Mō ichido onegaishimasu.', en: 'One more time, please.', note: 'Lifesaver when staff speak quickly.' },
    { id: 'ess-11', category: 'essentials', jp: 'ゆっくりお願いします。', kana: 'ゆっくり おねがいします。', romaji: 'Yukkuri onegaishimasu.', en: 'Slowly, please.', note: 'Asks the speaker to slow down.' },
    { id: 'ess-12', category: 'essentials', jp: '英語を話せますか？', kana: 'えいごを はなせますか？', romaji: 'Eigo o hanasemasu ka?', en: 'Do you speak English?', note: 'Polite way to check before switching to English.' },
    { id: 'ess-13', category: 'essentials', jp: '書いていただけますか？', kana: 'かいて いただけますか？', romaji: 'Kaite itadakemasu ka?', en: 'Could you write it down?', note: 'Helpful for numbers, addresses, or departure times.' },
    { id: 'ess-14', category: 'essentials', jp: '写真を撮ってもいいですか？', kana: 'しゃしんを とっても いいですか？', romaji: 'Shashin o totte mo ii desu ka?', en: 'May I take a photo?', note: 'Always ask at shrines, small shops, or around people.' },
    { id: 'ess-15', category: 'essentials', jp: 'トイレはどこですか？', kana: 'トイレは どこですか？', romaji: 'Toire wa doko desu ka?', en: 'Where is the restroom?', note: 'Always clear and understood anywhere.' },
    { id: 'ess-16', category: 'essentials', jp: '助けてください！', kana: 'たすけて ください！', romaji: 'Tasukete kudasai!', en: 'Please help me!', note: 'Use in urgent situations.' },
    { id: 'ess-17', category: 'essentials', jp: '日本は初めてです。', kana: 'にほんは はじめてです。', romaji: 'Nihon wa hajimete desu.', en: 'It\'s my first time in Japan.', note: 'Warm icebreaker for taxi drivers or small izakayas.' },
    { id: 'ess-18', category: 'essentials', jp: '失礼します。', kana: 'しつれいします。', romaji: 'Shitsurei shimasu.', en: 'Excuse me (entering or leaving).', note: 'Polite phrase when stepping into a room or passing closely.' },

    // RESTAURANT (18)
    { id: 'res-1', category: 'restaurant', jp: '二人です。', kana: 'ふたりです。', romaji: 'Futari desu.', en: 'Two people (table for two).', note: 'For 1 person: Hitori desu. For 3: Sannin desu. For 4: Yonin desu.' },
    { id: 'res-2', category: 'restaurant', jp: '一人です。', kana: 'ひとりです。', romaji: 'Hitori desu.', en: 'One person (just me).', note: 'Solo dining is very common and welcomed in Japan.' },
    { id: 'res-3', category: 'restaurant', jp: '予約しています。', kana: 'よやく しています。', romaji: 'Yoyaku shite imasu.', en: 'I have a reservation.', note: 'Follow up with your name.' },
    { id: 'res-4', category: 'restaurant', jp: '英語のメニューはありますか？', kana: 'えいごの メニューは ありますか？', romaji: 'Eigo no menyū wa arimasu ka?', en: 'Do you have an English menu?', note: 'Many tourist spots have one behind the counter.' },
    { id: 'res-5', category: 'restaurant', jp: 'これをください。', kana: 'これを ください。', romaji: 'Kore o kudasai.', en: 'This one, please.', note: 'Point at the menu item or plastic food display.' },
    { id: 'res-6', category: 'restaurant', jp: 'これを二つください。', kana: 'これを ふたつ ください。', romaji: 'Kore o futatsu kudasai.', en: 'Two of these, please.', note: '1 = hitotsu, 2 = futatsu, 3 = mittsu, 4 = yottsu.' },
    { id: 'res-7', category: 'restaurant', jp: 'おすすめは何ですか？', kana: 'おすすめは なんですか？', romaji: 'Osusume wa nan desu ka?', en: 'What do you recommend?', note: 'Great when everything on the menu looks good.' },
    { id: 'res-8', category: 'restaurant', jp: 'お水をお願いします。', kana: 'おみずを おねがいします。', romaji: 'Omizu o onegaishimasu.', en: 'Water, please.', note: 'Most restaurants provide complimentary ice water or tea.' },
    { id: 'res-9', category: 'restaurant', jp: 'おいしいです！', kana: 'おいしいです！', romaji: 'Oishii desu!', en: 'It\'s delicious!', note: 'Chefs and small-shop owners love hearing this.' },
    { id: 'res-10', category: 'restaurant', jp: 'ごちそうさまでした。', kana: 'ごちそうさまでした。', romaji: 'Gochisōsama deshita.', en: 'Thank you for the meal.', note: 'Say this when handing over payment or leaving the restaurant.' },
    { id: 'res-11', category: 'restaurant', jp: 'お会計お願いします。', kana: 'おかいけい おねがいします。', romaji: 'Okaikei onegaishimasu.', en: 'Check / bill, please.', note: 'In many places you pay at the front register rather than the table.' },
    { id: 'res-12', category: 'restaurant', jp: '別々にお願いします。', kana: 'べつべつに おねがいします。', romaji: 'Betsubetsu ni onegaishimasu.', en: 'Separate checks, please.', note: 'Some busy ramen shops prefer one bill per table.' },
    { id: 'res-13', category: 'restaurant', jp: '持ち帰りできますか？', kana: 'もちかえり できますか？', romaji: 'Mochikaeri dekimasu ka?', en: 'Can I get this for takeout?', note: 'Useful at bakeries, cafés, and bento counters.' },
    { id: 'res-14', category: 'restaurant', jp: 'ここで食べます。', kana: 'ここで たべます。', romaji: 'Koko de tabemasu.', en: 'I\'ll eat here (dine-in).', note: 'Eat-in carries 10% tax vs 8% for takeout.' },
    { id: 'res-15', category: 'restaurant', jp: '肉は食べられません。', kana: 'にくは たべられません。', romaji: 'Niku wa taberaremasen.', en: 'I can\'t eat meat.', note: 'Swap 肉 (niku) with 魚 (sakana, fish) or えび (ebi, shrimp).' },
    { id: 'res-16', category: 'restaurant', jp: 'アレルギーがあります。', kana: 'アレルギーが あります。', romaji: 'Arerugī ga arimasu.', en: 'I have an allergy.', note: 'Use "Show Local" or point to a translated card for specific allergens.' },
    { id: 'res-17', category: 'restaurant', jp: '辛くないですか？', kana: 'からくないですか？', romaji: 'Karakunai desu ka?', en: 'Is it not spicy?', note: 'Helpful at curry shops or izakayas.' },
    { id: 'res-18', category: 'restaurant', jp: 'フォークはありますか？', kana: 'フォークは ありますか？', romaji: 'Fōku wa arimasu ka?', en: 'Do you have a fork?', note: 'Casual shops almost always keep forks or spoons on hand.' },

    // TRAINS & DIRECTIONS (14)
    { id: 'trn-1', category: 'trains', jp: '駅はどこですか？', kana: 'えきは どこですか？', romaji: 'Eki wa doko desu ka?', en: 'Where is the train station?', note: 'Combine with a station name: "Shinjuku-eki wa doko desu ka?"' },
    { id: 'trn-2', category: 'trains', jp: 'この電車は東京に行きますか？', kana: 'このでんしゃは とうきょうに いきますか？', romaji: 'Kono densha wa Tōkyō ni ikimasu ka?', en: 'Does this train go to Tokyo?', note: 'Swap Tōkyō with your destination station.' },
    { id: 'trn-3', category: 'trains', jp: '何番線ですか？', kana: 'なんばんせんですか？', romaji: 'Nanbansen desu ka?', en: 'Which platform is it?', note: 'The station attendant will hold up fingers or point.' },
    { id: 'trn-4', category: 'trains', jp: '乗り換えはどこですか？', kana: 'のりかえは どこですか？', romaji: 'Norikae wa doko desu ka?', en: 'Where do I transfer?', note: 'Norikae signs are everywhere inside major hubs.' },
    { id: 'trn-5', category: 'trains', jp: '切符売り場はどこですか？', kana: 'きっぷうりばは どこですか？', romaji: 'Kippu-uriba wa doko desu ka?', en: 'Where is the ticket counter / machines?', note: 'Useful when buying Shinkansen or limited express seats.' },
    { id: 'trn-6', category: 'trains', jp: 'ICカードをチャージしたいです。', kana: 'アイシーカードを チャージ したいです。', romaji: 'Aishī kādo o chāji shitai desu.', en: 'I want to top up my IC card (Suica/Pasmo).', note: 'You can also recharge IC cards at convenience store registers.' },
    { id: 'trn-7', category: 'trains', jp: '自由席 / 指定席', kana: 'じゆうせき / していせき', romaji: 'Jiyūseki / Shiteiseki', en: 'Non-reserved seat / Reserved seat', note: 'Important distinction on Shinkansen bullet trains.' },
    { id: 'trn-8', category: 'trains', jp: '終電は何時ですか？', kana: 'しゅうでんは なんじですか？', romaji: 'Shūden wa nanji desu ka?', en: 'When is the last train?', note: 'Most city trains stop around midnight.' },
    { id: 'trn-9', category: 'trains', jp: 'ここまでお願いします。', kana: 'ここまで おねがいします。', romaji: 'Koko made onegaishimasu.', en: 'To here, please (showing a map/address).', note: 'Best phrase for taxi drivers while showing Google Maps.' },
    { id: 'trn-10', category: 'trains', jp: 'まっすぐ行ってください。', kana: 'まっすぐ いって ください。', romaji: 'Massugu itte kudasai.', en: 'Go straight ahead.', note: 'Useful if directing a taxi near your hotel entrance.' },
    { id: 'trn-11', category: 'trains', jp: '右に曲がってください。', kana: 'みぎに まがって ください。', romaji: 'Migi ni magatte kudasai.', en: 'Turn right, please.', note: 'Left is "Hidari ni magatte kudasai".' },
    { id: 'trn-12', category: 'trains', jp: 'ここで降ります。', kana: 'ここで おります。', romaji: 'Koko de orimasu.', en: 'I\'ll get off here.', note: 'Tell the taxi driver when you spot your destination.' },
    { id: 'trn-13', category: 'trains', jp: '空港行きバスはどれですか？', kana: 'くうこういき バスは どれですか？', romaji: 'Kūkō-iki basu wa dore desu ka?', en: 'Which bus goes to the airport?', note: 'Airport limousine buses are stress-free with heavy luggage.' },
    { id: 'trn-14', category: 'trains', jp: '出口はどちらですか？', kana: 'でぐちは どちらですか？', romaji: 'Deguchi wa dochira desu ka?', en: 'Which way is the exit?', note: '"Dochira" is a polite way to ask "which way".' },

    // SHOPPING & KONBINI (13)
    { id: 'shp-1', category: 'shopping', jp: 'これはいくらですか？', kana: 'これは いくらですか？', romaji: 'Kore wa ikura desu ka?', en: 'How much is this?', note: 'Staff may show the total on a calculator or register screen.' },
    { id: 'shp-2', category: 'shopping', jp: '見ているだけです。', kana: 'みている だけです。', romaji: 'Mite iru dake desu.', en: 'I\'m just looking, thank you.', note: 'Polite reply if boutique staff greet you closely.' },
    { id: 'shp-3', category: 'shopping', jp: '袋はいりません。', kana: 'ふくろは いりません。', romaji: 'Fukuro wa irimasen.', en: 'I don\'t need a bag.', note: 'Bags cost ¥3–¥5 at konbini and supermarkets.' },
    { id: 'shp-4', category: 'shopping', jp: '袋をお願いします。', kana: 'ふくろを おねがいします。', romaji: 'Fukuro o onegaishimasu.', en: 'A bag, please.', note: 'Say this when staff ask "Fukuro wa goriyō desu ka?"' },
    { id: 'shp-5', category: 'shopping', jp: '温めてください。', kana: 'あたためて ください。', romaji: 'Atatamete kudasai.', en: 'Please heat it up.', note: 'For bento boxes or rice balls at convenience stores.' },
    { id: 'shp-6', category: 'shopping', jp: 'カードは使えますか？', kana: 'カードは つかえますか？', romaji: 'Kādo wa tsukaemasu ka?', en: 'Can I pay by card?', note: 'Some rural ramen stalls and shrines are cash-only.' },
    { id: 'shp-7', category: 'shopping', jp: '現金だけです。', kana: 'げんきん だけです。', romaji: 'Genkin dake desu.', en: 'Cash only.', note: 'What you may hear or see on a small counter sign.' },
    { id: 'shp-8', category: 'shopping', jp: '試着してもいいですか？', kana: 'しちゃく しても いいですか？', romaji: 'Shichaku shite mo ii desu ka?', en: 'May I try this on?', note: 'Remember to take off shoes before stepping inside fitting booths.' },
    { id: 'shp-9', category: 'shopping', jp: '大きいサイズはありますか？', kana: 'おおきい サイズは ありますか？', romaji: 'Ōkii saizu wa arimasu ka?', en: 'Do you have a larger size?', note: 'For smaller size, replace Ōkii with Chiisai (ちいさい).' },
    { id: 'shp-10', category: 'shopping', jp: '免税できますか？', kana: 'めんぜい できますか？', romaji: 'Menzei dekimasu ka?', en: 'Can I get tax-free shopping?', note: 'Bring your physical passport when shopping at department stores or Uniqlo.' },
    { id: 'shp-11', category: 'shopping', jp: 'プレゼント用にお願いします。', kana: 'プレゼントように おねがいします。', romaji: 'Purezento-yō ni onegaishimasu.', en: 'Please wrap it as a gift.', note: 'Japanese gift wrapping is remarkably fast and neat.' },
    { id: 'shp-12', category: 'shopping', jp: 'レシートをください。', kana: 'レシートを ください。', romaji: 'Reshīto o kudasai.', en: 'A receipt, please.', note: 'Keep receipts for tax-free checks or expense tracking.' },
    { id: 'shp-13', category: 'shopping', jp: 'Suicaで払えますか？', kana: 'スイカで はらえますか？', romaji: 'Suika de haraemasu ka?', en: 'Can I pay with Suica?', note: 'Tap your IC card or Apple Wallet Suica on the reader.' },

    // HOTEL & EMERGENCIES (11)
    { id: 'hot-1', category: 'hotel', jp: 'チェックインをお願いします。', kana: 'チェックインを おねがいします。', romaji: 'Chekku in o onegaishimasu.', en: 'I\'d like to check in, please.', note: 'Have your passport ready—hotels are required to copy it.' },
    { id: 'hot-2', category: 'hotel', jp: 'チェックアウトをお願いします。', kana: 'チェックアウトを おねがいします。', romaji: 'Chekku auto o onegaishimasu.', en: 'I\'d like to check out, please.', note: 'Hand over your key card or drop it in the express box.' },
    { id: 'hot-3', category: 'hotel', jp: '荷物を預かってもらえますか？', kana: 'にもつを あずかって もらえますか？', romaji: 'Nimotsu o azukatte moraemasu ka?', en: 'Could you hold my luggage?', note: 'Almost every hotel holds bags before check-in or after check-out.' },
    { id: 'hot-4', category: 'hotel', jp: 'Wi-Fiのパスワードは何ですか？', kana: 'ワイファイの パスワードは なんですか？', romaji: 'Waifai no pasuwādo wa nan desu ka?', en: 'What is the Wi-Fi password?', note: 'Often printed inside the room key sleeve too.' },
    { id: 'hot-5', category: 'hotel', jp: '禁煙の部屋がいいです。', kana: 'きんえんの へやが いいです。', romaji: 'Kin\'en no heya ga ii desu.', en: 'I\'d prefer a non-smoking room.', note: 'Look for 禁煙 (non-smoking) vs 喫煙 (smoking).' },
    { id: 'hot-6', category: 'hotel', jp: '朝食は何時からですか？', kana: 'ちょうしょくは なんじからですか？', romaji: 'Chōshoku wa nanji kara desu ka?', en: 'What time does breakfast start?', note: 'Check-out time question: Chekku auto wa nanji desu ka?' },
    { id: 'hot-7', category: 'hotel', jp: 'タオルをもう一枚ください。', kana: 'タオルを もういちまい ください。', romaji: 'Taoru o mō ichimai kudasai.', en: 'One more towel, please.', note: '-mai is the counter for flat items like towels or tickets.' },
    { id: 'hot-8', category: 'hotel', jp: 'タクシーを呼んでもらえますか？', kana: 'タクシーを よんで もらえますか？', romaji: 'Takushī o yonde moraemasu ka?', en: 'Could you call a taxi for me?', note: 'Hotels can summon a cab directly to the lobby.' },
    { id: 'hot-9', category: 'hotel', jp: '薬局はどこですか？', kana: 'やっきょくは どこですか？', romaji: 'Yakkyoku wa doko desu ka?', en: 'Where is a pharmacy / drugstore?', note: 'Look for the kanji 薬 (medicine).' },
    { id: 'hot-10', category: 'hotel', jp: '体調が悪いです。', kana: 'たいちょうが わるいです。', romaji: 'Taichō ga warui desu.', en: 'I\'m not feeling well.', note: 'Useful at hotel desks if you need clinic advice.' },
    { id: 'hot-11', category: 'hotel', jp: '財布をなくしました。', kana: 'さいふを なくしました。', romaji: 'Saifu o nakushimashita.', en: 'I lost my wallet.', note: 'Swap さいふ (wallet) with パスポート (passport) or スマホ (phone) at a police box (kōban).' },

    // NUMBERS & TIME (12)
    { id: 'num-1', category: 'numbers', jp: '一・二・三・四・五', kana: 'いち・に・さん・よん・ご', romaji: 'ichi, ni, san, yon, go', en: '1, 2, 3, 4, 5', note: 'Four can be yon or shi; yon is preferred for safety and clarity.' },
    { id: 'num-2', category: 'numbers', jp: '六・七・八・九・十', kana: 'ろく・なな・はち・きゅう・じゅう', romaji: 'roku, nana, hachi, kyū, jū', en: '6, 7, 8, 9, 10', note: 'Seven can be nana or shichi; nana is clearer.' },
    { id: 'num-3', category: 'numbers', jp: '百円 (100円)', kana: 'ひゃくえん', romaji: 'hyaku-en', en: '100 yen', note: 'The classic 100-yen coin and 100-yen shop price.' },
    { id: 'num-4', category: 'numbers', jp: '三百円 / 六百円 / 八百円', kana: 'さんびゃくえん / ろっぴゃくえん / はっぴゃくえん', romaji: 'sanbyaku-en / roppyaku-en / happyaku-en', en: '300 / 600 / 800 yen', note: 'Notice the slight sound shifts: byaku and pyaku.' },
    { id: 'num-5', category: 'numbers', jp: '五百円 (500円)', kana: 'ごひゃくえん', romaji: 'gohyaku-en', en: '500 yen', note: 'Japan\'s heaviest coin—great for gachapon and lockers.' },
    { id: 'num-6', category: 'numbers', jp: '千円 (1,000円)', kana: 'せんえん', romaji: 'sen-en', en: '1,000 yen', note: 'Your everyday bill (~$6.50–$7 USD).' },
    { id: 'num-7', category: 'numbers', jp: '三千円 (3,000円)', kana: 'さんぜんえん', romaji: 'sanzen-en', en: '3,000 yen', note: 'Three thousand shifts "sen" to "zen".' },
    { id: 'num-8', category: 'numbers', jp: '一万円 (10,000円)', kana: 'いちまんえん', romaji: 'ichiman-en', en: '10,000 yen', note: 'Man (万) means 10,000 — watch the extra zero!' },
    { id: 'num-9', category: 'numbers', jp: '一つ・二つ・三つ・四つ', kana: 'ひとつ・ふたつ・みっつ・よっつ', romaji: 'hitotsu, futatsu, mittsu, yottsu', en: '1, 2, 3, 4 items', note: 'General counter for ordering food or pastries without memorizing special counters.' },
    { id: 'num-10', category: 'numbers', jp: '今何時ですか？', kana: 'いま なんじですか？', romaji: 'Ima nanji desu ka?', en: 'What time is it now?', note: '-ji means o\'clock, -fun/-pun means minutes.' },
    { id: 'num-11', category: 'numbers', jp: '今日 / 明日 / 昨日', kana: 'きょう / あした / きのう', romaji: 'kyō / ashita / kinō', en: 'Today / Tomorrow / Yesterday', note: 'Essential time words for reservations and trains.' },
    { id: 'num-12', category: 'numbers', jp: '分 (ふん / ぷん)', kana: 'いっぷん / ごふん / じゅっぷん', romaji: 'ippun (1m) / gofun (5m) / juppun (10m)', en: 'Minutes', note: 'You\'ll hear this on train announcements: "Atto gofun" (5 min left).' }
  ];

  const KANJI = [
    // SIGNS & STATIONS (18)
    { id: 'k-de', char: '出', category: 'signs', meaning: 'Exit / Go Out', reading: 'で / しゅつ', romaji: 'de / shutsu', hint: 'Two mountains stacked — pushing out into the open.', example: { jp: '出口', kana: 'でぐち', romaji: 'deguchi', en: 'Exit' } },
    { id: 'k-iri', char: '入', category: 'signs', meaning: 'Enter / Put In', reading: 'い / にゅう', romaji: 'i / nyū', hint: 'A tent flap sloping inward (notice the top curves right, unlike 人).', example: { jp: '入口', kana: 'いりぐち', romaji: 'iriguchi', en: 'Entrance' } },
    { id: 'k-kuchi', char: '口', category: 'signs', meaning: 'Mouth / Gate / Opening', reading: 'くち / ぐち', romaji: 'kuchi / guchi', hint: 'Literally a wide-open square mouth or doorway.', example: { jp: '東口', kana: 'ひがしぐち', romaji: 'higashiguchi', en: 'East Exit' } },
    { id: 'k-eki', char: '駅', category: 'signs', meaning: 'Train Station', reading: 'えき', romaji: 'eki', hint: 'Horse radical on the left (historic relay post) + scale on right.', example: { jp: '東京駅', kana: 'とうきょうえき', romaji: 'Tōkyō-eki', en: 'Tokyo Station' } },
    { id: 'k-kita', char: '北', category: 'signs', meaning: 'North', reading: 'きた / ほく', romaji: 'kita / hoku', hint: 'Two people turning their backs to the cold north wind.', example: { jp: '北口', kana: 'きたぐち', romaji: 'kitaguchi', en: 'North Exit' } },
    { id: 'k-minami', char: '南', category: 'signs', meaning: 'South', reading: 'みなみ / なん', romaji: 'minami / nan', hint: 'A warm southern lantern hanging under a shelter.', example: { jp: '南口', kana: 'みなみぐち', romaji: 'minamiguchi', en: 'South Exit' } },
    { id: 'k-higashi', char: '東', category: 'signs', meaning: 'East', reading: 'ひがし / とう', romaji: 'higashi / tō', hint: 'The sun (日) rising behind a tree (木) in the east.', example: { jp: '東京', kana: 'とうきょう', romaji: 'Tōkyō', en: 'Tokyo (Eastern Capital)' } },
    { id: 'k-nishi', char: '西', category: 'signs', meaning: 'West', reading: 'にし / せい', romaji: 'nishi / sei', hint: 'A bird settling back into its nest at sunset in the west.', example: { jp: '関西', kana: 'かんさい', romaji: 'Kansai', en: 'Kansai (Osaka/Kyoto region)' } },
    { id: 'k-hidari', char: '左', category: 'signs', meaning: 'Left', reading: 'ひだり', romaji: 'hidari', hint: 'Hand holding an I-beam carpenter square ("エ" looks like the E in "left").', example: { jp: '左側', kana: 'ひだりがわ', romaji: 'hidarigawa', en: 'Left side' } },
    { id: 'k-migi', char: '右', category: 'signs', meaning: 'Right', reading: 'みぎ', romaji: 'migi', hint: 'Hand bringing food to the mouth (口 inside = eat with Right hand).', example: { jp: '右折', kana: 'うせつ', romaji: 'usetsu', en: 'Right turn' } },
    { id: 'k-ue', char: '上', category: 'signs', meaning: 'Up / Above / Floor', reading: 'うえ / じょう', romaji: 'ue / jō', hint: 'A marker pointing UP above the ground line.', example: { jp: '上り', kana: 'のぼり', romaji: 'nobori', en: 'Upbound / Escalator Up' } },
    { id: 'k-shita', char: '下', category: 'signs', meaning: 'Down / Below', reading: 'した / か', romaji: 'shita / ka', hint: 'A marker hanging DOWN beneath the ceiling line.', example: { jp: '地下鉄', kana: 'ちかてつ', romaji: 'chikatetsu', en: 'Subway (underground rail)' } },
    { id: 'k-naka', char: '中', category: 'signs', meaning: 'Middle / Inside / Central', reading: 'なか / ちゅう', romaji: 'naka / chū', hint: 'A vertical arrow slicing straight through the center of a box.', example: { jp: '中央口', kana: 'ちゅうおうぐち', romaji: 'chūōguchi', en: 'Central Exit' } },
    { id: 'k-to', char: '止', category: 'signs', meaning: 'Stop', reading: 'と / し', romaji: 'to / shi', hint: 'A footprint stopping flat on the road.', example: { jp: '止まれ', kana: 'とまれ', romaji: 'tomare', en: 'STOP (road sign)' } },
    { id: 'k-kin', char: '禁', category: 'signs', meaning: 'Forbidden / Prohibited', reading: 'きん', romaji: 'kin', hint: 'Two trees over an altar — sacred "Do Not Enter" sign.', example: { jp: '禁煙', kana: 'きんえん', romaji: 'kin\'en', en: 'No Smoking' } },
    { id: 'k-shin', char: '新', category: 'signs', meaning: 'New', reading: 'しん / あたら', romaji: 'shin / atara', hint: 'Standing tree + axe cutting fresh new wood.', example: { jp: '新幹線', kana: 'しんかんせん', romaji: 'Shinkansen', en: 'Bullet Train' } },
    { id: 'k-den', char: '電', category: 'signs', meaning: 'Electricity / Electric', reading: 'でん', romaji: 'den', hint: 'Rain clouds above + a lightning bolt trailing below.', example: { jp: '電車', kana: 'でんしゃ', romaji: 'densha', en: 'Train' } },
    { id: 'k-hito', char: '人', category: 'signs', meaning: 'Person / People', reading: 'ひと / じん / にん', romaji: 'hito / jin / nin', hint: 'Two legs walking upright.', example: { jp: '大人', kana: 'おとな', romaji: 'otona', en: 'Adult (big person)' } },

    // FOOD & MENUS (18)
    { id: 'k-mizu', char: '水', category: 'food', meaning: 'Water', reading: 'みず / すい', romaji: 'mizu / sui', hint: 'A flowing river in the middle with splashes on both sides.', example: { jp: 'お水', kana: 'おみず', romaji: 'omizu', en: 'Drinking water' } },
    { id: 'k-cha', char: '茶', category: 'food', meaning: 'Tea', reading: 'ちゃ', romaji: 'cha', hint: 'Leaves under a roof — dried tea leaves.', example: { jp: 'お茶', kana: 'おちゃ', romaji: 'ocha', en: 'Green tea' } },
    { id: 'k-sake', char: '酒', category: 'food', meaning: 'Alcohol / Sake', reading: 'さけ / しゅ', romaji: 'sake / shu', hint: 'Water drops on the left + a fermentation jar on the right.', example: { jp: 'お酒', kana: 'おさけ', romaji: 'osake', en: 'Alcoholic drinks' } },
    { id: 'k-niku', char: '肉', category: 'food', meaning: 'Meat', reading: 'にく', romaji: 'niku', hint: 'Slices of meat hanging inside a butcher frame.', example: { jp: '焼肉', kana: 'やきにく', romaji: 'yakiniku', en: 'Grilled BBQ meat' } },
    { id: 'k-sakana', char: '魚', category: 'food', meaning: 'Fish', reading: 'さかな / ぎょ', romaji: 'sakana / gyo', hint: 'Fish head, scaled body, and four tail fins at the bottom.', example: { jp: '焼き魚', kana: 'やきざかな', romaji: 'yakizakana', en: 'Grilled fish' } },
    { id: 'k-ushi', char: '牛', category: 'food', meaning: 'Beef / Cow', reading: 'うし / ぎゅう', romaji: 'ushi / gyū', hint: 'A cow head with one horn sticking out on top left.', example: { jp: '牛肉', kana: 'ぎゅうにく', romaji: 'gyūniku', en: 'Beef' } },
    { id: 'k-buta', char: '豚', category: 'food', meaning: 'Pork / Pig', reading: 'ぶた / とん', romaji: 'buta / ton', hint: 'Meat radical on left + plump piglet body on right.', example: { jp: '豚カツ', kana: 'とんかつ', romaji: 'tonkatsu', en: 'Breaded pork cutlet' } },
    { id: 'k-tori', char: '鳥', category: 'food', meaning: 'Chicken / Bird', reading: 'とり / ちょう', romaji: 'tori / chō', hint: 'A bird perched with beak, eye, feathers, and four claws.', example: { jp: '焼き鳥', kana: 'やきとり', romaji: 'yakitori', en: 'Grilled chicken skewers' } },
    { id: 'k-kara', char: '辛', category: 'food', meaning: 'Spicy / Hot', reading: 'から', romaji: 'kara', hint: 'A sharp chili needle standing upright.', example: { jp: '辛口', kana: 'からくち', romaji: 'karakuchi', en: 'Spicy (or dry sake)' } },
    { id: 'k-ama', char: '甘', category: 'food', meaning: 'Sweet', reading: 'あま', romaji: 'ama', hint: 'Something sweet resting inside a mouth.', example: { jp: '甘口', kana: 'あまくち', romaji: 'amakuchi', en: 'Mild / sweet flavor' } },
    { id: 'k-atsu', char: '熱', category: 'food', meaning: 'Hot (temperature)', reading: 'あつ / ねつ', romaji: 'atsu / netsu', hint: 'Four little flames burning across the bottom!', example: { jp: '熱い', kana: 'あつい', romaji: 'atsui', en: 'Hot (drink / dish)' } },
    { id: 'k-tsume', char: '冷', category: 'food', meaning: 'Cold / Iced / Chilled', reading: 'つめ / れい', romaji: 'tsume / rei', hint: 'Two ice drops on the left chilling the frame.', example: { jp: '冷たい', kana: 'つめたい', romaji: 'tsumetai', en: 'Cold / iced' } },
    { id: 'k-men', char: '麺', category: 'food', meaning: 'Noodles', reading: 'めん', romaji: 'men', hint: 'Wheat radical on the left + face/dough on right.', example: { jp: '麺大盛り', kana: 'めんおおもり', romaji: 'men ōmori', en: 'Large portion of noodles' } },
    { id: 'k-meshi', char: '飯', category: 'food', meaning: 'Cooked Rice / Meal', reading: 'はん / めし', romaji: 'han / meshi', hint: 'Food radical on left — every set meal has rice.', example: { jp: 'ご飯', kana: 'ごはん', romaji: 'gohan', en: 'Steamed rice / meal' } },
    { id: 'k-don', char: '丼', category: 'food', meaning: 'Rice Bowl (Donburi)', reading: 'どん', romaji: 'don', hint: 'A deep well/bowl with a morsel dropped inside!', example: { jp: '牛丼', kana: 'ぎゅうどん', romaji: 'gyūdon', en: 'Beef rice bowl' } },
    { id: 'k-dai', char: '大', category: 'food', meaning: 'Large / Big', reading: 'おお / だい', romaji: 'ō / dai', hint: 'A person stretching arms wide to show "BIG".', example: { jp: '大盛り', kana: 'おおもり', romaji: 'ōmori', en: 'Large size / extra portion' } },
    { id: 'k-sho', char: '小', category: 'food', meaning: 'Small', reading: 'ちい / しょう', romaji: 'chii / shō', hint: 'A small pinched piece flanked by tiny dots.', example: { jp: '小盛り', kana: 'こもり', romaji: 'komori', en: 'Small size' } },
    { id: 'k-yasu', char: '安', category: 'food', meaning: 'Cheap / Inexpensive / Safe', reading: 'やす / あん', romaji: 'yasu / an', hint: 'A roof keeping things calm and affordable.', example: { jp: '安い', kana: 'やすい', romaji: 'yasui', en: 'Good value / cheap' } },

    // DOORS, MONEY & PRACTICAL SIGNS (18)
    { id: 'k-en', char: '円', category: 'practical', meaning: 'Yen (Currency)', reading: 'えん', romaji: 'en', hint: 'A tidy window frame holding a coin.', example: { jp: '五百円', kana: 'ごひゃくえん', romaji: 'gohyaku-en', en: '500 yen' } },
    { id: 'k-taka', char: '高', category: 'practical', meaning: 'Expensive / Tall / High', reading: 'たか / こう', romaji: 'taka / kō', hint: 'A tall multi-story pagoda tower.', example: { jp: '高い', kana: 'たかい', romaji: 'takai', en: 'Expensive / tall' } },
    { id: 'k-mu', char: '無', category: 'practical', meaning: 'None / Free / Without', reading: 'む / な', romaji: 'mu / na', hint: 'Look for 無料 (Free!) on Wi-Fi or museum signs.', example: { jp: '無料', kana: 'むりょう', romaji: 'muryō', en: 'Free (no fee)' } },
    { id: 'k-yu', char: '有', category: 'practical', meaning: 'Available / Paid / Exists', reading: 'ゆう / あ', romaji: 'yū / a', hint: 'Paired with 料 as 有料 ("fee required").', example: { jp: '有料', kana: 'ゆうりょう', romaji: 'yūryō', en: 'Paid / Fee required' } },
    { id: 'k-ryo', char: '料', category: 'practical', meaning: 'Fee / Charge / Ingredient', reading: 'りょう', romaji: 'ryō', hint: 'Rice grains measured out by a ladle.', example: { jp: '入場料', kana: 'にゅうじょうりょう', romaji: 'nyūjōryō', en: 'Admission fee' } },
    { id: 'k-otoko', char: '男', category: 'practical', meaning: 'Men (Restroom)', reading: 'おとこ / だん', romaji: 'otoko / dan', hint: 'Rice field (田) over strength (力). Usually blue at restrooms.', example: { jp: '男性', kana: 'だんせい', romaji: 'dansei', en: 'Men\'s restroom' } },
    { id: 'k-onna', char: '女', category: 'practical', meaning: 'Women (Restroom)', reading: 'おんな / じょ', romaji: 'onna / jo', hint: 'Graceful kneeling silhouette. Usually red at restrooms.', example: { jp: '女性', kana: 'じょせい', romaji: 'josei', en: 'Women\'s restroom' } },
    { id: 'k-osu', char: '押', category: 'practical', meaning: 'Push (Door / Button)', reading: 'お', romaji: 'o', hint: 'Hand radical on the left pushing flat against a panel.', example: { jp: '押す', kana: 'おす', romaji: 'osu', en: 'Push' } },
    { id: 'k-hiku', char: '引', category: 'practical', meaning: 'Pull (Door)', reading: 'ひ', romaji: 'hi', hint: 'A bow being pulled taut with a vertical string.', example: { jp: '引く', kana: 'ひく', romaji: 'hiku', en: 'Pull' } },
    { id: 'k-aku', char: '開', category: 'practical', meaning: 'Open (Door / Shop)', reading: 'あ / ひら / かい', romaji: 'a / hira / kai', hint: 'Two hands pushing open double gate doors (門).', example: { jp: '開く', kana: 'ひらく', romaji: 'hiraku', en: 'Open (elevator button)' } },
    { id: 'k-shi', char: '閉', category: 'practical', meaning: 'Close / Shut', reading: 'し / へい', romaji: 'shi / hei', hint: 'Double gate doors (門) latched shut with a bolt.', example: { jp: '閉まる', kana: 'しまる', romaji: 'shimaru', en: 'Close (elevator button)' } },
    { id: 'k-yasumi', char: '休', category: 'practical', meaning: 'Closed / Holiday / Rest', reading: 'やす / きゅう', romaji: 'yasu / kyū', hint: 'A person (亻) resting beside a shade tree (木).', example: { jp: '定休日', kana: 'ていきゅうび', romaji: 'teikyūbi', en: 'Regular closed day' } },
    { id: 'k-ei', char: '営', category: 'practical', meaning: 'Operate / In Business', reading: 'えい', romaji: 'ei', hint: 'Lights glowing above a shop counter.', example: { jp: '営業中', kana: 'えいぎょうちゅう', romaji: 'eigyōchū', en: 'Open for business!' } },
    { id: 'k-gyo', char: '業', category: 'practical', meaning: 'Business / Trade', reading: 'ぎょう', romaji: 'gyō', hint: 'Seen together with 営 as 営業中 (Open Now).', example: { jp: '営業時間', kana: 'えいぎょうじかん', romaji: 'eigyō jikan', en: 'Business hours' } },
    { id: 'k-ji', char: '時', category: 'practical', meaning: 'Hour / O\'Clock / Time', reading: 'じ / とき', romaji: 'ji / toki', hint: 'Sun (日) measuring out temple bell hours.', example: { jp: '何時', kana: 'なんじ', romaji: 'nanji', en: 'What time?' } },
    { id: 'k-fun', char: '分', category: 'practical', meaning: 'Minute / Part / Understand', reading: 'ふん / ぷん / わ', romaji: 'fun / pun / wa', hint: 'A knife dividing an hour into smaller minutes.', example: { jp: '五分', kana: 'ごふん', romaji: 'gofun', en: '5 minutes' } },
    { id: 'k-byo', char: '病', category: 'practical', meaning: 'Illness / Hospital', reading: 'びょう', romaji: 'byō', hint: 'Sickness shelter radical wrapping around inside.', example: { jp: '病院', kana: 'びょういん', romaji: 'byōin', en: 'Hospital' } },
    { id: 'k-kusuri', char: '薬', category: 'practical', meaning: 'Medicine / Pharmacy', reading: 'くすり / やく', romaji: 'kusuri / yaku', hint: 'Healing grass herbs over "comfort/pleasure" (楽).', example: { jp: '薬局', kana: 'やっきょく', romaji: 'yakkyoku', en: 'Pharmacy' } }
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
          choices: [
            { jp: '二人です。', romaji: 'Futari desu.', en: 'Two people.', isCorrect: true, feedback: 'Perfect! "Futari desu" (two people) or "Hitori desu" (one person) is natural and clear.' },
            { jp: 'お会計お願いします。', romaji: 'Okaikei onegaishimasu.', en: 'Check, please.', isCorrect: false, feedback: 'Not yet — you just walked in! First tell them how many people.' },
            { jp: '駅はどこですか？', romaji: 'Eki wa doko desu ka?', en: 'Where is the station?', isCorrect: false, feedback: 'That asks for the train station instead of seating.' }
          ]
        },
        {
          staffJp: 'こちらへどうぞ。ご注文はお決まりですか？',
          staffRomaji: 'Kochira e dōzo. Gochūmon wa okimari desu ka?',
          staffEn: 'Right this way. Are you ready to order?',
          choices: [
            { jp: 'とんこつラーメンを二つください。', romaji: 'Tonkotsu rāmen o futatsu kudasai.', en: 'Two tonkotsu ramen, please.', isCorrect: true, feedback: 'Spot on! Using "X o [count] kudasai" works at almost every restaurant.' },
            { jp: '袋はいりません。', romaji: 'Fukuro wa irimasen.', en: 'I don\'t need a bag.', isCorrect: false, feedback: 'That is for convenience store checkout, not ordering a bowl of ramen.' },
            { jp: 'チェックインをお願いします。', romaji: 'Chekku in o onegaishimasu.', en: 'I\'d like to check in.', isCorrect: false, feedback: 'Save check-in for your hotel desk!' }
          ]
        },
        {
          staffJp: 'はい、かしこまりました。お水はセルフサービスです。',
          staffRomaji: 'Hai, kashikomarimashita. Omizu wa serufu sābisu desu.',
          staffEn: 'Understood. Water is self-service.',
          choices: [
            { jp: '分かりました。ありがとうございます。', romaji: 'Wakarimashita. Arigatō gozaimasu.', en: 'Got it. Thank you.', isCorrect: true, feedback: 'Great natural response! Many ramen shops have water pitchers on the counter.' },
            { jp: '千円札だけですか？', romaji: 'Sen\'ensatsu dake desu ka?', en: 'Only 1,000-yen bills?', isCorrect: false, feedback: 'They were telling you where the water is, not asking about cash.' },
            { jp: '禁煙ですか？', romaji: 'Kin\'en desu ka?', en: 'Is it non-smoking?', isCorrect: false, feedback: 'That asks about smoking rules rather than acknowledging self-service water.' }
          ]
        },
        {
          staffJp: 'お待たせしました！ごゆっくりどうぞ。',
          staffRomaji: 'Omatase shimashita! Goyukkuri dōzo.',
          staffEn: 'Sorry for the wait! Please enjoy your meal.',
          choices: [
            { jp: 'いただきます！おいしいです！', romaji: 'Itadakimasu! Oishii desu!', en: 'Thank you for the food! Delicious!', isCorrect: true, feedback: 'Scenario complete! And when you leave, say "Gochisōsama deshita!"' },
            { jp: '終電は何時ですか？', romaji: 'Shūden wa nanji desu ka?', en: 'When is the last train?', isCorrect: false, feedback: 'Wait until after dinner to check train times!' },
            { jp: '試着してもいいですか？', romaji: 'Shichaku shite mo ii desu ka?', en: 'May I try this on?', isCorrect: false, feedback: 'Haha — you definitely don\'t try on ramen!' }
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
          choices: [
            { jp: 'はい、お願いします。', romaji: 'Hai, onegaishimasu.', en: 'Yes, please.', isCorrect: true, feedback: 'Quick and polite! If you don\'t want it heated, say "Daijōbu desu".' },
            { jp: '二人です。', romaji: 'Futari desu.', en: 'Two people.', isCorrect: false, feedback: 'They asked if you want your bento microwaved, not party size.' },
            { jp: '北口はどこですか？', romaji: 'Kitaguchi wa doko desu ka?', en: 'Where is the North Exit?', isCorrect: false, feedback: 'They are asking about heating your meal.' }
          ]
        },
        {
          staffJp: 'レジ袋はご利用ですか？',
          staffRomaji: 'Rejibukuro wa goriyō desu ka?',
          staffEn: 'Would you like a shopping bag?',
          choices: [
            { jp: 'いいえ、大丈夫です。', romaji: 'Iie, daijōbu desu.', en: 'No, I\'m fine (no bag needed).', isCorrect: true, feedback: 'Natural! "Daijōbu desu" is the smoothest polite way to decline a bag.' },
            { jp: 'お会計お願いします。', romaji: 'Okaikei onegaishimasu.', en: 'Check, please.', isCorrect: false, feedback: 'You are already at the register — answer about the bag.' },
            { jp: 'チェックアウトをお願いします。', romaji: 'Chekku auto o onegaishimasu.', en: 'Check out, please.', isCorrect: false, feedback: 'That\'s for hotels, not convenience store registers.' }
          ]
        },
        {
          staffJp: 'お箸はお付けしますか？',
          staffRomaji: 'Ohashi wa otsuke shimasu ka?',
          staffEn: 'Do you need chopsticks?',
          choices: [
            { jp: 'はい、一つお願いします。', romaji: 'Hai, hitotsu onegaishimasu.', en: 'Yes, one pair please.', isCorrect: true, feedback: 'Great! Telling them "hitotsu" (one) helps if you bought multiple items.' },
            { jp: 'ホテルに荷物を預けたいです。', romaji: 'Hoteru ni nimotsu o azuketai desu.', en: 'I want to store luggage at the hotel.', isCorrect: false, feedback: 'They offered chopsticks ("ohashi").' },
            { jp: '試着室はどこですか？', romaji: 'Shichakushitsu wa doko desu ka?', en: 'Where is the fitting room?', isCorrect: false, feedback: 'Not at a convenience store!' }
          ]
        },
        {
          staffJp: '合計で680円になります。お支払い方法は？',
          staffRomaji: 'Gōkei de roppyaku-hachijū-en ni narimasu. Oshiharai hōhō wa?',
          staffEn: 'The total is 680 yen. How would you like to pay?',
          choices: [
            { jp: 'Suicaでお願いします。', romaji: 'Suika de onegaishimasu.', en: 'With Suica (IC card), please.', isCorrect: true, feedback: 'Scenario complete! Just tap your card or phone on the glowing terminal.' },
            { jp: '英語のメニューはありますか？', romaji: 'Eigo no menyū wa arimasu ka?', en: 'Do you have an English menu?', isCorrect: false, feedback: 'They asked how you\'d like to pay the ¥680 total.' },
            { jp: 'おいしいです！', romaji: 'Oishii desu!', en: 'It\'s delicious!', isCorrect: false, feedback: 'Wait until you eat the bento first!' }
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
          choices: [
            { jp: 'すみません、渋谷行きの電車は何番線ですか？', romaji: 'Sumimasen, Shibuya-iki no densha wa nanbansen desu ka?', en: 'Excuse me, which platform is the train to Shibuya?', isCorrect: true, feedback: 'Crystal clear! "[Destination]-iki no densha wa nanbansen desu ka?" works at every station.' },
            { jp: 'ラーメンをください。', romaji: 'Rāmen o kudasai.', en: 'Ramen, please.', isCorrect: false, feedback: 'Ask the station attendant about your train or platform instead.' },
            { jp: '温めてください。', romaji: 'Atatamete kudasai.', en: 'Heat it up, please.', isCorrect: false, feedback: 'That\'s for konbini food, not station info!' }
          ]
        },
        {
          staffJp: '山手線の3番線ですよ。あちらのエスカレーターで上がってください。',
          staffRomaji: 'Yamanote-sen no sanbansen desu yo. Achira no esukarētā de agatte kudasai.',
          staffEn: 'It\'s Yamanote Line, Platform 3. Please go up that escalator over there.',
          choices: [
            { jp: 'ありがとうございます。乗り換えは必要ですか？', romaji: 'Arigatō gozaimasu. Norikae wa hitsuyō desu ka?', en: 'Thank you. Do I need to transfer?', isCorrect: true, feedback: 'Smart follow-up! Confirming transfers ("norikae") saves you from missed stops.' },
            { jp: 'いいえ、袋はいりません。', romaji: 'Iie, fukuro wa irimasen.', en: 'No, I don\'t need a bag.', isCorrect: false, feedback: 'They just gave you Platform 3 directions.' },
            { jp: '別々にお願いします。', romaji: 'Betsubetsu ni onegaishimasu.', en: 'Separate checks, please.', isCorrect: false, feedback: 'No restaurant bill here.' }
          ]
        },
        {
          staffJp: '乗り換えなしで行けますよ。ICカードはお持ちですか？',
          staffRomaji: 'Norikae nashi de ikemasu yo. Aishī kādo wa omochi desu ka?',
          staffEn: 'You can go directly with no transfers. Do you have an IC card?',
          choices: [
            { jp: 'はい、チャージしたいですが、どこですか？', romaji: 'Hai, chāji shitai desu ga, doko desu ka?', en: 'Yes, I want to top it up—where is the machine?', isCorrect: true, feedback: 'Great! Look for the pink or green IC Charge kiosks near the ticket gates.' },
            { jp: 'アレルギーがあります。', romaji: 'Arerugī ga arimasu.', en: 'I have an allergy.', isCorrect: false, feedback: 'They asked if you have an IC card (Suica/Pasmo).' },
            { jp: 'お箸をお願いします。', romaji: 'Ohashi o onegaishimasu.', en: 'Chopsticks, please.', isCorrect: false, feedback: 'Focus on the IC transit card question!' }
          ]
        },
        {
          staffJp: 'あそこの緑の券売機でチャージできます。気をつけて！',
          staffRomaji: 'Asoko no midori no kenbaiki de chāji dekimasu. Ki o tsukete!',
          staffEn: 'You can top up at the green ticket machine over there. Have a safe trip!',
          choices: [
            { jp: '助かりました！ありがとうございます。', romaji: 'Tasukarimashita! Arigatō gozaimasu.', en: 'You saved me! Thank you very much.', isCorrect: true, feedback: 'Scenario complete! "Tasukarimashita" is a warm, natural way to thank someone who helped.' },
            { jp: '見ているだけです。', romaji: 'Mite iru dake desu.', en: 'I\'m just looking.', isCorrect: false, feedback: 'Thank them before heading to the green ticket machine.' },
            { jp: 'ごちそうさまでした。', romaji: 'Gochisōsama deshita.', en: 'Thanks for the meal.', isCorrect: false, feedback: 'Save "Gochisōsama" for after eating!' }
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
          choices: [
            { jp: 'はい、予約しています。チェックインをお願いします。', romaji: 'Hai, yoyaku shite imasu. Chekku in o onegaishimasu.', en: 'Yes, I have a reservation. Check-in, please.', isCorrect: true, feedback: 'Smooth and polite! Have your passport handy next.' },
            { jp: '辛くないですか？', romaji: 'Karakunai desu ka?', en: 'Is it not spicy?', isCorrect: false, feedback: 'You\'re at the hotel front desk, not a curry shop!' },
            { jp: '何番線ですか？', romaji: 'Nanbansen desu ka?', en: 'Which platform is it?', isCorrect: false, feedback: 'Confirm your reservation and check-in first.' }
          ]
        },
        {
          staffJp: '恐れ入りますが、パスポートを拝見できますか？',
          staffRomaji: 'Osoreirimasu ga, pasupōto o haiken dekimasu ka?',
          staffEn: 'Excuse me, may I see your passport?',
          choices: [
            { jp: 'はい、どうぞ。禁煙の部屋ですよね？', romaji: 'Hai, dōzo. Kin\'en no heya desu yo ne?', en: 'Here you go. It\'s a non-smoking room, right?', isCorrect: true, feedback: 'Nice! Always good to double-check "Kin\'en" (non-smoking) when checking in.' },
            { jp: 'いいえ、分かりません。', romaji: 'Iie, wakarimasen.', en: 'No, I don\'t understand.', isCorrect: false, feedback: 'They politely asked for your "pasupōto" (passport).' },
            { jp: '持ち帰りできますか？', romaji: 'Mochikaeri dekimasu ka?', en: 'Can I take it to go?', isCorrect: false, feedback: 'You can\'t take a hotel room for takeout!' }
          ]
        },
        {
          staffJp: 'はい、禁煙のお部屋です。朝食は7時から9時半までです。',
          staffRomaji: 'Hai, kin\'en no oheya desu. Chōshoku wa shichiji kara kujihan made desu.',
          staffEn: 'Yes, it\'s non-smoking. Breakfast is from 7:00 to 9:30.',
          choices: [
            { jp: 'ありがとうございます。Wi-Fiのパスワードは何ですか？', romaji: 'Arigatō gozaimasu. Waifai no pasuwādo wa nan desu ka?', en: 'Thank you. What is the Wi-Fi password?', isCorrect: true, feedback: 'Very practical question to ask right at check-in!' },
            { jp: '財布をなくしました。', romaji: 'Saifu o nakushimashita.', en: 'I lost my wallet.', isCorrect: false, feedback: 'Only say this if you actually lost your wallet!' },
            { jp: 'ここで降ります。', romaji: 'Koko de orimasu.', en: 'I\'ll get off here.', isCorrect: false, feedback: 'That\'s for stepping out of a taxi.' }
          ]
        },
        {
          staffJp: 'カードキーのケースに書いてあります。ごゆっくりお休みください。',
          staffRomaji: 'Kādo kī no kēsu ni kaite arimasu. Goyukkuri oyasumi kudasai.',
          staffEn: 'It\'s written on your key card sleeve. Please rest comfortably.',
          choices: [
            { jp: 'ありがとうございます。荷物を部屋に運んでもいいですか？', romaji: 'Arigatō gozaimasu. Nimotsu o heya ni hakonde mo ii desu ka?', en: 'Thank you. May I take my bags up to the room now?', isCorrect: true, feedback: 'Scenario complete! Enjoy your stay in Kyoto.' },
            { jp: '生ビールをください。', romaji: 'Nama bīru o kudasai.', en: 'A draft beer, please.', isCorrect: false, feedback: 'Save the draft beer for dinner!' },
            { jp: '免税できますか？', romaji: 'Menzei dekimasu ka?', en: 'Is tax-free available?', isCorrect: false, feedback: 'Hotel rooms are not tax-free.' }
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
          choices: [
            { jp: 'アイスコーヒーを一つください。', romaji: 'Aisu kōhī o hitotsu kudasai.', en: 'One iced coffee, please.', isCorrect: true, feedback: 'Clear and easy! Use "Hotto kōhī" if you prefer hot.' },
            { jp: '薬局はどこですか？', romaji: 'Yakkyoku wa doko desu ka?', en: 'Where is the pharmacy?', isCorrect: false, feedback: 'Order your drink at the café counter first.' },
            { jp: '荷物を預かってもらえますか？', romaji: 'Nimotsu o azukatte moraemasu ka?', en: 'Can you hold my luggage?', isCorrect: false, feedback: 'Cafés generally don\'t hold suitcases like hotels do.' }
          ]
        },
        {
          staffJp: '店内でお召し上がりですか？お持ち帰りですか？',
          staffRomaji: 'Tennai de omeshiagari desu ka? Omochikaeri desu ka?',
          staffEn: 'Is that for here (dine-in) or to go?',
          choices: [
            { jp: 'ここで飲みます。', romaji: 'Koko de nomimasu.', en: 'I\'ll drink it here (dine-in).', isCorrect: true, feedback: 'Spot on! Or say "Mochikaeri de" (Takeout) if you\'re walking out.' },
            { jp: '見ているだけです。', romaji: 'Mite iru dake desu.', en: 'I\'m just looking.', isCorrect: false, feedback: 'You already ordered coffee — let them know here or to-go.' },
            { jp: '左に曲がってください。', romaji: 'Hidari ni magatte kudasai.', en: 'Please turn left.', isCorrect: false, feedback: 'That\'s a taxi direction.' }
          ]
        },
        {
          staffJp: 'かしこまりました。520円です。',
          staffRomaji: 'Kashikomarimashita. Gohyaku-nijū-en desu.',
          staffEn: 'Certainly. That is 520 yen.',
          choices: [
            { jp: 'クレジットカードは使えますか？', romaji: 'Kurejitto kādo wa tsukaemasu ka?', en: 'Can I use a credit card?', isCorrect: true, feedback: 'Smart check—smaller retro cafés in Japan are sometimes cash-only.' },
            { jp: '終電は何時ですか？', romaji: 'Shūden wa nanji desu ka?', en: 'When is the last train?', isCorrect: false, feedback: 'Focus on paying the ¥520 bill first.' },
            { jp: '肉は食べられません。', romaji: 'Niku wa taberaremasen.', en: 'I can\'t eat meat.', isCorrect: false, feedback: 'Only coffee was ordered!' }
          ]
        },
        {
          staffJp: 'はい、使えますよ！レシートはいかがですか？',
          staffRomaji: 'Hai, tsukaemasu yo! Reshīto wa ikaga desu ka?',
          staffEn: 'Yes, cards are fine! Would you like a receipt?',
          choices: [
            { jp: 'お願いします。ありがとうございます！', romaji: 'Onegaishimasu. Arigatō gozaimasu!', en: 'Yes please. Thank you!', isCorrect: true, feedback: 'Scenario complete! You just ordered, chose dine-in, and paid smoothly.' },
            { jp: 'トイレはどこですか？', romaji: 'Toire wa doko desu ka?', en: 'Where is the restroom?', isCorrect: false, feedback: 'Answer about the receipt first, then ask for the restroom.' },
            { jp: '自由席ですか？', romaji: 'Jiyūseki desu ka?', en: 'Is it non-reserved seating?', isCorrect: false, feedback: 'That\'s for Shinkansen bullet trains!' }
          ]
        }
      ]
    }
  ];

  return {
    STUDY_PLAN,
    HIRAGANA,
    HIRAGANA_DAKUTEN,
    KATAKANA,
    KATAKANA_DAKUTEN,
    KANA_WORDS,
    PATTERN_TEMPLATES,
    PHRASES,
    KANJI,
    ROLEPLAYS
  };
})();
