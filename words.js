'use strict';

// Curated atlas of 1159 attested world words, micro-seasons, weather & aesthetic terms.
// Original 163 v001 entries preserved verbatim in exact ID order; expanded in v002 Beta.
// Glosses are provided in Traditional Chinese (zh) and English (en); other UI locales fall back to en.
const WORLD_WORDS = [
  {
    id: "komorebi",
    term: "Komorebi",
    script: "木漏れ日",
    pron: "ko-mo-re-bi",
    origin: { zh: "日文", en: "Japanese" },
    tag: "light",
    meaning: {
      zh: "陽光穿過層疊樹葉縫隙，在地面與衣肩搖晃的斑駁光影。",
      en: "Sunlight sifting through moving tree leaves, scattering shifting dapples of light below."
    },
    note: {
      zh: "由「木」（樹）、「漏れ」（漏出）與「日」（陽光）組成。",
      en: "Compound of ko (tree), more (leaking through), and bi (sunlight)."
    },
    query: "\"komorebi\" 木漏れ日 Japanese word meaning etymology"
  },
  {
    id: "kintsugi",
    term: "Kintsugi",
    script: "金継ぎ",
    pron: "kin-tsu-gi",
    origin: { zh: "日文", en: "Japanese" },
    tag: "craft",
    meaning: {
      zh: "以生漆調和金粉修補破裂陶器，不遮掩裂痕，反讓修補處成為器物履歷的一部分。",
      en: "Mending broken pottery with lacquer dusted in gold, treating the repaired seam as part of the object’s history."
    },
    note: {
      zh: "「金」（金粉）＋「継ぎ」（接合），又稱金繕（kintsukuroi）。",
      en: "From kin (gold) and tsugi (joinery); also called kintsukuroi."
    },
    query: "\"kintsugi\" 金継ぎ Japanese craft history"
  },
  {
    id: "wabi-sabi",
    term: "Wabi-sabi",
    script: "侘寂",
    pron: "wa-bi sa-bi",
    origin: { zh: "日文", en: "Japanese" },
    tag: "craft",
    meaning: {
      zh: "在簡素、微缺、歷經歲月磨損的事物裡，看見安靜而不張揚的質地。",
      en: "Quiet appreciation of simplicity, slight imperfection, and the gentle patina left by time."
    },
    note: {
      zh: "「侘」偏重質樸少物，「寂」指向時間沉澱後的沈靜感。",
      en: "Wabi evokes austere simplicity; sabi evokes calm beauty weathered by age."
    },
    query: "\"wabi-sabi\" 侘寂 Japanese aesthetics meaning"
  },
  {
    id: "mono-no-aware",
    term: "Mono no aware",
    script: "物の哀れ",
    pron: "mo-no no a-wa-re",
    origin: { zh: "日文", en: "Japanese" },
    tag: "memory",
    meaning: {
      zh: "明白萬物終將凋零或流逝，因此對眼前一瞬生出溫柔而微酸的憐惜。",
      en: "A gentle, bittersweet tenderness toward things precisely because they pass away."
    },
    note: {
      zh: "江戶時代國學者本居宣長用以闡釋《源氏物語》的核心審美。",
      en: "Formulated as a literary aesthetic by Motoori Norinaga in his study of The Tale of Genji."
    },
    query: "\"mono no aware\" 物の哀れ Motoori Norinaga meaning"
  },
  {
    id: "yugen",
    term: "Yūgen",
    script: "幽玄",
    pron: "yoo-gen",
    origin: { zh: "日文", en: "Japanese" },
    tag: "nature",
    meaning: {
      zh: "言說未盡之處所蘊藏的幽深餘韻，如遠山薄霧遮住一半輪廓，越看越靜。",
      en: "Profound grace held just beneath the surface—what is sensed rather than plainly shown."
    },
    note: {
      zh: "借自漢語「幽玄」，後成為和歌與能劇中重要的留白美學。",
      en: "Borrowed from Classical Chinese; central to waka poetry and Noh theater."
    },
    query: "\"yugen\" 幽玄 Japanese aesthetics meaning"
  },
  {
    id: "tsundoku",
    term: "Tsundoku",
    script: "積ん読",
    pron: "tsun-do-ku",
    origin: { zh: "日文", en: "Japanese" },
    tag: "solitude",
    meaning: {
      zh: "買回書後先疊在桌角或床頭，未必立刻讀完，卻安靜留著與它們相遇的可能。",
      en: "Buying books and letting them gather in quiet stacks unread around the room."
    },
    note: {
      zh: "明治時期已見於文獻，「積んでおく」（堆放）與「読」（讀）的諧音雙關。",
      en: "A Meiji-era pun blending tsunde-oku (to pile up) with doku (to read)."
    },
    query: "\"tsundoku\" 積ん読 origin meaning"
  },
  {
    id: "natsukashii",
    term: "Natsukashii",
    script: "懐かしい",
    pron: "na-tsu-ka-shii",
    origin: { zh: "日文", en: "Japanese" },
    tag: "memory",
    meaning: {
      zh: "突然被氣味、聲音或舊街景喚起往日記憶時，那股不帶哀怨的暖意懷念。",
      en: "Warm, sudden fondness for a past moment triggered by a scent, sound, or familiar sight."
    },
    note: {
      zh: "與「悲傷的想念」不同，更偏向「真高興那段時光曾經存在」。",
      en: "Less sorrowful than homesickness; closer to gratitude that a memory happened."
    },
    query: "\"natsukashii\" 懐かしい Japanese word nuance"
  },
  {
    id: "setsunai",
    term: "Setsunai",
    script: "切ない",
    pron: "se-tsu-nai",
    origin: { zh: "日文", en: "Japanese" },
    tag: "memory",
    meaning: {
      zh: "胸口像被輕輕收緊般的微痛感，常在黃昏、離別前或一段說不出口的喜歡裡出現。",
      en: "A quiet tightening in the chest—tender ache mixed with longing or unspoken affection."
    },
    note: {
      zh: "古語原指迫切到喘不過氣，現代語意轉為柔軟而克制的情感酸澀。",
      en: "Historically meant oppressive urgency; in modern speech it denotes a soft, lingering ache."
    },
    query: "\"setsunai\" 切ない Japanese meaning nuance"
  },
  {
    id: "yoin",
    term: "Yoin",
    script: "余韻",
    pron: "yo-in",
    origin: { zh: "日文", en: "Japanese" },
    tag: "memory",
    meaning: {
      zh: "鐘聲、樂句或一場會面結束之後，仍在空氣與心裡緩慢震盪的尾音。",
      en: "The lingering echo left behind in the air and mind after a sound, story, or meeting ends."
    },
    note: {
      zh: "直譯為「剩餘的韻響」，也常形容茶香與對話結束後的餘味。",
      en: "Literally \"remaining resonance\"; also used for the aftertaste of tea or a quiet talk."
    },
    query: "\"yoin\" 余韻 Japanese aesthetics meaning"
  },
  {
    id: "ichigo-ichie",
    term: "Ichigo ichie",
    script: "一期一会",
    pron: "i-chi-go i-chi-e",
    origin: { zh: "日文", en: "Japanese" },
    tag: "gathering",
    meaning: {
      zh: "哪怕日後還會再見，今天這一刻的季節、光線與彼此心境，此生不會再重來一次。",
      en: "Recognizing that this exact gathering and instant can never be repeated in the same way."
    },
    note: {
      zh: "源自日本茶道傳統，提醒主客以不重演的心意款待當下的一次相逢。",
      en: "Rooted in Japanese tea ceremony practice, honoring each encounter as unrepeatable."
    },
    query: "\"ichigo ichie\" 一期一会 tea ceremony origin"
  },
  {
    id: "shinrin-yoku",
    term: "Shinrin-yoku",
    script: "森林浴",
    pron: "shin-rin yo-ku",
    origin: { zh: "日文", en: "Japanese" },
    tag: "nature",
    meaning: {
      zh: "不帶目的地走進樹林，讓呼吸、耳朵與眼睛慢慢浸泡在枝葉氣息與風聲之中。",
      en: "Slowing down beneath trees and letting the senses simply absorb the forest air and light."
    },
    note: {
      zh: "1982 年由日本林野廳提出，後來衍生出對森林環境減壓的研究。",
      en: "Coined in 1982 by Japan’s Forestry Agency to describe restorative time in woodland."
    },
    query: "\"shinrin-yoku\" 森林浴 origin forest bathing"
  },
  {
    id: "ma",
    term: "Ma",
    script: "間",
    pron: "mah",
    origin: { zh: "日文", en: "Japanese" },
    tag: "light",
    meaning: {
      zh: "音符之間的停頓、器物之間的空隙，也是讓意義得以呼吸的留白。",
      en: "The intentional pause between notes or the open space between objects that lets meaning settle."
    },
    note: {
      zh: "字形像門縫間透入的日光（古寫為門＋月），空間與時間共用同一概念。",
      en: "Applies equally to spatial intervals in architecture and silences in music or speech."
    },
    query: "\"ma\" 間 Japanese negative space concept"
  },
  {
    id: "shibui",
    term: "Shibui",
    script: "渋い",
    pron: "shi-bu-i",
    origin: { zh: "日文", en: "Japanese" },
    tag: "craft",
    meaning: {
      zh: "初看沉靜素淡、毫無炫耀，細看與久用之後才浮現出內斂分寸的美感。",
      en: "Understated, astringent beauty—plain at first glance, quietly deeper each time you return to it."
    },
    note: {
      zh: "原指未熟柿子的澀味，室町以降成為衡量器物、服色與品格的詞彙。",
      en: "Originally described the tartness of unripe persimmon before evolving into an aesthetic ideal."
    },
    query: "\"shibui\" 渋い Japanese aesthetics meaning"
  },
  {
    id: "ukiyo",
    term: "Ukiyo",
    script: "浮世",
    pron: "oo-ki-yo",
    origin: { zh: "日文", en: "Japanese" },
    tag: "wander",
    meaning: {
      zh: "知道人世浮動無常，乾脆把目光輕輕放回眼前的四季、燈火與日常歡愉。",
      en: "Seeing life as drifting and fleeting, and choosing to notice its vivid present moments."
    },
    note: {
      zh: "佛教語境原寫作「憂世」（哀傷的現世），江戶時代轉為同音的「浮世」。",
      en: "Shifted in the Edo period from \"sorrowful world\" to the homophonous \"floating world.\""
    },
    query: "\"ukiyo\" 浮世 etymology Japanese meaning"
  },
  {
    id: "hanafubuki",
    term: "Hanafubuki",
    script: "花吹雪",
    pron: "ha-na-fu-bu-ki",
    origin: { zh: "日文", en: "Japanese" },
    tag: "nature",
    meaning: {
      zh: "盛開的櫻花遇上一陣春風，花瓣如雪般斜斜飛散在半空與水面。",
      en: "A swirling snowstorm of falling cherry blossoms swept across the air by spring wind."
    },
    note: {
      zh: "「花」（特指櫻花）＋「吹雪」（暴風雪），為日本俳句春季季語之一。",
      en: "Literally \"flower blizzard,\" a classic spring seasonal word (kigo) in haiku."
    },
    query: "\"hanafubuki\" 花吹雪 Japanese meaning kigo"
  },
  {
    id: "kogarashi",
    term: "Kogarashi",
    script: "木枯らし",
    pron: "ko-ga-ra-shi",
    origin: { zh: "日文", en: "Japanese" },
    tag: "nature",
    meaning: {
      zh: "深秋至初冬第一陣把樹葉吹枯的冷風，像是為冬天拉開靜默序幕。",
      en: "The sharp first wind of late autumn that strips trees bare and announces winter."
    },
    note: {
      zh: "日本氣象廳每年會據此公告東京與近畿的「木枯らし1号」。",
      en: "Literally \"tree-withering wind\"; Japan’s weather agency tracks its first arrival each season."
    },
    query: "\"kogarashi\" 木枯らし meaning Japanese autumn wind"
  },
  {
    id: "kuchisabishii",
    term: "Kuchisabishii",
    script: "口寂しい",
    pron: "ku-chi-sa-bi-shii",
    origin: { zh: "日文", en: "Japanese" },
    tag: "warmth",
    meaning: {
      zh: "其實肚子並不餓，只是嘴巴覺得寂寞，想找點小東西慢慢嚼著陪伴時間。",
      en: "Not actually hungry—just longing for something to nibble because the mouth feels lonely."
    },
    note: {
      zh: "「口」（嘴巴）＋「寂しい」（寂寞），極為傳神的日常口語。",
      en: "Literally \"lonely-mouthed,\" a vivid everyday Japanese phrase for idle snacking."
    },
    query: "\"kuchisabishii\" 口寂しい Japanese meaning"
  },
  {
    id: "shoshin",
    term: "Shoshin",
    script: "初心",
    pron: "sho-shin",
    origin: { zh: "日文", en: "Japanese" },
    tag: "craft",
    meaning: {
      zh: "即使已經熟練，仍像第一次遇見那件事一樣，保有一點空杯與好奇。",
      en: "Meeting a familiar craft or moment with an open, unassuming beginner’s curiosity."
    },
    note: {
      zh: "常見於禪宗修行與能劇師世阿彌《風姿花傳》「不忘初心」。",
      en: "Central to Zen practice and Zeami’s 15th-century treatise on Noh theater."
    },
    query: "\"shoshin\" 初心 Zeami beginner mind meaning"
  },
  {
    id: "boketto",
    term: "Boketto",
    script: "ぼけっと",
    pron: "bo-ket-to",
    origin: { zh: "日文", en: "Japanese" },
    tag: "solitude",
    meaning: {
      zh: "什麼也不特別去想，只是鬆鬆地看著遠方發呆，讓腦袋安靜透口氣。",
      en: "Gazing vacantly into the distance without thinking of anything in particular."
    },
    note: {
      zh: "來自副詞「ぼんやり」（朦朧鬆散），帶有允許自己短暫放空的寬鬆感。",
      en: "Everyday Japanese adverb expressing gentle, unhurried mental drifting."
    },
    query: "\"boketto\" ぼけっと Japanese meaning"
  },
  {
    id: "kawaakari",
    term: "Kawaakari",
    script: "川明かり",
    pron: "ka-wa-a-ka-ri",
    origin: { zh: "日文", en: "Japanese" },
    tag: "light",
    meaning: {
      zh: "夜色已經沉下來，水面卻還留著一線微白的天光，替岸邊照出一點淡淡輪廓。",
      en: "The faint pale glow lingering on the surface of a river just after dusk settles."
    },
    note: {
      zh: "與「雪明かり」（雪光）、「海明かり」並列為日文獨有的微光自然詞。",
      en: "Part of a Japanese family of dusk-glow words including yukiakari (snow-glow)."
    },
    query: "\"kawaakari\" 川明かり meaning"
  },
  {
    id: "yoonseul",
    term: "Yoonseul",
    script: "윤슬",
    pron: "yoon-seul",
    origin: { zh: "韓文", en: "Korean" },
    tag: "light",
    meaning: {
      zh: "陽光或月光照在微風吹皺的水面上，碎成一片輕輕閃爍的波光。",
      en: "Sunlight or moonlight glistening across delicate ripples on the surface of water."
    },
    note: {
      zh: "純韓語固有詞（고유어），不含漢字字根，常用於詩歌與散文。",
      en: "A native Korean word without Hanja roots, prized in poetry and prose."
    },
    query: "\"yunseul\" 윤슬 Korean word meaning"
  },
  {
    id: "jeong",
    term: "Jeong",
    script: "정",
    pron: "jung",
    origin: { zh: "韓文", en: "Korean" },
    tag: "warmth",
    meaning: {
      zh: "隨著時間與共同日常慢慢積澱出來的情分，比愛情更寬厚，也比禮貌更貼近。",
      en: "A slow-grown bond of affection and quiet loyalty built through shared time and small kindnesses."
    },
    note: {
      zh: "漢字為「情」，在韓國文化中延伸到人與人、甚至對舊物與街角小店的依戀。",
      en: "Written 情 in Hanja, extending from family and friends to familiar places and habits."
    },
    query: "\"jeong\" 정 Korean cultural concept meaning"
  },
  {
    id: "nunchi",
    term: "Nunchi",
    script: "눈치",
    pron: "noon-chee",
    origin: { zh: "韓文", en: "Korean" },
    tag: "gathering",
    meaning: {
      zh: "不靠對方說破，就能從語氣、停頓與眼神裡讀懂房間氣氛的細微感知。",
      en: "Quiet social awareness—reading the mood, pace, and unspoken cues in a room."
    },
    note: {
      zh: "字面接近「眼色衡量」，好的 nunchi 是讓在場每個人都感覺自在而不尷尬。",
      en: "Roughly \"eye-measure\"; applied gently, it keeps conversation comfortable for everyone."
    },
    query: "\"nunchi\" 눈치 Korean meaning"
  },
  {
    id: "han",
    term: "Han",
    script: "한",
    pron: "hahn",
    origin: { zh: "韓文", en: "Korean" },
    tag: "memory",
    meaning: {
      zh: "長久壓在心底的遺憾、思念與未竟之願，既沉重卻也化作韌性與歌唱的來源。",
      en: "A layered sorrow and unresolved longing that settles into quiet endurance and art."
    },
    note: {
      zh: "常與輕快明朗的「흥」（heung）成對理解，共同構成韓國情感光譜。",
      en: "Often paired with heung (buoyant joy) to describe the full arc of Korean expression."
    },
    query: "\"han\" 한 Korean concept meaning"
  },
  {
    id: "heung",
    term: "Heung",
    script: "흥",
    pron: "heung",
    origin: { zh: "韓文", en: "Korean" },
    tag: "gathering",
    meaning: {
      zh: "聽到合拍的節奏或見到投緣的人時，從心底自然涌上來的輕盈興致與歡欣。",
      en: "A buoyant, unforced lift of spirit that rises naturally in good company or music."
    },
    note: {
      zh: "漢字為「興」，強調不是刻意炒熱，而是彼此共鳴時自然生出的生氣。",
      en: "Written 興 in Hanja; spontaneous warmth rather than forced excitement."
    },
    query: "\"heung\" 흥 Korean meaning joy"
  },
  {
    id: "ssum",
    term: "Ssum",
    script: "썸",
    pron: "ssum",
    origin: { zh: "韓文", en: "Korean" },
    tag: "warmth",
    meaning: {
      zh: "比朋友多出一點曖昧、卻還沒說出口的那段心照不宣的微妙距離。",
      en: "The sparkling, unspoken space between friendship and romance before anything is named."
    },
    note: {
      zh: "源自英文「something」的音譯簡寫，精準捕捉關係將明未明的一刻。",
      en: "Derived from English \"something,\" naming the gentle uncertainty before a relationship begins."
    },
    query: "\"ssum\" 썸 Korean meaning"
  },
  {
    id: "hygge",
    term: "Hygge",
    script: "",
    pron: "hoo-guh",
    origin: { zh: "丹麥文", en: "Danish" },
    tag: "warmth",
    meaning: {
      zh: "一盞暖燈、一杯熱飲、幾句不必撐場面的閒話，讓人卸下防備的安心暖意。",
      en: "Unforced coziness—warm light, simple comfort, and easy companionship without pretense."
    },
    note: {
      zh: "詞源與古挪威語「思考、安撫」相關，重點不在佈置，而在此刻覺得安全自在。",
      en: "Rooted in Old Norse words for comfort and well-being; it names a feeling rather than décor."
    },
    query: "\"hygge\" Danish word meaning etymology"
  },
  {
    id: "arbejdsglaede",
    term: "Arbejdsglæde",
    script: "",
    pron: "ar-bites-glay-theh",
    origin: { zh: "丹麥文", en: "Danish" },
    tag: "craft",
    meaning: {
      zh: "不是單純拿到薪水，而是在把一件事順順做好、與人配合妥當時生出的踏實愉悅。",
      en: "Quiet satisfaction drawn directly from doing meaningful work well and cleanly."
    },
    note: {
      zh: "「arbejde」（工作）＋「glæde」（喜悅），在北歐職場中被視為基本品質。",
      en: "Compound of arbejde (work) and glæde (joy)."
    },
    query: "\"arbejdsglæde\" Danish meaning"
  },
  {
    id: "pyt",
    term: "Pyt",
    script: "",
    pron: "pewt",
    origin: { zh: "丹麥文", en: "Danish" },
    tag: "solitude",
    meaning: {
      zh: "事情已經發生又無從改變時，輕輕說一聲「算了，就這樣吧」把緊繃放掉。",
      en: "A small mental exhale meaning \"never mind, let it go\" when something minor cannot be undone."
    },
    note: {
      zh: "2018 年被丹麥圖書館學會票選為最受喜愛的丹麥單字。",
      en: "Voted Denmark’s favorite Danish word in 2018."
    },
    query: "\"pyt\" Danish word meaning"
  },
  {
    id: "morgenfrisk",
    term: "Morgenfrisk",
    script: "",
    pron: "mor-gen-frisk",
    origin: { zh: "丹麥文", en: "Danish" },
    tag: "light",
    meaning: {
      zh: "睡夠一覺醒來，頭腦清亮、身體輕快，像剛推開清晨微涼的窗戶。",
      en: "Waking up genuinely rested and clear-headed, ready for the early light."
    },
    note: {
      zh: "「morgen」（早晨）＋「frisk」（清爽清新）。",
      en: "From morgen (morning) and frisk (fresh)."
    },
    query: "\"morgenfrisk\" Danish meaning"
  },
  {
    id: "fredagsslik",
    term: "Fredagsslik",
    script: "",
    pron: "freh-dahs-slik",
    origin: { zh: "丹麥文", en: "Danish" },
    tag: "gathering",
    meaning: {
      zh: "週五傍晚把一週的節奏收起來，一家人或朋友圍著分享一小袋糖果的小小儀式。",
      en: "The unhurried Friday-night ritual of sharing a small bag of sweets as the week winds down."
    },
    note: {
      zh: "瑞典也有對應說法「fredagsmys」（週五的放鬆時光）。",
      en: "Paralleled in Sweden by fredagsmys (cozy Friday evening)."
    },
    query: "\"fredagsslik\" Danish tradition meaning"
  },
  {
    id: "friluftsliv",
    term: "Friluftsliv",
    script: "",
    pron: "free-loofts-leev",
    origin: { zh: "挪威文", en: "Norwegian" },
    tag: "nature",
    meaning: {
      zh: "不分晴雨走進戶外空氣裡，把接觸自然當成日常呼吸，而非特別安排的運動。",
      en: "Open-air living—stepping outside in all weather simply to stay close to nature."
    },
    note: {
      zh: "「fri」（自由）＋「luft」（空氣）＋「liv」（生活），劇作家易卜生曾推崇此詞。",
      en: "Literally \"free-air life,\" popularized in print by Henrik Ibsen in 1859."
    },
    query: "\"friluftsliv\" Norwegian Ibsen meaning"
  },
  {
    id: "koselig",
    term: "Koselig",
    script: "",
    pron: "koo-shuh-lee",
    origin: { zh: "挪威文", en: "Norwegian" },
    tag: "warmth",
    meaning: {
      zh: "帶著一點屋外風冷、屋內爐火安穩的溫暖感，也常用來形容親切好相處的人。",
      en: "A warm, welcoming sense of shelter and pleasant closeness—used for rooms, evenings, and people."
    },
    note: {
      zh: "常與丹麥的 hygge 相提並論，更常延伸形容一頓好聊的飯局或一段山屋夜晚。",
      en: "Close cousin to Danish hygge, often carrying a lively social warmth."
    },
    query: "\"koselig\" Norwegian meaning vs hygge"
  },
  {
    id: "forelsket",
    term: "Forelsket",
    script: "",
    pron: "for-el-sket",
    origin: { zh: "挪威文", en: "Norwegian" },
    tag: "warmth",
    meaning: {
      zh: "剛開始喜歡上一個人時，整個人像踩在微輕空氣上、藏也藏不住的雀躍感。",
      en: "The luminous, weightless rush at the very beginning of falling in love."
    },
    note: {
      zh: "在丹麥文與挪威文中皆常見，區別於更長久沉穩的「elske」（深愛）。",
      en: "Distinct from long-term love; names the first bright season of infatuation."
    },
    query: "\"forelsket\" Norwegian Danish meaning"
  },
  {
    id: "utepils",
    term: "Utepils",
    script: "",
    pron: "oo-teh-pils",
    origin: { zh: "挪威文", en: "Norwegian" },
    tag: "gathering",
    meaning: {
      zh: "漫長冬天退去後，趁著第一道真正回暖的陽光，坐在戶外喝下的那一杯啤酒。",
      en: "The very first cold beer enjoyed outdoors when spring sun finally feels warm enough."
    },
    note: {
      zh: "「ute」（戶外）＋「pils」（皮爾森啤酒），是北歐迎接春季的小小標記。",
      en: "Literally \"outdoor pilsner,\" marking the quiet return of light in Norway."
    },
    query: "\"utepils\" Norwegian meaning"
  },
  {
    id: "lagom",
    term: "Lagom",
    script: "",
    pron: "lah-gom",
    origin: { zh: "瑞典文", en: "Swedish" },
    tag: "craft",
    meaning: {
      zh: "不多也不少，剛剛好夠用、剛剛好舒服，沒有過剩的負擔也沒有匱乏。",
      en: "Neither too little nor too much—just the balanced measure that fits without excess."
    },
    note: {
      zh: "語源來自古瑞典語「依循法律／恰當位置」（lag），而非坊間流傳的維京酒杯傳說。",
      en: "Derived from an old dative form of lag (law/order), meaning \"according to measure.\""
    },
    query: "\"lagom\" Swedish etymology meaning"
  },
  {
    id: "fika",
    term: "Fika",
    script: "",
    pron: "fee-kah",
    origin: { zh: "瑞典文", en: "Swedish" },
    tag: "gathering",
    meaning: {
      zh: "把正在忙的事暫時停下來，倒一杯咖啡配一塊小點心，認真地休息與聊幾句。",
      en: "Pausing the day on purpose for coffee, a small pastry, and unhurried conversation."
    },
    note: {
      zh: "源自 19 世紀「kaffi」（咖啡）音節倒置的俚語，既是名詞也是動詞。",
      en: "Originated as a 19th-century slang inversion of kaffi (coffee)."
    },
    query: "\"fika\" Swedish etymology coffee break"
  },
  {
    id: "mangata",
    term: "Mångata",
    script: "",
    pron: "mohn-gah-tah",
    origin: { zh: "瑞典文", en: "Swedish" },
    tag: "light",
    meaning: {
      zh: "滿月或彎月低垂時，月光倒映在暗色水面上，鋪成一條像是能走過去的銀色小路。",
      en: "The shimmering road-like reflection cast by the moon across dark, still water."
    },
    note: {
      zh: "「mån」（月亮）＋「gata」（街道），直譯就是「月亮的街道」。",
      en: "Literally \"moon-street,\" from måne (moon) and gata (road)."
    },
    query: "\"mångata\" Swedish word meaning"
  },
  {
    id: "gokotta",
    term: "Gökotta",
    script: "",
    pron: "yer-kot-tah",
    origin: { zh: "瑞典文", en: "Swedish" },
    tag: "nature",
    meaning: {
      zh: "為了聽見清晨第一聲布穀鳥與鳥鳴，刻意在天還涼的時候早起出門散步。",
      en: "Waking at dawn to step outside and listen to the first birdsong of the morning."
    },
    note: {
      zh: "「gök」（布穀鳥）＋「otta」（黎明破曉），原是春夏之交的瑞典傳統。",
      en: "From gök (cuckoo) and otta (early dawn)."
    },
    query: "\"gökotta\" Swedish meaning dawn"
  },
  {
    id: "resfeber",
    term: "Resfeber",
    script: "",
    pron: "rays-feh-ber",
    origin: { zh: "瑞典文", en: "Swedish" },
    tag: "wander",
    meaning: {
      zh: "出發旅行前的那一晚，行李已經拉上拉鍊，心裡混合著一點忐忑與期待的微微發熱。",
      en: "The restless flutter of nerves and anticipation felt right before setting out on a journey."
    },
    note: {
      zh: "直譯「旅行熱」（旅＋發燒），德文亦稱 Reisefieber。",
      en: "Literally \"travel fever\"; mirrored by German Reisefieber."
    },
    query: "\"resfeber\" Swedish word meaning"
  },
  {
    id: "smultronstalle",
    term: "Smultronställe",
    script: "",
    pron: "smool-tron-stel-leh",
    origin: { zh: "瑞典文", en: "Swedish" },
    tag: "solitude",
    meaning: {
      zh: "只有自己和極少數人知道的祕密角落，走進去就覺得安靜、被妥善安放。",
      en: "A treasured, tucked-away spot known only to a few where you go to restore quiet."
    },
    note: {
      zh: "直譯「野草莓生長的地方」，比喻那些不易被遊客打擾的小小寶地。",
      en: "Literally \"wild strawberry patch,\" a metaphor for a cherished personal refuge."
    },
    query: "\"smultronställe\" Swedish meaning wild strawberry"
  },
  {
    id: "sisu",
    term: "Sisu",
    script: "",
    pron: "see-soo",
    origin: { zh: "芬蘭文", en: "Finnish" },
    tag: "craft",
    meaning: {
      zh: "沒有激昂口號，在力氣好像快見底時仍靜靜往前多走一步的安靜骨氣。",
      en: "Quiet, unsentimental grit—continuing calmly once ordinary stamina feels spent."
    },
    note: {
      zh: "詞根原指「內在／腸腑」，常與北國長冬與耐力文化相連。",
      en: "Rooted in the Finnish word for interior/guts; denotes steady resilience rather than bravado."
    },
    query: "\"sisu\" Finnish concept meaning"
  },
  {
    id: "kaamos",
    term: "Kaamos",
    script: "",
    pron: "kah-mos",
    origin: { zh: "芬蘭文", en: "Finnish" },
    tag: "light",
    meaning: {
      zh: "極圈冬季裡太陽整日不越過地平線的時節，天空終日留著靜謐的藍紫色微光。",
      en: "The polar night season when the sun stays below the horizon and dusk lingers in deep blue."
    },
    note: {
      zh: "並非全黑，芬蘭北部的積雪會把微弱天光折射成極為柔軟的藍調。",
      en: "Far from pitch black—fresh snow reflects a serene, prolonged twilight glow."
    },
    query: "\"kaamos\" Finnish polar night meaning"
  },
  {
    id: "loyly",
    term: "Löyly",
    script: "",
    pron: "loy-loo",
    origin: { zh: "芬蘭文", en: "Finnish" },
    tag: "warmth",
    meaning: {
      zh: "把水澆上滾燙桑拿石時，那一瞬間騰起並包覆全身的溫熱蒸氣與呼吸感。",
      en: "The gentle wave of steam and heat that rises when water is ladled onto hot sauna stones."
    },
    note: {
      zh: "詞源可溯至古芬蘭-烏拉爾語中的「氣息、生命之靈」。",
      en: "Historically connected in Uralic languages to \"breath\" or \"spirit.\""
    },
    query: "\"löyly\" Finnish sauna etymology meaning"
  },
  {
    id: "gluggavedur",
    term: "Gluggaveður",
    script: "",
    pron: "glug-ga-veh-thur",
    origin: { zh: "冰島文", en: "Icelandic" },
    tag: "light",
    meaning: {
      zh: "隔著窗戶看出去陽光清朗得像好天氣，推門出去才發現風又冷又割人。",
      en: "Weather that looks luminous and inviting through a window, yet bites cold the moment you step out."
    },
    note: {
      zh: "「gluggi」（窗戶）＋「veður」（天氣），直譯就是「窗戶天氣」。",
      en: "Literally \"window-weather,\" from gluggi (window) and veður (weather)."
    },
    query: "\"gluggaveður\" Icelandic window weather"
  },
  {
    id: "waldeinsamkeit",
    term: "Waldeinsamkeit",
    script: "",
    pron: "vahlt-ine-zahm-kite",
    origin: { zh: "德文", en: "German" },
    tag: "solitude",
    meaning: {
      zh: "獨自走在安靜森林裡時，不覺得孤單，反而感到被樹木與天地穩穩擁住的自在。",
      en: "The peaceful, grounded solitude of being alone in the woods, quietly connected to the trees."
    },
    note: {
      zh: "由詩人路德維希·蒂克於 1796 年寫進童話，後來也影響了愛默生的自然散文。",
      en: "Popularized by Ludwig Tieck (1796) and later echoed in Ralph Waldo Emerson’s poetry."
    },
    query: "\"Waldeinsamkeit\" German word Tieck meaning"
  },
  {
    id: "fernweh",
    term: "Fernweh",
    script: "",
    pron: "fairn-vay",
    origin: { zh: "德文", en: "German" },
    tag: "wander",
    meaning: {
      zh: "還沒去過遠方，心裡卻像生了一種對陌生海岸與異國街道的輕微鄉愁。",
      en: "Homesickness for distant places you have never yet visited—an ache for the horizon."
    },
    note: {
      zh: "與「Heimweh」（思鄉之痛）對照，「fern」（遠方）＋「weh」（痛／念想）。",
      en: "Counterpart to Heimweh (homesickness); literally \"far-ache.\""
    },
    query: "\"Fernweh\" German etymology meaning"
  },
  {
    id: "heimweh",
    term: "Heimweh",
    script: "",
    pron: "hime-vay",
    origin: { zh: "德文", en: "German" },
    tag: "memory",
    meaning: {
      zh: "離家在外久了，連熟悉樓梯的氣味或廚房的水壺聲都忽然變得令人心酸。",
      en: "A quiet physical ache for home—its familiar light, voice, and unspoken rhythms."
    },
    note: {
      zh: "17 世紀瑞士醫生曾以此詞形容離鄉士兵對阿爾卑斯山的深切思念。",
      en: "First documented in 17th-century Swiss medicine to describe acute longing for home."
    },
    query: "\"Heimweh\" German word origin meaning"
  },
  {
    id: "sehnsucht",
    term: "Sehnsucht",
    script: "",
    pron: "zayn-zookht",
    origin: { zh: "德文", en: "German" },
    tag: "memory",
    meaning: {
      zh: "說不清究竟想回到過去還是前往某處，一種對更遠、更完整生活的長久惦念。",
      en: "Deep, nameless yearning for something distant or unfinished that stays gently out of reach."
    },
    note: {
      zh: "德國浪漫主義文學反覆描寫的核心情緒，難以用單一詞彙譯成中文或英文。",
      en: "A central emotion of German Romanticism, blending longing with quiet wonder."
    },
    query: "\"Sehnsucht\" German Romanticism meaning"
  },
  {
    id: "geborgenheit",
    term: "Geborgenheit",
    script: "",
    pron: "geh-bor-gen-hite",
    origin: { zh: "德文", en: "German" },
    tag: "warmth",
    meaning: {
      zh: "知道自己被接住、不必防衛也不必證明什麼時的深層安全與安穩。",
      en: "Deep shelter and reassurance—the feeling of being quietly held and completely safe."
    },
    note: {
      zh: "來自古動詞「bergen」（妥善收藏與庇護），多於單純「沒有危險」的安靜感。",
      en: "From bergen (to shelter/keep safe); deeper than mere physical safety."
    },
    query: "\"Geborgenheit\" German word meaning"
  },
  {
    id: "feierabend",
    term: "Feierabend",
    script: "",
    pron: "fy-er-ah-bent",
    origin: { zh: "德文", en: "German" },
    tag: "gathering",
    meaning: {
      zh: "一天的工作正式闔上電腦或收好工具後，真正屬於自己的傍晚與放鬆空氣。",
      en: "The distinct hush and exhale of evening once the day’s work is cleanly put away."
    },
    note: {
      zh: "原指節日前一晚的歇息準備，今日已成為德語日常最親切的「收工時間」。",
      en: "Originally the eve before a holiday; now the cherished boundary marking work’s end."
    },
    query: "\"Feierabend\" German meaning etymology"
  },
  {
    id: "vorfreude",
    term: "Vorfreude",
    script: "",
    pron: "for-froy-deh",
    origin: { zh: "德文", en: "German" },
    tag: "warmth",
    meaning: {
      zh: "在真正盼望的事發生之前，光是在日曆上想著那一天就先涌上來的愉快。",
      en: "The bright, quiet joy felt ahead of time while looking forward to something good."
    },
    note: {
      zh: "「vor」（之前）＋「Freude」（喜悅），往往比事件本身維持得更從容。",
      en: "Compound of vor (before) and Freude (joy); anticipatory gladness."
    },
    query: "\"Vorfreude\" German meaning"
  },
  {
    id: "weltschmerz",
    term: "Weltschmerz",
    script: "",
    pron: "velt-shmairts",
    origin: { zh: "德文", en: "German" },
    tag: "memory",
    meaning: {
      zh: "看見真實世界與心中期待之間的距離時，生出的那股低沉而清醒的嘆息。",
      en: "A quiet weariness born from sensing the gap between how the world is and how it might be."
    },
    note: {
      zh: "由德國作家尚·保羅（Jean Paul）於 1827 年所創，直譯「世界之痛」。",
      en: "Coined by German writer Jean Paul in 1827; literally \"world-pain.\""
    },
    query: "\"Weltschmerz\" Jean Paul meaning"
  },
  {
    id: "fingerspitzengefuhl",
    term: "Fingerspitzengefühl",
    script: "",
    pron: "fing-er-shpit-sen-geh-fewl",
    origin: { zh: "德文", en: "German" },
    tag: "craft",
    meaning: {
      zh: "像指尖一樣敏銳的分寸感，知道在細膩局勢裡該輕輕碰觸哪裡、退後幾步。",
      en: "Delicate tactile intuition—knowing by feel how lightly to handle a subtle situation."
    },
    note: {
      zh: "直譯「指尖的感覺」，常用於談判、演奏或照顧他人情緒。",
      en: "Literally \"fingertip feeling,\" applied to craft, diplomacy, and tact."
    },
    query: "\"Fingerspitzengefühl\" German meaning"
  },
  {
    id: "luftschloss",
    term: "Luftschloss",
    script: "",
    pron: "looft-shloss",
    origin: { zh: "德文", en: "German" },
    tag: "wander",
    meaning: {
      zh: "明知暫時未必能實現，仍偶爾在腦海裡認真蓋起的一座安靜空中城堡。",
      en: "A castle built in the air—a gentle daydream sketched with more fondness than certainty."
    },
    note: {
      zh: "「Luft」（空氣）＋「Schloss」（城堡），中文常近於「空中樓閣」卻更溫柔。",
      en: "Compound of Luft (air) and Schloss (castle)."
    },
    query: "\"Luftschloss\" German word meaning"
  },
  {
    id: "kummerspeck",
    term: "Kummerspeck",
    script: "",
    pron: "koom-er-shpek",
    origin: { zh: "德文", en: "German" },
    tag: "warmth",
    meaning: {
      zh: "失落或難過時靠著多吃一點安慰自己，不知不覺留在身上的那層柔軟「悲傷肉」。",
      en: "The extra weight quietly gained from comforting oneself with food during sorrowful days."
    },
    note: {
      zh: "「Kummer」（悲傷）＋「Speck」（培根／脂肪），帶著德語特有的冷幽默。",
      en: "Literally \"grief-bacon,\" a gently ironic everyday German compound."
    },
    query: "\"Kummerspeck\" German word meaning"
  },
  {
    id: "schnapsidee",
    term: "Schnapsidee",
    script: "",
    pron: "shnaps-ee-day",
    origin: { zh: "德文", en: "German" },
    tag: "gathering",
    meaning: {
      zh: "深夜聊天興起時覺得簡直絕妙，隔天清醒一看卻忍不住笑出聲的荒唐好點子。",
      en: "A wildly bold idea that sounds brilliant late at night and mildly absurd in morning light."
    },
    note: {
      zh: "「Schnaps」（烈酒）＋「Idee」（點子），常用於自嘲或朋友間打趣。",
      en: "Literally \"schnapps idea,\" used fondly for whimsical schemes."
    },
    query: "\"Schnapsidee\" German meaning"
  },
  {
    id: "torschlusspanik",
    term: "Torschlusspanik",
    script: "",
    pron: "tor-shloos-pah-nik",
    origin: { zh: "德文", en: "German" },
    tag: "memory",
    meaning: {
      zh: "像趕在城門即將關閉前的微慌，怕隨著年齡或時節推移，某些選擇會悄然關上。",
      en: "The faint rush of urgency felt as time moves on, as though a gate might quietly close."
    },
    note: {
      zh: "直譯「關門前的恐慌」，源於中世紀城門於黃昏準時上鎖的經驗。",
      en: "Literally \"gate-closing panic,\" evoking medieval town gates locking at dusk."
    },
    query: "\"Torschlusspanik\" German etymology meaning"
  },
  {
    id: "wanderlust",
    term: "Wanderlust",
    script: "",
    pron: "vahn-der-loost",
    origin: { zh: "德文", en: "German" },
    tag: "wander",
    meaning: {
      zh: "看見地圖上陌生小徑或聽到遠行腳步時，腳底自然生出的漫遊與出發衝動。",
      en: "A quiet, persistent pull toward walking new paths and seeing unfamiliar landscapes."
    },
    note: {
      zh: "「wandern」（徒步漫行）＋「Lust」（渴望），1902 年後被英語廣泛借用。",
      en: "From wandern (to hike/roam) and Lust (desire); absorbed into English in the early 1900s."
    },
    query: "\"Wanderlust\" German etymology hiking"
  },
  {
    id: "flaneur",
    term: "Flâneur",
    script: "",
    pron: "flah-nur",
    origin: { zh: "法文", en: "French" },
    tag: "wander",
    meaning: {
      zh: "不趕時間地沿著街廓慢慢走，把城市光影、櫥窗與擦肩而過的人都當作靜默閱讀。",
      en: "An unhurried stroller who wanders city streets simply to observe light, faces, and rhythms."
    },
    note: {
      zh: "由波特萊爾與班雅明賦予現代都市漫遊的觀察者意義。",
      en: "Given literary permanence by Charles Baudelaire and Walter Benjamin."
    },
    query: "\"flâneur\" Baudelaire Walter Benjamin meaning"
  },
  {
    id: "depaysement",
    term: "Dépaysement",
    script: "",
    pron: "day-pay-eez-mahn",
    origin: { zh: "法文", en: "French" },
    tag: "wander",
    meaning: {
      zh: "離開熟悉的語言、街景與習慣後，因為一點點不習慣而突然重新看清眼前的清新感。",
      en: "The alert, slightly disoriented freshness of stepping outside your familiar country and habits."
    },
    note: {
      zh: "字根來自「pays」（鄉土），直譯是「被移出原本的地方」。",
      en: "From pays (country/region); literally being gently un-placed."
    },
    query: "\"dépaysement\" French meaning"
  },
  {
    id: "retrouvailles",
    term: "Retrouvailles",
    script: "",
    pron: "ruh-troo-vie",
    origin: { zh: "法文", en: "French" },
    tag: "gathering",
    meaning: {
      zh: "分隔許久之後終於再見面時，話還沒說幾句就先感覺踏實與微笑的重逢瞬間。",
      en: "The quiet relief and warmth of reuniting with someone after a long stretch apart."
    },
    note: {
      zh: "總是採複數形式，如同這份喜悅是由好幾個擁抱、停頓與笑聲疊出來的。",
      en: "Always used in the plural, as though reunion unfolds in several gentle beats."
    },
    query: "\"retrouvailles\" French meaning plural"
  },
  {
    id: "l-heure-bleue",
    term: "L’heure bleue",
    script: "",
    pron: "lur bluh",
    origin: { zh: "法文", en: "French" },
    tag: "light",
    meaning: {
      zh: "日落之後、全黑之前那短短二十分鐘，整座城市與天空都被染成柔軟的深藍。",
      en: "The brief indigo hush between sunset and night, when sky and streetlights softly balance."
    },
    note: {
      zh: "直譯「藍色時刻」，也是許多攝影師與散步者偏愛的靜謐光線。",
      en: "Literally \"the blue hour,\" prized by painters, photographers, and evening walkers."
    },
    query: "\"l'heure bleue\" French twilight meaning"
  },
  {
    id: "esprit-de-l-escalier",
    term: "Esprit de l’escalier",
    script: "",
    pron: "es-pree duh les-kal-yay",
    origin: { zh: "法文", en: "French" },
    tag: "memory",
    meaning: {
      zh: "聚會散場、已經走到樓梯底下時，才後知後覺想到剛才最漂亮的一句回應。",
      en: "Thinking of the exact right reply only after leaving the room and reaching the stairs."
    },
    note: {
      zh: "由法國哲學家狄德羅（Denis Diderot）在晚宴失語後自嘲寫下，直譯「樓梯上的機智」。",
      en: "Coined by Denis Diderot after a dinner party; literally \"staircase wit.\""
    },
    query: "\"esprit de l'escalier\" Diderot origin"
  },
  {
    id: "l-appel-du-vide",
    term: "L’appel du vide",
    script: "",
    pron: "la-pel doo veed",
    origin: { zh: "法文", en: "French" },
    tag: "solitude",
    meaning: {
      zh: "站在高處欄杆邊時，心頭一閃而過「如果跳下去會怎樣」的短促眩暈與清醒。",
      en: "The fleeting, startled thought of leaping when standing on a high ledge—and stepping back."
    },
    note: {
      zh: "心理學稱作「高處現象」，其實常伴隨著人更確定自己珍惜當下的生命。",
      en: "Studied in psychology as the \"high place phenomenon,\" reflecting life-preserving alertness."
    },
    query: "\"l'appel du vide\" high place phenomenon meaning"
  },
  {
    id: "frisson",
    term: "Frisson",
    script: "",
    pron: "free-sohn",
    origin: { zh: "法文", en: "French" },
    tag: "light",
    meaning: {
      zh: "一段樂句突然轉折或文字直擊心底時，沿著肩頸與手背悄悄走過的一陣微顫。",
      en: "The sudden brief shiver along the skin brought on by music, light, or a precise sentence."
    },
    note: {
      zh: "字義兼具「寒顫」與「審美顫慄」，神經科學亦稱「皮膚高潮」或音樂冷顫。",
      en: "Used in French and English psychology alike for aesthetic chills."
    },
    query: "\"frisson\" aesthetic chills meaning"
  },
  {
    id: "trouvaille",
    term: "Trouvaille",
    script: "",
    pron: "troo-vie",
    origin: { zh: "法文", en: "French" },
    tag: "wander",
    meaning: {
      zh: "本來沒刻意在找，卻在轉角舊書攤、抽屜或一場閒談裡意外撿到的小寶藏。",
      en: "A small lucky discovery stumbled upon entirely by chance—a book, song, or quiet café."
    },
    note: {
      zh: "源自法文動詞「trouver」（遇見／發現）。",
      en: "From trouver (to find)."
    },
    query: "\"trouvaille\" French word meaning"
  },
  {
    id: "serein",
    term: "Serein",
    script: "",
    pron: "suh-rahn",
    origin: { zh: "法文", en: "French" },
    tag: "nature",
    meaning: {
      zh: "晴朗無雲的黃昏，天空卻忽然飄下幾滴細如薄霧的小雨。",
      en: "A fine, quiet evening rain falling unexpectedly out of an otherwise clear sky."
    },
    note: {
      zh: "原與古法語「黃昏」（soir）有關，後來才與拉丁語「晴朗」（serenus）合流。",
      en: "Historically linked to evening mist before blending with Latin serenus (clear, calm)."
    },
    query: "\"serein\" French rain clear sky meaning"
  },
  {
    id: "reviens-y",
    term: "Reviens-y",
    script: "",
    pron: "ruh-vyahn-zee",
    origin: { zh: "法文", en: "French" },
    tag: "warmth",
    meaning: {
      zh: "菜餚或茶點清淡卻耐人尋味，吃完一口後不由自主又伸手再舀一口的餘韻。",
      en: "A subtle, lingering taste in food or drink that quietly invites you back for one more bite."
    },
    note: {
      zh: "源自「un goût de reviens-y」，直譯就是「讓人想再回來的味道」。",
      en: "From un goût de reviens-y—literally \"a taste of come-back-to-it.\""
    },
    query: "\"goût de reviens-y\" French meaning"
  },
  {
    id: "terroir",
    term: "Terroir",
    script: "",
    pron: "tair-wahr",
    origin: { zh: "法文", en: "French" },
    tag: "nature",
    meaning: {
      zh: "一片土地的土壤、雨量、海風與日照，悄悄寫進茶葉、稻米與葡萄酒裡的氣息。",
      en: "The distinct signature of soil, rain, wind, and slope tasted in tea, grain, or wine."
    },
    note: {
      zh: "中文常譯為「風土」，涵蓋自然條件與世代農人的照料方式。",
      en: "Often translated as \"sense of place,\" uniting natural microclimate with human stewardship."
    },
    query: "\"terroir\" French meaning wine tea"
  },
  {
    id: "sobremesa",
    term: "Sobremesa",
    script: "",
    pron: "so-breh-meh-sah",
    origin: { zh: "西班牙文", en: "Spanish" },
    tag: "gathering",
    meaning: {
      zh: "飯菜早就吃完了，盤子還留在桌上，大家卻沒急著起身，繼續鬆鬆聊天的一段時光。",
      en: "The lingering conversation shared around the table long after the last plate is cleared."
    },
    note: {
      zh: "直譯「在餐桌之上」（sobre + mesa），被視為西班牙與拉美餐桌最珍貴的部分。",
      en: "Literally \"over the table\"; a cherished ritual across Spain and Latin America."
    },
    query: "\"sobremesa\" Spanish word meaning"
  },
  {
    id: "duende",
    term: "Duende",
    script: "",
    pron: "dwen-deh",
    origin: { zh: "西班牙文", en: "Spanish" },
    tag: "craft",
    meaning: {
      zh: "歌聲、舞步或詩句在某個瞬間不再只是技巧，而是像有一股不可言說的靈光穿身而過。",
      en: "The electric, inexplicable spark when a song or performance moves past technique into presence."
    },
    note: {
      zh: "詩人羅卡（Federico García Lorca）曾在著名演講中詳述此一藝術魔力。",
      en: "Celebrated by poet Federico García Lorca in his 1933 lecture on flamenco and art."
    },
    query: "\"duende\" Lorca Spanish meaning"
  },
  {
    id: "querencia",
    term: "Querencia",
    script: "",
    pron: "keh-ren-syah",
    origin: { zh: "西班牙文", en: "Spanish" },
    tag: "solitude",
    meaning: {
      zh: "一個人不必用力也能回到自己的位置，像熟悉的老椅或家裡固定被陽光曬到的角落。",
      en: "A quiet refuge where your energy gathers back and you feel unmistakably yourself."
    },
    note: {
      zh: "源自動詞「querer」（喜愛、渴望），在日常中指讓人安心的歸屬角落。",
      en: "Derived from querer (to love/seek); a place of innate calm and grounding."
    },
    query: "\"querencia\" Spanish word meaning"
  },
  {
    id: "estrenar",
    term: "Estrenar",
    script: "",
    pron: "es-treh-nar",
    origin: { zh: "西班牙文", en: "Spanish" },
    tag: "craft",
    meaning: {
      zh: "第一次穿上新外套、第一次啟用新筆記本或踏進一間新房間時，那份微亮的新鮮感。",
      en: "To wear, open, or step into something for the very first time—honoring a clean beginning."
    },
    note: {
      zh: "也是動詞，在西語裡一顆獨立的字就能說完「開新物使用」的輕快。",
      en: "A single everyday Spanish verb capturing the small pleasure of a first use."
    },
    query: "\"estrenar\" Spanish verb meaning"
  },
  {
    id: "madrugada",
    term: "Madrugada",
    script: "",
    pron: "mah-droo-gah-dah",
    origin: { zh: "西班牙文", en: "Spanish" },
    tag: "light",
    meaning: {
      zh: "午夜已過、太陽還沒升起的那段安靜黑夜，街道與呼吸都顯得格外空曠透明。",
      en: "The hushed, glassy stretch between midnight and dawn before the waking city begins."
    },
    note: {
      zh: "在葡萄牙文中同樣存在，與單純的「清晨」（mañana）或「夜晚」（noche）清楚區分。",
      en: "Shared with Portuguese; names the quiet liminal hours after dark and before sunrise."
    },
    query: "\"madrugada\" Spanish Portuguese meaning"
  },
  {
    id: "arrebol",
    term: "Arrebol",
    script: "",
    pron: "ah-reh-bol",
    origin: { zh: "西班牙文", en: "Spanish" },
    tag: "light",
    meaning: {
      zh: "日出或日落時分，雲層邊緣被低垂陽光悄悄染上的一抹珊瑚紅或橘粉光澤。",
      en: "The warm coral and rose flush brushed across clouds at sunrise or sunset."
    },
    note: {
      zh: "與拉丁語「rubor」（紅潤）同源，常出現在西班牙語詩歌中。",
      en: "Related to Latin rubor (redness); a poetic word for sunlit cloud-glow."
    },
    query: "\"arrebol\" Spanish word meaning clouds"
  },
  {
    id: "friolero",
    term: "Friolero",
    script: "",
    pron: "free-oh-leh-roh",
    origin: { zh: "西班牙文", en: "Spanish" },
    tag: "warmth",
    meaning: {
      zh: "特別怕冷、在微微涼意裡就會立刻想拉起圍巾或把雙手收進杯子裡的人。",
      en: "A person especially sensitive to the cold—quick to reach for a scarf or a warm mug."
    },
    note: {
      zh: "在西班牙語裡是一個親切帶點笑意的日常形容詞（陰性作 friolera）。",
      en: "An affectionate everyday noun/adjective (feminine: friolera)."
    },
    query: "\"friolero\" Spanish meaning"
  },
  {
    id: "desvelado",
    term: "Desvelado",
    script: "",
    pron: "des-veh-lah-doh",
    origin: { zh: "西班牙文", en: "Spanish" },
    tag: "solitude",
    meaning: {
      zh: "不是單純沒睡著，而是夜裡眼睛還亮著、思緒清醒得放不下來，直到天色微白。",
      en: "Lying wide awake through the night, mind clear and restless until morning arrives."
    },
    note: {
      zh: "字面帶有「無法拉下眼瞼／面紗」的意象，也指熬夜守護一件事的人。",
      en: "Literally \"un-veiled\"; also used warmly for keeping vigil over someone or a project."
    },
    query: "\"desvelado\" Spanish word meaning"
  },
  {
    id: "saudade",
    term: "Saudade",
    script: "",
    pron: "sow-dah-jee",
    origin: { zh: "葡萄牙文", en: "Portuguese" },
    tag: "memory",
    meaning: {
      zh: "對曾深深珍愛、如今不在身邊的人事物，懷著一種柔軟而微酸的長久思念。",
      en: "A bittersweet, tender longing for someone or something loved and no longer near."
    },
    note: {
      zh: "與法朵（Fado）歌謠息息相關，連「可能永遠不再回來」的淡淡知覺也包含在內。",
      en: "Deeply woven into Portuguese fado music; holds both gratitude and quiet absence."
    },
    query: "\"saudade\" Portuguese meaning etymology"
  },
  {
    id: "cafune",
    term: "Cafuné",
    script: "",
    pron: "kah-foo-neh",
    origin: { zh: "巴西葡文", en: "Brazilian Portuguese" },
    tag: "warmth",
    meaning: {
      zh: "什麼話也不用說，只是輕輕把手指穿過對方頭髮，慢慢安撫的溫柔觸碰。",
      en: "Gently running your fingers through someone’s hair in quiet affection or comfort."
    },
    note: {
      zh: "一般認為源自金本杜語（Kimbundu）詞根，是巴西日常裡極為親切的動詞片語。",
      en: "Widely traced to Kimbundu roots brought to Brazil; used as fazer cafuné."
    },
    query: "\"cafuné\" Brazilian Portuguese meaning etymology"
  },
  {
    id: "desenrascanco",
    term: "Desenrascanço",
    script: "",
    pron: "deh-zen-ras-kan-soo",
    origin: { zh: "葡萄牙文", en: "Portuguese" },
    tag: "craft",
    meaning: {
      zh: "手邊明明沒有完美工具或現成答案，卻依然能冷靜用身邊的小東西解開難題。",
      en: "Quietly improvising a workable way out of a jam using whatever happens to be at hand."
    },
    note: {
      zh: "與印地語的 jugaad 遙相呼應，描寫的都是不慌不忙的民間巧思。",
      en: "A Portuguese cousin to Hindi jugaad—calm resourcefulness without panic."
    },
    query: "\"desenrascanço\" Portuguese meaning"
  },
  {
    id: "aconchego",
    term: "Aconchego",
    script: "",
    pron: "ah-kohn-sheh-goo",
    origin: { zh: "葡萄牙文", en: "Portuguese" },
    tag: "warmth",
    meaning: {
      zh: "被妥善擁在暖和被窩、屋簷或親友身旁時，那份不用著急起身的安全舒坦。",
      en: "Snug, reassuring warmth—the quiet comfort of shelter, soft linen, or familiar arms."
    },
    note: {
      zh: "來自動詞「aconchegar」（輕輕拉近靠攏），語氣比「舒適」更貼身柔軟。",
      en: "From aconchegar (to draw close); warmer and more intimate than mere comfort."
    },
    query: "\"aconchego\" Portuguese meaning"
  },
  {
    id: "desassossego",
    term: "Desassossego",
    script: "",
    pron: "deh-zah-soo-seh-goo",
    origin: { zh: "葡萄牙文", en: "Portuguese" },
    tag: "solitude",
    meaning: {
      zh: "外表看來一切平靜，心底卻有一種說不上名字的細微躁動與清醒不安。",
      en: "A quiet, persistent inner restlessness beneath an otherwise still surface."
    },
    note: {
      zh: "葡萄牙詩人費爾南多·佩索亞（Fernando Pessoa）的代表散文即名為《惶然錄》。",
      en: "Title of Fernando Pessoa’s classic work, The Book of Disquiet (Livro do Desassossego)."
    },
    query: "\"desassossego\" Fernando Pessoa Portuguese meaning"
  },
  {
    id: "mormaco",
    term: "Mormaço",
    script: "",
    pron: "mor-mah-soo",
    origin: { zh: "葡萄牙文", en: "Portuguese" },
    tag: "nature",
    meaning: {
      zh: "天色多雲甚至沒有直曬陽光，空氣卻悶悶暖暖、像一場雨正在暗暗醞釀。",
      en: "Heavy, humid warmth hanging beneath overcast skies, often hinting at rain to come."
    },
    note: {
      zh: "精準形容亞熱帶午後常見、既非晴朗亦非涼爽的厚重空氣。",
      en: "Familiar across humid coasts—warmth without direct glare."
    },
    query: "\"mormaço\" Portuguese weather meaning"
  },
  {
    id: "dolce-far-niente",
    term: "Dolce far niente",
    script: "",
    pron: "dol-cheh far nyen-teh",
    origin: { zh: "義大利文", en: "Italian" },
    tag: "solitude",
    meaning: {
      zh: "什麼也不必趕、什麼也不算進度，只是安心享受「無所事事的甜美」。",
      en: "The unhurried sweetness of doing nothing at all, completely free of guilt."
    },
    note: {
      zh: "與單純滑手機拖延不同，它是一段有意識地留給呼吸與日光的空白。",
      en: "Not passive procrastination—an intentional pause to simply inhabit the afternoon."
    },
    query: "\"dolce far niente\" Italian meaning"
  },
  {
    id: "passeggiata",
    term: "Passeggiata",
    script: "",
    pron: "pah-sed-jah-tah",
    origin: { zh: "義大利文", en: "Italian" },
    tag: "gathering",
    meaning: {
      zh: "傍晚微涼時沿著廣場與街道慢慢走一圈，不為到達哪裡，只為看看鄰里與暮色。",
      en: "The unhurried early-evening stroll taken purely to greet neighbors and catch the fading light."
    },
    note: {
      zh: "在許多義大利小鎮，黃昏時分出門散步幾乎是一場不用預約的社區問候。",
      en: "A daily ritual in Italian towns where walking itself becomes a quiet social gathering."
    },
    query: "\"passeggiata\" Italian evening stroll tradition"
  },
  {
    id: "abbiocco",
    term: "Abbiocco",
    script: "",
    pron: "ah-byok-koh",
    origin: { zh: "義大利文", en: "Italian" },
    tag: "warmth",
    meaning: {
      zh: "吃過一頓豐盛溫暖的午餐後，眼皮自然變重、整個人只想靠在椅背打個盹的微倦。",
      en: "The pleasant, heavy-lidded drowsiness that gently rolls in after a hearty meal."
    },
    note: {
      zh: "帶有一點可愛的日常感，在週日家庭午餐後尤其常見。",
      en: "An affectionate everyday Italian word, especially true after Sunday lunch."
    },
    query: "\"abbiocco\" Italian word meaning"
  },
  {
    id: "culaccino",
    term: "Culaccino",
    script: "",
    pron: "koo-laht-chee-noh",
    origin: { zh: "義大利文", en: "Italian" },
    tag: "craft",
    meaning: {
      zh: "冰涼玻璃杯拿開之後，安靜留在木桌表面那一圈微濕的圓形水痕。",
      en: "The faint, damp ring left behind on a table by the bottom of a cold glass."
    },
    note: {
      zh: "原本也指長條麵包的頭尾兩端，後來也常指杯底留下的短暫印記。",
      en: "Also used for the crust end of a loaf, as well as the transient ring of condensation."
    },
    query: "\"culaccino\" Italian word meaning glass ring"
  },
  {
    id: "meriggiare",
    term: "Meriggiare",
    script: "",
    pron: "meh-rid-jah-reh",
    origin: { zh: "義大利文", en: "Italian" },
    tag: "nature",
    meaning: {
      zh: "正午陽光最烈的時候，退到樹蔭或牆影底下靜靜歇息，聽著蟬聲走過中午。",
      en: "Resting quietly in cool shade during the brightest heat of midday."
    },
    note: {
      zh: "諾貝爾文學獎詩人蒙塔萊（Eugenio Montale）有著名詩作以此詞開篇。",
      en: "Made iconic by Nobel laureate Eugenio Montale’s poem Meriggiare pallido e assorto."
    },
    query: "\"meriggiare\" Eugenio Montale Italian meaning"
  },
  {
    id: "sprezzatura",
    term: "Sprezzatura",
    script: "",
    pron: "spret-sah-too-rah",
    origin: { zh: "義大利文", en: "Italian" },
    tag: "craft",
    meaning: {
      zh: "背後其實下足了工夫，呈現出來卻顯得毫不費力、自然得像天生如此。",
      en: "Studied ease—making practiced craft look natural, calm, and completely effortless."
    },
    note: {
      zh: "由文藝復興作家卡斯蒂利奧內於 1528 年《廷臣論》中提出。",
      en: "Introduced by Baldassare Castiglione in The Book of the Courtier (1528)."
    },
    query: "\"sprezzatura\" Castiglione meaning"
  },
  {
    id: "magari",
    term: "Magari",
    script: "",
    pron: "mah-gah-ree",
    origin: { zh: "義大利文", en: "Italian" },
    tag: "wander",
    meaning: {
      zh: "把「要真能那樣就好了」這整句輕輕含在一個詞裡，帶點嚮往又帶著微笑。",
      en: "A single word holding both wistfulness and hope: \"if only,\" or \"how nice that would be.\""
    },
    note: {
      zh: "來自古希臘語「makários」（有福的），單獨脫口而出就能表達心情。",
      en: "Traces back to Greek makários (blessed); versatile across conversation."
    },
    query: "\"magari\" Italian word meaning etymology"
  },
  {
    id: "gezelligheid",
    term: "Gezelligheid",
    script: "",
    pron: "kheh-zel-ikh-hite",
    origin: { zh: "荷蘭文", en: "Dutch" },
    tag: "gathering",
    meaning: {
      zh: "空氣裡那股讓人想多坐一會兒的融洽與熱絡，不奢華，只要燈光柔和、談話自然。",
      en: "Warm, convivial atmosphere—the inviting ease of a cozy room and good company."
    },
    note: {
      zh: "荷蘭人日常最常用的形容詞之一，涵蓋空間、氣氛與相聚時的舒服感。",
      en: "One of the most central untranslatable words in Dutch daily life."
    },
    query: "\"gezelligheid\" Dutch meaning"
  },
  {
    id: "uitwaaien",
    term: "Uitwaaien",
    script: "",
    pron: "owt-vie-en",
    origin: { zh: "荷蘭文", en: "Dutch" },
    tag: "nature",
    meaning: {
      zh: "刻意走到海邊或迎風步道，讓強勁的風把一整天擠在腦海裡的雜訊吹散。",
      en: "Walking out into crisp wind on purpose to let it clear and air out your mind."
    },
    note: {
      zh: "「uit」（向外）＋「waaien」（吹風），直譯就是「出去被風吹透」。",
      en: "From uit (out) and waaien (to blow); literally \"to walk out into the wind.\""
    },
    query: "\"uitwaaien\" Dutch word meaning"
  },
  {
    id: "niksen",
    term: "Niksen",
    script: "",
    pron: "nik-sen",
    origin: { zh: "荷蘭文", en: "Dutch" },
    tag: "solitude",
    meaning: {
      zh: "不追求效率、也沒有一定要完成的目的，單純放空坐著聽雨或看雲移過去。",
      en: "Doing nothing without purpose—simply sitting still and letting the mind drift unsteered."
    },
    note: {
      zh: "源自荷蘭語「niks」（什麼都沒有），是刻意反對過度緊繃的小習慣。",
      en: "Derived from niks (nothing), embracing quiet idleness as mental rest."
    },
    query: "\"niksen\" Dutch meaning doing nothing"
  },
  {
    id: "voorpret",
    term: "Voorpret",
    script: "",
    pron: "for-pret",
    origin: { zh: "荷蘭文", en: "Dutch" },
    tag: "warmth",
    meaning: {
      zh: "快樂還沒真正抵達之前，光是翻看行程、準備衣服或倒數日子就先享受到的歡喜。",
      en: "The bright enjoyment of looking forward to an outing or celebration before it arrives."
    },
    note: {
      zh: "與德文 Vorfreude 同義，另有相反概念「napret」（結束後的回味）。",
      en: "Paralleled by German Vorfreude; paired with napret (joy lingering afterward)."
    },
    query: "\"voorpret\" Dutch word meaning"
  },
  {
    id: "kuieren",
    term: "Kuieren",
    script: "",
    pron: "kow-yuh-ren",
    origin: { zh: "荷蘭文", en: "Dutch" },
    tag: "wander",
    meaning: {
      zh: "不為了趕路也不為了計步數，只是雙手插在口袋裡、腳步輕輕地四處閒晃。",
      en: "To stroll slowly and aimlessly for the pure quiet pleasure of moving unhurriedly."
    },
    note: {
      zh: "在荷蘭北部方言中，還引申出「坐著慢慢聊天」的親切意思。",
      en: "In regional Dutch dialects, it also extends to chatting leisurely."
    },
    query: "\"kuieren\" Dutch verb meaning"
  },
  {
    id: "sonder",
    term: "Sonder",
    script: "",
    pron: "son-der",
    origin: { zh: "現代英文", en: "Modern English" },
    tag: "wander",
    meaning: {
      zh: "某個瞬間突然意識到，擦肩而過的每個陌生人，也各自活在和自己一樣龐雜細膩的人生裡。",
      en: "The sudden realization that every passerby is living a life as vivid and layered as your own."
    },
    note: {
      zh: "由 John Koenig 於 2012 年《模糊悲傷辭典》所創，雖非古典詞彙卻廣受共鳴。",
      en: "Coined in 2012 by John Koenig in The Dictionary of Obscure Sorrows."
    },
    query: "\"sonder\" John Koenig Dictionary of Obscure Sorrows"
  },
  {
    id: "petrichor",
    term: "Petrichor",
    script: "",
    pron: "peh-tri-kor",
    origin: { zh: "英文", en: "English" },
    tag: "nature",
    meaning: {
      zh: "久旱之後第一陣雨落上乾燥泥土與石面時，緩緩升起的那股清冽泥土香氣。",
      en: "The unmistakable earthy scent rising when rain first falls on dry soil and warm stone."
    },
    note: {
      zh: "由澳洲科學家 Bear 與 Thomas 於 1964 年命名，源自希臘語「石頭」與「神之血」。",
      en: "Coined by researchers Isabel Joy Bear and Richard Thomas in Nature (1964)."
    },
    query: "\"petrichor\" 1964 Bear Thomas Nature etymology"
  },
  {
    id: "vellichor",
    term: "Vellichor",
    script: "",
    pron: "vel-i-kor",
    origin: { zh: "現代英文", en: "Modern English" },
    tag: "memory",
    meaning: {
      zh: "走進舊書店時，紙頁微黃氣息與滿牆被他人翻閱過的故事所喚起的安靜迷惘。",
      en: "The wistful stillness felt inside used bookstores lined with pages already lived through."
    },
    note: {
      zh: "同樣出自 John Koenig 的現代造詞，融合 vellum（羊皮紙）與 ichor 的意象。",
      en: "A modern coinage by John Koenig blending vellum (parchment) and ichor."
    },
    query: "\"vellichor\" John Koenig meaning"
  },
  {
    id: "apricity",
    term: "Apricity",
    script: "",
    pron: "uh-pri-si-tee",
    origin: { zh: "古英文詞彙", en: "Archaic English" },
    tag: "light",
    meaning: {
      zh: "清冷冬日裡，恰好曬在臉龐與手背上的那一小塊安靜陽光與暖度。",
      en: "The quiet warmth of the sun felt on your face during a crisp winter day."
    },
    note: {
      zh: "收錄於 1656 年 Thomas Blount 辭典，源自拉丁語 apricus（向陽溫暖的）。",
      en: "Recorded in Thomas Blount’s Glossographia (1656), from Latin apricus (sunny)."
    },
    query: "\"apricity\" 1656 Thomas Blount winter sun"
  },
  {
    id: "serendipity",
    term: "Serendipity",
    script: "",
    pron: "seh-ren-di-pi-tee",
    origin: { zh: "英文", en: "English" },
    tag: "wander",
    meaning: {
      zh: "並未刻意尋找，卻在留心與偶然之間剛好遇見一件出乎意料的美好事物。",
      en: "Stumbling upon something unexpectedly fortunate through chance paired with quiet attention."
    },
    note: {
      zh: "1754 年由作家 Horace Walpole 依據波斯童話《錫蘭三王子》所創。",
      en: "Coined in 1754 by Horace Walpole after the fairy tale The Three Princes of Serendip."
    },
    query: "\"serendipity\" Horace Walpole 1754 origin"
  },
  {
    id: "halcyon",
    term: "Halcyon",
    script: "",
    pron: "hal-see-on",
    origin: { zh: "英文", en: "English" },
    tag: "memory",
    meaning: {
      zh: "回頭想起時顯得風平浪靜、光色柔暖的一段安好往日。",
      en: "Calm, golden, and unhurried—often used for peaceful days looked back upon fondly."
    },
    note: {
      zh: "典出希臘神話中的翠鳥，傳說牠在海上築巢的冬日裡海面會平息無波。",
      en: "From Greek halkyōn (kingfisher), rumored in myth to calm winter seas while nesting."
    },
    query: "\"halcyon\" etymology kingfisher myth"
  },
  {
    id: "psithurism",
    term: "Psithurism",
    script: "",
    pron: "sith-yoo-riz-um",
    origin: { zh: "英文", en: "English" },
    tag: "nature",
    meaning: {
      zh: "風穿過樹林枝葉時，層層輕輕摩挲發出的細碎沙沙聲。",
      en: "The soft whispering rustle of wind passing gently through leaves and branches."
    },
    note: {
      zh: "源自古希臘語 psithúrisma（低語聲），在英語中是極具畫面感的擬聲文學詞。",
      en: "From Ancient Greek psithúrisma (a whispering sound)."
    },
    query: "\"psithurism\" etymology wind leaves"
  },
  {
    id: "liminal",
    term: "Liminal",
    script: "",
    pron: "li-mi-nal",
    origin: { zh: "英文", en: "English" },
    tag: "light",
    meaning: {
      zh: "站在「已經離開」與「尚未到達」之間的過渡門檻上，像清晨的空月台或換季前一晚。",
      en: "In-between and transitional—like an empty platform at dawn or the eve between seasons."
    },
    note: {
      zh: "源自拉丁語 limen（門檻），人類學家用以描述狀態轉換的靜默階段。",
      en: "From Latin limen (threshold), adopted in anthropology for transitional states."
    },
    query: "\"liminal\" etymology threshold anthropology"
  },
  {
    id: "alpenglow",
    term: "Alpenglow",
    script: "",
    pron: "al-pen-gloh",
    origin: { zh: "英文", en: "English" },
    tag: "light",
    meaning: {
      zh: "太陽將落或剛出前，遠處雪白山稜獨自被斜射成粉金色的短暫餘暉。",
      en: "The soft rose and amber glow lighting high mountain peaks just before sunrise or after dusk."
    },
    note: {
      zh: "譯借自德文 Alpenglühen，指的是大氣折射留在高處岩雪上的微光。",
      en: "Calque of German Alpenglühen, naming indirect twilight light across high summits."
    },
    query: "\"alpenglow\" Alpenglühen optical phenomenon"
  },
  {
    id: "hiraeth",
    term: "Hiraeth",
    script: "",
    pron: "hee-rythe",
    origin: { zh: "威爾斯文", en: "Welsh" },
    tag: "memory",
    meaning: {
      zh: "對家鄉、過往或某個也許從未真正存在過的地方，所懷有的沉靜鄉愁。",
      en: "A quiet homesickness for a home, time, or place you cannot return to—or perhaps never quite knew."
    },
    note: {
      zh: "在威爾斯文化中承載極深情感，常與葡文 saudade 並稱為世界最難翻譯的詞之一。",
      en: "Often placed alongside Portuguese saudade as an emblem of layered longing."
    },
    query: "\"hiraeth\" Welsh word meaning etymology"
  },
  {
    id: "cwtch",
    term: "Cwtch",
    script: "",
    pron: "kootch",
    origin: { zh: "威爾斯文", en: "Welsh" },
    tag: "warmth",
    meaning: {
      zh: "既像一個把人整個人藏起來的安全擁抱，也指家裡某個能安心縮進去的小角落。",
      en: "A sheltering, unhurried hug—or the cozy cupboard-like nook where something is kept safe."
    },
    note: {
      zh: "母音唸法接近英文「butcher」裡的 u，帶有濃厚威爾斯日常溫情。",
      en: "Pronounced to rhyme with \"butch\"; blends affection with a sense of safe harbor."
    },
    query: "\"cwtch\" Welsh word meaning hug"
  },
  {
    id: "cosagach",
    term: "Còsagach",
    script: "",
    pron: "ko-sa-gakh",
    origin: { zh: "蘇格蘭蓋爾文", en: "Scottish Gaelic" },
    tag: "warmth",
    meaning: {
      zh: "窗外海風正緊、雨點打在屋簷上時，躲在室內感受的踏實遮蔽與暖意。",
      en: "Feeling snug, sheltered, and quietly warm while weather moves fiercely outside."
    },
    note: {
      zh: "字源與「小窩、縫隙」（còs）有關，被視為高地版的安心避風感。",
      en: "Related to còs (hollow/recess), describing snug refuge from rough coastal weather."
    },
    query: "\"còsagach\" Scottish Gaelic meaning"
  },
  {
    id: "craic",
    term: "Craic",
    script: "",
    pron: "krak",
    origin: { zh: "愛爾蘭文", en: "Irish" },
    tag: "gathering",
    meaning: {
      zh: "合拍的笑話、輕鬆的音樂與自然流動的談天，讓整個晚上不知不覺變得很明亮。",
      en: "Warm, lively banter and easy good fun shared effortlessly among friends."
    },
    note: {
      zh: "從中古英語 crack 演變入愛爾蘭語並重新回到英語，問候常說 “What’s the craic?”。",
      en: "Gaelicized form of English/Scots crack; central to Irish conversation."
    },
    query: "\"craic\" Irish meaning etymology"
  },
  {
    id: "toska",
    term: "Toska",
    script: "тоска",
    pron: "toh-skah",
    origin: { zh: "俄文", en: "Russian" },
    tag: "memory",
    meaning: {
      zh: "有時說不出任何具體原因，心底卻泛起一層薄霧般深沉而靜默的鬱悶與思念。",
      en: "A dull, aching heaviness of spirit—sometimes sharp longing, sometimes quiet, groundless wistfulness."
    },
    note: {
      zh: "作家納博可夫曾寫道：英文裡沒有任何單字能承接 toska 的每一層陰影。",
      en: "Vladimir Nabokov famously wrote that no single English word renders all shades of toska."
    },
    query: "\"toska\" тоска Nabokov Russian meaning"
  },
  {
    id: "uyut",
    term: "Uyut",
    script: "уют",
    pron: "oo-yoot",
    origin: { zh: "俄文", en: "Russian" },
    tag: "warmth",
    meaning: {
      zh: "房間整齊、燈光低柔、門窗關好之後那股屬於家的安穩與妥貼氣息。",
      en: "The quiet domestic harmony of a room made gentle, orderly, and deeply welcoming."
    },
    note: {
      zh: "常與廚房茶壺、羊毛毯與冬天雪夜連在一起，是俄語裡最溫暖的日常詞之一。",
      en: "Evokes kettle warmth, woven blankets, and sheltered calm against winter."
    },
    query: "\"uyut\" уют Russian meaning coziness"
  },
  {
    id: "nezhnost",
    term: "Nezhnost",
    script: "нежность",
    pron: "nyezh-nost",
    origin: { zh: "俄文", en: "Russian" },
    tag: "warmth",
    meaning: {
      zh: "不帶佔有也不張揚，像把易碎的東西輕輕捧在掌心裡的柔和與體貼。",
      en: "Quiet, careful tenderness—treating someone or a moment with unhurried gentleness."
    },
    note: {
      zh: "形容詞為 нежный，既可描寫觸感、晨光，也可形容一個人說話的分寸。",
      en: "Applies equally to a soft voice, dawn light, and quiet affection."
    },
    query: "\"nezhnost\" нежность Russian meaning"
  },
  {
    id: "tesknota",
    term: "Tęsknota",
    script: "",
    pron: "ten-sknoh-tah",
    origin: { zh: "波蘭文", en: "Polish" },
    tag: "memory",
    meaning: {
      zh: "夾帶著一點惆悵、一點期盼與說不出口的柔軟缺席感的靜默渴望。",
      en: "A pensive, wistful longing—quiet sorrow braided with fond attachment to what is absent."
    },
    note: {
      zh: "波蘭學者常以它描寫對童年記憶、家園與逝去季節的複合情感。",
      en: "Central in Polish poetry and memoir for layered nostalgia and longing."
    },
    query: "\"tęsknota\" Polish word meaning"
  },
  {
    id: "pohoda",
    term: "Pohoda",
    script: "",
    pron: "poh-hoh-dah",
    origin: { zh: "捷克文", en: "Czech" },
    tag: "solitude",
    meaning: {
      zh: "一切順順妥妥、心裡沒有疙瘩也沒有催促，連天氣與步伐都剛剛好。",
      en: "Unruffled ease—a calm state where mood, company, and weather simply fall into harmony."
    },
    note: {
      zh: "在捷克語中也常當成「沒關係、很輕鬆」的日常回應，語氣明亮舒坦。",
      en: "Used warmly for both peaceful weather and an easygoing \"all is well.\""
    },
    query: "\"pohoda\" Czech word meaning"
  },
  {
    id: "merak",
    term: "Merak",
    script: "мерак",
    pron: "meh-rahk",
    origin: { zh: "塞爾維亞文", en: "Serbian" },
    tag: "warmth",
    meaning: {
      zh: "不靠花大錢，只憑一杯濃咖啡、一段舊歌或幾位老友，就覺得人生剛好的滿足。",
      en: "Wholehearted delight taken from the simplest daily pleasures shared without haste."
    },
    note: {
      zh: "跨巴爾幹地區通用的生活語彙，詞源可追溯至鄂圖曼土耳其語。",
      en: "Beloved across the Balkans, carrying the ease of slowing down for small joys."
    },
    query: "\"merak\" Serbian Balkan word meaning"
  },
  {
    id: "meraki",
    term: "Meraki",
    script: "μεράκι",
    pron: "meh-rah-kee",
    origin: { zh: "希臘文", en: "Greek" },
    tag: "craft",
    meaning: {
      zh: "哪怕只是煮一壺咖啡或整理一張書桌，都安安靜靜把自己的一點心意放進去。",
      en: "Doing even a modest task with quiet care, soul, and a piece of your own attention."
    },
    note: {
      zh: "現代希臘日常用詞，源自土耳其語 merak（熱衷與細心喜愛）。",
      en: "Everyday modern Greek word borrowed historically from Turkish merak."
    },
    query: "\"meraki\" μεράκι Greek meaning"
  },
  {
    id: "filoxenia",
    term: "Filoxenia",
    script: "φιλοξενία",
    pron: "fee-lok-seh-nee-ah",
    origin: { zh: "希臘文", en: "Greek" },
    tag: "gathering",
    meaning: {
      zh: "把剛遇見的陌生人當作遠道而來的朋友，自然而然為他多擺一張椅子。",
      en: "Warm hospitality extended instinctively to a stranger as if greeting a friend."
    },
    note: {
      zh: "直譯「對陌生人的友善」（phílos ＋ xénos），是地中海古老的待客倫理。",
      en: "Literally \"love of the stranger,\" an ancient cornerstone of Greek hospitality."
    },
    query: "\"philoxenia\" φιλοξενία Greek hospitality"
  },
  {
    id: "parea",
    term: "Parea",
    script: "παρέα",
    pron: "pah-reh-ah",
    origin: { zh: "希臘文", en: "Greek" },
    tag: "gathering",
    meaning: {
      zh: "一群相處時不用演戲的朋友，聚在一起分享想法、價值觀與輕鬆笑聲的圈子。",
      en: "A close circle of friends who gather regularly to trade thoughts, laughter, and quiet support."
    },
    note: {
      zh: "源自希臘語「共同在場」（paréa），重點在於彼此精神上合得來。",
      en: "Describes both the company of friends and the shared spirit between them."
    },
    query: "\"parea\" παρέα Greek meaning friends"
  },
  {
    id: "volta",
    term: "Volta",
    script: "βόλτα",
    pron: "vol-tah",
    origin: { zh: "希臘文", en: "Greek" },
    tag: "wander",
    meaning: {
      zh: "沒有非去不可的目的地，只是在傍晚走出門、順著風慢慢繞一圈再回家。",
      en: "A casual outing or twilight walk taken simply for air, motion, and a change of scene."
    },
    note: {
      zh: "借自義大利文「繞一圈」（volta），在希臘日常裡幾乎天天出現。",
      en: "From Italian volta (a turn); central to everyday evening life in Greece."
    },
    query: "\"volta\" βόλτα Greek stroll meaning"
  },
  {
    id: "yakamoz",
    term: "Yakamoz",
    script: "",
    pron: "yah-kah-mohz",
    origin: { zh: "土耳其文", en: "Turkish" },
    tag: "light",
    meaning: {
      zh: "夜海裡被波紋輕輕晃動的月光，或水下生物在划過水面時散出的那一層淡藍微光。",
      en: "Moonlight flickering across dark sea waves—and in strict usage, gentle marine bioluminescence."
    },
    note: {
      zh: "源自希臘語，意指光線透過水面折射而成的微光，常在土耳其語詩意詞選中名列前茅。",
      en: "Derived from Greek roots describing refracted light; cherished in Turkish for night-water shimmer."
    },
    query: "\"yakamoz\" Turkish meaning etymology"
  },
  {
    id: "keyif",
    term: "Keyif",
    script: "",
    pron: "kay-yeef",
    origin: { zh: "土耳其文", en: "Turkish" },
    tag: "solitude",
    meaning: {
      zh: "身體舒坦、心境清明，泡完一杯紅茶後慢慢靠著窗邊享受當下的圓滿餘暇。",
      en: "Pleasant, unhurried contentment—settling into a quiet pause with zero desire to rush."
    },
    note: {
      zh: "來自阿拉伯語 kayf（愉悅的心境狀態），常用在「慢慢享用」的日常語句。",
      en: "Related to Arabic kayf; expresses relaxed enjoyment of mood and moment."
    },
    query: "\"keyif\" Turkish word meaning"
  },
  {
    id: "huzun",
    term: "Hüzün",
    script: "",
    pron: "hoo-zoon",
    origin: { zh: "土耳其文", en: "Turkish" },
    tag: "memory",
    meaning: {
      zh: "並非絕望，而是一整座舊城、黃昏渡輪與微冷冬雨裡共同承載的溫柔悵惘。",
      en: "A communal, soft-edged melancholy woven into old streets, fading empires, and misty dusk."
    },
    note: {
      zh: "諾貝爾文學獎得主奧罕·帕慕克（Orhan Pamuk）於《伊斯坦堡》中細膩闡釋。",
      en: "Deeply explored by Nobel laureate Orhan Pamuk in his memoir Istanbul."
    },
    query: "\"hüzün\" Orhan Pamuk Istanbul meaning"
  },
  {
    id: "kolay-gelsin",
    term: "Kolay gelsin",
    script: "",
    pron: "koh-lie gel-sin",
    origin: { zh: "土耳其文", en: "Turkish" },
    tag: "gathering",
    meaning: {
      zh: "經過正在工作、清掃或賣麵包的人身邊時，順口道出「願這件事做起來輕鬆些」。",
      en: "A gentle greeting offered to anyone at work, wishing that their task comes easily."
    },
    note: {
      zh: "比「辛苦了」多出一分輕盈祝願，讓陌生人的勞動也被安靜看見。",
      en: "Literally \"may it come easy to you\"; spoken warmly to strangers and friends alike."
    },
    query: "\"kolay gelsin\" Turkish phrase meaning"
  },
  {
    id: "tarab",
    term: "Tarab",
    script: "طرب",
    pron: "tah-rahb",
    origin: { zh: "阿拉伯文", en: "Arabic" },
    tag: "light",
    meaning: {
      zh: "音樂或歌聲深入耳際時，全身心輕輕被抬起來、忘了時間的陶醉與共鳴。",
      en: "The quiet ecstasy and emotional lift felt when music carries listener and performer together."
    },
    note: {
      zh: "古典阿拉伯音樂美學的核心詞彙，強調聽眾與歌者之間的即時呼應。",
      en: "Central to classical Arabic music—describing mutual enchantment between sound and ear."
    },
    query: "\"tarab\" طرب Arabic music meaning"
  },
  {
    id: "samar",
    term: "Samar",
    script: "سمر",
    pron: "sah-mar",
    origin: { zh: "阿拉伯文", en: "Arabic" },
    tag: "gathering",
    meaning: {
      zh: "夜幕落定、微風轉涼之後，圍坐在月色下慢慢說著故事與閒話的安靜長談。",
      en: "Quiet conversation and storytelling shared beneath moonlight after night settles in."
    },
    note: {
      zh: "詞根同時保留了「月影」與「夜間伴談」的雙重畫面。",
      en: "Carries poetic roots tied to both moonlight shadows and late-evening companionship."
    },
    query: "\"samar\" سمر Arabic word night conversation"
  },
  {
    id: "uns",
    term: "Uns",
    script: "أُنس",
    pron: "oons",
    origin: { zh: "阿拉伯文", en: "Arabic" },
    tag: "warmth",
    meaning: {
      zh: "有人安靜坐在你旁邊不用硬找話題，卻讓夜晚立刻不再空蕩的親切陪伴感。",
      en: "Warm, unstrained intimacy—feeling quietly at home in the company of another or of stillness."
    },
    note: {
      zh: "與「人類」（insān）共享同一詞根，提示人天生渴望安心的親近。",
      en: "Shares its triconsonantal root with insān (human), tying humanity to gentle companionship."
    },
    query: "\"uns\" أُنس Arabic root intimacy meaning"
  },
  {
    id: "deltangi",
    term: "Deltangi",
    script: "دلتنگی",
    pron: "del-tan-gee",
    origin: { zh: "波斯文", en: "Persian" },
    tag: "memory",
    meaning: {
      zh: "想念一個人或一段日子想到心口像變窄了一點，安靜卻清楚地感覺到空位。",
      en: "A feeling of the heart tightening slightly from quiet, sincere longing for someone absent."
    },
    note: {
      zh: "由「del」（心）＋「tang」（窄／緊）組成，直譯就是「心變得狹窄」。",
      en: "Literally \"narrow-heartedness,\" from del (heart) and tang (tight)."
    },
    query: "\"deltangi\" دلتنگی Persian word meaning"
  },
  {
    id: "firgun",
    term: "Firgun",
    script: "פרגון",
    pron: "feer-goon",
    origin: { zh: "希伯來文", en: "Hebrew" },
    tag: "warmth",
    meaning: {
      zh: "看見別人有好事發生時，心裡沒有一絲比較或羨慕，只是純粹替他開心。",
      en: "Unconditional, generous delight taken purely in someone else’s good fortune."
    },
    note: {
      zh: "源自意第緒語口語，是希伯來文日常裡極具溫度的常用詞。",
      en: "Entered modern Hebrew via Yiddish; names selfless gladness without envy."
    },
    query: "\"firgun\" פרגון Hebrew meaning"
  },
  {
    id: "sukoon",
    term: "Sukoon",
    script: "سُکون",
    pron: "soo-koon",
    origin: { zh: "烏爾都文／印地文", en: "Urdu / Hindi" },
    tag: "solitude",
    meaning: {
      zh: "不是單純外部沒聲音，而是心底所有的波紋終於靜下來，安然貼著當下的平靜。",
      en: "Deep, settled stillness—when noise inside quiets down and peace rests lightly in the chest."
    },
    note: {
      zh: "源於阿拉伯語詞根（靜止、棲息），在南亞詩歌與日常中皆珍貴非常。",
      en: "Traceable to Arabic roots meaning stillness and rest; beloved in South Asian verse."
    },
    query: "\"sukoon\" Urdu Hindi meaning stillness"
  },
  {
    id: "jugaad",
    term: "Jugaad",
    script: "जुगाड़",
    pron: "joo-gahd",
    origin: { zh: "印地文", en: "Hindi" },
    tag: "craft",
    meaning: {
      zh: "在資源有限時保持清醒，靠著簡單而機巧的變通，做出剛剛好解決問題的辦法。",
      en: "Flexible, frugal ingenuity—solving a practical hitch cleanly with simple means on hand."
    },
    note: {
      zh: "常見於北印度日常，強調不等待完美條件就先動手理出可行方案。",
      en: "Used across North India for inventive, down-to-earth problem solving."
    },
    query: "\"jugaad\" Hindi word meaning"
  },
  {
    id: "goya",
    term: "Goya",
    script: "گویا",
    pron: "goh-yah",
    origin: { zh: "烏爾都文", en: "Urdu" },
    tag: "memory",
    meaning: {
      zh: "聽一段極好的故事時，在那一瞬間悄悄放下懷疑，像是真的走進了故事裡面。",
      en: "The quiet suspension of disbelief when a story feels so alive it momentarily becomes real."
    },
    note: {
      zh: "字面亦帶「彷彿、宛如」之意，常出現在南亞詩作與敘事之間。",
      en: "Literally \"as if,\" capturing the soft crossing between storytelling and felt reality."
    },
    query: "\"goya\" گویا Urdu word meaning story"
  },
  {
    id: "kilig",
    term: "Kilig",
    script: "",
    pron: "kee-leeg",
    origin: { zh: "他加祿文", en: "Tagalog" },
    tag: "warmth",
    meaning: {
      zh: "想到喜歡的人或看見一個微小溫柔的瞬間時，胃裡像輕輕翻了個跟斗的雀躍感。",
      en: "The bright, fluttering thrill in your stomach sparked by a tender or romantic moment."
    },
    note: {
      zh: "已在 2016 年正式收錄進《牛津英語詞典》，形容日常裡不張揚的心動。",
      en: "Added to the Oxford English Dictionary in 2016."
    },
    query: "\"kilig\" Tagalog Oxford English Dictionary"
  },
  {
    id: "gigil",
    term: "Gigil",
    script: "",
    pron: "gee-geel",
    origin: { zh: "他加祿文", en: "Tagalog" },
    tag: "warmth",
    meaning: {
      zh: "遇見可愛得讓人受不了的小貓或嬰兒時，忍不住想輕輕捏一下臉頰的滿溢疼愛。",
      en: "The irresistible urge to gently squeeze something unbearably cute or dear."
    },
    note: {
      zh: "也可指強烈激動時緊咬牙關的瞬間衝動，是一種滿到溢出來的情緒。",
      en: "Also denotes a rush of intense emotion when feeling overflows restraint."
    },
    query: "\"gigil\" Tagalog word meaning"
  },
  {
    id: "bayanihan",
    term: "Bayanihan",
    script: "",
    pron: "bah-yah-nee-hahn",
    origin: { zh: "他加祿文", en: "Tagalog" },
    tag: "gathering",
    meaning: {
      zh: "不需要計算誰幫了幾分，鄰里自然伸手一起把一件沉重的事順順抬起來的默契。",
      en: "Unforced communal spirit—neighbors pitching in together to lift a load without tallying favors."
    },
    note: {
      zh: "字根來自 bayan（村鎮／群體），最經典的意象是眾人合力搬遷整座竹屋。",
      en: "Rooted in bayan (community); traditionally pictured as neighbors carrying a house together."
    },
    query: "\"bayanihan\" Tagalog meaning origin"
  },
  {
    id: "tampo",
    term: "Tampo",
    script: "",
    pron: "tahm-poh",
    origin: { zh: "他加祿文", en: "Tagalog" },
    tag: "memory",
    meaning: {
      zh: "受了點小委屈卻不想吵架，只是安靜退後半步、不怎麼開口，等著被輕聲察覺。",
      en: "A quiet, temporary withdrawal after feeling slightly hurt—less anger than waiting to be noticed."
    },
    note: {
      zh: "與冷戰報復不同，通常帶有「我依然在乎這段關係」的柔軟前提。",
      en: "Often gentler than sulking, signaling quiet affection waiting for reassurance."
    },
    query: "\"tampo\" Tagalog Filipino word meaning"
  },
  {
    id: "rindu",
    term: "Rindu",
    script: "",
    pron: "reen-doo",
    origin: { zh: "印尼文／馬來文", en: "Indonesian / Malay" },
    tag: "memory",
    meaning: {
      zh: "安靜沉在心底、帶著幾分思念與期待的深深掛念，不喧嘩卻始終都在。",
      en: "Quiet, deep longing—missing someone or home with patient warmth rather than clamor."
    },
    note: {
      zh: "在印尼與馬來歌謠裡頻繁出現，是表達親情、鄉愁與思念的核心字詞。",
      en: "Found across Indonesian and Malay poetry and song for enduring fondness."
    },
    query: "\"rindu\" Indonesian Malay meaning"
  },
  {
    id: "lepak",
    term: "Lepak",
    script: "",
    pron: "leh-pahk",
    origin: { zh: "馬來文", en: "Malay" },
    tag: "solitude",
    meaning: {
      zh: "沒什麼急事要辦，只是找張板凳或咖啡店坐著吹風、發呆或閒聊的鬆散餘暇。",
      en: "Hanging out unhurriedly with no agenda—just sitting, talking, and watching the day drift."
    },
    note: {
      zh: "源自馬來半島與星馬日常文化，象徵留給彼此的一點鬆動空檔。",
      en: "Everyday Malay and Singlish word celebrating unhurried downtime."
    },
    query: "\"lepak\" Malay Singlish meaning"
  },
  {
    id: "kreng-jai",
    term: "Kreng jai",
    script: "เกรงใจ",
    pron: "kreng jai",
    origin: { zh: "泰文", en: "Thai" },
    tag: "gathering",
    meaning: {
      zh: "擔心自己的請求會打擾到對方，因體貼與分寸而寧願先多退讓一步的心意。",
      en: "Thoughtful reluctance to impose on another person out of care for their comfort and peace."
    },
    note: {
      zh: "直譯接近「對他人的心保持敬意」，是理解泰國日常禮節的重要鑰匙。",
      en: "Roughly \"feeling considerate toward another’s heart.\""
    },
    query: "\"kreng jai\" เกรงใจ Thai meaning"
  },
  {
    id: "sabai",
    term: "Sabai",
    script: "สบาย",
    pron: "sah-bye",
    origin: { zh: "泰文", en: "Thai" },
    tag: "solitude",
    meaning: {
      zh: "身心都鬆鬆貼合著眼前的溫度與節奏，像午後電風扇吹過時剛好的舒坦。",
      en: "Unhurried ease of body and mind—feeling light, comfortable, and at peace where you are."
    },
    note: {
      zh: "常見問候語「สบายดีไหม」（sabai dee mai）字面就是「一切安好舒坦嗎」。",
      en: "Heard daily in the greeting sabai dee mai? (\"Are you well and at ease?\")."
    },
    query: "\"sabai\" สบาย Thai word meaning"
  },
  {
    id: "bang-khuang",
    term: "Bâng khuâng",
    script: "",
    pron: "bahng khwahng",
    origin: { zh: "越南文", en: "Vietnamese" },
    tag: "memory",
    meaning: {
      zh: "說不上高興也說不上難過，像站在午後陽台上忽然想起某件遙遠的事而略微出神。",
      en: "A drifting, gently wistful reverie—caught between vague nostalgia and quiet reflection."
    },
    note: {
      zh: "屬於越南詩歌裡常見的疊韻感性詞，形容思緒輕輕飄散的質地。",
      en: "A lyrical Vietnamese reduplicative word expressing soft, suspended nostalgia."
    },
    query: "\"bâng khuâng\" Vietnamese word meaning"
  },
  {
    id: "tam-su",
    term: "Tâm sự",
    script: "",
    pron: "tuhm soo",
    origin: { zh: "越南文", en: "Vietnamese" },
    tag: "gathering",
    meaning: {
      zh: "在信任的人面前，終於不必維持體面，安靜把心裡積著的話說出來的深談。",
      en: "Opening one’s heart quietly to someone trusted—confiding what has been held unspoken."
    },
    note: {
      zh: "源自漢越詞「心事」，在越南日常裡常用作動詞「一起聊聊心裡話」。",
      en: "From Sino-Vietnamese meaning \"heart’s matters,\" used warmly as a verb."
    },
    query: "\"tâm sự\" Vietnamese meaning confide"
  },
  {
    id: "pono",
    term: "Pono",
    script: "",
    pron: "poh-noh",
    origin: { zh: "夏威夷文", en: "Hawaiian" },
    tag: "craft",
    meaning: {
      zh: "對自己、他人與這片土地都維持誠實、平衡與妥善的位置，讓事情回到順暢的正軌。",
      en: "Living in quiet balance, integrity, and rightness with oneself, others, and the land."
    },
    note: {
      zh: "出現在夏威夷州格言之中，涵蓋倫理、秩序與身心之間的和諧。",
      en: "Embedded in the Hawaiian motto, uniting fairness, honesty, and natural balance."
    },
    query: "\"pono\" Hawaiian concept meaning balance"
  },
  {
    id: "turangawaewae",
    term: "Tūrangawaewae",
    script: "",
    pron: "too-rah-ngah-why-why",
    origin: { zh: "毛利文", en: "Māori" },
    tag: "nature",
    meaning: {
      zh: "那片只要雙腳踩上去，心裡就明白「我屬於這裡、有權利站著」的歸屬之地。",
      en: "A place to stand—where you feel deeply rooted, empowered, and quietly at home."
    },
    note: {
      zh: "由 tūranga（立足處）＋ waewae（雙腳）組成，連結土地、記憶與共同體。",
      en: "From tūranga (standing place) and waewae (feet)."
    },
    query: "\"tūrangawaewae\" Māori meaning place to stand"
  },
  {
    id: "ubuntu",
    term: "Ubuntu",
    script: "",
    pron: "oo-boon-too",
    origin: { zh: "祖魯／科薩文", en: "Zulu / Xhosa" },
    tag: "gathering",
    meaning: {
      zh: "我之所以能成為我，是因為有我們彼此看見與承接——人的完整從不孤立存在。",
      en: "Shared humanity—the quiet understanding that a person becomes whole through others."
    },
    note: {
      zh: "源自南部非洲班圖語系格言 “Umuntu ngumuntu ngabantu”。",
      en: "Rooted in the Nguni proverb \"Umuntu ngumuntu ngabantu.\""
    },
    query: "\"ubuntu\" Nguni Zulu Xhosa philosophy meaning"
  },
  {
    id: "iktsuarpok",
    term: "Iktsuarpok",
    script: "",
    pron: "ik-tsoo-ar-pohk",
    origin: { zh: "因紐特文", en: "Inuit (Inuktitut)" },
    tag: "gathering",
    meaning: {
      zh: "等著重要的人來訪時，按捺不住一次又一次走到門口探望巷子是否出現他的身影。",
      en: "The eager habit of stepping outside again and again to check if someone you await is arriving."
    },
    note: {
      zh: "描寫的是一種帶有微溫期待的坐立難安，特別貼合靜謐冬日裡的守候。",
      en: "Names the warm restlessness of peering down the lane for a long-expected guest."
    },
    query: "\"iktsuarpok\" Inuit Inuktitut meaning"
  },
  {
    id: "shemomedjamo",
    term: "Shemomedjamo",
    script: "შემომეჭამა",
    pron: "sheh-moh-meh-chah-mah",
    origin: { zh: "喬治亞文", en: "Georgian" },
    tag: "warmth",
    meaning: {
      zh: "明明早就已經吃飽了，卻因為菜實在太好吃而「不小心」把整盤吃得乾乾淨淨。",
      en: "Eating well past the point of fullness simply because the food tastes too good to stop."
    },
    note: {
      zh: "喬治亞語特有的動詞結構，帶著一點「真不是故意的」可愛無奈。",
      en: "A Georgian verb construction roughly meaning \"I accidentally ate the whole thing.\""
    },
    query: "\"shemomedjamo\" Georgian word meaning"
  },
  {
    id: "yumeutsutsu",
    term: "Yumeutsutsu",
    script: "夢現",
    pron: "yoo-meh oo-tsoo-tsoo",
    origin: { zh: "日文", en: "Japanese" },
    tag: "light",
    meaning: {
      zh: "剛醒或半睡之間，還分不清眼前是窗外的晨光，還是剛才夢裡尚未散去的尾聲。",
      en: "The soft drifting edge between dreaming and waking, where morning light feels half-imagined."
    },
    note: {
      zh: "「夢」＋「現」（現實），精準捕捉意識在邊界輕輕搖曳的幾秒。",
      en: "Literally \"dream-reality,\" capturing the delicate blur just before waking fully."
    },
    query: "\"yumeutsutsu\" 夢現 Japanese meaning"
  },
  {
    id: "tsukikage",
    term: "Tsukikage",
    script: "月影",
    pron: "tsoo-kee-kah-geh",
    origin: { zh: "日文", en: "Japanese" },
    tag: "light",
    meaning: {
      zh: "既指灑在地面與水面上的柔和月光，也指月光映照下輕輕搖曳的影子輪廓。",
      en: "At once the quiet sheen of moonlight and the silhouette cast softly beneath it."
    },
    note: {
      zh: "古日語「影」（kage）原兼指「光」與「影」，保留了光影一體的語感。",
      en: "Classical Japanese kage held both \"light\" and \"shadow\" within one image."
    },
    query: "\"tsukikage\" 月影 Japanese meaning"
  },
  {
    id: "engawa",
    term: "Engawa",
    script: "縁側",
    pron: "en-gah-wah",
    origin: { zh: "日文", en: "Japanese" },
    tag: "solitude",
    meaning: {
      zh: "屋子裡與庭院之間那條木質長廊，既遮得住雨，也留得住整片四季的風與光。",
      en: "A weathered wooden veranda bridging inside and garden—neither wholly room nor wholly yard."
    },
    note: {
      zh: "是建築語彙，也是日本日常裡最適合坐著切西瓜、聽雨發呆的過渡空間。",
      en: "An architectural threshold prized for watching rain or quietly greeting a neighbor."
    },
    query: "\"engawa\" 縁側 Japanese architecture meaning"
  },
  {
    id: "esprit-de-finesse",
    term: "Esprit de finesse",
    script: "",
    pron: "es-pree duh fee-nes",
    origin: { zh: "法文", en: "French" },
    tag: "craft",
    meaning: {
      zh: "不靠硬算公式，而憑細膩直覺與生活觀察，一眼看見事情微妙關聯的領悟力。",
      en: "Supple, intuitive perception—grasping subtle patterns that resist rigid formulas."
    },
    note: {
      zh: "數學家兼哲學家帕斯卡（Blaise Pascal）在《沉思錄》中提出的思考方式。",
      en: "Contrasted with esprit de géométrie by Blaise Pascal in his Pensées."
    },
    query: "\"esprit de finesse\" Pascal Pensées meaning"
  },
  {
    id: "ataraxia",
    term: "Ataraxia",
    script: "ἀταραξία",
    pron: "ah-tah-rak-see-ah",
    origin: { zh: "古希臘文", en: "Ancient Greek" },
    tag: "solitude",
    meaning: {
      zh: "不被無謂擔憂與喧鬧擾亂心神的平穩清澈，像無風時看得見底的淺水。",
      en: "Lucid, unperturbed calm—clarity of mind free from needless agitation."
    },
    note: {
      zh: "伊比鳩魯學派與斯多葛學派皆以之形容內在安定的自在狀態。",
      en: "Valued in Epicurean, Stoic, and Pyrrhonian thought as tranquil equilibrium."
    },
    query: "\"ataraxia\" ἀταραξία Ancient Greek meaning"
  },
  {
    id: "eudaimonia",
    term: "Eudaimonia",
    script: "εὐδαιμονία",
    pron: "yoo-dye-moh-nee-ah",
    origin: { zh: "古希臘文", en: "Ancient Greek" },
    tag: "craft",
    meaning: {
      zh: "不是一時興奮的快樂，而是順著自己的本性踏實生活、慢慢舒展開來的圓滿。",
      en: "Deep human flourishing—living truthfully and steadily rather than chasing fleeting thrills."
    },
    note: {
      zh: "亞里斯多德《尼各馬科倫理學》的核心概念，中文常譯作「繁盛」或「善生」。",
      en: "Central to Aristotle’s ethics; closer to flourishing well than momentary happiness."
    },
    query: "\"eudaimonia\" Aristotle ethics meaning"
  },
  {
    id: "kairos",
    term: "Kairos",
    script: "καιρός",
    pron: "kye-ros",
    origin: { zh: "古希臘文", en: "Ancient Greek" },
    tag: "light",
    meaning: {
      zh: "不同於鐘錶一格格走過的客觀時間，而是事情剛好成熟、正適合開口或動身的那一瞬。",
      en: "The right, ripened moment for action—qualitative time as opposed to ticking clock time."
    },
    note: {
      zh: "古希臘人以 Chronos 指線性流逝的時間，以 Kairos 指值得把握的契機。",
      en: "Paired in Greek thought with Chronos (sequential clock time)."
    },
    query: "\"kairos\" vs \"chronos\" Ancient Greek meaning"
  },
  {
    id: "storge",
    term: "Storge",
    script: "στοργή",
    pron: "stor-gay",
    origin: { zh: "古希臘文", en: "Ancient Greek" },
    tag: "warmth",
    meaning: {
      zh: "不戲劇化也不求回報，像家人之間隨著歲月長出來的安靜依賴與守護。",
      en: "Natural, steady affection born of familiarity—the quiet love found in families and old habits."
    },
    note: {
      zh: "古希臘語區分愛的多種面向，storge 專指平實長久的親情與日常照顧。",
      en: "One of several Greek words for love, naming calm, enduring familial warmth."
    },
    query: "\"storge\" στοργή Greek love meaning"
  },
  {
    id: "feinsinn",
    term: "Feinsinn",
    script: "",
    pron: "fine-zin",
    origin: { zh: "德文", en: "German" },
    tag: "craft",
    meaning: {
      zh: "能分辨極為輕微的語氣差異、光影層次與他人沒說完的心意的細緻感知。",
      en: "Fine-grained sensitivity—a quiet eye and ear for nuance, tact, and subtle tone."
    },
    note: {
      zh: "「fein」（細微雅致）＋「Sinn」（感官／心意），多用以讚許不張揚的體貼。",
      en: "From fein (delicate) and Sinn (sense/mind)."
    },
    query: "\"Feinsinn\" German word meaning"
  },
  {
    id: "naedhi",
    term: "Næði",
    script: "",
    pron: "nye-thi",
    origin: { zh: "冰島文", en: "Icelandic" },
    tag: "solitude",
    meaning: {
      zh: "難得沒有電話、也沒有人催促的完整空檔，可以安靜讀書或單純聽屋內時鐘走動。",
      en: "Uninterrupted quiet and personal leisure—peaceful stillness free from clamor or hurry."
    },
    note: {
      zh: "在冰島日常裡，把這段留給自己的空白叫做「í næði」（安安靜靜地）。",
      en: "Often heard in the everyday Icelandic phrase í næði (\"in peace and quiet\")."
    },
    query: "\"næði\" Icelandic peace quiet meaning"
  },
  {
    id: "tretar",
    term: "Tretår",
    script: "",
    pron: "treh-tor",
    origin: { zh: "瑞典文", en: "Swedish" },
    tag: "gathering",
    meaning: {
      zh: "聊得太投入又捨不得起身，咖啡杯底已經空了之後，再慢慢倒進去的第三杯。",
      en: "The third cheerful refill of coffee poured when nobody is quite ready to end the visit."
    },
    note: {
      zh: "瑞典語甚至細分成 påtår（第二杯）與 tretår（第三杯），極具生活溫度。",
      en: "Follows påtår (second cup); testimony to Sweden’s unhurried coffee culture."
    },
    query: "\"tretår\" \"påtår\" Swedish coffee meaning"
  },
  {
    id: "kalsarikannit",
    term: "Kalsarikännit",
    script: "",
    pron: "kahl-sah-ree-kan-nit",
    origin: { zh: "芬蘭文", en: "Finnish" },
    tag: "solitude",
    meaning: {
      zh: "索性取消所有外出邀約，換上最鬆軟的居家服待在家裡，毫無包袱地獨自小酌放鬆。",
      en: "Staying happily at home in your comfiest lounge clothes for a quiet drink with zero plans to go out."
    },
    note: {
      zh: "直譯帶有幽默自嘲色彩，芬蘭外交部甚至曾把它編進國家微笑辭典。",
      en: "Playfully featured by Finland’s Ministry for Foreign Affairs as an emblem of home ease."
    },
    query: "\"kalsarikännit\" Finnish meaning"
  },
  {
    id: "paseo",
    term: "Paseo",
    script: "",
    pron: "pah-seh-oh",
    origin: { zh: "西班牙文", en: "Spanish" },
    tag: "wander",
    meaning: {
      zh: "夕陽斜下來後出門走上一段平坦的路，不談運動量，只為透一口晚風與看天色。",
      en: "A relaxed, aimless stroll taken to stretch the legs, greet the evening, and breathe."
    },
    note: {
      zh: "同時也指街道上那條綠蔭成排、最適合並肩慢行的林蔭步道。",
      en: "Also names the tree-lined promenade built for unhurried walking."
    },
    query: "\"paseo\" Spanish stroll meaning"
  },
  {
    id: "sereno",
    term: "Sereno",
    script: "",
    pron: "seh-reh-noo",
    origin: { zh: "葡萄牙文", en: "Portuguese" },
    tag: "nature",
    meaning: {
      zh: "晴朗夜晚在露水與夜風交會時，悄悄落上草葉、車窗與衣領的那層微涼濕氣。",
      en: "The cool, quiet night dew settling over grass and streets under a clear evening sky."
    },
    note: {
      zh: "長輩常會溫柔叮囑出門別著涼：「Cuidado com o sereno」（小心夜露）。",
      en: "Often heard in gentle advice at dusk: beware the cool night dew."
    },
    query: "\"sereno\" Portuguese night dew meaning"
  },
  {
    id: "sfumato",
    term: "Sfumato",
    script: "",
    pron: "sfoo-mah-toh",
    origin: { zh: "義大利文", en: "Italian" },
    tag: "light",
    meaning: {
      zh: "色彩與陰影之間沒有生硬邊界，像一縷淡淡的煙慢慢融進周圍的空氣裡。",
      en: "Softening edges and shadows until tones drift gently into one another like thin smoke."
    },
    note: {
      zh: "源自義大利語 fumo（煙），是達文西描繪微笑與遠山霧氣的著名技法。",
      en: "From fumo (smoke), famously used by Leonardo da Vinci for lifelike transitions."
    },
    query: "\"sfumato\" Leonardo da Vinci Italian meaning"
  },
  {
    id: "mamihlapinatapai",
    term: "Mamihlapinatapai",
    script: "",
    pron: "mah-mee-lah-pee-nah-tah-pie",
    origin: { zh: "雅甘語", en: "Yaghan" },
    tag: "gathering",
    meaning: {
      zh: "兩個人心照不宣地交換一個眼神——彼此都想往前邁一步、做點什麼，卻都還沒先開口。",
      en: "A quiet glance shared between two people who both wish the other would begin what both desire."
    },
    note: {
      zh: "來自南美洲火地島原住民雅甘語（Yaghan），由傳教士 Thomas Bridges 記錄於 19 世紀辭典。",
      en: "Recorded from the Yaghan language of Tierra del Fuego by Thomas Bridges in the 1800s."
    },
    query: "\"mamihlapinatapai\" Yaghan Thomas Bridges meaning"
  },
  {
    id: "numinous",
    term: "Numinous",
    script: "",
    pron: "noo-mi-nus",
    origin: { zh: "英文", en: "English" },
    tag: "nature",
    meaning: {
      zh: "走進古老樹林、空曠教堂或星空底下時，突然升起的敬畏、屏息與微小靜謐感。",
      en: "A hushed sense of quiet awe and vastness, as if standing inside something far larger than yourself."
    },
    note: {
      zh: "源自拉丁語 numen（靈光／在場感），由神學家 Rudolf Otto 推入現代思想詞彙。",
      en: "From Latin numen (presence); popularized in modern English by Rudolf Otto (1917)."
    },
    query: "\"numinous\" Rudolf Otto etymology meaning"
  },
  {
    id: "risshun",
    term: "Risshun",
    script: "立春",
    pron: "ri-sshun",
    origin: { zh: "日文 · 二十四節氣", en: "Japanese · 24 Solar Terms" },
    tag: "nature",
    meaning: {
      zh: "曆法上春天的第一天，即便空氣仍帶寒意，風向與光線已悄悄轉折。",
      en: "The calendrical beginning of spring—still crisp in the air, yet the slant of light has begun to turn."
    },
    note: {
      zh: "約在每年 2 月 4 日前後；源自中國二十四節氣，日本亦沿用為春季起點。",
      en: "Around Feb 4; from the East Asian solar calendar marking spring’s first threshold."
    },
    query: "\"risshun\" 立春 Japanese solar term"
  },
  {
    id: "usui",
    term: "Usui",
    script: "雨水",
    pron: "u-su-i",
    origin: { zh: "日文 · 二十四節氣", en: "Japanese · 24 Solar Terms" },
    tag: "nature",
    meaning: {
      zh: "降雪漸漸化為濕潤春雨，封凍的泥土開始吸收融雪的水分。",
      en: "Falling snow softens into cool rain, and dormant soil begins drawing in the thaw."
    },
    note: {
      zh: "約在 2 月 19 日前後，傳統曆書視為農耕準備與春水初生之時。",
      en: "Around Feb 19; traditionally associated with thawing waters and waking fields."
    },
    query: "\"usui\" 雨水 Japanese solar term"
  },
  {
    id: "keichitsu",
    term: "Keichitsu",
    script: "啓蟄",
    pron: "kei-chi-tsu",
    origin: { zh: "日文 · 二十四節氣", en: "Japanese · 24 Solar Terms" },
    tag: "nature",
    meaning: {
      zh: "春雷與地氣漸暖，冬眠於土中的蟲豸甦醒、推開泥土來到光亮裡。",
      en: "Warming earth wakes hibernating creatures, drawing them out from winter soil into the light."
    },
    note: {
      zh: "約在 3 月 6 日前後；「啓」有開啟之意，「蟄」指冬眠之蟲。",
      en: "Around Mar 6; kei means “to open” and chitsu refers to wintering insects."
    },
    query: "\"keichitsu\" 啓蟄 Japanese solar term"
  },
  {
    id: "shunbun",
    term: "Shunbun",
    script: "春分",
    pron: "shun-bun",
    origin: { zh: "日文 · 二十四節氣", en: "Japanese · 24 Solar Terms" },
    tag: "light",
    meaning: {
      zh: "晝夜長度幾乎相等的一天，此後白日愈長，明暗取得短暫平衡。",
      en: "The spring equinox, when daylight and darkness pause at nearly equal measure before days lengthen."
    },
    note: {
      zh: "約在 3 月 21 日前後；日本亦稱春彼岸之中日，有掃墓追思先人的習俗。",
      en: "Around Mar 21; observed in Japan as the midpoint of spring higan."
    },
    query: "\"shunbun\" 春分 spring equinox Japan"
  },
  {
    id: "seimei",
    term: "Seimei",
    script: "清明",
    pron: "sei-mei",
    origin: { zh: "日文 · 二十四節氣", en: "Japanese · 24 Solar Terms" },
    tag: "light",
    meaning: {
      zh: "「清淨明潔」之時，空氣澄澈透亮，草木抽芽，大地顯出柔和鮮色。",
      en: "“Pure and bright”—a clear-aired stretch of spring when new leaves and blossoms open cleanly."
    },
    note: {
      zh: "約在 4 月 5 日前後；典出「萬物齊乎巽，潔齊而清明」。",
      en: "Around Apr 5; classical phrase describing clean, luminous spring air."
    },
    query: "\"seimei\" 清明 Japanese solar term"
  },
  {
    id: "kokuu",
    term: "Kokuu",
    script: "穀雨",
    pron: "ko-ku-u",
    origin: { zh: "日文 · 二十四節氣", en: "Japanese · 24 Solar Terms" },
    tag: "nature",
    meaning: {
      zh: "滋潤百穀的溫柔春雨，是春季最後一個節氣，預示初夏即將來臨。",
      en: "Grain rain—gentle late-spring showers that nourish newly sown crops as summer approaches."
    },
    note: {
      zh: "約在 4 月 20 日前後；傳統亦視此期為播種與採春茶的吉時。",
      en: "Around Apr 20; the final term of spring, prized for sowing and spring tea."
    },
    query: "\"kokuu\" 穀雨 Japanese solar term"
  },
  {
    id: "rikka",
    term: "Rikka",
    script: "立夏",
    pron: "ri-kka",
    origin: { zh: "日文 · 二十四節氣", en: "Japanese · 24 Solar Terms" },
    tag: "light",
    meaning: {
      zh: "新綠覆滿山野、微風開始帶暖，曆法由此步入初夏的明朗季節。",
      en: "First threshold of summer—fresh leaves deepen across hillsides and breezes turn brisk and bright."
    },
    note: {
      zh: "約在 5 月 5 日前後；日語中形容此時「薫風」（撫過新綠的風）尤為動人。",
      en: "Around May 5; often paired with kunpū, the fragrant wind over fresh green leaves."
    },
    query: "\"rikka\" 立夏 Japanese solar term"
  },
  {
    id: "shoman",
    term: "Shōman",
    script: "小満",
    pron: "sho-o-man",
    origin: { zh: "日文 · 二十四節氣", en: "Japanese · 24 Solar Terms" },
    tag: "nature",
    meaning: {
      zh: "陽光豐沛，萬物漸漸盈滿而尚未極盛，田裡麥穗也悄悄開始結實。",
      en: "“Lesser fullness”—sunlight thickens and every growing thing swells toward early maturity."
    },
    note: {
      zh: "約在 5 月 21 日前後；「小滿」保留了七八分滿的克制美感。",
      en: "Around May 21; literally “small fullness,” just before summer reaches its peak."
    },
    query: "\"shoman\" 小満 Japanese solar term"
  },
  {
    id: "boshu",
    term: "Bōshu",
    script: "芒種",
    pron: "bo-o-shu",
    origin: { zh: "日文 · 二十四節氣", en: "Japanese · 24 Solar Terms" },
    tag: "nature",
    meaning: {
      zh: "帶芒稻穀宜於此時播種，田間灌滿水光，梅雨季節也悄然將至。",
      en: "Time to sow bearded grains such as rice, when flooded paddies mirror early-summer skies."
    },
    note: {
      zh: "約在 6 月 6 日前後；「芒」指麥與稻穀外殼的細芒。",
      en: "Around Jun 6; bō denotes the fine awns of rice and wheat stalks."
    },
    query: "\"boshu\" 芒種 Japanese solar term"
  },
  {
    id: "geshi",
    term: "Geshi",
    script: "夏至",
    pron: "ge-shi",
    origin: { zh: "日文 · 二十四節氣", en: "Japanese · 24 Solar Terms" },
    tag: "light",
    meaning: {
      zh: "北半球白晝最長的一日，暮色遲遲不肯落下，傍晚的空氣久久停留。",
      en: "The summer solstice—the year’s longest daylight, when dusk lingers late over warm eaves."
    },
    note: {
      zh: "約在 6 月 21 日前後；此後太陽日漸南返，黑夜一點點悄悄歸來。",
      en: "Around Jun 21; after this peak of light, nights slowly begin to lengthen again."
    },
    query: "\"geshi\" 夏至 summer solstice Japan"
  },
  {
    id: "shosho",
    term: "Shōsho",
    script: "小暑",
    pron: "sho-o-sho",
    origin: { zh: "日文 · 二十四節氣", en: "Japanese · 24 Solar Terms" },
    tag: "nature",
    meaning: {
      zh: "梅雨接近尾聲，暑氣漸起卻尚未達到酷熱，蓮花在靜水間陸續開放。",
      en: "“Lesser heat”—as the rainy season lifts, warmth deepens gently and lotuses open on still ponds."
    },
    note: {
      zh: "約在 7 月 7 日前後；與七夕與初夏蟬鳴常常同時出現。",
      en: "Around Jul 7; marks the approach of full midsummer warmth."
    },
    query: "\"shosho\" 小暑 Japanese solar term"
  },
  {
    id: "taisho",
    term: "Taisho",
    script: "大暑",
    pron: "tai-sho",
    origin: { zh: "日文 · 二十四節氣", en: "Japanese · 24 Solar Terms" },
    tag: "warmth",
    meaning: {
      zh: "一年之中暑意最濃烈的時候，午後雷陣雨偶爾洗亮滾燙的柏油與屋瓦。",
      en: "“Greater heat”—the fiercest warmth of summer, broken now and then by sudden afternoon downpours."
    },
    note: {
      zh: "約在 7 月 23 日前後；古人以打水灑庭、風鈴與團扇對抗酷暑。",
      en: "Around Jul 23; traditionally tempered with sprinkled courtyards, wind chimes, and fans."
    },
    query: "\"taisho\" 大暑 Japanese solar term"
  },
  {
    id: "risshu",
    term: "Risshū",
    script: "立秋",
    pron: "ri-sshuu",
    origin: { zh: "日文 · 二十四節氣", en: "Japanese · 24 Solar Terms" },
    tag: "nature",
    meaning: {
      zh: "盛夏餘溫仍在，但晚風裡已多了一絲微涼，暑中問候也改稱「殘暑」。",
      en: "First turn toward autumn—midday stays warm, yet evening air cools subtly and summer greetings change."
    },
    note: {
      zh: "約在 8 月 7 日前後；日本書信於此日後改寫「残暑お見舞い」。",
      en: "Around Aug 7; in Japan, seasonal letters switch to “late-summer” (zansho) greetings."
    },
    query: "\"risshu\" 立秋 Japanese solar term"
  },
  {
    id: "shosho-autumn",
    term: "Shosho",
    script: "処暑",
    pron: "sho-sho",
    origin: { zh: "日文 · 二十四節氣", en: "Japanese · 24 Solar Terms" },
    tag: "nature",
    meaning: {
      zh: "暑氣於此止步、開始退去，朝夕出現露水，天空被秋風擦拭得更高。",
      en: "End of lingering heat—morning air settles cool and the high sky widens toward autumn."
    },
    note: {
      zh: "約在 8 月 23 日前後；「処」在此意為停駐、收束。",
      en: "Around Aug 23; sho signifies pausing or settling down of summer heat."
    },
    query: "\"shosho\" 処暑 Japanese solar term"
  },
  {
    id: "hakuro",
    term: "Hakuro",
    script: "白露",
    pron: "ha-ku-ro",
    origin: { zh: "日文 · 二十四節氣", en: "Japanese · 24 Solar Terms" },
    tag: "light",
    meaning: {
      zh: "夜間氣溫驟降，清晨草葉尖上凝結出晶亮如玉的白露珠。",
      en: "“White dew”—chilly nights leave pale beads of condensation resting along grass blades at dawn."
    },
    note: {
      zh: "約在 9 月 8 日前後；古詩常將露珠比喻為秋光短暫而澄澈的眼淚。",
      en: "Around Sep 8; named for the pale shimmer of early-morning autumn dew."
    },
    query: "\"hakuro\" 白露 Japanese solar term"
  },
  {
    id: "shubun",
    term: "Shūbun",
    script: "秋分",
    pron: "shuu-bun",
    origin: { zh: "日文 · 二十四節氣", en: "Japanese · 24 Solar Terms" },
    tag: "light",
    meaning: {
      zh: "晝夜再次均分的秋日轉折點，自此暮色提早，長夜安靜展開。",
      en: "Autumn equinox—day and night balance briefly once more before long, quiet evenings take hold."
    },
    note: {
      zh: "約在 9 月 23 日前後；亦為日本秋彼岸中日與桂花飄香之時。",
      en: "Around Sep 23; coincides with autumn higan and blooming osmanthus."
    },
    query: "\"shubun\" 秋分 autumn equinox Japan"
  },
  {
    id: "kanro",
    term: "Kanro",
    script: "寒露",
    pron: "kan-ro",
    origin: { zh: "日文 · 二十四節氣", en: "Japanese · 24 Solar Terms" },
    tag: "nature",
    meaning: {
      zh: "朝露沾染冷意，澄朗秋夜抬頭可見格外清晰的新月與群星。",
      en: "“Cold dew”—dew turns chilly underfoot as crisp autumn nights sharpen the moon and stars."
    },
    note: {
      zh: "約在 10 月 8 日前後；亦是候鳥南飛與菊花綻放之時。",
      en: "Around Oct 8; associated with migrating birds and clear autumn starlight."
    },
    query: "\"kanro\" 寒露 Japanese solar term"
  },
  {
    id: "soko",
    term: "Sōkō",
    script: "霜降",
    pron: "so-o-ko-o",
    origin: { zh: "日文 · 二十四節氣", en: "Japanese · 24 Solar Terms" },
    tag: "nature",
    meaning: {
      zh: "晨間寒氣使水氣凝成薄霜，楓葉被低溫染上深紅，準備進入冬日序曲。",
      en: "“Frost descent”—first pale frost coats rooftops while cold mornings deepen maple foliage."
    },
    note: {
      zh: "約在 10 月 23 日前後；秋季的最後一個節氣。",
      en: "Around Oct 23; the closing solar term of autumn."
    },
    query: "\"soko\" 霜降 Japanese solar term"
  },
  {
    id: "ritto",
    term: "Rittō",
    script: "立冬",
    pron: "ri-ttoo",
    origin: { zh: "日文 · 二十四節氣", en: "Japanese · 24 Solar Terms" },
    tag: "solitude",
    meaning: {
      zh: "木葉飄零、北風偶爾穿街，人們開始把暖桌與厚毛衣悄悄搬出來。",
      en: "Calendar beginning of winter—crisp gusts sweep fallen leaves and households prepare for warmth indoors."
    },
    note: {
      zh: "約在 11 月 7 日前後；日語中此期吹來的第一陣冷風稱「木枯らし一号」。",
      en: "Around Nov 7; marks the arrival of the season’s first leaf-stripping wind."
    },
    query: "\"ritto\" 立冬 Japanese solar term"
  },
  {
    id: "shosetsu",
    term: "Shōsetsu",
    script: "小雪",
    pron: "sho-o-se-tsu",
    origin: { zh: "日文 · 二十四節氣", en: "Japanese · 24 Solar Terms" },
    tag: "light",
    meaning: {
      zh: "山嶺遠方落下初雪，平地陽光日漸柔和低垂，早晚呼吸帶出白霧。",
      en: "“Lesser snow”—light snow dusts distant peaks while winter sunlight drops lower across the valleys."
    },
    note: {
      zh: "約在 11 月 22 日前後；雖名為小雪，多數平地仍只是初冬的清冷。",
      en: "Around Nov 22; refers to the gentle, early dustings of snow on higher ground."
    },
    query: "\"shosetsu\" 小雪 Japanese solar term"
  },
  {
    id: "taisetsu",
    term: "Taisetsu",
    script: "大雪",
    pron: "tai-se-tsu",
    origin: { zh: "日文 · 二十四節氣", en: "Japanese · 24 Solar Terms" },
    tag: "nature",
    meaning: {
      zh: "雪片開始厚實地覆蓋山林屋簷，世界變得更靜，也更需要室內燈火。",
      en: "“Greater snow”—heavier snowfalls hush mountain villages, drawing life inward toward warm hearths."
    },
    note: {
      zh: "約在 12 月 7 日前後；此時日語形容厚雪壓枝、萬籟俱寂。",
      en: "Around Dec 7; marks the onset of deep snows in northern regions."
    },
    query: "\"taisetsu\" 大雪 Japanese solar term"
  },
  {
    id: "toji",
    term: "Tōji",
    script: "冬至",
    pron: "to-o-ji",
    origin: { zh: "日文 · 二十四節氣", en: "Japanese · 24 Solar Terms" },
    tag: "warmth",
    meaning: {
      zh: "一年中黑夜最長的一天，也是陽光從谷底緩緩回升的安靜起點。",
      en: "Winter solstice—the year’s longest night, quietly turning the corner back toward returning light."
    },
    note: {
      zh: "約在 12 月 22 日前後；日本有泡柚子湯與吃南瓜（かぼちゃ）祈求平安的習俗。",
      en: "Around Dec 22; traditionally marked in Japan with yuzu baths and winter squash."
    },
    query: "\"toji\" 冬至 winter solstice Japan"
  },
  {
    id: "shokan",
    term: "Shōkan",
    script: "小寒",
    pron: "sho-o-kan",
    origin: { zh: "日文 · 二十四節氣", en: "Japanese · 24 Solar Terms" },
    tag: "solitude",
    meaning: {
      zh: "「寒之入り」，嚴冬正式展開，清晨的水窪結出薄冰，空氣清冽透明。",
      en: "“Lesser cold”—the formal entry into midwinter’s sharpest days, when puddles film with thin ice."
    },
    note: {
      zh: "約在 1 月 5 日前後；日本傳統會於寒中釀酒、製作寒天與寒餅。",
      en: "Around Jan 5; prized for brewing sake and drying winter foods in crisp air."
    },
    query: "\"shokan\" 小寒 Japanese solar term"
  },
  {
    id: "daikan",
    term: "Daikan",
    script: "大寒",
    pron: "dai-kan",
    origin: { zh: "日文 · 二十四節氣", en: "Japanese · 24 Solar Terms" },
    tag: "solitude",
    meaning: {
      zh: "全年最寒冷的十餘日，萬籟凝凍，靜靜等待立春前的第一絲鬆動。",
      en: "“Greater cold”—the deepest trough of winter, waiting patiently for spring’s first thaw."
    },
    note: {
      zh: "約在 1 月 20 日前後；二十四節氣的終章，亦是最接近春光的前夜。",
      en: "Around Jan 20; the final solar term of the cycle before risshun returns."
    },
    query: "\"daikan\" 大寒 Japanese solar term"
  },
  {
    id: "ko-01-harukaze",
    term: "Harukaze kōri o toku",
    script: "東風解凍",
    pron: "ha-ru-ka-ze ko-o-ri o to-ku",
    origin: { zh: "日文 · 七十二候", en: "Japanese · 72 Micro-seasons" },
    tag: "nature",
    meaning: {
      zh: "吹自東方的微暖春風，悄悄融開池面與小溪的薄冰。",
      en: "East wind melts the ice—the first softening breeze loosens winter’s crust across ponds."
    },
    note: {
      zh: "立春初候（約 2 月 4–8 日），七十二候的開篇。",
      en: "1st micro-season (Risshun, c. Feb 4–8), opening the annual cycle."
    },
    query: "\"東風解凍\" 七十二候 Harukaze kori o toku"
  },
  {
    id: "ko-02-uguisu",
    term: "Kōō kenkan su",
    script: "黄鶯睍睆",
    pron: "ko-o-o-o ken-kan su",
    origin: { zh: "日文 · 七十二候", en: "Japanese · 72 Micro-seasons" },
    tag: "nature",
    meaning: {
      zh: "藏在早春山林裡的黃鶯，開始試探性地發出清脆的初啼。",
      en: "Bush warblers start singing in the mountains, trying out clear early-spring notes."
    },
    note: {
      zh: "立春次候（約 2 月 9–13 日）；「睍睆」形容鳥鳴圓潤好聽。",
      en: "2nd micro-season (c. Feb 9–13); kenkan describes a clear, rounded birdsong."
    },
    query: "\"黄鶯睍睆\" 七十二候 bush warbler"
  },
  {
    id: "ko-03-uo-kori",
    term: "Uo kōri o izuru",
    script: "魚上氷",
    pron: "u-o ko-o-ri o i-zu-ru",
    origin: { zh: "日文 · 七十二候", en: "Japanese · 72 Micro-seasons" },
    tag: "light",
    meaning: {
      zh: "河面的碎冰漸開，底下沉潛一冬的魚兒終於貼近亮晃晃的水面。",
      en: "Fish emerge from the ice—as river ice fractures, winter-hidden fish rise toward sunlight."
    },
    note: {
      zh: "立春末候（約 2 月 14–18 日）。",
      en: "3rd micro-season (c. Feb 14–18), closing Risshun."
    },
    query: "\"魚上氷\" 七十二候 Uo kori o izuru"
  },
  {
    id: "ko-04-tsuchi-uruou",
    term: "Tsuchi no shō uruoi okoru",
    script: "土脉潤起",
    pron: "tsu-chi no sho-o u-ru-o-i o-ko-ru",
    origin: { zh: "日文 · 七十二候", en: "Japanese · 72 Micro-seasons" },
    tag: "nature",
    meaning: {
      zh: "雨水滲入地脈，乾燥僵硬的泥土微微濕潤、變得鬆軟。",
      en: "Rain moistens the soil—cold winter earth softens and drinks back its first spring damp."
    },
    note: {
      zh: "雨水初候（約 2 月 19–23 日）。",
      en: "4th micro-season (Usui, c. Feb 19–23)."
    },
    query: "\"土脉潤起\" 七十二候 Tsuchi no sho uruoi okoru"
  },
  {
    id: "ko-05-kasumi",
    term: "Kasumi hajimete tanabiku",
    script: "霞始靆",
    pron: "ka-su-mi ha-ji-me-te ta-na-bi-ku",
    origin: { zh: "日文 · 七十二候", en: "Japanese · 72 Micro-seasons" },
    tag: "light",
    meaning: {
      zh: "山腰與河谷升起柔和春霞，遠山輪廓像被水彩暈開一般。",
      en: "Mist starts to linger—soft spring haze drifts across ridges, blurring distant edges."
    },
    note: {
      zh: "雨水次候（約 2 月 24–28 日）；「靆」描繪雲霞橫曳。",
      en: "5th micro-season (c. Feb 24–28); tanabiku evokes mist trailing horizontally."
    },
    query: "\"霞始靆\" 七十二候 Kasumi hajimete tanabiku"
  },
  {
    id: "ko-06-somoku-mebae",
    term: "Sōmoku mebae izuru",
    script: "草木萌動",
    pron: "so-o-mo-ku me-ba-e i-zu-ru",
    origin: { zh: "日文 · 七十二候", en: "Japanese · 72 Micro-seasons" },
    tag: "nature",
    meaning: {
      zh: "枝梢與草根悄悄鼓出嫩芽，還沒全綠，卻已掩不住生機。",
      en: "Grass sprouts, trees bud—tiny pale shoots swell on branches before full leaf."
    },
    note: {
      zh: "雨水末候（約 3 月 1–5 日）。",
      en: "6th micro-season (c. Mar 1–5)."
    },
    query: "\"草木萌動\" 七十二候 Somoku mebae izuru"
  },
  {
    id: "ko-07-sugomori",
    term: "Sugomori mushi to o hiraku",
    script: "蟄虫啓戸",
    pron: "su-go-mo-ri mu-shi to o hi-ra-ku",
    origin: { zh: "日文 · 七十二候", en: "Japanese · 72 Micro-seasons" },
    tag: "nature",
    meaning: {
      zh: "沉睡在土穴裡的小蟲，像推開一扇靜悄悄的門那樣探出頭。",
      en: "Hibernating insects surface—tiny creatures push open their winter doors of earth."
    },
    note: {
      zh: "啓蟄初候（約 3 月 6–10 日）。",
      en: "7th micro-season (Keichitsu, c. Mar 6–10)."
    },
    query: "\"蟄虫啓戸\" 七十二候 Sugomori mushi to o hiraku"
  },
  {
    id: "ko-08-momo-saku",
    term: "Momo hajimete saku",
    script: "桃始笑",
    pron: "mo-mo ha-ji-me-te sa-ku",
    origin: { zh: "日文 · 七十二候", en: "Japanese · 72 Micro-seasons" },
    tag: "warmth",
    meaning: {
      zh: "桃花含苞初綻，古語把花瓣張開比喻成「花開始微笑」。",
      en: "First peach blossoms—“momo hajimete saku,” written literally with the kanji for smiling."
    },
    note: {
      zh: "啓蟄次候（約 3 月 11–15 日）；日文「笑」亦可讀作「さく」（開花）。",
      en: "8th micro-season (c. Mar 11–15); the kanji 笑 (“smile”) is read saku (“bloom”)."
    },
    query: "\"桃始笑\" 七十二候 Momo hajimete saku"
  },
  {
    id: "ko-09-nanohana",
    term: "Nanohana saku",
    script: "菜虫化蝶",
    pron: "na-mu-shi cho-o to na-ru",
    origin: { zh: "日文 · 七十二候", en: "Japanese · 72 Micro-seasons" },
    tag: "wander",
    meaning: {
      zh: "在菜畦過冬的青蟲破繭羽化，輕輕飛成早春的白色蝴蝶。",
      en: "Caterpillars become butterflies—winter pupae open into pale wings drifting over gardens."
    },
    note: {
      zh: "啓蟄末候（約 3 月 16–20 日）；原典漢文為「菜虫化蝶」。",
      en: "9th micro-season (c. Mar 16–20); namushi chō to naru."
    },
    query: "\"菜虫化蝶\" 七十二候 Namushi cho to naru"
  },
  {
    id: "ko-10-suzume-su",
    term: "Suzume hajimete sukuu",
    script: "雀始巣",
    pron: "su-zu-me ha-ji-me-te su-ku-u",
    origin: { zh: "日文 · 七十二候", en: "Japanese · 72 Micro-seasons" },
    tag: "warmth",
    meaning: {
      zh: "檐下麻雀開始銜起枯草與細枝，認真編織這一年第一個家。",
      en: "Sparrows start to nest—gathering dry twigs and fluff beneath quiet spring eaves."
    },
    note: {
      zh: "春分初候（約 3 月 21–25 日）。",
      en: "10th micro-season (Shunbun, c. Mar 21–25)."
    },
    query: "\"雀始巣\" 七十二候 Suzume hajimete sukuu"
  },
  {
    id: "ko-11-sakura-hiraku",
    term: "Sakura hajimete hiraku",
    script: "桜始開",
    pron: "sa-ku-ra ha-ji-me-te hi-ra-ku",
    origin: { zh: "日文 · 七十二候", en: "Japanese · 72 Micro-seasons" },
    tag: "light",
    meaning: {
      zh: "山櫻與染井吉野陸續綻出第一朵淺粉花瓣，街道隨即亮起。",
      en: "First cherry blossoms open—pale petals loosening along bare branches overnight."
    },
    note: {
      zh: "春分次候（約 3 月 26–30 日）。",
      en: "11th micro-season (c. Mar 26–30)."
    },
    query: "\"桜始開\" 七十二候 Sakura hajimete hiraku"
  },
  {
    id: "ko-12-kaminari",
    term: "Kaminari sunawachi koe o hassu",
    script: "雷乃発声",
    pron: "ka-mi-na-ri su-na-wa-chi ko-e o ha-ssu",
    origin: { zh: "日文 · 七十二候", en: "Japanese · 72 Micro-seasons" },
    tag: "nature",
    meaning: {
      zh: "沉悶許久的遠天滾起第一道春雷，宣告冷暖空氣正式交會。",
      en: "Distant thunder sounds—a low spring rumble echoes where warm and cold skies meet."
    },
    note: {
      zh: "春分末候（約 3 月 31–4 月 4 日）。",
      en: "12th micro-season (c. Mar 31–Apr 4)."
    },
    query: "\"雷乃発声\" 七十二候 distant thunder"
  },
  {
    id: "ko-13-tsubame",
    term: "Tsubame kitaru",
    script: "玄鳥至",
    pron: "tsu-ba-me ki-ta-ru",
    origin: { zh: "日文 · 七十二候", en: "Japanese · 72 Micro-seasons" },
    tag: "wander",
    meaning: {
      zh: "遠渡重洋的燕子準時飛回舊巢，在屋簷下剪開微暖春風。",
      en: "Swallows return—migrating black-backed birds skim back to last year’s sheltered eaves."
    },
    note: {
      zh: "清明初候（約 4 月 5–9 日）；「玄鳥」是燕子的雅稱。",
      en: "13th micro-season (Seimei, c. Apr 5–9); genchō is a poetic name for swallows."
    },
    query: "\"玄鳥至\" 七十二候 Tsubame kitaru"
  },
  {
    id: "ko-14-kogan-kaeru",
    term: "Kōgan kaeru",
    script: "鴻雁北",
    pron: "ko-o-gan ka-e-ru",
    origin: { zh: "日文 · 七十二候", en: "Japanese · 72 Micro-seasons" },
    tag: "wander",
    meaning: {
      zh: "秋日飛來過冬的大雁，結成斜行剪影重新向北歸去。",
      en: "Wild geese fly north—wintering flocks lift off in long ribbons toward northern skies."
    },
    note: {
      zh: "清明次候（約 4 月 10–14 日）。",
      en: "14th micro-season (c. Apr 10–14)."
    },
    query: "\"鴻雁北\" 七十二候 Kogan kaeru"
  },
  {
    id: "ko-15-niji-miru",
    term: "Niji hajimete arawaru",
    script: "虹始見",
    pron: "ni-ji ha-ji-me-te a-ra-wa-ru",
    origin: { zh: "日文 · 七十二候", en: "Japanese · 72 Micro-seasons" },
    tag: "light",
    meaning: {
      zh: "雨後陽光轉強，潮濕空氣中終於重新出現清晰彎曲的彩虹。",
      en: "First rainbows appear—stronger spring sun refracts cleanly across clearing shower mist."
    },
    note: {
      zh: "清明末候（約 4 月 15–19 日）。",
      en: "15th micro-season (c. Apr 15–19)."
    },
    query: "\"虹始見\" 七十二候 Niji hajimete arawaru"
  },
  {
    id: "ko-16-ashi-shozu",
    term: "Ashi hajimete shōzu",
    script: "葭始生",
    pron: "a-shi ha-ji-me-te sho-o-zu",
    origin: { zh: "日文 · 七十二候", en: "Japanese · 72 Micro-seasons" },
    tag: "nature",
    meaning: {
      zh: "水岸淺灘上的蘆葦尖悄悄冒綠，在春風中輕輕搖曳。",
      en: "First reeds sprout—pale green blades push up along quiet riverbanks and marshes."
    },
    note: {
      zh: "穀雨初候（約 4 月 20–24 日）。",
      en: "16th micro-season (Kokuu, c. Apr 20–24)."
    },
    query: "\"葭始生\" 七十二候 Ashi hajimete shozu"
  },
  {
    id: "ko-17-shimo-naeki",
    term: "Shimo yamite nae izuru",
    script: "霜止出苗",
    pron: "shi-mo ya-mi-te na-e i-zu-ru",
    origin: { zh: "日文 · 七十二候", en: "Japanese · 72 Micro-seasons" },
    tag: "warmth",
    meaning: {
      zh: "最後一場霜意退盡，水田裡嫩綠的稻苗安心抽出整齊新葉。",
      en: "Last frost recedes and rice seedlings stand green and unhurried in flooded paddies."
    },
    note: {
      zh: "穀雨次候（約 4 月 25–29 日）。",
      en: "17th micro-season (c. Apr 25–29)."
    },
    query: "\"霜止出苗\" 七十二候 Shimo yamite nae izuru"
  },
  {
    id: "ko-18-botan-hana",
    term: "Botan hana saku",
    script: "牡丹華",
    pron: "bo-tan ha-na sa-ku",
    origin: { zh: "日文 · 七十二候", en: "Japanese · 72 Micro-seasons" },
    tag: "craft",
    meaning: {
      zh: "層疊如絹的牡丹在暮春盛放，為春色寫下厚重而華美的一筆。",
      en: "Tree peonies bloom—layered, silken petals crown the closing days of late spring."
    },
    note: {
      zh: "穀雨末候（約 4 月 30–5 月 4 日）。",
      en: "18th micro-season (c. Apr 30–May 4)."
    },
    query: "\"牡丹華\" 七十二候 Botan hana saku"
  },
  {
    id: "ko-19-kawazu",
    term: "Kawazu hajimete naku",
    script: "蛙始鳴",
    pron: "ka-wa-zu ha-ji-me-te na-ku",
    origin: { zh: "日文 · 七十二候", en: "Japanese · 72 Micro-seasons" },
    tag: "nature",
    meaning: {
      zh: "傍晚的水田忽然響起此起彼落的蛙聲，初夏的夜晚從此有了節拍。",
      en: "Frogs start singing—choruses rise across flooded fields, setting the rhythm of warm dusk."
    },
    note: {
      zh: "立夏初候（約 5 月 5–9 日）。",
      en: "19th micro-season (Rikka, c. May 5–9)."
    },
    query: "\"蛙始鳴\" 七十二候 Kawazu hajimete naku"
  },
  {
    id: "ko-20-mimizu",
    term: "Mimizu izuru",
    script: "蚯蚓出",
    pron: "mi-mi-zu i-zu-ru",
    origin: { zh: "日文 · 七十二候", en: "Japanese · 72 Micro-seasons" },
    tag: "nature",
    meaning: {
      zh: "土層濕暖起來，蚯蚓爬近地面呼吸，默默翻鬆初夏的庭院泥土。",
      en: "Earthworms emerge, turning damp early-summer soil just beneath the surface."
    },
    note: {
      zh: "立夏次候（約 5 月 10–14 日）。",
      en: "20th micro-season (c. May 10–14)."
    },
    query: "\"蚯蚓出\" 七十二候 Mimizu izuru"
  },
  {
    id: "ko-21-takenoko",
    term: "Takenoko shōzu",
    script: "竹笋生",
    pron: "ta-ke-no-ko sho-o-zu",
    origin: { zh: "日文 · 七十二候", en: "Japanese · 72 Micro-seasons" },
    tag: "nature",
    meaning: {
      zh: "竹林落葉間頂出一根根飽滿春筍，帶著清新的泥土氣息與韌性。",
      en: "Bamboo shoots sprout straight up through mossy leaf litter in shadowed groves."
    },
    note: {
      zh: "立夏末候（約 5 月 15–20 日）。",
      en: "21st micro-season (c. May 15–20)."
    },
    query: "\"竹笋生\" 七十二候 Takenoko shozu"
  },
  {
    id: "ko-22-kaiko",
    term: "Kaiko okite kuwa o hamu",
    script: "蚕起食桑",
    pron: "kai-ko o-ki-te ku-wa o ha-mu",
    origin: { zh: "日文 · 七十二候", en: "Japanese · 72 Micro-seasons" },
    tag: "craft",
    meaning: {
      zh: "蛻變後的春蠶沙沙啃食鮮嫩桑葉，安靜準備吐出細韌生絲。",
      en: "Silkworms start feasting on mulberry leaves—a soft steady rustle inside old farmhouses."
    },
    note: {
      zh: "小満初候（約 5 月 21–25 日）。",
      en: "22nd micro-season (Shōman, c. May 21–25)."
    },
    query: "\"蚕起食桑\" 七十二候 Kaiko okite kuwa o hamu"
  },
  {
    id: "ko-23-benibana",
    term: "Benibana sakau",
    script: "紅花栄",
    pron: "be-ni-ba-na sa-ka-u",
    origin: { zh: "日文 · 七十二候", en: "Japanese · 72 Micro-seasons" },
    tag: "craft",
    meaning: {
      zh: "山坡上的紅花一片片開成橘黃與茜紅，成為傳統草木染的珍貴顏料。",
      en: "Safflowers bloom—fields blaze amber-red, ready to yield historic scarlet dyes."
    },
    note: {
      zh: "小満次候（約 5 月 26–30 日）。",
      en: "23rd micro-season (c. May 26–30)."
    },
    query: "\"紅花栄\" 七十二候 Benibana sakau"
  },
  {
    id: "ko-24-mugi-aki",
    term: "Mugi no toki itaru",
    script: "麦秋至",
    pron: "mu-gi no to-ki i-ta-ru",
    origin: { zh: "日文 · 七十二候", en: "Japanese · 72 Micro-seasons" },
    tag: "light",
    meaning: {
      zh: "明明是初夏，麥浪卻已轉為一片金黃收成色，因此古人稱之為「麥秋」。",
      en: "Wheat ripens—“mugi-aki,” the “autumn of wheat,” turning early-summer fields pale gold."
    },
    note: {
      zh: "小満末候（約 5 月 31–6 月 5 日）。",
      en: "24th micro-season (c. May 31–Jun 5); “autumn” signifies harvest time."
    },
    query: "\"麦秋至\" 七十二候 Mugi no toki itaru"
  },
  {
    id: "ko-25-kamakiri",
    term: "Kamakiri shōzu",
    script: "螳螂生",
    pron: "ka-ma-ki-ri sho-o-zu",
    origin: { zh: "日文 · 七十二候", en: "Japanese · 72 Micro-seasons" },
    tag: "nature",
    meaning: {
      zh: "纖細如草莖的小螳螂從卵鞘孵化，開始在夏草葉間試探世界。",
      en: "Praying mantises hatch—thread-thin nymphs stepping out onto fresh blades of grass."
    },
    note: {
      zh: "芒種初候（約 6 月 6–10 日）。",
      en: "25th micro-season (Bōshu, c. Jun 6–10)."
    },
    query: "\"螳螂生\" 七十二候 Kamakiri shozu"
  },
  {
    id: "ko-26-kusare-hotaru",
    term: "Kusaretaru kusa hotaru to naru",
    script: "腐草為蛍",
    pron: "ku-sa-re-ta-ru ku-sa ho-ta-ru to na-ru",
    origin: { zh: "日文 · 七十二候", en: "Japanese · 72 Micro-seasons" },
    tag: "light",
    meaning: {
      zh: "濕熱的草叢裡點起忽明忽滅的螢光，古人想像是朽草化作會飛的光。",
      en: "Rotten grass becomes fireflies—ancients imagined damp undergrowth sparking into drifting light."
    },
    note: {
      zh: "芒種次候（約 6 月 11–15 日）；極富詩意的古代自然聯想。",
      en: "26th micro-season (c. Jun 11–15); poetic classical explanation for fireflies."
    },
    query: "\"腐草為蛍\" 七十二候 fireflies"
  },
  {
    id: "ko-27-ume-kibamu",
    term: "Ume no mi kibamu",
    script: "梅子黄",
    pron: "u-me no mi ki-ba-mu",
    origin: { zh: "日文 · 七十二候", en: "Japanese · 72 Micro-seasons" },
    tag: "warmth",
    meaning: {
      zh: "枝頭青梅漸漸染黃帶香，梅雨恰逢其時落下，提醒人們釀梅與收梅。",
      en: "Plums turn yellow—fragrant fruit ripens just as long June rains settle overhead."
    },
    note: {
      zh: "芒種末候（約 6 月 16–20 日）；「梅雨」之名亦與梅子黃熟相呼應。",
      en: "27th micro-season (c. Jun 16–20); echoes the origin of the term baiu (“plum rain”)."
    },
    query: "\"梅子黄\" 七十二候 Ume no mi kibamu"
  },
  {
    id: "ko-28-natsukarekusa",
    term: "Natsukarekusa karuru",
    script: "乃東枯",
    pron: "na-tsu-ka-re-ku-sa ka-ru-ru",
    origin: { zh: "日文 · 七十二候", en: "Japanese · 72 Micro-seasons" },
    tag: "memory",
    meaning: {
      zh: "當百草愈發繁茂之際，夏枯草卻靜靜枯萎，留下季節反差的餘韻。",
      en: "Self-heal withers—just as summer peaks, this solitary herb dries quietly in the grass."
    },
    note: {
      zh: "夏至初候（約 6 月 21–26 日）；「乃東」即中藥夏枯草。",
      en: "28th micro-season (Geshi, c. Jun 21–26); self-heal (Prunella vulgaris)."
    },
    query: "\"乃東枯\" 七十二候 Natsukarekusa karuru"
  },
  {
    id: "ko-29-ayame",
    term: "Ayame hana saku",
    script: "菖蒲華",
    pron: "a-ya-me ha-na sa-ku",
    origin: { zh: "日文 · 七十二候", en: "Japanese · 72 Micro-seasons" },
    tag: "nature",
    meaning: {
      zh: "水邊紫白相間的菖蒲迎著細雨盛放，將潮濕的日子襯得格外清麗。",
      en: "Irises bloom—deep violet and pale petals lifting cleanly out of rain-soaked beds."
    },
    note: {
      zh: "夏至次候（約 6 月 27–7 月 1 日）。",
      en: "29th micro-season (c. Jun 27–Jul 1)."
    },
    query: "\"菖蒲華\" 七十二候 Ayame hana saku"
  },
  {
    id: "ko-30-hange",
    term: "Hange shōzu",
    script: "半夏生",
    pron: "han-ge sho-o-zu",
    origin: { zh: "日文 · 七十二候", en: "Japanese · 72 Micro-seasons" },
    tag: "nature",
    meaning: {
      zh: "田邊半夏草悄悄萌生，幾片頂葉半染成乳白，標記夏耕收尾。",
      en: "Crow-dipper sprouts—half-white leaves dot damp borders as planting draws to a close."
    },
    note: {
      zh: "夏至末候（約 7 月 2–6 日）；關西亦有用章魚祈願稻作穩固的習俗。",
      en: "30th micro-season (c. Jul 2–6); also a traditional day for finishing rice planting."
    },
    query: "\"半夏生\" 七十二候 Hange shozu"
  },
  {
    id: "ko-31-atsukaze",
    term: "Atsukaze itaru",
    script: "温風至",
    pron: "a-tsu-ka-ze i-ta-ru",
    origin: { zh: "日文 · 七十二候", en: "Japanese · 72 Micro-seasons" },
    tag: "warmth",
    meaning: {
      zh: "吹來的風不再只是清涼，而是裹著日光與稻田氣息的溫熱夏風。",
      en: "Warm winds blow—breezes carry the fullness of midsummer heat across open fields."
    },
    note: {
      zh: "小暑初候（約 7 月 7–11 日）。",
      en: "31st micro-season (Shōsho, c. Jul 7–11)."
    },
    query: "\"温風至\" 七十二候 Atsukaze itaru"
  },
  {
    id: "ko-32-hasu",
    term: "Hasu hajimete hiraku",
    script: "蓮始開",
    pron: "ha-su ha-ji-me-te hi-ra-ku",
    origin: { zh: "日文 · 七十二候", en: "Japanese · 72 Micro-seasons" },
    tag: "light",
    meaning: {
      zh: "晨光未亮，荷塘裡的紅白蓮苞悄悄舒展，午後又靜靜合攏歇息。",
      en: "First lotus blossoms—opening softly at dawn over dark water, closing again by afternoon."
    },
    note: {
      zh: "小暑次候（約 7 月 12–16 日）。",
      en: "32nd micro-season (c. Jul 12–16)."
    },
    query: "\"蓮始開\" 七十二候 Hasu hajimete hiraku"
  },
  {
    id: "ko-33-taka-waza",
    term: "Taka sunawachi waza o narau",
    script: "鷹乃学習",
    pron: "ta-ka su-na-wa-chi wa-za o na-ra-u",
    origin: { zh: "日文 · 七十二候", en: "Japanese · 72 Micro-seasons" },
    tag: "wander",
    meaning: {
      zh: "初夏出生的幼鷹開始離巢盤旋，在長風中練習飛翔與捕獵。",
      en: "Hawks learn to fly—young birds lift from cliff nests to practice soaring on thermals."
    },
    note: {
      zh: "小暑末候（約 7 月 17–22 日）。",
      en: "33rd micro-season (c. Jul 17–22)."
    },
    query: "\"鷹乃学習\" 七十二候 Taka sunawachi waza o narau"
  },
  {
    id: "ko-34-kiri-hana",
    term: "Kiri hajimete hana o musubu",
    script: "桐始結花",
    pron: "ki-ri ha-ji-me-te ha-na o mu-su-bu",
    origin: { zh: "日文 · 七十二候", en: "Japanese · 72 Micro-seasons" },
    tag: "craft",
    meaning: {
      zh: "梧桐枝頭靜靜結出來年春天的細小花蕾，盛夏已悄然預藏下一季。",
      en: "Paulownia trees produce seeds—tucking next spring’s buds quietly into midsummer shade."
    },
    note: {
      zh: "大暑初候（約 7 月 23–28 日）。",
      en: "34th micro-season (Taisho, c. Jul 23–28)."
    },
    query: "\"桐始結花\" 七十二候 paulownia"
  },
  {
    id: "ko-35-tsuchi-uruite",
    term: "Tsuchi uruote mushiatsushi",
    script: "土潤溽暑",
    pron: "tsu-chi u-ru-o-te mu-shi-a-tsu-shi",
    origin: { zh: "日文 · 七十二候", en: "Japanese · 72 Micro-seasons" },
    tag: "warmth",
    meaning: {
      zh: "濕氣停在泥土與牆腳間，盛夏傍晚那股蒸騰而濃厚的草木氣息。",
      en: "Earth is damp, air is humid—heavy midsummer stillness rising from sun-warmed ground."
    },
    note: {
      zh: "大暑次候（約 7 月 29–8 月 2 日）。",
      en: "35th micro-season (c. Jul 29–Aug 2)."
    },
    query: "\"土潤溽暑\" 七十二候 Tsuchi uruoite mushiatsushi"
  },
  {
    id: "ko-36-taiu",
    term: "Taiu tokidoki furu",
    script: "大雨時行",
    pron: "tai-u to-ki-do-ki fu-ru",
    origin: { zh: "日文 · 七十二候", en: "Japanese · 72 Micro-seasons" },
    tag: "nature",
    meaning: {
      zh: "夏末雲層堆疊如塔，忽然傾瀉一陣滂沱雷雨，洗去白日的燥熱。",
      en: "Great rains sometimes fall—towering summer clouds suddenly pouring across parched rooftops."
    },
    note: {
      zh: "大暑末候（約 8 月 3–7 日）。",
      en: "36th micro-season (c. Aug 3–7)."
    },
    query: "\"大雨時行\" 七十二候 Taiu tokidoki furu"
  },
  {
    id: "ko-37-suzikaze",
    term: "Suzukaze itaru",
    script: "涼風至",
    pron: "su-zu-ka-ze i-ta-ru",
    origin: { zh: "日文 · 七十二候", en: "Japanese · 72 Micro-seasons" },
    tag: "nature",
    meaning: {
      zh: "暑意之中第一縷輕涼的風，拂過竹簾與手臂時讓人忽然鬆一口氣。",
      en: "Cool wind blows—a first thin thread of autumn relief slips through warm summer air."
    },
    note: {
      zh: "立秋初候（約 8 月 8–12 日）。",
      en: "37th micro-season (Risshū, c. Aug 8–12)."
    },
    query: "\"涼風至\" 七十二候 Suzukaze itaru"
  },
  {
    id: "ko-38-higurashi",
    term: "Higurashi naku",
    script: "寒蝉鳴",
    pron: "hi-gu-ra-shi na-ku",
    origin: { zh: "日文 · 七十二候", en: "Japanese · 72 Micro-seasons" },
    tag: "memory",
    meaning: {
      zh: "夕陽西沉時林間傳來茅蜩「かなかな」的清越鳴聲，像在送走一天。",
      en: "Evening cicadas sing—their metallic dusk chime lingers under cooling pines."
    },
    note: {
      zh: "立秋次候（約 8 月 13–17 日）；「寒蝉」指鳴聲清涼的暮蟬。",
      en: "38th micro-season (c. Aug 13–17); higurashi means “day-darkening” cicada."
    },
    query: "\"寒蝉鳴\" 七十二候 Higurashi naku"
  },
  {
    id: "ko-39-fukagiri",
    term: "Fukagiri matō",
    script: "蒙霧升降",
    pron: "fu-ka-gi-ri ma-to-o",
    origin: { zh: "日文 · 七十二候", en: "Japanese · 72 Micro-seasons" },
    tag: "solitude",
    meaning: {
      zh: "山林與湖面清晨升起濃厚涼霧，靜靜纏繞樹幹與木棧道。",
      en: "Thick fog descends—cool dawn mist wraps silently around tree trunks and valley floors."
    },
    note: {
      zh: "立秋末候（約 8 月 18–22 日）。",
      en: "39th micro-season (c. Aug 18–22)."
    },
    query: "\"蒙霧升降\" 七十二候 Fukagiri mato"
  },
  {
    id: "ko-40-wata-hana",
    term: "Wata no hanashibe hiraku",
    script: "綿柎開",
    pron: "wa-ta no ha-na-shi-be hi-ra-ku",
    origin: { zh: "日文 · 七十二候", en: "Japanese · 72 Micro-seasons" },
    tag: "craft",
    meaning: {
      zh: "棉花萼片張開，露出雪白柔暖的棉絮，預告秋冬衣衾的溫度。",
      en: "Cotton flowers bloom—dry calyxes split open to reveal pale puffs of soft fiber."
    },
    note: {
      zh: "処暑初候（約 8 月 23–27 日）。",
      en: "40th micro-season (Shosho, c. Aug 23–27)."
    },
    query: "\"綿柎開\" 七十二候 cotton bloom"
  },
  {
    id: "ko-41-tenchi-hajimete",
    term: "Tenchi hajimete samushi",
    script: "天地始粛",
    pron: "ten-chi ha-ji-me-te sa-mu-shi",
    origin: { zh: "日文 · 七十二候", en: "Japanese · 72 Micro-seasons" },
    tag: "solitude",
    meaning: {
      zh: "盛夏喧騰漸漸歸於肅靜，天地收斂暑熱，萬物準備安靜下來。",
      en: "Heat starts to die down—heaven and earth grow still and composed as late summer fades."
    },
    note: {
      zh: "処暑次候（約 8 月 28–9 月 1 日）。",
      en: "41st micro-season (c. Aug 28–Sep 1)."
    },
    query: "\"天地始粛\" 七十二候 Tenchi hajimete samushi"
  },
  {
    id: "ko-42-koku-minoru",
    term: "Kokumono sunawachi minoru",
    script: "禾乃登",
    pron: "ko-ku-mo-no su-na-wa-chi mi-no-ru",
    origin: { zh: "日文 · 七十二候", en: "Japanese · 72 Micro-seasons" },
    tag: "warmth",
    meaning: {
      zh: "稻穗飽滿低頭，金色田野隨風泛起一層層溫厚浪紋。",
      en: "Rice ripens—heavy golden heads bow low across sunlit terraces awaiting harvest."
    },
    note: {
      zh: "処暑末候（約 9 月 2–7 日）。",
      en: "42nd micro-season (c. Sep 2–7)."
    },
    query: "\"禾乃登\" 七十二候 rice ripens"
  },
  {
    id: "ko-43-kusa-tsuyu",
    term: "Kusa no tsuyu shiroshi",
    script: "草露白",
    pron: "ku-sa no tsu-yu shi-ro-shi",
    origin: { zh: "日文 · 七十二候", en: "Japanese · 72 Micro-seasons" },
    tag: "light",
    meaning: {
      zh: "早晨的露水在低斜陽光下閃著純淨銀白，草葉顯得格外靜謐。",
      en: "Dew glistens white on grass—clear silver drops catching the slant of early-autumn sun."
    },
    note: {
      zh: "白露初候（約 9 月 8–12 日）。",
      en: "43rd micro-season (Hakuro, c. Sep 8–12)."
    },
    query: "\"草露白\" 七十二候 Kusa no tsuyu shiroshi"
  },
  {
    id: "ko-44-sekirei",
    term: "Sekirei naku",
    script: "鶺鴒鳴",
    pron: "se-ki-rei na-ku",
    origin: { zh: "日文 · 七十二候", en: "Japanese · 72 Micro-seasons" },
    tag: "nature",
    meaning: {
      zh: "水邊鶺鴒一邊輕點細尾、一邊清亮鳴唱，劃破安靜的秋晨。",
      en: "Wagtails sing—small birds bobbing long tails along cool stones by the creek."
    },
    note: {
      zh: "白露次候（約 9 月 13–17 日）。",
      en: "44th micro-season (c. Sep 13–17)."
    },
    query: "\"鶺鴒鳴\" 七十二候 Sekirei naku"
  },
  {
    id: "ko-45-tsubame-saru",
    term: "Tsubame saru",
    script: "玄鳥去",
    pron: "tsu-ba-me sa-ru",
    origin: { zh: "日文 · 七十二候", en: "Japanese · 72 Micro-seasons" },
    tag: "wander",
    meaning: {
      zh: "在屋簷下築巢育雛一夏的燕子，靜靜啟程飛回南方過冬。",
      en: "Swallows leave—having raised their broods under summer eaves, they turn south again."
    },
    note: {
      zh: "白露末候（約 9 月 18–22 日）。",
      en: "45th micro-season (c. Sep 18–22)."
    },
    query: "\"玄鳥去\" 七十二候 Tsubame saru"
  },
  {
    id: "ko-46-kaminari-osamaru",
    term: "Kaminari sunawachi koe o osamu",
    script: "雷乃収声",
    pron: "ka-mi-na-ri su-na-wa-chi ko-e o o-sa-mu",
    origin: { zh: "日文 · 七十二候", en: "Japanese · 72 Micro-seasons" },
    tag: "solitude",
    meaning: {
      zh: "夏秋雷鳴從此收起聲音，天空漸漸轉為乾淨而沉穩的灰藍。",
      en: "Thunder ceases—distant rumbles hush as the sky settles into quiet autumn clarity."
    },
    note: {
      zh: "秋分初候（約 9 月 23–27 日），與春分「雷乃発声」遙相對應。",
      en: "46th micro-season (Shūbun, c. Sep 23–27), mirroring the spring thunder term."
    },
    query: "\"雷乃収声\" 七十二候 thunder ceases"
  },
  {
    id: "ko-47-mushi-kakuru",
    term: "Mushi kakurete to o fusagu",
    script: "蟄虫坏戸",
    pron: "mu-shi ka-ku-re-te to o fu-sa-gu",
    origin: { zh: "日文 · 七十二候", en: "Japanese · 72 Micro-seasons" },
    tag: "solitude",
    meaning: {
      zh: "小蟲陸續鑽回地下，輕輕掩起洞門，準備漫長的冬季安眠。",
      en: "Insects hole up underground—closing their tiny earthen doors against approaching frost."
    },
    note: {
      zh: "秋分次候（約 9 月 28–10 月 2 日）。",
      en: "47th micro-season (c. Sep 28–Oct 2)."
    },
    query: "\"蟄虫坏戸\" 七十二候 insects hole up"
  },
  {
    id: "ko-48-mizu-karuru",
    term: "Mizu hajimete karuru",
    script: "水始涸",
    pron: "mi-zu ha-ji-me-te ka-ru-ru",
    origin: { zh: "日文 · 七十二候", en: "Japanese · 72 Micro-seasons" },
    tag: "nature",
    meaning: {
      zh: "秋收前的稻田陸續放乾積水，讓泥土結實以便迎接收割。",
      en: "Farmers drain the fields—paddy mirrors empty into quiet rows before harvest begins."
    },
    note: {
      zh: "秋分末候（約 10 月 3–7 日）。",
      en: "48th micro-season (c. Oct 3–7)."
    },
    query: "\"水始涸\" 七十二候 Mizu hajimete karuru"
  },
  {
    id: "ko-49-gan-kitaru",
    term: "Gan kitaru",
    script: "鴻雁来",
    pron: "gan ki-ta-ru",
    origin: { zh: "日文 · 七十二候", en: "Japanese · 72 Micro-seasons" },
    tag: "wander",
    meaning: {
      zh: "北方大雁排成字形南下，在秋色初起的湖面停駐休憩。",
      en: "Wild geese return—V-shaped flocks drift southward across pale autumn evenings."
    },
    note: {
      zh: "寒露初候（約 10 月 8–12 日）。",
      en: "49th micro-season (Kanro, c. Oct 8–12)."
    },
    query: "\"鴻雁来\" 七十二候 Gan kitaru"
  },
  {
    id: "ko-50-kiku-hiraku",
    term: "Kiku no hana hiraku",
    script: "菊花開",
    pron: "ki-ku no ha-na hi-ra-ku",
    origin: { zh: "日文 · 七十二候", en: "Japanese · 72 Micro-seasons" },
    tag: "craft",
    meaning: {
      zh: "微涼之中菊花清朗綻放，細密花瓣散發帶著草藥氣息的秋香。",
      en: "Chrysanthemums bloom—crisp, layered petals scented faintly of cool herbs."
    },
    note: {
      zh: "寒露次候（約 10 月 13–17 日）。",
      en: "50th micro-season (c. Oct 13–17)."
    },
    query: "\"菊花開\" 七十二候 Kiku no hana hiraku"
  },
  {
    id: "ko-51-kirigirisu",
    term: "Kirigirisu to ni ari",
    script: "蟋蟀在戸",
    pron: "ki-ri-gi-ri-su to ni a-ri",
    origin: { zh: "日文 · 七十二候", en: "Japanese · 72 Micro-seasons" },
    tag: "solitude",
    meaning: {
      zh: "夜晚的門檻與牆腳傳來蟋蟀低鳴，提醒人們關好門窗添一件薄衫。",
      en: "Crickets chirp around the door—soft night song moving closer to warm house thresholds."
    },
    note: {
      zh: "寒露末候（約 10 月 18–22 日）；古日語稱蟋蟀為きりぎりす。",
      en: "51st micro-season (c. Oct 18–22); kirigirisu meant cricket in classical Japanese."
    },
    query: "\"蟋蟀在戸\" 七十二候 crickets chirp"
  },
  {
    id: "ko-52-shimo-furu",
    term: "Shimo hajimete furu",
    script: "霜始降",
    pron: "shi-mo ha-ji-me-te fu-ru",
    origin: { zh: "日文 · 七十二候", en: "Japanese · 72 Micro-seasons" },
    tag: "nature",
    meaning: {
      zh: "秋夜清冷，屋瓦與田埂上第一次出現薄薄如粉的白霜。",
      en: "First frost falls—a faint powder of white collects on timber fences and fields at dawn."
    },
    note: {
      zh: "霜降初候（約 10 月 23–27 日）。",
      en: "52nd micro-season (Sōkō, c. Oct 23–27)."
    },
    query: "\"霜始降\" 七十二候 Shimo hajimete furu"
  },
  {
    id: "ko-53-kosame",
    term: "Kosame tokidoki furu",
    script: "霎時施",
    pron: "ko-sa-me to-ki-do-ki fu-ru",
    origin: { zh: "日文 · 七十二候", en: "Japanese · 72 Micro-seasons" },
    tag: "memory",
    meaning: {
      zh: "秋末一陣又一陣細小的時雨，來得無聲、去得迅速，打濕落葉。",
      en: "Light rains sometimes fall—brief passing showers darkening autumn flagstones and leaves."
    },
    note: {
      zh: "霜降次候（約 10 月 28–11 月 1 日）；日語中常稱這種陣雨為「時雨」（shigure）。",
      en: "53rd micro-season (c. Oct 28–Nov 1); resonates with shigure autumn showers."
    },
    query: "\"霎時施\" 七十二候 Kosame tokidoki furu"
  },
  {
    id: "ko-54-momiji",
    term: "Momiji tsuta kibamu",
    script: "楓蔦黄",
    pron: "mo-mi-ji tsu-ta ki-ba-mu",
    origin: { zh: "日文 · 七十二候", en: "Japanese · 72 Micro-seasons" },
    tag: "light",
    meaning: {
      zh: "楓樹與爬牆虎被低溫染成深淺不一的朱紅、琥珀與赭黃。",
      en: "Maple leaves and ivy turn yellow and crimson across hillsides and old stone walls."
    },
    note: {
      zh: "霜降末候（約 11 月 2–6 日）。",
      en: "54th micro-season (c. Nov 2–6)."
    },
    query: "\"楓蔦黄\" 七十二候 Momiji tsuta kibamu"
  },
  {
    id: "ko-55-tsubaki",
    term: "Tsubaki hajimete hiraku",
    script: "山茶始開",
    pron: "tsu-ba-ki ha-ji-me-te hi-ra-ku",
    origin: { zh: "日文 · 七十二候", en: "Japanese · 72 Micro-seasons" },
    tag: "warmth",
    meaning: {
      zh: "蕭瑟庭院裡山茶花靜靜打開第一朵深紅或素白，點亮初冬角落。",
      en: "Camellias begin to bloom—waxy petals bringing quiet color to thinning winter gardens."
    },
    note: {
      zh: "立冬初候（約 11 月 7–11 日）；指冬季常見的山茶花（サザンカ）。",
      en: "55th micro-season (Rittō, c. Nov 7–11); refers to winter sasanqua camellias."
    },
    query: "\"山茶始開\" 七十二候 camellia blooms"
  },
  {
    id: "ko-56-chi-kooru",
    term: "Chi hajimete kōru",
    script: "地始凍",
    pron: "chi ha-ji-me-te ko-o-ru",
    origin: { zh: "日文 · 七十二候", en: "Japanese · 72 Micro-seasons" },
    tag: "solitude",
    meaning: {
      zh: "寒霜深入地表，清晨踩過泥土時能聽見冰晶微細的脆響。",
      en: "Land starts to freeze—dawn footsteps crunch softly across stiff, ice-threaded soil."
    },
    note: {
      zh: "立冬次候（約 11 月 12–16 日）。",
      en: "56th micro-season (c. Nov 12–16)."
    },
    query: "\"地始凍\" 七十二候 Chi hajimete koru"
  },
  {
    id: "ko-57-kinsenka",
    term: "Kinsenka saku",
    script: "金盞香",
    pron: "kin-sen-ka sa-ku",
    origin: { zh: "日文 · 七十二候", en: "Japanese · 72 Micro-seasons" },
    tag: "warmth",
    meaning: {
      zh: "水仙花在寒風中亭亭吐香，素白花瓣襯著金盞似的花心。",
      en: "Daffodils bloom—pale petals surrounding warm golden cups scented against the chill."
    },
    note: {
      zh: "立冬末候（約 11 月 17–21 日）；「金盞」在此代指水仙（すいせん）。",
      en: "57th micro-season (c. Nov 17–21); “golden cup” poetically names narcissus/daffodils."
    },
    query: "\"金盞香\" 七十二候 Kinsenka saku"
  },
  {
    id: "ko-58-niji-kakuru",
    term: "Niji kakurete miezu",
    script: "虹蔵不見",
    pron: "ni-ji ka-ku-re-te mi-e-zu",
    origin: { zh: "日文 · 七十二候", en: "Japanese · 72 Micro-seasons" },
    tag: "solitude",
    meaning: {
      zh: "陽光低弱、水氣乾燥，彩虹悄悄隱沒在冬雲之後不再輕易現身。",
      en: "Rainbows hide from view—low winter sun and crisp air hush the sky’s bright arcs."
    },
    note: {
      zh: "小雪初候（約 11 月 22–26 日），呼應清明「虹始見」。",
      en: "58th micro-season (Shōsetsu, c. Nov 22–26), mirroring spring’s first rainbows."
    },
    query: "\"虹蔵不見\" 七十二候 rainbows hide"
  },
  {
    id: "ko-59-kitakaze",
    term: "Kitakaze konoha o harau",
    script: "朔風払葉",
    pron: "ki-ta-ka-ze ko-no-ha o ha-ra-u",
    origin: { zh: "日文 · 七十二候", en: "Japanese · 72 Micro-seasons" },
    tag: "nature",
    meaning: {
      zh: "凜冽北風捲起枝頭最後一片枯葉，讓冬季樹枝露出清楚乾淨的骨架。",
      en: "North wind blows the leaves from trees, tracing bare trunks cleanly against pale skies."
    },
    note: {
      zh: "小雪次候（約 11 月 27–12 月 1 日）；「朔風」指北風。",
      en: "59th micro-season (c. Nov 27–Dec 1); sakufū means north wind."
    },
    query: "\"朔風払葉\" 七十二候 north wind leaves"
  },
  {
    id: "ko-60-tachibana",
    term: "Tachibana hajimete kibamu",
    script: "橘始黄",
    pron: "ta-chi-ba-na ha-ji-me-te ki-ba-mu",
    origin: { zh: "日文 · 七十二候", en: "Japanese · 72 Micro-seasons" },
    tag: "warmth",
    meaning: {
      zh: "濃綠常青的橘葉間，一顆顆小橘果染出溫暖明亮的金黃。",
      en: "Tachibana citrus turns yellow—tiny sunlit lanterns gleaming among dark evergreen leaves."
    },
    note: {
      zh: "小雪末候（約 12 月 2–6 日）；橘亦是日本古稱常綠長壽之樹。",
      en: "60th micro-season (c. Dec 2–6); wild Japanese citrus prized since antiquity."
    },
    query: "\"橘始黄\" 七十二候 Tachibana hajimete kibamu"
  },
  {
    id: "ko-61-sora-samuku",
    term: "Sora samuku fuyu to naru",
    script: "閉塞成冬",
    pron: "so-ra sa-mu-ku fu-yu to na-ru",
    origin: { zh: "日文 · 七十二候", en: "Japanese · 72 Micro-seasons" },
    tag: "solitude",
    meaning: {
      zh: "鉛灰色低雲靜靜蓋住天空，空氣彷彿合上一道厚簾，正式進入深冬。",
      en: "Cold sets in, winter begins—heavy pale clouds draw a quiet curtain across the sky."
    },
    note: {
      zh: "大雪初候（約 12 月 7–11 日）。",
      en: "61st micro-season (Taisetsu, c. Dec 7–11)."
    },
    query: "\"閉塞成冬\" 七十二候 Sora samuku fuyu to naru"
  },
  {
    id: "ko-62-kuma-ana",
    term: "Kuma ana ni komoru",
    script: "熊蟄穴",
    pron: "ku-ma a-na ni ko-mo-ru",
    origin: { zh: "日文 · 七十二候", en: "Japanese · 72 Micro-seasons" },
    tag: "solitude",
    meaning: {
      zh: "山間的熊退回溫暖洞穴開始冬眠，林間只剩風吹過松針的細聲。",
      en: "Bears hibernate in their dens, leaving deep snowbound forests entirely to the wind."
    },
    note: {
      zh: "大雪次候（約 12 月 12–16 日）。",
      en: "62nd micro-season (c. Dec 12–16)."
    },
    query: "\"熊蟄穴\" 七十二候 Kuma ana ni komoru"
  },
  {
    id: "ko-63-sake",
    term: "Sake no uo muragaru",
    script: "鱖魚群",
    pron: "sa-ke no u-o mu-ra-ga-ru",
    origin: { zh: "日文 · 七十二候", en: "Japanese · 72 Micro-seasons" },
    tag: "gathering",
    meaning: {
      zh: "逆游而上的鮭魚群在清冽冷水中聚集產卵，完成生命的歸鄉。",
      en: "Salmon gather and swim upstream—silver currents returning home through icy rivers."
    },
    note: {
      zh: "大雪末候（約 12 月 17–21 日）。",
      en: "63rd micro-season (c. Dec 17–21)."
    },
    query: "\"鱖魚群\" 七十二候 Sake no uo muragaru"
  },
  {
    id: "ko-64-natsukarekusa-shozu",
    term: "Natsukarekusa shōzu",
    script: "乃東生",
    pron: "na-tsu-ka-re-ku-sa sho-o-zu",
    origin: { zh: "日文 · 七十二候", en: "Japanese · 72 Micro-seasons" },
    tag: "memory",
    meaning: {
      zh: "在最陰冷的冬至時刻，夏枯草卻靜靜發芽，藏著暗夜回轉的生機。",
      en: "Self-heal sprouts—even in the deepest dark of solstice, green quietly returns."
    },
    note: {
      zh: "冬至初候（約 12 月 22–26 日），呼應夏至「乃東枯」。",
      en: "64th micro-season (Tōji, c. Dec 22–26), mirroring summer’s Natsukarekusa karuru."
    },
    query: "\"乃東生\" 七十二候 self-heal sprouts"
  },
  {
    id: "ko-65-sawashika",
    term: "Sawashika no tsuno otsuru",
    script: "麋角解",
    pron: "sa-wa-shi-ka no tsu-no o-tsu-ru",
    origin: { zh: "日文 · 七十二候", en: "Japanese · 72 Micro-seasons" },
    tag: "nature",
    meaning: {
      zh: "鹿角在深冬安靜脫落，彷彿卸下舊歲重量，靜待來春新角萌生。",
      en: "Deer shed their antlers—setting down an old year’s weight before new growth begins."
    },
    note: {
      zh: "冬至次候（約 12 月 27–31 日）。",
      en: "65th micro-season (c. Dec 27–31)."
    },
    query: "\"麋角解\" 七十二候 deer shed antlers"
  },
  {
    id: "ko-66-yuki-wataru",
    term: "Yuki watarite mugi nobiru",
    script: "雪下出麦",
    pron: "yu-ki wa-ta-ri-te mu-gi no-bi-ru",
    origin: { zh: "日文 · 七十二候", en: "Japanese · 72 Micro-seasons" },
    tag: "warmth",
    meaning: {
      zh: "厚重白雪像棉被般蓋住田野，底下的冬麥卻安穩悄悄地抽芽。",
      en: "Wheat sprouts under snow—hidden beneath a quiet white blanket, young green holds fast."
    },
    note: {
      zh: "冬至末候（約 1 月 1–4 日）。",
      en: "66th micro-season (c. Jan 1–4)."
    },
    query: "\"雪下出麦\" 七十二候 wheat sprouts under snow"
  },
  {
    id: "ko-67-seri",
    term: "Seri sunawachi sakau",
    script: "芹乃栄",
    pron: "se-ri su-na-wa-chi sa-ka-u",
    origin: { zh: "日文 · 七十二候", en: "Japanese · 72 Micro-seasons" },
    tag: "nature",
    meaning: {
      zh: "清寒溪水邊的水芹鬱鬱蔥蔥，是新年七草粥裡最爽朗的春意。",
      en: "Parsley flourishes—crisp water dropwort greening cold streams in early January."
    },
    note: {
      zh: "小寒初候（約 1 月 5–9 日）；日本傳統正月七日「七草粥」的第一草。",
      en: "67th micro-season (Shōkan, c. Jan 5–9); first herb of nanakusa-gayu."
    },
    query: "\"芹乃栄\" 七十二候 Seri sunawachi sakau"
  },
  {
    id: "ko-68-shimizu",
    term: "Shimizu atataka o fukumu",
    script: "水泉動",
    pron: "shi-mi-zu a-ta-ta-ka o fu-ku-mu",
    origin: { zh: "日文 · 七十二候", en: "Japanese · 72 Micro-seasons" },
    tag: "warmth",
    meaning: {
      zh: "冰封地表底下的山泉悄悄湧動，比地面多出幾分溫柔的流動感。",
      en: "Springs thaw—unseen water beneath frozen stone begins moving slightly warmer again."
    },
    note: {
      zh: "小寒次候（約 1 月 10–14 日）。",
      en: "68th micro-season (c. Jan 10–14)."
    },
    query: "\"水泉動\" 七十二候 Shimizu atataka o fukumu"
  },
  {
    id: "ko-69-kiji",
    term: "Kiji hajimete naku",
    script: "雉始雊",
    pron: "ki-ji ha-ji-me-te na-ku",
    origin: { zh: "日文 · 七十二候", en: "Japanese · 72 Micro-seasons" },
    tag: "nature",
    meaning: {
      zh: "雄雉在冷冽原野裡發出響亮求偶啼聲，遠遠喚起尚未到來的春天。",
      en: "Pheasants start to call across crisp winter fields, summoning an unseen spring."
    },
    note: {
      zh: "小寒末候（約 1 月 15–19 日）。",
      en: "69th micro-season (c. Jan 15–19)."
    },
    query: "\"雉始雊\" 七十二候 Kiji hajimete naku"
  },
  {
    id: "ko-70-fuki",
    term: "Fuki no hana saku",
    script: "款冬華",
    pron: "fu-ki no ha-na sa-ku",
    origin: { zh: "日文 · 七十二候", en: "Japanese · 72 Micro-seasons" },
    tag: "light",
    meaning: {
      zh: "殘雪裂縫裡悄悄冒出淡綠嫩黃的蜂斗菜花苞，帶著微苦清香。",
      en: "Butterburs bud—pale green sprouts pushing steadily through lingering January snow."
    },
    note: {
      zh: "大寒初候（約 1 月 20–24 日）；日語又稱「ふきのとう」。",
      en: "70th micro-season (Daikan, c. Jan 20–24); known as fukinotō."
    },
    query: "\"款冬華\" 七十二候 Fuki no hana saku"
  },
  {
    id: "ko-71-sawamizu",
    term: "Sawamizu kōri tsumuru",
    script: "水沢腹堅",
    pron: "sa-wa-mi-zu ko-o-ri tsu-mu-ru",
    origin: { zh: "日文 · 七十二候", en: "Japanese · 72 Micro-seasons" },
    tag: "solitude",
    meaning: {
      zh: "溪谷間的水流凍得結實透厚，寒氣抵達一年最深邃凝鍊的高峰。",
      en: "Ice thickens on streams—mountain water locked solid at the very crest of winter."
    },
    note: {
      zh: "大寒次候（約 1 月 25–29 日）。",
      en: "71st micro-season (c. Jan 25–29)."
    },
    query: "\"水沢腹堅\" 七十二候 ice thickens on streams"
  },
  {
    id: "ko-72-niwatori",
    term: "Niwatori hajimete toya ni tsuku",
    script: "鶏始乳",
    pron: "ni-wa-to-ri ha-ji-me-te to-ya ni tsu-ku",
    origin: { zh: "日文 · 七十二候", en: "Japanese · 72 Micro-seasons" },
    tag: "warmth",
    meaning: {
      zh: "嚴寒盡頭，母雞感應到漸長白晝，開始安靜蹲進溫暖雞窩產蛋。",
      en: "Hens start laying eggs—sensing lengthening daylight at winter’s quiet final bend."
    },
    note: {
      zh: "大寒末候（約 1 月 30–2 月 3 日），七十二候的最後一候，緊接隔日立春。",
      en: "72nd micro-season (c. Jan 30–Feb 3), ending the cycle just before spring returns."
    },
    query: "\"鶏始乳\" 七十二候 Niwatori hajimete toya ni tsuku"
  },
  {
    id: "harusame",
    term: "Harusame",
    script: "春雨",
    pron: "ha-ru-sa-me",
    origin: { zh: "日文", en: "Japanese" },
    tag: "nature",
    meaning: {
      zh: "細如銀線、幾乎無聲的春雨，靜靜浸潤花瓣與尚未乾透的屋簷。",
      en: "A fine, nearly silent spring rain that softens new leaves and stone eaves."
    },
    note: {
      zh: "常見季語；與「春」結合的連濁讀法，亦衍生出透明冬粉之名。",
      en: "Classic spring kigo; the same term names delicate translucent glass noodles."
    },
    query: "\"harusame\" 春雨 Japanese rain name"
  },
  {
    id: "samidare",
    term: "Samidare",
    script: "五月雨",
    pron: "sa-mi-da-re",
    origin: { zh: "日文", en: "Japanese" },
    tag: "nature",
    meaning: {
      zh: "舊曆五月連綿不停的梅雨，讓整座城市在潮濕與木香中放慢節奏。",
      en: "The lingering rains of the fifth lunar month—the long, misty hush of the rainy (baiu) season."
    },
    note: {
      zh: "「五月雨」指舊曆五月（約公曆六月），松尾芭蕉名句即吟詠此雨。",
      en: "Denotes the old fifth lunar month (June), immortalized in Bashō’s haiku."
    },
    query: "\"samidare\" 五月雨 Japanese rain name"
  },
  {
    id: "yudachi",
    term: "Yūdachi",
    script: "夕立",
    pron: "yuu-da-chi",
    origin: { zh: "日文", en: "Japanese" },
    tag: "nature",
    meaning: {
      zh: "夏末傍晚忽然砸下的短暫陣雨，來去俐落，過後天空總帶點清爽涼意。",
      en: "A sudden late-afternoon summer downpour that cools the pavements and clears just as fast."
    },
    note: {
      zh: "源自古語「夕立ち」，形容雨勢在傍晚驟然立起。",
      en: "Summer kigo meaning literally “standing up at dusk.”"
    },
    query: "\"yudachi\" 夕立 Japanese summer shower"
  },
  {
    id: "shigure",
    term: "Shigure",
    script: "時雨",
    pron: "shi-gu-re",
    origin: { zh: "日文", en: "Japanese" },
    tag: "memory",
    meaning: {
      zh: "秋冬之際一陣來、一陣歇的細雨，落過就放晴，像短暫卻難以挽留的心事。",
      en: "A passing shower of late autumn or early winter that falls, pauses, and slips away."
    },
    note: {
      zh: "常見於和歌與連歌，亦有「時雨煮」「時雨月」等衍生美稱。",
      en: "Beloved in waka and tea culture; also lends its name to the 10th lunar month."
    },
    query: "\"shigure\" 時雨 Japanese autumn rain"
  },
  {
    id: "kirisame",
    term: "Kirisame",
    script: "霧雨",
    pron: "ki-ri-sa-me",
    origin: { zh: "日文", en: "Japanese" },
    tag: "light",
    meaning: {
      zh: "細密如霧、幾乎浮在半空中的微雨，不打濕衣領卻讓髮梢泛著微涼水光。",
      en: "Misty drizzle so fine it hangs suspended in the air rather than plainly falling."
    },
    note: {
      zh: "直徑小於 0.5 毫米的極細雨滴，又寫作「細雨」。",
      en: "Drizzle finer than half a millimeter; evokes quiet mountain trails and glass."
    },
    query: "\"kirisame\" 霧雨 Japanese drizzle meaning"
  },
  {
    id: "nukaame",
    term: "Nukaame",
    script: "糠雨",
    pron: "nu-ka-a-me",
    origin: { zh: "日文", en: "Japanese" },
    tag: "nature",
    meaning: {
      zh: "細碎宛如米糠飄灑的毛毛雨，輕盈得幾乎聽不見落地聲。",
      en: "Rain as fine and quiet as drifting rice bran, scarcely audible on a slate roof."
    },
    note: {
      zh: "「糠」指碾米後的細屑，形象描寫微雨的質感。",
      en: "Named after nuka (rice bran) for its delicate, powdery lightness."
    },
    query: "\"nukaame\" 糠雨 Japanese rain name"
  },
  {
    id: "ameagari",
    term: "Ameagari",
    script: "雨上がり",
    pron: "a-me-a-ga-ri",
    origin: { zh: "日文", en: "Japanese" },
    tag: "light",
    meaning: {
      zh: "雨剛停歇的澄澈瞬間，石板閃著水光，空氣裡還飄著潮濕泥土的氣味。",
      en: "The crisp, luminous pause right after rain stops, when rooftops gleam and earth smells fresh."
    },
    note: {
      zh: "「上がり」表示結束與抬升，指烏雲散開、天色重新抬亮。",
      en: "Literally “after the rain lifts,” evoking clear air and damp reflections."
    },
    query: "\"ameagari\" 雨上がり Japanese meaning"
  },
  {
    id: "kitsune-no-yomeiri",
    term: "Kitsune no yomeiri",
    script: "狐の嫁入り",
    pron: "ki-tsu-ne no yo-me-i-ri",
    origin: { zh: "日文", en: "Japanese" },
    tag: "light",
    meaning: {
      zh: "大晴天卻忽然飄下幾滴陽光雨，傳說那是狐狸正舉行悄悄的婚禮。",
      en: "A sunshower—rain falling brightly through clear sunshine, called “the fox’s wedding.”"
    },
    note: {
      zh: "日本民間對「天氣雨」最富童趣的稱呼，亦常見於傳統繪畫與電影。",
      en: "Folklore name for a sunshower, long depicted in prints, stories, and film."
    },
    query: "\"kitsune no yomeiri\" 狐の嫁入り sunshower"
  },
  {
    id: "sobofuru",
    term: "Sobofuru",
    script: "そぼ降る",
    pron: "so-bo-fu-ru",
    origin: { zh: "日文", en: "Japanese" },
    tag: "solitude",
    meaning: {
      zh: "綿密柔和、靜靜下個不停的細雨節奏，適合關上燈聽雨發呆。",
      en: "To drizzle softly and steadily—an old poetic verb for gentle, unhurried rain."
    },
    note: {
      zh: "古語副詞「そぼ」延伸出細碎濡濕的質感，常見於近代文學。",
      en: "Literary Japanese expression describing hushed, continuous drizzle."
    },
    query: "\"そぼ降る\" sobofuru Japanese rain"
  },
  {
    id: "amamoyoi",
    term: "Amamoyoi",
    script: "雨催い",
    pron: "a-ma-mo-yo-i",
    origin: { zh: "日文", en: "Japanese" },
    tag: "nature",
    meaning: {
      zh: "雲色轉低、風帶來濕氣，天空正靜靜醞釀一場即將落下的雨。",
      en: "The expectant stillness of gathering rainclouds just before the first drops fall."
    },
    note: {
      zh: "「催い」為古語「醞釀、徵兆」之意，描繪將雨未雨的空氣。",
      en: "Literally “a hint of approaching rain,” capturing damp pre-storm air."
    },
    query: "\"雨催い\" amamoyoi Japanese meaning"
  },
  {
    id: "konayuki",
    term: "Konayuki",
    script: "粉雪",
    pron: "ko-na-yu-ki",
    origin: { zh: "日文", en: "Japanese" },
    tag: "nature",
    meaning: {
      zh: "乾爽細小如糖粉的冬雪，落在深色毛呢大衣上不會馬上融化。",
      en: "Dry, fine powder snow—light enough to brush off a dark coat without melting."
    },
    note: {
      zh: "含水量極低的輕雪，常見於日本北國與高山嚴冬。",
      en: "Low-moisture powdery snow typical of Hokkaido and northern peaks."
    },
    query: "\"konayuki\" 粉雪 Japanese snow"
  },
  {
    id: "botanyuki",
    term: "Botanyuki",
    script: "牡丹雪",
    pron: "bo-tan-yu-ki",
    origin: { zh: "日文", en: "Japanese" },
    tag: "warmth",
    meaning: {
      zh: "數片雪花在半空輕輕黏合成蓬鬆大朵，宛如牡丹花瓣徐徐飄落。",
      en: "Large, soft clumps of falling snow likened to drifting peony petals."
    },
    note: {
      zh: "接近零度、水氣較重的雪片彼此凝集而成，視覺溫柔蓬鬆。",
      en: "Wet snowflakes sticking together in gentle, peony-sized drifts."
    },
    query: "\"botanyuki\" 牡丹雪 Japanese snow"
  },
  {
    id: "sasameyuki",
    term: "Sasameyuki",
    script: "細雪",
    pron: "sa-sa-me-yu-ki",
    origin: { zh: "日文", en: "Japanese" },
    tag: "memory",
    meaning: {
      zh: "安靜細碎、幾乎看不見落點的小雪，谷崎潤一郎曾以它作為家族長篇小說之名。",
      en: "Fine, hushed snow falling softly—famously the title of Tanizaki’s The Makioka Sisters."
    },
    note: {
      zh: "「ささめ」有細微輕柔之意，兼具靜謐與易逝的季節氣質。",
      en: "Title of Jun’ichirō Tanizaki’s classic novel; sasame evokes faint, delicate sound."
    },
    query: "\"sasameyuki\" 細雪 Tanizaki meaning"
  },
  {
    id: "kazahana",
    term: "Kazahana",
    script: "風花",
    pron: "ka-za-ha-na",
    origin: { zh: "日文", en: "Japanese" },
    tag: "light",
    meaning: {
      zh: "晴朗冬空底下，遠山積雪被強風吹來平地，像幾片意外飄落的花瓣。",
      en: "“Wind-flowers”—stray snowflakes swept down from distant peaks across a clear winter sky."
    },
    note: {
      zh: "冬天特有氣象，陽光與零星雪片同時懸在半空。",
      en: "Winter phenomenon where mountain snow drifts far downwind under bright sunshine."
    },
    query: "\"kazahana\" 風花 Japanese snow word"
  },
  {
    id: "yukiakari",
    term: "Yukiakari",
    script: "雪明かり",
    pron: "yu-ki-a-ka-ri",
    origin: { zh: "日文", en: "Japanese" },
    tag: "light",
    meaning: {
      zh: "深夜沒有月光時，地面厚雪反射出柔和幽微的白光，照亮整間窗戶。",
      en: "Snow-glow—the quiet, milky radiance reflected off fresh snow on a dark winter night."
    },
    note: {
      zh: "即使熄燈，雪景也能為夜色留住一層安靜的微亮。",
      en: "Faint nocturnal luminosity cast into dark rooms by accumulated snow."
    },
    query: "\"yukiakari\" 雪明かり snow glow"
  },
  {
    id: "nagoriyuki",
    term: "Nagoriyuki",
    script: "名残雪",
    pron: "na-go-ri-yu-ki",
    origin: { zh: "日文", en: "Japanese" },
    tag: "memory",
    meaning: {
      zh: "春天已近、梅櫻將開時卻再度落下的那場告別雪，溫柔又捨不得。",
      en: "Lingering spring snow—one last quiet snowfall left behind just as winter lets go."
    },
    note: {
      zh: "「名残」（なごり）原指潮退後的殘水，引申為惜別與餘韻。",
      en: "From nagori (lingering trace); popularized further by Ise Shōzō’s 1974 song."
    },
    query: "\"nagoriyuki\" 名残雪 Japanese meaning"
  },
  {
    id: "yukigesho",
    term: "Yukigeshō",
    script: "雪化粧",
    pron: "yu-ki-ge-sho-o",
    origin: { zh: "日文", en: "Japanese" },
    tag: "light",
    meaning: {
      zh: "清晨拉開窗簾，屋瓦與松枝已被一夜靜雪輕輕鋪上一層薄白新妝。",
      en: "“Snow makeup”—the crisp white dressing draped overnight across roofs, fences, and pines."
    },
    note: {
      zh: "形容雪景輕覆萬物、彷彿為大地施了素雅淡妝。",
      en: "Literally “snow cosmetics,” describing a fresh, even winter coat."
    },
    query: "\"雪化粧\" yukigesho Japanese meaning"
  },
  {
    id: "kunpu",
    term: "Kunpū",
    script: "薫風",
    pron: "kun-puu",
    origin: { zh: "日文", en: "Japanese" },
    tag: "nature",
    meaning: {
      zh: "初夏穿過新綠葉海的溫暖微風，彷彿連風本身都沾染了草木清香。",
      en: "Fragrant breeze of early summer—wind scented lightly by newly opened green leaves."
    },
    note: {
      zh: "初夏代表季語，亦稱「風薫る」（kaze kaoru）。",
      en: "Classic early-summer kigo, echoing the phrase kaze kaoru (“the wind is fragrant”)."
    },
    query: "\"薫風\" kunpu Japanese breeze"
  },
  {
    id: "akikaze",
    term: "Akikaze",
    script: "秋風",
    pron: "a-ki-ka-ze",
    origin: { zh: "日文", en: "Japanese" },
    tag: "solitude",
    meaning: {
      zh: "帶著乾爽與涼意吹過窗縫的秋風，在詩歌裡也常指心意微微轉淡。",
      en: "Autumn wind—crisp air marking the turn of the year, and in verse, cooling affection."
    },
    note: {
      zh: "「秋」與「飽き」（厭倦）同音，古典和歌常藉此作雙關。",
      en: "Plays on aki (autumn) and aki (growing weary) in classical waka poetry."
    },
    query: "\"秋風\" akikaze Japanese meaning"
  },
  {
    id: "matsukaze",
    term: "Matsukaze",
    script: "松風",
    pron: "ma-tsu-ka-ze",
    origin: { zh: "日文", en: "Japanese" },
    tag: "solitude",
    meaning: {
      zh: "風穿過松針時發出宛如遠海或滾水壺般的低吟，是茶道裡最靜的配樂。",
      en: "Wind whispering through pine needles—likened in tea ceremony to the song of a simmering kettle."
    },
    note: {
      zh: "茶道常將鐵釜水沸的聲音稱作「松風」，如坐山林松下。",
      en: "Tea masters compare the low singing of an iron kettle to matsukaze in the pines."
    },
    query: "\"matsukaze\" 松風 tea ceremony"
  },
  {
    id: "tasogare",
    term: "Tasogare",
    script: "誰そ彼",
    pron: "ta-so-ga-re",
    origin: { zh: "日文", en: "Japanese" },
    tag: "light",
    meaning: {
      zh: "暮色將暗未暗、看不清迎面來人臉孔的瞬間，語源原是「那是誰呢？」。",
      en: "Twilight—literally from “who is that?” when dusk grows too dim to recognize a face."
    },
    note: {
      zh: "由古語「誰そ彼」（你是誰？）演變而來，指黃昏微暗時刻。",
      en: "Derived from classical ta so kare (“who is he?”), the threshold of evening."
    },
    query: "\"tasogare\" 誰そ彼 etymology"
  },
  {
    id: "kawataredoki",
    term: "Kawataredoki",
    script: "彼は誰時",
    pron: "ka-wa-ta-re-do-ki",
    origin: { zh: "日文", en: "Japanese" },
    tag: "light",
    meaning: {
      zh: "拂曉微明、天色將亮未亮之際，仍難以辨識遠方人影的清晨薄光。",
      en: "Pre-dawn half-light—the morning twin of tasogare, just before faces grow clear."
    },
    note: {
      zh: "與黃昏「誰そ彼」成對，源自「彼は誰」（那是誰呢？）。",
      en: "Morning counterpart to tasogare, just before sunrise sharpens silhouettes."
    },
    query: "\"彼は誰時\" kawataredoki etymology"
  },
  {
    id: "shinonome",
    term: "Shinonome",
    script: "東雲",
    pron: "shi-no-no-me",
    origin: { zh: "日文", en: "Japanese" },
    tag: "light",
    meaning: {
      zh: "破曉之前，東方天際悄悄泛起的一抹橘粉微亮，也是傳統和色的名字。",
      en: "First blush of dawn lighting the eastern clouds—also a classic pale-coral traditional color."
    },
    note: {
      zh: "原指古代小屋的「篠之目」（竹簾縫隙），天光初透時最先照亮之處。",
      en: "Etymologically linked to light entering the lattice of a reed hut at daybreak."
    },
    query: "\"shinonome\" 東雲 dawn etymology"
  },
  {
    id: "yubae",
    term: "Yūbae",
    script: "夕映え",
    pron: "yuu-ba-e",
    origin: { zh: "日文", en: "Japanese" },
    tag: "light",
    meaning: {
      zh: "落日餘暉最後一次映紅雲層、海面與窗玻璃的短暫明亮時刻。",
      en: "Evening glow—the brief flush of amber and rose lingering on clouds and rooftops at sunset."
    },
    note: {
      zh: "「映え」意為光影互相映照增色，與朝焼（asayake）相對。",
      en: "Literally “evening reflection,” when twilight warms sky and architecture alike."
    },
    query: "\"yubae\" 夕映え sunset meaning"
  },
  {
    id: "hanagasumi",
    term: "Hanagasumi",
    script: "花霞",
    pron: "ha-na-ga-su-mi",
    origin: { zh: "日文", en: "Japanese" },
    tag: "light",
    meaning: {
      zh: "遠遠望去盛開的整片櫻花林，像浮在山坡上一層淡粉色的薄霞。",
      en: "Blossom haze—distant hills of flowering cherry blurred into a pale rosy mist."
    },
    note: {
      zh: "又與「花曇」（hanagumori，春櫻時節微陰微暖的天氣）相映成趣。",
      en: "Poetic spring term comparing full cherry hillsides to soft clouds."
    },
    query: "\"花霞\" hanagasumi Japanese meaning"
  },
  {
    id: "hanagumori",
    term: "Hanagumori",
    script: "花曇",
    pron: "ha-na-gu-mo-ri",
    origin: { zh: "日文", en: "Japanese" },
    tag: "light",
    meaning: {
      zh: "櫻花盛開季節特有的乳白微陰天，不冷不曬，花瓣顏色顯得更柔和。",
      en: "Blossom-cloudy—the calm, milk-white overcast sky typical of full cherry season."
    },
    note: {
      zh: "春季常見季語，少了強光眩目，淡粉花色反而更清楚。",
      en: "Spring kigo describing soft diffused light ideal for viewing cherry blossoms."
    },
    query: "\"花曇\" hanagumori Japanese meaning"
  },
  {
    id: "tsukiyo",
    term: "Tsukiyo",
    script: "月夜",
    pron: "tsu-ki-yo",
    origin: { zh: "日文", en: "Japanese" },
    tag: "light",
    meaning: {
      zh: "月光滿溢到不用點燈的夜晚，連樹影都清清楚楚落在窗紙與石階上。",
      en: "A moonlit night luminous enough to cast crisp branch shadows across gravel and walls."
    },
    note: {
      zh: "另有「朧月夜」（oborozukiyo），形容春霧微暈的朦朧月光。",
      en: "Paired with oborozukiyo for the soft, mist-ringed moon of spring evenings."
    },
    query: "\"月夜\" tsukiyo oborozukiyo Japanese"
  },
  {
    id: "oborozukiyo",
    term: "Oborozukiyo",
    script: "朧月夜",
    pron: "o-bo-ro-zu-ki-yo",
    origin: { zh: "日文", en: "Japanese" },
    tag: "light",
    meaning: {
      zh: "春夜水氣氤氳，月亮被一層淡霧輕輕暈開，像是藏在薄紗背後。",
      en: "A misty spring moonlit night, where soft haze wraps the moon in a quiet halo."
    },
    note: {
      zh: "《源氏物語》中登場的著名意象與人物別稱，亦為春夜代表季語。",
      en: "Iconic spring kigo and literary motif from The Tale of Genji."
    },
    query: "\"oborozukiyo\" 朧月夜 meaning"
  },
  {
    id: "seseragi",
    term: "Seseragi",
    script: "せせらぎ",
    pron: "se-se-ra-gi",
    origin: { zh: "日文", en: "Japanese" },
    tag: "nature",
    meaning: {
      zh: "淺溪輕輕流過鵝卵石時發出的連續細響，既安靜又有清亮的生命力。",
      en: "The soft, rhythmic murmur of a shallow brook sliding over rounded pebbles."
    },
    note: {
      zh: "既是水聲的擬聲語，也指那條清淺蜿蜒的小溪本身。",
      en: "Describes both the gentle babble of shallow water and the brook itself."
    },
    query: "\"seseragi\" せせらぎ Japanese meaning"
  },
  {
    id: "hidamari",
    term: "Hidamari",
    script: "陽だまり",
    pron: "hi-da-ma-ri",
    origin: { zh: "日文", en: "Japanese" },
    tag: "warmth",
    meaning: {
      zh: "冬日牆角或長椅上被太陽曬得暖烘烘的一小塊亮斑，貓與人都愛停駐。",
      en: "A sheltered pocket of warm sunshine—just large enough for a bench or a sleeping cat."
    },
    note: {
      zh: "直譯「陽光聚集之處」，「だまり」源自「溜まる」（停聚）。",
      en: "Literally “a puddle where sunlight pools,” evocative of calm winter afternoons."
    },
    query: "\"hidamari\" 陽だまり Japanese meaning"
  },
  {
    id: "koyo",
    term: "Kōyō",
    script: "紅葉",
    pron: "ko-o-yo-o",
    origin: { zh: "日文", en: "Japanese" },
    tag: "nature",
    meaning: {
      zh: "深秋低溫把山坡林葉漸次轉染成朱紅、琥珀與金褐，像慢慢熄滅前的餘焰。",
      en: "Autumn foliage turning crimson, russet, and amber across mountain valleys."
    },
    note: {
      zh: "同一寫法亦可讀作 momiji（常特指楓葉），與賞楓習俗 momijigari 相連。",
      en: "Read kōyō for autumn leaves generally, or momiji specifically for maples."
    },
    query: "\"koyo\" 紅葉 autumn leaves Japan"
  },
  {
    id: "momijigari",
    term: "Momijigari",
    script: "紅葉狩り",
    pron: "mo-mi-ji-ga-ri",
    origin: { zh: "日文", en: "Japanese" },
    tag: "wander",
    meaning: {
      zh: "專程走進山林追尋秋日紅楓的雅遊，古人將賞玩風景溫柔稱為「狩獵」。",
      en: "“Autumn-leaf hunting”—the seasonal outing to seek out hillsides of turning maples."
    },
    note: {
      zh: "平安時代貴族賞花賞葉亦用「狩り」，意指細細尋訪與停留。",
      en: "From Heian-era court outings using kari (“hunting”) for serene seasonal viewing."
    },
    query: "\"momijigari\" 紅葉狩り meaning"
  },
  {
    id: "hanami",
    term: "Hanami",
    script: "花見",
    pron: "ha-na-mi",
    origin: { zh: "日文", en: "Japanese" },
    tag: "gathering",
    meaning: {
      zh: "在櫻樹下鋪開墊子與朋友小酌聊天，共同見證一年只停留一週的花期。",
      en: "Blossom viewing—gathering beneath flowering cherry trees to mark spring’s fleeting bloom."
    },
    note: {
      zh: "奈良時代原指賞梅，平安時代起轉為賞櫻並流傳至今。",
      en: "Originally centered on plum blossoms in the Nara period before shifting to cherry trees."
    },
    query: "\"hanami\" 花見 Japanese history"
  },
  {
    id: "tsukimi",
    term: "Tsukimi",
    script: "月見",
    pron: "tsu-ki-mi",
    origin: { zh: "日文", en: "Japanese" },
    tag: "gathering",
    meaning: {
      zh: "在仲秋微涼的夜晚擺上一碟團子與芒草，靜靜抬頭欣賞最圓滿的一輪月。",
      en: "Moon viewing—setting out pampas grass and rice dumplings to honor the autumn harvest moon."
    },
    note: {
      zh: "農曆八月十五「中秋の名月」最受重視，源自唐代賞月習俗。",
      en: "Autumn tradition inspired by Tang-dynasty moon viewing, centered on jûgoya."
    },
    query: "\"tsukimi\" 月見 autumn moon Japan"
  },
  {
    id: "yukimi",
    term: "Yukimi",
    script: "雪見",
    pron: "yu-ki-mi",
    origin: { zh: "日文", en: "Japanese" },
    tag: "solitude",
    meaning: {
      zh: "窩在溫熱室內推開拉門，什麼也不做，只安靜看著窗外白雪落在庭院石燈上。",
      en: "Snow viewing—quietly admiring falling snow from the warmth of a room or sheltered deck."
    },
    note: {
      zh: "衍生出「雪見障子」（下半部可上拉觀雪的紙門）與圓潤雪見鍋等生活美學。",
      en: "Inspires yukimi-shōji—sliding paper doors with glass panes for watching winter gardens."
    },
    query: "\"yukimi\" 雪見 snow viewing Japan"
  },
  {
    id: "nukumori",
    term: "Nukumori",
    script: "温もり",
    pron: "nu-ku-mo-ri",
    origin: { zh: "日文", en: "Japanese" },
    tag: "warmth",
    meaning: {
      zh: "掌心握住熱茶杯、或剛離席的人留在椅子上的那一點溫厚餘溫。",
      en: "Lingering warmth—the comforting heat of a teacup, woolen scarf, or trusted hand."
    },
    note: {
      zh: "不同於抽象的溫度，總帶著貼近身體與人情的柔軟厚度。",
      en: "Describes tactile, reassuring warmth rather than mere physical temperature."
    },
    query: "\"nukumori\" 温もり Japanese meaning"
  },
  {
    id: "iki",
    term: "Iki",
    script: "粋",
    pron: "i-ki",
    origin: { zh: "日文", en: "Japanese" },
    tag: "craft",
    meaning: {
      zh: "江戶町人發展出的俐落審美：不炫耀、帶點瀟灑克制與恰到好處的餘地。",
      en: "Edo-period chic—effortless poise blending restraint, understated flair, and quiet wit."
    },
    note: {
      zh: "哲學家九鬼周造於 1930 年撰寫《「いき」の構造》，闡析其「媚態、意氣、諦念」三要素。",
      en: "Analyzed by philosopher Kuki Shūzō in his classic 1930 study The Structure of Iki."
    },
    query: "\"iki\" 粋 Kuki Shuzo Japanese aesthetics"
  },
  {
    id: "miyabi",
    term: "Miyabi",
    script: "雅",
    pron: "mi-ya-bi",
    origin: { zh: "日文", en: "Japanese" },
    tag: "craft",
    meaning: {
      zh: "平安宮廷追求的洗練優雅，遠離粗俗浮躁，講究含蓄調和的氣度。",
      en: "Refined courtly elegance—an ideal of quiet grace and sensitivity formed in the Heian era."
    },
    note: {
      zh: "與「里」（鄉野）相對，「宮び」原意是「如同宮廷般雅致」。",
      en: "Rooted in miya (“palace”); one of Japan’s oldest literary aesthetic ideals."
    },
    query: "\"miyabi\" 雅 Japanese aesthetics"
  },
  {
    id: "karumi",
    term: "Karumi",
    script: "軽み",
    pron: "ka-ru-mi",
    origin: { zh: "日文", en: "Japanese" },
    tag: "craft",
    meaning: {
      zh: "松尾芭蕉晚年倡導的「輕盈感」：卸下過度雕琢，回到平實日常裡的微光。",
      en: "“Lightness”—Bashō’s late poetic ideal of plain, unforced depth drawn from everyday life."
    },
    note: {
      zh: "非指膚淺，而是歷經厚重修行後才能達到的輕描淡寫。",
      en: "Matsuo Bashō’s late-life aesthetic principle favoring unforced simplicity over ornament."
    },
    query: "\"karumi\" 軽み Basho aesthetics"
  },
  {
    id: "yohaku",
    term: "Yohaku",
    script: "余白",
    pron: "yo-ha-ku",
    origin: { zh: "日文", en: "Japanese" },
    tag: "solitude",
    meaning: {
      zh: "紙張與構圖上刻意不填滿的空白處，讓視線與思緒有安靜呼吸的空間。",
      en: "Intentional blank margin—the unprinted or unpainted space left open so the eye can rest."
    },
    note: {
      zh: "雖與漢語「留白」相近，但在日本版畫、平面設計與器物上亦極受重視。",
      en: "Literally “remaining white,” central to calligraphy, woodblock prints, and editorial design."
    },
    query: "\"yohaku\" 余白 Japanese design"
  },
  {
    id: "shakkei",
    term: "Shakkei",
    script: "借景",
    pron: "sha-kkei",
    origin: { zh: "日文", en: "Japanese" },
    tag: "nature",
    meaning: {
      zh: "庭園造景時把遠處的山巒、樹林或雲影也「借」入畫框，成為庭院的延伸。",
      en: "“Borrowed scenery”—framing distant mountains or trees so they belong naturally to a small garden."
    },
    note: {
      zh: "源自中國古典園林造景（《園冶》），在日本枯山水與寺院庭園中亦臻至化境。",
      en: "Shared East Asian garden craft (Chinese jièjǐng), famously applied in Kyoto temples."
    },
    query: "\"shakkei\" 借景 borrowed scenery garden"
  },
  {
    id: "karesansui",
    term: "Karesansui",
    script: "枯山水",
    pron: "ka-re-san-sui",
    origin: { zh: "日文", en: "Japanese" },
    tag: "solitude",
    meaning: {
      zh: "不用一滴水，僅以白砂、紋理與青苔岩石，凝練出島嶼、海浪與時間的庭園。",
      en: "Dry landscape garden—raked white gravel and weathered stones evoking rivers, islands, and sea."
    },
    note: {
      zh: "室町時代隨禪宗盛行，如京都龍安寺石庭便留給觀者無盡空白。",
      en: "Zen rock garden tradition distilled in masterpieces like Kyoto’s Ryōan-ji."
    },
    query: "\"karesansui\" 枯山水 Zen garden"
  },
  {
    id: "roji",
    term: "Roji",
    script: "露地",
    pron: "ro-ji",
    origin: { zh: "日文", en: "Japanese" },
    tag: "solitude",
    meaning: {
      zh: "通往茶室前的那條素樸石徑小院，讓人一步步褪去塵囂、沉澱心緒。",
      en: "The mossy stepping-stone path leading to a teahouse—a quiet threshold shedding outside noise."
    },
    note: {
      zh: "又名茶庭，常設有石燈籠、洗手缽（蹲踞），本身已是茶事的序章。",
      en: "Literally “dewy ground,” the mossy prelude garden before a Japanese teahouse."
    },
    query: "\"roji\" 露地 tea garden"
  },
  {
    id: "chashitsu",
    term: "Chashitsu",
    script: "茶室",
    pron: "cha-shi-tsu",
    origin: { zh: "日文", en: "Japanese" },
    tag: "solitude",
    meaning: {
      zh: "刻意築得極小、極暗、只開一扇矮門的茶空間，令所有來客皆須低頭並肩而坐。",
      en: "A modest tea room—low entrance, muted light, and natural timber inviting quiet equality."
    },
    note: {
      zh: "千利休確立的「草庵茶室」常僅四疊半甚至二疊大小，去盡繁飾。",
      en: "Minimalist teahouse tradition perfected by Sen no Rikyū in the 16th century."
    },
    query: "\"chashitsu\" 茶室 Sen no Rikyu"
  },
  {
    id: "tokonoma",
    term: "Tokonoma",
    script: "床の間",
    pron: "to-ko-no-ma",
    origin: { zh: "日文", en: "Japanese" },
    tag: "craft",
    meaning: {
      zh: "和室一角略高於榻榻米的凹龕，只掛一幅當季掛軸、插一枝應時野花。",
      en: "A raised alcove inside a traditional room displaying one seasonal scroll and a modest flower."
    },
    note: {
      zh: "全室的視覺焦點與季節時鐘，講究留白與少即是多。",
      en: "Focus of contemplation in tatami rooms, kept deliberately uncluttered."
    },
    query: "\"tokonoma\" 床の間 Japanese alcove"
  },
  {
    id: "shoji",
    term: "Shōji",
    script: "障子",
    pron: "sho-o-ji",
    origin: { zh: "日文", en: "Japanese" },
    tag: "light",
    meaning: {
      zh: "細木格糊上透光和紙的拉門，把刺眼日光篩成溫柔均勻的室內薄霧。",
      en: "Sliding translucent paper screens that soften harsh daylight into an even, glowing haze."
    },
    note: {
      zh: "能透過紙面看見庭院竹影晃動，是光影美學與木工細活的結合。",
      en: "Cedar-lattice panels faced with washi paper, prized for diffused interior light."
    },
    query: "\"shoji\" 障子 paper screen"
  },
  {
    id: "fusuma",
    term: "Fusuma",
    script: "襖",
    pron: "fu-su-ma",
    origin: { zh: "日文", en: "Japanese" },
    tag: "craft",
    meaning: {
      zh: "不透光的雙面厚紙拉門，常以淡墨山水或金箔素色分隔房間與留存靜謐。",
      en: "Opaque sliding room dividers often painted with subtle landscapes or quiet mineral washes."
    },
    note: {
      zh: "可靈活拆卸以打通空間，讓傳統家屋隨季節與聚會自由呼吸。",
      en: "Removable interior panels that let Japanese homes adapt fluidly to gatherings."
    },
    query: "\"fusuma\" 襖 sliding door"
  },
  {
    id: "noren",
    term: "Noren",
    script: "暖簾",
    pron: "no-ren",
    origin: { zh: "日文", en: "Japanese" },
    tag: "gathering",
    meaning: {
      zh: "懸掛在店舖門口的開衩布簾，掀簾而入的動作就像跨進另一段日常時光。",
      en: "Split fabric door curtains hung at shops and homes—parted gently as you step inside."
    },
    note: {
      zh: "同時遮陽、透風、宣示「營業中」，成為日本街景最親切的視覺符號。",
      en: "Traditional shop curtain whose hanging quietly signals a place is open."
    },
    query: "\"noren\" 暖簾 Japanese curtain"
  },
  {
    id: "sudare",
    term: "Sudare",
    script: "簾",
    pron: "su-da-re",
    origin: { zh: "日文", en: "Japanese" },
    tag: "light",
    meaning: {
      zh: "細竹絲編成的夏日捲簾，擋去熱辣西曬卻保留涼風與搖曳的光影條紋。",
      en: "Woven bamboo blinds—filtering glaring summer sun while letting cool breezes drift through."
    },
    note: {
      zh: "從室內向外可窺見街景，從外卻難以直視，保有古典遮掩美學。",
      en: "Classic seasonal blind crafted from split bamboo or reed."
    },
    query: "\"sudare\" 簾 bamboo screen"
  },
  {
    id: "suikinkutsu",
    term: "Suikinkutsu",
    script: "水琴窟",
    pron: "sui-kin-ku-tsu",
    origin: { zh: "日文", en: "Japanese" },
    tag: "solitude",
    meaning: {
      zh: "埋在庭園洗手缽下的倒置陶甕，水滴落入空甕時發出宛如古琴的清脆餘音。",
      en: "Buried ceramic jar beneath garden drainage gravel that turns falling water drops into harp-like chimes."
    },
    note: {
      zh: "江戶時代庭園巧思，把看不見的地下暗聲化作最迷人的聽覺驚喜。",
      en: "Ingenious Edo-era garden sound ornament whose water drops resonate underground."
    },
    query: "\"suikinkutsu\" 水琴窟 water harp"
  },
  {
    id: "shishiodoshi",
    term: "Shishi-odoshi",
    script: "鹿威し",
    pron: "shi-shi-o-do-shi",
    origin: { zh: "日文", en: "Japanese" },
    tag: "solitude",
    meaning: {
      zh: "積水傾倒的竹筒敲擊岩石，發出清脆一聲「叩」，反而襯出整座庭院有多靜。",
      en: "A pivoted bamboo tube that fills, tips, and knocks cleanly against stone—deepening surrounding silence."
    },
    note: {
      zh: "原為驚走山豬與鹿的農具，後轉化為日本庭園裡極具節奏感的聲景。",
      en: "Originally a farm deterrent; now a meditative rhythmic marker of quiet gardens."
    },
    query: "\"shishi-odoshi\" 鹿威し bamboo fountain"
  },
  {
    id: "tsukubai",
    term: "Tsukubai",
    script: "蹲踞",
    pron: "tsu-ku-ba-i",
    origin: { zh: "日文", en: "Japanese" },
    tag: "craft",
    meaning: {
      zh: "茶庭裡特意放低的石製洗手缽，迫使來客微微蹲下掬水，平靜而謙遜地入席。",
      en: "Low stone water basin placed in a tea garden so guests crouch humbly to rinse hands before tea."
    },
    note: {
      zh: "源自動詞「つくばう」（蹲伏），象徵茶室裡無分貴賤的平靜禮儀。",
      en: "From tsukubau (“to crouch”), setting a tone of quiet humility before entering the teahouse."
    },
    query: "\"tsukubai\" 蹲踞 stone basin"
  },
  {
    id: "maki-e",
    term: "Maki-e",
    script: "蒔絵",
    pron: "ma-ki-e",
    origin: { zh: "日文", en: "Japanese" },
    tag: "craft",
    meaning: {
      zh: "在尚未乾透的漆面上輕撒金銀細粉，讓圖案在幽暗器表上浮出溫潤微光。",
      en: "Traditional lacquerware technique of sprinkling gold or silver powder onto wet urushi motifs."
    },
    note: {
      zh: "平安時代成熟至今，「蒔」即撒播，講究柔和內斂而非刺眼炫耀。",
      en: "From maki (“sprinkled”) and e (“picture”), perfected during the Heian era."
    },
    query: "\"maki-e\" 蒔絵 Japanese lacquer"
  },
  {
    id: "boro",
    term: "Boro",
    script: "ぼろ",
    pron: "bo-ro",
    origin: { zh: "日文", en: "Japanese" },
    tag: "memory",
    meaning: {
      zh: "經世代反覆補綴的麻布與藍染舊衣，每一道縫線都記得曾經惜物的日子。",
      en: "Patchworked, repeatedly mended indigo textiles stitched across generations to last."
    },
    note: {
      zh: "原為東北農漁民禦寒省布的日常智慧，今日視為極具生命感的織品美學。",
      en: "Historically frugal rural textiles now admired for their layered human history."
    },
    query: "\"boro\" ぼろ Japanese mended textile"
  },
  {
    id: "sashiko",
    term: "Sashiko",
    script: "刺し子",
    pron: "sa-shi-ko",
    origin: { zh: "日文", en: "Japanese" },
    tag: "craft",
    meaning: {
      zh: "以白棉線在深藍布料上縫出規律幾何針腳，既加固保暖，也縫出靜謐秩序。",
      en: "Reinforcing running-stitch embroidery—usually white cotton thread across indigo cloth."
    },
    note: {
      zh: "「刺し」意為穿刺縫補，原用於強化工作服與防寒，後衍生出千種紋樣。",
      en: "Practical rural stitching tradition known for crisp geometric patterns."
    },
    query: "\"sashiko\" 刺し子 Japanese stitching"
  },
  {
    id: "shibori",
    term: "Shibori",
    script: "絞り",
    pron: "shi-bo-ri",
    origin: { zh: "日文", en: "Japanese" },
    tag: "craft",
    meaning: {
      zh: "將布料紮綁、摺疊或縫攏後浸入藍染缸，展開後留下無法複製的水紋暈染。",
      en: "Resist-dyeing by binding, folding, or stitching cloth so indigo leaves organic ripples."
    },
    note: {
      zh: "與紮染相通，名古屋有松絞り等地承襲數百年手工技法。",
      en: "Manual resist-dyeing craft where every knot resists the dye slightly differently."
    },
    query: "\"shibori\" 絞り Japanese dyeing"
  },
  {
    id: "mingei",
    term: "Mingei",
    script: "民藝",
    pron: "min-gei",
    origin: { zh: "日文", en: "Japanese" },
    tag: "craft",
    meaning: {
      zh: "由無名匠人為日常生活所造的素樸器物：不求昂貴珍稀，卻在長久使用中愈見親切。",
      en: "“Folk craft”—humble, unsigned everyday objects valued for honest utility and quiet beauty."
    },
    note: {
      zh: "思想家柳宗悅於 1920 年代提倡的「民衆的工芸」美學運動。",
      en: "Coined by Yanagi Sōetsu in the 1920s to honor functional work by anonymous makers."
    },
    query: "\"mingei\" 民藝 Yanagi Soetsu"
  },
  {
    id: "washi",
    term: "Washi",
    script: "和紙",
    pron: "wa-shi",
    origin: { zh: "日文", en: "Japanese" },
    tag: "craft",
    meaning: {
      zh: "以楮樹皮等長纖維手工抄成的紙張，輕韌透光，經歷百年依舊柔和不脆裂。",
      en: "Hand-laid paper made from long bast fibers like kozo—softly translucent and remarkably enduring."
    },
    note: {
      zh: "聯合國教科文組織無形文化遺產，兼具溫潤手感與長久保存性。",
      en: "Crafted from mulberry, mitsumata, or gampi fibers; prized for strength and warm glow."
    },
    query: "\"washi\" 和紙 Japanese paper craft"
  },
  {
    id: "raku",
    term: "Raku",
    script: "楽焼",
    pron: "ra-ku-ya-ki",
    origin: { zh: "日文", en: "Japanese" },
    tag: "craft",
    meaning: {
      zh: "不拉坯、純用手捏成形再低溫快速出窯的茶碗，每一道不對稱都順應掌心弧度。",
      en: "Hand-built, low-fired tea bowls pulled glowing from the kiln—each shaped to cradle the palms."
    },
    note: {
      zh: "桃山時代由長次郎依千利休審美創製，刻意保留純粹安靜的形體。",
      en: "Developed by Chōjirō under Sen no Rikyū’s guidance for quiet wabi tea."
    },
    query: "\"raku-yaki\" 楽焼 Chojiro tea bowl"
  },
  {
    id: "furoshiki",
    term: "Furoshiki",
    script: "風呂敷",
    pron: "fu-ro-shi-ki",
    origin: { zh: "日文", en: "Japanese" },
    tag: "craft",
    meaning: {
      zh: "一方單純的布巾，卻能隨禮物、書本或便當自由摺疊包紮，無需多餘提袋。",
      en: "A versatile square wrapping cloth folded gracefully around books, lunches, or gifts."
    },
    note: {
      zh: "名源室町時代澡堂（風呂）用於鋪地包裹衣物的布巾。",
      en: "Named from bathhouses (furo), where cloths held folded garments cleanly."
    },
    query: "\"furoshiki\" 風呂敷 Japanese wrapping cloth"
  },
  {
    id: "furin",
    term: "Fūrin",
    script: "風鈴",
    pron: "fuu-rin",
    origin: { zh: "日文", en: "Japanese" },
    tag: "light",
    meaning: {
      zh: "掛在屋簷下的玻璃或鐵製小鈴，微風一過便輕響一聲，聽見彷彿氣溫也降了兩度。",
      en: "Small wind chime hung beneath summer eaves—its crisp ring offering cool relief by ear."
    },
    note: {
      zh: "江戶時代起流行於庶民人家，是將無形涼風化作聲音的夏日常景。",
      en: "Delicate glass or cast-iron chime turning unseen breezes into audible coolness."
    },
    query: "\"furin\" 風鈴 Japanese wind chime"
  },
  {
    id: "senkohanabi",
    term: "Senkō hanabi",
    script: "線香花火",
    pron: "sen-ko-o ha-na-bi",
    origin: { zh: "日文", en: "Japanese" },
    tag: "memory",
    meaning: {
      zh: "一根細紙捻線香煙火，從燃起火球、綻出松針火花到悄悄墜落，濃縮短短數十秒的四季。",
      en: "A delicate twisted-paper sparkler whose brief golden bursts flare quietly before dropping off."
    },
    note: {
      zh: "傳統將其四段變化比作花蕾、牡丹、松葉與散菊，是最安靜的夏日煙火。",
      en: "Traditional sparkler revered for its fleeting, contemplative four-stage flame."
    },
    query: "\"senko hanabi\" 線香花火 meaning"
  },
  {
    id: "shun",
    term: "Shun",
    script: "旬",
    pron: "shun",
    origin: { zh: "日文", en: "Japanese" },
    tag: "warmth",
    meaning: {
      zh: "食材味道、香氣與養分剛好來到一年最高峰的那短短十餘天。",
      en: "The brief seasonal window when an ingredient—fish, fruit, or leaf—reaches its finest peak."
    },
    note: {
      zh: "對比初出嘗鮮的「走りの味」（hashiri）與尾聲惜別的「名残の味」（nagori）。",
      en: "Complements hashiri (first harvest) and nagori (lingering final taste) in Japanese cuisine."
    },
    query: "\"shun\" 旬 Japanese seasonal food"
  },
  {
    id: "umami",
    term: "Umami",
    script: "旨味",
    pron: "u-ma-mi",
    origin: { zh: "日文", en: "Japanese" },
    tag: "warmth",
    meaning: {
      zh: "酸甜苦鹹之外第五種溫厚深沉的鮮味，像昆布與香菇高湯在舌底留下的圓潤餘韻。",
      en: "Savory depth—the fifth basic taste recognized in kelp broth, ripe tomatoes, and aged cheese."
    },
    note: {
      zh: "1908 年由東京帝大化學家池田菊苗命名並分離出麩胺酸。",
      en: "Identified and named by chemist Kikunae Ikeda in 1908 from kombu dashi."
    },
    query: "\"umami\" 旨味 Kikunae Ikeda"
  },
  {
    id: "dashi",
    term: "Dashi",
    script: "出汁",
    pron: "da-shi",
    origin: { zh: "日文", en: "Japanese" },
    tag: "warmth",
    meaning: {
      zh: "只以昆布、柴魚或乾香菇慢浸熬出的清透高湯，不喧賓奪主卻撐起整道菜的骨架。",
      en: "Clear foundational stock steeped quietly from kombu, bonito, or dried shiitake."
    },
    note: {
      zh: "講究以最少調味喚出食材本身氣息，是和食味的原點。",
      en: "Delicate foundational broth central to Japanese cooking’s restrained clarity."
    },
    query: "\"dashi\" 出汁 Japanese broth"
  },
  {
    id: "nagori",
    term: "Nagori",
    script: "名残",
    pron: "na-go-ri",
    origin: { zh: "日文", en: "Japanese" },
    tag: "memory",
    meaning: {
      zh: "盛夏已逝、花期將盡或客人剛離去後，仍停留在空氣與心頭的那一絲淡淡餘溫。",
      en: "The fading trace left behind after a season, guest, or fleeting joy departs."
    },
    note: {
      zh: "原指潮退後留於沙灘的「波残り」（海浪殘痕），極富詩意。",
      en: "Literally “waves left behind” at low tide; denotes wistful, lingering aftertaste."
    },
    query: "\"nagori\" 名残 Japanese etymology"
  },
  {
    id: "irori",
    term: "Irori",
    script: "囲炉裏",
    pron: "i-ro-ri",
    origin: { zh: "日文", en: "Japanese" },
    tag: "gathering",
    meaning: {
      zh: "傳統古民家中央鑿地而築的方形火坑，燒著炭火溫著鐵壺，也聚攏一家人的夜晚。",
      en: "Sunken square hearth in the center of old farmhouses where charcoal warms both tea and company."
    },
    note: {
      zh: "煙霧同時燻黑樑木、驅趕蟲蛀，讓房屋本身越老越結實。",
      en: "Traditional hearth providing warmth, light, cooking heat, and timber preservation."
    },
    query: "\"irori\" 囲炉裏 Japanese hearth"
  },
  {
    id: "kotatsu",
    term: "Kotatsu",
    script: "炬燵",
    pron: "ko-ta-tsu",
    origin: { zh: "日文", en: "Japanese" },
    tag: "warmth",
    meaning: {
      zh: "矮桌底下裝著暖爐、再蓋上厚棉被，讓寒冬裡的腳尖與對話都不想離開。",
      en: "A low table draped with a heavy quilt over a warm heater—winter’s quiet magnet."
    },
    note: {
      zh: "演化自室町時代的「置き炉」，成為現代日本冬日最親切的家居風景。",
      en: "Modern descendant of the sunken hearth, cherished for slow winter evenings."
    },
    query: "\"kotatsu\" 炬燵 Japanese heated table"
  },
  {
    id: "kigo",
    term: "Kigo",
    script: "季語",
    pron: "ki-go",
    origin: { zh: "日文", en: "Japanese" },
    tag: "memory",
    meaning: {
      zh: "俳句裡凝縮一整個季節光線、氣味與體感的關鍵詞，如「春雨」「夏雲」「冬銀河」。",
      en: "A seasonal anchor word in haiku that folds an entire season’s weather and mood into two syllables."
    },
    note: {
      zh: "透過《歳時記》（saijiki）整理傳承，使十七音也能展開遼闊時間感。",
      en: "Cataloged in saijiki almanacs to summon vivid seasonal context inside brief verse."
    },
    query: "\"kigo\" 季語 haiku seasonal word"
  },
  {
    id: "saijiki",
    term: "Saijiki",
    script: "歳時記",
    pron: "sai-ji-ki",
    origin: { zh: "日文", en: "Japanese" },
    tag: "memory",
    meaning: {
      zh: "按春夏秋冬與新年分類編纂的季語辭典，本身就像一本可翻讀一整年的時間風景冊。",
      en: "A poetic almanac indexing seasonal words, weather, and folklore across the turning year."
    },
    note: {
      zh: "既供俳人查索靈感，也是觀察自然細微變化的文化指南。",
      en: "Reference compendium of seasonal words (kigo) arranged from New Year through winter."
    },
    query: "\"saijiki\" 歳時記 haiku almanac"
  },
  {
    id: "kireji",
    term: "Kireji",
    script: "切れ字",
    pron: "ki-re-ji",
    origin: { zh: "日文", en: "Japanese" },
    tag: "solitude",
    meaning: {
      zh: "俳句裡的「切字」（如「や」「かな」），像樂句中的休止符，留出讓餘韻共振的停頓。",
      en: "“Cutting word”—a brief particle in haiku acting as a musical pause between two images."
    },
    note: {
      zh: "讓前後意象不相黏著，反而碰撞出留白與思考空間。",
      en: "Punctuating syllable (such as ya or kana) creating quiet resonance in haiku."
    },
    query: "\"kireji\" 切れ字 haiku cutting word"
  },
  {
    id: "utamakura",
    term: "Utamakura",
    script: "歌枕",
    pron: "u-ta-ma-ku-ra",
    origin: { zh: "日文", en: "Japanese" },
    tag: "wander",
    meaning: {
      zh: "在古詩中被反覆吟詠的地名（如吉野、須磨、松島），一提起名字就浮現千年畫面。",
      en: "Poetic place-names steeped in centuries of verse, evoking a whole mood before you visit."
    },
    note: {
      zh: "松尾芭蕉走寫《奧之細道》便是為了親眼造訪這些詩歌裡的枕邊名勝。",
      en: "Lit. “poem-pillow”; traditional places charged with layered literary memory."
    },
    query: "\"utamakura\" 歌枕 Japanese poetry"
  },
  {
    id: "kacho-fugetsu",
    term: "Kachōfūgetsu",
    script: "花鳥風月",
    pron: "ka-cho-o fuu-ge-tsu",
    origin: { zh: "日文", en: "Japanese" },
    tag: "nature",
    meaning: {
      zh: "花、鳥、風、月——用四個字道盡欣賞自然美與感知歲月流轉的傳統雅趣。",
      en: "“Flowers, birds, wind, and moon”—the classical shorthand for savoring nature’s fleeting grace."
    },
    note: {
      zh: "原指自然景物，後亦用以指代透過賞自然而學會理解自身的審美態度。",
      en: "Classic four-character aesthetic phrase celebrating seasonal beauty and reflection."
    },
    query: "\"kachofugetsu\" 花鳥風月 meaning"
  },
  {
    id: "komichi",
    term: "Komichi",
    script: "小径",
    pron: "ko-mi-chi",
    origin: { zh: "日文", en: "Japanese" },
    tag: "wander",
    meaning: {
      zh: "隱在樹蔭或町屋轉角、僅容兩人擦肩而過的窄小步道，總讓人想放慢腳步探看。",
      en: "A quiet narrow lane or woodland footpath inviting an unhurried turn off the main road."
    },
    note: {
      zh: "「小」與「径」並置，帶有私密、步行可親近的尺度感。",
      en: "Conveys an intimate, human-scaled path distinct from broad streets (ōdōri)."
    },
    query: "\"komichi\" 小径 Japanese path"
  },
  {
    id: "amado",
    term: "Amado",
    script: "雨戸",
    pron: "a-ma-do",
    origin: { zh: "日文", en: "Japanese" },
    tag: "warmth",
    meaning: {
      zh: "颱風或夜深時拉上的厚實木製雨窗，一聲聲「喀啦」關緊，像為家屋道一聲晚安。",
      en: "Sliding wooden storm shutters pulled shut along the veranda edge at dusk or before storms."
    },
    note: {
      zh: "白天收納於「戸袋」，夜晚展開則將屋內包進安穩黑夜。",
      en: "Traditional exterior shutters stowed in a side box (tobukuro) by day."
    },
    query: "\"amado\" 雨戸 Japanese storm shutter"
  },
  {
    id: "kura",
    term: "Kura",
    script: "蔵",
    pron: "ku-ra",
    origin: { zh: "日文", en: "Japanese" },
    tag: "craft",
    meaning: {
      zh: "厚重白灰泥砌成的防火土藏倉庫，靜靜守住家族器物、書籍與釀造時間。",
      en: "Thick-walled plaster storehouse guarding treasured goods, archives, or aging miso and sake."
    },
    note: {
      zh: "漆喰（白灰泥）外牆與小窗具有極佳調溫防潮能力。",
      en: "Traditional earthen storehouse prized for thermal stability and quiet permanence."
    },
    query: "\"kura\" 蔵 Japanese storehouse"
  },
  {
    id: "tatami",
    term: "Tatami",
    script: "畳",
    pron: "ta-ta-mi",
    origin: { zh: "日文", en: "Japanese" },
    tag: "warmth",
    meaning: {
      zh: "燈心草編織的地板席，赤腳踩上去微涼帶彈性，新鋪時整間屋子都溢滿清草香。",
      en: "Woven rush-grass floor mats—springy underfoot and softly fragrant of dried meadow grass."
    },
    note: {
      zh: "「畳」原意為摺疊，古代只是可收折的座席，後成為空間尺度單位。",
      en: "From tatamu (“to fold”); sets both tactile calm and room proportions."
    },
    query: "\"tatami\" 畳 rush mat history"
  },
  {
    id: "ranma",
    term: "Ranma",
    script: "欄間",
    pron: "ran-ma",
    origin: { zh: "日文", en: "Japanese" },
    tag: "light",
    meaning: {
      zh: "隔開和室拉門上方的雕花透氣木格，讓暖空氣與柔光得以安靜流通於相鄰房間。",
      en: "Openwork carved transom set above sliding doors to share gentle light and air between rooms."
    },
    note: {
      zh: "兼顧隱私與通風，細膩透雕常表現松竹、波浪或幾何格紋。",
      en: "Architectural transom panel balancing spatial separation with airflow."
    },
    query: "\"ranma\" 欄間 Japanese transom"
  },
  {
    id: "koke",
    term: "Koke",
    script: "苔",
    pron: "ko-ke",
    origin: { zh: "日文", en: "Japanese" },
    tag: "memory",
    meaning: {
      zh: "濕潤陰影裡悄悄鋪滿石燈與老樹根的厚絨青苔，是最安靜的歲月證據。",
      en: "Velvety garden moss gathering slowly across shaded stone—quiet proof of unhurried years."
    },
    note: {
      zh: "京都西芳寺（苔寺）等多座古寺皆以百種青苔見證時間厚度。",
      en: "Revered in Japanese aesthetics for soft green patience and patina."
    },
    query: "\"koke\" 苔 moss garden Japan"
  },
  {
    id: "sakurairo",
    term: "Sakurairo",
    script: "桜色",
    pron: "sa-ku-ra-i-ro",
    origin: { zh: "日文", en: "Japanese" },
    tag: "light",
    meaning: {
      zh: "淡得幾乎透明、在白光裡帶一絲微紅的櫻花色，是日本傳統色票裡最輕柔的春。",
      en: "The near-white blush of cherry petals—barely tinted pink, held lightly against pale skies."
    },
    note: {
      zh: "日本傳統色名之一，古書中亦以此稱呼極淡柔和的紅。",
      en: "Traditional Japanese color name denoting the palest possible blush of pink."
    },
    query: "\"桜色\" sakurairo traditional color"
  },
  {
    id: "asagi",
    term: "Asagiiro",
    script: "浅葱色",
    pron: "a-sa-gi-i-ro",
    origin: { zh: "日文", en: "Japanese" },
    tag: "light",
    meaning: {
      zh: "像清晨嫩蔥尖一般微帶綠調的淺藍，既澄澈清爽，也帶江戶時代的俐落感。",
      en: "A clear pale blue-green likened to young spring onion shoots—fresh and unmistakably crisp."
    },
    note: {
      zh: "江戶時代「新選組」羽織即因這抹澄藍廣為人知。",
      en: "Traditional color name literally meaning “pale green-onion hue.”"
    },
    query: "\"浅葱色\" asagiiro traditional color"
  },
  {
    id: "aiiro",
    term: "Aiiro",
    script: "藍色",
    pron: "ai-i-ro",
    origin: { zh: "日文", en: "Japanese" },
    tag: "craft",
    meaning: {
      zh: "歷經十數次天然蓼藍反覆浸染的深沉靛藍，愈洗愈顯溫潤清透。",
      en: "Deep natural indigo built up through repeated dips in fermented dye vats—fading gracefully."
    },
    note: {
      zh: "明治時期來日外籍學者甚至將這抹無所不在的深藍稱為「Japan Blue」。",
      en: "Fermented plant indigo famously nicknamed “Japan Blue” by visiting scholars."
    },
    query: "\"藍色\" aiiro Japan Blue indigo"
  },
  {
    id: "akaneiro",
    term: "Akaneiro",
    script: "茜色",
    pron: "a-ka-ne-i-ro",
    origin: { zh: "日文", en: "Japanese" },
    tag: "light",
    meaning: {
      zh: "茜草根染出的沈穩深紅，正如黃昏將歇時最後一片染霞的西天。",
      en: "Madder-root crimson—the deep, quiet red of a western sky right after sunset."
    },
    note: {
      zh: "萬葉集已見詠唱「あかねさす」（映著茜光的晴日）。",
      en: "Ancient dye color attested in the Man’yōshū anthology for sunlit dawn and dusk."
    },
    query: "\"茜色\" akaneiro traditional color"
  },
  {
    id: "kuchibairo",
    term: "Kuchibairo",
    script: "朽葉色",
    pron: "ku-chi-ba-i-ro",
    origin: { zh: "日文", en: "Japanese" },
    tag: "memory",
    meaning: {
      zh: "秋末濕潤林地裡落葉層疊出的琥珀赭褐，連枯萎的顏色也留有溫柔名字。",
      en: "“Decaying-leaf hue”—the rich russet-ochre of fallen autumn leaves resting on damp earth."
    },
    note: {
      zh: "平安時代衣裝配色「襲の色目」極為偏愛這類沉靜過渡色。",
      en: "Classic Heian layered-robe color celebrating muted autumnal transition."
    },
    query: "\"朽葉色\" kuchibairo traditional color"
  },
  {
    id: "sorairo",
    term: "Sorairo",
    script: "空色",
    pron: "so-ra-i-ro",
    origin: { zh: "日文", en: "Japanese" },
    tag: "light",
    meaning: {
      zh: "沒有雲翳的晴朗初空藍，清淡而不刺眼，像抬頭深深吸氣時那一片開闊。",
      en: "Clear-sky blue—the light, open cerulean overhead on a calm cloudless afternoon."
    },
    note: {
      zh: "日本傳統色中最常用於描寫開闊心境的淺藍。",
      en: "Traditional color representing the pale blue of a tranquil daylight sky."
    },
    query: "\"空色\" sorairo traditional color"
  },
  {
    id: "sumiiro",
    term: "Sumiiro",
    script: "墨色",
    pron: "su-mi-i-ro",
    origin: { zh: "日文", en: "Japanese" },
    tag: "craft",
    meaning: {
      zh: "松煙與油煙研磨出的溫潤深灰黑，講究「墨分五色」的細膩層次而非死黑。",
      en: "Inkstone black—softly nuanced charcoal carrying subtle cool or warm depths across paper."
    },
    note: {
      zh: "傳統認為真正的墨色並不平坦，濃淡乾濕之間藏有豐富呼吸。",
      en: "Rich, softly modulated black central to calligraphy and monochrome wash painting."
    },
    query: "\"墨色\" sumiiro Japanese ink"
  },
  {
    id: "tsurubamiiro",
    term: "Tsurubamiiro",
    script: "橡色",
    pron: "tsu-ru-ba-mi-i-ro",
    origin: { zh: "日文", en: "Japanese" },
    tag: "nature",
    meaning: {
      zh: "以橡實殼煮汁染出的樸實茶灰，是古人穿在身上的靜謐山林色。",
      en: "Acorn-dyed muted taupe-brown, worn quietly in ancient Japan for humble everyday attire."
    },
    note: {
      zh: "《萬葉集》已記載此色，象徵不張揚、接地氣的自然色調。",
      en: "One of Japan’s earliest recorded plant-dyed earth colors."
    },
    query: "\"橡色\" tsurubamiiro traditional color"
  },
  {
    id: "kyusu",
    term: "Kyūsu",
    script: "急須",
    pron: "kyuu-su",
    origin: { zh: "日文", en: "Japanese" },
    tag: "craft",
    meaning: {
      zh: "側把設計的小巧陶製茶壺，只需輕轉手腕就能穩穩倒出最後一滴茶湯（「ゴールデンドロップ」）。",
      en: "A compact side-handled teapot shaped so a calm wrist tilt pours the final concentrated drop."
    },
    note: {
      zh: "常滑燒、萬古燒無釉陶壺因能吸附雜味，讓煎茶更顯甘潤。",
      en: "Side-handled clay teapot iconic to Japanese green tea brewing."
    },
    query: "\"kyusu\" 急須 Japanese teapot"
  },
  {
    id: "chawan",
    term: "Chawan",
    script: "茶碗",
    pron: "cha-wan",
    origin: { zh: "日文", en: "Japanese" },
    tag: "craft",
    meaning: {
      zh: "捧在雙手掌心的無把茶碗，借由指尖溫度與碗沿厚薄，直接感知一碗茶的季候。",
      en: "A handleless tea bowl meant to be cradled in both palms—tactile vessel of warmth and texture."
    },
    note: {
      zh: "茶道裡有冬用深筒碗保溫、夏用淺平碗散熱的體貼器物選擇。",
      en: "Shapes shift seasonally: deep bowls conserve winter heat, wide shallow bowls cool summer tea."
    },
    query: "\"chawan\" 茶碗 tea bowl"
  },
  {
    id: "tenugui",
    term: "Tenugui",
    script: "手拭い",
    pron: "te-nu-gu-i",
    origin: { zh: "日文", en: "Japanese" },
    tag: "craft",
    meaning: {
      zh: "兩端刻意不鎖邊的純棉長巾，為了洗後能最快曬乾，在舊時代是最聰明的日常布巾。",
      en: "Lightweight cotton hand towel intentionally left unhemmed at both ends so it dries swiftly."
    },
    note: {
      zh: "除了擦拭，也作包巾、頭巾、牆飾，邊角磨出須邊後反而更好用。",
      en: "Unhemmed cotton cloth combining practical hygiene with playful seasonal patterns."
    },
    query: "\"tenugui\" 手拭い Japanese towel"
  },
  {
    id: "wagashi",
    term: "Wagashi",
    script: "和菓子",
    pron: "wa-ga-shi",
    origin: { zh: "日文", en: "Japanese" },
    tag: "craft",
    meaning: {
      zh: "常稱為「五感藝術」的和風點心：以豆沙、寒天與米粉捏出當季雲色與花影，連名字都是一句短詩。",
      en: "Traditional Japanese confections shaped as seasonal miniature poems in bean paste and rice flour."
    },
    note: {
      zh: "其命名（「菓銘」）往往借自和歌與當週微細的氣候變化。",
      en: "Prized as “art of the five senses,” often carrying literary poetic names (kamei)."
    },
    query: "\"wagashi\" 和菓子 Japanese confectionery"
  },
  {
    id: "hatsuyume",
    term: "Hatsuyume",
    script: "初夢",
    pron: "ha-tsu-yu-me",
    origin: { zh: "日文", en: "Japanese" },
    tag: "memory",
    meaning: {
      zh: "新一年裡作的第一個夢，江戶以來流傳「一富士、二鷹、三茄子」的好兆頭。",
      en: "The first dream of the new year, traditionally watched for playful omens of good fortune."
    },
    note: {
      zh: "俗稱正月朔日夜或二日夜之夢，象徵帶著新鮮期待開啟一年。",
      en: "First new-year dream; auspicious folklore lists Fuji, a hawk, and an eggplant."
    },
    query: "\"hatsuyume\" 初夢 first dream"
  },
  {
    id: "hatsugori",
    term: "Hatsugōri",
    script: "初氷",
    pron: "ha-tsu-go-o-ri",
    origin: { zh: "日文", en: "Japanese" },
    tag: "nature",
    meaning: {
      zh: "那個冬天第一次在水盆或屋簷下見到的薄脆初冰，讓人忽然聽見季節轉冷的腳步。",
      en: "The season’s very first sheet of thin morning ice glazing a garden basin or puddle."
    },
    note: {
      zh: "與初雪（hatsuyuki）、初霜（hatsushimo）、初嵐（hatsuarashi）同屬「初」系列季語。",
      en: "Part of Japan’s poetic “first-of-season” (hatsu-) weather vocabulary."
    },
    query: "\"初氷\" hatsugori Japanese winter word"
  },
  {
    id: "hatsushimo",
    term: "Hatsushimo",
    script: "初霜",
    pron: "ha-tsu-shi-mo",
    origin: { zh: "日文", en: "Japanese" },
    tag: "nature",
    meaning: {
      zh: "秋末冬初某個安靜早晨，第一次在屋瓦與枯草上看見的那一層微白薄霜。",
      en: "The very first frost of the coming winter, tracing silent edges along dry grass at dawn."
    },
    note: {
      zh: "在日本古典詩中常象徵悄然而至的寒意與歲月痕跡。",
      en: "Classic seasonal milestone marking the quiet threshold into frosty mornings."
    },
    query: "\"初霜\" hatsushimo first frost"
  },
  {
    id: "hatsuyuki",
    term: "Hatsuyuki",
    script: "初雪",
    pron: "ha-tsu-yu-ki",
    origin: { zh: "日文", en: "Japanese" },
    tag: "light",
    meaning: {
      zh: "那一冬落下的第一場雪，不論多薄多短暫，總讓整條街的人同時停下來抬頭。",
      en: "The first snowfall of winter—however light or brief, turning an ordinary morning quiet."
    },
    note: {
      zh: "《源氏物語》中也有以初雪映照心緒的知名篇章。",
      en: "Celebrated across Japanese literature and modern weather announcements alike."
    },
    query: "\"hatsuyuki\" 初雪 first snow Japan"
  },
  {
    id: "hashiri",
    term: "Hashiri",
    script: "走り",
    pron: "ha-shi-ri",
    origin: { zh: "日文", en: "Japanese" },
    tag: "warmth",
    meaning: {
      zh: "時令剛揭幕時最先上市的第一批嫩筍、新茶或鮮魚，嚐一口就搶先遇見下個季節。",
      en: "The very first harvest or catch of a coming season, prized for its crisp sense of anticipation."
    },
    note: {
      zh: "日本食文化「走り・旬・名残」三階段之首。",
      en: "Opens the culinary trio of hashiri (first), shun (peak), and nagori (lingering)."
    },
    query: "\"走り\" hashiri Japanese food season"
  },
  {
    id: "yuzuyu",
    term: "Yuzuyu",
    script: "柚子湯",
    pron: "yu-zu-yu",
    origin: { zh: "日文", en: "Japanese" },
    tag: "warmth",
    meaning: {
      zh: "冬至夜晚把整顆金黃柚子投入熱水池，讓微辛柑橘香氣包圍寒冬裡疲倦的雙肩。",
      en: "A steaming solstice bath scented with floating golden yuzu citrus against the longest night."
    },
    note: {
      zh: "源自江戶時代錢湯習俗，「柚子」（yuzu）諧音「融通」，冬至諧音「湯治」。",
      en: "Edo-era solstice custom playing on yuzu (“flexibility”) and tōji (“hot-spring cure”)."
    },
    query: "\"yuzuyu\" 柚子湯 winter solstice bath"
  },
  {
    id: "o-suso-wake",
    term: "Osusowake",
    script: "お裾分け",
    pron: "o-su-so-wa-ke",
    origin: { zh: "日文", en: "Japanese" },
    tag: "gathering",
    meaning: {
      zh: "把收到的好水果、剛烤好的點心或旅行伴手禮，毫無壓力地分一點給鄰居或好友。",
      en: "Sharing a modest portion of something abundant or gifted with neighbors and friends."
    },
    note: {
      zh: "字面指「分享衣服下擺」，象徵福氣與心意自然流動而不計回報。",
      en: "Literally “sharing the hem of one’s robe”—casual, warm everyday generosity."
    },
    query: "\"osusowake\" お裾分け Japanese meaning"
  },
  {
    id: "o-sekkai",
    term: "Osekkai",
    script: "お節介",
    pron: "o-se-kkai",
    origin: { zh: "日文", en: "Japanese" },
    tag: "gathering",
    meaning: {
      zh: "明明不是自己分內事，卻忍不住多操一份心、悄悄替你添一碗湯或遞把傘的熱心。",
      en: "Friendly meddling—stepping slightly past polite distance out of genuine, bustling care."
    },
    note: {
      zh: "視分寸而定，有時讓人哭笑不得，有時卻成了陌生人裡最暖的一刻。",
      en: "Can mean nosiness or affectionate neighborhood care depending on how gently it is offered."
    },
    query: "\"osekkai\" お節介 Japanese meaning"
  },
  {
    id: "mottainai",
    term: "Mottainai",
    script: "勿体ない",
    pron: "mo-ttai-nai",
    origin: { zh: "日文", en: "Japanese" },
    tag: "craft",
    meaning: {
      zh: "看見尚能使用的好物件、剩食或光陰被白白浪費時，心裡浮起的那股惜物不捨。",
      en: "Quiet regret at letting something useful, handcrafted, or alive go carelessly to waste."
    },
    note: {
      zh: "源自佛教用語「勿体」（事物原本的價值與尊嚴），提醒人們珍視萬物來處。",
      en: "Rooted in Buddhist reverence for the intrinsic worth and labor inside every object."
    },
    query: "\"mottainai\" 勿体ない etymology"
  },
  {
    id: "ganbaru",
    term: "Ganbaru",
    script: "頑張る",
    pron: "gan-ba-ru",
    origin: { zh: "日文", en: "Japanese" },
    tag: "warmth",
    meaning: {
      zh: "不張揚喊口號，而是在眼前的困難裡再多撐一會兒、盡自己此刻所能地做完。",
      en: "To persist steadily with quiet effort—holding one’s ground through a demanding stretch."
    },
    note: {
      zh: "原義為「守住自己的位置」；現代使用亦常帶溫柔勉勵之意。",
      en: "Literally rooted in “holding one’s post” steadily until the task is seen through."
    },
    query: "\"ganbaru\" 頑張る Japanese meaning"
  },
  {
    id: "otukaresama",
    term: "Otsukaresama",
    script: "お疲れ様",
    pron: "o-tsu-ka-re-sa-ma",
    origin: { zh: "日文", en: "Japanese" },
    tag: "gathering",
    meaning: {
      zh: "一天工作結束時彼此道一句「辛苦了」，承認對方的專注與疲憊，而不只問結果。",
      en: "A warm acknowledgment of someone’s effort and fatigue at the end of shared work."
    },
    note: {
      zh: "直譯「尊貴的疲憊」，是日本語裡最溫柔也難以直譯的日常問候之一。",
      en: "Literally “honorable tiredness”—honoring effort itself rather than only outcomes."
    },
    query: "\"otsukaresama\" お疲れ様 meaning"
  },
  {
    id: "itadakimasu",
    term: "Itadakimasu",
    script: "いただきます",
    pron: "i-ta-da-ki-ma-su",
    origin: { zh: "日文", en: "Japanese" },
    tag: "warmth",
    meaning: {
      zh: "開動前合掌輕道「我領受了」，向食材的生命、農人、廚師與眼前這一餐道謝。",
      en: "“I humbly receive”—spoken quietly before meals to thank ingredients, growers, and cooks."
    },
    note: {
      zh: "「頂く」原為高舉過頭恭敬接下，把吃一頓飯轉化為短暫而清醒的感恩。",
      en: "From itadaku (to receive above the brow), framing every meal with quiet gratitude."
    },
    query: "\"itadakimasu\" いただきます etymology"
  },
  {
    id: "gochisousama",
    term: "Gochisōsama",
    script: "ご馳走様",
    pron: "go-chi-so-o-sa-ma",
    origin: { zh: "日文", en: "Japanese" },
    tag: "warmth",
    meaning: {
      zh: "飯後感謝「謝謝這頓款待」；「馳走」本義是為了備齊食材與款待而四處奔跑。",
      en: "“Thank you for the feast”—literally honoring the running about (chisō) required to prepare it."
    },
    note: {
      zh: "漢字「馳」（奔馳）與「走」（奔跑），保留了早期採辦與下廚的用心。",
      en: "Chisō refers historically to rushing about on foot or horse to gather fine ingredients."
    },
    query: "\"gochisosama\" ご馳走様 etymology"
  },
  {
    id: "yuyake",
    term: "Yūyake",
    script: "夕焼け",
    pron: "yuu-ya-ke",
    origin: { zh: "日文", en: "Japanese" },
    tag: "light",
    meaning: {
      zh: "日落前整片西天像被淡淡火光烘烤成橘金與粉紫，是放學回家路上最難忘的天空。",
      en: "Sunset sky lit deep tangerine and violet—the unforgettable glow of the walk home at dusk."
    },
    note: {
      zh: "與日出時的「朝焼け」（asayake）相對，日本童謠《夕焼小焼》傳唱百年。",
      en: "Immortalized in the beloved children’s song Yūyake Koyake."
    },
    query: "\"yuyake\" 夕焼け sunset Japanese"
  },
  {
    id: "asayake",
    term: "Asayake",
    script: "朝焼け",
    pron: "a-sa-ya-ke",
    origin: { zh: "日文", en: "Japanese" },
    tag: "light",
    meaning: {
      zh: "日出前雲底悄悄燃起的琥珀與淡金，比黃昏多了一分乾淨清爽的重新開始。",
      en: "Morning afterglow—warm apricot and amber spreading softly across dawn clouds before sunrise."
    },
    note: {
      zh: "民間諺語常說「朝焼けは雨」（朝霞常伴隨水氣變天），提醒旅人帶傘。",
      en: "Paired in Japanese weather lore with the saying that glowing dawns hint at rain."
    },
    query: "\"asayake\" 朝焼け dawn glow"
  },
  {
    id: "kagero",
    term: "Kagerō",
    script: "陽炎",
    pron: "ka-ge-ro-o",
    origin: { zh: "日文", en: "Japanese" },
    tag: "light",
    meaning: {
      zh: "春日陽光烤熱沙地或鐵軌時，貼近地表無聲搖晃扭曲的透明熱浪光影。",
      en: "Spring heat haze shimmering gently above warm soil, asphalt, or quiet railway tracks."
    },
    note: {
      zh: "與「蜉蝣」讀音相同，古典詩詞常借其短暫漂浮感比喻光陰虛幻。",
      en: "Shares pronunciation with “mayfly,” reinforcing its poetic sense of fleeting shimmer."
    },
    query: "\"kagero\" 陽炎 heat haze Japanese"
  },
  {
    id: "fuyugare",
    term: "Fuyugare",
    script: "冬枯れ",
    pron: "fu-yu-ga-re",
    origin: { zh: "日文", en: "Japanese" },
    tag: "solitude",
    meaning: {
      zh: "嚴冬裡花草褪色乾枯、枝條裸露的蕭瑟風景，卻也正因為少物而顯得格外透亮。",
      en: "Winter’s bare, quiet dormancy—dry grasses and leafless silhouettes standing calm in clear air."
    },
    note: {
      zh: "亦隱喻景氣或書信稀少，在自然語境中自有侘寂之美。",
      en: "Winter kigo appreciating stark, uncluttered contours after foliage falls."
    },
    query: "\"冬枯れ\" fuyugare Japanese meaning"
  },
  {
    id: "yokaze",
    term: "Yokaze",
    script: "夜風",
    pron: "yo-ka-ze",
    origin: { zh: "日文", en: "Japanese" },
    tag: "solitude",
    meaning: {
      zh: "深夜拉開窗縫吹進來的那陣涼風，好像替滾燙的思緒輕輕掀開一扇換氣口。",
      en: "The cool night breeze slipping past a cracked window, loosening the quiet weight of the day."
    },
    note: {
      zh: "尤其指盛夏或初秋入夜後，吹拂陽台與皮膚的溫柔流動。",
      en: "Simple compound of yo (night) and kaze (wind) laden with late-evening calm."
    },
    query: "\"夜風\" yokaze Japanese meaning"
  },
  {
    id: "kawamo",
    term: "Kawamo",
    script: "川面",
    pron: "ka-wa-mo",
    origin: { zh: "日文", en: "Japanese" },
    tag: "light",
    meaning: {
      zh: "河水最表層隨風起皺、映碎雲影與燈光的流動鏡面。",
      en: "The living surface of a river—rippling skin where clouds, bridges, and lanterns shiver."
    },
    note: {
      zh: "不同於「川」（河流本身），「川面」專指光影停駐的那一層水面。",
      en: "Focuses specifically on the shimmering plane of the water rather than the river channel."
    },
    query: "\"川面\" kawamo Japanese meaning"
  },
  {
    id: "shimobashira",
    term: "Shimobashira",
    script: "霜柱",
    pron: "shi-mo-ba-shi-ra",
    origin: { zh: "日文", en: "Japanese" },
    tag: "nature",
    meaning: {
      zh: "嚴寒清晨由泥土水氣向上推擠凝成的一簇簇細小冰柱，踩下去清脆作響。",
      en: "Needle ice—delicate vertical columns of frozen moisture pushed up through dark winter soil."
    },
    note: {
      zh: "日本關東火山灰土質最常見，是許多人童年上學路上最愛的脆響。",
      en: "Delicate frost pillars common in Japan’s dark loam soils on crisp mornings."
    },
    query: "\"霜柱\" shimobashira needle ice"
  },
  {
    id: "liubai",
    term: "Liúbái",
    script: "留白",
    pron: "lyoh-buy",
    origin: { zh: "漢語美學", en: "Classical Chinese" },
    tag: "solitude",
    meaning: {
      zh: "刻意在畫幅、文章與對話裡留下空白，不急著說滿，讓餘韻自行生長。",
      en: "Intentional negative space in ink painting, prose, or conversation—leaving room for resonance."
    },
    note: {
      zh: "中國書畫核心技法，透過「無畫處」襯托「有畫處」的遠山與雲煙。",
      en: "Core principle of Chinese ink painting where unpainted silk acts as sky, mist, or water."
    },
    query: "\"留白\" liubai Chinese aesthetics meaning"
  },
  {
    id: "yijing",
    term: "Yìjìng",
    script: "意境",
    pron: "yee-jing",
    origin: { zh: "漢語美學", en: "Classical Chinese" },
    tag: "memory",
    meaning: {
      zh: "眼前真實景物與心底細微情感彼此交融後，浮現出的那一層言外空間。",
      en: "Poetic atmosphere born where outward scenery and inward feeling dissolve into one another."
    },
    note: {
      zh: "王國維《人間詞話》論「境界」與「意境」，是古典詩詞至高標準。",
      en: "Celebrated in classical poetics and Wang Guowei’s Renjian Cihua."
    },
    query: "\"意境\" yijing Chinese poetics meaning"
  },
  {
    id: "yuyun",
    term: "Yúyùn",
    script: "餘韻",
    pron: "yoo-yun",
    origin: { zh: "漢語美學", en: "Classical Chinese" },
    tag: "memory",
    meaning: {
      zh: "琴聲已停、茶已飲盡、詩已讀完，卻仍在靜默裡微微迴盪的尾音。",
      en: "Lingering overtone—the subtle echo that remains suspended after music, tea, or verse ends."
    },
    note: {
      zh: "原指音樂或詩歌的尾音，延伸形容一切耐人回味的節奏。",
      en: "Originally a musical and poetic resonance; extends to quiet aftertastes in daily life."
    },
    query: "\"餘韻\" yuyun Chinese aesthetics"
  },
  {
    id: "qiyun-shengdong",
    term: "Qìyùn shēngdòng",
    script: "氣韻生動",
    pron: "chee-yun shung-dohng",
    origin: { zh: "漢語美學", en: "Classical Chinese" },
    tag: "craft",
    meaning: {
      zh: "畫中一筆一墨不必極盡工細，卻彷彿有呼吸、風聲與生命在其中流動。",
      en: "Spirit resonance and vital movement—art that feels quietly alive beyond literal likeness."
    },
    note: {
      zh: "南齊謝赫《古畫品錄》「六法」之首，影響東亞繪畫千餘年。",
      en: "First of Xie He’s Six Principles of Chinese Painting (c. 500 CE)."
    },
    query: "\"氣韻生動\" Xie He six principles"
  },
  {
    id: "yeyi",
    term: "Yěyì",
    script: "野逸",
    pron: "yeh-yee",
    origin: { zh: "漢語美學", en: "Classical Chinese" },
    tag: "wander",
    meaning: {
      zh: "離開宮廷規矩與擁擠市集，帶著山林粗礫感與自在呼吸的疏朗氣質。",
      en: "Untamed, unhurried ease—preferring woodland quiet and honest roughness over court polish."
    },
    note: {
      zh: "唐宋畫論常以此讚頌不拘一格的隱逸畫家與草木筆觸。",
      en: "Classical painting ideal praising wild, unadorned freedom outside court conventions."
    },
    query: "\"野逸\" yeyi Chinese art term"
  },
  {
    id: "woyou",
    term: "Wòyóu",
    script: "臥遊",
    pron: "woh-yoh",
    origin: { zh: "漢語美學", en: "Classical Chinese" },
    tag: "wander",
    meaning: {
      zh: "年老或無法遠行時，躺在房中靜靜展開山水畫卷，讓神思走入雲嶺溪谷。",
      en: "“Lying-down travel”—wandering distant rivers and mountains calmly through painted scrolls at home."
    },
    note: {
      zh: "源自南朝畫家宗炳〈畫山水序〉：「澄懷味象，臥以遊之」。",
      en: "Coined by painter Zong Bing (375–443) for contemplative armchair journeys."
    },
    query: "\"臥遊\" Zong Bing woyou etymology"
  },
  {
    id: "yaji",
    term: "Yǎjí",
    script: "雅集",
    pron: "yah-jee",
    origin: { zh: "漢語美學", en: "Classical Chinese" },
    tag: "gathering",
    meaning: {
      zh: "數名知交帶著詩卷、古琴與清茶相聚林下，不為應酬，只為共度一段清澈時光。",
      en: "An unhurried gathering of friends around poetry, ink, music, and tea—kept intentionally small."
    },
    note: {
      zh: "東晉〈蘭亭集序〉與宋代「西園雅集」皆為流傳千年的經典。",
      en: "Historically exemplified by the Orchid Pavilion Gathering (353 CE)."
    },
    query: "\"雅集\" yaji Orchid Pavilion"
  },
  {
    id: "tingyu",
    term: "Tīngyǔ",
    script: "聽雨",
    pron: "ting-yoo",
    origin: { zh: "漢語美學", en: "Classical Chinese" },
    tag: "solitude",
    meaning: {
      zh: "在窗邊、小舟或枯荷池畔什麼也不做，專心把落雨聲聽出青年與晚年的不同層次。",
      en: "Quietly listening to rain—a lifelong motif of solitude across Chinese poetry and garden design."
    },
    note: {
      zh: "蔣捷〈虞美人・聽雨〉從少年歌樓、中年客舟寫到暮年僧廬，寫盡時間。",
      en: "Immortalized in Jiang Jie’s Song-dynasty lyric tracing rain across a lifetime."
    },
    query: "\"聽雨\" 蔣捷 虞美人 meaning"
  },
  {
    id: "zhezhi",
    term: "Zhézhī",
    script: "折枝",
    pron: "juh-jr",
    origin: { zh: "漢語美學", en: "Classical Chinese" },
    tag: "craft",
    meaning: {
      zh: "不畫整座花園，只擷取眼前斜伸的一小段花枝，讓細節承載整個季節的靈氣。",
      en: "“Snapped branch”—framing a single flowering twig rather than the whole tree or garden."
    },
    note: {
      zh: "花鳥畫與瓷器釉彩經典構圖，保留「見微知著」的優雅克制。",
      en: "Classic ink and porcelain composition capturing spring in one intimate sprig."
    },
    query: "\"折枝\" zhezhi Chinese painting"
  },
  {
    id: "baojiang",
    term: "Bāojiāng",
    script: "包漿",
    pron: "bow-jyahng",
    origin: { zh: "漢語工藝", en: "Chinese Craft" },
    tag: "craft",
    meaning: {
      zh: "木器、紫砂壺與玉石長年被手掌撫摸、茶湯浸潤後，悄悄泛出的溫潤柔和光澤。",
      en: "The deep, mellow luster developed slowly by wood, jade, or clay teapots through decades of touch."
    },
    note: {
      zh: "無法急就章偽造，每一層溫光都是人與器物長期相處的時間證據。",
      en: "Treasured patina formed patiently by human hands, air, and tea oils over years."
    },
    query: "\"包漿\" baojiang patina meaning"
  },
  {
    id: "tianqing",
    term: "Tiānqīng",
    script: "天青",
    pron: "tyen-ching",
    origin: { zh: "漢語工藝", en: "Chinese Craft" },
    tag: "light",
    meaning: {
      zh: "「雨過天青雲破處」那一抹極淡的藍中帶綠，只存在於雲散後的片刻天空與汝窯瓷釉。",
      en: "“Sky blue after rain”—the elusive pale blue-green idealized in Song-dynasty Ru ware porcelain."
    },
    note: {
      zh: "相傳為五代後周柴窯與宋代汝窯最夢幻的釉色理想。",
      en: "Legendary ceramic glaze ideal describing clear sky peeking through parted rainclouds."
    },
    query: "\"天青\" 雨過天青 Ru ware glaze"
  },
  {
    id: "yaobian",
    term: "Yáobiàn",
    script: "窯變",
    pron: "yow-byen",
    origin: { zh: "漢語工藝", en: "Chinese Craft" },
    tag: "craft",
    meaning: {
      zh: "瓷胎在窯火與空氣細微起伏中，偶然燒出連陶師也無法完全預料的流雲斑色。",
      en: "“Kiln transmutation”—unpredictable swirls of glaze born purely from heat, ash, and chance."
    },
    note: {
      zh: "宋代鈞窯與茶碗天目釉最珍愛這種人力與火候合作的意外之作。",
      en: "Celebrated accidental beauty in Jun and tenmoku ceramics."
    },
    query: "\"窯變\" yaobian ceramic glaze"
  },
  {
    id: "kaipian",
    term: "Kāipiàn",
    script: "開片",
    pron: "kye-pyen",
    origin: { zh: "漢語工藝", en: "Chinese Craft" },
    tag: "craft",
    meaning: {
      zh: "瓷釉與坯體收縮率不同而自然綻開的細密冰裂紋，入茶久養後描出金絲鐵線。",
      en: "Fine crazing networks across ceramic glaze that gradually darken with tea into golden veins."
    },
    note: {
      zh: "宋代官窯與哥窯著名的「金絲鐵線」，反將裂紋化作時間裝飾。",
      en: "Crackle glazes cherished in Song-dynasty Ge and Guan wares."
    },
    query: "\"開片\" kaipian 金絲鐵線 glaze"
  },
  {
    id: "zisha",
    term: "Zǐshā",
    script: "紫砂",
    pron: "dzuh-shah",
    origin: { zh: "漢語工藝", en: "Chinese Craft" },
    tag: "craft",
    meaning: {
      zh: "江蘇宜興獨有的雙氣孔微透氣陶土，能蓄留茶香而不奪味，隨歲月養得愈發溫厚。",
      en: "Un-glazed purple-clay stoneware from Yixing whose fine pores softly season with decades of tea."
    },
    note: {
      zh: "一壺不事二茶，講究的是氣味記憶與掌心溫度的慢速對話。",
      en: "Porous stoneware clay prized for brewing oolong and pu-erh teas."
    },
    query: "\"紫砂\" Yixing zisha teapot history"
  },
  {
    id: "xuanzhi",
    term: "Xuānzhǐ",
    script: "宣紙",
    pron: "shwen-jr",
    origin: { zh: "漢語工藝", en: "Chinese Craft" },
    tag: "craft",
    meaning: {
      zh: "以青檀皮與沙田稻草反覆浸泡舂搗製成的手工紙，能讓一滴墨在紙心自然暈成遠山。",
      en: "Hand-laid bark-and-straw paper prized for centuries for how softly ink blooms across its fibers."
    },
    note: {
      zh: "產於安徽涇縣（古屬宣州），歷千年不變色，有「紙壽千年」美譽。",
      en: "Traditional Jingxian paper famous for durability and luminous ink diffusion."
    },
    query: "\"宣紙\" xuanzhi paper heritage"
  },
  {
    id: "sunmao",
    term: "Sǔnmǎo",
    script: "榫卯",
    pron: "soon-mow",
    origin: { zh: "漢語建築", en: "Chinese Architecture" },
    tag: "craft",
    meaning: {
      zh: "不用一根鐵釘，僅以凸出的「榫」與凹陷的「卯」咬合互托，使木構建築柔軟抗震千年。",
      en: "Nail-free wooden joinery pairing convex tenon and concave mortise so structures flex with time."
    },
    note: {
      zh: "見於山西懸空寺、應縣木塔與古典明式家具，體現剛柔並濟的結構美。",
      en: "Interlocking timber architecture seen in historic pagodas and Ming furniture."
    },
    query: "\"榫卯\" sunmao Chinese joinery"
  },
  {
    id: "tianjing",
    term: "Tiānjǐng",
    script: "天井",
    pron: "tyen-jing",
    origin: { zh: "漢語建築", en: "Chinese Architecture" },
    tag: "light",
    meaning: {
      zh: "老宅中央特意敞開的四方小院，把雨聲、天光、涼風與一小方四季直接請進屋內。",
      en: "“Skywell”—a narrow open courtyard framing rain, breeze, and daylight inside traditional houses."
    },
    note: {
      zh: "常見於徽派、閩南、客家與臺灣老街屋，亦是天然的通風降溫煙囪。",
      en: "Open lightwell central to southern Chinese and Taiwanese historic courtyard houses."
    },
    query: "\"天井\" tianjing skywell architecture"
  },
  {
    id: "feiyan",
    term: "Fēiyán",
    script: "飛簷",
    pron: "fay-yen",
    origin: { zh: "漢語建築", en: "Chinese Architecture" },
    tag: "craft",
    meaning: {
      zh: "傳統屋頂四角優雅上翹的簷端，宛如飛鳥展開翼梢，讓厚重屋瓦頓時變得輕盈。",
      en: "Up-swept roof eaves curved lightly toward the sky, lifting the weight of tiled roofs."
    },
    note: {
      zh: "同時利於雨水向外遠拋與陽光斜照進廊下，兼顧實用與美感。",
      en: "Graceful upturned eaves combining rainwater drainage with buoyant silhouette."
    },
    query: "\"飛簷\" feiyan roof architecture"
  },
  {
    id: "huachuang",
    term: "Huāchuāng",
    script: "花窗",
    pron: "hwah-chwahng",
    origin: { zh: "漢語建築", en: "Chinese Architecture" },
    tag: "light",
    meaning: {
      zh: "嵌在粉白園牆上的鏤空幾何或植物紋窗格，像在散步途中隨時遞來一幅移動畫框。",
      en: "Pierced lattice garden windows set in whitewashed walls, framing glimpses of bamboo and light."
    },
    note: {
      zh: "蘇州園林稱「漏窗」，走一步景換一步，把狹小庭園拉出深遠層次。",
      en: "Also called louchuang (“leaking windows”) in classic Suzhou gardens."
    },
    query: "\"花窗\" 漏窗 Suzhou garden window"
  },
  {
    id: "dukou",
    term: "Dùkǒu",
    script: "渡口",
    pron: "doo-koh",
    origin: { zh: "漢語文化", en: "Chinese Literature" },
    tag: "wander",
    meaning: {
      zh: "河岸停船載人渡水的簡陋碼頭，在古典詩詞中常是別離、等候與重逢的邊界。",
      en: "A quiet ferry crossing—traditional stage of farewells, waiting, and turning journeys."
    },
    note: {
      zh: "如王維、韋應物與沈從文筆下常見的水岸微光地標。",
      en: "Classic riverside motif marking transition between worlds and chapters."
    },
    query: "\"渡口\" Chinese literature motif"
  },
  {
    id: "poxiao",
    term: "Pòxiǎo",
    script: "破曉",
    pron: "poh-shyow",
    origin: { zh: "漢語時間", en: "Chinese Language" },
    tag: "light",
    meaning: {
      zh: "長夜最末端被第一道淺藍光線輕輕劃開的瞬間，星辰尚未完全退場。",
      en: "Daybreak—“breaking dawn,” the sharp, cool seam where morning tears open the night sky."
    },
    note: {
      zh: "與「黎明」「拂曉」「曦微」各有細微明暗與溫度差別。",
      en: "Literally “splitting the dusk/dark,” richer in edge than plain “morning.”"
    },
    query: "\"破曉\" Chinese dawn vocabulary"
  },
  {
    id: "huanghun",
    term: "Huánghūn",
    script: "黃昏",
    pron: "hwahng-hwoon",
    origin: { zh: "漢語時間", en: "Chinese Language" },
    tag: "light",
    meaning: {
      zh: "太陽沉落後天空仍泛著暗黃微暈的半小時，燈火一盞盞亮起，人也開始想回家。",
      en: "Dusk—the hushed golden-amber twilight when city lamps click on and voices soften."
    },
    note: {
      zh: "詞義出自日落後餘光暗黃（「昏」即日光微暗），古典詩最愛的憂柔時刻。",
      en: "Evokes warm fading light and the emotional pull of evening return."
    },
    query: "\"黃昏\" huanghun dusk meaning"
  },
  {
    id: "shanse-kongmeng",
    term: "Shānsè kōngméng",
    script: "山色空濛",
    pron: "shahn-suh kohng-mohng",
    origin: { zh: "漢語詩學", en: "Classical Chinese" },
    tag: "light",
    meaning: {
      zh: "雨霧裡遠山輪廓半隱半現，連空氣都顯得濕潤透明、深不見底。",
      en: "Mountains softly veiled in drifting rain and haze—half-seen contours breathing in mist."
    },
    note: {
      zh: "典出蘇軾〈飲湖上初晴後雨〉：「山色空濛雨亦奇」。",
      en: "From Su Shi’s famous poem on West Lake in shifting sun and rain."
    },
    query: "\"山色空濛\" 蘇軾 西湖"
  },
  {
    id: "jianwei-zhizhu",
    term: "Jiànwēi zhīzhū",
    script: "見微知著",
    pron: "jyen-way jr-joo",
    origin: { zh: "漢語思想", en: "Classical Chinese" },
    tag: "memory",
    meaning: {
      zh: "從一片飄落的葉子、或一句輕聲遲疑裡，悄然看見更大的季節轉折與趨勢。",
      en: "Sensing the shape of a whole coming season inside one tiny, easily missed detail."
    },
    note: {
      zh: "典出《韓非子》，也常呼應「一葉知秋」的自然觀察。",
      en: "Classical idiom attested in Han Feizi; echoes perceiving autumn in a single falling leaf."
    },
    query: "\"見微知著\" 韓非子 etymology"
  },
  {
    id: "yiye-zhiqiu",
    term: "Yīyè zhīqiū",
    script: "一葉知秋",
    pron: "yee-yeh jr-chyoh",
    origin: { zh: "漢語時令", en: "Classical Chinese" },
    tag: "memory",
    meaning: {
      zh: "盛夏仍熱，但看見第一片梧桐葉悄悄落地時，心裡就明白秋天已經在路上。",
      en: "Knowing autumn has arrived from the silent drop of a single parasol-tree leaf."
    },
    note: {
      zh: "典出《淮南子・說山訓》：「見一葉落而知歲之將暮」。",
      en: "From the Huainanzi (2nd century BCE): watching one leaf fall to sense the turning year."
    },
    query: "\"一葉知秋\" 淮南子 origin"
  },
  {
    id: "chunfeng-huayu",
    term: "Chūnfēng huàyǔ",
    script: "春風化雨",
    pron: "chwun-fung hwah-yoo",
    origin: { zh: "漢語詩學", en: "Classical Chinese" },
    tag: "warmth",
    meaning: {
      zh: "不急於說教與催促，像柔和春風與細雨般，在不知不覺間滋潤人成長。",
      en: "Gentle guidance likened to spring breeze and fine rain—nourishing quietly without force."
    },
    note: {
      zh: "典出《孟子・盡心上》：「有如時雨化之者」，常形容好師長。",
      en: "Rooted in the Mencius, honoring patient, unforced mentorship."
    },
    query: "\"春風化雨\" 孟子 meaning"
  },
  {
    id: "xinqing",
    term: "Xīnqíng",
    script: "新晴",
    pron: "shin-ching",
    origin: { zh: "漢語氣象", en: "Classical Chinese" },
    tag: "light",
    meaning: {
      zh: "連日陰雨之後忽然打開的第一片清澈晴空，樹梢還帶著亮晶晶的水珠。",
      en: "First clear sky right after lingering rains—washed blue air with wet leaves sparkling below."
    },
    note: {
      zh: "杜甫、蘇軾與楊萬里詩中皆多次以「新晴」描繪心境驟然明亮。",
      en: "Recurring Tang and Song lyric motif of sudden brightness after long overcast days."
    },
    query: "\"新晴\" Tang poetry meaning"
  },
  {
    id: "sanmei",
    term: "Sānmèi",
    script: "三昧",
    pron: "sahn-may",
    origin: { zh: "漢語文化", en: "Chinese Literature" },
    tag: "solitude",
    meaning: {
      zh: "把心神完全安放進眼前這一件小事（泡茶、寫字、煮湯），忘了時間與旁人眼光。",
      en: "Quiet, unforced absorption in a craft or simple act until self-consciousness slips away."
    },
    note: {
      zh: "原為梵語 samādhi 音譯，進入漢語與日語日常後指熟極而流的深沉專注。",
      en: "Transliteration of Sanskrit samādhi; describes calm mastery through complete focus."
    },
    query: "\"三昧\" sanmei samadhi etymology"
  },
  {
    id: "fengliu",
    term: "Fēngliú",
    script: "風流",
    pron: "fung-lyoh",
    origin: { zh: "漢語美學", en: "Classical Chinese" },
    tag: "wander",
    meaning: {
      zh: "本義不是多情浪蕩，而是像風流動、像水舒展那般灑脫通透的生活氣度。",
      en: "Originally denoting airy grace, wit, and unencumbered elegance rather than mere romance."
    },
    note: {
      zh: "見於魏晉《世說新語》，讚頌竹林名士不拘泥於世俗禮法的真性情。",
      en: "Prized in Wei-Jin literati culture (Shishuo Xinyu) for free-spirited poise."
    },
    query: "\"風流\" 世說新語 original meaning"
  },
  {
    id: "suiyue-jinghao",
    term: "Suìyuè",
    script: "歲月",
    pron: "sway-yweh",
    origin: { zh: "漢語時間", en: "Chinese Language" },
    tag: "memory",
    meaning: {
      zh: "不是冰冷的年分與時鐘數字，而是沉澱在皮膚、舊書與街道上的有溫度時間。",
      en: "Time felt not as clock ticks, but as accumulated years resting warmly inside people and places."
    },
    note: {
      zh: "「歲」為木星運行與收成，「月」為陰晴圓缺，兩字合起來就是生命的節奏。",
      en: "Pairs harvest years (suì) and lunar cycles (yuè) into lived, storied time."
    },
    query: "\"歲月\" Chinese time word"
  },
  {
    id: "xiangchou",
    term: "Xiāngchóu",
    script: "鄉愁",
    pron: "shyahng-choh",
    origin: { zh: "漢語情感", en: "Chinese Language" },
    tag: "memory",
    meaning: {
      zh: "離開故土後偶爾被一碗熱湯、某種腔調或午後雷聲勾起的隱隱思念。",
      en: "A quiet, enduring ache for home stirred by a familiar dish, dialect, or slant of afternoon light."
    },
    note: {
      zh: "台灣詩人余光中、席慕蓉與無數華文散文皆細膩書寫此種時間距離感。",
      en: "Deep literary emotion expressing distance from both childhood home and vanished time."
    },
    query: "\"鄉愁\" Chinese nostalgia meaning"
  },
  {
    id: "xinyi",
    term: "Xīnyì",
    script: "心意",
    pron: "shin-yee",
    origin: { zh: "漢語情感", en: "Chinese Language" },
    tag: "warmth",
    meaning: {
      zh: "禮物不在昂貴，而是藏在順手多買一份點心、替你記得忌口那份柔軟的心思。",
      en: "Thoughtfulness held inside a small gesture—what matters beyond the price or size of a gift."
    },
    note: {
      zh: "常說「一點心意」，輕輕卸下對方的客套負擔。",
      en: "Modest everyday expression valuing attentive intention over material show."
    },
    query: "\"心意\" Chinese warmth meaning"
  },
  {
    id: "zhiji",
    term: "Zhījǐ",
    script: "知己",
    pron: "jr-jee",
    origin: { zh: "漢語關係", en: "Chinese Literature" },
    tag: "gathering",
    meaning: {
      zh: "不必天天聯絡、也不必把每句話講白，只消一個眼神或半杯茶就懂你的人。",
      en: "A rare kindred friend who understands your unspoken meaning without long explanation."
    },
    note: {
      zh: "典故源自春秋伯牙與鍾子期「高山流水」的聽琴之交。",
      en: "Rooted in the ancient friendship of Bo Ya and Zhong Ziqi—listening past the notes."
    },
    query: "\"知己\" 高山流水 origin"
  },
  {
    id: "qingyou",
    term: "Qīngyòu",
    script: "青釉",
    pron: "ching-yoh",
    origin: { zh: "漢語工藝", en: "Chinese Craft" },
    tag: "craft",
    meaning: {
      zh: "龍泉與越窯那層如玉似冰、沉靜微透的橄欖青瓷釉，在陰天裡特別柔和。",
      en: "Celadon glaze—translucent sea-green stoneware long cherished for resembling cool river jade."
    },
    note: {
      zh: "陸羽《茶經》稱越窯青瓷「類玉」「類冰」，最能襯出茶湯明色。",
      en: "Celebrated by tea master Lu Yu for bringing jade-like calm to the tea table."
    },
    query: "\"青釉\" 越窯 陸羽 茶經"
  },
  {
    id: "chaxi",
    term: "Cháxí",
    script: "茶席",
    pron: "chah-shee",
    origin: { zh: "漢語生活", en: "Chinese Craft" },
    tag: "gathering",
    meaning: {
      zh: "以一塊麻布、一把小壺與兩只茶杯臨時佈出的安靜席位，讓心暫時停泊片刻。",
      en: "A composed tea setting—cloth, kettle, cups, and quiet attention turning any table into respite."
    },
    note: {
      zh: "當代台灣茶藝美學特別重視器物間的留白與季節呼應。",
      en: "Contemporary Taiwanese and Chinese tea practice balancing vessel, space, and season."
    },
    query: "\"茶席\" tea setting aesthetics"
  },
  {
    id: "huigan",
    term: "Huígān",
    script: "回甘",
    pron: "hway-gahn",
    origin: { zh: "漢語飲食", en: "Chinese Tea & Food" },
    tag: "warmth",
    meaning: {
      zh: "烏龍茶或老茶初入口帶一絲微苦收斂，嚥下後幾秒喉間卻悄悄升起清甜與生津。",
      en: "The lingering sweetness that blooms softly in the throat moments after a tea’s brisk first sip."
    },
    note: {
      zh: "台灣高山茶與武夷岩茶評鑑時極為看重的重要風味層次。",
      en: "Signature tasting note of fine oolong and pu-erh teas—sweetness earned after quiet bitterness."
    },
    query: "\"回甘\" huigan oolong tea meaning"
  },
  {
    id: "chayun",
    term: "Cháyùn",
    script: "茶韻",
    pron: "chah-yun",
    origin: { zh: "漢語飲食", en: "Chinese Tea & Food" },
    tag: "memory",
    meaning: {
      zh: "好茶除了香氣，還有一種停在口腔、鼻息與胸口之間的立體溫厚餘味。",
      en: "The rounded, resonant depth a fine tea leaves hanging quietly after the cup is empty."
    },
    note: {
      zh: "常細分為「山韻」「岩韻」「喉韻」，紀錄風土與焙火交會的印記。",
      en: "Encompasses terroir and roasting notes felt across the palate and throat."
    },
    query: "\"茶韻\" 岩韻 喉韻 tea"
  },
  {
    id: "huohou",
    term: "Huǒhòu",
    script: "火候",
    pron: "hwoh-hoh",
    origin: { zh: "漢語飲食", en: "Chinese Tea & Food" },
    tag: "craft",
    meaning: {
      zh: "燉湯、焙茶、燒窯甚至說話分寸裡，那條既不急躁也不遲緩、剛好熟透的時間線。",
      en: "Mastery of timing and heat—knowing the exact calm moment to turn down the flame or stop."
    },
    note: {
      zh: "從烹飪與煉丹延伸到藝術與處世，都是「差一分便過」的手感。",
      en: "From cooking and kiln firing; describes intuitive timing refined by repetition."
    },
    query: "\"火候\" huohou meaning timing"
  },
  {
    id: "guoqi",
    term: "Guōqì",
    script: "鍋氣",
    pron: "gwoh-chee",
    origin: { zh: "漢語飲食", en: "Cantonese & Chinese" },
    tag: "warmth",
    meaning: {
      zh: "大火快炒出鍋瞬間那一股短暫卻迷人的焦香與熱氣，多放三分鐘就悄然消散。",
      en: "“Breath of the wok”—the fleeting smoky sear captured only in the first moments off high flame."
    },
    note: {
      zh: "粵菜師傅視為判斷炒粉、時蔬靈魂的最高標準，需仰賴火候與翻炒節奏。",
      en: "Prized in Cantonese cooking; results from quick caramelization and vaporized oil."
    },
    query: "\"鍋氣\" wok hei Cantonese meaning"
  },
  {
    id: "taozui",
    term: "Táozuì",
    script: "陶醉",
    pron: "tow-dzway",
    origin: { zh: "漢語情感", en: "Chinese Language" },
    tag: "warmth",
    meaning: {
      zh: "被微風、音樂或眼前美景輕輕包覆，整個人像微醺般沉入柔軟忘憂的狀態。",
      en: "Quiet enchantment—gently buoyed by music, light, or scent as though lightly tipsy."
    },
    note: {
      zh: "不是失控的狂喜，而是一種鬆弛、心甘情願停留的沉醉。",
      en: "From tao (making pottery/molding) and zui (lightly intoxicated with beauty)."
    },
    query: "\"陶醉\" Chinese meaning etymology"
  },
  {
    id: "xiaoyao",
    term: "Xiāoyáo",
    script: "逍遙",
    pron: "shyow-yow",
    origin: { zh: "漢語思想", en: "Classical Chinese" },
    tag: "wander",
    meaning: {
      zh: "不急著抵達哪裡，卸下執念與比較後，像風一樣自在舒展地穿行於天地之間。",
      en: "Unhurried wandering free of anxious striving—moving lightly through the world on one’s own rhythm."
    },
    note: {
      zh: "典出《莊子・逍遙遊》，是古典哲學對心靈空間最浪漫的想像。",
      en: "Central motif of Zhuangzi’s opening chapter, Xiaoyaoyou (“Free and Easy Wandering”)."
    },
    query: "\"逍遙\" 莊子 逍遙遊 meaning"
  },
  {
    id: "pingdan",
    term: "Píngdàn",
    script: "平淡",
    pron: "ping-dahn",
    origin: { zh: "漢語美學", en: "Classical Chinese" },
    tag: "solitude",
    meaning: {
      zh: "褪去華麗詞藻與強烈對比後，顯得像白開水或米粥那樣久處不厭的素淨滋味。",
      en: "Quiet plainness—not dullness, but the lasting calm of unadorned flavor, prose, and living."
    },
    note: {
      zh: "北宋梅堯臣與蘇軾皆推崇「作詩無古今，唯造平淡難」。",
      en: "Praised by Song poets Su Shi and Mei Yaochen as the hardest aesthetic poise to achieve."
    },
    query: "\"平淡\" 蘇軾 aesthetics"
  },
  {
    id: "qinghuan",
    term: "Qīnghuān",
    script: "清歡",
    pron: "ching-hwahn",
    origin: { zh: "漢語生活", en: "Classical Chinese" },
    tag: "solitude",
    meaning: {
      zh: "不必花錢、不靠熱鬧，只在涼爽午後泡杯茶、讀幾頁書時生出的潔淨歡喜。",
      en: "Clean, uncrowded joy—contentment found in tea, shade, good air, and simple quiet hours."
    },
    note: {
      zh: "典出蘇軾〈浣溪沙〉：「人間有味是清歡」，也是華文生活美學代表語。",
      en: "From Su Shi’s line “In this world, true flavor lies in quiet, clean joy.”"
    },
    query: "\"人間有味是清歡\" 蘇軾"
  },
  {
    id: "xunyou",
    term: "Xúnyōu",
    script: "尋幽",
    pron: "shoon-yoh",
    origin: { zh: "漢語美學", en: "Classical Chinese" },
    tag: "wander",
    meaning: {
      zh: "離開大路往竹林、老巷或山徑深處慢步，探訪尚未被喧嘩打擾的角落。",
      en: "Seeking out quiet, hidden corners—leaving main avenues for shaded lanes and silent paths."
    },
    note: {
      zh: "與「訪古」常並用，形容一種好奇而輕腳步的漫遊姿態。",
      en: "Literally “seeking the secluded,” capturing attentive, unhurried exploration."
    },
    query: "\"尋幽\" Chinese poetic phrase"
  },
  {
    id: "xiyu",
    term: "Xìyǔ",
    script: "細雨",
    pron: "shee-yoo",
    origin: { zh: "漢語氣象", en: "Chinese Language" },
    tag: "nature",
    meaning: {
      zh: "輕輕敲在芭蕉葉或鐵皮棚上、細密溫柔的小雨，正好留住人窩在窗邊閱讀。",
      en: "Fine gentle rain tapping softly against leaves or windowpanes, turning errands optional."
    },
    note: {
      zh: "杜甫「隨風潛入夜，潤物細無聲」便道盡了細雨的體貼。",
      en: "Classic motif of restorative, quiet drizzle across Chinese poetry."
    },
    query: "\"細雨\" 潤物細無聲 Chinese"
  },
  {
    id: "yanyu",
    term: "Yānyǔ",
    script: "煙雨",
    pron: "yen-yoo",
    origin: { zh: "漢語氣象", en: "Chinese Language" },
    tag: "light",
    meaning: {
      zh: "細雨與水霧交融成一片乳灰薄紗，把遠橋、烏篷船與青瓦染成一幅水墨。",
      en: "Misty rain where fine drops and pale fog merge, washing rooftops and bridges into ink."
    },
    note: {
      zh: "「煙雨江南」為東亞風景文學裡最經典的灰藍色意象。",
      en: "Iconic imagery of Jiangnan water towns wrapped softly in pale rain mist."
    },
    query: "\"煙雨\" 江南 Chinese aesthetics"
  },
  {
    id: "qiuliang",
    term: "Qiūliáng",
    script: "秋涼",
    pron: "chyoh-lyahng",
    origin: { zh: "漢語時令", en: "Chinese Language" },
    tag: "nature",
    meaning: {
      zh: "盛夏過後第一個讓人想把薄被拉到肩頭、打開窗讓夜風吹進來的微涼。",
      en: "The first welcome chill of autumn evenings—cool enough to pull a light blanket over your shoulders."
    },
    note: {
      zh: "雖不是成語，卻是每年換季最直接觸動身體記憶的兩個字。",
      en: "Crisp seasonal shift felt directly on the skin before heavy winter cold arrives."
    },
    query: "\"秋涼\" Chinese autumn phrase"
  },
  {
    id: "nianlun",
    term: "Niánlún",
    script: "年輪",
    pron: "nyen-lwoon",
    origin: { zh: "漢語自然", en: "Chinese Language" },
    tag: "memory",
    meaning: {
      zh: "樹幹剖面上一圈又一圈紀錄乾旱、豐雨與陽光的同心環紋。",
      en: "Tree rings—concentric circles quietly archiving wet summers, droughts, and passing years."
    },
    note: {
      zh: "也常溫柔借喻人與關係裡看不見卻真實累積的厚度。",
      en: "Both botanical record of climate and metaphor for lived human endurance."
    },
    query: "\"年輪\" growth rings Chinese"
  },
  {
    id: "fenggu",
    term: "Fēnggǔ",
    script: "風骨",
    pron: "fung-goo",
    origin: { zh: "漢語美學", en: "Classical Chinese" },
    tag: "craft",
    meaning: {
      zh: "書法、詩文或一個人的氣度裡，不隨波逐流、清朗而有骨幹的內在支撐。",
      en: "Inner spine and clarity—poise in ink strokes, prose, or character that resists hollow ornament."
    },
    note: {
      zh: "南北朝文學評論《文心雕龍》專章論〈風骨〉。",
      en: "Key critical concept in Liu Xie’s Literary Mind and the Carving of Dragons."
    },
    query: "\"風骨\" 文心雕龍 meaning"
  },
  {
    id: "suihan",
    term: "Suìhán",
    script: "歲寒",
    pron: "sway-hahn",
    origin: { zh: "漢語時令", en: "Classical Chinese" },
    tag: "solitude",
    meaning: {
      zh: "一年最冷的深冬時分，也是最容易看清松柏常青與彼此真心陪伴的時候。",
      en: "The year’s deep cold—when evergreen pines and steady friendships reveal their staying power."
    },
    note: {
      zh: "源自《論語》「歲寒，然後知松柏之後凋也」。",
      en: "From the Analects, echoed in the “Three Friends of Winter” (pine, bamboo, plum)."
    },
    query: "\"歲寒\" 論語 松柏 etymology"
  },
  {
    id: "qinglang",
    term: "Qīnglǎng",
    script: "晴朗",
    pron: "ching-lahng",
    origin: { zh: "漢語氣象", en: "Chinese Language" },
    tag: "light",
    meaning: {
      zh: "天空高遠無雲、能見度通透到連遠山稜線都清晰可見的舒暢好天氣。",
      en: "Bright, crisp clear weather—unclouded skies and air clear enough to sharpen distant ridges."
    },
    note: {
      zh: "王羲之〈蘭亭集序〉開篇「天朗氣清，惠風和暢」便定下整日歡暢基調。",
      en: "Resonates with Wang Xizhi’s joyful opening line to the Orchid Pavilion Preface."
    },
    query: "\"天朗氣清\" 蘭亭集序"
  },
  {
    id: "phainn-se",
    term: "Pháinn-sè",
    script: "拍謝",
    pron: "pie-say",
    origin: { zh: "台語", en: "Taiwanese Hokkien" },
    tag: "gathering",
    meaning: {
      zh: "融合不好意思、微歉、感謝與不想麻煩他人的溫柔客氣，一句話柔化街頭摩擦。",
      en: "A warm, gentle blend of “excuse me,” “sorry to trouble you,” and quiet shy gratitude."
    },
    note: {
      zh: "台語白話字 pháinn-sè（台羅 pháinn-sè）；台灣日常最具潤滑力與人情味的單詞之一。",
      en: "Signature everyday courtesy in Taiwan, softening crowded streets and small favors."
    },
    query: "\"拍謝\" phainn-se Taiwanese Hokkien meaning"
  },
  {
    id: "koo-tsa-bi",
    term: "Kóo-tsá-bī",
    script: "古早味",
    pron: "goh-dzah-bee",
    origin: { zh: "台語", en: "Taiwanese Hokkien" },
    tag: "memory",
    meaning: {
      zh: "不炫技卻令人想起阿嬤灶腳與老街騎樓的那種樸實老派香氣與手路味。",
      en: "Old-timey flavor—honest, unhurried taste that evokes childhood kitchens and corner stalls."
    },
    note: {
      zh: "「古早」意為昔日、很久以前，形容食物、建築甚至做人的厚道感。",
      en: "Used fondly across Taiwan for nostalgic recipes, crafts, and straightforward hospitality."
    },
    query: "\"古早味\" Taiwanese Hokkien meaning"
  },
  {
    id: "jin-tsing-bi",
    term: "Jîn-tsîng-bī",
    script: "人情味",
    pron: "jeen-tsing-bee",
    origin: { zh: "台語・華語", en: "Taiwanese Hokkien" },
    tag: "warmth",
    meaning: {
      zh: "陌生人之間順手多塞一顆橘子、雨天借一把傘那種不求回報的溫厚日常感。",
      en: "Human warmth—casual, unscripted kindness woven naturally into neighborhood exchanges."
    },
    note: {
      zh: "常被視為台灣街巷最珍貴的無形風景，比客套多出真實溫度。",
      en: "Describes everyday generosity that treats strangers gently like distant neighbors."
    },
    query: "\"人情味\" jîn-tsîng-bī Taiwan meaning"
  },
  {
    id: "sio-thinn",
    term: "Sio-thīn",
    script: "相挺",
    pron: "syoh-teen",
    origin: { zh: "台語", en: "Taiwanese Hokkien" },
    tag: "gathering",
    meaning: {
      zh: "朋友遇到難處時不講空話，默默站到身旁出力、出聲、陪他撐過一關。",
      en: "Standing firmly beside a friend through a tough stretch—showing up with steady backing."
    },
    note: {
      zh: "「挺」有支撐之意，帶有爽朗而可靠的台灣式義氣。",
      en: "Plainspoken everyday word for loyal, hands-on solidarity."
    },
    query: "\"相挺\" sio-thinn Taiwanese Hokkien"
  },
  {
    id: "be-hu",
    term: "Bē-hù",
    script: "袂赴",
    pron: "bay-hoo",
    origin: { zh: "台語", en: "Taiwanese Hokkien" },
    tag: "memory",
    meaning: {
      zh: "眼看時間或緣分就快錯過、差一點趕不上的微急與微惜，也常用來安慰別太逼自己。",
      en: "Running just short of time—feeling a hurried pinch as a bus, season, or chance pulls away."
    },
    note: {
      zh: "寫作「袂赴」或「bē-hù」，亦常見於「慢一點無要緊」的日常對話。",
      en: "Captures the everyday Taiwanese sense of barely missing a moment."
    },
    query: "\"袂赴\" be-hu Taiwanese Hokkien"
  },
  {
    id: "phang",
    term: "Phang",
    script: "芳",
    pron: "pahng",
    origin: { zh: "台語", en: "Taiwanese Hokkien" },
    tag: "warmth",
    meaning: {
      zh: "不只是「香」，還帶著剛出爐麵包、曬過太陽棉被或晚風玉蘭花的親切嗅覺畫面。",
      en: "A deep, homely fragrance—sun-warmed laundry, roasted tea, night jasmine, or warm broth."
    },
    note: {
      zh: "台語保留古漢語「芳」的雙唇音讀法，語感比「香」更有包覆感。",
      en: "Preserves the old bilabial sound of Classical Chinese 芳; warmly evocative of home."
    },
    query: "\"芳\" phang Taiwanese Hokkien"
  },
  {
    id: "lo-lat",
    term: "Lóo-la̍t",
    script: "勞力",
    pron: "loh-laht",
    origin: { zh: "台語", en: "Taiwanese Hokkien" },
    tag: "warmth",
    meaning: {
      zh: "說給辛苦付出勞力與心力的人聽的一聲謝：「多虧你出力費心了」。",
      en: "“Thanks for your hard work”—honoring someone’s literal sweat, care, and steady effort."
    },
    note: {
      zh: "源自古語「勞力」（付出體力辛勞），是台語最醇厚的感謝語。",
      en: "Acknowledges effort warmly, akin to Japanese otsukaresama."
    },
    query: "\"勞力\" lo-lat Taiwanese Hokkien"
  },
  {
    id: "tshing-liang",
    term: "Tshing-liâng",
    script: "清涼",
    pron: "ching-lyahng",
    origin: { zh: "台語", en: "Taiwanese Hokkien" },
    tag: "nature",
    meaning: {
      zh: "台灣悶熱午後喝下一口青草茶或坐到榕樹蔭下時，從脊背到心口瞬間散開的透亮涼意。",
      en: "Crisp relief against humid summer heat—banyan shade, iced herbal tea, or an evening rain breeze."
    },
    note: {
      zh: "也常連結到「退火」與放鬆心神的生活經驗。",
      en: "Everyday relief word linked to shade, breeze, and cooling summer drinks."
    },
    query: "\"清涼\" Taiwanese Hokkien summer"
  },
  {
    id: "hing-hu",
    term: "Hēng",
    script: "興",
    pron: "hing",
    origin: { zh: "台語", en: "Taiwanese Hokkien" },
    tag: "gathering",
    meaning: {
      zh: "對某件小事充滿單純興致、樂在其中（如「興看海」「興種花」）的輕快熱忱。",
      en: "Having a playful, unhurried fondness for doing something simple—just for the quiet joy of it."
    },
    note: {
      zh: "「興」字保留古典動詞韻味，比「興趣」更直接、更有動作感。",
      en: "Lively colloquial verb capturing spontaneous delight in a pastime."
    },
    query: "\"興\" hing Taiwanese Hokkien"
  },
  {
    id: "tshit-tho",
    term: "Tshit-thô",
    script: "𨑨迌",
    pron: "chit-toh",
    origin: { zh: "台語", en: "Taiwanese Hokkien" },
    tag: "wander",
    meaning: {
      zh: "沒安排嚴肅行程，出門閒晃、四處走走看看、讓自己徹底放輕鬆的悠閒散遊。",
      en: "Going out playfully with no rigid schedule—just wandering, visiting, and taking the air."
    },
    note: {
      zh: "寫作「𨑨迌」（tshit-thô），既有遊玩的意思，也帶著大人偷得半日閒的自在。",
      en: "Beloved Taiwanese word for lighthearted, unscheduled wandering."
    },
    query: "\"𨑨迌\" tshit-tho Taiwanese Hokkien"
  },
  {
    id: "tshin-tshai",
    term: "Tshìn-tshái",
    script: "青彩",
    pron: "chhin-tshái",
    origin: { zh: "台語", en: "Taiwanese Hokkien" },
    tag: "solitude",
    meaning: {
      zh: "「都好、不挑剔、順其自然」，看似隨便，其實有時藏著不想給別人添壓力的體貼。",
      en: "“Whatever works”—an easygoing shorthand that often hides gentle flexibility for others."
    },
    note: {
      zh: "寫作「清彩／青採」（tshìn-tshái），是餐桌與日常裡最常聽見的輕鬆口頭禪。",
      en: "Used casually in Taiwan to keep plans low-pressure and accommodating."
    },
    query: "\"青彩\" tshin-tshai Taiwanese Hokkien"
  },
  {
    id: "kam-sim",
    term: "Kám-sim",
    script: "感心",
    pron: "gahm-shim",
    origin: { zh: "台語", en: "Taiwanese Hokkien" },
    tag: "warmth",
    meaning: {
      zh: "被人默默記住喜好或細心對待時，胸口微酸又暖熱的那一下真心觸動。",
      en: "Deeply touched at heart—moved warmly when someone remembers a small kindness without fanfare."
    },
    note: {
      zh: "直譯「感動於心」，比華語「感動」多了一份內斂而長久的回味。",
      en: "Gentle expression for quiet, genuine gratitude held inside."
    },
    query: "\"感心\" kam-sim Taiwanese Hokkien"
  },
  {
    id: "se-ji",
    term: "Sè-jī",
    script: "細膩",
    pron: "say-jee",
    origin: { zh: "台語", en: "Taiwanese Hokkien" },
    tag: "craft",
    meaning: {
      zh: "提醒自己做事或待人多留一分溫柔留意，輕聲慢手、別驚擾到他人與器物。",
      en: "Mindful gentleness—moving with quiet care around fragile objects, moments, or feelings."
    },
    note: {
      zh: "白話音 sè-jī，常作叮嚀「細膩喔」（路上小心、慢一點）。",
      en: "Common parting wish meaning both “take care” and “move thoughtfully.”"
    },
    query: "\"細膩\" se-ji Taiwanese Hokkien"
  },
  {
    id: "tshu-pinn-thau-bue",
    term: "Tshù-pinn thâu-bué",
    script: "厝邊頭尾",
    pron: "tsoo-peen tow-bay",
    origin: { zh: "台語", en: "Taiwanese Hokkien" },
    tag: "gathering",
    meaning: {
      zh: "從隔壁屋簷延伸到整條巷口的老鄰居，日常見面點頭、遞菜與照應的熟人圈。",
      en: "Neighbors from the next doorway down to the corner—the familiar weave of a living street."
    },
    note: {
      zh: "「厝」是房子，「厝邊」即鄰居，描繪低樓層老社區特有的親近尺度。",
      en: "Literally “house-sides, head and tail”; captures old lane community life."
    },
    query: "\"厝邊頭尾\" Taiwanese Hokkien"
  },
  {
    id: "ho-se",
    term: "Hó-sè",
    script: "好勢",
    pron: "hoh-say",
    origin: { zh: "台語", en: "Taiwanese Hokkien" },
    tag: "warmth",
    meaning: {
      zh: "事情終於妥當安放、收拾整齊、沒了罣礙的那一句安心結論：「好勢了」。",
      en: "All set, neatly settled—the calm exhale when loose ends finally click cleanly into place."
    },
    note: {
      zh: "亦常用於整理好房間、談妥瑣事後的放鬆語氣。",
      en: "Reassuring everyday Taiwanese phrase for calm readiness and order."
    },
    query: "\"好勢\" ho-se Taiwanese Hokkien"
  },
  {
    id: "phah-piann",
    term: "Phah-piànn",
    script: "拍拚",
    pron: "pah-pyahn",
    origin: { zh: "台語", en: "Taiwanese Hokkien" },
    tag: "warmth",
    meaning: {
      zh: "為了守護家人與想做好的事，不喊苦不炫耀地挽起袖子全力以赴。",
      en: "Quiet, gritty dedication—rolling up sleeves and pushing steadily for what matters."
    },
    note: {
      zh: "台語經典精神詞，帶著汗水味、韌性與務實的盼望。",
      en: "Deeply resonant Taiwanese cultural keyword for persevering effort."
    },
    query: "\"拍拚\" phah-piann Taiwanese Hokkien"
  },
  {
    id: "tshu-bi",
    term: "Tshù-bī",
    script: "趣味",
    pron: "tsoo-bee",
    origin: { zh: "台語", en: "Taiwanese Hokkien" },
    tag: "gathering",
    meaning: {
      zh: "比「好笑」多了一分生活智慧，比「有趣」多了一份接地氣的人情俏皮。",
      en: "Wry, endearing charm—something quietly amusing, clever, and unmistakably human."
    },
    note: {
      zh: "日常形容可愛的小孩、機靈的對話或讓人會心一笑的店舖招牌。",
      en: "Describes affectionate humor and lively personality in everyday Taiwanese speech."
    },
    query: "\"趣味\" tshu-bi Taiwanese Hokkien"
  },
  {
    id: "bo-iau-kin",
    term: "Bô-iàu-kín",
    script: "無要緊",
    pron: "boh-yow-geen",
    origin: { zh: "台語", en: "Taiwanese Hokkien" },
    tag: "warmth",
    meaning: {
      zh: "打翻杯水或遲到五分鐘時，對方立刻揮手說的「沒關係啦、別掛心」。",
      en: "“No worries at all”—a brisk, forgiving dismissal that lifts small clumsiness right away."
    },
    note: {
      zh: "音 bô-iàu-kín，與「免細膩」一樣，把尷尬化成微笑。",
      en: "Warm reassurance smoothing over everyday stumbles."
    },
    query: "\"無要緊\" bo-iau-kin Taiwanese Hokkien"
  },
  {
    id: "oo-loo",
    term: "Ûi-lôo",
    script: "圍爐",
    pron: "oo-lôo",
    origin: { zh: "台語・華語", en: "Taiwanese Culture" },
    tag: "gathering",
    meaning: {
      zh: "除夕夜桌子底下生著暖火爐、桌上熱湯冒煙，一家人慢吞吞吃到午夜不肯散席。",
      en: "Sitting around a steaming winter pot on Lunar New Year’s Eve, keeping warm lights on late together."
    },
    note: {
      zh: "台灣「圍爐」習俗源自過往桌下炭爐聚暖，延續成一年最團圓的飯局。",
      en: "Centerpiece of Lunar New Year’s Eve, anchored historically by a brazier beneath the table."
    },
    query: "\"圍爐\" Lunar New Year Taiwan"
  },
  {
    id: "the-thiap",
    term: "Thé-thiap",
    script: "體貼",
    pron: "thé-thiap",
    origin: { zh: "台語・華語", en: "Chinese & Taiwanese" },
    tag: "warmth",
    meaning: {
      zh: "把自己輕輕挪到對方的鞋履裡，在開口要求之前就先替你拉好披肩、留一盞玄關燈。",
      en: "Quiet attentiveness—stepping softly into another’s comfort before they even need to ask."
    },
    note: {
      zh: "從「體察」與「貼合」合生，像是貼著人心剪裁好的溫暖。",
      en: "Literally “sensing closely against the body,” describing gentle, unspoken foresight."
    },
    query: "\"體貼\" Chinese meaning"
  },
  {
    id: "yum-cha",
    term: "Yámchà",
    script: "飲茶",
    pron: "yahm-chah",
    origin: { zh: "粵語", en: "Cantonese" },
    tag: "gathering",
    meaning: {
      zh: "週末早晨走進熱鬧茶樓，叫一壺普洱與幾籠熱氣騰騰的點心，慢慢看報聊整天。",
      en: "Morning dim sum ritual—lingering over endless pots of tea, bamboo steamers, and unhurried talk."
    },
    note: {
      zh: "「飲茶」（yum cha）不只是喝茶，更是一座城市裡最親民的慢時光客廳。",
      en: "Cantonese social institution turning weekend breakfast into hours of conversation."
    },
    query: "\"飲茶\" yum cha Cantonese culture"
  },
  {
    id: "taan3",
    term: "Taan3",
    script: "歎",
    pron: "tahn",
    origin: { zh: "粵語", en: "Cantonese" },
    tag: "warmth",
    meaning: {
      zh: "不急不趕、全心好好享受此刻的一杯好茶、一張舒服椅子或半小時冷氣。",
      en: "To savor unhurriedly—lounging deeply into a good meal, warm tea, or rare calm hour."
    },
    note: {
      zh: "粵語獨有絕妙動詞「歎」（如「歎茶」「歎冷氣」），將舒暢感寫得極致具體。",
      en: "Uniquely expressive Cantonese verb meaning to relish comfort without guilt."
    },
    query: "\"歎\" taan3 Cantonese meaning"
  },
  {
    id: "haang-gaai",
    term: "Haang4 gaai1",
    script: "行街",
    pron: "hahng-guy",
    origin: { zh: "粵語", en: "Cantonese" },
    tag: "wander",
    meaning: {
      zh: "不一定非要買什麼，只是沿著騎樓與亮著招牌的街巷隨意走走、看看人間熱鬧。",
      en: "Wandering city streets simply to soak up shopfronts, neon reflections, and neighborhood pace."
    },
    note: {
      zh: "比「逛街」更日常自在，承載香港與嶺南騎樓文化的步行節奏。",
      en: "Everyday Cantonese term for aimless, pleasurable urban strolling."
    },
    query: "\"行街\" haang gaai Cantonese"
  },
  {
    id: "siu-ye",
    term: "Siu1 je6",
    script: "宵夜",
    pron: "syoo-yeh",
    origin: { zh: "粵語・華語", en: "Cantonese & Chinese" },
    tag: "gathering",
    meaning: {
      zh: "深夜十一點街口燈還亮著，一碗熱滾滾的砂鍋粥或雲吞麵，安頓還不想睡的靈魂。",
      en: "A comforting late-night meal shared under glowing corner signs after the busy day quiets down."
    },
    note: {
      zh: "粵語亦稱「食消夜」，是夜貓城市裡最溫暖的人情延長線。",
      en: "Beloved nocturnal dining tradition across Hong Kong, Guangdong, and Taiwan."
    },
    query: "\"宵夜\" siu ye Cantonese culture"
  },
  {
    id: "dai-pai-dong",
    term: "Daai6 paai4 dong3",
    script: "大排檔",
    pron: "die-pie-dohng",
    origin: { zh: "粵語", en: "Cantonese" },
    tag: "gathering",
    meaning: {
      zh: "架在街邊帆布篷下的折疊鐵桌與猛烈灶火，幾句笑聲與碟碰聲構成香港夜色靈魂。",
      en: "Open-air street stalls with folding tables and roaring woks—loud, communal warmth under canvas."
    },
    note: {
      zh: "源於戰後香港持「大牌」營業的小販，見證庶民飲食最鮮活的生命力。",
      en: "Named for the oversized street-vendor licenses issued in mid-century Hong Kong."
    },
    query: "\"大排檔\" dai pai dong history"
  },
  {
    id: "m-goi",
    term: "M4 goi1",
    script: "唔該",
    pron: "mm-goy",
    origin: { zh: "粵語", en: "Cantonese" },
    tag: "gathering",
    meaning: {
      zh: "對替你倒茶、讓路或遞東西的人道謝，亦用於開口拜託他人時輕輕墊一句禮貌。",
      en: "Polite everyday “thank you” for small favors and services—distinct from heartfelt doze for gifts."
    },
    note: {
      zh: "粵語將道謝細分為「唔該」（感謝勞務／小忙）與「多謝」（感謝心意與禮物）。",
      en: "Cantonese distinguishes m4goi1 (favors/service) from do1ze6 (gifts/deep kindness)."
    },
    query: "\"唔該\" 多謝 Cantonese distinction"
  },
  {
    id: "mou-liu",
    term: "Mou4 liu4",
    script: "無聊",
    pron: "moh-lyoo",
    origin: { zh: "粵語・華語", en: "Cantonese & Chinese" },
    tag: "solitude",
    meaning: {
      zh: "手邊沒有急事、腦袋微微發空，看著電扇轉動或窗外雲飄過的百無聊賴下午。",
      en: "Soft, idling boredom—an unscheduled afternoon drifting quietly with nothing urgent to do."
    },
    note: {
      zh: "粵語又延伸出「無厘頭」，形容毫無邏輯卻讓人發笑的輕鬆幽默。",
      en: "Spawns playful Cantonese idioms including mo lei tau (absurdist, carefree humor)."
    },
    query: "\"無聊\" 無厘頭 Cantonese"
  },
  {
    id: "dak-haan",
    term: "Dak1 haan4",
    script: "得閒",
    pron: "duhk-hahn",
    origin: { zh: "粵語", en: "Cantonese" },
    tag: "gathering",
    meaning: {
      zh: "「有空的時候再出來坐坐呀」——留給彼此沒有時限壓力、卻溫暖敞開的重逢約定。",
      en: "“Whenever you’re free”—an unhurried promise keeping the door warmly open without a calendar."
    },
    note: {
      zh: "「得閒飲茶」是粵語裡既可能真的成約、也表達善意問候的經典道別語。",
      en: "Duk haan yam cha (“tea whenever you’re free”) works as both invitation and warm farewell."
    },
    query: "\"得閒飲茶\" Cantonese meaning"
  },
  {
    id: "tong-seoi",
    term: "Tong4 seoi2",
    script: "糖水",
    pron: "tohng-suy",
    origin: { zh: "粵語", en: "Cantonese" },
    tag: "warmth",
    meaning: {
      zh: "飯後一碗不甜膩的紅豆沙、杏仁露或薑汁撞奶，溫柔收尾一整日的辛勞。",
      en: "“Sugar water”—light warm or chilled sweet soups such as red bean or ginger milk after dinner."
    },
    note: {
      zh: "嶺南濕熱氣候催生的養生甜湯文化，講究「潤」而非過甜。",
      en: "Traditional Cantonese restorative desserts balancing gentle sweetness and seasonal herbs."
    },
    query: "\"糖水\" tong sui Cantonese dessert"
  },
  {
    id: "fung-jyu-bat-goi",
    term: "Fung1 jyu5 bat1 goi2",
    script: "風雨不改",
    pron: "fung-yoo-but-goy",
    origin: { zh: "粵語・華語", en: "Cantonese & Chinese" },
    tag: "warmth",
    meaning: {
      zh: "無論晴天或傾盆大雨，都準時赴約、守住那個小小的日常承諾。",
      en: "Rain or shine—keeping a quiet ritual or promise steadily no matter what weather arrives."
    },
    note: {
      zh: "常見於老店營業時間牌或老友晨泳相聚的默契。",
      en: "Celebrates dependable devotion to ordinary rituals and friendships."
    },
    query: "\"風雨不改\" Cantonese idiom"
  },
  {
    id: "lau-lyun",
    term: "Lau4 lyun2",
    script: "留戀",
    pron: "lau-lyun",
    origin: { zh: "粵語・華語", en: "Cantonese & Chinese" },
    tag: "memory",
    meaning: {
      zh: "臨走前忍不住回頭多看一眼這條街、那盞暖燈，捨不得太快翻過這一頁。",
      en: "Lingering reluctance to leave a place or evening—turning back for one last quiet look."
    },
    note: {
      zh: "詞感輕柔而不沉重，停在美好記憶與離別的交界線上。",
      en: "Gentle fondness that pauses just a beat longer at the doorway."
    },
    query: "\"留戀\" Chinese meaning"
  },
  {
    id: "faa-heoi",
    term: "Faa1 heoi1",
    script: "花墟",
    pron: "fah-huy",
    origin: { zh: "粵語", en: "Cantonese" },
    tag: "warmth",
    meaning: {
      zh: "擺滿鮮切花與盆栽的整條早市花街，在水泥高樓之間悄悄撐開一片潮濕芳香的綠洲。",
      en: "A morning flower market street overflowing with stems, misted buckets, and seasonal fragrance."
    },
    note: {
      zh: "香港旺角太子花墟百年不歇，逢年過節更是整座城市的色彩重心。",
      en: "Historic Cantonese market term (fa heoi), famously alive in Mong Kok."
    },
    query: "\"花墟\" Hong Kong flower market"
  },
  {
    id: "lam-sam",
    term: "Lam4 sam1",
    script: "藍衫",
    pron: "lahm-sahm",
    origin: { zh: "客語", en: "Taiwanese Hakka" },
    tag: "craft",
    meaning: {
      zh: "客庄婦人穿了一輩子的深藍大襟衫，剪裁樸實耐磨，卻在袖口盤扣藏著細膩手工。",
      en: "Traditional Hakka indigo tunic—modest, durable everyday wear accented by fine woven trim."
    },
    note: {
      zh: "台灣美濃、六堆與北埔皆留存百年藍染與藍衫工藝記憶。",
      en: "Iconic Hakka heritage garment of southern and northern Taiwan."
    },
    query: "\"藍衫\" Hakka indigo tunic Taiwan"
  },
  {
    id: "yu-zhisan",
    term: "Yóuzhǐsǎn",
    script: "油紙傘",
    pron: "yoh-jr-sahn",
    origin: { zh: "客語・華語", en: "Hakka & Chinese Craft" },
    tag: "craft",
    meaning: {
      zh: "竹骨糊棉紙再塗上桐油的傳統雨傘，雨點打在傘面上會發出溫厚低沉的沙沙節拍。",
      en: "Handcrafted bamboo-and-oiled-paper umbrella that softens falling rain into a warm drumbeat."
    },
    note: {
      zh: "客家語中「紙」諧音「子」，「傘」字含五個「人」，常作祝福團圓之禮。",
      en: "Traditional craft of Meinong; symbolizes shelter, blessing, and artisan patience."
    },
    query: "\"油紙傘\" Hakka umbrella Meinong"
  },
  {
    id: "leicha",
    term: "Léichá",
    script: "擂茶",
    pron: "lay-chah",
    origin: { zh: "客語", en: "Hakka Food & Culture" },
    tag: "gathering",
    meaning: {
      zh: "把茶葉、芝麻、花生與香草放進陶缽中耐心慢磨，沖入熱水後升起濃郁穀物清香。",
      en: "“Pounded tea”—mortar-ground tea leaves, roasted sesame, and herbs whisked with hot water."
    },
    note: {
      zh: "客家人待客最溫暖的慢儀式，一邊輪流研磨一邊安靜聊天。",
      en: "Ancient communal Hakka tea tradition uniting mortar craft, aroma, and conversation."
    },
    query: "\"擂茶\" Hakka leicha tea"
  },
  {
    id: "qilou",
    term: "Qílóu",
    script: "騎樓",
    pron: "chee-loh",
    origin: { zh: "台灣建築", en: "Taiwanese Architecture" },
    tag: "gathering",
    meaning: {
      zh: "沿街屋一樓退縮留出的有頂長廊，替烈日與驟雨中的行人留出一條可遮蔭的步行街。",
      en: "Covered street-level colonnade extending from shopfronts—shading pedestrians from sun and rain."
    },
    note: {
      zh: "廣稱「騎樓」（台灣）或「五腳基」（星馬），是亞熱帶最體貼的公共空間。",
      en: "Subtropical architectural generosity known as five-foot way in Southeast Asia."
    },
    query: "\"騎樓\" qilou Taiwan architecture"
  },
  {
    id: "huazhuan",
    term: "Huāzhuān",
    script: "老花磚",
    pron: "low hwah-jwahn",
    origin: { zh: "台灣建築", en: "Taiwanese Architecture" },
    tag: "craft",
    meaning: {
      zh: "台灣百年老宅立面與玄關鑲嵌的彩色馬約利卡瓷磚，每一方幾何花卉都是時代願望。",
      en: "Hand-pressed ornamental majolica tiles adorning historic Taiwanese eaves and doorways."
    },
    note: {
      zh: "1910–1930 年代風行台灣，常寓意平安、長壽、繁盛與家庭祝福。",
      en: "Beloved early-20th-century architectural tiles preserved across Taiwan."
    },
    query: "\"台灣老花磚\" majolica tiles Taiwan"
  },
  {
    id: "tiechuanghua",
    term: "Tiěchuānghuā",
    script: "鐵窗花",
    pron: "tyeh-chwahng-hwah",
    origin: { zh: "台灣建築", en: "Taiwanese Architecture" },
    tag: "craft",
    meaning: {
      zh: "師傅以鐵條彎焊出山水、音符、富士山與幾何紋樣的防盜窗，把安全感變成街頭詩行。",
      en: "Decorative wrought-iron window grilles welded into silhouettes of peaks, flowers, and music notes."
    },
    note: {
      zh: "戰後台灣街區獨有的平民金屬工藝，在暮光中投出細緻影子。",
      en: "Mid-century Taiwanese neighborhood ironwork transforming utility into street poetry."
    },
    query: "\"鐵窗花\" Taiwan iron window grilles"
  },
  {
    id: "phong-piann",
    term: "Phòng-piánn",
    script: "膨餅",
    pron: "puhng-byahng",
    origin: { zh: "台語・台灣飲食", en: "Taiwanese Food" },
    tag: "warmth",
    meaning: {
      zh: "中空如月、裡頭塗著薄薄黑糖的府城膨餅，敲開煎一顆麻油蛋，是老一輩溫補的愛。",
      en: "Hollow caramelized puff pastry from Tainan—light as air, traditionally filled with dark sugar."
    },
    note: {
      zh: "俗稱「膨餅」，見證台南昔日製糖風華與月子溫補的體貼習俗。",
      en: "Classic Tainan confection recalling Taiwan’s heritage sugar industry."
    },
    query: "\"澎餅\" 膨餅 Tainan pastry"
  },
  {
    id: "guihua-niang",
    term: "Guìhuā niàng",
    script: "桂花釀",
    pron: "gway-hwah nyahng",
    origin: { zh: "華語飲食", en: "Chinese & Taiwanese" },
    tag: "warmth",
    meaning: {
      zh: "將秋日剛落下的金桂花與蜂蜜、冰糖密封罐中，把轉瞬即逝的十月花香留給冬天熱水。",
      en: "Autumn osmanthus blossoms preserved gently in honey so October’s scent warms winter tea."
    },
    note: {
      zh: "花期極短、雨打即落，用時間釀存香氣正是華人季節美學的巧思。",
      en: "Capturing fleeting autumn osmanthus fragrance inside golden syrup for year-round tea."
    },
    query: "\"桂花釀\" osmanthus honey Taiwan"
  },
  {
    id: "suya",
    term: "Sùyǎ",
    script: "素雅",
    pron: "soo-yah",
    origin: { zh: "漢語美學", en: "Chinese Aesthetics" },
    tag: "craft",
    meaning: {
      zh: "沒有金碧輝煌與刺眼對比，靠比例、材質本色與恰當留白展現出安靜的耐看。",
      en: "Unadorned grace—relying on quiet proportion and honest texture rather than bright ornament."
    },
    note: {
      zh: "適合形容一間棉麻茶室、一件素白青瓷，或一位不搶話的舊友。",
      en: "Refined restraint valued across East Asian ceramics, dress, and interior craft."
    },
    query: "\"素雅\" Chinese aesthetic term"
  },
  {
    id: "shuzhan",
    term: "Shūzhǎn",
    script: "舒展",
    pron: "shoo-jahn",
    origin: { zh: "漢語體感", en: "Chinese Language" },
    tag: "solitude",
    meaning: {
      zh: "像久坐後終於伸開雙臂，或茶葉在熱水中緩緩展開原本蜷縮的葉片。",
      en: "To unfurl comfortably—like curled tea leaves opening slowly inside warm water, or easing shoulders."
    },
    note: {
      zh: "既有身體放鬆之意，亦常形容心情終於得以自然打開。",
      en: "Used both for physical ease and dry tea leaves relaxing in the teapot."
    },
    query: "\"舒展\" Chinese meaning"
  },
  {
    id: "sonmat",
    term: "Sonmat",
    script: "손맛",
    pron: "sohn-maht",
    origin: { zh: "韓文", en: "Korean" },
    tag: "warmth",
    meaning: {
      zh: "「手味」——同一道食譜由媽媽或老店主親手拌出的那股無法複製的家常溫度。",
      en: "“Hand-taste”—the unmistakable warmth an experienced cook’s hands lend to simple dishes."
    },
    note: {
      zh: "由 son（手）與 mat（味道）組成，亦指釣魚上鉤或手作成功時的爽快手感。",
      en: "Literally “hand flavor”; also describes the satisfying tug of a craft or fishing line."
    },
    query: "\"sonmat\" 손맛 Korean meaning"
  },
  {
    id: "seollem",
    term: "Seollem",
    script: "설렘",
    pron: "suhl-lehm",
    origin: { zh: "韓文", en: "Korean" },
    tag: "warmth",
    meaning: {
      zh: "在初雪落下、出發旅行或收到一封還沒拆的信之前，胸口輕輕撲騰的小期待。",
      en: "A soft fluttering anticipation before first snow, a long-awaited trip, or meeting someone dear."
    },
    note: {
      zh: "動詞 seolleda 的名詞形，語氣純淨輕盈，不同於焦慮的緊張。",
      en: "Noun form of seolleda—light, hopeful excitement rather than anxious nerves."
    },
    query: "\"seollem\" 설렘 Korean meaning"
  },
  {
    id: "meot",
    term: "Meot",
    script: "멋",
    pron: "muht",
    origin: { zh: "韓文", en: "Korean" },
    tag: "craft",
    meaning: {
      zh: "不靠昂貴標籤而自然流露出的韻致、留白與自在節奏，像是朝鮮白瓷的曲線。",
      en: "Unforced elegance and quiet poise—grace worn lightly without loud display."
    },
    note: {
      zh: "韓語獨有審美詞，常與 mat（美味）並提為「味與韻」。",
      en: "Classic Korean aesthetic counterpart to mat (taste), denoting tasteful poise."
    },
    query: "\"meot\" 멋 Korean aesthetics"
  },
  {
    id: "pungnyu",
    term: "Pungnyu",
    script: "풍류",
    pron: "poong-nyoo",
    origin: { zh: "韓文", en: "Korean" },
    tag: "wander",
    meaning: {
      zh: "順著風聲與水流在山亭裡賞月聽琴的悠然生活態度，不急著向世俗交差。",
      en: "Unbuttoned enjoyment of wind, moon, verse, and music in easy company with nature."
    },
    note: {
      zh: "對應漢字「風流」，在朝鮮時代儒生文化裡指灑脫而懂得休止的節拍。",
      en: "Sino-Korean “wind and flow,” honoring leisurely communion with nature and art."
    },
    query: "\"pungnyu\" 풍류 Korean meaning"
  },
  {
    id: "yeoubi",
    term: "Yeoubi",
    script: "여우비",
    pron: "yuh-oo-bee",
    origin: { zh: "韓文", en: "Korean" },
    tag: "light",
    meaning: {
      zh: "大太陽下忽然落下的短暫細雨，韓國傳說裡說是狐狸出嫁那天掉下的歡喜淚。",
      en: "A brief sunshower—“fox rain,” linked in Korean folklore to a sunlit sky’s passing tears."
    },
    note: {
      zh: "與日文「狐の嫁入り」奇巧呼應的東亞共享天候神話。",
      en: "Literally “fox rain”; echoes Japanese folklore about sunlit passing showers."
    },
    query: "\"yeoubi\" 여우비 Korean sunshower"
  },
  {
    id: "ggotbi",
    term: "Kkotbi",
    script: "꽃비",
    pron: "kkoht-bee",
    origin: { zh: "韓文", en: "Korean" },
    tag: "light",
    meaning: {
      zh: "春日一場微風或細雨吹落滿天櫻瓣，宛如花朵正下成一場粉白的雨。",
      en: "“Flower rain”—wind-scattered spring petals drifting softly down like pale snowfall."
    },
    note: {
      zh: "由 kkot（花）與 bi（雨）組成，畫面極為清朗短暫。",
      en: "Compound of kkot (flower) and bi (rain), marking late spring’s brief curtain."
    },
    query: "\"꽃비\" kkotbi Korean meaning"
  },
  {
    id: "kkotsaemchuwi",
    term: "Kkotsaemchuwi",
    script: "꽃샘추위",
    pron: "kkoht-sehm-choo-wee",
    origin: { zh: "韓文", en: "Korean" },
    tag: "nature",
    meaning: {
      zh: "「嫉妒花開的寒意」——春天花苞將綻時突然殺回來的那兩三天冷空氣。",
      en: "“Flower-envying chill”—a brief cold snap returning just as spring blossoms start to open."
    },
    note: {
      zh: "韓國人常把倒春寒擬人化為冬寒捨不得花朵搶走春天。",
      en: "Folklore-tinted meteorological term describing Korea’s classic late-spring cold snap."
    },
    query: "\"꽃샘추위\" kkotsaemchuwi meaning"
  },
  {
    id: "noreul",
    term: "Noeul",
    script: "노을",
    pron: "noh-ool",
    origin: { zh: "韓文", en: "Korean" },
    tag: "light",
    meaning: {
      zh: "黃昏與破曉之際將整片雲層和漢江水色染成橘粉與紫紅的溫柔霞光。",
      en: "Dawn or evening sky flush—rose, amber, and violet reflected warmly over roofs and rivers."
    },
    note: {
      zh: "常見於韓國現代詩與歌謠，帶點靜靜目送一天的尾韻。",
      en: "Evokes the fleeting painted horizon of twilight across Korean cities and coasts."
    },
    query: "\"노을\" noeul Korean twilight"
  },
  {
    id: "saebyeok",
    term: "Saebyeok",
    script: "새벽",
    pron: "seh-byuhk",
    origin: { zh: "韓文", en: "Korean" },
    tag: "solitude",
    meaning: {
      zh: "深夜最靜之後、天色尚未泛白前的拂曉時段，世界安靜得像只剩你的呼吸。",
      en: "The hushed small hours before dawn—quiet enough to hear distant trains and your own thoughts."
    },
    note: {
      zh: "韓國文學與電影裡最常承載坦白、思念與孤獨微光的時間帶。",
      en: "Intimate threshold hour between deep night and first morning light."
    },
    query: "\"새벽\" saebyeok Korean dawn"
  },
  {
    id: "geurium",
    term: "Geurium",
    script: "그리움",
    pron: "goo-ree-oom",
    origin: { zh: "韓文", en: "Korean" },
    tag: "memory",
    meaning: {
      zh: "一種緩慢而溫厚的想念，不急著撕心裂肺，只是把遠方的人和舊日子安靜放在心裡。",
      en: "Quiet longing—a tender ache for absent friends, faded seasons, or a place left behind."
    },
    note: {
      zh: "動詞 geuripta（想念／描繪）延伸，彷彿把回憶輕輕畫回眼前。",
      en: "Gentle, poetic noun spanning nostalgia and affectionate absence."
    },
    query: "\"그리움\" geurium Korean meaning"
  },
  {
    id: "siwonhada",
    term: "Siwonhada",
    script: "시원하다",
    pron: "shee-wohn-hah-dah",
    origin: { zh: "韓文", en: "Korean" },
    tag: "warmth",
    meaning: {
      zh: "不只指冰涼——泡進滾燙熱湯或喝下一碗熱辣牛骨湯時長呼一口氣，也叫清爽暢快。",
      en: "Refreshing relief—used both for a cool breeze and for the sigh of warmth after hot soup."
    },
    note: {
      zh: "體現韓語把「涼意」與「鬱結舒通的暢快」融為一體的獨特體感。",
      en: "Famously paradoxical Korean sensation spanning crisp chill and cozy, soothing release."
    },
    query: "\"시원하다\" siwonhada Korean meaning"
  },
  {
    id: "bapsim",
    term: "Bapsim",
    script: "밥심",
    pron: "bahp-shim",
    origin: { zh: "韓文", en: "Korean" },
    tag: "warmth",
    meaning: {
      zh: "「飯力」——一碗熱騰騰米飯所撐起來的踏實元氣與面對長日的內在底氣。",
      en: "“Rice-strength”—the grounded energy and calm steadiness that comes from eating a warm meal."
    },
    note: {
      zh: "由 bap（米飯）與 sim（力氣）組成，體現韓國「問候先問吃飽沒」的照料文化。",
      en: "Reflects Korean hospitality centered on warm bowls as emotional care."
    },
    query: "\"밥심\" bapsim Korean meaning"
  },
  {
    id: "doldam",
    term: "Doldam",
    script: "돌담",
    pron: "dohl-dahm",
    origin: { zh: "韓文", en: "Korean" },
    tag: "craft",
    meaning: {
      zh: "不用水泥，僅靠手選圓扁火山石或石塊彼此楔合堆成的矮牆，讓強風自然穿過石縫。",
      en: "Dry-stacked stone wall built without mortar—letting island wind pass harmlessly through its gaps."
    },
    note: {
      zh: "濟州島玄武岩黑石牆最為知名，既防風又留出溫柔的視線透孔。",
      en: "Iconic on Jeju Island, where porous basalt walls bend with typhoons rather than breaking."
    },
    query: "\"돌담\" Jeju stone wall Korea"
  },
  {
    id: "hanok",
    term: "Hanok",
    script: "한옥",
    pron: "hah-nohk",
    origin: { zh: "韓文", en: "Korean" },
    tag: "craft",
    meaning: {
      zh: "順應山勢與四季搭建的傳統韓屋：冬天有地熱暖炕（ondol），夏天有架高木廊（daecheong）。",
      en: "Traditional Korean courtyard house pairing winter heated floors with breezy summer timber halls."
    },
    note: {
      zh: "「背山臨水」與雙季調節智慧，使房屋隨著天氣呼吸。",
      en: "Climate-responsive timber architecture harmonizing stone, clay, pine, and courtyards."
    },
    query: "\"hanok\" 한옥 Korean architecture"
  },
  {
    id: "ondol",
    term: "Ondol",
    script: "온돌",
    pron: "ohn-dohl",
    origin: { zh: "韓文", en: "Korean" },
    tag: "warmth",
    meaning: {
      zh: "「溫石」——把灶火餘熱導入地板下石板煙道，讓寒冷冬夜從腳底慢慢暖上整間屋子。",
      en: "Traditional underfloor heating channeling hearth warmth gently through flat foundation stones."
    },
    note: {
      zh: "流傳逾千年，現代韓國公寓仍沿用熱水地暖保留這份踏實暖意。",
      en: "Ancient radiant heating system turning kitchen fires into all-night bedroom warmth."
    },
    query: "\"ondol\" 온돌 Korean floor heating"
  },
  {
    id: "maru",
    term: "Daecheong-maru",
    script: "대청마루",
    pron: "deh-chuhng mah-roo",
    origin: { zh: "韓文", en: "Korean" },
    tag: "gathering",
    meaning: {
      zh: "韓屋中央抬高、向前後庭院敞開的木板穿堂，是夏天午睡與聽雨聊天的最涼爽角落。",
      en: "Elevated open wooden hall linking a hanok’s rooms—catching summer cross-breezes and rain views."
    },
    note: {
      zh: "「大廳地板」之意，冬季閉窗擋風，夏季全開化為自然涼亭。",
      en: "Breezy timber heart of a traditional Korean home bridging indoor and courtyard."
    },
    query: "\"대청마루\" daecheong maru hanok"
  },
  {
    id: "jangdokdae",
    term: "Jangdokdae",
    script: "장독대",
    pron: "jahng-dohk-deh",
    origin: { zh: "韓文", en: "Korean" },
    tag: "craft",
    meaning: {
      zh: "陽光明亮庭院一角整齊排開的紅褐陶甕台，靜靜守護醬油、大醬與辣椒醬發酵的季節。",
      en: "Sunlit courtyard terrace of breathing clay crocks slowly fermenting soy sauce and pastes."
    },
    note: {
      zh: "每口甕都能隨空氣微微呼吸，承載家庭世代累積的時間風味。",
      en: "Signature platform of breathable onggi jars anchoring Korean household fermentation."
    },
    query: "\"jangdokdae\" 장독대 Korean crocks"
  },
  {
    id: "kimjang",
    term: "Kimjang",
    script: "김장",
    pron: "keem-jahng",
    origin: { zh: "韓文", en: "Korean" },
    tag: "gathering",
    meaning: {
      zh: "入冬前鄰里與家人圍坐一起醃製過冬泡菜的兩天勞作，歡笑與辣椒香氣寫入聯合國遺產。",
      en: "Late-autumn communal gathering to prepare and share winter kimchi across families and neighbors."
    },
    note: {
      zh: "2013 年登錄聯合國無形文化遺產，將禦寒準備轉化為一年一度的團聚。",
      en: "UNESCO-listed seasonal tradition transforming food preservation into warm solidarity."
    },
    query: "\"kimjang\" 김장 UNESCO Korea"
  },
  {
    id: "dancheong",
    term: "Dancheong",
    script: "단청",
    pron: "dahn-chuhng",
    origin: { zh: "韓文", en: "Korean" },
    tag: "craft",
    meaning: {
      zh: "宮殿與古剎木構屋簷下繁複而克制的五色彩繪，既防蛀防腐，也把仰望的天空點亮。",
      en: "Traditional polychrome mineral painting beneath temple and palace eaves, shielding cedar wood."
    },
    note: {
      zh: "漢字「丹青」，以青、赤、黃、白、黑五色調和出莊重韻律。",
      en: "Protective architectural pigment work spanning historic Korean timber eaves."
    },
    query: "\"dancheong\" 단청 Korean temple art"
  },
  {
    id: "baekja",
    term: "Baekja",
    script: "백자",
    pron: "behk-jah",
    origin: { zh: "韓文", en: "Korean" },
    tag: "craft",
    meaning: {
      zh: "朝鮮時代崇尚簡樸的素白瓷器，尤以微帶不對稱弧度的「月亮壺」（달항아리）最為靜美。",
      en: "Joseon white porcelain—celebrated especially in softly asymmetric moon jars (dalhangari)."
    },
    note: {
      zh: "兩半圓胚接合燒製，略微傾斜的輪廓反而像呼吸著的滿月。",
      en: "Famous moon jars join two hand-thrown halves, prized for calm, subtle imperfection."
    },
    query: "\"baekja\" 달항아리 moon jar Korea"
  },
  {
    id: "cheongja",
    term: "Cheongja",
    script: "청자",
    pron: "chuhng-jah",
    origin: { zh: "韓文", en: "Korean" },
    tag: "craft",
    meaning: {
      zh: "高麗時代的翡色青瓷，在陰柔光線裡泛出如翡翠或雨後晴空般透明的灰綠光澤。",
      en: "Goryeo celadon—famed for its translucent kingfisher-green glaze (bisaek) and inlaid cranes."
    },
    note: {
      zh: "獨特「鑲嵌技法」（sanggam）將黑白土線填入刻紋，燒出清朗詩意。",
      en: "Celebrated for delicate sanggam inlay motifs of clouds, reeds, and gliding cranes."
    },
    query: "\"cheongja\" 고려청자 Goryeo celadon"
  },
  {
    id: "pumasi",
    term: "Pumasi",
    script: "품앗이",
    pron: "poom-ah-shee",
    origin: { zh: "韓文", en: "Korean" },
    tag: "gathering",
    meaning: {
      zh: "農忙或建屋時村鄰互相「借出力氣」而不計工資的互助默契，今日幫你、明日幫我。",
      en: "Traditional reciprocal labor exchange—neighbors lending hands during harvest without keeping bills."
    },
    note: {
      zh: "展現鄉村「彼此輪流靠一下」的溫厚信任網。",
      en: "Longstanding Korean custom of balanced neighborly teamwork."
    },
    query: "\"pumasi\" 품앗이 Korean tradition"
  },
  {
    id: "dalbit",
    term: "Dalbit",
    script: "달빛",
    pron: "dahl-beet",
    origin: { zh: "韓文", en: "Korean" },
    tag: "light",
    meaning: {
      zh: "靜靜灑落在韓屋瓦溝與泥地上的柔和月光，清冽而帶點懷舊銀意。",
      en: "Silver moonlight resting calmly across tiled eaves, stone paths, and dark courtyard pines."
    },
    note: {
      zh: "韓國詩歌中常與夜風、桂花與靜坐獨飲相伴。",
      en: "Simple compound of dal (moon) and bit (light), cherished in Korean lyric tradition."
    },
    query: "\"달빛\" dalbit Korean moonlight"
  },
  {
    id: "baram",
    term: "Sanbaram",
    script: "산바람",
    pron: "sahn-bah-rahm",
    origin: { zh: "韓文", en: "Korean" },
    tag: "nature",
    meaning: {
      zh: "傍晚沿著山坡往下溜進小巷裡的涼爽山風，帶著松葉與乾草的清新氣息。",
      en: "Evening mountain breeze sliding gently down wooded slopes into warming valley towns."
    },
    note: {
      zh: "「산」（山）與「바람」（風）結合；韓語亦常用「바람 쐬다」形容出門吹風散心。",
      en: "Echoes baram ssoeda (“going out to air oneself in the breeze”) for clearing one’s head."
    },
    query: "\"산바람\" Korean breeze meaning"
  },
  {
    id: "thuong",
    term: "Thương",
    script: "Thương",
    pron: "tuh-uhng",
    origin: { zh: "越南文", en: "Vietnamese" },
    tag: "warmth",
    meaning: {
      zh: "介於愛意、心疼、溫柔體恤與默默牽掛之間的情感，比「愛」更沉靜也更日常。",
      en: "A tender, everyday blend of affection, empathy, and quiet protective care—softer than passionate love."
    },
    note: {
      zh: "越南人形容長輩、故友與伴侶最深厚耐讀的情感詞彙。",
      en: "Nuanced Vietnamese emotion blending fondness, compassion, and unspoken steadiness."
    },
    query: "\"thương\" Vietnamese word meaning"
  },
  {
    id: "nho",
    term: "Nhớ",
    script: "Nhớ",
    pron: "nyuh",
    origin: { zh: "越南文", en: "Vietnamese" },
    tag: "memory",
    meaning: {
      zh: "同時涵蓋「記得」與「想念」兩個意思——因為把一個人記得太深，於是自然開始想念。",
      en: "Unites “to remember” and “to miss”—because holding someone closely in memory becomes longing."
    },
    note: {
      zh: "簡短一字道盡記憶與思念原是同一件事的兩面。",
      en: "Remarkably concise Vietnamese verb fusing memory and affectionate absence."
    },
    query: "\"nhớ\" Vietnamese remember miss"
  },
  {
    id: "binh-yen",
    term: "Bình yên",
    script: "Bình yên",
    pron: "bin yen",
    origin: { zh: "越南文", en: "Vietnamese" },
    tag: "solitude",
    meaning: {
      zh: "沒有劇烈波瀾的平靜安穩，像雨後的湖面或午後光影緩慢移動的老屋廊下。",
      en: "Unruffled peace—stillness inside an ordinary afternoon where nothing urgent presses in."
    },
    note: {
      zh: "漢字借詞「平安」演化出的柔軟語氣，常用來祝福生活節奏。",
      en: "Sino-Vietnamese cognate evoking gentle, settled quietude."
    },
    query: "\"bình yên\" Vietnamese meaning"
  },
  {
    id: "tri-ky",
    term: "Tri kỷ",
    script: "Tri kỷ",
    pron: "tree kee",
    origin: { zh: "越南文", en: "Vietnamese" },
    tag: "gathering",
    meaning: {
      zh: "懂你沉默裡真正的話、跨越歲月與距離仍相通的那位知己。",
      en: "A rare kindred soul who understands your unspoken pace without needing constant words."
    },
    note: {
      zh: "源自漢字「知己」，在越南詩歌與咖啡館對話中仍常被珍重提起。",
      en: "Sino-Vietnamese literary term for deep, enduring mutual understanding."
    },
    query: "\"tri kỷ\" Vietnamese meaning"
  },
  {
    id: "duyen",
    term: "Duyên",
    script: "Duyên",
    pron: "zwen",
    origin: { zh: "越南文", en: "Vietnamese" },
    tag: "memory",
    meaning: {
      zh: "人與人、城市與季節之間說不清道不明卻剛好交會的那一點緣分與韻味。",
      en: "Graceful affinity or fate—the quiet charm that brings certain people and moments together."
    },
    note: {
      zh: "既指「緣分」，也形容一個人自然耐看的氣質（có duyên）。",
      en: "Rooted in Buddhist pratītyasamutpāda (“conditionality”); also means understated charm."
    },
    query: "\"duyên\" Vietnamese meaning"
  },
  {
    id: "mua-phun",
    term: "Mưa phùn",
    script: "Mưa phùn",
    pron: "moo-ah foon",
    origin: { zh: "越南文", en: "Vietnamese" },
    tag: "nature",
    meaning: {
      zh: "河內春初飄浮在半空中的極細冷雨霧，不急著落下，把老街梧桐與牆面染成溫潤濕意。",
      en: "Fine drifting spring drizzle typical of northern Vietnam, wrapping mossy walls in gentle damp."
    },
    note: {
      zh: "常在農曆春節前後籠罩河內，與潮濕石階及熱咖啡氣味深深相連。",
      en: "Signature late-winter/spring weather of Hanoi and the Red River Delta."
    },
    query: "\"mưa phùn\" Hanoi spring drizzle"
  },
  {
    id: "suong-mu",
    term: "Sương mù",
    script: "Sương mù",
    pron: "soo-uhng moo",
    origin: { zh: "越南文", en: "Vietnamese" },
    tag: "solitude",
    meaning: {
      zh: "清晨覆蓋大叻松林與沙壩梯田的厚實雲霧，讓人像走在尚未全醒的夢境裡。",
      en: "Deep morning mist draping highland pine hills and terraced valleys in hushed silver."
    },
    note: {
      zh: "越南高地詩意風景代表，把喧鬧街市暫時隔絕在白霧之外。",
      en: "Iconic imagery of Dalat and Sapa mornings before high sun burns away the fog."
    },
    query: "\"sương mù\" Vietnam mist"
  },
  {
    id: "non-la",
    term: "Nón lá",
    script: "Nón lá",
    pron: "nohn lah",
    origin: { zh: "越南文", en: "Vietnamese" },
    tag: "craft",
    meaning: {
      zh: "棕櫚葉編縫而成的圓錐斗笠，既遮烈日也擋驟雨，像一頂隨身帶著走的小屋簷。",
      en: "Conical palm-leaf hat stitched neatly over bamboo hoops—a portable roof against sun and monsoon."
    },
    note: {
      zh: "部分會安與順化手工斗笠（nón bài thơ）迎光還能看見夾層裡的詩句與蓮影。",
      en: "Poetry hats (nón bài thơ) from Huế hide delicate paper verses revealed against sunlight."
    },
    query: "\"nón lá\" bài thơ Vietnamese hat"
  },
  {
    id: "ca-phe-phim",
    term: "Cà phê phin",
    script: "Cà phê phin",
    pron: "kah feh feen",
    origin: { zh: "越南文", en: "Vietnamese" },
    tag: "solitude",
    meaning: {
      zh: "小小的金屬滴濾壺坐在矮凳玻璃杯上，一滴一滴慢慢滴落的早晨五分鐘，教人不急著趕路。",
      en: "Slow drip coffee falling drop by drop through a tin filter—inviting unhurried morning stillness."
    },
    note: {
      zh: "受法式濾器影響後在地化，形成越南街頭獨有的慢坐風景。",
      en: "Combines French filter heritage with Vietnam’s unhurried sidewalk stool rhythm."
    },
    query: "\"cà phê phin\" Vietnamese drip coffee"
  },
  {
    id: "ao-dai",
    term: "Áo dài",
    script: "Áo dài",
    pron: "ow zye",
    origin: { zh: "越南文", en: "Vietnamese" },
    tag: "craft",
    meaning: {
      zh: "貼合肩線、兩側開衩的絲綢長衫，行走間下擺隨風輕揚，把克制與流動縫進同一件衣服。",
      en: "Flowing split-sided silk tunic worn over loose trousers—balancing poised lines with airy drift."
    },
    note: {
      zh: "字面即「長衣」，隨近代美學演變為越南極具識別度的典雅服飾。",
      en: "Literally “long dress”; celebrated for serene movement in everyday and ceremonial life."
    },
    query: "\"áo dài\" Vietnamese garment history"
  },
  {
    id: "chieu-ta",
    term: "Chiều tà",
    script: "Chiều tà",
    pron: "chee-ehw tah",
    origin: { zh: "越南文", en: "Vietnamese" },
    tag: "light",
    meaning: {
      zh: "太陽低垂、影子拉得很長的斜陽午後，是河畔散步與街燈亮起前的溫柔緩衝。",
      en: "Slanting late afternoon as sunlight tilts golden and shadows lengthen quietly down alleys."
    },
    note: {
      zh: "形容光線斜墜（「tà」意為斜落）的那一段留白時刻。",
      en: "Captures the slow hush of tilted late-day sun across courtyards and waterways."
    },
    query: "\"chiều tà\" Vietnamese afternoon"
  },
  {
    id: "sanuk",
    term: "Sanuk",
    script: "สนุก",
    pron: "sah-nook",
    origin: { zh: "泰文", en: "Thai" },
    tag: "gathering",
    meaning: {
      zh: "不是喧鬧狂歡，而是把一點輕鬆趣味與好心情自然揉進工作、吃飯與日常瑣事裡。",
      en: "Lighthearted joy—finding easy playfulness and warmth woven even into ordinary daily tasks."
    },
    note: {
      zh: "泰國文化核心哲學之一，讓漫長酷熱的日子保持柔軟彈性。",
      en: "Central Thai cultural ethos celebrating gentle enjoyment inside everyday effort."
    },
    query: "\"sanuk\" สนุก Thai meaning"
  },
  {
    id: "mai-pen-rai",
    term: "Mai pen rai",
    script: "ไม่เป็นไร",
    pron: "my pen rye",
    origin: { zh: "泰文", en: "Thai" },
    tag: "warmth",
    meaning: {
      zh: "「沒關係、別放在心上」——把突發塞車、暴雨或小失誤輕輕放下，不讓焦慮擴散。",
      en: "“It’s all right / never mind”—gracefully letting minor setbacks pass without sharpening edges."
    },
    note: {
      zh: "看似輕描淡寫，背後其實是一種保留空間與體面給彼此的生活智慧。",
      en: "Classic Thai reassurance emphasizing calm grace over needless friction."
    },
    query: "\"mai pen rai\" ไม่เป็นไร Thai philosophy"
  },
  {
    id: "jai-yen",
    term: "Jai yen",
    script: "ใจเย็น",
    pron: "jye yen",
    origin: { zh: "泰文", en: "Thai" },
    tag: "solitude",
    meaning: {
      zh: "「涼心」——面對延遲、酷熱或爭執時仍守住平靜清涼的內心節奏，不輕易急躁。",
      en: "“Cool heart”—keeping calm composure and gentle patience even when tempers or weather run hot."
    },
    note: {
      zh: "與「jai ron」（熱心／急躁）相對，是泰國最看重的情緒修養。",
      en: "Contrasts with jai ron (“hot heart”); prized mark of quiet maturity in Thailand."
    },
    query: "\"jai yen\" ใจเย็น Thai meaning"
  },
  {
    id: "nam-jai",
    term: "Nam jai",
    script: "น้ำใจ",
    pron: "nahm jye",
    origin: { zh: "泰文", en: "Thai" },
    tag: "warmth",
    meaning: {
      zh: "「心水」——像主動遞來一杯涼水那樣，不計算回報、發自本能的慷慨與體貼。",
      en: "“Water of the heart”—unprompted kindness and hospitality poured freely without expecting return."
    },
    note: {
      zh: "由 nam（水）與 jai（心）組成，源自熱帶旅程裡一杯清水的珍貴。",
      en: "Literally “water of the heart,” reflecting generous hospitality in tropical heat."
    },
    query: "\"nam jai\" น้ำใจ Thai meaning"
  },
  {
    id: "khit-thueng",
    term: "Khit thueng",
    script: "คิดถึง",
    pron: "keet toong",
    origin: { zh: "泰文", en: "Thai" },
    tag: "memory",
    meaning: {
      zh: "「想到抵達你」——想念遠方的人、舊街角或童年的味道，語感柔和而真誠。",
      en: "“Thinking until reaching you”—a warm, plainspoken way to say you miss someone or a place."
    },
    note: {
      zh: "字面由「想」（khit）與「到達」（thueng）構成，充滿距離感裡的牽掛。",
      en: "Compound of khit (“think”) and thueng (“reach/arrive at”), giving longing tender motion."
    },
    query: "\"คิดถึง\" khit thueng Thai"
  },
  {
    id: "loy-krathong",
    term: "Loy krathong",
    script: "ลอยกระทง",
    pron: "loy krah-tohng",
    origin: { zh: "泰文", en: "Thai" },
    tag: "light",
    meaning: {
      zh: "水燈節滿月夜裡，將摺好的香蕉葉花燈輕輕放上河面，看著燭火把舊歲煩憂悄悄帶遠。",
      en: "Floating lotus-shaped leaf lanterns upon calm moonlit rivers, releasing worries gently downstream."
    },
    note: {
      zh: "每年泰曆十二月滿月舉行，既是謝水儀式，也是一場寧靜光影盛宴。",
      en: "Annual full-moon river festival honoring waterways and letting go of past burdens."
    },
    query: "\"Loy Krathong\" ลอยกระทง Thailand"
  },
  {
    id: "ruean-thai",
    term: "Ruean thai",
    script: "เรือนไทย",
    pron: "roo-ahn tye",
    origin: { zh: "泰文", en: "Thai" },
    tag: "craft",
    meaning: {
      zh: "高腳架空、斜頂深簷的傳統柚木屋，讓季風從地板下吹過、雨水順利滑離木廊。",
      en: "Elevated teakwood house with steep eaves and breezy verandas tailored to monsoons and shade."
    },
    note: {
      zh: "常採榫卯拼組，甚至能在河漲或搬家時整棟拆解重建。",
      en: "Traditional modular teak architecture built without nails to breathe with tropical rain."
    },
    query: "\"ruean thai\" เรือนไทย architecture"
  },
  {
    id: "phuang-malai",
    term: "Phuang malai",
    script: "พวงมาลัย",
    pron: "poo-ahng mah-lye",
    origin: { zh: "泰文", en: "Thai" },
    tag: "craft",
    meaning: {
      zh: "以茉莉花苞、萬壽菊與玫瑰細線串成的芳香花環，常獻給長輩、祭壇或掛在車窗邊祈平安。",
      en: "Hand-strung garland of jasmine buds, marigolds, and petals offered as quiet respect and blessing."
    },
    note: {
      zh: "晨市裡常見老人低頭穿針引花，將短暫鮮花化作一整日的清香祝福。",
      en: "Traditional Thai floral craft honoring hospitality, journeys, and elders."
    },
    query: "\"phuang malai\" พวงมาลัย Thailand"
  },
  {
    id: "gotong-royong",
    term: "Gotong royong",
    script: "Gotong royong",
    pron: "goh-tohng roh-yohng",
    origin: { zh: "印尼文・馬來文", en: "Indonesian / Malay" },
    tag: "gathering",
    meaning: {
      zh: "村里修路、搭棚或搬家時大家一起伸手抬起來的集體互助，不靠工資而靠共同歸屬。",
      en: "Communal mutual aid—neighbors pitching in together to lift a shared task as one neighborhood."
    },
    note: {
      zh: "印尼與馬來群島長久傳承的社群倫理，常見於婚禮、稻收與重建家園。",
      en: "Deeply rooted archipelago ethic of shared voluntary effort."
    },
    query: "\"gotong royong\" Indonesian meaning"
  },
  {
    id: "santai",
    term: "Santai",
    script: "Santai",
    pron: "sahn-tie",
    origin: { zh: "印尼文・馬來文", en: "Indonesian / Malay" },
    tag: "solitude",
    meaning: {
      zh: "把肩膀鬆下來、不趕時程的自在節奏，像午後海風吹過棕櫚葉底的吊床。",
      en: "Unrushed, easygoing calm—letting shoulders drop and time loosen its grip for a while."
    },
    note: {
      zh: "常說「santai aja」（放輕鬆就好），提醒彼此不必把每分鐘都填滿。",
      en: "Everyday Indonesian and Malay invitation to slow down without guilt."
    },
    query: "\"santai\" Indonesian Malay meaning"
  },
  {
    id: "senja",
    term: "Senja",
    script: "Senja",
    pron: "sen-jah",
    origin: { zh: "印尼文・馬來文", en: "Indonesian / Malay" },
    tag: "light",
    meaning: {
      zh: "日落前後那二十分鐘被染成琥珀與紫灰的黃昏時分，也是印尼散文與咖啡館最愛的詞。",
      en: "Dusk—the hushed indigo-amber hinge between sunlit afternoon and lantern-lit evening."
    },
    note: {
      zh: "衍生詞「penikmat senja」專門用來形容愛看日落發呆的人。",
      en: "Beloved poetic word across Indonesian literature and quiet beachside cafés."
    },
    query: "\"senja\" Indonesian dusk meaning"
  },
  {
    id: "gerimis",
    term: "Gerimis",
    script: "Gerimis",
    pron: "guh-ree-mis",
    origin: { zh: "印尼文・馬來文", en: "Indonesian / Malay" },
    tag: "nature",
    meaning: {
      zh: "細柔無聲的熱帶毛毛雨，既不會讓人狼狽躲雨，又剛剛好沖淡午後燥熱。",
      en: "Gentle tropical drizzle—soft enough to keep walking through while cooling warm city air."
    },
    note: {
      zh: "常伴隨潮濕泥土香與路邊熱茶攤的蒸氣出現。",
      en: "Evokes quiet, cool pauses amidst humid equatorial afternoons."
    },
    query: "\"gerimis\" Indonesian Malay drizzle"
  },
  {
    id: "ngabuburit",
    term: "Ngabuburit",
    script: "Ngabuburit",
    pron: "ngah-boo-boo-rit",
    origin: { zh: "印尼文（巽他語）", en: "Indonesian (Sundanese)" },
    tag: "gathering",
    meaning: {
      zh: "齋戒月黃昏前那段悠閒打發等待時間的散步：逛街、看海、買小點心，靜候日落開齋。",
      en: "Unhurried wandering or gathering during the late-afternoon wait before sunset breaks the fast."
    },
    note: {
      zh: "源自西爪哇巽他語 burit（黃昏），已成為全國共享的溫暖日常詞。",
      en: "From Sundanese burit (“late afternoon”), widely adopted across Indonesia during Ramadan."
    },
    query: "\"ngabuburit\" Sundanese etymology"
  },
  {
    id: "mudik",
    term: "Mudik",
    script: "Mudik",
    pron: "moo-deek",
    origin: { zh: "印尼文", en: "Indonesian" },
    tag: "wander",
    meaning: {
      zh: "歲末佳節時數千萬人帶著行李與伴手禮啟程返鄉，重新聽見童年屋簷下的方言與笑聲。",
      en: "The great annual journey back to one’s hometown—retracing roads home for family holidays."
    },
    note: {
      zh: "詞源與「往上游（udik）歸去」相關，成為印尼最動人的年度團圓遷徙。",
      en: "Historically linked to udik (“upstream/interior”), marking joyful homeward return."
    },
    query: "\"mudik\" Indonesian etymology"
  },
  {
    id: "silaturahmi",
    term: "Silaturahmi",
    script: "Silaturahmi",
    pron: "see-lah-too-rah-mee",
    origin: { zh: "印尼文・馬來文", en: "Indonesian / Malay" },
    tag: "gathering",
    meaning: {
      zh: "不為談生意也不必等節日，單純串門子喝杯茶、細細維繫彼此情感聯繫的長久來往。",
      en: "Tending ties of kinship and friendship simply by visiting, checking in, and sharing a cup."
    },
    note: {
      zh: "源自阿拉伯語語根，深植於東南亞穆斯林社群的日常好客文化。",
      en: "Adapted from Arabic silat al-rahim, naming warm maintenance of human bonds."
    },
    query: "\"silaturahmi\" Indonesian meaning"
  },
  {
    id: "teduh",
    term: "Teduh",
    script: "Teduh",
    pron: "tuh-dooh",
    origin: { zh: "印尼文・馬來文", en: "Indonesian / Malay" },
    tag: "solitude",
    meaning: {
      zh: "既指大樹蔭下涼爽避陽之處，也形容一個人眼神安靜、讓人待在旁邊就覺得安心。",
      en: "Shaded calm—describing both cool shelter under a tree and a person whose presence brings peace."
    },
    note: {
      zh: "自然避暑的觸感與溫柔安定的氣質收進同一個詞裡。",
      en: "Links leafy tropical shade directly to reassuring emotional serenity."
    },
    query: "\"teduh\" Indonesian Malay meaning"
  },
  {
    id: "rembulan",
    term: "Rembulan",
    script: "Rembulan",
    pron: "ruhm-boo-lahn",
    origin: { zh: "印尼文（爪哇語源）", en: "Indonesian" },
    tag: "light",
    meaning: {
      zh: "比日常詞 bulan 更富詩意的「明月」，帶著古老爪哇夜色與庭院搖籃曲的柔和光暈。",
      en: "A lyrical, softly glowing word for the moon—favored in lullabies, verse, and quiet courtyards."
    },
    note: {
      zh: "常見於印尼民謠與散文，襯托出熱帶夜晚清澈而浪漫的靜謐。",
      en: "Poetic alternative to bulan, lending classic warmth to songs and stories."
    },
    query: "\"rembulan\" Indonesian moon poetry"
  },
  {
    id: "batik",
    term: "Batik",
    script: "Batik",
    pron: "bah-teek",
    origin: { zh: "印尼文（爪哇語）", en: "Indonesian (Javanese)" },
    tag: "craft",
    meaning: {
      zh: "以細銅壺（canting）點繪蜂蠟、再反覆浸染的織品工藝，每一道細微裂紋都無法複製。",
      en: "Wax-resist dyeing drawn painstakingly by hand—turning patience, geometry, and indigo into cloth."
    },
    note: {
      zh: "2009 年列入聯合國無形文化遺產；爪哇傳統紋樣各自承載祈福與生命寓意。",
      en: "UNESCO-listed Javanese textile art derived from a word evoking tiny dots and strokes."
    },
    query: "\"batik\" Javanese UNESCO craft"
  },
  {
    id: "sayang",
    term: "Sayang",
    script: "Sayang",
    pron: "sah-yahng",
    origin: { zh: "馬來文・印尼文", en: "Malay / Indonesian" },
    tag: "warmth",
    meaning: {
      zh: "既指「親愛的人／心疼珍惜」，在感嘆時也可表達「真可惜啊」——惜物與疼惜原是一體。",
      en: "Affectionate love, tender regard, and—when sighing—a gentle regret that something lovely was lost."
    },
    note: {
      zh: "在東南亞華語與新加坡英語裡也常作為極親切的日常愛稱使用。",
      en: "Encompasses endearment and wistful regret inside a single soft syllable pair."
    },
    query: "\"sayang\" Malay Indonesian meaning"
  },
  {
    id: "kampung",
    term: "Kampung",
    script: "Kampung",
    pron: "kahm-poong",
    origin: { zh: "馬來文・印尼文", en: "Malay / Indonesian" },
    tag: "gathering",
    meaning: {
      zh: "不只是一個村落，更是一群彼此認識門牌與孩子名字、大門常敞開的舊社區人情氣息。",
      en: "Village community—marked by familiar doorways, shared shade trees, and looking out for one another."
    },
    note: {
      zh: "在星馬「kampung spirit」已成為形容守望相助的日常佳話。",
      en: "Lives on in the phrase “kampung spirit,” honoring neighborly trust and warmth."
    },
    query: "\"kampung spirit\" Malay meaning"
  },
  {
    id: "angin",
    term: "Bayu",
    script: "Bayu",
    pron: "bah-yoo",
    origin: { zh: "馬來文・印尼文", en: "Malay / Indonesian" },
    tag: "nature",
    meaning: {
      zh: "柔和輕拂過稻田與海岸的微風，詞韻本身帶著古老詩歌的清爽氣息。",
      en: "A gentle, cool breeze drifting off sea or meadow—the poetic twin of ordinary angin (wind)."
    },
    note: {
      zh: "源自梵語 vāyu（風），在馬來詩詞與人名裡象徵輕盈自由。",
      en: "From Sanskrit vāyu; lends gentle lyricism to coastal and highland scenes."
    },
    query: "\"bayu\" Malay Indonesian breeze"
  },
  {
    id: "kopitiam",
    term: "Kopitiam",
    script: "Kopitiam",
    pron: "koh-pee-tee-ahm",
    origin: { zh: "馬來文・閩南語", en: "Malaysian / Singaporean" },
    tag: "gathering",
    meaning: {
      zh: "「咖啡店」——雲石圓桌、生熟蛋與厚厚炭烤咖椰吐司，混著三四種語言的晨間聚點。",
      en: "Traditional corner coffee shop uniting Malay kopi, Hokkien tiam (shop), and unhurried morning chatter."
    },
    note: {
      zh: "完美展現南洋跨語系融合的庶民日常空間。",
      en: "Blends Malay kopi and Hokkien tiàm (“shop”) into a beloved multicultural hangout."
    },
    query: "\"kopitiam\" etymology Malaysia Singapore"
  },
  {
    id: "kaki-lima",
    term: "Kaki lima",
    script: "Kaki lima",
    pron: "kah-kee lee-mah",
    origin: { zh: "馬來文・印尼文", en: "Malay / Indonesian" },
    tag: "gathering",
    meaning: {
      zh: "「五腳基」——沿騎樓寬約五英尺的遮雨廊道，讓行人不必頂著赤道烈陽與傾盆陣雨奔走。",
      en: "“Five-foot way”—the shaded arcade wrapping shopfronts, sheltering street life from tropical skies."
    },
    note: {
      zh: "源於 1820 年代新加坡都市規劃，後流傳至整個馬來半島與東南亞老城。",
      en: "Historic covered walkway giving subtropical towns their unhurried pedestrian pulse."
    },
    query: "\"kaki lima\" five foot way history"
  },
  {
    id: "pulang",
    term: "Pulang",
    script: "Pulang",
    pron: "poo-lahng",
    origin: { zh: "印尼文・馬來文", en: "Indonesian / Malay" },
    tag: "wander",
    meaning: {
      zh: "不只是「移動回某個地址」，而是帶著安頓感回到真正接納你的家或故鄉。",
      en: "Returning home—carrying the calm exhale of arriving back where you genuinely belong."
    },
    note: {
      zh: "比起單純說「kembali」（回來），pulang 永遠指向家的方向。",
      en: "Distinct from generic kembali (“return”) because pulang always points homeward."
    },
    query: "\"pulang\" Indonesian Malay meaning"
  },
  {
    id: "harana",
    term: "Harana",
    script: "Harana",
    pron: "hah-rah-nah",
    origin: { zh: "他加祿語（菲律賓）", en: "Tagalog" },
    tag: "gathering",
    meaning: {
      zh: "夜幕降臨後提著木吉他在窗下輕輕彈唱的傳統情歌，以歌聲代替直白告白。",
      en: "Traditional Filipino courtyard serenade sung softly beneath someone’s window at night with guitar."
    },
    note: {
      zh: "西班牙語影響與在地溫柔禮儀結合，保留了含蓄而莊重的浪漫。",
      en: "Classic courtship custom centering music, humility, and family hospitality."
    },
    query: "\"harana\" Filipino serenade tradition"
  },
  {
    id: "tadhana",
    term: "Tadhana",
    script: "Tadhana",
    pron: "tahd-hah-nah",
    origin: { zh: "他加祿語（菲律賓）", en: "Tagalog" },
    tag: "memory",
    meaning: {
      zh: "人與人之間默默交錯的命中註定或時機安排，既帶一點神秘感，也讓人學會珍惜眼前。",
      en: "Destiny or quiet fate—the unseen thread weaving chance meetings into meaningful chapters."
    },
    note: {
      zh: "常見於菲律賓詩歌與電影裡，形容無法預演卻剛好的重逢。",
      en: "Deeply poetic Tagalog word invoking destined timing and natural unfolding."
    },
    query: "\"tadhana\" Tagalog meaning"
  },
  {
    id: "ginhawa",
    term: "Ginhawa",
    script: "Ginhawa",
    pron: "geen-hah-wah",
    origin: { zh: "他加祿語（菲律賓）", en: "Tagalog" },
    tag: "warmth",
    meaning: {
      zh: "深吸一口清爽空氣後那種「日子終於鬆一口氣」的舒坦感——既是身體康泰，也是心裡安穩。",
      en: "Deep ease of breathing and living—quiet relief, well-being, and unburdened comfort."
    },
    note: {
      zh: "詞源原與「呼吸」（hininga）相通，將活得自在與自由呼吸連在一起。",
      en: "Cognate with ancient Austronesian terms for breath, life force, and relief."
    },
    query: "\"ginhawa\" Tagalog etymology"
  },
  {
    id: "takipsilim",
    term: "Takipsilim",
    script: "Takipsilim",
    pron: "tah-keep-see-leem",
    origin: { zh: "他加祿語（菲律賓）", en: "Tagalog" },
    tag: "light",
    meaning: {
      zh: "「覆上暮色的那層蓋子」——黃昏光影正在熄滅、夜幕即將蓋下來的短短片刻。",
      en: "Twilight—literally “covering darkness,” the soft hinge just before evening settles fully."
    },
    note: {
      zh: "由 takip（遮蓋）與 silim（薄暗／黑夜）組成，極富畫面感。",
      en: "Poetic compound of takip (cover) and silim (dusk/darkness)."
    },
    query: "\"takipsilim\" Tagalog twilight etymology"
  },
  {
    id: "liwanag",
    term: "Liwanag",
    script: "Liwanag",
    pron: "lee-wah-nahg",
    origin: { zh: "他加祿語（菲律賓）", en: "Tagalog" },
    tag: "light",
    meaning: {
      zh: "不只是物理亮光，也指話語終於說清楚、心結鬆開時那份透亮明朗。",
      en: "Clear brightness—covering both morning light across a room and sudden clarity of heart."
    },
    note: {
      zh: "菲律賓文化中兼具晨光、希望與透明誠懇的多層次美詞。",
      en: "Used poetically for both natural light and lucid, reassuring honesty."
    },
    query: "\"liwanag\" Tagalog meaning"
  },
  {
    id: "hinahon",
    term: "Hinahon",
    script: "Hinahon",
    pron: "hee-nah-hohn",
    origin: { zh: "他加祿語（菲律賓）", en: "Tagalog" },
    tag: "solitude",
    meaning: {
      zh: "在吵雜或急迫裡依舊不失溫柔節奏、緩緩呼吸並保持從容的沉穩氣度。",
      en: "Gentle composure—holding calm steadiness and quiet restraint when situations turn hurried."
    },
    note: {
      zh: "形容懂得停頓兩秒再回答的人與安靜午後的海浪。",
      en: "Virtue word valuing calm poise and unhurried grace."
    },
    query: "\"hinahon\" Tagalog meaning"
  },
  {
    id: "kapwa",
    term: "Kapwa",
    script: "Kapwa",
    pron: "kahp-wah",
    origin: { zh: "他加祿語（菲律賓）", en: "Tagalog" },
    tag: "gathering",
    meaning: {
      zh: "「共享的自己」——不把別人看作局外人，而是視彼此為同一個生命網絡裡相互映照的夥伴。",
      en: "Shared identity—recognizing yourself inside the dignity and humanity of another person."
    },
    note: {
      zh: "菲律賓心理學者 Virgilio Enriquez 提出的核心概念，象徵溫暖互依。",
      en: "Core concept in Sikolohiyang Pilipino (Filipino psychology), expressing mutual humanity."
    },
    query: "\"kapwa\" Filipino psychology meaning"
  },
  {
    id: "lambing",
    term: "Lambing",
    script: "Lambing",
    pron: "lahm-beeng",
    origin: { zh: "他加祿語（菲律賓）", en: "Tagalog" },
    tag: "warmth",
    meaning: {
      zh: "透過輕聲細語、輕輕搭肩或替對方剝好橘子展現出的溫柔撒嬌與疼愛。",
      en: "Tender, affectionate warmth—small playful gestures that say you cherish someone without grand speeches."
    },
    note: {
      zh: "形容家常裡帶著微笑、軟軟糯糯的親近感。",
      en: "Distinctively warm Filipino word for sweet, unpretentious affection."
    },
    query: "\"lambing\" Tagalog meaning"
  },
  {
    id: "amihan",
    term: "Amihan",
    script: "Amihan",
    pron: "ah-mee-hahn",
    origin: { zh: "他加祿語（菲律賓）", en: "Tagalog" },
    tag: "nature",
    meaning: {
      zh: "每年秋冬吹拂群島的乾爽東北季風，帶來清朗天空與不用開冷氣的舒爽夜晚。",
      en: "The cool, dry northeast monsoon blessing the islands with crisp evenings from late autumn to spring."
    },
    note: {
      zh: "與濕熱多雨的西南季風 habagat 成對，構成島嶼生活的雙季時鐘。",
      en: "Paired with habagat (southwest monsoon) to anchor Philippine seasonal rhythm."
    },
    query: "\"amihan\" habagat Tagalog monsoon"
  },
  {
    id: "kundiman",
    term: "Kundiman",
    script: "Kundiman",
    pron: "koon-dee-mahn",
    origin: { zh: "他加祿語（菲律賓）", en: "Tagalog" },
    tag: "memory",
    meaning: {
      zh: "節奏緩慢而深情的傳統菲律賓抒情歌謠，把思念、溫柔與故土記憶化作柔軟弦律。",
      en: "A lyrical traditional Filipino art song carrying quiet devotion, longing, and memory."
    },
    note: {
      zh: "語源常聯結「kung hindi man」（縱使未能如此），保留著優雅而不強求的愛意。",
      en: "Classic folkloric etymology links it to kung hindi man (“even if it should not be”)."
    },
    query: "\"kundiman\" Filipino song history"
  },
  {
    id: "pahinga",
    term: "Pahinga",
    script: "Pahinga",
    pron: "pah-hee-ngah",
    origin: { zh: "他加祿語（菲律賓）", en: "Tagalog" },
    tag: "solitude",
    meaning: {
      zh: "不是懶散逃避，而是終於允許自己坐下、喝水、慢慢吐出一口長氣的合法休息。",
      en: "Restorative pause—setting down work long enough to breathe freely and catch up with yourself."
    },
    note: {
      zh: "與詞根 hinga（呼吸）相繫，提醒休息原是呼吸的延伸。",
      en: "Shares the root hinga (“breath”), honoring rest as essential breathing room."
    },
    query: "\"pahinga\" Tagalog meaning"
  },
  {
    id: "aloha",
    term: "Aloha",
    script: "Aloha",
    pron: "ah-loh-hah",
    origin: { zh: "夏威夷語", en: "Hawaiian" },
    tag: "warmth",
    meaning: {
      zh: "遠不只「你好／再見」——由「在場」（alo）與「生命氣息」（hā）構成，象徵以温柔呼吸彼此相待。",
      en: "More than greeting or farewell—often read through alo (presence) and hā (breath of life) as warm regard."
    },
    note: {
      zh: "「Aloha Spirit」強調善意、耐心、謙遜與與島嶼自然和諧共處。",
      en: "Cultural ethic uniting compassion, quiet presence, and respect for shared breath."
    },
    query: "\"aloha\" Hawaiian etymology alo ha"
  },
  {
    id: "ohana",
    term: "ʻOhana",
    script: "ʻOhana",
    pron: "oh-hah-nah",
    origin: { zh: "夏威夷語", en: "Hawaiian" },
    tag: "gathering",
    meaning: {
      zh: "涵蓋血緣家人與彼此扶持的朋友鄰里，意指「沒有任何人被悄悄遺漏或遺忘」。",
      en: "Extended family of blood and chosen kin—everyone committed to looking out for one another."
    },
    note: {
      zh: "字根亦與芋頭嫩芽（ʻohā）相通，像同一株根莖長出的彼此相連。",
      en: "Metaphorically linked to ʻohā (taro shoots sprouting from one shared parent corm)."
    },
    query: "\"ohana\" Hawaiian taro etymology"
  },
  {
    id: "mahalo",
    term: "Mahalo",
    script: "Mahalo",
    pron: "mah-hah-loh",
    origin: { zh: "夏威夷語", en: "Hawaiian" },
    tag: "warmth",
    meaning: {
      zh: "深深的感謝與敬重，提醒人們看見眼前的土地、食物與他人的用心並非理所當然。",
      en: "Heartfelt gratitude and respect—acknowledging grace received rather than taking care for granted."
    },
    note: {
      zh: "既是日常致謝，也是一種欣賞與珍重他人的生活視角。",
      en: "Everyday Hawaiian word rooted in deep appreciation and esteem."
    },
    query: "\"mahalo\" Hawaiian meaning"
  },
  {
    id: "malama",
    term: "Mālama",
    script: "Mālama",
    pron: "mah-lah-mah",
    origin: { zh: "夏威夷語", en: "Hawaiian" },
    tag: "nature",
    meaning: {
      zh: "用心照料與守護大地、海洋與身邊的人（「Mālama ʻāina」即溫柔照顧這片養育你的土地）。",
      en: "To care for, tend, and protect—especially the living land and ocean that sustain everyone."
    },
    note: {
      zh: "夏威夷傳統認為「你照顧土地，土地也會照顧你」。",
      en: "Anchors mālama ʻāina, an enduring ethic of reciprocal stewardship."
    },
    query: "\"malama aina\" Hawaiian meaning"
  },
  {
    id: "kuleana",
    term: "Kuleana",
    script: "Kuleana",
    pron: "koo-leh-ah-nah",
    origin: { zh: "夏威夷語", en: "Hawaiian" },
    tag: "craft",
    meaning: {
      zh: "既是「責任」，也是一份屬於自己的「特權與本分」——因為在乎這片地方，所以願意接手守護。",
      en: "Both responsibility and privilege—the particular care that belongs naturally to your hands."
    },
    note: {
      zh: "不同於冰冷的義務，強調人與土地社群之間的雙向承諾。",
      en: "Describes reciprocal duty carried with pride rather than resentment."
    },
    query: "\"kuleana\" Hawaiian meaning"
  },
  {
    id: "manaakitanga",
    term: "Manaakitanga",
    script: "Manaakitanga",
    pron: "mah-nah-ah-kee-tah-ngah",
    origin: { zh: "毛利語", en: "Māori" },
    tag: "gathering",
    meaning: {
      zh: "透過款待、分享食物與細心照拂，抬高客人的尊嚴（mana）與安心感的毛利好客精神。",
      en: "Hospitality that uplifts the dignity and comfort of guests through generosity and attentive care."
    },
    note: {
      zh: "源自 mana（靈韻／尊嚴）與 aki（鼓勵支持），是會堂（marae）文化的靈魂。",
      en: "Central Māori value centering warmth, food, and mutual respect in every welcome."
    },
    query: "\"manaakitanga\" Maori meaning"
  },
  {
    id: "kaitiakitanga",
    term: "Kaitiakitanga",
    script: "Kaitiakitanga",
    pron: "kai-tee-ah-kee-tah-ngah",
    origin: { zh: "毛利語", en: "Māori" },
    tag: "nature",
    meaning: {
      zh: "人不是自然的主人，而是代代相傳、守護森林與河流讓後代還能看見它們的「照護者」。",
      en: "Guardianship—stewarding sky, sea, and forest faithfully on behalf of generations still to come."
    },
    note: {
      zh: "紐西蘭法律與環境倫理皆正式援引此詞作為永續對話基礎。",
      en: "Foundational Māori worldview of intergenerational ecological care."
    },
    query: "\"kaitiakitanga\" Maori stewardship"
  },
  {
    id: "aroha",
    term: "Aroha",
    script: "Aroha",
    pron: "ah-roh-hah",
    origin: { zh: "毛利語", en: "Māori" },
    tag: "warmth",
    meaning: {
      zh: "包含愛意、同情、寬容、溫柔連結與對生命的敬意，常在問候與告別時靜靜送出。",
      en: "Deep affection, compassion, and quiet empathy—a generous love extended to people and place alike."
    },
    note: {
      zh: "與夏威夷語 aloha、大溪地語 arofa 同屬南島語系古老親戚。",
      en: "Austronesian cognate of Hawaiian aloha, spanning love, mercy, and steady care."
    },
    query: "\"aroha\" Maori meaning etymology"
  },
  {
    id: "whanau",
    term: "Whānau",
    script: "Whānau",
    pron: "fah-now",
    origin: { zh: "毛利語", en: "Māori" },
    tag: "gathering",
    meaning: {
      zh: "跨越世代與小家庭邊界的大家族共同體，也用來親切稱呼一起生活學習的緊密夥伴。",
      en: "Extended family weaving elders, children, and close companions into one supportive circle."
    },
    note: {
      zh: "本義也包含「誕生」，提醒歸屬感從共同根源與照顧中長出來。",
      en: "Broad kinship term widely used across New Zealand English for close community."
    },
    query: "\"whanau\" Maori meaning"
  },
  {
    id: "whakapapa",
    term: "Whakapapa",
    script: "Whakapapa",
    pron: "fah-kah-pah-pah",
    origin: { zh: "毛利語", en: "Māori" },
    tag: "memory",
    meaning: {
      zh: "把山脈、河流、祖先、鳥獸與自己層層疊疊相連起來的家族與自然譜系記憶。",
      en: "Genealogy conceived as layered connections linking ancestors, landscapes, and living kin."
    },
    note: {
      zh: "字面有「一層一層平鋪疊放」之意，訴說沒有人是憑空孤立存在。",
      en: "Literally “to place in layers,” tracing belonging across both human and natural history."
    },
    query: "\"whakapapa\" Maori meaning"
  },
  {
    id: "wairua",
    term: "Wairua",
    script: "Wairua",
    pron: "wy-roo-ah",
    origin: { zh: "毛利語", en: "Māori" },
    tag: "solitude",
    meaning: {
      zh: "看不見卻能感覺到的內在氣場與靈性狀態——常說「雙水」（wai rua），像映照彼此的兩道清流。",
      en: "Spirit or quiet inner presence—poetically imagined in folk etymology as two waters reflecting one another."
    },
    note: {
      zh: "毛利健康觀（Te Whare Tapa Whā）四根支柱之一，與身體、家庭、思想同等重要。",
      en: "One of four pillars in Māori holistic well-being alongside body, mind, and family."
    },
    query: "\"wairua\" Maori meaning"
  },
  {
    id: "taonga",
    term: "Taonga",
    script: "Taonga",
    pron: "tow-ngah",
    origin: { zh: "毛利語", en: "Māori" },
    tag: "craft",
    meaning: {
      zh: "任何被世代深深珍視的寶物——不只是一塊玉石或木雕，也可以是一首歌、一條河或一種語言。",
      en: "A deeply treasured inheritance—whether carved jade, a family song, a clean river, or a mother tongue."
    },
    note: {
      zh: "涵蓋有形工藝與無形記憶，提醒人們真正貴重的東西往往無法標價。",
      en: "Applies equally to handcrafted heirlooms and living intangible heritage."
    },
    query: "\"taonga\" Maori treasure meaning"
  },
  {
    id: "whenua",
    term: "Whenua",
    script: "Whenua",
    pron: "feh-noo-ah",
    origin: { zh: "毛利語", en: "Māori" },
    tag: "nature",
    meaning: {
      zh: "同時指「土地」與「胎盤」——提醒每一個人的生命原本就長在大地的溫柔懷抱裡。",
      en: "Means both “land” and “placenta,” weaving human birth directly into belonging with the earth."
    },
    note: {
      zh: "傳統會將新生兒胎盤埋回祖地，留下最安靜而永恆的地緣連結。",
      en: "Remarkable dual meaning reflecting profound kinship between people and soil."
    },
    query: "\"whenua\" Maori land placenta"
  },
  {
    id: "koha",
    term: "Koha",
    script: "Koha",
    pron: "koh-hah",
    origin: { zh: "毛利語", en: "Māori" },
    tag: "gathering",
    meaning: {
      zh: "不標價也不計算等值的隨心謝禮或貢獻，讓分享在彼此信任與尊重裡流動。",
      en: "A freely offered gift or contribution given from the heart in balance with what is received."
    },
    note: {
      zh: "見於毛利會堂迎賓與紐西蘭當代社區藝文活動。",
      en: "Balances reciprocity through trust and generosity rather than fixed transactions."
    },
    query: "\"koha\" Maori gift meaning"
  },
  {
    id: "hongi",
    term: "Hongi",
    script: "Hongi",
    pron: "hoh-ngee",
    origin: { zh: "毛利語", en: "Māori" },
    tag: "gathering",
    meaning: {
      zh: "迎賓時輕輕相觸額頭與鼻尖，安靜交換同一口「生命之息」（hā），將外客化為自家人。",
      en: "Traditional greeting pressing nose and forehead gently together to share one quiet breath."
    },
    note: {
      zh: "透過呼吸交會，象徵彼此放下防備、同在當下這片土地上。",
      en: "Marks the welcoming transition from visitor (manuhiri) to kin inside the marae."
    },
    query: "\"hongi\" Maori greeting breath"
  },
  {
    id: "hauora",
    term: "Hauora",
    script: "Hauora",
    pron: "how-oh-rah",
    origin: { zh: "毛利語", en: "Māori" },
    tag: "warmth",
    meaning: {
      zh: "「活著的清風」——兼顧身體、情緒、家人連結與內在平靜的整體生命元氣。",
      en: "Holistic well-being—literally “breath of life,” weaving health, spirit, thought, and family."
    },
    note: {
      zh: "強調健康不只是沒有生病，而是身心四面都吹著舒暢流動的風。",
      en: "Widely embraced framework for balanced human health in Aotearoa New Zealand."
    },
    query: "\"hauora\" Maori wellbeing"
  },
  {
    id: "ua-hawaiian",
    term: "Ua",
    script: "Ua",
    pron: "oo-ah",
    origin: { zh: "夏威夷語", en: "Hawaiian" },
    tag: "nature",
    meaning: {
      zh: "夏威夷傳統為不同山谷、斜度與氣味的雨取了數百個詩意名字，雨水不只是天候，更是記憶。",
      en: "Rain—honored across Hawaiian tradition with hundreds of distinct names tied to specific valleys and moods."
    },
    note: {
      zh: "如著名的「Ua Lililehua」（細碎迷離的霧雨）便常出現在古老歌謠與情詩中。",
      en: "Classical Hawaiian lore catalogs dozens of local rains as living personalities of place."
    },
    query: "\"Hawaiian names for rain\" ua"
  },
  {
    id: "kona-wind",
    term: "Kona",
    script: "Kona",
    pron: "koh-nah",
    origin: { zh: "夏威夷語", en: "Hawaiian" },
    tag: "nature",
    meaning: {
      zh: "少見地從西南面逆向吹來的溫熱靜風，短暫打亂尋常信風節奏，讓島嶼變得柔和慵懶。",
      en: "The leeward wind arriving from the south or southwest—bringing hushed air and dramatic skies."
    },
    note: {
      zh: "「Kona weather」在島民口中代表貿易風停歇、空氣靜止的特殊午後。",
      en: "Contrasts with steady northeast trade winds, creating distinct calm-to-storm episodes."
    },
    query: "\"Kona wind\" Hawaiian weather"
  },
  {
    id: "uhygge",
    term: "Uhygge",
    script: "",
    pron: "oo-hue-guh",
    origin: { zh: "丹麥文", en: "Danish" },
    tag: "solitude",
    meaning: {
      zh: "hygge 的暗夜雙生：窗外雨風拍打、燈火微顫時那一點令人背脊輕顫卻著迷的幽暗氣氛。",
      en: "The eerie twin of hygge—quiet, atmospheric uncanniness or gentle chills on a dark rainy night."
    },
    note: {
      zh: "「u-」表否定；北歐推理小說與古老冬夜鬼話最愛營造這種安全距離裡的微寒。",
      en: "Prefix u- inverts hygge into cozy-chilling dread, classic to Nordic noir."
    },
    query: "\"uhygge\" Danish meaning hygge"
  },
  {
    id: "skumring",
    term: "Skumring",
    script: "",
    pron: "skoom-ring",
    origin: { zh: "丹麥文・挪威文", en: "Danish / Norwegian" },
    tag: "light",
    meaning: {
      zh: "北歐傍晚緩慢拉長成一片灰藍的微暗薄暮，屋內還沒點燈，剛好適合安靜對坐聊天。",
      en: "The long, pale Nordic twilight before lamps are lit—inviting quiet talk and unhurried stillness."
    },
    note: {
      zh: "源自古北歐語表達「幽微陰影」，見於許多北歐繪畫與冬日歌謠。",
      en: "Often paired with “skumringstime” (the twilight hour) in Scandinavian homes."
    },
    query: "\"skumring\" Danish twilight meaning"
  },
  {
    id: "solhverv",
    term: "Solhverv",
    script: "",
    pron: "sohl-vehrv",
    origin: { zh: "丹麥文・挪威文", en: "Danish / Norwegian" },
    tag: "light",
    meaning: {
      zh: "夏至白晝幾乎不眠、冬至正午天色仍如薄暮的那一天太陽轉折點。",
      en: "Solstice—“sun-turn,” marking the dramatic Nordic hinge between endless light and deep winter."
    },
    note: {
      zh: "直譯「太陽轉身之處」，對高緯度居民而言是整個年度的情緒軸心。",
      en: "Compound of sol (sun) and hverv (turn), pivotal in Scandinavian seasonal calendars."
    },
    query: "\"solhverv\" Danish solstice etymology"
  },
  {
    id: "afteraar",
    term: "Efterår",
    script: "",
    pron: "ehf-tuh-ohr",
    origin: { zh: "丹麥文", en: "Danish" },
    tag: "memory",
    meaning: {
      zh: "「年歲之後」——丹麥語把秋天詩意地稱為夏末「之後的那一年」，帶著微涼與回顧。",
      en: "Autumn—literally “after-year,” evoking crisp golden winds settling gently over spent summers."
    },
    note: {
      zh: "與春天 forår（「年前」）相對，體現北歐語對季節推進的簡潔想像。",
      en: "Contrasts with forår (“before-year,” spring), framing time cleanly around summer."
    },
    query: "\"efterår\" Danish autumn etymology"
  },
  {
    id: "vesterhavet",
    term: "Vesterhavet",
    script: "",
    pron: "vehs-tuh-hay-vuht",
    origin: { zh: "丹麥文", en: "Danish" },
    tag: "wander",
    meaning: {
      zh: "丹麥人對西岸北海的親切稱呼：風很強、海浪灰白遼闊，吹一次就彷彿把心裡吹得乾淨。",
      en: "“The Western Sea”—Denmark’s wind-scoured North Sea coast famed for pale dunes and wide silence."
    },
    note: {
      zh: "常與沙丘木屋（sommerhus）及赤腳踩過冷風沙灘的家族記憶相連。",
      en: "Invokes windswept Jutland dunes, grey surf, and quiet summer-house retreats."
    },
    query: "\"Vesterhavet\" Denmark North Sea"
  },
  {
    id: "julefrokost",
    term: "Julefrokost",
    script: "",
    pron: "yoo-luh-froh-kohst",
    origin: { zh: "丹麥文", en: "Danish" },
    tag: "gathering",
    meaning: {
      zh: "十二月點滿蠟燭、從午後一路慢吃到天黑的傳統聖誕長餐，把冬日最暗的幾週照亮。",
      en: "Candlelit Danish Christmas lunch stretching warmly across dark December afternoons with friends."
    },
    note: {
      zh: "字面是「聖誕午餐」，卻常演變成一整天不急著離席的歌聲與舉杯。",
      en: "Beloved seasonal ritual turning winter’s shortest days into long table warmth."
    },
    query: "\"julefrokost\" Danish tradition"
  },
  {
    id: "omtanke",
    term: "Omtanke",
    script: "",
    pron: "ohm-tahn-kuh",
    origin: { zh: "瑞典文", en: "Swedish" },
    tag: "warmth",
    meaning: {
      zh: "替還沒開口的人多想半步的體貼與周到：出門順手多帶一件外套、把最後一杯咖啡溫熱。",
      en: "Thoughtfulness—quietly thinking one step ahead to make another person’s day gentler."
    },
    note: {
      zh: "由 om（繞著、為）與 tanke（想法）構成，不張揚卻極為可靠。",
      en: "Compound of om (“around/about”) and tanke (“thought”), central to Swedish everyday care."
    },
    query: "\"omtanke\" Swedish meaning"
  },
  {
    id: "vemod",
    term: "Vemod",
    script: "",
    pron: "veh-mohd",
    origin: { zh: "瑞典文", en: "Swedish" },
    tag: "memory",
    meaning: {
      zh: "帶一點溫柔甘甜的淡淡哀愁，像八月底最後一場夏雨或唱片即將放完時的安靜嘆息。",
      en: "Soft, bittersweet melancholy—sadness lightly tinted with fondness rather than despair."
    },
    note: {
      zh: "與日文「物の哀れ」及葡文「saudade」遙相呼應，常見於北歐爵士與詩作。",
      en: "Scandinavian poetic mood celebrated across Swedish folk music and cinema."
    },
    query: "\"vemod\" Swedish melancholy meaning"
  },
  {
    id: "solglimt",
    term: "Solglimt",
    script: "",
    pron: "sool-gleemt",
    origin: { zh: "瑞典文", en: "Swedish" },
    tag: "light",
    meaning: {
      zh: "厚厚烏雲裂開一瞬間漏出的那一小束陽光，只停留三秒，卻足以亮起整張臉。",
      en: "A brief fleeting gleam of sunlight piercing sudden clouds—small, sharp, and unexpectedly warm."
    },
    note: {
      zh: "直譯「太陽的一瞥」，在多雲的北歐季節特別令人珍視。",
      en: "Literally “sun-glint,” treasured during overcast northern afternoons."
    },
    query: "\"solglimt\" Swedish meaning"
  },
  {
    id: "vindstilla",
    term: "Vindstilla",
    script: "",
    pron: "veend-stee-lah",
    origin: { zh: "瑞典文", en: "Swedish" },
    tag: "solitude",
    meaning: {
      zh: "湖面與樹梢完全沒有一絲風動的玻璃靜止時刻，倒影清澈到分不清天與水。",
      en: "Dead calm—when wind ceases entirely and lakes freeze into flawless mirrors of sky."
    },
    note: {
      zh: "北歐群島劃船與夏夜垂釣時最夢幻的「零風」狀態。",
      en: "Compound of vind (wind) and stilla (still); iconic to Swedish archipelago evenings."
    },
    query: "\"vindstilla\" Swedish meaning"
  },
  {
    id: "allemansratten",
    term: "Allemansrätten",
    script: "",
    pron: "ah-leh-mahns-reht-tehn",
    origin: { zh: "瑞典文", en: "Swedish" },
    tag: "wander",
    meaning: {
      zh: "「所有人的權利」：在不打擾與不破壞的前提下，任何人都能自由漫步森林、採莓與仰望星空。",
      en: "The everyman’s right—freedom to roam forests, lakes, and hills responsibly with quiet respect."
    },
    note: {
      zh: "瑞典憲法保障的古老傳統，核心原則是「別驚擾，也別毀壞」。",
      en: "Constitutional right grounded in “do not disturb, do not destroy.”"
    },
    query: "\"allemansrätten\" Swedish right to roam"
  },
  {
    id: "stuga",
    term: "Stuga",
    script: "",
    pron: "stoo-gah",
    origin: { zh: "瑞典文", en: "Swedish" },
    tag: "warmth",
    meaning: {
      zh: "隱在湖畔與松林間的紅牆白框小木屋，沒有太多電器與行程，只留給咖啡與松香。",
      en: "A modest timber summer cottage tucked near water and pines—stripped back to quiet essentials."
    },
    note: {
      zh: "經典「法魯紅」（Faluröd）塗料與湖邊木棧道構成瑞典夏天的集體記憶。",
      en: "Simple rural retreat often painted classic Falu red, central to Swedish summers."
    },
    query: "\"stuga\" Swedish cottage culture"
  },
  {
    id: "vardagslyx",
    term: "Vardagslyx",
    script: "",
    pron: "vahr-dahgs-looks",
    origin: { zh: "瑞典文", en: "Swedish" },
    tag: "warmth",
    meaning: {
      zh: "「平日裡的奢侈」——不必等到週末或慶典，在週二晚上點根蠟燭、泡壺好茶也算小奢華。",
      en: "“Everyday luxury”—tiny affordable rituals that make an ordinary Tuesday evening feel tender."
    },
    note: {
      zh: "由 vardag（平日）與 lyx（奢華）組成，體現珍惜普通日子的北歐品味。",
      en: "Celebrates modest comforts like fresh linen, candles, or good bread on ordinary weekdays."
    },
    query: "\"vardagslyx\" Swedish meaning"
  },
  {
    id: "mysa",
    term: "Mysa",
    script: "",
    pron: "mee-sah",
    origin: { zh: "瑞典文", en: "Swedish" },
    tag: "warmth",
    meaning: {
      zh: "窩在柔軟毛毯裡看雨、聽音樂、與喜歡的人並肩什麼也不說的舒坦放鬆動詞。",
      en: "To get cozy—lingering warmly under blankets with candles, quiet music, or easy company."
    },
    note: {
      zh: "與丹麥 hygge、挪威 koselig 互為北歐三姊妹，瑞典常在週五晚上說 fredagsmys。",
      en: "Heart of fredagsmys (“cozy Friday”), Sweden’s gentle end-of-week ritual."
    },
    query: "\"mysa\" fredagsmys Swedish meaning"
  },
  {
    id: "skargard",
    term: "Skärgård",
    script: "",
    pron: "shehr-gohrd",
    origin: { zh: "瑞典文", en: "Swedish" },
    tag: "wander",
    meaning: {
      zh: "「岩礁庭園」——數以千計散落在清澈海面上的光滑小島，夏天一艘渡輪就能換一座寂靜。",
      en: "Archipelago—“garden of skerries,” countless smoothed granite islets scattered through calm water."
    },
    note: {
      zh: "斯德哥爾摩群島逾三萬座島礁，是瑞典人退回自然懷抱的後院。",
      en: "Literally “skerry-enclosure,” naming coastal mosaics of pine, rock, and bright water."
    },
    query: "\"skärgård\" Swedish archipelago"
  },
  {
    id: "varvinter",
    term: "Vårvinter",
    script: "",
    pron: "vohr-veen-tehr",
    origin: { zh: "瑞典文", en: "Swedish" },
    tag: "light",
    meaning: {
      zh: "瑞典北方獨有的「第五季節」：積雪仍厚，太陽卻已高照溫暖，在冰面上曬臉喝熱巧克力。",
      en: "“Spring-winter”—the luminous fifth season when snow stays deep while returning sun warms your face."
    },
    note: {
      zh: "通常落在三、四月間，是一年中白天變長與雪地反光最明亮的時刻。",
      en: "Beloved northern season combining sparkling snowfields with high, generous sunshine."
    },
    query: "\"vårvinter\" Swedish fifth season"
  },
  {
    id: "gryning",
    term: "Gryning",
    script: "",
    pron: "gree-ning",
    origin: { zh: "瑞典文", en: "Swedish" },
    tag: "light",
    meaning: {
      zh: "晨光緩緩滲透進松林與霜地的那一刻破曉，空氣裡只有鳥鳴與清澈的藍白。",
      en: "Daybreak—cool morning light stealing slowly across silent rooftops and frost-rimmed pines."
    },
    note: {
      zh: "與黃昏 skymning 相對應，常見於北歐古典民謠。",
      en: "Poetic Nordic dawn word paired with skymning (dusk)."
    },
    query: "\"gryning\" Swedish dawn meaning"
  },
  {
    id: "dugnad",
    term: "Dugnad",
    script: "",
    pron: "doog-nahd",
    origin: { zh: "挪威文", en: "Norwegian" },
    tag: "gathering",
    meaning: {
      zh: "社區居民在春日週末一起清掃庭園、油漆木柵欄，完工後共享咖啡與鬆餅的志願協力。",
      en: "Voluntary community work—neighbors gathering cheerfully to tidy a courtyard, then sharing waffles."
    },
    note: {
      zh: "挪威人高度珍視的公民互助傳統，字面源自「協助與支持」。",
      en: "Deeply ingrained Norwegian ethic blending practical teamwork with neighborly warmth."
    },
    query: "\"dugnad\" Norwegian tradition meaning"
  },
  {
    id: "peiskos",
    term: "Peiskos",
    script: "",
    pron: "payce-cohs",
    origin: { zh: "挪威文", en: "Norwegian" },
    tag: "warmth",
    meaning: {
      zh: "窩在劈啪作響的壁爐前取暖、發呆或讀完半本書的那種安穩橘紅暖意。",
      en: "Fireplace coziness—the deep, flickering calm of resting beside burning birch logs in winter."
    },
    note: {
      zh: "由 peis（壁爐）與 kos（舒適暖意）合成，是挪威冬季最具體的畫面。",
      en: "Compound of peis (fireplace) and kos (cozy delight), quintessential to mountain cabins."
    },
    query: "\"peiskos\" Norwegian meaning"
  },
  {
    id: "morketid",
    term: "Mørketid",
    script: "",
    pron: "muhr-kuh-teed",
    origin: { zh: "挪威文", en: "Norwegian" },
    tag: "solitude",
    meaning: {
      zh: "「黑暗時節」：極圈北方整日太陽不越過地平線，卻留下數小時夢幻的藍紫「極夜微光」。",
      en: "Polar night—“dark time,” when winter sun stays below the horizon, gifting hours of pastel blue."
    },
    note: {
      zh: "非但不是純黑，反而在正午呈現不可思議的柔粉與靛藍光帶。",
      en: "Celebrated in northern Norway with candlelight, gentle pace, and vivid twilight horizons."
    },
    query: "\"mørketid\" Norwegian polar night"
  },
  {
    id: "vardoger",
    term: "Vardøger",
    script: "",
    pron: "vahr-duh-guhr",
    origin: { zh: "挪威文", en: "Norwegian" },
    tag: "memory",
    meaning: {
      zh: "傳說中「先一步到家」的微弱腳步聲或開門聲，幾分鐘後主人才真的推門回來。",
      en: "An uncanny forerunner—hearing someone’s footsteps or voice arrive quietly minutes before they do."
    },
    note: {
      zh: "挪威古老民間信念，將之視為思念與歸家節奏先行抵達的溫柔預兆。",
      en: "Distinctive Norwegian folklore phenomenon akin to a gentle auditory déjà vu."
    },
    query: "\"vardøger\" Norwegian folklore meaning"
  },
  {
    id: "matpakke",
    term: "Matpakke",
    script: "",
    pron: "maht-pahk-kuh",
    origin: { zh: "挪威文", en: "Norwegian" },
    tag: "warmth",
    meaning: {
      zh: "用防油紙整齊包好、簡樸紮實的兩片全麥抹醬麵包，陪著挪威人走過上學、通勤與雪山。",
      en: "A modest waxed-paper packet of open-faced rye sandwiches—quiet fuel for trails, desks, and school."
    },
    note: {
      zh: "沒有奢華擺盤，卻承載著挪威重視平等、自立與走進山林的生活文化。",
      en: "Humble national staple born in the 1930s Oslo breakfast initiative and cherished outdoors."
    },
    query: "\"matpakke\" Norwegian culture"
  },
  {
    id: "paskekrim",
    term: "Påskekrim",
    script: "",
    pron: "pohs-kuh-kreem",
    origin: { zh: "挪威文", en: "Norwegian" },
    tag: "solitude",
    meaning: {
      zh: "復活節長假窩在雪地木屋裡狂讀推理小說的國民傳統，連牛奶盒上都會印上短篇偵探漫畫。",
      en: "Easter crime—Norway’s quirky holiday ritual of reading detective novels cozy inside snowy cabins."
    },
    note: {
      zh: "源自 1923 年一則偽裝成頭條新聞的推理小說廣告，竟意外風靡百年。",
      en: "Started by a clever 1923 newspaper ad stunt; now a beloved national reading ritual."
    },
    query: "\"påskekrim\" Norway Easter crime"
  },
  {
    id: "vidde",
    term: "Vidde",
    script: "",
    pron: "vee-duh",
    origin: { zh: "挪威文", en: "Norwegian" },
    tag: "wander",
    meaning: {
      zh: "挪威高原上毫無遮蔽、只有地衣與風聲延伸到天邊的遼闊荒原，走上去讓人瞬間忘記煩惱。",
      en: "Vast open mountain plateau—wind-swept tundra stretching clean to the horizon under wide sky."
    },
    note: {
      zh: "如著名的哈當厄高原（Hardangervidda），教人感受自由與自身的微小。",
      en: "Iconic Norwegian landscape evoking crisp air, silence, and deep perspective."
    },
    query: "\"vidde\" Hardangervidda Norway"
  },
  {
    id: "sludd",
    term: "Sludd",
    script: "",
    pron: "slood",
    origin: { zh: "挪威文", en: "Norwegian" },
    tag: "nature",
    meaning: {
      zh: "夾雜著冰雨與半融雪泥的斜風天氣，提醒人們快點走進亮燈的木屋喝碗熱湯。",
      en: "Wet sleet mixing rain and half-melted snow—making warm doorways and wool socks feel twice as good."
    },
    note: {
      zh: "北歐沿海冬季最誠實也最常遇見的轉季天氣詞。",
      en: "Crisp coastal word contrasting bleak slush outdoors with welcoming light inside."
    },
    query: "\"sludd\" Norwegian weather"
  },
  {
    id: "ruska",
    term: "Ruska",
    script: "",
    pron: "roos-kah",
    origin: { zh: "芬蘭文", en: "Finnish" },
    tag: "light",
    meaning: {
      zh: "芬蘭拉普蘭九月短短兩週的秋色奇蹟，整片大地從樺樹到矮灌木瞬間燒成琥珀與酒紅。",
      en: "Autumn’s blazing flush across Lapland—birch, willow, and berry shrubs turning deep copper and rose."
    },
    note: {
      zh: "詞源來自北薩米語 ruški；每年芬蘭人都特地北上展開 ruska 健行。",
      en: "Short, radiant northern autumn display drawing hikers to Lapland every September."
    },
    query: "\"ruska\" Finnish autumn Lapland"
  },
  {
    id: "revontulet",
    term: "Revontulet",
    script: "",
    pron: "reh-vohn-too-leht",
    origin: { zh: "芬蘭文", en: "Finnish" },
    tag: "light",
    meaning: {
      zh: "「狐狸之火」——芬蘭神話想像北極光是一隻靈狐跑過雪嶺時，尾巴掃起灑滿夜空的彩火星。",
      en: "Aurora borealis—“fox fires,” imagined in folklore as sparks swept upward by a swift arctic fox."
    },
    note: {
      zh: "由 revo（狐狸）與 tulet（火）組成，極富童話感與畫面張力。",
      en: "Mythic Finnish name for the northern lights conjuring a running fox’s tail."
    },
    query: "\"revontulet\" Finnish aurora folklore"
  },
  {
    id: "mokki",
    term: "Mökki",
    script: "",
    pron: "muhk-kee",
    origin: { zh: "芬蘭文", en: "Finnish" },
    tag: "solitude",
    meaning: {
      zh: "沒有奢華裝潢的芬蘭湖畔小木屋：一間柴火桑拿、一座伸入湖水的木棧橋與無邊靜謐。",
      en: "Simple lakeside timber cabin—anchoring Finnish summers around wood-fired sauna, swimming, and calm."
    },
    note: {
      zh: "平均每五百萬芬蘭人就擁有逾五十萬座 mökki，是集體心靈歸宿。",
      en: "Beloved getaway across Finland’s thousand lakes, intentionally kept rustic."
    },
    query: "\"mökki\" Finnish cottage culture"
  },
  {
    id: "avanto",
    term: "Avanto",
    script: "",
    pron: "ah-vahn-toh",
    origin: { zh: "芬蘭文", en: "Finnish" },
    tag: "warmth",
    meaning: {
      zh: "冬天在結冰湖面鑿開的一方圓洞：泡完滾燙桑拿跳進去十秒，全身血液像重新甦醒一樣透亮。",
      en: "A hole carved through thick lake ice for bracing winter dips right after a steaming sauna."
    },
    note: {
      zh: "芬蘭人稱冬泳（avantouinti）為不花錢的身心重置儀式。",
      en: "Centerpiece of avantouinti, prized for its clear, tingling rush of calm afterward."
    },
    query: "\"avanto\" Finnish ice swimming"
  },
  {
    id: "hiljaisuus",
    term: "Hiljaisuus",
    script: "",
    pron: "heel-yai-soos",
    origin: { zh: "芬蘭文", en: "Finnish" },
    tag: "solitude",
    meaning: {
      zh: "不是壓抑冷場，而是讓人放鬆下來的寬厚靜默——坐在湖邊不必硬找話題也能自在陪伴。",
      en: "Comforting silence—unhurried quiet in woods or beside friends that needs no filler chatter."
    },
    note: {
      zh: "芬蘭人視適度留白為一種禮貌與珍貴的日常資產。",
      en: "Respected cultural norm equating restful quiet with warmth and mutual ease."
    },
    query: "\"hiljaisuus\" Finnish silence"
  },
  {
    id: "sininen-hetki",
    term: "Sininen hetki",
    script: "",
    pron: "see-nee-nehn heht-kee",
    origin: { zh: "芬蘭文", en: "Finnish" },
    tag: "light",
    meaning: {
      zh: "「藍色時刻」：日落後雪地與晴空一起沉入濃郁鈷藍色的那短短二十餘分鐘。",
      en: "“The blue moment”—brief dusk minutes when northern sky and snowy fields glow deep electric cobalt."
    },
    note: {
      zh: "常見於芬蘭嚴冬傍晚，萬物安靜下來如一張印好的藍曬照片。",
      en: "Cherished winter optical phenomenon turning northern towns luminous indigo."
    },
    query: "\"sininen hetki\" Finnish blue hour"
  },
  {
    id: "keskiyon-aurinko",
    term: "Keskiyön aurinko",
    script: "",
    pron: "kehs-kee-yuhn ow-reen-koh",
    origin: { zh: "芬蘭文", en: "Finnish" },
    tag: "light",
    meaning: {
      zh: "北極圈夏季永不沉落的午夜太陽，凌晨兩點仍是一片溫柔蜜金色的白晝。",
      en: "The midnight sun—golden summer daylight lingering serenely past midnight above the Arctic Circle."
    },
    note: {
      zh: "也呼應芬蘭語中「yötön yö」（無夜之夜）的浪漫季節感受。",
      en: "Paired with yötön yö (“nightless night”), defining Finland’s surreal northern summer."
    },
    query: "\"keskiyön aurinko\" midnight sun Finland"
  },
  {
    id: "iltarusko",
    term: "Iltarusko",
    script: "",
    pron: "eel-tah-roos-koh",
    origin: { zh: "芬蘭文", en: "Finnish" },
    tag: "light",
    meaning: {
      zh: "日落西山後映染湖水與白樺樹幹的暖橘晚霞；與晨霞 aamurusko 悄悄接力。",
      en: "Evening sky-glow warming distant clouds and birch trunks in rose and copper after sunset."
    },
    note: {
      zh: "芬蘭民間氣象歌謠亦藉由晚霞色澤預判隔日風向與晴雨。",
      en: "Twin of aamurusko (dawn glow), carrying gentle promise of clear weather."
    },
    query: "\"iltarusko\" Finnish evening glow"
  },
  {
    id: "vihta",
    term: "Vihta",
    script: "",
    pron: "veeh-tah",
    origin: { zh: "芬蘭文", en: "Finnish" },
    tag: "craft",
    meaning: {
      zh: "用新鮮白樺嫩枝紮成的芬芳小束，在熱蒸氣的桑拿裡輕拍肩背，滿室都是夏季森林氣息。",
      en: "A fragrant bundle of young birch twigs used gently in sauna steam to awaken skin and scent the air."
    },
    note: {
      zh: "西芬蘭稱 vihta，東芬蘭稱 vasta，象徵夏日能量與療癒照顧。",
      en: "Called vihta in western Finland and vasta in the east; soaked warm before use."
    },
    query: "\"vihta\" Finnish birch sauna whisk"
  },
  {
    id: "thetta-reddast",
    term: "Þetta reddast",
    script: "",
    pron: "theh-tah rehd-dahst",
    origin: { zh: "冰島文", en: "Icelandic" },
    tag: "warmth",
    meaning: {
      zh: "「事情最後總會有辦法的」——經歷暴風雪與火山陰晴後練就的冰島式務實樂觀。",
      en: "“It will all work out somehow”—Iceland’s dry, resilient calm in the face of sudden weather."
    },
    note: {
      zh: "並非盲目樂天，而是相信隨機應變、彼此搭把手終究走得過去。",
      en: "Beloved national motto born of living honestly alongside wild North Atlantic skies."
    },
    query: "\"þetta reddast\" Icelandic meaning"
  },
  {
    id: "solarfri",
    term: "Sólarfrí",
    script: "",
    pron: "soh-lahr-free",
    origin: { zh: "冰島文", en: "Icelandic" },
    tag: "light",
    meaning: {
      zh: "陰雨連綿幾週後忽然大放晴時，雇主與學校乾脆放大家出門曬太陽的「太陽假」。",
      en: "“Sun holiday”—an impromptu afternoon off granted when rare clear sunlight floods Iceland."
    },
    note: {
      zh: "雖不是法定國定假日，卻真實流傳在許多社區、咖啡店與記憶裡。",
      en: "Playful informal custom celebrating precious cloudless days in the far north."
    },
    query: "\"sólarfrí\" Icelandic sun holiday"
  },
  {
    id: "skyjagloper",
    term: "Skýjaglópur",
    script: "",
    pron: "skee-yah-gloh-poor",
    origin: { zh: "冰島文", en: "Icelandic" },
    tag: "solitude",
    meaning: {
      zh: "「望雲呆子」——走路走著不小心盯著變幻無窮的雲層發愣、忘了眼前急事的做夢者。",
      en: "“Cloud-gazer”—a gentle daydreamer caught wandering while staring up at drifting clouds."
    },
    note: {
      zh: "由 ský（雲）與 glópur（呆看的人）合成，帶點溫柔可愛的調侃。",
      en: "Compound of ský (“cloud”) and glópur (“one who stares blankly”)."
    },
    query: "\"skýjaglópur\" Icelandic etymology"
  },
  {
    id: "rokkur",
    term: "Rökkur",
    script: "",
    pron: "ruhr-koor",
    origin: { zh: "冰島文", en: "Icelandic" },
    tag: "light",
    meaning: {
      zh: "高緯度夜色慢慢漫上草坡與玄武岩海岸的寂靜薄暮，天地暫停在灰銀與深藍之間。",
      en: "Hushed Nordic dusk softening lava fields and fjords into layers of slate and silver."
    },
    note: {
      zh: "冰島音樂與詩作常借 rökkur 描寫心緒沉靜下來前的灰色邊緣。",
      en: "Atmospheric Icelandic dusk word echoed across northern music and verse."
    },
    query: "\"rökkur\" Icelandic twilight"
  },
  {
    id: "kvoldvaka",
    term: "Kvöldvaka",
    script: "",
    pron: "kvuhld-vah-kah",
    origin: { zh: "冰島文", en: "Icelandic" },
    tag: "gathering",
    meaning: {
      zh: "「夜醒時光」：長冬夜晚一家人圍坐在油燈下捻羊毛、織毛衣，一邊聽人朗讀古老傳奇（saga）。",
      en: "Winter evening wake—families spinning wool by lamplight while someone reads sagas aloud."
    },
    note: {
      zh: "歷史上保存了冰島口傳文學與識字率，將幽暗漫冬化作溫暖講堂。",
      en: "Historic household ritual keeping storytelling, craft, and literacy alive through winter."
    },
    query: "\"kvöldvaka\" Icelandic tradition"
  },
  {
    id: "logn",
    term: "Logn",
    script: "",
    pron: "lohgn",
    origin: { zh: "冰島文", en: "Icelandic" },
    tag: "solitude",
    meaning: {
      zh: "長年狂風不止的大西洋島嶼上，難得出現的一整天徹底無風、水面平如黑鏡的溫柔奇蹟。",
      en: "Perfect stillness—the rare windless calm settling across an island accustomed to roaring gales."
    },
    note: {
      zh: "對冰島人而言，沒有風的晴天簡直像世界按下了靜音鍵。",
      en: "Deeply prized weather word in a land famous for shifting Atlantic winds."
    },
    query: "\"logn\" Icelandic calm weather"
  },
  {
    id: "anam-cara",
    term: "Anam cara",
    script: "",
    pron: "ah-nahm kah-rah",
    origin: { zh: "愛爾蘭語", en: "Irish" },
    tag: "gathering",
    meaning: {
      zh: "「靈魂之友」——不需戴上面具、能把脆弱與真實一同安放的深度傾聽夥伴。",
      en: "“Soul friend”—a trusted companion with whom you can set aside armor and speak plainly."
    },
    note: {
      zh: "源自凱爾特靈修傳統，亦由詩人 John O’Donohue 寫入當代散文。",
      en: "Ancient Celtic spiritual friendship popularized widely by poet John O’Donohue."
    },
    query: "\"anam cara\" Irish etymology"
  },
  {
    id: "duchas",
    term: "Dúchas",
    script: "",
    pron: "doo-khahs",
    origin: { zh: "愛爾蘭語", en: "Irish" },
    tag: "memory",
    meaning: {
      zh: "深深流淌在語言、祖先土地、歌謠與社區習慣裡的共同根脈與自然氣質。",
      en: "Inherited cultural roots—the quiet weave of native place, language, lore, and belonging."
    },
    note: {
      zh: "也指與生俱來的好客與溫柔本性，無法簡單譯為單一英文詞。",
      en: "Rich Irish keyword tying ancestry, dialect, landscape, and innate temperament together."
    },
    query: "\"dúchas\" Irish meaning heritage"
  },
  {
    id: "seanchai",
    term: "Seanchaí",
    script: "",
    pron: "shahn-ah-khee",
    origin: { zh: "愛爾蘭語", en: "Irish" },
    tag: "gathering",
    meaning: {
      zh: "傳統愛爾蘭村莊裡的「說書人」，在爐邊記憶著族譜、舊歌、荒誕笑話與失落的史事。",
      en: "Traditional Irish storyteller preserving village history, genealogy, and lore beside the peat fire."
    },
    note: {
      zh: "詞源來自 sean（古老），曾是島上活生生的圖書館與記憶守護者。",
      en: "From sean (“old”), honoring oral tradition as a living archive."
    },
    query: "\"seanchaí\" Irish storyteller history"
  },
  {
    id: "meitheal",
    term: "Meitheal",
    script: "",
    pron: "meh-huhl",
    origin: { zh: "愛爾蘭語", en: "Irish" },
    tag: "gathering",
    meaning: {
      zh: "泥炭收割或剪羊毛季節裡，全村鄰居自動聚集幫忙彼此的溫馨集體勞作傳統。",
      en: "Cooperative neighborhood work party—coming together to harvest hay or turf without counting hours."
    },
    note: {
      zh: "展現愛爾蘭農村「一個人太重的事，一群人笑著就抬起來了」。",
      en: "Ancient Irish rural custom of shared hands and communal supper afterward."
    },
    query: "\"meitheal\" Irish tradition meaning"
  },
  {
    id: "ceilidh",
    term: "Cèilidh",
    script: "",
    pron: "kay-lee",
    origin: { zh: "蘇格蘭蓋爾語・愛爾蘭語", en: "Scottish Gaelic / Irish" },
    tag: "gathering",
    meaning: {
      zh: "最初只是晚飯後串門子進鄰居家爐邊唱小曲、說故事的輕鬆聚會，後來延展為民間舞會。",
      en: "Originally a casual evening visit for songs, jokes, and tea—now also lively traditional dance gatherings."
    },
    note: {
      zh: "蘇格蘭蓋爾語拼作 cèilidh，愛爾蘭語作 céilí，字根意為「造訪／相聚」。",
      en: "Rooted in “visiting”; keeps music and neighborliness warmly intertwined."
    },
    query: "\"ceilidh\" Gaelic etymology"
  },
  {
    id: "uaigneas",
    term: "Uaigneas",
    script: "",
    pron: "oo-ig-nyuhs",
    origin: { zh: "愛爾蘭語", en: "Irish" },
    tag: "solitude",
    meaning: {
      zh: "既指靜謐孤單，也隱含著因「少了某個人而顯得格外安靜」的那一抹曠野思緒。",
      en: "Quiet loneliness tinted with solitude—the hushed ache of a wide room missing a familiar voice."
    },
    note: {
      zh: "常出現於愛爾蘭民謠與西部島嶼散文，冷清中仍帶著詩意。",
      en: "Balances peaceful solitude and tender melancholy across Gaelic verse."
    },
    query: "\"uaigneas\" Irish meaning"
  },
  {
    id: "slainte",
    term: "Sláinte",
    script: "",
    pron: "slahn-chuh",
    origin: { zh: "愛爾蘭語・蘇格蘭蓋爾語", en: "Irish / Scottish Gaelic" },
    tag: "gathering",
    meaning: {
      zh: "舉杯時彼此互道的一聲祝福：「願你健康、願眼前歲月舒暢平安」。",
      en: "“Health”—the warm Gaelic toast raised calmly over tea, cider, or evening conversation."
    },
    note: {
      zh: "字面就是「健康」，帶出舉杯裡最素樸真摯的心意。",
      en: "Derived from Old Irish slán (“whole, sound, safe”)."
    },
    query: "\"sláinte\" Irish toast etymology"
  },
  {
    id: "cynefin",
    term: "Cynefin",
    script: "",
    pron: "kuh-neh-vin",
    origin: { zh: "威爾斯語", en: "Welsh" },
    tag: "memory",
    meaning: {
      zh: "一個人彷彿理所當然屬於的那片風景、空氣與環境——動物認得牠的窩，人認得他的谷。",
      en: "A felt sense of rooted habitat—the familiar hill, lane, or climate where your spirit knows home."
    },
    note: {
      zh: "原指牧羊人知道哪群羊屬於哪塊山坡，延伸出人與土地說不清的契合。",
      en: "Originally described how flocks instinctively recognize their home hillside."
    },
    query: "\"cynefin\" Welsh etymology"
  },
  {
    id: "hwyl",
    term: "Hwyl",
    script: "",
    pron: "hoo-eel",
    origin: { zh: "威爾斯語", en: "Welsh" },
    tag: "warmth",
    meaning: {
      zh: "歌聲、演說或熱忱投入某件事時忽然揚起的那股飽滿風帆感，令人忘情而動容。",
      en: "A stirring surge of heartfelt fervor—like sails catching a sudden, buoyant wind in song or speech."
    },
    note: {
      zh: "詞源原與「帆」有關，也用來形容愉快的興致與神采。",
      en: "Historically linked to “sail,” capturing joyful, uplifted momentum."
    },
    query: "\"hwyl\" Welsh meaning etymology"
  },
  {
    id: "awen",
    term: "Awen",
    script: "",
    pron: "ah-wen",
    origin: { zh: "威爾斯語", en: "Welsh" },
    tag: "light",
    meaning: {
      zh: "詩意靈感像微風突然吹過眉梢的那一下清澈震動，照亮尚未成形的詞句與旋律。",
      en: "Poetic inspiration—a sudden luminous breeze waking music, language, and imagination."
    },
    note: {
      zh: "威爾斯吟遊詩人（Eisteddfod）傳統核心字，詞源與「風、氣息、流動」相通。",
      en: "Rooted in ancient Celtic imagery of flowing breath and bardic clarity."
    },
    query: "\"awen\" Welsh inspiration etymology"
  },
  {
    id: "tawelwch",
    term: "Tawelwch",
    script: "",
    pron: "tah-well-ookh",
    origin: { zh: "威爾斯語", en: "Welsh" },
    tag: "solitude",
    meaning: {
      zh: "像傍晚雨停後的山谷一樣沒有尖銳聲響的柔和寂靜，讓心自然沉澱。",
      en: "Deep tranquil stillness—quiet calm across water or valleys when hurried noise fades out."
    },
    note: {
      zh: "來自 tawel（平靜溫柔），適合形容傍晚散步與熄燈前的幾分鐘。",
      en: "Everyday Welsh word prized for its soft, settled sound and feeling."
    },
    query: "\"tawelwch\" Welsh silence"
  },
  {
    id: "cianalas",
    term: "Cianalas",
    script: "",
    pron: "kee-ah-nah-lahs",
    origin: { zh: "蘇格蘭蓋爾語", en: "Scottish Gaelic" },
    tag: "memory",
    meaning: {
      zh: "離開高地海岸後，偶爾被鹹風、雨霧或風笛聲喚起的深沉鄉愁與故土牽掛。",
      en: "Deep yearning for home—a quiet Highland homesickness stirred by mist, sea wind, or old songs."
    },
    note: {
      zh: "與威爾斯 hiraeth 同源呼應，見證凱爾特群島共同的離散記憶。",
      en: "Scottish Gaelic counterpart to Welsh hiraeth, heavy with misty coastal longing."
    },
    query: "\"cianalas\" Scottish Gaelic meaning"
  },
  {
    id: "duthchas",
    term: "Dùthchas",
    script: "",
    pron: "doo-khahs",
    origin: { zh: "蘇格蘭蓋爾語", en: "Scottish Gaelic" },
    tag: "memory",
    meaning: {
      zh: "對祖傳土地的歸屬感與守護責任——相信人不是擁有大地，而是隸屬於它。",
      en: "Ancestral belonging coupled with reciprocal care for the land and lineage that shaped you."
    },
    note: {
      zh: "與愛爾蘭語 dúchas 同源，連結記憶、自然倫理與身份認同。",
      en: "Central Highland concept binding heritage, tongue, and environmental stewardship."
    },
    query: "\"dùthchas\" Scottish Gaelic meaning"
  },
  {
    id: "razdolye",
    term: "Razdolye",
    script: "раздолье",
    pron: "rahz-dohl-yeh",
    origin: { zh: "俄文", en: "Russian" },
    tag: "wander",
    meaning: {
      zh: "站在毫無邊際的俄羅斯草原或長河岸上，胸口驟然打開的自由遼闊感。",
      en: "Expansive open freedom—the lung-filling lift of stepping into wide plains with room to roam."
    },
    note: {
      zh: "與詞根 volya（自由／意志）相鄰，帶出無邊空間帶來的釋放。",
      en: "Evokes wide Russian vistas and the inner ease granted by spacious horizons."
    },
    query: "\"раздолье\" razdolye Russian meaning"
  },
  {
    id: "dusha",
    term: "Dusha",
    script: "душа",
    pron: "doo-shah",
    origin: { zh: "俄文・斯拉夫語族", en: "Russian" },
    tag: "warmth",
    meaning: {
      zh: "常被譯作「靈魂」，但在日常裡更貼近一個人的真誠底蘊、同理溫度與是否能敞開心聊。",
      en: "Soul or heartfelt warmth—whether a person, room, or song feels genuinely honest and alive."
    },
    note: {
      zh: "常用形容詞 dushevny（貼心的、真摯溫暖的）形容令人放鬆的相聚。",
      en: "Lives vividly in Russian poetry and everyday talk about warm, sincere company."
    },
    query: "\"душа\" dusha Russian meaning"
  },
  {
    id: "belye-nochi",
    term: "Belye nochi",
    script: "белые ночи",
    pron: "byeh-lee-yeh noh-chee",
    origin: { zh: "俄文", en: "Russian" },
    tag: "light",
    meaning: {
      zh: "聖彼得堡六月「白夜」：午夜兩點天空仍是銀灰色亮光，整座城市捨不得睡去，沿著運河漫步。",
      en: "“White nights”—soft silver twilight lasting all night across northern Russian summers."
    },
    note: {
      zh: "杜斯妥也夫斯基曾以同名中篇小說捕捉白夜裡的夢幻與微哀。",
      en: "Immortalized by Dostoevsky’s 1848 novella White Nights in St. Petersburg."
    },
    query: "\"белые ночи\" white nights Russia"
  },
  {
    id: "dacha",
    term: "Dacha",
    script: "дача",
    pron: "dah-chah",
    origin: { zh: "俄文", en: "Russian" },
    tag: "warmth",
    meaning: {
      zh: "城郊種滿蘋果樹、野花與小菜畦的季節木屋，是家人逃開城市忙碌、喝茶採莓的夏末天地。",
      en: "A modest country cottage with fruit trees and garden beds—refuge for slow weekends and tea."
    },
    note: {
      zh: "源自古動詞「給予」（davat），曾指賞賜土地，今日化為全民共同的慢生活記憶。",
      en: "Longstanding cultural tradition centering gardening, jam-making, and long porch meals."
    },
    query: "\"dacha\" дача Russian history"
  },
  {
    id: "zastolye",
    term: "Zastolye",
    script: "застолье",
    pron: "zah-stohl-yeh",
    origin: { zh: "俄文", en: "Russian" },
    tag: "gathering",
    meaning: {
      zh: "一場沒設結束鬧鐘的長桌聚餐：熱湯、故事、詩句與笑聲交錯，直到窗外顏色換了兩輪。",
      en: "An unhurried gathering around a shared table—stretching comfortably into hours of talk and song."
    },
    note: {
      zh: "由 za（在……旁）與 stol（桌子）合成，重視「在一起的時間」大於精緻排場。",
      en: "Literally “time spent at the table,” celebrating deep Russian hospitality."
    },
    query: "\"застолье\" zastolye Russian meaning"
  },
  {
    id: "gribnoy-dozhd",
    term: "Gribnoy dozhd",
    script: "грибной дождь",
    pron: "greeb-noy dohzh-d",
    origin: { zh: "俄文", en: "Russian" },
    tag: "nature",
    meaning: {
      zh: "「蘑菇雨」——大太陽底下飄過的溫暖細雨，老人說這樣的雨最讓林下蘑菇悄悄冒出頭。",
      en: "“Mushroom rain”—a gentle sunlit summer shower said to coax wild mushrooms up beneath birches."
    },
    note: {
      zh: "如同日本「狐狸出嫁」與韓國「狐狸雨」，是俄語裡最富童趣的陽光雨名稱。",
      en: "Playful Slavic folklore name for a warm, sparkling sunshower."
    },
    query: "\"грибной дождь\" mushroom rain Russian"
  },
  {
    id: "babye-leto",
    term: "Babye leto",
    script: "бабье лето",
    pron: "bahb-yeh lyeh-tah",
    origin: { zh: "俄文・波蘭文", en: "Russian / Polish" },
    tag: "warmth",
    meaning: {
      zh: "初秋冷風過後突然回暖的一兩週晴朗小陽春，蜘蛛絲在陽光裡亮晶晶飄過空中。",
      en: "A gentle spell of golden autumn warmth returning after early chill—carried on sunlit gossamer."
    },
    note: {
      zh: "類似北美所謂 Indian summer 或德語 Altweibersommer，在東歐滿載懷舊秋光。",
      en: "Cross-European folklore name for mild, radiant spells in September or October."
    },
    query: "\"бабье лето\" babye leto meaning"
  },
  {
    id: "listopad",
    term: "Listopad",
    script: "листопад",
    pron: "lees-tah-pahd",
    origin: { zh: "俄文・波蘭文・克羅埃西亞文", en: "Slavic" },
    tag: "memory",
    meaning: {
      zh: "「落葉」——也是波蘭語與克羅埃西亞語對「十一月」的詩意命名：一整個月都在安靜落下葉子。",
      en: "“Leaf-fall”—both drifting autumn leaves and the lyrical Slavic name for October or November."
    },
    note: {
      zh: "提醒我們古人是以樹林與天氣而非冷冰冰的數字為月份命名的。",
      en: "In Polish (listopad) and Czech (listopad) it names November; in Ukrainian, October (жовтень = yellow)."
    },
    query: "\"listopad\" Slavic month etymology"
  },
  {
    id: "ottepel",
    term: "Ottepel",
    script: "оттепель",
    pron: "oh-tyeh-pyel",
    origin: { zh: "俄文", en: "Russian" },
    tag: "warmth",
    meaning: {
      zh: "漫長嚴冬中間突然來到的那幾天融雪微暖，屋簷滴水咚咚作響，空氣多出久違的希望。",
      en: "A brief winter thaw—dripping eaves and softened air offering early relief amid long frost."
    },
    note: {
      zh: "1954 年愛倫堡同名小說更讓這字成為象徵社會舒緩與呼吸的歷史關鍵詞。",
      en: "Both vivid weather word and famous 1950s cultural metaphor for loosening times."
    },
    query: "\"оттепель\" ottepel Russian thaw"
  },
  {
    id: "tishina",
    term: "Tishina",
    script: "тишина",
    pron: "tee-shee-nah",
    origin: { zh: "俄文", en: "Russian" },
    tag: "solitude",
    meaning: {
      zh: "厚雪覆蓋白樺林或深夜停鐘後那種深沉圓滿的寂靜，大到能聽見心跳。",
      en: "Deep stillness—hushed silence after heavy snowfall that steadies breathing like an embrace."
    },
    note: {
      zh: "不同於單純無聲，總帶著寬廣而包覆的安全感。",
      en: "Often celebrated in Russian prose alongside winter dusk and tea."
    },
    query: "\"тишина\" tishina Russian silence"
  },
  {
    id: "prostor",
    term: "Prostor",
    script: "простор",
    pron: "prah-stohr",
    origin: { zh: "俄文", en: "Russian" },
    tag: "wander",
    meaning: {
      zh: "能讓視線直直望到遠方地平線、不必拐彎撞牆的開闊空間與心胸餘地。",
      en: "Open expanse—spaciousness across riverbeds, skies, or mind where thought moves without walls."
    },
    note: {
      zh: "與城市擁擠相對，像深吸一口凜冽而自由的長氣。",
      en: "Closely linked to razdolye, naming wide horizontal breathing room."
    },
    query: "\"простор\" prostor Russian space"
  },
  {
    id: "slota",
    term: "Słota",
    script: "",
    pron: "swoh-tah",
    origin: { zh: "波蘭文", en: "Polish" },
    tag: "solitude",
    meaning: {
      zh: "連日陰沉、夾著細雨與泥濘的典型秋末濕冷天，正好催人泡一壺熱紅茶窩在書堆裡。",
      en: "Raw, dreary autumn drizzle and mud—the kind of gray weather built for warm lamps and good books."
    },
    note: {
      zh: "充滿在地質感的季節單詞，讓人更珍惜屋內微光。",
      en: "Classic Polish autumn word contrasting wet sidewalks against cozy indoor light."
    },
    query: "\"słota\" Polish weather meaning"
  },
  {
    id: "przedwiosnie",
    term: "Przedwiośnie",
    script: "",
    pron: "pshehd-vyohsh-nyeh",
    origin: { zh: "波蘭文", en: "Polish" },
    tag: "light",
    meaning: {
      zh: "「春之前」——殘雪尚未融盡、樹枝還是光禿，但陽光與鳥聲已搶先洩漏季節秘密的縫隙期。",
      en: "“Pre-spring”—that sharp, expectant hinge after deep winter when thaw begins yet leaves wait."
    },
    note: {
      zh: "波蘭人為冬天與春天之間單獨保留的第六個季節，極具詩意。",
      en: "Literally “before-spring”; famously also titles Stefan Żeromski’s 1924 novel."
    },
    query: "\"przedwiośnie\" Polish pre-spring"
  },
  {
    id: "szron",
    term: "Szron",
    script: "",
    pron: "shrohn",
    origin: { zh: "波蘭文", en: "Polish" },
    tag: "light",
    meaning: {
      zh: "清晨霧氣在細枝、鐵絲與枯葉邊緣悄悄凝出的一層白絨羽狀霧淞。",
      en: "Crisp white hoarfrost rimming twigs, grasses, and window corners overnight in cold mist."
    },
    note: {
      zh: "比冰薄、比雪細，太陽光一照便閃爍成轉瞬即逝的銀塵。",
      en: "Delicate rime frost painting lacy winter geometry across silent meadows."
    },
    query: "\"szron\" Polish hoarfrost meaning"
  },
  {
    id: "zaduma",
    term: "Zaduma",
    script: "",
    pron: "zah-doo-mah",
    origin: { zh: "波蘭文", en: "Polish" },
    tag: "solitude",
    meaning: {
      zh: "帶著溫柔沉思的短暫走神，像看著蠟燭火苗或窗外雨滴慢慢陷入安靜的內心對話。",
      en: "Quiet reverie—gentle, slightly pensive reflection where the mind wanders inward undisturbed."
    },
    note: {
      zh: "十一月初波蘭諸聖節燭海（Zaduszki）正伴隨著這份沉靜思緒。",
      en: "Shares the root duma (thought/reflection), linked to calm autumn remembrance."
    },
    query: "\"zaduma\" Polish meaning reverie"
  },
  {
    id: "goscinnosc",
    term: "Gościnność",
    script: "",
    pron: "gohsh-cheen-nohshch",
    origin: { zh: "波蘭文", en: "Polish" },
    tag: "gathering",
    meaning: {
      zh: "「屋裡有客，神明便在」——波蘭老話「Gość w dom, Bóg w dom」所代表的不吝款待。",
      en: "Generous hospitality—warmly making room at the table and leaving no guest feeling hurried."
    },
    note: {
      zh: "源自傳統波蘭家庭永遠備著多一份茶點與空椅子的溫暖禮儀。",
      en: "Anchored by the proverb “A guest in the home is God in the home.”"
    },
    query: "\"gościnność\" Polish hospitality"
  },
  {
    id: "litost",
    term: "Lítost",
    script: "",
    pron: "lee-tohst",
    origin: { zh: "捷克文", en: "Czech" },
    tag: "memory",
    meaning: {
      zh: "米蘭・昆德拉曾說難以翻譯：忽然看清自己的狼狽與渺小那一刻湧起的酸楚、羞慚與惋惜。",
      en: "A sharp, sudden ache of humiliation and self-pity sparked by glimpsing your own vulnerability."
    },
    note: {
      zh: "作家 Milan Kundera 在《笑忘書》中專章剖析這個捷克獨有複雜情緒。",
      en: "Explored famously by Milan Kundera in The Book of Laughter and Forgetting."
    },
    query: "\"lítost\" Czech Milan Kundera meaning"
  },
  {
    id: "toulky",
    term: "Toulky",
    script: "",
    pron: "tohl-kee",
    origin: { zh: "捷克文", en: "Czech" },
    tag: "wander",
    meaning: {
      zh: "不趕景點也不設終點、穿著舊鞋在森林與老城小路隨意漫遊的長長散步。",
      en: "Aimless rambles—wandering woods, ridge trails, or winding town lanes with no firm schedule."
    },
    note: {
      zh: "捷克人熱愛週末背上輕便行囊走出城外，這份自由全收在這個輕快的複數詞裡。",
      en: "Reflects Czech love of unhurried tramp culture and countryside rambling."
    },
    query: "\"toulky\" Czech wandering meaning"
  },
  {
    id: "zakouti",
    term: "Zákoutí",
    script: "",
    pron: "zah-koh-tee",
    origin: { zh: "捷克文", en: "Czech" },
    tag: "solitude",
    meaning: {
      zh: "大街道轉角處不小心錯過的安靜小死巷、長滿常春藤的石拱門或老書店靠窗凹角。",
      en: "A tucked-away nook—quiet alley bend, mossy garden recess, or cozy window corner off the main path."
    },
    note: {
      zh: "由 za（背後）與 kout（角落）構成，專門獎勵放慢腳步的探索者。",
      en: "Literally “behind-corner,” naming hidden pocket sanctuaries in old European towns."
    },
    query: "\"zákoutí\" Czech meaning nook"
  },
  {
    id: "mriya",
    term: "Mriya",
    script: "мрія",
    pron: "mree-yah",
    origin: { zh: "烏克蘭文", en: "Ukrainian" },
    tag: "light",
    meaning: {
      zh: "不只是一個實際目標，而是像遠方微光那般明亮、溫柔又值得守住的夢想與憧憬。",
      en: "A luminous, tender daydream or aspiration—larger than a plan, held gently as distant light."
    },
    note: {
      zh: "比「目標」更富詩意，也是烏克蘭語裡最受珍視的希望單詞之一。",
      en: "Distinguished from mere goal or plan by its imaginative, uplifting gentleness."
    },
    query: "\"мрія\" mriya Ukrainian meaning"
  },
  {
    id: "zatyshok",
    term: "Zatyshok",
    script: "затишок",
    pron: "zah-tee-shohk",
    origin: { zh: "烏克蘭文", en: "Ukrainian" },
    tag: "warmth",
    meaning: {
      zh: "像躲進厚實窗簾後聽著窗外風雪、手裡捧著熱杯的那種無憂庇護與柔軟安穩。",
      en: "Sheltered coziness—calm warmth inside a quiet corner safe from wind, rush, and cold."
    },
    note: {
      zh: "與詞根 tysha（平靜）相通，近似北歐 hygge 的東歐溫暖變奏。",
      en: "Links quietness (tysha) with snug domestic warmth."
    },
    query: "\"затишок\" zatyshok Ukrainian cozy"
  },
  {
    id: "volya",
    term: "Volya",
    script: "воля",
    pron: "voh-lyah",
    origin: { zh: "烏克蘭文・俄文", en: "Ukrainian / Russian" },
    tag: "wander",
    meaning: {
      zh: "奇異地把「內在意志」與「外在自由」融為同一個字：只有心能呼吸，人才真正自由。",
      en: "Unites “free will” and “liberty”—quiet inner sovereignty paired with open breathing room."
    },
    note: {
      zh: "常見於烏克蘭民謠與草原詩歌中，承載深厚歷史重量。",
      en: "Dual meaning linking personal resolve directly to open freedom."
    },
    query: "\"воля\" volya Ukrainian meaning"
  },
  {
    id: "deru",
    term: "Derű",
    script: "",
    pron: "deh-roo",
    origin: { zh: "匈牙利文", en: "Hungarian" },
    tag: "light",
    meaning: {
      zh: "同時形容「雨後朗朗晴空」與「一個人經過風雨後仍清澈平和的好心境」。",
      en: "Serene cheer—meaning both clear blue daylight after clouds and bright, calm inner poise."
    },
    note: {
      zh: "匈牙利語將天氣清透與心境開朗寫成完全同一個簡短美麗的字。",
      en: "Pairs cloudless sky with quiet, grounded emotional clarity."
    },
    query: "\"derű\" Hungarian meaning clear sky"
  },
  {
    id: "zuzmara",
    term: "Zúzmara",
    script: "",
    pron: "zooz-mah-rah",
    origin: { zh: "匈牙利文", en: "Hungarian" },
    tag: "nature",
    meaning: {
      zh: "嚴寒大霧後悄悄包住每一根樹枝與鐵橋纜線的厚實白色冰晶，像整座城市忽然長出羽毛。",
      en: "Heavy crystalline rime encasing branches and fences after freezing winter fog."
    },
    note: {
      zh: "聲音本身宛如寒風掠過冰結晶時的細微沙沙聲。",
      en: "Evocative Hungarian winter weather term for thick, feathery hoarfrost."
    },
    query: "\"zúzmara\" Hungarian rime frost"
  },
  {
    id: "nyugalom",
    term: "Nyugalom",
    script: "",
    pron: "nyoo-gah-lohm",
    origin: { zh: "匈牙利文", en: "Hungarian" },
    tag: "solitude",
    meaning: {
      zh: "沒有催促、沒有警報聲，像夕陽緩緩沉入多瑙河面那樣沉著寬闊的平靜。",
      en: "Settled calm—deep inner quiet as though sunset had rested gently over wide river water."
    },
    note: {
      zh: "源自「休息／西沉」（nyug-）的詞根，將傍晚落日與安心歇息織在一起。",
      en: "Connected etymologically to both sunset (nyugat, west) and restful peace."
    },
    query: "\"nyugalom\" Hungarian calm etymology"
  },
  {
    id: "hajnal",
    term: "Hajnal",
    script: "",
    pron: "hoy-nahl",
    origin: { zh: "匈牙利文", en: "Hungarian" },
    tag: "light",
    meaning: {
      zh: "大地還睡著、第一線淡金與淡粉悄悄貼近地平線的那一刻清爽黎明。",
      en: "Early dawn—that pale translucent streak warming the horizon while streets are still hushed."
    },
    note: {
      zh: "亦為匈牙利優雅常見的女名，代表一天的潔淨起點。",
      en: "Both vivid time-of-day word and traditional Hungarian given name."
    },
    query: "\"hajnal\" Hungarian dawn meaning"
  },
  {
    id: "karge",
    term: "Karge",
    script: "",
    pron: "kahr-geh",
    origin: { zh: "愛沙尼亞文", en: "Estonian" },
    tag: "nature",
    meaning: {
      zh: "既形容「清冽凜爽的北國海風」，也用來讚美「不堆砌華飾、簡潔明朗的建築與氣質」。",
      en: "Crisply austere—evoking both sharp northern pine air and clean, unadorned aesthetic poise."
    },
    note: {
      zh: "在愛沙尼亞森林、石灰岩海岸與極簡木建築裡最常遇見的質感詞。",
      en: "Links brisk Baltic coastal freshness with restrained minimalist taste."
    },
    query: "\"karge\" Estonian meaning"
  },
  {
    id: "hamarik",
    term: "Hämarik",
    script: "",
    pron: "heh-mah-reek",
    origin: { zh: "愛沙尼亞文", en: "Estonian" },
    tag: "light",
    meaning: {
      zh: "仲夏愛沙尼亞幾乎沒有黑夜，黃昏（Hämarik）與黎明（Koit）在午夜輕輕牽手便各自離去。",
      en: "Northern twilight—personified in Estonian legend as dusk meeting dawn briefly at midsummer midnight."
    },
    note: {
      zh: "源自著名愛沙尼亞民間故事《Koit ja Hämarik》，歌詠永遠只相會一瞬的微光。",
      en: "Featured in the beloved Estonian folktale Koit ja Hämarik (Dawn and Dusk)."
    },
    query: "\"Koit ja Hämarik\" Estonian legend"
  },
  {
    id: "siluma",
    term: "Šiluma",
    script: "",
    pron: "shee-loo-mah",
    origin: { zh: "立陶宛文", en: "Lithuanian" },
    tag: "warmth",
    meaning: {
      zh: "不只是氣溫上升，更是寒冬裡毛衣、湯碗、擁抱與誠懇問候裡那股透進心裡的暖意。",
      en: "Warmth—embracing hearth heat, woolen sleeves, bright afternoon light, and human kindness."
    },
    note: {
      zh: "立陶宛語保留極古老的印歐語系韻尾，發音柔軟緩慢。",
      en: "Everyday Baltic word spanning physical coziness and affectionate warmth."
    },
    query: "\"šiluma\" Lithuanian warmth"
  },
  {
    id: "klusums",
    term: "Klusums",
    script: "",
    pron: "kloo-sooms",
    origin: { zh: "拉脫維亞文", en: "Latvian" },
    tag: "solitude",
    meaning: {
      zh: "波羅的海松林與細白沙灘交界處，只剩輕微海浪與風聲的那片完整寧靜。",
      en: "Restorative quiet—wide coastal stillness under pale Baltic skies where hurried thoughts untangle."
    },
    note: {
      zh: "常見於拉脫維亞詩歌與冬季散步散文裡。",
      en: "Treasured cultural texture of forest-to-sea stillness across Latvia."
    },
    query: "\"klusums\" Latvian silence"
  },
  {
    id: "daina",
    term: "Daina",
    script: "",
    pron: "dye-nah",
    origin: { zh: "拉脫維亞文・立陶宛文", en: "Latvian / Lithuanian" },
    tag: "memory",
    meaning: {
      zh: "流傳千年的簡短民謠四行詩，唱盡季節、播種、星辰與日常微光，是波羅的海人的口頭日記。",
      en: "Ancient concise folk song archiving seasons, harvest, love, and sky across Baltic generations."
    },
    note: {
      zh: "僅拉脫維亞便已記錄逾百萬首 dainas，至今仍在仲夏篝火旁傳唱。",
      en: "Vast oral tradition indexed in cabinets (Dainu skapis) and sung at midsummer."
    },
    query: "\"daina\" Latvian folk song UNESCO"
  },
  {
    id: "rukas",
    term: "Rūkas",
    script: "",
    pron: "roo-kahs",
    origin: { zh: "立陶宛文", en: "Lithuanian" },
    tag: "nature",
    meaning: {
      zh: "清晨平貼在琥珀海岸與松林間的乳白色低霧，讓整個世界暫時放低了音量。",
      en: "Low morning fog drifting softly through Baltic pines and amber-strewn shoreline dunes."
    },
    note: {
      zh: "常見於立陶宛民間傳說與清晨漁村的靜謐景致。",
      en: "Evocative atmospheric word of Baltic dawn landscapes."
    },
    query: "\"rūkas\" Lithuanian fog meaning"
  },
  {
    id: "skafrenningur",
    term: "Skafrenningur",
    script: "",
    pron: "skah-frehn-neen-goor",
    origin: { zh: "冰島文", en: "Icelandic" },
    tag: "nature",
    meaning: {
      zh: "地表剛積起的乾雪被低空強風斜斜捲起，像白色輕紗貼著地面快速奔跑的奇景。",
      en: "Ground-drifting wind-blown snow skimming low and fast like pale silk across frozen roads."
    },
    note: {
      zh: "冰島語對雪與風的組合有極為精密的分類，將細節化為可觸碰的詞。",
      en: "Vivid Icelandic compound for low blowing snow driven across already fallen drifts."
    },
    query: "\"skafrenningur\" Icelandic snow word"
  },
  {
    id: "slydda",
    term: "Slydda",
    script: "",
    pron: "sleed-dah",
    origin: { zh: "冰島文", en: "Icelandic" },
    tag: "nature",
    meaning: {
      zh: "半融化的濕雪伴隨著海風斜落下來，讓屋內橘黃窗燈顯得格外明亮溫柔。",
      en: "Sleet—half rain, half wet snow drifting off Atlantic skies toward glowing harbor windows."
    },
    note: {
      zh: "與挪威 sludd 同源，道出北大西洋秋冬常見的濕冷轉折。",
      en: "North Atlantic cognate of Norwegian sludd, capturing chilly sea-wind weather."
    },
    query: "\"slydda\" Icelandic sleet"
  },
  {
    id: "grianan",
    term: "Grianán",
    script: "",
    pron: "gree-ah-nahn",
    origin: { zh: "愛爾蘭語・蘇格蘭蓋爾語", en: "Irish / Scottish Gaelic" },
    tag: "light",
    meaning: {
      zh: "「向陽之室」——古老石屋裡特意朝南開窗、冬天只要出一點太陽就能暖烘烘曬背的小房間。",
      en: "A sunny south-facing parlor or conservatory—literally a “sun-room” built to gather rare rays."
    },
    note: {
      zh: "源自 grian（太陽），在多雨多霧的高地建築裡是最慷慨的溫柔設計。",
      en: "Rooted in grian (“sun”); also names historic hilltop stone forts like Grianán of Aileach."
    },
    query: "\"grianán\" Irish Gaelic sunny room"
  },
  {
    id: "ceol",
    term: "Ceol",
    script: "",
    pron: "kyohl",
    origin: { zh: "愛爾蘭語・蘇格蘭蓋爾語", en: "Irish / Scottish Gaelic" },
    tag: "gathering",
    meaning: {
      zh: "不只是樂器演奏，更是晚飯後在轉角小館裡彼此應和、把整個社區心跳調齊的活生生音樂。",
      en: "Music—especially live, communal fiddle and song that knits neighbors quietly together."
    },
    note: {
      zh: "常見搭配詞 ceol agus craic（音樂與好時光）。",
      en: "Paired classically with craic (“music and lively warmth”) across Gaelic pubs."
    },
    query: "\"ceol\" Irish Gaelic music"
  },
  {
    id: "blaths",
    term: "Blàths",
    script: "",
    pron: "blahhs",
    origin: { zh: "蘇格蘭蓋爾語", en: "Scottish Gaelic" },
    tag: "warmth",
    meaning: {
      zh: "寒冷高地午後走進屋內時，撲面而來的泥炭壁爐溫度與一聲帶著微笑的問候。",
      en: "Comforting warmth—both the radiant glow of a hearth fire and genuine human kindness."
    },
    note: {
      zh: "保留凱爾特語厚實而柔和的氣音，讓人光讀就覺得披上了毛呢披肩。",
      en: "Captures physical hearth warmth and welcoming emotional ease together."
    },
    query: "\"blàths\" Scottish Gaelic warmth"
  },
  {
    id: "samovar",
    term: "Samovar",
    script: "самовар",
    pron: "sah-mah-vahr",
    origin: { zh: "俄文", en: "Russian" },
    tag: "gathering",
    meaning: {
      zh: "「自己煮水」——高聳黃銅茶炊在長桌中央緩緩咕嘟作響，把整個下午的聊天溫熱守住。",
      en: "“Self-boiler”—a gleaming brass tea urn humming calmly at the center of long Russian gatherings."
    },
    note: {
      zh: "十八世紀起流行於東歐與波斯高加索地區，是好客家庭的溫暖圖騰。",
      en: "Compound of samo (self) and varit (to boil), central to unhurried tea culture."
    },
    query: "\"samovar\" самовар etymology history"
  },
  {
    id: "banya",
    term: "Banya",
    script: "баня",
    pron: "bahn-yah",
    origin: { zh: "俄文", en: "Russian" },
    tag: "warmth",
    meaning: {
      zh: "俄式蒸氣浴木屋：以滾熱石頭蒸氣與樺樹枝驅走深冬寒意，出門後再喝一壺溫熱草茶。",
      en: "Traditional Russian steam bathhouse pairing hot birch whisking with lingering herbal tea."
    },
    note: {
      zh: "歷史逾千年，既是洗去風塵之地，也是談天卸下防備的古老空間。",
      en: "Century-old Nordic-Slavic cousin of the Finnish sauna, built around renewal."
    },
    query: "\"banya\" баня Russian steam bath"
  },
  {
    id: "zarya",
    term: "Zarya",
    script: "заря",
    pron: "zah-ryah",
    origin: { zh: "俄文・斯拉夫語族", en: "Russian" },
    tag: "light",
    meaning: {
      zh: "日出前與日落後天空染上一抹淡淡玫紅的破曉霞光，斯拉夫民謠裡常化為守護清晨的女神。",
      en: "Dawn’s rosy glow (and evening blush)—personified in old Slavic folklore as sky’s quiet keeper."
    },
    note: {
      zh: "單一詞根同時擁抱了晨曦與晚霞這兩道最短暫的光縫。",
      en: "Poetic Slavic word naming both the first rose of morning and lingering sunset."
    },
    query: "\"заря\" zarya Russian dawn meaning"
  },
  {
    id: "kullerbytta",
    term: "Kullerbytta",
    script: "",
    pron: "kool-lehr-beet-tah",
    origin: { zh: "瑞典文", en: "Swedish" },
    tag: "gathering",
    meaning: {
      zh: "像孩子一樣在草地上毫無包袱地滾一個「前滾翻」，帶著純真的笑聲與天旋地轉的輕快。",
      en: "A playful somersault down soft grass—evoking unguarded childhood joy and bright tumbling."
    },
    note: {
      zh: "瑞典作家阿斯特麗德・林格倫筆下常常出現這個唸起來像翻跟斗一樣輕快的詞。",
      en: "Cheerful onomatopoeic word treasured in Swedish children’s books and summer lawns."
    },
    query: "\"kullerbytta\" Swedish somersault"
  },
  {
    id: "solfangare",
    term: "Solfångare",
    script: "",
    pron: "sool-fohng-ah-reh",
    origin: { zh: "瑞典文", en: "Swedish" },
    tag: "light",
    meaning: {
      zh: "「捉住陽光的人」：指掛在窗邊折射彩虹的小水晶，也溫柔形容愛往光亮處走的植物或靈魂。",
      en: "“Sun-catcher”—a glass prism casting quiet rainbows indoors, or someone quietly turning toward light."
    },
    note: {
      zh: "由 sol（太陽）與 fånga（捕捉）構成，充滿北歐漫冬後對光線的深深迷戀。",
      en: "Compound evoking winter’s longing to gather every drifting beam of light."
    },
    query: "\"solfångare\" Swedish sun catcher"
  },
  {
    id: "glaede",
    term: "Glæde",
    script: "",
    pron: "gleh-thuh",
    origin: { zh: "丹麥文", en: "Danish" },
    tag: "warmth",
    meaning: {
      zh: "不刺眼、不吵鬧，像喝到第一口熱茶或終於放下沉重包包時那種安安靜靜的純粹歡喜。",
      en: "Quiet, buoyant gladness—simple unforced joy blooming naturally inside ordinary hours."
    },
    note: {
      zh: "與工作喜悅 arbejdsglæde 同根，卻更單純地停留在當下的心滿意足。",
      en: "Simple Danish counterpart to joy, rooted softly in everyday gratitude."
    },
    query: "\"glæde\" Danish meaning joy"
  },
  {
    id: "norrsken",
    term: "Norrsken",
    script: "",
    pron: "nohr-shehn",
    origin: { zh: "瑞典文", en: "Swedish" },
    tag: "light",
    meaning: {
      zh: "「北方之光」：高緯度靜夜裡悄悄在松林上方垂掛、無聲搖曳的翡翠與淡紫光幕。",
      en: "“Northern shine”—quiet curtains of emerald and violet rippling silently above snowy pines."
    },
    note: {
      zh: "簡單兩個字，把極圈夜空最驚人的奇景收斂得如同低聲細語。",
      en: "Swedish counterpart to aurora borealis, literally “north-shine.”"
    },
    query: "\"norrsken\" Swedish northern lights"
  },
  {
    id: "kevat",
    term: "Kevät",
    script: "",
    pron: "keh-veht",
    origin: { zh: "芬蘭文", en: "Finnish" },
    tag: "light",
    meaning: {
      zh: "冰雪剛退、泥土尚濕卻突然溢滿白晝光線與鳥聲的芬蘭短促之春，像按下重新呼吸鍵。",
      en: "Spring—brief, radiant thaw in Finland when daylight surges back and creeks break free."
    },
    note: {
      zh: "歷經漫長冬夜後，芬蘭人總像迎接久別重逢的老友般迎接每個初春。",
      en: "Carries extraordinary relief and freshness after months of polar dusk."
    },
    query: "\"kevät\" Finnish spring meaning"
  },
  {
    id: "kos",
    term: "Kos",
    script: "",
    pron: "kohs",
    origin: { zh: "挪威文", en: "Norwegian" },
    tag: "warmth",
    meaning: {
      zh: "挪威日常裡無處不在的小小暖詞：一杯好咖啡、一段安心聊天、窗前一點蠟燭光，都叫做「很 kos」。",
      en: "Unfussy everyday coziness—tiny moments of ease, warmth, and easy companionship anywhere."
    },
    note: {
      zh: "是 koselig 的字根，更短也更親密，像隨時能收進口袋的暖暖包。",
      en: "Short versatile root behind koselig; applied to tea, cabins, music, and good friends."
    },
    query: "\"kos\" Norwegian meaning koselig"
  },
  {
    id: "gemutlichkeit",
    term: "Gemütlichkeit",
    script: "",
    pron: "guh-moot-likh-kyte",
    origin: { zh: "德文", en: "German" },
    tag: "warmth",
    meaning: {
      zh: "木頭酒館、溫厚湯氣與不趕時間的老朋友，交織出讓人卸下防備的舒坦自在。",
      en: "Warm, unhurried ease—soft lighting, hearty food, and welcome company inviting you to stay."
    },
    note: {
      zh: "與北歐 hygge、荷蘭 gezelligheid 並稱為歐洲三大溫暖生活詞。",
      en: "From Gemüt (“mind, heart, temperament”); celebrates unhurried hospitality."
    },
    query: "\"Gemütlichkeit\" German etymology"
  },
  {
    id: "zeitgeist",
    term: "Zeitgeist",
    script: "",
    pron: "tsyt-gyste",
    origin: { zh: "德文", en: "German" },
    tag: "memory",
    meaning: {
      zh: "「時代的靈魂」——潛藏在某個年代音樂、衣著、建築與日常焦慮背後的共同空氣。",
      en: "“Spirit of the times”—the shared mood, taste, and quiet assumptions shaping an era."
    },
    note: {
      zh: "18 世紀德國哲學家赫爾德推入思想史，後原封不動借入多國語言。",
      en: "Popularized by Johann Gottfried Herder in the late 1700s."
    },
    query: "\"Zeitgeist\" Herder German etymology"
  },
  {
    id: "schadenfreude",
    term: "Schadenfreude",
    script: "",
    pron: "shah-duhn-froy-duh",
    origin: { zh: "德文", en: "German" },
    tag: "gathering",
    meaning: {
      zh: "看見別人踩空或出小糗時，心底一閃而過、略帶不好意思的微小竊喜。",
      en: "A guilty flicker of amusement or satisfaction at someone else’s harmless stumble."
    },
    note: {
      zh: "由 Schaden（損失／麻煩）與 Freude（喜悅）構成，英文亦直接沿用。",
      en: "Compound of Schaden (harm) and Freude (joy); borrowed directly into English."
    },
    query: "\"Schadenfreude\" German etymology"
  },
  {
    id: "fremdschamen",
    term: "Fremdschämen",
    script: "",
    pron: "frehmt-sheh-muhn",
    origin: { zh: "德文", en: "German" },
    tag: "gathering",
    meaning: {
      zh: "明明不是自己出糗，卻忍不住替舞台上或影片裡的人感到腳趾抓地、臉頰微熱的尷尬。",
      en: "Secondhand embarrassment—flushing quietly on behalf of someone else’s awkward moment."
    },
    note: {
      zh: "由 fremd（陌生的／他人的）與 schämen（感到羞赧）組成，顯示微妙的同理心。",
      en: "Literally “to feel shame for a stranger,” widely adopted across German media."
    },
    query: "\"Fremdschämen\" German meaning"
  },
  {
    id: "ohrwurm",
    term: "Ohrwurm",
    script: "",
    pron: "ohr-voorm",
    origin: { zh: "德文", en: "German" },
    tag: "memory",
    meaning: {
      zh: "「耳朵裡的小蟲」——那段洗碗、走路、搭地鐵時仍會在腦海裡不停循環播放的三秒旋律。",
      en: "“Earworm”—a lingering tune that curls quietly inside your mind long after the song ends."
    },
    note: {
      zh: "英文借譯為 earworm，其實最早來自德文這個既形象又帶點俏皮的複合詞。",
      en: "Direct source of English “earworm” (loan translation from early 20th-century German)."
    },
    query: "\"Ohrwurm\" earworm German etymology"
  },
  {
    id: "kopfkino",
    term: "Kopfkino",
    script: "",
    pron: "kohpf-kee-noh",
    origin: { zh: "德文", en: "German" },
    tag: "solitude",
    meaning: {
      zh: "「腦內電影院」——閉上眼睛或發呆時，心裡不受控卻畫面清晰地放映起一場又一場假想劇情。",
      en: "“Head cinema”—vivid imaginary scenes unspooling silently inside your mind while daydreaming."
    },
    note: {
      zh: "由 Kopf（頭）與 Kino（電影院）合成，形容想像力悄悄加班的模樣。",
      en: "Playful German compound capturing silent inward daydreams and rehearsals."
    },
    query: "\"Kopfkino\" German meaning"
  },
  {
    id: "sitzfleisch",
    term: "Sitzfleisch",
    script: "",
    pron: "zeets-flysh",
    origin: { zh: "德文", en: "German" },
    tag: "craft",
    meaning: {
      zh: "「坐得住的肉」——形容為了寫完一本書、修好一只鐘而能安靜久坐不動的耐心與定力。",
      en: "“Sitting flesh”—calm stamina and patient endurance to stay with slow, demanding work."
    },
    note: {
      zh: "借自德語，常帶著讚賞工匠與研究者厚積薄發的幽默。",
      en: "Affectionately humorous noun honoring persistence over impatient haste."
    },
    query: "\"Sitzfleisch\" German meaning"
  },
  {
    id: "stammtisch",
    term: "Stammtisch",
    script: "",
    pron: "shtaahm-teesh",
    origin: { zh: "德文", en: "German" },
    tag: "gathering",
    meaning: {
      zh: "酒館或咖啡店裡固定留給一群老朋友的「常客長桌」，不用預約，總在每週同一晚聚首。",
      en: "A regulars’ table at a neighborhood café or inn—held open for familiar weekly company."
    },
    note: {
      zh: "桌面常插著一面小木牌寫著 Stammtisch，象徵安穩長久的街坊情誼。",
      en: "Historic social anchor of German, Austrian, and Swiss neighborhood taverns."
    },
    query: "\"Stammtisch\" German tradition"
  },
  {
    id: "kaffeeklatsch",
    term: "Kaffeeklatsch",
    script: "",
    pron: "kah-feh-klahch",
    origin: { zh: "德文", en: "German" },
    tag: "gathering",
    meaning: {
      zh: "午後切兩塊蘋果派、煮一壺濾咖啡，與三五好友坐下來天南地北聊家常的輕鬆聚會。",
      en: "An unhurried afternoon gathering over coffee, cake, and friendly neighborhood catch-up."
    },
    note: {
      zh: "源自德語 Klatsch（拍手／閒聊聲），也衍生出法文與英文對咖啡聚會的借詞。",
      en: "Lighthearted tradition centering warm pastries and candid everyday stories."
    },
    query: "\"Kaffeeklatsch\" German etymology"
  },
  {
    id: "kaffeehaus",
    term: "Kaffeehaus",
    script: "",
    pron: "kah-feh-hows",
    origin: { zh: "德文（奧地利）", en: "Austrian German" },
    tag: "solitude",
    meaning: {
      zh: "維也納的「第二客廳」：只要點一杯咖啡與一杯白水，就可以安心讀報、寫作坐上一整個下午。",
      en: "Traditional Viennese coffeehouse—unhurried salon where one cup buys hours with marble and newspapers."
    },
    note: {
      zh: "2011 年維也納咖啡館文化登錄聯合國無形文化遺產，被譽為「時間與空間都可以消費的地方」。",
      en: "UNESCO-listed heritage praised as a place where time and space are consumed alongside coffee."
    },
    query: "\"Wiener Kaffeehaus\" UNESCO history"
  },
  {
    id: "abendrot",
    term: "Abendrot",
    script: "",
    pron: "ah-behnt-roht",
    origin: { zh: "德文", en: "German" },
    tag: "light",
    meaning: {
      zh: "日落西山後留在雲層底部的溫柔胭脂紅，映亮屋頂、老教堂尖塔與回家的單車道。",
      en: "Evening red—the lingering crimson and amber brushed across western clouds right after sunset."
    },
    note: {
      zh: "與晨光 Morgenrot 相映成趣，常見於舒伯特藝術歌曲與浪漫派詩歌。",
      en: "Poetic staple of German Romanticism and Schubert Lieder."
    },
    query: "\"Abendrot\" Morgenrot German poetry"
  },
  {
    id: "morgenrot",
    term: "Morgenrot",
    script: "",
    pron: "mohr-guhn-roht",
    origin: { zh: "德文", en: "German" },
    tag: "light",
    meaning: {
      zh: "破曉之前點亮東方雲海的第一抹玫瑰金，比傍晚更清冷，像重新打開一張乾淨白紙。",
      en: "Dawn glow—cool rose-gold light spreading silently across eastern ridges before daybreak."
    },
    note: {
      zh: "民間氣象俗語說「Morgenrot, Schlechtwetter droht」（朝霞常伴隨水氣變天）。",
      en: "Mirrored in German weather lore alongside Abendrot."
    },
    query: "\"Morgenrot\" German meaning"
  },
  {
    id: "zwielicht",
    term: "Zwielicht",
    script: "",
    pron: "tsvee-likht",
    origin: { zh: "德文", en: "German" },
    tag: "light",
    meaning: {
      zh: "白天與黑夜彼此拉鋸、連樹枝輪廓都像剪紙一樣微微發糊的「雙重之光」。",
      en: "Twilight—“double light,” the wavering seam when day and night share the sky together."
    },
    note: {
      zh: "詞根 zwie- 意為「兩重／介於兩者之間」，點出黃昏曖昧迷人的質地。",
      en: "Etymologically “two-light,” hovering softly between daylight and dark."
    },
    query: "\"Zwielicht\" German etymology"
  },
  {
    id: "altweibersommer",
    term: "Altweibersommer",
    script: "",
    pron: "ahlt-vy-buh-zoh-muhr",
    origin: { zh: "德文", en: "German" },
    tag: "warmth",
    meaning: {
      zh: "初秋轉涼後突然回返的幾日金黃晴暖，細白蜘蛛絲在陽光下閃閃發亮地飄過草原。",
      en: "A late mild spell of glowing autumn sun marked by gossamer silk drifting gently overhead."
    },
    note: {
      zh: "與古德語「織絲／結網」有關，非貶義，而是溫柔描寫秋日空中的銀絲。",
      en: "Historically linked to Old High German weaving words, evoking glistening spider silk."
    },
    query: "\"Altweibersommer\" German etymology"
  },
  {
    id: "sommerfrische",
    term: "Sommerfrische",
    script: "",
    pron: "zoh-muhr-free-shuh",
    origin: { zh: "德文（奧地利）", en: "German / Austrian" },
    tag: "wander",
    meaning: {
      zh: "「夏日的清涼」：躲開城市酷熱，搭火車住進阿爾卑斯湖畔小旅館慢慢散步的避暑長假。",
      en: "“Summer freshness”—fleeing humid city pavements for alpine lakes, cool meadows, and long walks."
    },
    note: {
      zh: "十九世紀起盛行於奧地利與南提洛，留下一連串湖畔詩歌與水彩畫。",
      en: "Classic 19th-century alpine retreat tradition blending cool air, leisure, and notebooks."
    },
    query: "\"Sommerfrische\" Austria etymology"
  },
  {
    id: "tauwetter",
    term: "Tauwetter",
    script: "",
    pron: "tow-veh-tuhr",
    origin: { zh: "德文", en: "German" },
    tag: "nature",
    meaning: {
      zh: "冬日僵硬的冰面開始融化、屋簷滴滴答答落水的溫暖轉折天，空氣重回濕潤泥土香。",
      en: "Thawing weather—winter’s hard freeze softening into dripping eaves and dark damp pavements."
    },
    note: {
      zh: "與俄文 ottepel 呼應，是中歐告別深冬前的清脆序曲。",
      en: "Marks the audible relief of melting snow dripping down old cobblestone lanes."
    },
    query: "\"Tauwetter\" German thaw"
  },
  {
    id: "graupel",
    term: "Graupel",
    script: "",
    pron: "grow-puhl",
    origin: { zh: "德文", en: "German" },
    tag: "nature",
    meaning: {
      zh: "介於雪花與冰雹之間的細小軟白雪丸，落在外套肩頭發出輕輕的「沙沙」脆響。",
      en: "Soft snow pellets—tiny crisp beads rimed in winter cloud, bouncing lightly off wool coats."
    },
    note: {
      zh: "氣象學正式英文術語直接借自德文 Graupel（意為「小珍珠／去殼大麥粒」）。",
      en: "Borrowed into English meteorology from German meaning “pearled grain.”"
    },
    query: "\"Graupel\" German meteorology etymology"
  },
  {
    id: "raureif",
    term: "Raureif",
    script: "",
    pron: "row-ryfe",
    origin: { zh: "德文", en: "German" },
    tag: "light",
    meaning: {
      zh: "凍霧在松針、木籬與枯草上長出的厚實銀白霜毛，讓平凡公園一夜變成水晶森林。",
      en: "Feathery hoarfrost spun overnight out of freezing mist across bare branches and fences."
    },
    note: {
      zh: "「rau」為粗糙／毛茸茸，「Reif」指霜，形象描寫霜晶的觸感。",
      en: "Descriptive compound pairing “rough/shaggy” with “frost.”"
    },
    query: "\"Raureif\" German hoarfrost"
  },
  {
    id: "gelassenheit",
    term: "Gelassenheit",
    script: "",
    pron: "guh-lah-suhn-hyte",
    origin: { zh: "德文", en: "German" },
    tag: "solitude",
    meaning: {
      zh: "「放下執著後的從容平靜」：允許事物照原本的節奏展開，不急著強扭也不急著慌張。",
      en: "Serene composure—calmly letting go of anxious control and resting steady amid uncertainty."
    },
    note: {
      zh: "中世紀哲學家梅斯特・艾克哈特與海德格皆曾深論這個極富留白智慧的德詞。",
      en: "Key philosophical term from Meister Eckhart through Martin Heidegger."
    },
    query: "\"Gelassenheit\" Eckhart Heidegger meaning"
  },
  {
    id: "wehmut",
    term: "Wehmut",
    script: "",
    pron: "veh-moot",
    origin: { zh: "德文", en: "German" },
    tag: "memory",
    meaning: {
      zh: "帶一點溫柔微疼的懷念與感傷，不同於絕望，而是安靜向逝去時光道一聲感謝。",
      en: "Tender melancholy—quiet nostalgia tinged with sweetness for seasons that cannot return."
    },
    note: {
      zh: "浪漫派詩歌最常見的靈魂底色，在秋風與舊信裡悄然浮現。",
      en: "Combines Weh (ache) and Mut (mood/heart); softer cousin of Weltschmerz."
    },
    query: "\"Wehmut\" German melancholy meaning"
  },
  {
    id: "zweisamkeit",
    term: "Zweisamkeit",
    script: "",
    pron: "tsvy-zahm-kyte",
    origin: { zh: "德文", en: "German" },
    tag: "gathering",
    meaning: {
      zh: "「兩個人共同的獨處」——把世界噪音留在門外，只留兩個人並肩安靜待著的親密時光。",
      en: "“Twoness”—cozy togetherness where two people share a calm, unbothered world apart."
    },
    note: {
      zh: "巧妙改寫孤獨 Einsamkeit（Ein＝一），把一換成 zwei（二）。",
      en: "Wordplay replacing ein (“one”) in Einsamkeit (solitude) with zwei (“two”)."
    },
    query: "\"Zweisamkeit\" German etymology"
  },
  {
    id: "augenblick",
    term: "Augenblick",
    script: "",
    pron: "ow-guhn-bleek",
    origin: { zh: "德文", en: "German" },
    tag: "light",
    meaning: {
      zh: "「一眼瞥過的光陰」——眼睛一眨的短短瞬間，提醒人許多美好只肯停駐一秒。",
      en: "“Glance of the eye”—a fleeting blink-sized instant charged with sudden clarity or feeling."
    },
    note: {
      zh: "直譯「眨眼之間」，常被哲學家齊克果用以描寫時間裡的永恆縫隙。",
      en: "Literally “eye-blink”; explored deeply in European philosophy and poetry."
    },
    query: "\"Augenblick\" German etymology"
  },
  {
    id: "lichtblick",
    term: "Lichtblick",
    script: "",
    pron: "likht-bleek",
    origin: { zh: "德文", en: "German" },
    tag: "light",
    meaning: {
      zh: "「一束光線的瞥見」——在漫長陰雨或低潮日子裡忽然亮起的小小好消息與轉機。",
      en: "“Glimpse of light”—a quiet ray of hope or welcome ease breaking through a cloudy stretch."
    },
    note: {
      zh: "既形容穿雲落下的實體陽光，也溫暖描繪心裡鬆一口氣的剎那。",
      en: "Compound of Licht (light) and Blick (glance), spanning weather and quiet hope."
    },
    query: "\"Lichtblick\" German meaning"
  },
  {
    id: "ruhepol",
    term: "Ruhepol",
    script: "",
    pron: "roo-uh-pohl",
    origin: { zh: "德文", en: "German" },
    tag: "solitude",
    meaning: {
      zh: "「平靜的軸心」——無論身邊多喧鬧急迫，只要坐到那裡或見到那個人，心跳就自然慢下來。",
      en: "“Pole of calm”—a quiet place or steadying person whose presence anchors a chaotic week."
    },
    note: {
      zh: "由 Ruhe（寧靜）與 Pol（磁極／樞紐）構成，帶有物理般的安定感。",
      en: "Describes an unhurried sanctuary—spatial or human—amid hurried days."
    },
    query: "\"Ruhepol\" German meaning"
  },
  {
    id: "spaziergang",
    term: "Spaziergang",
    script: "",
    pron: "shpah-tseer-gahng",
    origin: { zh: "德文", en: "German" },
    tag: "wander",
    meaning: {
      zh: "不趕路也不計步數的傍晚散步——單純出門透口氣、看樹葉與窗內燈光亮起。",
      en: "A leisurely stroll taken purely for air, perspective, and the pleasure of unhurried steps."
    },
    note: {
      zh: "德國人珍視飯後與週日午後的長長步行，甚至視為「給思緒透氣」。",
      en: "Everyday staple of German, Austrian, and Swiss weekend rhythm."
    },
    query: "\"Spaziergang\" German walk culture"
  },
  {
    id: "bummel",
    term: "Bummel",
    script: "",
    pron: "boom-muhl",
    origin: { zh: "德文", en: "German" },
    tag: "wander",
    meaning: {
      zh: "帶著點可愛任性地在書店、麵包店與舊巷裡閒晃一整天，毫無效率指標的慢步。",
      en: "An aimless, unhurried ramble lingering past bookshop windows and corner cafés without a clock."
    },
    note: {
      zh: "衍生意為「放慢腳步偷個閒」（bummeln），令人想起老城石板路。",
      en: "Evokes relaxed browsing and drifting rather than brisk exercise."
    },
    query: "\"Bummel\" German strolling meaning"
  },
  {
    id: "fachwerk",
    term: "Fachwerk",
    script: "",
    pron: "fahkh-vehrk",
    origin: { zh: "德文", en: "German" },
    tag: "craft",
    meaning: {
      zh: "德國與瑞士老城中以深色橡木樑架咬合白灰泥牆的「半木構造」，像為街道畫上溫柔幾何。",
      en: "Half-timbered architecture interlocking carved oak beams with warm lime plaster facades."
    },
    note: {
      zh: "不用鋼筋，憑榫卯受力數百年，讓整排小屋在坡道上顯得親切耐看。",
      en: "Centuries-old joinery defining historic towns across central Europe."
    },
    query: "\"Fachwerk\" German architecture"
  },
  {
    id: "kachelofen",
    term: "Kachelofen",
    script: "",
    pron: "kahkh-uhl-oh-fuhn",
    origin: { zh: "德文", en: "German" },
    tag: "warmth",
    meaning: {
      zh: "貼滿手工釉陶磚的傳統大型暖爐，傍晚生一次火就能緩緩放出一整夜柔和不乾燥的暖氣。",
      en: "Ceramic-tiled masonry stove that stores evening fire and radiates gentle heat all night long."
    },
    note: {
      zh: "常連著一張靠爐長凳（Ofenbank），成為阿爾卑斯冬夜最搶手的靠背位。",
      en: "Classic central-European thermal mass hearth prized for quiet, steady comfort."
    },
    query: "\"Kachelofen\" tiled stove history"
  },
  {
    id: "schrebergarten",
    term: "Schrebergarten",
    script: "",
    pron: "shreh-buhr-gahr-tuhn",
    origin: { zh: "德文", en: "German" },
    tag: "nature",
    meaning: {
      zh: "城邊一片劃分成方格的市民小菜園：種滿蘋果樹、玫瑰與番茄，還搭著一間泡茶小木棚。",
      en: "A modest urban allotment garden tucked with fruit trees, beans, flowers, and a tiny tea shed."
    },
    note: {
      zh: "紀念十九世紀醫師 Moritz Schreber，讓無數公寓居民擁有自己的四季泥土。",
      en: "Beloved green pocket sanctuaries lining German and Austrian city edges."
    },
    query: "\"Schrebergarten\" allotment history"
  },
  {
    id: "lebensfreude",
    term: "Lebensfreude",
    script: "",
    pron: "leh-buhns-froy-duh",
    origin: { zh: "德文", en: "German" },
    tag: "warmth",
    meaning: {
      zh: "「活著的喜悅」——在第一口熱湯、窗邊太陽與好音樂裡重新感受到生命本身很值得。",
      en: "Zest for living—honest delight in being alive inside simple textures, seasons, and company."
    },
    note: {
      zh: "與法文 joie de vivre 遙相呼應，比亢奮更 grounded、更溫柔。",
      en: "Warm German counterpart to joie de vivre celebrating daily vitality."
    },
    query: "\"Lebensfreude\" German meaning"
  },
  {
    id: "andacht",
    term: "Andacht",
    script: "",
    pron: "ahn-dahkht",
    origin: { zh: "德文", en: "German" },
    tag: "solitude",
    meaning: {
      zh: "暫停手邊碎事，帶著一點安靜敬畏全心注視眼前的音樂、暮色或一件手作器物。",
      en: "Quiet, reverent attentiveness—still focus offered wholeheartedly to music, art, or dusk."
    },
    note: {
      zh: "來自 denken（思考），將「專心傾聽」昇華成一段純淨無擾的時刻。",
      en: "Rooted etymologically in deep thought; used both spiritually and aesthetically."
    },
    query: "\"Andacht\" German meaning"
  },
  {
    id: "staunen",
    term: "Staunen",
    script: "",
    pron: "shtow-nuhn",
    origin: { zh: "德文", en: "German" },
    tag: "light",
    meaning: {
      zh: "像孩子第一次看見雪花落在睫毛上那樣，不急著解釋原理、先安靜驚歎片刻的眼神。",
      en: "Unforced wonder—pausing in quiet amazement before rushing to label or explain a thing."
    },
    note: {
      zh: "柏拉圖與德國哲學皆視「驚歎」為真正認識世界的柔和開端。",
      en: "Celebrates quiet curiosity and wide-eyed stillness over jaded cynicism."
    },
    query: "\"Staunen\" German wonder"
  },
  {
    id: "verschnaufpause",
    term: "Verschnaufpause",
    script: "",
    pron: "fehr-shnowf-pow-zuh",
    origin: { zh: "德文", en: "German" },
    tag: "solitude",
    meaning: {
      zh: "「喘口氣的停頓」——在兩段忙碌之間特意留出的十分鐘，倒杯水、望向窗外、不看訊息。",
      en: "A brief breathing pause—ten quiet minutes carved out to exhale before stepping forward again."
    },
    note: {
      zh: "動詞 verschnaufen 即「好好吸一口氣緩過來」，極為貼近身體體感。",
      en: "Compound evoking a welcome rest beside a mountain trail or crowded desk."
    },
    query: "\"Verschnaufpause\" German meaning"
  },
  {
    id: "einklang",
    term: "Einklang",
    script: "",
    pron: "yne-klahng",
    origin: { zh: "德文", en: "German" },
    tag: "gathering",
    meaning: {
      zh: "「同一聲響」——兩把樂器、兩個人或身心與自然之間對準頻率後那股安穩的和諧。",
      en: "Harmony—“one sound,” when voices, seasons, or inner rhythms settle quietly into tune."
    },
    note: {
      zh: "字面是「同音共振」，常用於「與自己取得和諧」（im Einklang sein）。",
      en: "Literally “unison sound,” uniting musical resonance and serene alignment."
    },
    query: "\"Einklang\" German harmony etymology"
  },
  {
    id: "ochtendgloren",
    term: "Ochtendgloren",
    script: "",
    pron: "ohkh-tuhnt-gloh-ruhn",
    origin: { zh: "荷蘭文", en: "Dutch" },
    tag: "light",
    meaning: {
      zh: "運河水面還沒醒透時，東邊地平線悄悄泛起的第一層淡粉與灰金薄光。",
      en: "First glow of dawn—pale rose and pearl brightening slowly across still Dutch canals."
    },
    note: {
      zh: "荷蘭語極具畫面感的晨光複合詞，彷彿能看見霧氣慢慢消退。",
      en: "Poetic compound pairing ochtend (morning) and gloren (soft gleaming)."
    },
    query: "\"ochtendgloren\" Dutch dawn meaning"
  },
  {
    id: "avondrood",
    term: "Avondrood",
    script: "",
    pron: "ah-vohnt-roht",
    origin: { zh: "荷蘭文", en: "Dutch" },
    tag: "light",
    meaning: {
      zh: "晚風拂過風車與磚牆時，把整片低地平原天空烘成琥珀銅紅的溫柔晚霞。",
      en: "Evening red—warm sunset copper stretching wide across flat lowland skies and brick gables."
    },
    note: {
      zh: "低地國俗語說「Avondrood, morgen mooi weer goed」（晚霞紅，明日多好天）。",
      en: "Echoes the German Abendrot and classic sailors’ sky lore."
    },
    query: "\"avondrood\" Dutch sunset lore"
  },
  {
    id: "schemering",
    term: "Schemering",
    script: "",
    pron: "skheh-muh-ring",
    origin: { zh: "荷蘭文", en: "Dutch" },
    tag: "light",
    meaning: {
      zh: "荷蘭老畫裡那層介於亮與暗之間的柔和暮光，街上燈影一盞盞落進運河水波裡。",
      en: "Soft twilight—muted Dutch dusk bridging daylight and glowing living-room windows."
    },
    note: {
      zh: "與德國 Zwielicht、北歐 skumring 共享那段讓人自然想拉上窗簾前的藍光。",
      en: "Invokes the famous luminous half-light of Vermeer and Dutch Golden Age interiors."
    },
    query: "\"schemering\" Dutch twilight meaning"
  },
  {
    id: "motregen",
    term: "Motregen",
    script: "",
    pron: "moht-reh-guhn",
    origin: { zh: "荷蘭文", en: "Dutch" },
    tag: "nature",
    meaning: {
      zh: "細如粉塵、幾乎無聲飄在臉頰上的荷蘭毛毛雨，當地人照常踩著腳踏車穿過微霧。",
      en: "Fine misty drizzle drifting sideways off the North Sea—light enough to keep cycling through."
    },
    note: {
      zh: "與暴雨 stortbui、驟雨 plensbui 共同組成荷蘭極豐富的雨語家族。",
      en: "Everyday companion to cycling life along canals and brick alleys."
    },
    query: "\"motregen\" Dutch drizzle word"
  },
  {
    id: "stortbui",
    term: "Stortbui",
    script: "",
    pron: "stohrt-boy",
    origin: { zh: "荷蘭文", en: "Dutch" },
    tag: "nature",
    meaning: {
      zh: "說下就下、毫無預兆倒下整片水簾的豪爽傾盆大雨，總令人笑著衝進街角咖啡廳。",
      en: "Sudden pouring downpour—sending cyclists ducking warmly beneath striped café awnings."
    },
    note: {
      zh: "與低地平坦天際線相映：烏雲遠遠滾來，幾分鐘後便痛快落完放晴。",
      en: "Vivid everyday Dutch weather word for dramatic passing cloudbursts."
    },
    query: "\"stortbui\" Dutch downpour"
  },
  {
    id: "mijmeren",
    term: "Mijmeren",
    script: "",
    pron: "my-muh-ruhn",
    origin: { zh: "荷蘭文", en: "Dutch" },
    tag: "solitude",
    meaning: {
      zh: "毫無壓力地望著運河波紋或一杯冒煙紅茶，任憑溫柔舊記憶與白日夢慢慢浮上來。",
      en: "Gentle musing—letting quiet memories and unhurried thoughts drift without solving anything."
    },
    note: {
      zh: "比「思考」鬆弛許多，像給心緒留出一張靠窗木椅。",
      en: "Soft Dutch verb akin to quiet fireside daydreaming."
    },
    query: "\"mijmeren\" Dutch meaning musing"
  },
  {
    id: "knus",
    term: "Knus",
    script: "",
    pron: "knoos",
    origin: { zh: "荷蘭文", en: "Dutch" },
    tag: "warmth",
    meaning: {
      zh: "小巧、不寬敞卻剛剛好的溫暖角落：低矮木樑、暖燈與正好能窩兩人的沙發。",
      en: "Snug and cozy—an intimate, comfortably scaled space that feels immediately safe and warm."
    },
    note: {
      zh: "比宏偉奢華更接近荷蘭人偏愛的人性尺度與安心感。",
      en: "Often paired with gezellig to describe warmly proportioned rooms and cafés."
    },
    query: "\"knus\" Dutch cozy meaning"
  },
  {
    id: "kneuterig",
    term: "Kneuterig",
    script: "",
    pron: "knuh-tuh-rikh",
    origin: { zh: "荷蘭文", en: "Dutch" },
    tag: "warmth",
    meaning: {
      zh: "帶著一點老派可愛的居家樸素感——手編桌巾、碎花茶壺與不急不趕的週末早晨。",
      en: "Quaintly homely—modest, old-fashioned domestic charm that feels unpretentiously endearing."
    },
    note: {
      zh: "既可略帶善意打趣，也常悄悄藏著讓人放鬆的親切。",
      en: "Describes charmingly modest, cozy everyday routines."
    },
    query: "\"kneuterig\" Dutch meaning"
  },
  {
    id: "borrel",
    term: "Borrel",
    script: "",
    pron: "boh-ruhl",
    origin: { zh: "荷蘭文", en: "Dutch" },
    tag: "gathering",
    meaning: {
      zh: "傍晚收工後與同事朋友圍在街角小酒館，點一杯飲料與幾盤炸點心慢慢聊聊天的歡聚。",
      en: "Casual late-afternoon drink and small bites with friends or colleagues marking the workday’s close."
    },
    note: {
      zh: "動詞 borrelen 代表那份「把一天的緊張輕鬆收尾」的社交習慣（如 vrijdagmiddagborrel）。",
      en: "Quintessential Dutch end-of-week tradition (often nicknamed vrijmibo)."
    },
    query: "\"borrel\" vrijmibo Dutch tradition"
  },
  {
    id: "hofje",
    term: "Hofje",
    script: "",
    pron: "hohf-yuh",
    origin: { zh: "荷蘭文", en: "Dutch" },
    tag: "solitude",
    meaning: {
      zh: "藏在鬧市窄門後面的中世紀方庭花園，被一圈紅磚矮屋輕輕圍住，一關門就聽不見喧囂。",
      en: "A hidden courtyard garden ringed by historic brick almshouses—instant calm behind a street door."
    },
    note: {
      zh: "阿姆斯特丹、台夫特與哈倫至今仍靜靜藏著數十座對行人敞開的百年 hofjes。",
      en: "Historic Dutch charitable courtyards prized today as quiet green pockets."
    },
    query: "\"hofje\" Dutch hidden courtyard"
  },
  {
    id: "goesting",
    term: "Goesting",
    script: "",
    pron: "khohs-ting",
    origin: { zh: "佛拉芒荷蘭文", en: "Flemish Dutch" },
    tag: "warmth",
    meaning: {
      zh: "發自心底一股真實而帶著生命力的「好想吃、好想去、好想做」的熱情與興致。",
      en: "Appetite and zest—a heartfelt craving or eager spark to enjoy good food, travel, or life."
    },
    note: {
      zh: "佛拉芒語（比利時）最受喜愛的語彙之一，曾獲選年度最美荷蘭語詞。",
      en: "Voted beloved Flemish word; captures joyful eagerness far richer than plain “desire.”"
    },
    query: "\"goesting\" Flemish word meaning"
  },
  {
    id: "bourgondisch",
    term: "Bourgondisch",
    script: "",
    pron: "boor-khohn-dees",
    origin: { zh: "荷蘭文・佛拉芒文", en: "Dutch / Flemish" },
    tag: "gathering",
    meaning: {
      zh: "像勃艮第公爵盛宴一樣懂得好好吃喝、拉長夜晚與分享笑聲的從容享樂氣度。",
      en: "Warm bon vivant spirit—savoring generous tables, fine drinks, and unhurried companionship."
    },
    note: {
      zh: "源於中世紀勃艮第宮廷文化在低地國留下的悠閒飲食印記。",
      en: "Traces back to the lavish, convivial feasts of medieval Burgundian courts."
    },
    query: "\"bourgondisch\" Dutch Flemish meaning"
  },
  {
    id: "pootjebaden",
    term: "Pootjebaden",
    script: "",
    pron: "poh-chyuh-bah-duhn",
    origin: { zh: "荷蘭文", en: "Dutch" },
    tag: "nature",
    meaning: {
      zh: "不換泳衣、只是把褲管捲起來赤腳走進涼爽海浪或淺溪裡踩水消暑的簡單快樂。",
      en: "Paddling bare feet in shallow surf or cool streams with trousers rolled gently to the knees."
    },
    note: {
      zh: "保留著童年夏天不需要複雜裝備也能開心半小時的純真。",
      en: "Playful everyday Dutch verb for wading ankle-deep along coastlines."
    },
    query: "\"pootjebaden\" Dutch meaning"
  },
  {
    id: "bakkie",
    term: "Bakkie doen",
    script: "",
    pron: "bahk-kee doon",
    origin: { zh: "荷蘭文", en: "Dutch" },
    tag: "gathering",
    meaning: {
      zh: "「來喝一小杯咖啡吧」——不帶正式排場，就是鄰居順手推開門坐十分鐘聊近況。",
      en: "Dropping in casually for a quick cup of coffee and an unforced catch-up."
    },
    note: {
      zh: "縮寫詞 bakkie（小杯）道出荷蘭日常的簡樸與真誠。",
      en: "Colloquial warmth welcoming friends across the kitchen table."
    },
    query: "\"bakkie doen\" Dutch coffee meaning"
  },
  {
    id: "gracht",
    term: "Gracht",
    script: "",
    pron: "khrahkht",
    origin: { zh: "荷蘭文", en: "Dutch" },
    tag: "light",
    meaning: {
      zh: "兩側排列著窄高磚屋與垂柳的城中運河，黃昏時窗燈倒映在緩慢流動的水面上。",
      en: "A tree-lined urban canal flanked by brick gables—softly doubling lantern light on its water."
    },
    note: {
      zh: "源自「挖掘」（graven），卻已化為低地城市最具詩意的散步骨架。",
      en: "Signature historic waterway framing Amsterdam, Utrecht, and Delft."
    },
    query: "\"gracht\" Dutch canal etymology"
  },
  {
    id: "slenteren",
    term: "Slenteren",
    script: "",
    pron: "slehn-tuh-ruhn",
    origin: { zh: "荷蘭文", en: "Dutch" },
    tag: "wander",
    meaning: {
      zh: "雙手插口袋、不看手錶地在石板街慢悠悠閒晃，順便停下來摸一下窗邊睡著的貓。",
      en: "Sauntering lazily without a destination—letting brick lanes and bookshop windows set the pace."
    },
    note: {
      zh: "與法文 flâner、德文 bummeln 遙相呼應，都是歐洲步行者的緩慢美學。",
      en: "Quiet, unhurried verb honoring drifting curiosity over brisk errands."
    },
    query: "\"slenteren\" Dutch stroll meaning"
  },
  {
    id: "sfeer",
    term: "Sfeer",
    script: "",
    pron: "sfehr",
    origin: { zh: "荷蘭文", en: "Dutch" },
    tag: "warmth",
    meaning: {
      zh: "一間老咖啡店、一場雨夜音樂會或一座秋日市場裡「說不清卻立刻感覺得到」的整體氛圍。",
      en: "The palpable mood or quiet ambiance of a room, gathering, or lantern-lit evening street."
    },
    note: {
      zh: "荷蘭人挑餐廳、布置家裡時最常掛在嘴邊的直覺指標。",
      en: "Everyday shorthand for emotional warmth and spatial harmony."
    },
    query: "\"sfeer\" Dutch atmosphere meaning"
  },
  {
    id: "joie-de-vivre",
    term: "Joie de vivre",
    script: "",
    pron: "zhwah duh vee-vruh",
    origin: { zh: "法文", en: "French" },
    tag: "warmth",
    meaning: {
      zh: "「活著的樂趣」——用明朗好奇心擁抱一杯咖啡、一段步行與不完美的普通日子。",
      en: "Exuberant delight in simply being alive—relishing bread, conversation, weather, and small graces."
    },
    note: {
      zh: "從蒙田與普羅旺斯生活文化流傳至今，已進入全球日常語彙。",
      en: "Classic French idiom balancing cheerful presence with quiet appreciation."
    },
    query: "\"joie de vivre\" French etymology"
  },
  {
    id: "savoir-vivre",
    term: "Savoir-vivre",
    script: "",
    pron: "sah-vwahr vee-vruh",
    origin: { zh: "法文", en: "French" },
    tag: "gathering",
    meaning: {
      zh: "「懂得如何生活」：在餐桌、對話與待人處事裡留住從容分寸與體貼他人的優雅。",
      en: "The quiet art of living well—balancing poise, ease, and gentle consideration for those around you."
    },
    note: {
      zh: "不是死板禮教，而是讓人待在你身邊感到舒服自在的溫柔修養。",
      en: "Literally “knowing how to live,” valuing grace over rigid etiquette."
    },
    query: "\"savoir-vivre\" French meaning"
  },
  {
    id: "savoir-faire",
    term: "Savoir-faire",
    script: "",
    pron: "sah-vwahr fehr",
    origin: { zh: "法文", en: "French" },
    tag: "craft",
    meaning: {
      zh: "歷經雙手反覆練習後練就的「熟練手感與判斷力」，讓人一看就知道做事不急不慌。",
      en: "Tactile know-how and calm mastery earned patiently through years of attentive craft."
    },
    note: {
      zh: "既適用於麵包師、製錶匠，也形容能把複雜局面穩穩理順的優雅。",
      en: "Literally “knowing how to do,” prized across artisanal trades and daily grace."
    },
    query: "\"savoir-faire\" French craft meaning"
  },
  {
    id: "raison-d-etre",
    term: "Raison d’être",
    script: "",
    pron: "reh-zohn deh-truh",
    origin: { zh: "法文", en: "French" },
    tag: "solitude",
    meaning: {
      zh: "「存在的理由」——讓早晨願意掀開被子、心甘情願為之投入長久時間的那件核心小事。",
      en: "“Reason for being”—the quiet purpose or devotion that lends meaning to ordinary days."
    },
    note: {
      zh: "常與日語 ikigai 並列比較，但語氣更富法式理性與詩意。",
      en: "Paired often in conversation with Japanese ikigai as quiet guiding purpose."
    },
    query: "\"raison d'être\" French meaning"
  },
  {
    id: "mise-en-place",
    term: "Mise en place",
    script: "",
    pron: "meez ahn plahs",
    origin: { zh: "法文", en: "French" },
    tag: "craft",
    meaning: {
      zh: "開火之前先把切好的蔥薑、海鹽與量勺安安靜靜擺好——把混亂留在思考外，只剩從容。",
      en: "“Putting in place”—gathering and arranging every tool calmly before cooking or creative work begins."
    },
    note: {
      zh: "法式廚房鐵律，如今也被無數木匠、作家與茶人借作進入專注的開關。",
      en: "Culinary discipline adopted widely as a calm ritual of readiness."
    },
    query: "\"mise en place\" French culinary term"
  },
  {
    id: "flanerie",
    term: "Flânerie",
    script: "",
    pron: "flah-nuh-ree",
    origin: { zh: "法文", en: "French" },
    tag: "wander",
    meaning: {
      zh: "不為購物也不為運動，純粹把城市當成一本翻不完的散文集般慢步閱讀的藝術。",
      en: "The deliberate art of unhurried urban strolling—reading streets, light, and passersby without a plan."
    },
    note: {
      zh: "由波特萊爾與班雅明推入現代文學核心，成為理解巴黎拱廊與咖啡座的鑰匙。",
      en: "Action companion to flâneur, immortalized by Baudelaire and Walter Benjamin."
    },
    query: "\"flânerie\" Baudelaire Walter Benjamin"
  },
  {
    id: "aube",
    term: "Aube",
    script: "",
    pron: "ohb",
    origin: { zh: "法文", en: "French" },
    tag: "light",
    meaning: {
      zh: "太陽還沒露臉前，東方先浮起的一層純白微光——詞源正是拉丁語裡的「白色」。",
      en: "First pale dawn—literally rooted in Latin albus (“white”), before gold or rose warms the clouds."
    },
    note: {
      zh: "與日出後的陽光相比，aube 像一張還沒落筆的潔淨水彩紙。",
      en: "Derived from Latin albus (“white”); evokes cool, silvery pre-sunrise clarity."
    },
    query: "\"aube\" French dawn etymology"
  },
  {
    id: "crepuscule",
    term: "Crépuscule",
    script: "",
    pron: "kreh-poos-kool",
    origin: { zh: "法文", en: "French" },
    tag: "light",
    meaning: {
      zh: "晝夜交接的柔和灰紫薄暮，既可指日落後的餘光，也可指黎明將至前的靜謐微暗。",
      en: "Twilight—the hushed violet hinge occurring both at dusk’s descent and dawn’s quiet threshold."
    },
    note: {
      zh: "源自拉丁語 crepusculum（微暗），帶著古典音樂夜曲般的質感。",
      en: "From Latin creper (“dusky”); lends hushed poise to French poetry and nocturnes."
    },
    query: "\"crépuscule\" French twilight etymology"
  },
  {
    id: "crachin",
    term: "Crachin",
    script: "",
    pron: "krah-shan",
    origin: { zh: "法文（布列塔尼）", en: "French (Breton)" },
    tag: "nature",
    meaning: {
      zh: "法國西岸布列塔尼半島特有的溫柔海霧細雨，細密輕盈到讓人感覺整片空氣都在呼吸。",
      en: "Persistent, wispy coastal drizzle drifting across Brittany—so fine it turns air velvety damp."
    },
    note: {
      zh: "幾乎成了布列塔尼石屋與燈塔海岸的代表天氣簽名。",
      en: "Iconic meteorological signature of Brittany and the Atlantic coast."
    },
    query: "\"crachin\" Brittany rain French"
  },
  {
    id: "giboullee",
    term: "Giboulée",
    script: "",
    pron: "zhee-boo-leh",
    origin: { zh: "法文", en: "French" },
    tag: "nature",
    meaning: {
      zh: "初春三、四月裡冷不防傾瀉十幾分鐘的冰雨或霰，緊接著又立刻放晴露出耀眼藍天。",
      en: "A sudden, brisk early-spring shower of rain or sleet that clears dramatically into bright blue."
    },
    note: {
      zh: "法語稱之為 giboulée de mars（三月驟雨），是換季裡最俏皮的天氣反轉。",
      en: "Famed as giboulées de mars—capricious squalls heralding changing seasons."
    },
    query: "\"giboulée de mars\" French spring shower"
  },
  {
    id: "eclaircie",
    term: "Éclaircie",
    script: "",
    pron: "eh-klehr-see",
    origin: { zh: "法文", en: "French" },
    tag: "light",
    meaning: {
      zh: "連日灰雲中忽然豁開一塊清澈藍天與陽光斑點——不只指天氣放晴，也指心情透亮。",
      en: "A clearing in overcast skies—a sudden opening of blue light after long, heavy weather."
    },
    note: {
      zh: "源自 clair（明朗清澈），既寫實描繪氣象，也溫柔喻指轉折。",
      en: "Literally “brightening/clearing,” used equally for skies and lifting moods."
    },
    query: "\"éclaircie\" French meaning clearing"
  },
  {
    id: "rayon-vert",
    term: "Le rayon vert",
    script: "",
    pron: "luh reh-yohn vehr",
    origin: { zh: "法文", en: "French" },
    tag: "light",
    meaning: {
      zh: "「綠光」：海平面落日完全沉沒的那最後一秒，偶爾閃現的一道極短暫翡翠色光斑。",
      en: "“The green ray”—a fleeting emerald flash glimpsed for one heartbeat as sun dips beneath sea."
    },
    note: {
      zh: "凡爾納曾於 1882 年撰寫同名小說，傳說看見綠光的人能看懂自己與他人的心意。",
      en: "Atmospheric optical phenomenon immortalized by Jules Verne’s 1882 novel."
    },
    query: "\"le rayon vert\" Jules Verne green flash"
  },
  {
    id: "clair-de-lune",
    term: "Clair de lune",
    script: "",
    pron: "klehr duh loon",
    origin: { zh: "法文", en: "French" },
    tag: "light",
    meaning: {
      zh: "灑落在靜水、石階與白色窗簾上的清澈銀白月光，也是德布西最溫柔的鋼琴詩篇。",
      en: "Clear moonlight—silver radiance washing quietly across stone walls, famously scored by Debussy."
    },
    note: {
      zh: "原指「月亮的清朗之光」，德布西《貝加馬斯克組曲》讓全世界聽見了它的顏色。",
      en: "Literally “light of the moon,” forever linked with Claude Debussy’s 1890 piano piece."
    },
    query: "\"clair de lune\" Debussy French meaning"
  },
  {
    id: "reverie",
    term: "Rêverie",
    script: "",
    pron: "reh-vuh-ree",
    origin: { zh: "法文", en: "French" },
    tag: "solitude",
    meaning: {
      zh: "醒著做的一場溫柔白日夢——坐在長椅或火車窗邊，讓念頭如水面光斑般自在漂移。",
      en: "Daydreaming reverie—drifting pleasantly through gentle half-thoughts without chasing a goal."
    },
    note: {
      zh: "盧梭《孤獨漫步者的遐想》讓這個字成了近代漫步與自我對話的代名詞。",
      en: "Immortalized by Jean-Jacques Rousseau’s Reveries of the Solitary Walker."
    },
    query: "\"rêverie\" Rousseau French meaning"
  },
  {
    id: "douceur-de-vivre",
    term: "Douceur de vivre",
    script: "",
    pron: "doo-suhr duh vee-vruh",
    origin: { zh: "法文", en: "French" },
    tag: "warmth",
    meaning: {
      zh: "「生活的甘甜」：比 joie de vivre 更安靜內斂，像午後陽台微風與一口剛熟無花果的柔甜。",
      en: "“Sweetness of life”—quiet, unhurried gentleness enjoyed in shade, fruit, and good company."
    },
    note: {
      zh: "塔列朗曾感嘆唯有親歷過安靜舊時代的人，才真正明白什麼叫生活的柔和滋味。",
      en: "Mellow, understated twin of joie de vivre steeped in leisurely afternoon grace."
    },
    query: "\"douceur de vivre\" French meaning"
  },
  {
    id: "nuance",
    term: "Nuance",
    script: "",
    pron: "noo-ahns",
    origin: { zh: "法文", en: "French" },
    tag: "craft",
    meaning: {
      zh: "同一片灰藍或同一句微笑裡那差一點點卻決定一切的細微層次，詞源來自拉丁語「雲」。",
      en: "A delicate shade of meaning, tone, or hue—subtle enough to shift a whole sentence or painting."
    },
    note: {
      zh: "源自拉丁語 nubes（雲）經「雲影變化」演變而來，極富詩意。",
      en: "Traced back to Latin nubes (“cloud”), invoking shifting shadow across sky."
    },
    query: "\"nuance\" French etymology cloud"
  },
  {
    id: "ephemere",
    term: "Éphémère",
    script: "",
    pron: "eh-feh-mehr",
    origin: { zh: "法文", en: "French" },
    tag: "memory",
    meaning: {
      zh: "只活一日的朝生暮死，延伸形容晚霞、肥皂泡與櫻瓣那種因為短暫才讓人屏息的美。",
      en: "Fleeting, lasting but a day—precious precisely because its shimmer will not stay forever."
    },
    note: {
      zh: "源自希臘語 ephemeros（「只度過一天」），也是自然與藝術共同的心跳。",
      en: "From Greek ephēmeros (“lasting a day”); names mayflies and transient grace alike."
    },
    query: "\"éphémère\" French etymology"
  },
  {
    id: "quietude",
    term: "Quiétude",
    script: "",
    pron: "kee-eh-tood",
    origin: { zh: "法文", en: "French" },
    tag: "solitude",
    meaning: {
      zh: "沒有急迫鈴聲、沒有必須立刻回答的訊息，像深秋圖書館午後那片潔白安寧的定力。",
      en: "Deep calm and unruffled quiet—the restful pause where nervous hurry finally unwinds."
    },
    note: {
      zh: "源自拉丁語 quies（安歇／安靜），比「安靜」多出幾分從內而外的寬厚。",
      en: "From Latin quies (“rest”); evokes poised, unhurried serenity."
    },
    query: "\"quiétude\" French meaning"
  },
  {
    id: "tendresse",
    term: "Tendresse",
    script: "",
    pron: "tahn-drehs",
    origin: { zh: "法文", en: "French" },
    tag: "warmth",
    meaning: {
      zh: "不熾烈卻耐久的溫柔體恤：輕輕幫對方理好圍巾、在門口多等他三十秒的那份軟意。",
      en: "Gentle tenderness—steady, affectionate softness shown through small attentive touches."
    },
    note: {
      zh: "不同於灼熱的 passion，tendresse 能安安靜靜陪人走過幾十個四季。",
      en: "Treasured French nuance honoring quiet, durable affection."
    },
    query: "\"tendresse\" French meaning"
  },
  {
    id: "bouquiniste",
    term: "Bouquiniste",
    script: "",
    pron: "boo-kee-neest",
    origin: { zh: "法文", en: "French" },
    tag: "memory",
    meaning: {
      zh: "守在塞納河畔墨綠色鐵書箱旁賣舊書與老版畫的書攤人，守住一座城市的紙頁記憶。",
      en: "Riverbank bookseller tending green metal boxes of secondhand books and prints along the Seine."
    },
    note: {
      zh: "自 16 世紀起延續至今，讓散步的人隨時能與一本陌生舊書相遇。",
      en: "Centuries-old Parisian literary fixture framing the riverside walks."
    },
    query: "\"bouquiniste\" Paris Seine history"
  },
  {
    id: "atelier",
    term: "Atelier",
    script: "",
    pron: "ah-tuh-lyeh",
    origin: { zh: "法文", en: "French" },
    tag: "craft",
    meaning: {
      zh: "木匠、畫家、陶藝師或縫紉師充滿木屑、亞麻油與自然天光的安靜手作工坊。",
      en: "A maker’s workshop—bright with north light, worn tools, paper scraps, and patient craft."
    },
    note: {
      zh: "原指木片堆放的工棚，如今已成為尊重專注手藝的跨語彙美詞。",
      en: "Rooted in Old French astelle (“wood splinter”), honoring humble working studios."
    },
    query: "\"atelier\" French etymology"
  },
  {
    id: "patine",
    term: "Patine",
    script: "",
    pron: "pah-teen",
    origin: { zh: "法文", en: "French" },
    tag: "memory",
    meaning: {
      zh: "銅器、橡木桌面、石階與舊皮包經歷數十次觸摸與四季風雨後沉澱出的柔潤歲月色。",
      en: "Gentle patina—soft sheen left by years of weather, touch, and honest daily use."
    },
    note: {
      zh: "與中文「包漿」、日文「錆」一樣，相信物件在老化後才顯出真正氣韻。",
      en: "Shared global reverence for wear that deepens beauty rather than ruining it."
    },
    query: "\"patine\" patina French etymology"
  },
  {
    id: "clairobscur",
    term: "Clair-obscur",
    script: "",
    pron: "klehr ohb-skoor",
    origin: { zh: "法文", en: "French" },
    tag: "light",
    meaning: {
      zh: "「明與暗的交錯」——在幽暗房間開一扇高窗，讓一束斜光雕出臉龐與杯緣的立體感。",
      en: "Soft interplay of bright light and deep shadow—letting darkness hold and sculpt calm luminescence."
    },
    note: {
      zh: "對應義大利文 chiaroscuro，不只存在於繪畫，也存在於每個晚霞照進的廚房。",
      en: "French counterpart to Italian chiaroscuro, balancing brightness against tender shadow."
    },
    query: "\"clair-obscur\" French art term"
  },
  {
    id: "gouter",
    term: "Goûter",
    script: "",
    pron: "goo-teh",
    origin: { zh: "法文", en: "French" },
    tag: "gathering",
    meaning: {
      zh: "下午四點放學與收工時的短短茶點時間：一塊溫熱麵包配兩格黑巧克力，安頓傍晚前的飢餓。",
      en: "The cherished 4 p.m. pause for a small sweet snack and calm catch-up before evening resumes."
    },
    note: {
      zh: "從小孩書包到成人咖啡館都溫柔保留著的法國日常節拍。",
      en: "Classic French afternoon ritual marking a soft bridge between work and dusk."
    },
    query: "\"goûter\" French afternoon snack"
  },
  {
    id: "aperitif",
    term: "Apéritif",
    script: "",
    pron: "ah-peh-ree-teef",
    origin: { zh: "法文", en: "French" },
    tag: "gathering",
    meaning: {
      zh: "晚餐開席前在夕陽陽台喝一口微苦輕盈的開胃酒配橄欖，宣告「今天的工作正式結束了」。",
      en: "A relaxed pre-dinner drink with light bites that unbuttons the day before evening supper begins."
    },
    note: {
      zh: "源自拉丁語 aperire（「開啟」），像為夜晚打開一扇溫暖的門。",
      en: "From Latin aperire (“to open”)—gently opening both appetite and conversation."
    },
    query: "\"apéritif\" French etymology"
  },
  {
    id: "vendange",
    term: "Vendange",
    script: "",
    pron: "vahn-dahnzh",
    origin: { zh: "法文", en: "French" },
    tag: "gathering",
    meaning: {
      zh: "秋初整個村子走進山坡葡萄園手工採收的季節盛事，籃子裡裝滿陽光與一年的耐心。",
      en: "Autumn grape harvest—neighbors moving down sunlit hillside rows to gather a year’s patience."
    },
    note: {
      zh: "法國共和曆甚至將九月底至十月詩意命名為「葡月」（Vendémiaire）。",
      en: "Root of Vendémiaire, the poetic “vintage month” of the historic French calendar."
    },
    query: "\"vendange\" French grape harvest"
  },
  {
    id: "brume",
    term: "Brume",
    script: "",
    pron: "broom",
    origin: { zh: "法文", en: "French" },
    tag: "light",
    meaning: {
      zh: "比濃霧更輕柔透明的晨間薄霧，把葡萄園與河岸樹梢襯出像舊底片般的低對比柔色。",
      en: "Pale, silky mist softening distant vineyards and riverbanks without hiding the morning sky."
    },
    note: {
      zh: "不同於厚重讓人迷路的 brouillard，brume 總保留著幾分清亮透明。",
      en: "Distinguished from dense brouillard by its light, poetic translucency."
    },
    query: "\"brume\" brouillard French mist"
  },
  {
    id: "clairiere",
    term: "Clairière",
    script: "",
    pron: "kleh-ryehr",
    origin: { zh: "法文", en: "French" },
    tag: "light",
    meaning: {
      zh: "茂密森林深處意外展開的一方開闊草地，陽光毫無保留灑落下來，像林子特意留出的天窗。",
      en: "A sunlit woodland clearing—an open pocket of sky and grass tucked softly inside dense trees."
    },
    note: {
      zh: "詞根同樣來自 clair（明亮），在法語裡彷彿「森林裡的亮窗」。",
      en: "Poetically derived from clair (“clear/bright”), like a skylight opened in woods."
    },
    query: "\"clairière\" French etymology"
  },
  {
    id: "verger",
    term: "Verger",
    script: "",
    pron: "vehr-zheh",
    origin: { zh: "法文", en: "French" },
    tag: "nature",
    meaning: {
      zh: "種滿老蘋果樹、西洋梨與李子的家庭果園，春看白花、秋聞落果微甜發酵香。",
      en: "A quiet orchard—rows of gnarled apple and pear trees carrying blossoms in spring and fruit in autumn."
    },
    note: {
      zh: "比整齊劃一的現代農場多了一份陪伴幾代人的庭院氣質。",
      en: "From Latin viridiarium (“green garden”), recalling old rural farmstead groves."
    },
    query: "\"verger\" French orchard etymology"
  },
  {
    id: "mansarde",
    term: "Mansarde",
    script: "",
    pron: "mahn-sahrd",
    origin: { zh: "法文", en: "French" },
    tag: "solitude",
    meaning: {
      zh: "巴黎斜斜的灰藍石板屋頂下那間小閣樓：窗戶貼著天空與煙囪，是無數詩人與學生的初夜港灣。",
      en: "A sloping attic room tucked under zinc rooftops—small, quiet, and directly level with pigeons and sky."
    },
    note: {
      zh: "得名於 17 世紀建築師 François Mansart 推廣的折面屋頂設計。",
      en: "Named for architect François Mansart, forever linked with rooftop light and notebooks."
    },
    query: "\"mansarde\" Paris rooftop architecture"
  },
  {
    id: "mistral",
    term: "Mistral",
    script: "",
    pron: "mees-trahl",
    origin: { zh: "法文（普羅旺斯）", en: "Provençal French" },
    tag: "nature",
    meaning: {
      zh: "吹過隆河谷直奔地中海的凜冽北風，把普羅旺斯的天空擦拭得如藍寶石般透亮，連雲都不留一朵。",
      en: "Brisk northern wind sweeping down the Rhône Valley, scrubbing Provence skies brilliantly clear."
    },
    note: {
      zh: "普羅旺斯語稱 magistral（「主人之風」），梵谷筆下狂放的星夜柏樹正是在它吹拂下搖曳。",
      en: "From Occitan magistral (“master wind”); sculpted Provence’s iconic clear light and leaning cypresses."
    },
    query: "\"mistral\" Provence wind etymology"
  },
  {
    id: "sylvestre",
    term: "Sylvestre",
    script: "",
    pron: "seel-vehs-truh",
    origin: { zh: "法文", en: "French" },
    tag: "nature",
    meaning: {
      zh: "屬於森林的、帶著松脂與濕潤落葉氣息的，像走進老林深處時衣袖沾上的靜謐味道。",
      en: "Of the woods—carrying the cool, quiet scent of damp bark, ferns, and shaded forest floor."
    },
    note: {
      zh: "源自拉丁語 silva（森林），也留在十二月三十一日 Saint-Sylvestre 的歲末夜名裡。",
      en: "From Latin silva (“forest”); lends poetic stillness to names and landscapes."
    },
    query: "\"sylvestre\" French etymology silva"
  },
  {
    id: "lisiere",
    term: "Lisière",
    script: "",
    pron: "lee-zyehr",
    origin: { zh: "法文", en: "French" },
    tag: "wander",
    meaning: {
      zh: "「邊緣之線」：森林與開闊麥田剛剛好交會的那一排樹影，或是手織布料收邊的細緻布邊。",
      en: "The serene border edge where deep forest meets sunlit meadow—or the neat selvedge of woven cloth."
    },
    note: {
      zh: "既屬建築空間的過渡帶，也象徵兩個世界柔和接縫的美感。",
      en: "Connects ecology and textiles through the quiet beauty of a finished border."
    },
    query: "\"lisière\" French edge meaning"
  },
  {
    id: "zephyr",
    term: "Zéphyr",
    script: "",
    pron: "zeh-feer",
    origin: { zh: "法文", en: "French" },
    tag: "nature",
    meaning: {
      zh: "自西方柔和吹來的春夏季輕風，輕到只能撥動紗簾一角與耳邊幾縷碎髮。",
      en: "A soft, gentle west breeze—barely enough to lift a linen curtain or cool sunlit skin."
    },
    note: {
      zh: "源自古希臘神話西風神 Zephyros，在法文與英文詩詞裡始終象徵輕盈溫柔。",
      en: "Descended from Greek Zephyros, gentle messenger of spring breezes."
    },
    query: "\"zéphyr\" French etymology Greek"
  },
  {
    id: "nocturne",
    term: "Nocturne",
    script: "",
    pron: "nohk-toorn",
    origin: { zh: "法文", en: "French" },
    tag: "solitude",
    meaning: {
      zh: "「屬於黑夜的」——既指肖邦手下如同月光流動的鋼琴曲，也形容一切在深夜裡安靜呼吸的事物。",
      en: "“Of the night”—evoking both Chopin’s hushed piano meditations and quiet hours after midnight."
    },
    note: {
      zh: "源自拉丁語 nocturnus，音樂家 John Field 與 Chopin 將它化為夜色裡的抒情詩。",
      en: "Popularized as a poetic piano form by John Field and Frédéric Chopin."
    },
    query: "\"nocturne\" Chopin etymology"
  },
  {
    id: "art-de-vivre",
    term: "Art de vivre",
    script: "",
    pron: "ahr duh vee-vruh",
    origin: { zh: "法文", en: "French" },
    tag: "craft",
    meaning: {
      zh: "把泡茶、選麵包、擦亮一只銅壺與留出半小時散步，都溫柔看待為值得講究的「生活手藝」。",
      en: "The art of living—treating ordinary meals, walks, and small objects with calm aesthetic care."
    },
    note: {
      zh: "不取決於預算高低，而在於你是否願意替日常留出一點品味與停頓。",
      en: "Values daily attentiveness over luxury, elevating simple rituals gently."
    },
    query: "\"art de vivre\" French meaning"
  },
  {
    id: "fleur-de-sel",
    term: "Fleur de sel",
    script: "",
    pron: "fluhr duh sehl",
    origin: { zh: "法文", en: "French" },
    tag: "craft",
    meaning: {
      zh: "「鹽之花」：傍晚海風吹過鹽田水面時悄悄凝結在最表層的薄脆結晶，只能在太陽落山前輕手撈起。",
      en: "“Flower of salt”—delicate sea-salt flakes skimmed by hand from evaporation ponds as dusk wind cools."
    },
    note: {
      zh: "脆薄而不死鹹，只需撒兩粒在溫熱奶油麵包上，就能喚醒整道食物的鮮明輪廓。",
      en: "Traditional hand-harvested finishing salt famed in Guérande and Camargue."
    },
    query: "\"fleur de sel\" Guérande history"
  },
  {
    id: "terrasse",
    term: "Terrasse",
    script: "",
    pron: "teh-rahs",
    origin: { zh: "法文", en: "French" },
    tag: "gathering",
    meaning: {
      zh: "所有椅子都朝著人行道整齊排開的露天咖啡座，讓人點一杯濃縮就能把整條街的四季當成風景。",
      en: "Sidewalk café seating turned cheerfully toward the street—a front-row box for watching the town go by."
    },
    note: {
      zh: "巴黎街景最具代表性的公共客廳，即使冬天也常備毛毯與微暖燈光。",
      en: "Iconic French street-facing café design turning passersby into gentle theater."
    },
    query: "\"terrasse\" Paris cafe culture"
  },
  {
    id: "plenite",
    term: "Plénitude",
    script: "",
    pron: "pleh-nee-tood",
    origin: { zh: "法文", en: "French" },
    tag: "warmth",
    meaning: {
      zh: "沒有急著想往別處去、也不覺得缺少什麼的安然「盈滿」感，像茶杯剛好斟到七八分。",
      en: "Fullness of calm presence—feeling quietly complete with the hour just as it stands."
    },
    note: {
      zh: "源自拉丁語 plenus（滿），卻不顯擁擠，而是飽滿而輕盈。",
      en: "Quiet contentment distinct from restless excess or hurried ambition."
    },
    query: "\"plénitude\" French meaning"
  },
  {
    id: "insolite",
    term: "Insolite",
    script: "",
    pron: "ahn-soh-leet",
    origin: { zh: "法文", en: "French" },
    tag: "wander",
    meaning: {
      zh: "「不尋常卻讓人會心一笑」的意外景致：轉角牆上開出的小門、屋頂上的秘密花園。",
      en: "Quietly unexpected or offbeat—charming surprises hiding outside habitual tourist routes."
    },
    note: {
      zh: "法語漫遊書與老城地圖最愛的形容詞，專指值得停下腳步的怪美角落。",
      en: "Rooted in Latin insolitus (“unaccustomed”), honoring gentle surprise."
    },
    query: "\"insolite\" French meaning"
  },
  {
    id: "diaphane",
    term: "Diaphane",
    script: "",
    pron: "dee-ah-fahn",
    origin: { zh: "法文", en: "French" },
    tag: "light",
    meaning: {
      zh: "像薄亞麻窗簾、露水沾濕的花瓣或手抄宣紙那樣「半透明、讓光線溫柔穿透過去」的質感。",
      en: "Softly translucent—light filtering serenely through linen curtains, pale petals, or thin paper."
    },
    note: {
      zh: "源自希臘語 diaphainō（「透過……顯現」），輕盈得幾乎能呼吸。",
      en: "From Greek diaphainō (“to shine through”), cherished in textiles and poetry."
    },
    query: "\"diaphane\" French etymology"
  },
  {
    id: "veloute",
    term: "Velouté",
    script: "",
    pron: "vuh-loo-teh",
    origin: { zh: "法文", en: "French" },
    tag: "craft",
    meaning: {
      zh: "像天鵝絨般絲滑柔軟的質感——既形容一碗慢燉濃湯、一杯拿鐵奶泡，也形容黃昏輕柔的微風。",
      en: "Velvety smoothness—applied warmly to delicate soups, low voices, petals, and dusky breezes."
    },
    note: {
      zh: "原指法國經典五大母醬之一的絲絨高湯醬汁，也延展為觸覺美詞。",
      en: "Describes silky tactility across both classic cooking and sensory language."
    },
    query: "\"velouté\" French meaning"
  },
  {
    id: "melancolie",
    term: "Mélancolie",
    script: "",
    pron: "meh-lahn-koh-lee",
    origin: { zh: "法文", en: "French" },
    tag: "memory",
    meaning: {
      zh: "帶一點書卷氣與雨天音樂的柔和憂鬱，在法國文學裡常常是通往深度觀察與詩句的入口。",
      en: "Gentle, contemplative melancholy—pensive stillness that often deepens art and memory."
    },
    note: {
      zh: "源自古希臘體液學說，在法蘭西浪漫派手中蛻變為溫柔而不絕望的暮色氣質。",
      en: "From Greek melas (“dark”) and cholē (“bile”), softened in French Romantic literature."
    },
    query: "\"mélancolie\" French Romanticism"
  },
  {
    id: "boulangerie",
    term: "Boulangerie",
    script: "",
    pron: "boo-lahn-zhuh-ree",
    origin: { zh: "法文", en: "French" },
    tag: "warmth",
    meaning: {
      zh: "清晨六點整條街還沉睡時便先亮起金黃燈光的轉角麵包坊，麥香比鬧鐘更溫柔地喚醒早晨。",
      en: "Artisan neighborhood bakery filling dawn streets with toasted crust, butter, and warm light."
    },
    note: {
      zh: "法國法律規定唯有全程現場揉麵烘烤的店家，才能掛上「Boulangerie」招牌。",
      en: "Protected title in France honoring dough kneaded and baked freshly on site."
    },
    query: "\"boulangerie\" French law heritage"
  },
  {
    id: "librairie",
    term: "Librairie",
    script: "",
    pron: "lee-breh-ree",
    origin: { zh: "法文", en: "French" },
    tag: "solitude",
    meaning: {
      zh: "不是「圖書館」，而是塞滿木架、店主會手寫推薦紙條的街角獨立書店，充滿安靜的發現感。",
      en: "Bookshop—warm timber-shelved haven where staff still tuck handwritten reading notes into jackets."
    },
    note: {
      zh: "與英文 library 恰好是經典「假朋友」；法語圖書館稱作 bibliothèque。",
      en: "Classic false friend with English “library”; names living neighborhood bookshops."
    },
    query: "\"librairie\" French bookshop meaning"
  },
  {
    id: "chataigne",
    term: "Châtaigne",
    script: "",
    pron: "shah-tehn-yuh",
    origin: { zh: "法文", en: "French" },
    tag: "warmth",
    meaning: {
      zh: "秋末塞在口袋裡當暖暖包的熱騰騰糖炒栗子，剝開焦香外殼，就知道巴黎真的轉涼了。",
      en: "Sweet chestnut—roasted warm in paper cones on crisp street corners as autumn deepens."
    },
    note: {
      zh: "街頭栗子攤的白煙與焦香，是歐洲許多城市入冬的共同嗅覺記號。",
      en: "Distinguished from ornamental marron (horse chestnut); signals cozy late-autumn walks."
    },
    query: "\"châtaignes chaudes\" Paris autumn"
  },
  {
    id: "verriere",
    term: "Verrière",
    script: "",
    pron: "veh-ryehr",
    origin: { zh: "法文", en: "French" },
    tag: "light",
    meaning: {
      zh: "老式畫室與植物溫室裡細鐵框拼起的大面積玻璃採光頂，把多雲天光溫柔接進室內。",
      en: "Steel-framed skylight or glass conservatory roof inviting soft overcast daylight indoors."
    },
    note: {
      zh: "兼具工業線條與詩意通透，讓陰天也像沐浴在明亮天空裡。",
      en: "Architectural jewel of 19th-century Parisian studios, galleries, and winter gardens."
    },
    query: "\"verrière\" French glass roof"
  },
  {
    id: "promenade",
    term: "Promenade",
    script: "",
    pron: "proh-muh-nahd",
    origin: { zh: "法文", en: "French" },
    tag: "wander",
    meaning: {
      zh: "沿著海濱長堤或林蔭大道悠閒往復的步行，重在看見彼此、吹風與放緩腳步。",
      en: "A calm, unhurried walk along a tree-lined avenue or seaside embankment for air and company."
    },
    note: {
      zh: "法語衍生出英文與多語彙，永遠帶著陽光、長椅與不急著抵達的節奏。",
      en: "Classic leisure ritual bridging architecture, coastal air, and easy sociability."
    },
    query: "\"promenade\" French etymology"
  },
  {
    id: "brise",
    term: "Brise",
    script: "",
    pron: "breez",
    origin: { zh: "法文", en: "French" },
    tag: "nature",
    meaning: {
      zh: "午後沿海或窗邊拂過皮膚的清爽微風，讓亞麻襯衫輕輕飄起、令夏日不再悶熱。",
      en: "A crisp, gentle breeze carrying fresh coastal or garden relief through open afternoon windows."
    },
    note: {
      zh: "比大風 vent 輕柔，是法國南部海岸線最受眷戀的夏季常客。",
      en: "Direct relative of English “breeze,” naming refreshing light motion of air."
    },
    query: "\"brise\" French breeze meaning"
  },
  {
    id: "echappee-belle",
    term: "Échappée belle",
    script: "",
    pron: "eh-shah-peh behl",
    origin: { zh: "法文", en: "French" },
    tag: "wander",
    meaning: {
      zh: "「一場漂亮的脫逃」——從原本緊繃的日程裡輕巧溜出來半天，去海邊或鄰近小鎮透口氣。",
      en: "A narrow, graceful escape—slipping neatly out of a tight routine for a sunlit pocket of freedom."
    },
    note: {
      zh: "原指危機裡險象環生脫身，日常語境裡也常指一段輕盈的短暫出走。",
      en: "Classic French idiom balancing surprise, lightness, and relief."
    },
    query: "\"échappée belle\" French idiom"
  },
  {
    id: "matinale",
    term: "Matinale",
    script: "",
    pron: "mah-tee-nahl",
    origin: { zh: "法文", en: "French" },
    tag: "light",
    meaning: {
      zh: "專屬於清晨剛醒那一段透亮微涼的氣質——露水還沒乾、咖啡剛煮好、街道只有第一班麵包車。",
      en: "Pertaining gently to early morning—cool light, damp leaves, and fresh stillness before crowds wake."
    },
    note: {
      zh: "常見於晨光散步（promenade matinale）與早間音樂節目名。",
      en: "From matin (“morning”), evocative of crisp unspoiled beginnings."
    },
    query: "\"matinale\" French morning meaning"
  },
  {
    id: "saison",
    term: "Saison",
    script: "",
    pron: "seh-zohn",
    origin: { zh: "法文", en: "French" },
    tag: "memory",
    meaning: {
      zh: "「季節」——字源來自拉丁語的「播種之時」（satio），提醒人時間原是隨著種子與收成輪轉的。",
      en: "Season—rooted in Latin satio (“sowing time”), grounding the calendar in seed and harvest rather than clocks."
    },
    note: {
      zh: "法語美食與市集總圍繞時令而轉，連英語 season 也是借自法語。",
      en: "Borrowed into English via Old French; retains its agricultural pulse inside the year."
    },
    query: "\"saison\" French etymology satio"
  },
  {
    id: "dorure",
    term: "Dorure",
    script: "",
    pron: "doh-roor",
    origin: { zh: "法文", en: "French" },
    tag: "craft",
    meaning: {
      zh: "在古書邊緣、鏡框或暖色糕點表層輕輕抹上一層微光金箔或蛋液的細緻收尾工序。",
      en: "Soft gilding—laying delicate gold leaf on book edges or brushing warm egg wash across golden pastry."
    },
    note: {
      zh: "無論裝幀匠人或麵包師傅，都在最後一步為器物留住一點溫柔光暈。",
      en: "Shared vocabulary linking fine bookbinding craft and golden French baking."
    },
    query: "\"dorure\" French craft meaning"
  },
  {
    id: "millesime",
    term: "Millésime",
    script: "",
    pron: "mee-leh-zeem",
    origin: { zh: "法文", en: "French" },
    tag: "memory",
    meaning: {
      zh: "「那一年份」——將某一年份的陽光、雨水、霜害與秋風安靜封存在一瓶佳釀的數字裡。",
      en: "Vintage year—archiving a single season’s rain, sunlight, and autumn harvest inside one bottle."
    },
    note: {
      zh: "讓人明白喝下的不只是味道，還有一整個不可複製的歷史夏天。",
      en: "Literally “thousandth year,” commemorating the distinctive weather of a single harvest."
    },
    query: "\"millésime\" French vintage etymology"
  },
  {
    id: "aube-doree",
    term: "L’aube dorée",
    script: "",
    pron: "lohb doh-reh",
    origin: { zh: "法文", en: "French" },
    tag: "light",
    meaning: {
      zh: "晨霧被剛升起的第一線金色陽光穿過，整條河面像被淡淡蜂蜜染亮的短暫時刻。",
      en: "“Gilded dawn”—pale gold sunlight sliding gently through rising river mist right at sunrise."
    },
    note: {
      zh: "法國印象派畫家莫內《日出・印象》正是在這樣的勒阿弗爾港晨曦裡誕生的。",
      en: "Evokes Monet’s fleeting Impression, Sunrise painted along the misty harbor of Le Havre."
    },
    query: "\"Impression Soleil Levant\" Monet dawn"
  },
  {
    id: "douceur",
    term: "Douceur",
    script: "",
    pron: "doo-suhr",
    origin: { zh: "法文", en: "French" },
    tag: "warmth",
    meaning: {
      zh: "柔軟溫和的總稱：可以指早春氣溫的微暖、語氣的體貼、棉布的手感，或一片安靜的小點心。",
      en: "Soft gentleness—spanning mild spring air, kind tone of voice, linen texture, and subtle sweets."
    },
    note: {
      zh: "法語一個優雅名詞，便把天氣、觸感與待人的寬柔織在了一起。",
      en: "Derived from doux (“sweet, mild, gentle”); graces climate and kindness alike."
    },
    query: "\"douceur\" French meaning gentle"
  },
  {
    id: "alborada",
    term: "Alborada",
    script: "",
    pron: "ahl-boh-rah-dah",
    origin: { zh: "西班牙文", en: "Spanish" },
    tag: "light",
    meaning: {
      zh: "黎明前微白透亮的初曦時刻，源自拉丁語的「白」（albus），也指為迎接清晨奏起的樂曲。",
      en: "First pale dawn—from Latin albus (“white”); also a morning tune greeting the waking day."
    },
    note: {
      zh: "在西班牙與拉丁美洲民謠裡常伴隨著公雞初啼與涼風。",
      en: "Shares its root with French aube; names both early light and dawn songs."
    },
    query: "\"alborada\" Spanish dawn etymology"
  },
  {
    id: "atardecer",
    term: "Atardecer",
    script: "",
    pron: "ah-tahr-deh-sehr",
    origin: { zh: "西班牙文", en: "Spanish" },
    tag: "light",
    meaning: {
      zh: "「午後慢慢走進晚間」的整個動態過程：天空一層層降溫，影子越拉越長。",
      en: "The unhurried unfolding of late afternoon toward dusk as sunlight softens across roofs."
    },
    note: {
      zh: "西班牙語把「傍晚」寫成動詞般的過渡，留住了時間緩慢傾斜的動態感。",
      en: "Evokes evening as a gentle verb of fading light rather than a static timestamp."
    },
    query: "\"atardecer\" Spanish meaning"
  },
  {
    id: "siesta",
    term: "Siesta",
    script: "",
    pron: "syehs-tah",
    origin: { zh: "西班牙文", en: "Spanish" },
    tag: "solitude",
    meaning: {
      zh: "午後太陽最毒辣的那一段安靜小憩，來自羅馬「第六時」（hora sexta，正午）。",
      en: "Midday rest during peak heat—descended from Roman hora sexta, the sixth hour after dawn."
    },
    note: {
      zh: "拉上百葉窗的微暗午間，讓整條白牆小巷安靜得只聽見蟬聲與電扇。",
      en: "From Latin hora sexta (“sixth hour”); smart architectural and climatic rhythm."
    },
    query: "\"siesta\" hora sexta etymology"
  },
  {
    id: "patio",
    term: "Patio",
    script: "",
    pron: "pah-tyoh",
    origin: { zh: "西班牙文", en: "Spanish" },
    tag: "gathering",
    meaning: {
      zh: "老屋裡圍繞著陶盆天竺葵、橙樹與小噴泉的露天井院，接住安達盧西亞的陽光與涼風。",
      en: "An inner open courtyard dressed in terracotta pots, citrus shade, and quiet trickling water."
    },
    note: {
      zh: "科爾多瓦五月庭園節（Patios de Córdoba）登錄聯合國無形文化遺產。",
      en: "UNESCO-celebrated courtyard tradition blending Moorish water calm and Andalusian bloom."
    },
    query: "\"patio\" Córdoba UNESCO architecture"
  },
  {
    id: "azulejo",
    term: "Azulejo",
    script: "",
    pron: "ah-soo-leh-hoh",
    origin: { zh: "西班牙文・葡萄牙文", en: "Spanish / Portuguese" },
    tag: "craft",
    meaning: {
      zh: "貼滿建築外牆與街角車站的錫釉彩瓷磚，在烈日下反射藍白清涼，並鎖住百年航海記憶。",
      en: "Tin-glazed ceramic tilework cooling facades with cool cobalt patterns and painted stories."
    },
    note: {
      zh: "詞源來自阿拉伯語 al-zulayj（「拋光小石」），並非西班牙語的「藍色」（azul）。",
      en: "From Arabic al-zulayj (“polished stone”), despite folk confusion with azul (blue)."
    },
    query: "\"azulejo\" Arabic etymology"
  },
  {
    id: "mirador",
    term: "Mirador",
    script: "",
    pron: "mee-rah-doh-r",
    origin: { zh: "西班牙文", en: "Spanish" },
    tag: "wander",
    meaning: {
      zh: "專為「駐足眺望」而設的山坡露台或凸窗，把一整座紅瓦山谷與夕陽大方遞給路人。",
      en: "A vantage terrace or bay window placed deliberately for lingering over sweeping valley views."
    },
    note: {
      zh: "動詞 mirar 意為「觀看」，是地中海與拉丁美洲山城最慷慨的停留點。",
      en: "From mirar (“to look”); common architectural highlight of hill towns."
    },
    query: "\"mirador\" Spanish architecture"
  },
  {
    id: "terracota",
    term: "Terracota",
    script: "",
    pron: "teh-rah-koh-tah",
    origin: { zh: "西班牙文・義大利文", en: "Spanish / Italian" },
    tag: "craft",
    meaning: {
      zh: "「烤過的泥土」——赤陶磚瓦、花盆與屋脊經過日曬與窯火後散發出的溫厚橘紅土色。",
      en: "“Baked earth”—unpretentious fired clay warming Mediterranean roofs, courtyards, and flowerpots."
    },
    note: {
      zh: "原為義大利語 terra cotta，代表不加華麗釉彩卻最耐看的大地材質。",
      en: "Literally “baked earth,” prized for tactile warmth and breathing porosity."
    },
    query: "\"terracotta\" etymology clay"
  },
  {
    id: "chirimiri",
    term: "Chirimiri",
    script: "",
    pron: "chee-ree-mee-ree",
    origin: { zh: "西班牙文（巴斯克）", en: "Basque / Spanish" },
    tag: "nature",
    meaning: {
      zh: "巴斯克地區特有的細密無聲毛毛雨，軟綿綿飄落在石板街與綠山坡上，像一層濕霧。",
      en: "Soft, persistent northern Spanish drizzle—light enough to blur harbor air gently all day."
    },
    note: {
      zh: "源自巴斯克語 zirimiria，念起來就像細雨點輕拍窗沿的可愛節奏。",
      en: "Adopted into Spanish from Basque; iconic weather of Bilbao and San Sebastián."
    },
    query: "\"chirimiri\" Basque rain meaning"
  },
  {
    id: "calima",
    term: "Calima",
    script: "",
    pron: "kah-lee-mah",
    origin: { zh: "西班牙文", en: "Spanish" },
    tag: "light",
    meaning: {
      zh: "加那利群島上偶爾飄過撒哈拉暖風時，天空染上柔和朦朧的杏黃色薄沙霞光。",
      en: "Warm Saharan dust haze drifting over Atlantic islands, washing daylight into soft amber stillness."
    },
    note: {
      zh: "詞源與希臘語「微熱」相關，令海岸遠景顯得宛如復古油畫。",
      en: "Dry, hazy golden atmosphere typical of the Canary Islands and southern Spain."
    },
    query: "\"calima\" Canary Islands meaning"
  },
  {
    id: "bochorno",
    term: "Bochorno",
    script: "",
    pron: "boh-chohr-noh",
    origin: { zh: "西班牙文", en: "Spanish" },
    tag: "warmth",
    meaning: {
      zh: "夏季無風酷熱、連空氣都停在半空的悶暖，後來也用來形容忽然臉紅發燙的害羞窘迫。",
      en: "Stifling, windless summer warmth—and by metaphor, a sudden blush of warm embarrassment."
    },
    note: {
      zh: "源自拉丁語 vulturnus（東南熱風），自然氣候與身體反應共用同一個詞。",
      en: "From Latin name for a warm southeast wind; spans weather and blushing cheeks."
    },
    query: "\"bochorno\" Spanish etymology"
  },
  {
    id: "duermevela",
    term: "Duermevela",
    script: "",
    pron: "dwehr-meh-beh-lah",
    origin: { zh: "西班牙文", en: "Spanish" },
    tag: "solitude",
    meaning: {
      zh: "「睡與醒之間」——半夢半醒、聽得見遠方鳥叫卻仍捨不得睜開眼睛的柔軟淺眠狀態。",
      en: "Half-sleep—“sleep-watch,” drifting serenely between vivid dreams and soft morning sounds."
    },
    note: {
      zh: "由 dormir（睡）與 velar（守醒）合成，精準收住鬧鐘響前的懸浮感。",
      en: "Compound of dormir (sleep) and velar (keep watch); liminal edge of waking."
    },
    query: "\"duermevela\" Spanish meaning"
  },
  {
    id: "trasnochar",
    term: "Trasnochar",
    script: "",
    pron: "trahs-noh-chahr",
    origin: { zh: "西班牙文", en: "Spanish" },
    tag: "gathering",
    meaning: {
      zh: "陪好友聊天、讀完一本捨不得合上的書或看星空，不知不覺「跨過整段黑夜」。",
      en: "Staying up warmly through the night—for unhurried talk, late trains, or an unputdownable book."
    },
    note: {
      zh: "直譯「越過夜晚」（tras-＋noche），語氣帶著自由而略顯浪漫的微疲。",
      en: "Literally “to cross past night,” celebrating late-hour living."
    },
    query: "\"trasnochar\" Spanish meaning"
  },
  {
    id: "tertulia",
    term: "Tertulia",
    script: "",
    pron: "tehr-too-lyah",
    origin: { zh: "西班牙文", en: "Spanish" },
    tag: "gathering",
    meaning: {
      zh: "在老咖啡館裡不為考試也不談合約，單純為了討論詩歌、電影與近況的定期輕鬆雅集。",
      en: "An informal recurring salon of friends exchanging ideas over coffee, books, and debate."
    },
    note: {
      zh: "19 世紀起成為馬德里與布宜諾斯艾利斯文化生命的溫床。",
      en: "Literary café tradition linking Spain and Latin America across centuries."
    },
    query: "\"tertulia\" Spanish cafe salon"
  },
  {
    id: "merienda",
    term: "Merienda",
    script: "",
    pron: "meh-ryehn-dah",
    origin: { zh: "西班牙文・義大利文", en: "Spanish / Italian" },
    tag: "gathering",
    meaning: {
      zh: "西班牙晚餐來得晚，於是傍晚五點切幾片麵包配起司或熱巧克力，給午後留一段溫柔休息。",
      en: "Late-afternoon snack cushioning the long stretch between midday lunch and late supper."
    },
    note: {
      zh: "詞源來自拉丁語 merenda（「應得的點心」），提醒休息本來就值得領受。",
      en: "From Latin merere (“to earn/deserve”), echoed across Iberia, Italy, and the Philippines."
    },
    query: "\"merienda\" etymology Spanish"
  },
  {
    id: "brisa",
    term: "Brisa",
    script: "",
    pron: "bree-sah",
    origin: { zh: "西班牙文・葡萄牙文", en: "Spanish / Portuguese" },
    tag: "nature",
    meaning: {
      zh: "傍晚由海面吹進白牆巷弄的涼爽輕風，替滾燙石階輕輕降溫。",
      en: "Cool coastal evening breeze softening sun-baked limestone alleys and courtyard geraniums."
    },
    note: {
      zh: "與法文 brise、英文 breeze 同源，像一陣聽起來也清涼的母音。",
      en: "Sibling to French brise; beloved motif of Iberian summer nights."
    },
    query: "\"brisa\" Spanish breeze"
  },
  {
    id: "calma-chicha",
    term: "Calma chicha",
    script: "",
    pron: "kahl-mah chee-chah",
    origin: { zh: "西班牙文", en: "Spanish" },
    tag: "solitude",
    meaning: {
      zh: "水手形容海上徹底無風、帆布垂落、海水像光滑錫板般靜止不動的罕見停頓時刻。",
      en: "Dead sea calm—flat, glassy waters where sails drop idle and air holds its breath."
    },
    note: {
      zh: "「chicha」在西班牙航海舊語中指靜止平順，帶來宛如時間暫停的奇異安穩。",
      en: "Historic maritime expression depicting breathless equilibrium between winds."
    },
    query: "\"calma chicha\" Spanish sailing meaning"
  },
  {
    id: "apapachar",
    term: "Apapachar",
    script: "",
    pron: "ah-pah-pah-chahr",
    origin: { zh: "西班牙文（墨西哥・納瓦特爾語源）", en: "Mexican Spanish" },
    tag: "warmth",
    meaning: {
      zh: "「用靈魂去輕輕擁抱」——帶著無條件疼惜、把對方揉進溫暖懷裡的撫慰與照料。",
      en: "To embrace gently with the soul—comforting someone deeply with tender, unhurried care."
    },
    note: {
      zh: "源自原住民納瓦特爾語 papachoa（溫柔按壓／撫摸），成為墨西哥最溫厚的詞。",
      en: "From Nahuatl papachoa (“to soften/caress”), cherished across Mexico for heartfelt comfort."
    },
    query: "\"apapachar\" Nahuatl etymology"
  },
  {
    id: "platica",
    term: "Plática",
    script: "",
    pron: "plah-tee-kah",
    origin: { zh: "西班牙文（拉美）", en: "Latin American Spanish" },
    tag: "gathering",
    meaning: {
      zh: "不是嚴肅談判，而是兩杯熱咖啡之間毫無防備、不急著下結論的長長貼心閒聊。",
      en: "A warm, unhurried heart-to-heart chat—meandering freely without agenda or clock."
    },
    note: {
      zh: "在墨西哥與中美洲常用，語氣比「conversación」更有家常溫度。",
      en: "Everyday Latin American expression for easy, trusting conversation."
    },
    query: "\"plática\" Mexican Spanish meaning"
  },
  {
    id: "carino",
    term: "Cariño",
    script: "",
    pron: "kah-ree-nyoh",
    origin: { zh: "西班牙文", en: "Spanish" },
    tag: "warmth",
    meaning: {
      zh: "不熾烈喧嘩、卻滲透進每個小動作裡的慈愛、珍視與日常體貼。",
      en: "Steady, affectionate fondness—tenderness offered quietly to friends, elders, and loved ones."
    },
    note: {
      zh: "源自拉丁語 carus（珍貴／親愛），比激情更耐久溫暖。",
      en: "From Latin carus (“dear”); encompasses affectionate regard across all relationships."
    },
    query: "\"cariño\" Spanish etymology"
  },
  {
    id: "recuerdo",
    term: "Recuerdo",
    script: "",
    pron: "reh-kwehr-doh",
    origin: { zh: "西班牙文", en: "Spanish" },
    tag: "memory",
    meaning: {
      zh: "「重新回到心裡」——詞源來自拉丁語 cor（心）：記憶不是大腦存檔，而是把人放回心上。",
      en: "Memory or keepsake—rooted in Latin re- + cor (“back to the heart”), not merely stored thought."
    },
    note: {
      zh: "也指旅行帶回送朋友的一枚小紀念品，將一段遠行留進掌心。",
      en: "Derived from re- (“again”) + cor (“heart”), framing memory as affectionate return."
    },
    query: "\"recuerdo\" etymology Latin cor"
  },
  {
    id: "aljibe",
    term: "Aljibe",
    script: "",
    pron: "ahl-hee-beh",
    origin: { zh: "西班牙文（阿拉伯語源）", en: "Spanish" },
    tag: "craft",
    meaning: {
      zh: "安達盧西亞老宅地底下儲存雨水的小水窖，讓乾旱夏日仍能聽見清涼靜水的回音。",
      en: "An underground stone cistern saving cool rainwater beneath dry Iberian courtyards."
    },
    note: {
      zh: "源自阿拉伯語 al-jubb（井／水池），是建築向氣候學會謙遜保存的經典。",
      en: "From Arabic al-jubb; Moorish water-keeping wisdom built silently beneath homes."
    },
    query: "\"aljibe\" Spanish Arabic architecture"
  },
  {
    id: "anoranza",
    term: "Añoranza",
    script: "",
    pron: "ah-nyoh-rahn-sah",
    origin: { zh: "西班牙文", en: "Spanish" },
    tag: "memory",
    meaning: {
      zh: "對昔日時光、遠方故鄉或舊友的一縷安靜思念，常在黃昏或舊歌響起時浮現。",
      en: "Wistful longing—soft homesickness for a vanished season, childhood street, or distant friend."
    },
    note: {
      zh: "與加泰隆語 enyorança、葡萄牙語 saudade 彼此呼應，織成伊比利半島的思念光譜。",
      en: "Cognate with Catalan enyorança; Iberian companion to Portuguese saudade."
    },
    query: "\"añoranza\" Spanish nostalgia etymology"
  },
  {
    id: "seny",
    term: "Seny",
    script: "",
    pron: "sehn-yuh",
    origin: { zh: "加泰隆文", en: "Catalan" },
    tag: "solitude",
    meaning: {
      zh: "加泰隆傳統重視的「沉穩判斷與分寸感」：看清現實、不急躁、留有幽默與溫柔餘地。",
      en: "Grounded good sense—calm foresight, proportion, and steady restraint under pressure."
    },
    note: {
      zh: "常與奔放熱情的「rauxa」（衝動／靈光）成對，象徵加泰隆文化裡的陰陽平衡。",
      en: "Paired traditionally with rauxa (impulsive passion) as twin poles of Catalan character."
    },
    query: "\"seny\" rauxa Catalan meaning"
  },
  {
    id: "xafogor",
    term: "Xafogor",
    script: "",
    pron: "shah-foo-gohr",
    origin: { zh: "加泰隆文", en: "Catalan" },
    tag: "nature",
    meaning: {
      zh: "地中海仲夏傍晚潮濕粘膩、連樹葉都一動不動的溫熱空氣，提醒人們該去樹蔭下吹海風。",
      en: "Close, humid Mediterranean stillness before evening sea breeze loosens summer air."
    },
    note: {
      zh: "巴塞隆納與瓦倫西亞海岸夏天極具共鳴的天氣體感詞。",
      en: "Vivid coastal summer humidity word widely echoed across Catalonia."
    },
    query: "\"xafogor\" Catalan weather meaning"
  },
  {
    id: "llum",
    term: "Llum",
    script: "",
    pron: "lyoom",
    origin: { zh: "加泰隆文", en: "Catalan" },
    tag: "light",
    meaning: {
      zh: "加泰隆語的「光」——簡短柔和的一個音節，像地中海陽光直射進白色石灰牆上的清亮。",
      en: "Light—one crisp Catalan syllable evoking bright limestone walls and clear coastal glare."
    },
    note: {
      zh: "源自拉丁語 lumen，也在建築與詩歌裡承載明朗通透的氛圍。",
      en: "Descended from Latin lumen; beloved across Catalan architecture and poetry."
    },
    query: "\"llum\" Catalan light meaning"
  },
  {
    id: "enyoranca",
    term: "Enyorança",
    script: "",
    pron: "ehn-yoo-rahn-sah",
    origin: { zh: "加泰隆文", en: "Catalan" },
    tag: "memory",
    meaning: {
      zh: "離開熟悉的山海與語言後，在異地傍晚悄悄湧上來的柔軟鄉愁與眷戀。",
      en: "Tender homesickness—quiet longing for familiar coastlines, childhood rooms, and native words."
    },
    note: {
      zh: "源自拉丁語 ignorare（「因看不到而思念」的古義轉化），極具語言學詩意。",
      en: "From Latin ignorare; evolved subtly into poetic yearning across Catalonia."
    },
    query: "\"enyorança\" Catalan etymology"
  },
  {
    id: "morrina",
    term: "Morriña",
    script: "",
    pron: "moh-rree-nyah",
    origin: { zh: "加利西亞文・西班牙文", en: "Galician" },
    tag: "memory",
    meaning: {
      zh: "多雨多霧的西北大西洋山谷帶給旅人的那股潮濕、深沉卻依舊溫柔的思鄉低語。",
      en: "Deep, rain-scented homesickness typical of misty Galician Atlantic coasts and green valleys."
    },
    note: {
      zh: "與葡萄牙語 saudade 血脈相連，加利西亞詩人羅莎莉亞・德・卡斯特羅常詠嘆此情。",
      en: "Galician cousin to saudade, heavy with Atlantic fog and green hills."
    },
    query: "\"morriña\" Galician nostalgia meaning"
  },
  {
    id: "orballo",
    term: "Orballo",
    script: "",
    pron: "ohr-bah-lyoh",
    origin: { zh: "加利西亞文", en: "Galician" },
    tag: "nature",
    meaning: {
      zh: "加利西亞終年縈繞的細小銀色雨霧，不急不徐，默默將青苔石牆滋潤得翠綠發亮。",
      en: "Fine, hushed Atlantic mist-rain coating mossy granite walls across northwest Spain."
    },
    note: {
      zh: "近似布列塔尼 crachin 與愛爾蘭細雨，共同構成大西洋凱爾特海岸線的天氣記憶。",
      en: "Iconic fine drizzle of Galicia’s granite towns and coastal pastures."
    },
    query: "\"orballo\" Galician drizzle meaning"
  },
  {
    id: "etxea",
    term: "Etxea",
    script: "",
    pron: "eh-cheh-ah",
    origin: { zh: "巴斯克語", en: "Basque" },
    tag: "warmth",
    meaning: {
      zh: "「家屋」——在古老巴斯克文化裡，一座房子不只是木石建築，而是跨世代記憶、名字與彼此庇護的錨點。",
      en: "“The house”—in Basque tradition, a living ancestral home anchoring identity across generations."
    },
    note: {
      zh: "傳統家庭甚至隨所居屋名稱呼姓氏，讓建築與家族歷史長成一體。",
      en: "Foundational Basque cultural concept uniting shelter, name, and belonging."
    },
    query: "\"etxea\" Basque house tradition"
  },
  {
    id: "bihotz",
    term: "Bihotz",
    script: "",
    pron: "bee-hohts",
    origin: { zh: "巴斯克語", en: "Basque" },
    tag: "warmth",
    meaning: {
      zh: "「心」——在古老孤立的巴斯克語裡，象徵溫暖、勇氣、善意與不輕易動搖的真誠核心。",
      en: "Heart—ancient Basque word carrying warmth, quiet courage, and sincere kindness."
    },
    note: {
      zh: "巴斯克語不屬於印歐語系，許多短促詞彙保留著極古老的歐洲聲音記憶。",
      en: "From Europe’s lone surviving pre-Indo-European language; evokes deep warmth."
    },
    query: "\"bihotz\" Basque heart meaning"
  },
  {
    id: "txoko",
    term: "Txoko",
    script: "",
    pron: "choh-koh",
    origin: { zh: "巴斯克語", en: "Basque" },
    tag: "gathering",
    meaning: {
      zh: "「小角落」：巴斯克友伴共同湊份的社區廚房俱樂部，下班後輪流煮大鍋菜、分享歌聲與笑聲。",
      en: "“Little corner”—a Basque neighborhood cooking club where friends gather to cook, sing, and linger."
    },
    note: {
      zh: "不開門營業，沒有客人與主廚的高低分別，每個人都帶上一份食材與好心情。",
      en: "Beloved gastronomic society turning cooking together into lasting friendship."
    },
    query: "\"txoko\" Basque culinary society"
  },
  {
    id: "alvorada",
    term: "Alvorada",
    script: "",
    pron: "ahl-voh-rah-dah",
    origin: { zh: "葡萄牙文", en: "Portuguese" },
    tag: "light",
    meaning: {
      zh: "破曉時第一道微亮慢慢刷過大西洋紅瓦屋頂與海面波光的清澈開端。",
      en: "First breaking dawn brightening terracotta roofs and calm Atlantic water in silver and rose."
    },
    note: {
      zh: "源自拉丁語 albor（微白），在里斯本與巴西歌謠中常象徵希望重新啟動。",
      en: "Lyrical Portuguese dawn word echoed across fado and Brazilian songwriting."
    },
    query: "\"alvorada\" Portuguese dawn meaning"
  },
  {
    id: "mare",
    term: "Maré",
    script: "",
    pron: "mah-reh",
    origin: { zh: "葡萄牙文・法文", en: "Portuguese" },
    tag: "nature",
    meaning: {
      zh: "潮汐的一漲一退，也常借喻人生與情緒裡那股無法硬推、只能學會順應節奏的起伏。",
      en: "Tide—rising and ebbing rhythm lending gentle perspective to shifting days and moods."
    },
    note: {
      zh: "航海民族的共同時間鐘，提醒一切低潮之後終會迎來緩緩回漲。",
      en: "Links Atlantic tidal memory with patient acceptance of changing chapters."
    },
    query: "\"maré\" Portuguese tide meaning"
  },
  {
    id: "neblina",
    term: "Neblina",
    script: "",
    pron: "neh-blee-nah",
    origin: { zh: "葡萄牙文・西班牙文", en: "Portuguese / Spanish" },
    tag: "light",
    meaning: {
      zh: "清晨纏繞山城電車道或熱帶雨林樹冠的淡白薄霧，讓人像步入一幅尚未乾透的水彩畫。",
      en: "Fine morning fog drifting softly over hilltops, vineyards, and steep cobblestone tramways."
    },
    note: {
      zh: "比濃霧 nevoeiro 輕薄透明，透著太陽即將穿透的乳白光暈。",
      en: "Delicate mist lighter than dense nevoeiro, brightening morning valleys."
    },
    query: "\"neblina\" Portuguese mist meaning"
  },
  {
    id: "garoa",
    term: "Garoa",
    script: "",
    pron: "gah-roh-ah",
    origin: { zh: "葡萄牙文（巴西）", en: "Brazilian Portuguese" },
    tag: "nature",
    meaning: {
      zh: "聖保羅著名的細碎綿密冷霧雨，像一層濕涼輕紗，被當地人親切暱稱為城市老朋友。",
      en: "Fine, hushed drizzle famously misting São Paulo—nicknamed “Terra da Garoa” (Land of Drizzle)."
    },
    note: {
      zh: "不像熱帶豪雨猛烈，反倒在傍晚給高樓街角蒙上一層柔焦濾鏡。",
      en: "Signature weather lending São Paulo its affectionate historic nickname."
    },
    query: "\"garoa\" São Paulo drizzle meaning"
  },
  {
    id: "borogodo",
    term: "Borogodó",
    script: "",
    pron: "boh-roh-goh-doh",
    origin: { zh: "葡萄牙文（巴西）", en: "Brazilian Portuguese" },
    tag: "gathering",
    meaning: {
      zh: "說不出道理、卻讓人一眼就著迷的那股獨特魅力、個人氣質與輕快感染力。",
      en: "An indefinable spark of personal charm—natural magnetism felt immediately without loud display."
    },
    note: {
      zh: "20 世紀初流行於里約熱內盧音樂與口語，已成為巴西文化裡最迷人的詞之一。",
      en: "Celebrated Brazilian word naming irresistible, effortless charisma."
    },
    query: "\"borogodó\" Brazilian Portuguese meaning"
  },
  {
    id: "xodo",
    term: "Xodó",
    script: "",
    pron: "shoh-doh",
    origin: { zh: "葡萄牙文（巴西）", en: "Brazilian Portuguese" },
    tag: "warmth",
    meaning: {
      zh: "心底最寵愛、最捨不得受委屈的人、老貓、舊吉他或一小間咖啡角落。",
      en: "A special darling or cherished soft spot—an old friend, pet, or tiny treasured corner."
    },
    note: {
      zh: "常帶著會心微笑說出來，流露巴西東北文化獨有的甜軟溫度。",
      en: "Fond Brazilian endearment spanning loved ones and deeply treasured keepsakes."
    },
    query: "\"xodó\" Brazilian Portuguese meaning"
  },
  {
    id: "dengo",
    term: "Dengo",
    script: "",
    pron: "dehn-goh",
    origin: { zh: "葡萄牙文（巴西）", en: "Brazilian Portuguese" },
    tag: "warmth",
    meaning: {
      zh: "像貓一樣輕輕蹭過來、帶著可愛撒嬌意味的溫柔親暱與討拍感。",
      en: "Sweet, playful tenderness—the gentle coaxing charm of asking softly for affection and warmth."
    },
    note: {
      zh: "源自班圖語系語根，與巴西東北部音樂與日常口語緊密相連。",
      en: "Likely rooted in Bantu languages brought to Brazil; warmly playful and tender."
    },
    query: "\"dengo\" Brazilian Portuguese etymology"
  },
  {
    id: "gambiarra",
    term: "Gambiarra",
    script: "",
    pron: "gahm-bee-ah-rrah",
    origin: { zh: "葡萄牙文（巴西）", en: "Brazilian Portuguese" },
    tag: "craft",
    meaning: {
      zh: "手邊沒有完美工具時，用膠帶、舊木頭與機智靈光臨場拼出的實用創意解法。",
      en: "Ingenious makeshift workaround—cleverly patching everyday problems with whatever lies at hand."
    },
    note: {
      zh: "近似葡萄牙 desenrascanço 與印度 jugaad，卻多了幾分巴西式幽默與鬆弛。",
      en: "Sister concept to jugaad and desenrascanço, blending necessity and wit."
    },
    query: "\"gambiarra\" Brazilian Portuguese meaning"
  },
  {
    id: "miradouro",
    term: "Miradouro",
    script: "",
    pron: "mee-rah-doh-roo",
    origin: { zh: "葡萄牙文", en: "Portuguese" },
    tag: "light",
    meaning: {
      zh: "里斯本七座山丘上最慷慨的紅磚小露台，傍晚坐在石牆邊看夕陽落進太加斯河與整片橘瓦。",
      en: "Hilltop lookout terrace framed by tiled balustrades, gazing over terracotta roofs and river glare."
    },
    note: {
      zh: "與西班牙 mirador 同源，是里斯本居民聊天、彈吉他與放空的公共陽台。",
      en: "Iconic Lisbon balconies overlooking the Tagus River and terracotta rooftops."
    },
    query: "\"miradouro\" Lisbon terrace"
  },
  {
    id: "fado",
    term: "Fado",
    script: "",
    pron: "fah-doo",
    origin: { zh: "葡萄牙文", en: "Portuguese" },
    tag: "memory",
    meaning: {
      zh: "源自拉丁語「命運」（fatum），是葡式吉他聲裡把思念、別離、海港燈火與時間輕輕唱開的歌謠。",
      en: "“Fate”—Lisbon’s intimate vocal tradition weaving longing, sea-light, and acceptance into guitar."
    },
    note: {
      zh: "2011 年登錄聯合國無形文化遺產，總在小小暗光酒館裡聽見人聲最真實的微顫。",
      en: "UNESCO-listed heritage rooted in Latin fatum (“destiny”), voice of Portuguese saudade."
    },
    query: "\"fado\" UNESCO Portuguese etymology"
  },
  {
    id: "calcada",
    term: "Calçada",
    script: "",
    pron: "kahl-sah-dah",
    origin: { zh: "葡萄牙文", en: "Portuguese" },
    tag: "craft",
    meaning: {
      zh: "里斯本街頭以黑玄武岩與白石灰石手工一塊塊敲嵌出的海浪與羅盤馬賽克石板路。",
      en: "Hand-laid black-and-white mosaic pavement turning ordinary city sidewalks into rolling waves."
    },
    note: {
      zh: "工匠稱為 calceteiros，每一步踩在上面都像走過海洋與百年手工的紋路。",
      en: "Signature calçada portuguesa stonework curving softly across Lisbon hills."
    },
    query: "\"calçada portuguesa\" Lisbon pavement"
  },
  {
    id: "bruma-do-mar",
    term: "Bruma do mar",
    script: "",
    pron: "broo-mah doo mahr",
    origin: { zh: "葡萄牙文", en: "Portuguese" },
    tag: "nature",
    meaning: {
      zh: "夏末海面漂浮著微涼鹹霧，把遠方帆船輪廓輕輕暈淡的寧靜海岸景象。",
      en: "Sea mist softening distant horizon lines and drifting quietly across coastal pines."
    },
    note: {
      zh: "體現大西洋岸邊兼具濕潤、遼闊與懷舊的感官語言。",
      en: "Poetic maritime image of Atlantic air gently blurring ship and sky."
    },
    query: "\"bruma do mar\" Portuguese"
  },
  {
    id: "largo",
    term: "Largo",
    script: "",
    pron: "lahr-goo",
    origin: { zh: "葡萄牙文・義大利文", en: "Portuguese / Italian" },
    tag: "gathering",
    meaning: {
      zh: "兩三條窄巷忽然敞開成的一方小廣場，樹蔭下總有兩張長凳、一口石泉與午後聊天老人。",
      en: "A modest neighborhood square where narrow lanes open gently into shade, fountains, and benches."
    },
    note: {
      zh: "比恢弘大廣場（praça）更有人性尺度，像是街坊共用的戶外小客廳。",
      en: "Intimate urban clearing smaller than a grand piazza or praça."
    },
    query: "\"largo\" Portuguese urban square"
  },
  {
    id: "entardecer",
    term: "Entardecer",
    script: "",
    pron: "ehn-tahr-deh-sehr",
    origin: { zh: "葡萄牙文", en: "Portuguese" },
    tag: "light",
    meaning: {
      zh: "白日悄悄退場、琥珀色陽光擦過藍白瓷磚與窗台花的溫柔向晚時刻。",
      en: "The slowing turn of afternoon into dusk as low light warms glazed tiles and stucco walls."
    },
    note: {
      zh: "比名詞「黃昏」更富流動感，像陪太陽一起慢慢落下去。",
      en: "Dynamic twin of Spanish atardecer, evoking gentle evening arrival."
    },
    query: "\"entardecer\" Portuguese dusk"
  },
  {
    id: "mimo",
    term: "Mimo",
    script: "",
    pron: "mee-moo",
    origin: { zh: "葡萄牙文・西班牙文", en: "Portuguese / Spanish" },
    tag: "warmth",
    meaning: {
      zh: "一個毫無功利心的小小寵愛與溫柔舉動：留最後一塊派、多加一條薄毯、輕輕拍肩。",
      en: "A small tender pampering—leaving the warm corner seat or adding one quiet extra kindness."
    },
    note: {
      zh: "與日語お心遣い相近，讓被照顧的感覺不顯厚重。",
      en: "Light, affectionate gesture celebrating gentle care in daily life."
    },
    query: "\"mimo\" Portuguese meaning"
  },
  {
    id: "vagar",
    term: "Vagar",
    script: "",
    pron: "vah-gahr",
    origin: { zh: "葡萄牙文", en: "Portuguese" },
    tag: "solitude",
    meaning: {
      zh: "不緊不慢、一步一步踏實前行的從容節奏；老話說「Devagar se vai ao longe」（慢走能走遠）。",
      en: "Unhurried deliberateness—moving steadily at a calm human pace without anxious haste."
    },
    note: {
      zh: "日常常用語 devagar（慢一點）正長自這個沉著優雅的字根。",
      en: "Root of devagar (“slowly”); embodied in the proverb “slowly, one goes far.”"
    },
    query: "\"devagar se vai ao longe\" etymology"
  },
  {
    id: "cais",
    term: "Cais",
    script: "",
    pron: "kysh",
    origin: { zh: "葡萄牙文", en: "Portuguese" },
    tag: "wander",
    meaning: {
      zh: "停著小漁船與渡輪的石頭碼頭，是城市與廣闊海洋相遇、也收藏無數送別與重逢的邊線。",
      en: "A stone quay—the calm seam where cobblestone lanes meet restless water, departure, and return."
    },
    note: {
      zh: "佩索亞等葡萄牙詩人常在太加斯河碼頭眺望雲水與遠方。",
      en: "Recurring coastal motif across Lisbon literature and fado lyrics."
    },
    query: "\"cais\" Portuguese quay meaning"
  },
  {
    id: "aurora",
    term: "Aurora",
    script: "",
    pron: "ow-roh-rah",
    origin: { zh: "義大利文・拉丁文", en: "Italian / Latin" },
    tag: "light",
    meaning: {
      zh: "太陽露臉之前先將天空刷亮的那抹玫瑰金微曦，詞源與「金色／東方微光」相通。",
      en: "First rose-gold dawn lighting the east before sunrise—evoking quiet, pristine renewal."
    },
    note: {
      zh: "在義大利文學與音樂中亦常承載溫柔覺醒之意。",
      en: "From Latin aurora (dawn), kin to ancient Indo-European words for glowing east."
    },
    query: "\"aurora\" Italian Latin etymology"
  },
  {
    id: "tramonto",
    term: "Tramonto",
    script: "",
    pron: "trah-mohn-toh",
    origin: { zh: "義大利文", en: "Italian" },
    tag: "light",
    meaning: {
      zh: "「越過山嶺落下」——太陽安靜滑過遠方托斯卡納丘陵背後，讓柏樹剪影拉長成詩。",
      en: "Sunset—literally “beyond the mountains,” as daylight slips softly behind dark hillside ridges."
    },
    note: {
      zh: "源自拉丁語 trans montem（「越過山去」），一字便畫出一條起伏地平線。",
      en: "Compound of trans (across) + monte (mountain), sketching Italy’s hilly skyline."
    },
    query: "\"tramonto\" Italian etymology mountain"
  },
  {
    id: "chiaroscuro",
    term: "Chiaroscuro",
    script: "",
    pron: "kyah-roh-skoo-roh",
    origin: { zh: "義大利文", en: "Italian" },
    tag: "light",
    meaning: {
      zh: "「明與暗」：不只是文藝復興油畫技法，也是午後石巷一側烈陽、一側深藍清涼的對比美。",
      en: "“Light-dark”—dramatic yet calm interplay of bright sunbeams and deep cool stone shadow."
    },
    note: {
      zh: "由 chiaro（明亮）與 scuro（幽暗）並列，讓微光唯有在陰影裡才顯得立體。",
      en: "Renaissance painting term equally descriptive of sunlit medieval alleyways."
    },
    query: "\"chiaroscuro\" Italian etymology"
  },
  {
    id: "bottega",
    term: "Bottega",
    script: "",
    pron: "boht-teh-gah",
    origin: { zh: "義大利文", en: "Italian" },
    tag: "craft",
    meaning: {
      zh: "街角傳承兩三代的手工小店或工坊：製鞋、裝幀、修琴、調香，裡頭總有師傅專注低頭的身影。",
      en: "Traditional neighborhood workshop where masters craft, mend, and hand down slow skills by eye."
    },
    note: {
      zh: "比現代工廠更有人情，曾孕育無數文藝復興畫家與建築師的學徒歲月。",
      en: "Historic artisan studio bridging practical neighborhood service and high craft."
    },
    query: "\"bottega\" Italian artisan workshop"
  },
  {
    id: "artigiano",
    term: "Artigiano",
    script: "",
    pron: "ahr-tee-jah-noh",
    origin: { zh: "義大利文", en: "Italian" },
    tag: "craft",
    meaning: {
      zh: "用雙手與時間打磨日常器物的人，懂得木紋方向、麵團發酵與泥土收縮的脾氣。",
      en: "Artisan—someone who listens patiently to grain, clay, dough, and brass with practiced hands."
    },
    note: {
      zh: "義大利生活美學的骨幹：相信「慢工」本身就帶著尊嚴與安心感。",
      en: "From Latin ars (“skill/craft”); cornerstone of Italian regional making traditions."
    },
    query: "\"artigiano\" Italian craft etymology"
  },
  {
    id: "calle",
    term: "Calle",
    script: "",
    pron: "kahl-leh",
    origin: { zh: "義大利文（威尼斯）", en: "Venetian Italian" },
    tag: "wander",
    meaning: {
      zh: "威尼斯獨有的極窄石板小巷，兩側磚牆高聳、晾著床單，轉一個彎就撞見運河反光。",
      en: "A narrow Venetian stone lane winding tightly between ochre walls toward sudden canal light."
    },
    note: {
      zh: "其他城市街道多稱 via，唯獨威尼斯保留源自拉丁語的 calle 與水道 rio。",
      en: "Signature Venetian urban vocabulary reflecting the lagoon city’s car-free human scale."
    },
    query: "\"calle\" Venice narrow street"
  },
  {
    id: "acqua-alta",
    term: "Acqua alta",
    script: "",
    pron: "ah-kwah ahl-tah",
    origin: { zh: "義大利文（威尼斯）", en: "Venetian Italian" },
    tag: "nature",
    meaning: {
      zh: "「高水位」：秋冬漲潮時海水輕輕漫上聖馬可廣場，整座石城一時變成天空倒影的大鏡子。",
      en: "High seasonal tide flooding Venice’s stone squares briefly into flawless sky-mirrors."
    },
    note: {
      zh: "雖然帶來生活不便，卻也創造出歷史與水光短暫並置的奇幻瞬間。",
      en: "Periodic lagoon tide turning historic paving stones into shimmering evening glass."
    },
    query: "\"acqua alta\" Venice phenomenon"
  },
  {
    id: "piazza",
    term: "Piazza",
    script: "",
    pron: "pyaht-tsah",
    origin: { zh: "義大利文", en: "Italian" },
    tag: "gathering",
    meaning: {
      zh: "義大利小鎮的心臟：不分長幼、不必消費，傍晚所有人都自然走出來散步與打招呼的露天客廳。",
      en: "Town square—Italy’s open-air living room where generations mingle freely beneath evening bells."
    },
    note: {
      zh: "詞源來自古希臘 plateia（「寬闊的街」），維繫著地中海的步行社群。",
      en: "From Greek plateia (“broad street”); architectural heart of Italian civic warmth."
    },
    query: "\"piazza\" Italian etymology"
  },
  {
    id: "portico",
    term: "Portico",
    script: "",
    pron: "pohr-tee-koh",
    origin: { zh: "義大利文", en: "Italian" },
    tag: "craft",
    meaning: {
      zh: "波隆那等老城綿延數十公里的拱廊步道，無論盛夏烈日或冬雨，人們都能乾爽優雅地散步。",
      en: "Vaulted stone arcade stretching gracefully along street fronts—sheltering walks in sun or rain."
    },
    note: {
      zh: "波隆那拱廊群於 2021 年登錄聯合國世界遺產，與東亞騎樓遙遙呼應。",
      en: "Bologna’s UNESCO-listed porticoes parallel East Asian qilou walkways across continents."
    },
    query: "\"portico\" Bologna UNESCO"
  },
  {
    id: "riposo",
    term: "Riposo",
    script: "",
    pron: "ree-poh-zoh",
    origin: { zh: "義大利文", en: "Italian" },
    tag: "solitude",
    meaning: {
      zh: "午後一兩點小店拉下木百葉門、整條街靜悄悄吃頓午飯小睡的溫柔歇息時段。",
      en: "Midday pause when shop shutters close calmly so owners can eat unhurriedly and rest."
    },
    note: {
      zh: "比「午睡」更廣，代表一整座城鎮共同遵守的呼吸間隔。",
      en: "From Latin repausare (“to pause again”); gentle cadence of Italian towns."
    },
    query: "\"riposo\" Italian midday pause"
  },
  {
    id: "bell-aria",
    term: "Bell’aria",
    script: "",
    pron: "behl ah-ryah",
    origin: { zh: "義大利文", en: "Italian" },
    tag: "nature",
    meaning: {
      zh: "「好空氣」——打開早春木窗時灌進房間的那陣清爽山風或海風，瞬間喚醒整棟老房子。",
      en: "“Fair air”—the crisp rush of clean morning or coastal air entering thrown-open shutters."
    },
    note: {
      zh: "詞意簡潔卻極富體感，常見於義大利鄉間民宿與海濱日常對話。",
      en: "Simple pairing of bella (“lovely”) and aria (“air”) praising daily freshness."
    },
    query: "\"bell'aria\" Italian phrase"
  },
  {
    id: "aria-di-casa",
    term: "Aria di casa",
    script: "",
    pron: "ah-ryah dee kah-zah",
    origin: { zh: "義大利文", en: "Italian" },
    tag: "warmth",
    meaning: {
      zh: "「家的氣味與空氣」——不必奢華裝潢，只要一踏進去就讓人覺得放鬆、可以安心脫下外套。",
      en: "“Air of home”—the comforting atmosphere of a room or café where you instantly drop your guard."
    },
    note: {
      zh: "像剛烤好的番茄醬、洗過的棉被與熟悉的說話聲一起調合出的安心感。",
      en: "Warm everyday idiom honoring unpretentious hospitality and belonging."
    },
    query: "\"aria di casa\" Italian meaning"
  },
  {
    id: "colpo-di-fulmine",
    term: "Colpo di fulmine",
    script: "",
    pron: "kohl-poh dee fool-mee-neh",
    origin: { zh: "義大利文", en: "Italian" },
    tag: "warmth",
    meaning: {
      zh: "「閃電的一擊」——不僅形容一見鍾情，也用來形容走進一座城市、聽到一首歌瞬間被擊中的驚豔。",
      en: "“Bolt of lightning”—sudden love or quiet wonder sparked instantaneously by a place, book, or face."
    },
    note: {
      zh: "法文亦共享完全相同的意象 coup de foudre。",
      en: "Shared Romance metaphor with French coup de foudre for instantaneous enchantment."
    },
    query: "\"colpo di fulmine\" Italian meaning"
  },
  {
    id: "mozzafiato",
    term: "Mozzafiato",
    script: "",
    pron: "moh-tsah-fyah-toh",
    origin: { zh: "義大利文", en: "Italian" },
    tag: "light",
    meaning: {
      zh: "「偷走你呼吸的」——推開山路轉角忽然撞見整片碧海與暮色時，令人真的忘了吸氣半秒。",
      en: "Breathtaking—literally “breath-cutting,” when an unexpected valley or sea view pauses speech."
    },
    note: {
      zh: "由 mozzare（截斷）與 fiato（氣息）合成，畫面鮮明直接。",
      en: "Compound of mozzare (“clip/cut”) and fiato (“breath”)."
    },
    query: "\"mozzafiato\" Italian etymology"
  },
  {
    id: "sognare",
    term: "Sognare",
    script: "",
    pron: "soh-nyah-reh",
    origin: { zh: "義大利文", en: "Italian" },
    tag: "wander",
    meaning: {
      zh: "不只是睡夢裡的「作夢」，也指清醒時懷著柔光嚮往未來的想像能力。",
      en: "To dream—embracing both nighttime visions and hopeful, wide-awake imagination."
    },
    note: {
      zh: "常出現於義大利電影與晚安祝福「Sogni d’oro」（願你有金色的夢）。",
      en: "Echoed tenderly in the goodnight phrase sogni d’oro (“golden dreams”)."
    },
    query: "\"sogni d'oro\" Italian meaning"
  },
  {
    id: "belvedere",
    term: "Belvedere",
    script: "",
    pron: "behl-veh-deh-reh",
    origin: { zh: "義大利文", en: "Italian" },
    tag: "light",
    meaning: {
      zh: "「美妙的視野」——建在花園高處的小亭或轉角台地，專為停下來安靜眺望而留出的一方空間。",
      en: "“Fair view”—a pavilion, balcony, or ridge terrace designed solely for savoring wide horizons."
    },
    note: {
      zh: "結合 bello（美）與 vedere（看），後成為全球景觀建築通用語。",
      en: "Borrowed into English and French straight from Italian garden architecture."
    },
    query: "\"belvedere\" Italian etymology"
  },
  {
    id: "freschezza",
    term: "Freschezza",
    script: "",
    pron: "frehs-keht-tsah",
    origin: { zh: "義大利文", en: "Italian" },
    tag: "nature",
    meaning: {
      zh: "清晨露水剛乾的庭園空氣、剛摘下的檸檬皮香氣或一段不拖泥帶水的真誠談話。",
      en: "Crisp freshness—equally alive in morning air, crushed basil, linen sheets, or candid prose."
    },
    note: {
      zh: "同時擁抱氣候涼意、食材生命力與精神上的清澈。",
      en: "Connects cool sensory clarity with youthful, unforced vitality."
    },
    query: "\"freschezza\" Italian meaning"
  },
  {
    id: "affetto",
    term: "Affetto",
    script: "",
    pron: "ahf-feht-toh",
    origin: { zh: "義大利文", en: "Italian" },
    tag: "warmth",
    meaning: {
      zh: "長久相處沉澱下來的深厚情分與溫柔照顧，是義大利家族餐桌上最常見的空氣。",
      en: "Warm, enduring affection—quiet devotion built across shared meals, years, and steady care."
    },
    note: {
      zh: "比浪漫激情更寬廣，涵蓋親情、老友與鄰里之間可靠的牽掛。",
      en: "From Latin affectus; warm backbone of Italian everyday bonds."
    },
    query: "\"affetto\" Italian affection meaning"
  },
  {
    id: "raggio-di-sole",
    term: "Raggio di sole",
    script: "",
    pron: "rah-joh dee soh-leh",
    origin: { zh: "義大利文", en: "Italian" },
    tag: "light",
    meaning: {
      zh: "「一束陽光」——既指陰雲裡斜斜切落石桌的亮光，也溫柔形容總讓房間變亮的人或小消息。",
      en: "“Ray of sun”—a bright slant piercing overcast skies, or a presence that quietly warms the room."
    },
    note: {
      zh: "源自拉丁語 radius（輻條／光線），簡短而帶有溫暖重量。",
      en: "Classic everyday Italian image blending light physics and quiet cheer."
    },
    query: "\"raggio di sole\" Italian meaning"
  },
  {
    id: "lentezza",
    term: "Lentezza",
    script: "",
    pron: "lehn-teht-tsah",
    origin: { zh: "義大利文", en: "Italian" },
    tag: "solitude",
    meaning: {
      zh: "「緩慢的質地」——不是怠惰拖延，而是為了真正品嚐味道、聽懂聲音而刻意放慢的速度。",
      en: "Intentional slowness—moving gently enough to notice aromas, stone textures, and passing faces."
    },
    note: {
      zh: "義大利慢食運動（Slow Food）與慢城（Cittàslow）哲學背後的安靜精神。",
      en: "Inspires Italy’s Slow Food and Cittaslow traditions honoring savoring over rushing."
    },
    query: "\"lentezza\" Italian slowness meaning"
  },
  {
    id: "gioia",
    term: "Gioia",
    script: "",
    pron: "joh-yah",
    origin: { zh: "義大利文", en: "Italian" },
    tag: "warmth",
    meaning: {
      zh: "圓潤而明亮的喜悅——來自拉丁語 gaudia，發音本身像輕輕打開一扇朝陽的木窗。",
      en: "Warm, luminous joy—flowing easily from shared bread, bright light, and quiet gratitude."
    },
    note: {
      zh: "在義大利南部常與「gioia mia」並用作無比溫柔的日常稱呼。",
      en: "From Latin gaudia; soft vowel music evoking spontaneous light-heartedness."
    },
    query: "\"gioia\" Italian joy etymology"
  },
  {
    id: "crepuscolo",
    term: "Crepuscolo",
    script: "",
    pron: "kreh-poos-koh-loh",
    origin: { zh: "義大利文", en: "Italian" },
    tag: "light",
    meaning: {
      zh: "黃昏與黎明交會的短暫淡紫微暗，鐘樓餘音在空曠石巷裡緩緩消散。",
      en: "Twilight’s hush—the violet pause as church bells echo gently across dimming limestone lanes."
    },
    note: {
      zh: "與法文 crépuscule 同源拉丁語 crepusculum，帶著義大利歌劇式的靜謐餘韻。",
      en: "From Latin creper (“dim/dusky”); cherished in Italian lyric poetry."
    },
    query: "\"crepuscolo\" Italian twilight"
  },
  {
    id: "pioviggine",
    term: "Pioviggine",
    script: "",
    pron: "pyoh-vee-jee-neh",
    origin: { zh: "義大利文", en: "Italian" },
    tag: "nature",
    meaning: {
      zh: "細如針尖、慢慢沾濕橄欖葉與屋瓦的義大利綿密微雨，不打亂散步卻把石路照亮。",
      en: "Delicate, lingering drizzle dimming rooftops lightly while keeping cobblestones gleaming."
    },
    note: {
      zh: "比起猛烈的 temporale（雷暴），pioviggine 自帶閱讀與煮義式濃咖啡的柔和氛圍。",
      en: "Soft meteorological contrast to dramatic Mediterranean summer storms."
    },
    query: "\"pioviggine\" Italian drizzle"
  },
  {
    id: "acquazzone",
    term: "Acquazzone",
    script: "",
    pron: "ah-kwah-tsoh-neh",
    origin: { zh: "義大利文", en: "Italian" },
    tag: "nature",
    meaning: {
      zh: "夏末突然砸下的壯闊雷雨瀑布，十分鐘就讓整條街道恢復清爽與泥土清香。",
      en: "Sudden hefty downpour—a brief curtain of summer rain washing dusty piazzas fresh and bright."
    },
    note: {
      zh: "來自 acqua（水）加放大詞尾 -one，念起來就像大雨磅礴落地的聲音。",
      en: "Augmentative of acqua (“water”), vivid and refreshingly crisp."
    },
    query: "\"acquazzone\" Italian downpour"
  },
  {
    id: "scirocco",
    term: "Scirocco",
    script: "",
    pron: "shee-roh-koh",
    origin: { zh: "義大利文（阿拉伯語源）", en: "Italian" },
    tag: "nature",
    meaning: {
      zh: "從北非沙漠吹過地中海的溫暖南風，帶著鹽氣、紅沙與一絲令人慵懶做夢的午後暖意。",
      en: "Warm Mediterranean wind blowing north from the Sahara—softly humid, amber, and slightly dreamy."
    },
    note: {
      zh: "源自阿拉伯語 sharq（「東方」），數百年來深深刻入西西里與威尼斯的生活節奏。",
      en: "From Arabic sharq (“east”); celebrated in Mediterranean sailing and literature."
    },
    query: "\"scirocco\" wind Arabic etymology"
  },
  {
    id: "bonaccia",
    term: "Bonaccia",
    script: "",
    pron: "boh-nah-chah",
    origin: { zh: "義大利文", en: "Italian" },
    tag: "solitude",
    meaning: {
      zh: "地中海航行裡突然降臨的平靜無浪海面，宛如天空對舟子的一段溫柔赦免。",
      en: "Gentle, glassy calm across Mediterranean waters when waves flatten and sails rest still."
    },
    note: {
      zh: "衍生自拉丁語 malacia（「平緩鬆弛」），常用於海邊老人眺望平靜海灣時。",
      en: "Classic maritime calm word blending coastal folklore and restful silence."
    },
    query: "\"bonaccia\" Italian calm sea etymology"
  },
  {
    id: "mattutino",
    term: "Mattutino",
    script: "",
    pron: "mah-too-tee-noh",
    origin: { zh: "義大利文", en: "Italian" },
    tag: "light",
    meaning: {
      zh: "屬於黎明與早課鐘聲的那份清淨晨意：咖啡壺開始噝噝作響、街角只有早起烘培的腳步聲。",
      en: "Early morning’s clear stillness—when moka pots hiss softly and cool bells open the day."
    },
    note: {
      zh: "與詩句「M’illumino d’immenso」（我在無垠裡被點亮）同屬義大利晨光氣質。",
      en: "From Latin matutinus (“of the morning”), echoing monastic quiet before daylight."
    },
    query: "\"mattutino\" Italian morning etymology"
  },
  {
    id: "campanile",
    term: "Campanile",
    script: "",
    pron: "kahm-pah-nee-leh",
    origin: { zh: "義大利文", en: "Italian" },
    tag: "gathering",
    meaning: {
      zh: "小鎮中央比所有屋瓦更高一截的獨立鐘樓，用準點鐘聲與微風把整個村莊的日子溫柔串起。",
      en: "Freestanding bell tower rising above clustered roofs—stitching village hours gently by chime."
    },
    note: {
      zh: "義大利甚至以「campanilismo」形容人們對自己家鄉鐘樓視野內風土的溫柔驕傲。",
      en: "Inspires campanilismo—fond local devotion to everything seen from your own bell tower."
    },
    query: "\"campanile\" campanilismo Italy"
  },
  {
    id: "moka",
    term: "Moka",
    script: "",
    pron: "moh-kah",
    origin: { zh: "義大利文", en: "Italian" },
    tag: "warmth",
    meaning: {
      zh: "1933 年誕生的八角鋁製摩卡壺，咕嚕咕嚕煮出半杯醇厚熱咖啡，成為無數晨間微光的起點。",
      en: "Octagonal stovetop espresso maker whose soft gurgle marks millions of unhurried Italian mornings."
    },
    note: {
      zh: "得名自葉門古老咖啡港摩卡（Mocha），由 Alfonso Bialetti 設計流傳近百年。",
      en: "Designed by Alfonso Bialetti in 1933; named after Yemen’s historic port of Mocha."
    },
    query: "\"Moka pot\" Bialetti 1933 history"
  },
  {
    id: "olio-nuovo",
    term: "Olio nuovo",
    script: "",
    pron: "oh-lyoh nwoh-voh",
    origin: { zh: "義大利文", en: "Italian" },
    tag: "warmth",
    meaning: {
      zh: "每年十一月初榨第一批未過濾的新鮮橄欖油，色澤翠綠、帶點青草微辛，澆在烤麵包上就是秋天。",
      en: "First-press emerald autumn olive oil—peppery, grassy, and fleetingly vibrant over toasted bread."
    },
    note: {
      zh: "象徵地中海農業與餐桌緊密相連的季節時鐘。",
      en: "Brief seasonal delicacy celebrated across Tuscany and Umbria each November."
    },
    query: "\"olio nuovo\" Italian autumn harvest"
  },
  {
    id: "sagra",
    term: "Sagra",
    script: "",
    pron: "sah-grah",
    origin: { zh: "義大利文", en: "Italian" },
    tag: "gathering",
    meaning: {
      zh: "為慶祝栗子、松露、無花果或橄欖豐收而舉辦的鄉村小祭典，長木桌上擺滿在地手藝與笑聲。",
      en: "A modest village harvest festival celebrating local chestnuts, figs, mushrooms, or olive oil."
    },
    note: {
      zh: "源自拉丁語 sacrum（神聖慶典），讓食物與土地感恩密不可分。",
      en: "From Latin sacrum (“sacred observance”); beloved autumn weekend ritual."
    },
    query: "\"sagra\" Italian harvest festival"
  },
  {
    id: "in-bocca-al-lupo",
    term: "In bocca al lupo",
    script: "",
    pron: "een bohk-kah ahl loo-poh",
    origin: { zh: "義大利文", en: "Italian" },
    tag: "gathering",
    meaning: {
      zh: "「祝你在狼口之中平安」——義大利最溫暖反轉的祝好運語，標準幽默回答是「願狼平安／謝謝」。",
      en: "“Into the wolf’s mouth”—playful Italian good-luck wish traditionally met with warm reassurance."
    },
    note: {
      zh: "如同舞台人的 break a leg，帶著既愛開玩笑又真心護佑的古老氣度。",
      en: "Traditional idiom echoing ancient folklore and modern stage superstition."
    },
    query: "\"in bocca al lupo\" Italian etymology"
  },
  {
    id: "sotto-le-stelle",
    term: "Sotto le stelle",
    script: "",
    pron: "soht-toh leh stehl-leh",
    origin: { zh: "義大利文", en: "Italian" },
    tag: "light",
    meaning: {
      zh: "「在星空底下」——盛夏晚餐擺到石板院子，抬頭就能看見銀河與偶爾劃過的英仙座流星。",
      en: "“Beneath the stars”—unhurried outdoor tables, night cinema, or calm quiet talk under open sky."
    },
    note: {
      zh: "義大利仲夏夜（Notte di San Lorenzo）人們特地坐在草地數流星許願。",
      en: "Closely linked to August’s Perseid meteor nights across Italian hill towns."
    },
    query: "\"sotto le stelle\" San Lorenzo Italy"
  },
  {
    id: "calore",
    term: "Calore",
    script: "",
    pron: "kah-loh-reh",
    origin: { zh: "義大利文", en: "Italian" },
    tag: "warmth",
    meaning: {
      zh: "兼指爐火與太陽的暖意，以及一個人聲音、擁抱與客廳燈光傳遞出的人情溫度。",
      en: "Warmth—spanning hearth glow, sunlit brick walls, and genuinely welcoming human kindness."
    },
    note: {
      zh: "比起單純溫度 temperatura，calore 永遠帶著貼近皮膚與心口的親密。",
      en: "Contrasts warmly with clinical temperatura, bridging fire and hospitality."
    },
    query: "\"calore\" Italian warmth meaning"
  },
  {
    id: "ombra",
    term: "Ombra",
    script: "",
    pron: "ohm-brah",
    origin: { zh: "義大利文（威尼斯）", en: "Venetian Italian" },
    tag: "gathering",
    meaning: {
      zh: "「一小片樹蔭」——威尼斯人把在傍晚小酒館喝一小杯葡萄酒稱為 un’ombra，源自昔日酒攤追著鐘樓陰影移動。",
      en: "“A shadow”—Venetian nickname for a small evening glass of wine, from stalls shifting with clock-tower shade."
    },
    note: {
      zh: "據傳當年聖馬可廣場的賣酒小車會隨太陽角度挪移，好讓酒桶始終留在鐘樓投下的涼蔭裡。",
      en: "Beloved Venice custom naming wine after the drifting shade of St. Mark’s campanile."
    },
    query: "\"ombra\" Venice wine shadow etymology"
  },
  {
    id: "sosta",
    term: "Sosta",
    script: "",
    pron: "sohs-tah",
    origin: { zh: "義大利文", en: "Italian" },
    tag: "solitude",
    meaning: {
      zh: "旅途與忙碌中那一次有意識的停靠休息：坐上石階、喝口山泉、等呼吸慢慢追回腳步。",
      en: "A deliberate resting stop—halting briefly along a road or mountain trail to catch breath."
    },
    note: {
      zh: "不同於放棄，sosta 是為了讓接下來的路走得更穩也看得更清楚。",
      en: "Evokes brief restful stops along historic Italian pilgrim roads and hill walks."
    },
    query: "\"sosta\" Italian pause meaning"
  },
  {
    id: "philotimo",
    term: "Philotimo",
    script: "φιλότιμο",
    pron: "fee-loh-tee-moh",
    origin: { zh: "希臘文", en: "Greek" },
    tag: "gathering",
    meaning: {
      zh: "「熱愛榮譽與體面」：融合同理、誠信、羞恥心、好客與「哪怕沒人在看也把事做好」的內在準繩。",
      en: "“Love of honor”—a quietly proud Greek ethic uniting generosity, empathy, and doing right unseen."
    },
    note: {
      zh: "希臘人常笑稱這是全語言最難直譯的一字，只能從日常善行裡慢慢體會。",
      en: "Widely regarded as Greece’s signature untranslatable civic and personal virtue."
    },
    query: "\"philotimo\" φιλότιμο Greek meaning"
  },
  {
    id: "kefi",
    term: "Kefi",
    script: "κέφι",
    pron: "keh-fee",
    origin: { zh: "希臘文", en: "Greek" },
    tag: "gathering",
    meaning: {
      zh: "不是強裝興奮，而是音樂、海風與老友到位時自然升起的那股輕快、明亮、活在當下的好心情。",
      en: "Buoyant good spirits—unforced joy rising naturally when sea air, friends, and song align."
    },
    note: {
      zh: "詞源可追溯至土耳其／阿拉伯語 keyif（愜意），在愛琴海島嶼上長出更爽朗的節拍。",
      en: "Shares lineage with Turkish keyif, blossoming into lively Greek conviviality."
    },
    query: "\"kefi\" κέφι Greek etymology"
  },
  {
    id: "galini",
    term: "Galini",
    script: "γαλήνη",
    pron: "gah-lee-nee",
    origin: { zh: "希臘文", en: "Greek" },
    tag: "solitude",
    meaning: {
      zh: "愛琴海清晨完全無浪的鏡面平靜，也延伸形容一個人歷經起伏後安穩清澈的內心狀態。",
      en: "Serene stillness—a glassy windless sea mirroring the sky, and matching peace within."
    },
    note: {
      zh: "從古希臘詩人一路用到當代，成為港口與心靈共同追求的藍調靜謐。",
      en: "Used since antiquity for calm Mediterranean water and steady inner tranquility."
    },
    query: "\"galini\" γαλήνη Greek calm sea"
  },
  {
    id: "meltemi",
    term: "Meltemi",
    script: "μελτέμι",
    pron: "mehl-teh-mee",
    origin: { zh: "希臘文", en: "Greek" },
    tag: "nature",
    meaning: {
      zh: "盛夏吹拂愛琴海的乾爽北風，替白牆島嶼吹散酷熱，讓湛藍海面翻起清脆白浪。",
      en: "Dry summer north wind sweeping the Aegean—cooling sun-bleached islands beneath sharp blue skies."
    },
    note: {
      zh: "古希臘語原稱 Etesian winds（「季節之風」），今名則與土耳其語 meltem 同源。",
      en: "Known in antiquity as the Etesian winds; refreshes Cycladic island afternoons."
    },
    query: "\"meltemi\" Aegean wind etymology"
  },
  {
    id: "thalassa",
    term: "Thalassa",
    script: "θάλασσα",
    pron: "thah-lah-sah",
    origin: { zh: "希臘文", en: "Greek" },
    tag: "wander",
    meaning: {
      zh: "對希臘人而言不只是海水，更是視野、記憶、航行與無數神話交織而成的永恆母親。",
      en: "The sea—carrying salt wind, distant horizons, and millennia of island stories in one word."
    },
    note: {
      zh: "色諾芬《遠征記》名句「Thalatta! Thalatta!」（大海啊！）道盡遠行人看見海的狂喜。",
      en: "Immortalized in Xenophon’s Anabasis when weary travelers finally caught sight of the sea."
    },
    query: "\"thalassa\" Xenophon etymology"
  },
  {
    id: "eunoia",
    term: "Eunoia",
    script: "εὔνοια",
    pron: "ev-noy-ah",
    origin: { zh: "古希臘文", en: "Ancient Greek" },
    tag: "warmth",
    meaning: {
      zh: "「美好的心念」——亞里斯多德視為演說家與傾聽者之間最珍貴的善意、清醒與彼此信任。",
      en: "“Well-mindedness”—goodwill and generous clarity shared calmly between speaker and listener."
    },
    note: {
      zh: "英文中少見的優雅詞彙，是唯一同時包含全部五個母音的最短常見英文字之一。",
      en: "From eu (well) + nous (mind); prized by Aristotle in the Rhetoric."
    },
    query: "\"eunoia\" Aristotle Greek etymology"
  },
  {
    id: "aion",
    term: "Aion",
    script: "αἰών",
    pron: "eye-ohn",
    origin: { zh: "古希臘文", en: "Ancient Greek" },
    tag: "memory",
    meaning: {
      zh: "與鐘錶線性流逝的 chronos、關鍵一瞬的 kairos 不同，aion 指的是沒有起訖、飽滿永恆的時代時間。",
      en: "Deep, unbounded time—an enduring season or eternity, distinct from ticking chronos or turning kairos."
    },
    note: {
      zh: "古希臘同時擁有三個「時間」字彙，各自描摹時間不同的呼吸尺度。",
      en: "Completes the classical Greek trio alongside chronos (clock time) and kairos (ripe moment)."
    },
    query: "\"aion\" chronos kairos Greek time"
  },
  {
    id: "philia",
    term: "Philia",
    script: "φιλία",
    pron: "fee-lee-ah",
    origin: { zh: "古希臘文", en: "Ancient Greek" },
    tag: "gathering",
    meaning: {
      zh: "並肩走過長路、彼此欣賞又各自獨立的深厚友誼之愛，是亞里斯多德論述中最溫潤的情感支柱。",
      en: "Steadfast friendship—warm, mutual regard built slowly through shared trust and honest presence."
    },
    note: {
      zh: "與激情 erōs、無條件關懷 agapē、親情 storgē 並列古希臘四大愛之光譜。",
      en: "Central virtue in Aristotle’s Nicomachean Ethics celebrating loyal companionship."
    },
    query: "\"philia\" Aristotle friendship Greek"
  },
  {
    id: "phronesis",
    term: "Phronesis",
    script: "φρόνησις",
    pron: "froh-nee-sees",
    origin: { zh: "古希臘文", en: "Ancient Greek" },
    tag: "craft",
    meaning: {
      zh: "「實踐智慧」——不是死背書本公式，而是在真實複雜的生活處境裡懂得溫柔拿捏分寸。",
      en: "Practical wisdom—sound everyday judgment shaped by lived experience, patience, and proportion."
    },
    note: {
      zh: "區別於純理論知識 sophia 與手工技藝 techne，貼近人生的平衡藝術。",
      en: "Key Aristotelian virtue balancing insight with realistic, humane action."
    },
    query: "\"phronesis\" Aristotle practical wisdom"
  },
  {
    id: "poiesis",
    term: "Poiesis",
    script: "ποίησις",
    pron: "poh-ee-eh-sees",
    origin: { zh: "古希臘文", en: "Ancient Greek" },
    tag: "craft",
    meaning: {
      zh: "「把原本不存在的美好帶進世界」——從寫一首詩、捏一只茶碗到把花園種出新芽，皆屬創造之詩。",
      en: "“Bringing forth”—the creative act of calling something new into quiet being, from verse to pottery."
    },
    note: {
      zh: "正是英文 poetry（詩歌）的字根，原本涵蓋一切用心的手作與綻放。",
      en: "Root of “poetry”; originally spanned craftsmanship, blossom, and creative birth."
    },
    query: "\"poiesis\" Greek etymology poetry"
  },
  {
    id: "aletheia",
    term: "Aletheia",
    script: "ἀλήθεια",
    pron: "ah-leh-thay-ah",
    origin: { zh: "古希臘文", en: "Ancient Greek" },
    tag: "light",
    meaning: {
      zh: "「不再被遺忘與遮蔽」——希臘語將真相詩意理解為輕輕揭開霧幕、讓原本在那裡的光露出來。",
      en: "Truth conceived as “un-concealment”—lifting the veil of forgetting so what is real stands clear."
    },
    note: {
      zh: "由否定前綴 a- 與 lethe（遺忘／忘川）構成，由海德格再次推入當代哲學。",
      en: "Literally “un-forgetting” (a- + lēthē), revived widely in 20th-century philosophy."
    },
    query: "\"aletheia\" Greek etymology Heidegger"
  },
  {
    id: "aporia",
    term: "Aporia",
    script: "ἀπορία",
    pron: "ah-poh-ree-ah",
    origin: { zh: "古希臘文", en: "Ancient Greek" },
    tag: "solitude",
    meaning: {
      zh: "「沒有既定道路的停頓」：當舊答案不夠用時先安靜停在疑惑裡，反而是真正開始理解的起點。",
      en: "Productive perplexity—“no-passage,” the honest pause where certainty breaks open toward deeper thought."
    },
    note: {
      zh: "蘇格拉底對話裡常見這種清澈的卡住，教人不急著假裝什麼都懂。",
      en: "From a- (without) + poros (passage); honored in Socratic dialogue as beginning of inquiry."
    },
    query: "\"aporia\" Socratic Greek etymology"
  },
  {
    id: "kafeneio",
    term: "Kafeneio",
    script: "καφενείο",
    pron: "kah-feh-nay-oh",
    origin: { zh: "希臘文", en: "Greek" },
    tag: "gathering",
    meaning: {
      zh: "村莊廣場大梧桐樹蔭下的小咖啡館，幾張藍色木椅就能陪老人從早晨聊到落日鐘聲。",
      en: "Traditional village coffeehouse under plane trees—anchor of cards, slow Greek coffee, and news."
    },
    note: {
      zh: "不必趕著翻桌，點一小杯濃郁咖啡與一杯冷水就能參與一整天的小鎮脈搏。",
      en: "Cornerstone social hearth of Greek villages and island squares."
    },
    query: "\"kafeneio\" Greek cafe culture"
  },
  {
    id: "huzur",
    term: "Huzur",
    script: "Huzur",
    pron: "hoo-zoor",
    origin: { zh: "土耳其文", en: "Turkish" },
    tag: "solitude",
    meaning: {
      zh: "喧鬧世界暫時退開後，像傍晚博斯普魯斯海峽吹來清涼風時那股安穩無虞的深沉寧靜。",
      en: "Deep inner peace—quiet contentment resting calmly inside a room or evening unbothered by hurry."
    },
    note: {
      zh: "源自阿拉伯語語根 hudūr（「安然在場」），也成為作家 Ahmet Hamdi Tanpınar 經典長篇小說名。",
      en: "From Arabic huḍūr (“calm presence”); also titles Tanpınar’s landmark Istanbul novel."
    },
    query: "\"huzur\" Turkish Tanpinar meaning"
  },
  {
    id: "sohbet",
    term: "Sohbet",
    script: "Sohbet",
    pron: "soh-beht",
    origin: { zh: "土耳其文", en: "Turkish" },
    tag: "gathering",
    meaning: {
      zh: "配著鬱金香玻璃杯熱紅茶展開的溫厚深談——不必急著下結論，重點是彼此真誠的陪伴。",
      en: "Soulful, unhurried conversation shared over small tulip-shaped glasses of steaming black tea."
    },
    note: {
      zh: "比隨口閒聊更有溫度，在土耳其文化裡被視為滋養關係的日常藝術。",
      en: "Rooted in Arabic ṣuḥba (“companionship”), central to Turkish tea culture."
    },
    query: "\"sohbet\" Turkish conversation meaning"
  },
  {
    id: "hasret",
    term: "Hasret",
    script: "Hasret",
    pron: "hahs-reht",
    origin: { zh: "土耳其文", en: "Turkish" },
    tag: "memory",
    meaning: {
      zh: "因距離或時間而無法立刻觸及的人、街道或故鄉，留在心底那一道綿長而隱隱溫熱的思念。",
      en: "Longing for someone or somewhere far away—tender absence carried patiently across miles or years."
    },
    note: {
      zh: "與 özlem 並用，常見於土耳其民謠與老伊斯坦堡文學之中。",
      en: "Deeply felt Turkish counterpart to longing and aching nostalgia."
    },
    query: "\"hasret\" özlem Turkish meaning"
  },
  {
    id: "vefa",
    term: "Vefa",
    script: "Vefa",
    pron: "veh-fah",
    origin: { zh: "土耳其文", en: "Turkish" },
    tag: "warmth",
    meaning: {
      zh: "經歷時間考驗與季節更迭後，仍默默記得舊情分、守住諾言與彼此照顧的忠實溫度。",
      en: "Steadfast loyalty—quiet faithfulness honoring old kindnesses long after easy days pass."
    },
    note: {
      zh: "伊斯坦堡甚至有個歷史老區就叫 Vefa，見證這個詞在日常裡的分量。",
      en: "Highly prized virtue honoring gratitude and lasting commitment to friends."
    },
    query: "\"vefa\" Turkish loyalty meaning"
  },
  {
    id: "gonul",
    term: "Gönül",
    script: "Gönül",
    pron: "guh-nool",
    origin: { zh: "土耳其文", en: "Turkish" },
    tag: "warmth",
    meaning: {
      zh: "超越單純心臟或理性頭腦，同時裝著情感、溫柔直覺、靈魂與體貼餘地的那座內心花園。",
      en: "The tender seat of feeling and intuition—deeper than mere thought, softer than rigid pride."
    },
    note: {
      zh: "在土耳其民謠詩人 Yunus Emre 作品中反覆出現，衍生出上百句日常溫柔諺語。",
      en: "Rich poetic anchor of Anatolian mysticism and everyday kindness."
    },
    query: "\"gönül\" Turkish Yunus Emre meaning"
  },
  {
    id: "imece",
    term: "İmece",
    script: "İmece",
    pron: "ee-meh-jeh",
    origin: { zh: "土耳其文", en: "Turkish" },
    tag: "gathering",
    meaning: {
      zh: "村里收成、建屋或辦喜事時大家不計酬勞自動齊力完成的傳統安納托利亞互助文化。",
      en: "Cooperative village teamwork—neighbors joining hands freely to complete shared seasonal tasks."
    },
    note: {
      zh: "如同日本結（yui）、挪威 dugnad 與菲律賓 bayanihan，見證人類跨洲共享的鄰里默契。",
      en: "Anatolian mutual-aid tradition uniting work, harvest, and community feast."
    },
    query: "\"imece\" Turkish mutual aid tradition"
  },
  {
    id: "ebru",
    term: "Ebru",
    script: "Ebru",
    pron: "eh-broo",
    origin: { zh: "土耳其文", en: "Turkish" },
    tag: "craft",
    meaning: {
      zh: "「雲紋紙」：將天然礦物顏料滴在濃稠水面上輕輕撥出雲朵與鬱金香，再以一張紙靜靜拓起。",
      en: "Paper marbling—floating pigment gently on thickened water, lifting one-of-a-kind clouds onto paper."
    },
    note: {
      zh: "2014 年登錄聯合國無形文化遺產，每張紙只能誕生一次，無法完全複製。",
      en: "UNESCO-listed marbling art; likely linked to Persian abr (“cloud”)."
    },
    query: "\"ebru\" Turkish paper marbling UNESCO"
  },
  {
    id: "lodos",
    term: "Lodos",
    script: "Lodos",
    pron: "loh-dohs",
    origin: { zh: "土耳其文", en: "Turkish" },
    tag: "nature",
    meaning: {
      zh: "自西南地中海吹過伊斯坦堡的溫濕強風，讓冬天偶爾突然轉暖、也喚醒整個港口的海浪聲。",
      en: "Warm southwest wind sweeping up over Istanbul—bringing sudden thaws, rough ferries, and vivid skies."
    },
    note: {
      zh: "與乾冷的東北風 poyraz 成對，寫進許多土耳其小說與港灣記憶。",
      en: "Paired with cool northeast poyraz in Istanbul’s shifting seasonal lore."
    },
    query: "\"lodos\" poyraz Istanbul wind"
  },
  {
    id: "safak",
    term: "Şafak",
    script: "Şafak",
    pron: "shah-fahk",
    origin: { zh: "土耳其文・阿拉伯文", en: "Turkish / Arabic" },
    tag: "light",
    meaning: {
      zh: "拂曉與日落後雲緣燃起的淡淡玫紅微光，為海峽船影描上一層安靜溫柔的金邊。",
      en: "Soft horizon glow at dawn or dusk, outlining minarets and harbor silhouettes in amber rose."
    },
    note: {
      zh: "源自阿拉伯語 shafaq，承載地中海東岸共同的晨昏記憶。",
      en: "From Arabic shafaq; graces Turkish verse and coastal evening skies."
    },
    query: "\"şafak\" Turkish dawn etymology"
  },
  {
    id: "yali",
    term: "Yalı",
    script: "Yalı",
    pron: "yah-luh",
    origin: { zh: "土耳其文", en: "Turkish" },
    tag: "craft",
    meaning: {
      zh: "緊貼博斯普魯斯海峽水岸建造的木造老宅，一開窗就是海鷗、渡輪汽笛與流動藍光。",
      en: "Historic waterside wooden mansion hugging the Bosphorus—open to sea breezes and ferry wakes."
    },
    note: {
      zh: "源自希臘語 yialos（「海岸」），保留伊斯坦堡獨有的水陸相鄰建築美。",
      en: "From Greek yialos (“shore”); iconic silhouette along the Bosphorus."
    },
    query: "\"yalı\" Bosphorus architecture"
  },
  {
    id: "misafirperverlik",
    term: "Misafirperverlik",
    script: "Misafirperverlik",
    pron: "mee-sah-feer-pehr-vehr-leek",
    origin: { zh: "土耳其文", en: "Turkish" },
    tag: "gathering",
    meaning: {
      zh: "「把每位敲門的旅人都當作上天派來的貴賓」——奉上一杯熱茶與點心，不問何時離開。",
      en: "Deep hospitality—welcoming every guest as an honored blessing with tea, warmth, and unhurried time."
    },
    note: {
      zh: "土耳其老話說「Misafir umduğunu değil, bulduğunu yer」（客人吃的是主人的全部心意）。",
      en: "Cornerstone ethic across Anatolia honoring warmth over elaborate show."
    },
    query: "\"misafirperverlik\" Turkish hospitality"
  },
  {
    id: "kilim",
    term: "Kilim",
    script: "Kilim",
    pron: "kee-leem",
    origin: { zh: "土耳其文・波斯文", en: "Turkish / Persian" },
    tag: "craft",
    meaning: {
      zh: "安納托利亞婦女以天然植物染羊毛平織的無絨掛毯，幾何紋樣裡織進守護家庭的無聲願望。",
      en: "Flat-woven wool tapestry dyed with roots and flowers—geometric motifs carrying silent household wishes."
    },
    note: {
      zh: "每一條紋理都既是實用禦寒地毯，也是沒有文字的民間日記。",
      en: "Centuries-old woven storytelling spanning Anatolia, Iran, and the Caucasus."
    },
    query: "\"kilim\" weaving history meaning"
  },
  {
    id: "nazar",
    term: "Nazar",
    script: "Nazar",
    pron: "nah-zahr",
    origin: { zh: "土耳其文・阿拉伯文", en: "Turkish / Arabic" },
    tag: "craft",
    meaning: {
      zh: "那枚手工燒製的鈷藍玻璃「藍眼」：人們溫柔相信把一片澄澈藍光掛在門邊，就能守住平安。",
      en: "Protective cobalt glass bead—hung quietly by doorways and cradles as a wish for safe keeping."
    },
    note: {
      zh: "詞源源自阿拉伯語「凝視／目光」，至今仍是地中海沿岸最熟悉的藍色工藝符號。",
      en: "Traditional blown-glass talisman rooted in ancient Mediterranean folklore."
    },
    query: "\"nazar boncuğu\" etymology Turkey"
  },
  {
    id: "dert",
    term: "Dert",
    script: "Dert",
    pron: "dehrt",
    origin: { zh: "土耳其文・波斯文", en: "Turkish / Persian" },
    tag: "memory",
    meaning: {
      zh: "不只是煩惱，而是一種帶著重量卻也讓人學會溫柔傾聽的深沉心事——土耳其說「把心事分給朋友，會輕一半」。",
      en: "A quiet ache or burden held inside—deep enough to shape poetry, lightened when shared honestly."
    },
    note: {
      zh: "衍生動詞 dertleşmek（「互相交換心事」），展現好友間彼此分擔重量的親密。",
      en: "Gives rise to dertleşmek—sharing unspoken worries calmly over tea."
    },
    query: "\"dert\" dertleşmek Turkish meaning"
  },
  {
    id: "samimiyet",
    term: "Samimiyet",
    script: "Samimiyet",
    pron: "sah-mee-mee-yeht",
    origin: { zh: "土耳其文", en: "Turkish" },
    tag: "warmth",
    meaning: {
      zh: "卸下客套與防備後那份毫無做作的真誠親近，讓人在第一次見面也能安心大笑。",
      en: "Unforced sincerity and warmth—setting aside stiff politeness for candid, genuine closeness."
    },
    note: {
      zh: "常形容一位說話不拐彎抹角、眼睛裡藏不住真心的朋友。",
      en: "Treasured relational quality uniting honesty, warmth, and ease."
    },
    query: "\"samimiyet\" Turkish meaning"
  },
  {
    id: "nasim",
    term: "Nasīm",
    script: "نسيم",
    pron: "nah-seem",
    origin: { zh: "阿拉伯文", en: "Arabic" },
    tag: "nature",
    meaning: {
      zh: "黃昏後拂過沙漠與庭院噴泉的第一縷柔和清風，輕柔得彷彿只為搖醒茉莉花香。",
      en: "A gentle, cool breeze drifting across gardens at dusk—light enough to carry jasmine quietly."
    },
    note: {
      zh: "在阿拉伯與波斯古典詩歌裡最常代表信使、思念與喘口氣的瞬間。",
      en: "Beloved lyric breeze across Arabic poetry and given names."
    },
    query: "\"nasim\" نسيم Arabic breeze meaning"
  },
  {
    id: "fajr",
    term: "Fajr",
    script: "فجر",
    pron: "fah-jr",
    origin: { zh: "阿拉伯文", en: "Arabic" },
    tag: "light",
    meaning: {
      zh: "「破曉的裂縫」——黑夜盡頭第一次滲進一絲水平白光的清涼時刻，世界靜悄悄重新開始。",
      en: "Daybreak—“breaking open,” the pale horizontal seam of light dividing deep night from morning."
    },
    note: {
      zh: "詞根與「湧出、開啟」相連，比一般清晨多出莊嚴而清冽的質感。",
      en: "Rooted in breaking forth like a spring of light across the eastern rim."
    },
    query: "\"fajr\" فجر Arabic etymology"
  },
  {
    id: "badr",
    term: "Badr",
    script: "بدر",
    pron: "bah-dr",
    origin: { zh: "阿拉伯文", en: "Arabic" },
    tag: "light",
    meaning: {
      zh: "十四、十五夜最圓滿明亮的一輪滿月，在阿拉伯詩詞中常化作澄澈安靜與圓融的代名詞。",
      en: "The full moon at luminous peak—classic Arabic emblem of calm wholeness across desert nights."
    },
    note: {
      zh: "與新月 hilāl 互映，見證游牧文化如何以月色丈量時間與旅程。",
      en: "Paired with hilāl (crescent moon) in centuries of astronomical and poetic tradition."
    },
    query: "\"badr\" بدر Arabic full moon"
  },
  {
    id: "haneen",
    term: "Ḥanīn",
    script: "حنين",
    pron: "hah-neen",
    origin: { zh: "阿拉伯文", en: "Arabic" },
    tag: "memory",
    meaning: {
      zh: "帶著輕微嘆息的深沉思念與鄉愁——詞根原意甚至接近駝群低鳴或弓弦輕顫的震動聲。",
      en: "Tender, resonant longing—rooted in sounds of low humming, yearning softly for home or lost time."
    },
    note: {
      zh: "常出現於阿拉伯民謠與現代詩作裡，溫柔卻極具感染力。",
      en: "From a root linked to low, aching murmur and deep affection for home."
    },
    query: "\"hanin\" حنين Arabic nostalgia meaning"
  },
  {
    id: "sakina",
    term: "Sakīna",
    script: "سكينة",
    pron: "sah-kee-nah",
    origin: { zh: "阿拉伯文", en: "Arabic" },
    tag: "solitude",
    meaning: {
      zh: "像傍晚靜水或老屋陰涼內院一般，令人心神自然安放、不再慌亂的沉靜安寧。",
      en: "Tranquil stillness—a hushed calm settling over the heart like cool shade after harsh sun."
    },
    note: {
      zh: "與動詞「居住／停泊」（sakana）同根，把安寧寫成「靈魂終於回到家」。",
      en: "Shares its root with sakan (“dwelling”), picturing calm as quiet homecoming."
    },
    query: "\"sakina\" سكينة Arabic etymology"
  },
  {
    id: "karam",
    term: "Karam",
    script: "كرم",
    pron: "kah-rahm",
    origin: { zh: "阿拉伯文", en: "Arabic" },
    tag: "gathering",
    meaning: {
      zh: "遠超禮節的慷慨好客：把家裡最好的位置、最香的茶與最多時間不留餘地地留給客人。",
      en: "Generous hospitality—giving warmth, coffee, and honor freely without counting the cost."
    },
    note: {
      zh: "在阿拉伯語文化裡與尊嚴和詩性緊密相連，也是常見的優美名字。",
      en: "Enduring desert-born ethic framing welcome as sacred generosity."
    },
    query: "\"karam\" كرم Arabic generosity"
  },
  {
    id: "qahwa",
    term: "Qahwa",
    script: "قهوة",
    pron: "kah-wah",
    origin: { zh: "阿拉伯文", en: "Arabic" },
    tag: "gathering",
    meaning: {
      zh: "「咖啡」的古老源頭：在香料豆蔻與銅壺蒸汽間，把邀請與和平倒進每一只無把小杯裡。",
      en: "Arabic coffee steeped lightly with cardamom—poured humbly to open conversation and welcome."
    },
    note: {
      zh: "2015 年阿拉伯咖啡傳統列入聯合國無形文化遺產，英文 coffee 亦由此遠行世界。",
      en: "UNESCO-listed heritage and linguistic ancestor of “coffee” across the globe."
    },
    query: "\"qahwa\" UNESCO Arabic coffee etymology"
  },
  {
    id: "mashrabiya",
    term: "Mashrabīya",
    script: "مشربية",
    pron: "mahsh-rah-bee-yah",
    origin: { zh: "阿拉伯文", en: "Arabic" },
    tag: "light",
    meaning: {
      zh: "精緻木格鏤空雕花窗——擋去沙漠烈日、引進涼風，還在地板上織出隨太陽移動的幾何光影。",
      en: "Carved wooden lattice window filtering blinding glare into breezy shade and shifting lace shadows."
    },
    note: {
      zh: "古建築不靠空調也能讓室內涼爽、同時保有向街外靜觀的隱私美學。",
      en: "Iconic passive-cooling lattice architecture across Cairo, Baghdad, and the Levant."
    },
    query: "\"mashrabiya\" Islamic architecture light"
  },
  {
    id: "riad",
    term: "Riad",
    script: "رياض",
    pron: "ree-yahd",
    origin: { zh: "阿拉伯文", en: "Arabic" },
    tag: "solitude",
    meaning: {
      zh: "摩洛哥老城高牆內藏著的一座四分內院花園：橙樹、噴泉與藍釉磁磚隔開所有街市喧囂。",
      en: "Enclosed Moroccan courtyard garden divided into four calm beds centered on citrus and water."
    },
    note: {
      zh: "詞源來自 rawḍa（「花園／草地」），是建築替沙漠城市留下的安靜呼吸肺葉。",
      en: "From Arabic rawḍa (“meadow/garden”), uniting privacy, shade, and running water."
    },
    query: "\"riad\" Moroccan courtyard etymology"
  },
  {
    id: "noor",
    term: "Nūr",
    script: "نور",
    pron: "noor",
    origin: { zh: "阿拉伯文", en: "Arabic" },
    tag: "light",
    meaning: {
      zh: "柔和、發自內在而不刺眼的清澈光亮，不同於烈日炙烤，像月光或一雙溫柔有神的眼睛。",
      en: "Clear, gentle radiance—luminous calm distinct from harsh glare, shining steadily from within."
    },
    note: {
      zh: "廣泛出現在阿拉伯、波斯、烏爾都詩詞與人名之中。",
      en: "Distinguished poetically from solar blaze (ḍiyāʾ) by calm, reflective clarity."
    },
    query: "\"noor\" نور Arabic light meaning"
  },
  {
    id: "sabr",
    term: "Ṣabr",
    script: "صبر",
    pron: "sah-br",
    origin: { zh: "阿拉伯文", en: "Arabic" },
    tag: "solitude",
    meaning: {
      zh: "不是委屈吞忍，而是在風暴尚未過去時保有從容韌性、等待季節慢慢鬆開的沉著耐心。",
      en: "Steadfast patience—grounded endurance that waits with quiet composure through difficult seasons."
    },
    note: {
      zh: "阿拉伯語與烏爾都詩歌裡常見的內在支柱，教人不必對暫時的黑夜失去信心。",
      en: "Nuanced virtue emphasizing poised resilience rather than passive resignation."
    },
    query: "\"sabr\" صبر Arabic meaning patience"
  },
  {
    id: "diyafa",
    term: "Ḍiyāfa",
    script: "ضيافة",
    pron: "dee-yah-fah",
    origin: { zh: "阿拉伯文", en: "Arabic" },
    tag: "gathering",
    meaning: {
      zh: "「把陌生過路人安頓下來三天而不先盤問」的古老沙漠好客傳統。",
      en: "Traditional hospitality offering weary travelers shade, bread, and rest before asking any questions."
    },
    note: {
      zh: "源於歷史上旅途水源珍貴，形成跨越地域與語言的深厚信任禮節。",
      en: "Historic ethos rooted in desert travel, turning shelter into shared humanity."
    },
    query: "\"diyafa\" Arabic hospitality"
  },
  {
    id: "shawq",
    term: "Shawq",
    script: "شوق",
    pron: "shawk",
    origin: { zh: "阿拉伯文", en: "Arabic" },
    tag: "memory",
    meaning: {
      zh: "像季節想念雨水、遠客想念故土那樣帶著暖意與微顫的深深渴望與牽掛。",
      en: "Warm yearning—a deep, tender pull toward a distant friend, home lane, or long-awaited reunion."
    },
    note: {
      zh: "與詩詞裡的 ḥanīn（思念）相呼應，描寫心被溫柔拉向遠方的方向感。",
      en: "Beloved motif across classical Arabic lyric poetry and folk ballads."
    },
    query: "\"shawq\" شوق Arabic longing"
  },
  {
    id: "rawshan",
    term: "Rawshan",
    script: "روشن",
    pron: "row-shahn",
    origin: { zh: "阿拉伯文・波斯文", en: "Arabic / Persian" },
    tag: "light",
    meaning: {
      zh: "紅海沿岸古城（如吉達）高聳木造凸窗，也指「明亮、澄澈」——把海風與柔光同時接進臥室。",
      en: "Coastal projecting wooden lattice window—and in Persian, “luminous, clear”—welcoming cool sea air."
    },
    note: {
      zh: "見證波斯與阿拉伯沿海建築千年的文化交融。",
      en: "Links Persian roshan (“bright”) with Red Sea timber bay-window architecture."
    },
    query: "\"roshan\" rawshan Jeddah architecture"
  },
  {
    id: "taarof",
    term: "Ta’ārof",
    script: "تعارف",
    pron: "tah-ah-rohf",
    origin: { zh: "波斯文", en: "Persian" },
    tag: "gathering",
    meaning: {
      zh: "波斯極為細膩的謙讓禮儀：來回推辭、替彼此保留體面與尊重，既像一場舞蹈也像溫柔藝術。",
      en: "Elaborate Persian etiquette of humble deference—a polite dance honoring respect and hospitality."
    },
    note: {
      zh: "外人乍看容易困惑，其實核心心意在於「我願先放下自己，把好位置留給你」。",
      en: "Subtle cultural choreography balancing generosity, modesty, and face."
    },
    query: "\"taarof\" Persian etiquette meaning"
  },
  {
    id: "badgir",
    term: "Bādgīr",
    script: "بادگیر",
    pron: "bahd-geer",
    origin: { zh: "波斯文", en: "Persian" },
    tag: "craft",
    meaning: {
      zh: "「捕風塔」——伊朗亞茲德古城高聳屋頂的土磚風塔，不用一度電就能把微風接進地下清涼水池。",
      en: "“Windcatcher”—historic earthen chimney tower capturing high breezes to cool desert rooms silently."
    },
    note: {
      zh: "結合物理智慧與建築詩意，見證千年前人類如何與烈日和平共處。",
      en: "Ancient passive cooling architecture iconic to Yazd and the Persian Gulf."
    },
    query: "\"badgir\" windcatcher Iran architecture"
  },
  {
    id: "chaharbagh",
    term: "Chāhārbāgh",
    script: "چهارباغ",
    pron: "chah-hahr-bahgh",
    origin: { zh: "波斯文", en: "Persian" },
    tag: "nature",
    meaning: {
      zh: "「四重花園」：以兩條交叉水渠將庭園分為四季四方，象徵在乾燥大地裡靜靜展開的一片綠洲秩序。",
      en: "“Four-garden”—symmetrical Persian paradise garden quartered calmly by clear stone water channels."
    },
    note: {
      zh: "這個設計後來遠傳至泰姬瑪哈陵與西班牙阿爾罕布拉宮，成為世界園林經典。",
      en: "Architectural blueprint inspiring the Alhambra and Mughal gardens like the Taj Mahal."
    },
    query: "\"chaharbagh\" Persian garden history"
  },
  {
    id: "shab-e-yalda",
    term: "Shab-e Yaldā",
    script: "شب یلدا",
    pron: "shahb-eh yahl-dah",
    origin: { zh: "波斯文", en: "Persian" },
    tag: "gathering",
    meaning: {
      zh: "波斯冬至長夜：一家人圍著紅寶石石榴、西瓜與熱茶，朗讀哈菲茲詩集一起陪太陽熬過最暗一晚。",
      en: "Winter solstice night—gathering over pomegranates, tea, and Hafez poetry until dawn returns."
    },
    note: {
      zh: "「Yaldā」意為誕生，象徵光明在一年最長黑夜後重新誕生，列為聯合國文化遺產。",
      en: "UNESCO-listed Persian celebration turning winter’s longest night into poetry and warmth."
    },
    query: "\"Shab-e Yalda\" UNESCO Iran"
  },
  {
    id: "nowruz",
    term: "Nowruz",
    script: "نوروز",
    pron: "noh-rooz",
    origin: { zh: "波斯文", en: "Persian" },
    tag: "light",
    meaning: {
      zh: "「新的一日」——春分當日晝夜均分之刻迎接新年，以麥苗、鏡子與蘋果迎接大地甦醒。",
      en: "“New day”—spring equinox new year across Iran and Central Asia celebrating light’s fresh start."
    },
    note: {
      zh: "流傳逾三千年，將日曆與自然春分完全對齊，滿載洗舊迎新的明亮感。",
      en: "Ancient spring-equinox renewal festival spanning Iran, Central Asia, and the Caucasus."
    },
    query: "\"Nowruz\" Persian new year etymology"
  },
  {
    id: "aramesh",
    term: "Ārāmesh",
    script: "آرامش",
    pron: "ah-rah-mesh",
    origin: { zh: "波斯文", en: "Persian" },
    tag: "solitude",
    meaning: {
      zh: "彷彿坐在石榴樹蔭下的小水池旁、聽著輕微水聲而讓所有緊繃退去的沉著平靜。",
      en: "Deep serenity—the unhurried calm of shaded courtyard pools and quiet afternoon air."
    },
    note: {
      zh: "發音柔和舒緩，常與 mehmooni（溫馨聚會）形成動靜平衡。",
      en: "Beloved Persian word evoking restorative peace of mind and place."
    },
    query: "\"aramesh\" آرامش Persian meaning"
  },
  {
    id: "bad-e-saba",
    term: "Bād-e ṣabā",
    script: "باد صبا",
    pron: "bahd-eh sah-bah",
    origin: { zh: "波斯文", en: "Persian" },
    tag: "nature",
    meaning: {
      zh: "「晨間東風」——波斯古典詩歌裡最溫柔的信使，悄悄把遠方花園與愛人的問候吹過窗台。",
      en: "The gentle morning east breeze—poetic messenger carrying distant garden scents across classical verse."
    },
    note: {
      zh: "在魯米與哈菲茲詩篇中常與玫瑰與夜鶯並肩現身。",
      en: "Recurring poetic emblem in Hafez and Rumi representing quiet tenderness and renewal."
    },
    query: "\"bad-e saba\" Hafez Persian breeze"
  },
  {
    id: "mahtab",
    term: "Mahtāb",
    script: "مهتاب",
    pron: "mah-tahb",
    origin: { zh: "波斯文・烏爾都文", en: "Persian / Urdu" },
    tag: "light",
    meaning: {
      zh: "「月亮的光芒」——灑在波斯泥牆與庭院玫瑰上的柔和銀白，涼爽而富有舊故事感。",
      en: "Moonlight—silvery evening wash cooling courtyard brick, water basins, and late poems."
    },
    note: {
      zh: "由 mah（月亮）與 tāb（光輝）合成，音色清澈溫柔。",
      en: "Compound of mah (moon) and tāb (radiance), cherished across Iran and South Asia."
    },
    query: "\"mahtab\" مهتاب Persian moonlight"
  },
  {
    id: "mehr",
    term: "Mehr",
    script: "مهر",
    pron: "mehr",
    origin: { zh: "波斯文", en: "Persian" },
    tag: "warmth",
    meaning: {
      zh: "同時涵蓋「慈愛、溫柔」與「太陽」——波斯人亦以這個字命名金秋十月的初始月份。",
      en: "Unites “kindness/affection” with “sun”—and names the gentle autumn month spanning late September."
    },
    note: {
      zh: "古波斯語 Mithra 延續至今，將光亮與溫厚善意寫進同一個詞。",
      en: "Historic word tying sunlight, warmth, and steadfast friendship together."
    },
    query: "\"mehr\" مهر Persian etymology"
  },
  {
    id: "golab",
    term: "Golāb",
    script: "گلاب",
    pron: "goh-lahb",
    origin: { zh: "波斯文", en: "Persian" },
    tag: "craft",
    meaning: {
      zh: "「玫瑰之水」：每年五月卡尚清晨手工摘下大馬士革玫瑰，以銅釜慢火蒸餾出的透明花露。",
      en: "Rosewater—fragrant dew distilled in copper stills from dawn-picked Damask roses each May."
    },
    note: {
      zh: "既用來迎客灑香，也輕輕點入紅茶、點心與古老儀式之中。",
      en: "Traditional distillation craft celebrating brief May rose harvests across Kashan."
    },
    query: "\"golab\" Kashan rosewater Iran"
  },
  {
    id: "ghazal",
    term: "Ghazal",
    script: "غزل",
    pron: "ghah-zahl",
    origin: { zh: "波斯文・烏爾都文・阿拉伯文", en: "Persian / Urdu / Arabic" },
    tag: "memory",
    meaning: {
      zh: "由一組獨立對句串起的抒情短詩：兩行便能裝下一整份思念、離別與微微發光的幽默。",
      en: "Classic poetic form of linked couplets—each pair standing like a self-contained pearl of longing."
    },
    note: {
      zh: "流傳逾千年，從波斯哈菲茲一路盛開到南亞烏爾都詩會（mushaira）。",
      en: "Enduring lyric form prized in Arabic, Persian, Turkish, and Urdu gatherings."
    },
    query: "\"ghazal\" poetry form history"
  },
  {
    id: "shalom",
    term: "Shalom",
    script: "שלום",
    pron: "shah-lohm",
    origin: { zh: "希伯來文", en: "Hebrew" },
    tag: "warmth",
    meaning: {
      zh: "遠不只「和平／你好」——詞根源自「完整、圓滿」（shalem），祝願身心與關係都安好無缺。",
      en: "More than “peace” or “hello”—rooted in wholeness, harmony, and quiet well-being inside and out."
    },
    note: {
      zh: "與阿拉伯語 salām 同屬閃米特語系古老姊妹詞。",
      en: "Semitic cognate of Arabic salām; derived from shalem (“complete, whole”)."
    },
    query: "\"shalom\" Hebrew etymology wholeness"
  },
  {
    id: "nachas",
    term: "Nachas",
    script: "נחת",
    pron: "nah-khahs",
    origin: { zh: "意第緒語・希伯來文", en: "Yiddish / Hebrew" },
    tag: "warmth",
    meaning: {
      zh: "看見晚輩、朋友或自己守護的小事物安穩成長時，胸口那股不炫耀卻滿溢出來的溫暖欣慰。",
      en: "Quiet, brimming pride and warmth sparked by watching someone you love flourish honestly."
    },
    note: {
      zh: "來自希伯來語「平靜安歇」（nahat），帶著長輩眼角的柔和笑意。",
      en: "Beloved Yiddish expression honoring gentle pride rooted in love, not vanity."
    },
    query: "\"nachas\" Yiddish meaning"
  },
  {
    id: "davka",
    term: "Davka",
    script: "דווקא",
    pron: "dahv-kah",
    origin: { zh: "希伯來文", en: "Hebrew" },
    tag: "gathering",
    meaning: {
      zh: "帶著點可愛倔強的「偏偏就是這樣」：越是下小雨，越想偏偏散步去街角喝那杯熱咖啡。",
      en: "“Precisely because / out of playful contrariness”—doing something cheerfully against expectations."
    },
    note: {
      zh: "日常使用極具個性，把小固執轉化為幽默而有生命力的堅持。",
      en: "Expressive everyday Israeli Hebrew term borrowed historically from Aramaic."
    },
    query: "\"davka\" Hebrew etymology"
  },
  {
    id: "shkiah",
    term: "Shki’a",
    script: "שקיעה",
    pron: "shkee-ah",
    origin: { zh: "希伯來文", en: "Hebrew" },
    tag: "light",
    meaning: {
      zh: "地中海太陽緩慢「沉入」海面的時刻，動詞字義正是溫柔的「下沉／沉澱」，連心也一起安靜下來。",
      en: "Sunset—literally “sinking/settling,” as golden light lowers calmly into the Mediterranean."
    },
    note: {
      zh: "特拉維夫與耶路撒冷傍晚最受人珍視的停頓鐘聲。",
      en: "Rooted in shaka (“to sink or settle softly”), linking light with rest."
    },
    query: "\"shkia\" Hebrew sunset meaning"
  },
  {
    id: "karot",
    term: "Karot",
    script: "կարոտ",
    pron: "kah-roht",
    origin: { zh: "亞美尼亞文", en: "Armenian" },
    tag: "memory",
    meaning: {
      zh: "對遠方山巒、故鄉杏子味與失散舊友的綿長思念，是高加索音樂裡最深沉溫厚的底色。",
      en: "Deep aching nostalgia—longing for familiar mountains, apricot summers, and absent voices."
    },
    note: {
      zh: "常出現於亞美尼亞傳統嘟嘟克笛（duduk）樂曲敘事之中。",
      en: "Heartfelt Armenian twin of saudade and longing across diaspora memory."
    },
    query: "\"karot\" Armenian nostalgia meaning"
  },
  {
    id: "khachkar",
    term: "Khachkar",
    script: "խաչքար",
    pron: "khahch-kahr",
    origin: { zh: "亞美尼亞文", en: "Armenian" },
    tag: "craft",
    meaning: {
      zh: "以粉紅火山凝灰岩手工鏤雕的古老十字石碑，花紋如蕾絲與生命之樹般細膩，靜立於山風中千年。",
      en: "Volcanic tuff memorial stone carved into lacy cross and botanical geometry by hand."
    },
    note: {
      zh: "2010 年列入聯合國無形文化遺產，每一塊石碑都是一件獨立的沉默雕塑。",
      en: "UNESCO-listed Armenian stone-carving heritage unique in texture and grace."
    },
    query: "\"khachkar\" Armenian UNESCO stone"
  },
  {
    id: "duduk",
    term: "Duduk",
    script: "դուդուկ",
    pron: "doo-dook",
    origin: { zh: "亞美尼亞文", en: "Armenian" },
    tag: "memory",
    meaning: {
      zh: "以杏木削製的雙簧古笛，音色低沉溫厚得彷彿人類在黃昏山谷裡輕輕嘆息與低語。",
      en: "Apricot-wood double-reed flute whose velvety timbre sounds almost like quiet human sighing."
    },
    note: {
      zh: "亞美尼亞稱 tsiranapogh（「杏木之號角」），2005 年獲聯合國列為無形文化遺產。",
      en: "UNESCO-listed instrument famed for warm, deeply contemplative sound."
    },
    query: "\"duduk\" Armenian UNESCO apricot wood"
  },
  {
    id: "supra",
    term: "Supra",
    script: "სუფრა",
    pron: "soo-prah",
    origin: { zh: "喬治亞文", en: "Georgian" },
    tag: "gathering",
    meaning: {
      zh: "喬治亞的長桌盛宴：不為炫耀菜色，而由「主持祝酒人」（tamada）以詩意致詞串連起記憶、友情與歌聲。",
      en: "Traditional Georgian feast guided gently by a toastmaster (tamada) turning supper into poetry and song."
    },
    note: {
      zh: "「supra」原指「桌巾」，象徵只要鋪開一塊布、舉起杯子，陌生人就能成為彼此的見證。",
      en: "Literally “tablecloth”; transforms shared meals into warm oral poetry."
    },
    query: "\"supra\" tamada Georgian feast"
  },
  {
    id: "genatsvale",
    term: "Genatsvale",
    script: "გენაცვალე",
    pron: "geh-nahts-vah-leh",
    origin: { zh: "喬治亞文", en: "Georgian" },
    tag: "warmth",
    meaning: {
      zh: "「願我能替你承受一切不便」——喬治亞日常裡最溫柔真誠的愛稱，給朋友、孩子與長輩聽。",
      en: "“Let me take your place in hardship”—deeply tender Georgian term of affection for loved ones."
    },
    note: {
      zh: "字面雖極具戲劇張力，日常卻只是說聲「親愛的／辛苦了」的溫厚問候。",
      en: "Literally expresses willing protection, used lightly and fondly every day."
    },
    query: "\"genatsvale\" Georgian meaning"
  },
  {
    id: "shanti",
    term: "Śānti",
    script: "शान्ति",
    pron: "shahn-tee",
    origin: { zh: "梵文", en: "Sanskrit" },
    tag: "solitude",
    meaning: {
      zh: "不只有外在停戰，更是喧囂退潮後從胸口緩緩生出、連呼吸都變得勻稱透亮的深沉平靜。",
      en: "Deep tranquil peace—quiet harmony settling equally across body, mind, and surrounding air."
    },
    note: {
      zh: "古印度祈禱總連誦三次「Shanti」，分別祝福自身、周遭自然與無法掌控的遠方。",
      en: "Repeated thrice traditionally for peace within oneself, near kin, and the wider world."
    },
    query: "\"shanti\" Sanskrit etymology peace"
  },
  {
    id: "rasa",
    term: "Rasa",
    script: "रस",
    pron: "rah-sah",
    origin: { zh: "梵文", en: "Sanskrit" },
    tag: "craft",
    meaning: {
      zh: "本義是「果汁／汁液／味道」，在古典戲劇與詩學中昇華為「作品滴入觀者心裡的審美餘味」。",
      en: "“Essence” or “sap”—the emotional flavor lingering softly after music, poetry, or a good meal."
    },
    note: {
      zh: "見於古代美學論著《舞論》（Nāṭya Śāstra），列舉九種基本心境韻味（navarasa）。",
      en: "Cornerstone of classical Indian aesthetics linking taste directly to feeling."
    },
    query: "\"rasa\" Sanskrit aesthetics Natyashastra"
  },
  {
    id: "mudita",
    term: "Muditā",
    script: "मुदिता",
    pron: "moo-dee-tah",
    origin: { zh: "梵文・巴利文", en: "Sanskrit / Pali" },
    tag: "warmth",
    meaning: {
      zh: "「隨喜」——不帶嫉妒與比較，單純為別人的好事與快樂從心底湧出的明亮高興。",
      en: "Sympathetic joy—ungrudging delight in another person’s good fortune without envy or comparison."
    },
    note: {
      zh: "與慈（maitrī）、悲（karuṇā）、捨（upekṣā）並列四無量心，與希伯來語 firgun 遙相呼應。",
      en: "Counterpart to envy and twin across cultures of Hebrew firgun."
    },
    query: "\"mudita\" Sanskrit sympathetic joy"
  },
  {
    id: "karuna",
    term: "Karuṇā",
    script: "करुणा",
    pron: "kah-roo-nah",
    origin: { zh: "梵文・巴利文", en: "Sanskrit / Pali" },
    tag: "warmth",
    meaning: {
      zh: "看見他人受苦時不急著講大道理，而是願意陪在旁邊、輕輕伸出一雙手的溫柔慈悲。",
      en: "Gentle compassion—active tenderness responding calmly to another’s ache without judgment."
    },
    note: {
      zh: "強調真正的同理始於傾聽與在場，而非居高臨下的憐憫。",
      en: "Core contemplative ethic across South Asian and East Asian traditions."
    },
    query: "\"karuna\" Sanskrit compassion meaning"
  },
  {
    id: "upeksha",
    term: "Upekṣā",
    script: "उपेक्षा",
    pron: "oo-pehk-shah",
    origin: { zh: "梵文", en: "Sanskrit" },
    tag: "solitude",
    meaning: {
      zh: "「平心靜觀」——不是冷漠不管，而是卸下過度驚慌與執著，像寬闊天空那樣安穩承接晴雨。",
      en: "Equanimity—not indifference, but steady spacious calm watching ups and downs without panic."
    },
    note: {
      zh: "字面含「站在高處平靜觀看」，提醒人保留足夠內在空間才不會被浪淹沒。",
      en: "Literally “looking over evenly,” valued as calm balance amidst change."
    },
    query: "\"upeksha\" Sanskrit equanimity"
  },
  {
    id: "maitri",
    term: "Maitrī",
    script: "मैत्री",
    pron: "my-tree",
    origin: { zh: "梵文", en: "Sanskrit" },
    tag: "warmth",
    meaning: {
      zh: "「慈」——發自內心希望眼前這個人（以及自己）都能安好、輕盈、不必被恐懼追趕。",
      en: "Loving-kindness—quiet, unforced friendliness offered evenly to oneself and strangers alike."
    },
    note: {
      zh: "源自 mitra（「朋友」），提示善意的最高模樣其實就像一位平和老友。",
      en: "From mitra (“friend”); frames benevolence as calm, everyday friendship."
    },
    query: "\"maitri\" Sanskrit etymology friend"
  },
  {
    id: "ananda",
    term: "Ānanda",
    script: "आनन्द",
    pron: "ah-nahn-dah",
    origin: { zh: "梵文", en: "Sanskrit" },
    tag: "light",
    meaning: {
      zh: "不依賴外在獎賞、也沒有亢奮喧鬧，像靜水倒映滿月般純淨圓滿的自在喜悅。",
      en: "Quiet bliss—serene, unshaken gladness resting gently beneath passing news and moods."
    },
    note: {
      zh: "常見於印度哲學與人名之中，比短暫刺激更有持久厚度。",
      en: "Distinct from fleeting pleasure; evokes luminous inner contentment."
    },
    query: "\"ananda\" Sanskrit bliss meaning"
  },
  {
    id: "sandhya",
    term: "Sandhyā",
    script: "सन्ध्या",
    pron: "sahn-dhyah",
    origin: { zh: "梵文・印地文", en: "Sanskrit / Hindi" },
    tag: "light",
    meaning: {
      zh: "晝與夜溫柔接合的「黃昏與黎明」縫隙時刻，古人視之為停下手邊忙事、安靜調整呼吸的鐘點。",
      en: "Twilight’s hinge—“junction” uniting dawn and dusk as sacred pauses between action and rest."
    },
    note: {
      zh: "詞根為 sandhi（「交會／接縫」），也是印度傳統點起小油燈（diya）的時分。",
      en: "Literally “joining,” honoring dawn and dusk as natural thresholds for reflection."
    },
    query: "\"sandhya\" Sanskrit twilight etymology"
  },
  {
    id: "rimjhim",
    term: "Rimjhim",
    script: "रिमझिम",
    pron: "reem-jheem",
    origin: { zh: "印地文・烏爾都文", en: "Hindi / Urdu" },
    tag: "nature",
    meaning: {
      zh: "季風細雨輕輕敲在窗葉與錫鐵屋頂上的節奏，唸出來彷彿就聽見雨滴連綿不斷的輕響。",
      en: "Soft pattering rhythm of monsoon drizzle—an evocative sound word evoking cool balconies and tea."
    },
    note: {
      zh: "南亞詩歌與電影裡最溫柔的擬聲雨詞，常伴隨馬薩拉熱茶與油炸小點。",
      en: "Classic onomatopoeia inseparable from South Asian monsoon nostalgia."
    },
    query: "\"rimjhim\" Hindi Urdu rain meaning"
  },
  {
    id: "sawan",
    term: "Sāwan",
    script: "सावन",
    pron: "sah-wahn",
    origin: { zh: "印地文・烏爾都文", en: "Hindi / Urdu" },
    tag: "nature",
    meaning: {
      zh: "印度曆裡雨季最豐沛的第五個月（約七至八月）：萬物洗成鮮綠，鞦韆掛上榕樹，空氣重回清涼。",
      en: "Lush peak monsoon month when parched hills turn vivid green and swings hang beneath wet banyan trees."
    },
    note: {
      zh: "梵文為 Śrāvaṇa，幾百年來被寫成無數思念與喜悅的雨季民謠。",
      en: "Beloved seasonal anchor of Indian folk songs, swings, and wet earth scents."
    },
    query: "\"sawan\" monsoon month India"
  },
  {
    id: "khushboo",
    term: "Khushbū",
    script: "खुशबू / خوشبو",
    pron: "khoosh-boo",
    origin: { zh: "烏爾都文・印地文・波斯文", en: "Urdu / Hindi / Persian" },
    tag: "nature",
    meaning: {
      zh: "「美好的氣味」——特別常指第一場季風雨砸在焦渴泥土上那一瞬升起的濕潤土香。",
      en: "“Sweet scent”—prized especially for rain-kissed earth, jasmine garlands, and warm spices."
    },
    note: {
      zh: "由波斯語 khush（美好）與 bū（氣息）組成，是南亞感官詞彙裡的柔軟常客。",
      en: "From Persian “good aroma”; deeply tied to monsoon mud, tea, and blossoms."
    },
    query: "\"khushboo\" Urdu Hindi etymology"
  },
  {
    id: "dhoop-chhaon",
    term: "Dhūp-chhāoṅ",
    script: "धूप-छाँव",
    pron: "dhoop chah-ohn",
    origin: { zh: "印地文・烏爾都文", en: "Hindi / Urdu" },
    tag: "light",
    meaning: {
      zh: "「陽光與陰影」——形容陽光穿過雲縫與樹葉在牆面交織移動，也溫柔比喻人生晴雨參半的節奏。",
      en: "“Sun and shade”—shifting patches of glare and coolness echoing life’s natural light-and-shadow rhythm."
    },
    note: {
      zh: "與義大利文 chiaroscuro 及日語木漏れ日一樣，看見了光影必須互相成就的幽默。",
      en: "Everyday idiom balancing warmth and respite both outdoors and in memory."
    },
    query: "\"dhoop chhaon\" Hindi meaning"
  },
  {
    id: "mehfil",
    term: "Mehfil",
    script: "محفل",
    pron: "meh-feel",
    origin: { zh: "烏爾都文・印地文", en: "Urdu / Hindi" },
    tag: "gathering",
    meaning: {
      zh: "夜晚地毯與靠枕上圍坐的小型雅集：詩人朗誦、樂手撥弦，大家輕嘆一聲「Wah!」回應動人詩句。",
      en: "An intimate evening gathering for poetry, classical music, tea, and quiet mutual appreciation."
    },
    note: {
      zh: "源自阿拉伯語語根，保留著讓好音樂與好句子在近距離呼吸的溫柔尺度。",
      en: "Intimate cultural salon bridging South Asian music, ghazal, and hospitality."
    },
    query: "\"mehfil\" Urdu gathering poetry"
  },
  {
    id: "nazakat",
    term: "Nazākat",
    script: "نزاکت",
    pron: "nah-zah-kaht",
    origin: { zh: "烏爾都文・波斯文", en: "Urdu / Persian" },
    tag: "craft",
    meaning: {
      zh: "像手繪細密畫、薄如蟬翼的達卡細棉布或一句留有分寸的溫柔叮嚀那般的纖細雅致。",
      en: "Delicate refinement—poise visible in fine muslin embroidery, soft manners, and careful phrasing."
    },
    note: {
      zh: "見於勒克瑙（Lucknow）等古老文化城市對工藝與談吐的優雅講究。",
      en: "Derived from Persian nāzuk (“tender/delicate”); celebrated across Lucknow heritage."
    },
    query: "\"nazakat\" Urdu delicacy meaning"
  },
  {
    id: "tehzeeb",
    term: "Tehzeeb",
    script: "تہذیب",
    pron: "teh-zeeb",
    origin: { zh: "烏爾都文", en: "Urdu" },
    tag: "gathering",
    meaning: {
      zh: "經過歲月淘洗後落在語氣、傾聽與款待裡的溫潤禮節——讓人相處舒服而不覺拘束。",
      en: "Cultured grace and gentle manners—politeness felt as warmth and respect rather than stiff rules."
    },
    note: {
      zh: "與 nazakat 常並提，描繪南亞老城對尊嚴與優雅相處的珍視。",
      en: "Historic ethic of refined, considerate everyday courtesy across Urdu culture."
    },
    query: "\"tehzeeb\" Urdu etiquette meaning"
  },
  {
    id: "adda",
    term: "Adda",
    script: "আড্ডা",
    pron: "ahd-dah",
    origin: { zh: "孟加拉文", en: "Bengali" },
    tag: "gathering",
    meaning: {
      zh: "加爾各答午後在茶攤與長廊裡沒主題、沒散會時間的長長高談闊論：文學、板球、下雨與人生。",
      en: "Gloriously aimless Bengali conversation—friends lingering for hours over tea, poetry, and jokes."
    },
    note: {
      zh: "與西班牙 tertulia 遙相呼應，被孟加拉人視為滋養靈魂的日常不可或缺。",
      en: "Signature Kolkata institution celebrating ideas, humor, and unhurried belonging."
    },
    query: "\"adda\" Bengali Kolkata culture"
  },
  {
    id: "barsha",
    term: "Barṣā",
    script: "বর্ষা",
    pron: "bohr-shah",
    origin: { zh: "孟加拉文・梵文", en: "Bengali / Sanskrit" },
    tag: "nature",
    meaning: {
      zh: "南亞傳統六季之一「雨季」：烏雲堆滿恆河三角洲，荷花與茉莉盛放，詩歌迎來最感性一季。",
      en: "Monsoon season—one of six classical South Asian seasons celebrating heavy clouds and green renewal."
    },
    note: {
      zh: "泰戈爾曾為 barsha 寫下數十首流傳百年的雨季歌曲。",
      en: "Celebrated deeply in Rabindranath Tagore’s monsoon songs and poetry."
    },
    query: "\"barsha\" Tagore monsoon Bengali"
  },
  {
    id: "viraha",
    term: "Viraha",
    script: "विरह",
    pron: "vee-rah-hah",
    origin: { zh: "梵文・印地文", en: "Sanskrit / Hindi" },
    tag: "memory",
    meaning: {
      zh: "因短暫或長久分離而升起的溫柔思念，古典詩歌認為唯有在距離裡才更看清彼此的分量。",
      en: "Longing born of separation—tender ache honored in classical South Asian love lyrics and ragas."
    },
    note: {
      zh: "與葡萄牙 saudade 相映，常在傍晚拉格（raga）樂曲中緩緩吐露。",
      en: "Core poetic motif in Sanskrit drama, bhakti poetry, and classical ragas."
    },
    query: "\"viraha\" Sanskrit longing poetry"
  },
  {
    id: "raga",
    term: "Rāga",
    script: "राग",
    pron: "rah-gah",
    origin: { zh: "梵文・印地文", en: "Sanskrit / Hindi" },
    tag: "memory",
    meaning: {
      zh: "「為心靈上色之物」：印度古典音樂將特定音階繫於特定時辰與季節，清晨唱晨曲、雨夜奏雨歌。",
      en: "“That which colors the mind”—melodic frameworks tuned specifically to hours of day and seasons."
    },
    note: {
      zh: "如著名雨季拉格 Raga Malhar，傳說奏響時連遠天雲層都微微聚攏。",
      en: "Literally “color/hue”; aligns listening closely with dawn, twilight, and rain."
    },
    query: "\"raga\" Sanskrit etymology time"
  },
  {
    id: "kolam",
    term: "Kōlam",
    script: "கோலம்",
    pron: "koh-lahm",
    origin: { zh: "坦米爾文", en: "Tamil" },
    tag: "craft",
    meaning: {
      zh: "清晨門檻前以米粉徒手繪出的對稱幾何圖案——既迎客祈福，也大方留給路過的螞蟻與小鳥分享。",
      en: "Morning threshold geometry drawn by hand with rice flour—welcoming guests while feeding small ants."
    },
    note: {
      zh: "每天清晨重新畫上、黃昏被腳步溫柔抹去，是最安靜的無常生活藝術。",
      en: "Daily South Indian art honoring impermanence, hospitality, and gentle kinship with nature."
    },
    query: "\"kolam\" Tamil rice flour art"
  },
  {
    id: "sangam",
    term: "Saṅgam",
    script: "சங்கம் / संगम",
    pron: "sahn-gahm",
    origin: { zh: "坦米爾文・梵文", en: "Tamil / Sanskrit" },
    tag: "gathering",
    meaning: {
      zh: "「交會之處」：兩條河流擁抱匯合的點，也是古代詩人聚首交流、留下千年短詩的文學集會。",
      en: "“Confluence”—both the peaceful joining of two rivers and ancient assemblies of wandering poets."
    },
    note: {
      zh: "坦米爾古典「桑甘文學」至今仍以細膩描寫海港、山林與思念五境聞名。",
      en: "Names both sacred river confluences and classical Tamil poetic academies."
    },
    query: "\"sangam\" Tamil poetry etymology"
  },
  {
    id: "jharokha",
    term: "Jharokhā",
    script: "झरोखा",
    pron: "jhah-roh-khah",
    origin: { zh: "印地文・拉賈斯坦語", en: "Hindi / Rajasthani" },
    tag: "light",
    meaning: {
      zh: "印度宮殿與老宅外牆上精緻懸空的石雕凸窗，將沙漠熱風轉為穿堂微風並框出一幅街巷景色。",
      en: "Overhanging carved stone balcony window designed to catch breeze and watch street life quietly."
    },
    note: {
      zh: "見於齋浦爾風之宮（Hawa Mahal），數百扇小窗讓建築本身彷彿會呼吸。",
      en: "Signature cooling architecture of Rajasthan, famously clustered on Jaipur’s Hawa Mahal."
    },
    query: "\"jharokha\" Rajasthan architecture"
  },
  {
    id: "baoli",
    term: "Bāolī",
    script: "बावड़ी",
    pron: "bow-lee",
    origin: { zh: "印地文", en: "Hindi" },
    tag: "craft",
    meaning: {
      zh: "幾何層疊向下延伸數層樓的印度階梯水井，既為乾旱聚落留住珍貴雨水，也成夏日避暑的靜謐涼廳。",
      en: "Stepwell—monumental stone stairs descending gracefully into cool subterranean reservoirs."
    },
    note: {
      zh: "同時結合水利智慧、社區聚會與對稱光影美學。",
      en: "Historic subterranean water architecture prized across Gujarat and Rajasthan."
    },
    query: "\"baoli\" Indian stepwell architecture"
  },
  {
    id: "diya",
    term: "Diyā",
    script: "दीया",
    pron: "dee-yah",
    origin: { zh: "印地文・梵文", en: "Hindi / Sanskrit" },
    tag: "light",
    meaning: {
      zh: "一盞手捏素燒小陶油燈，棉芯在芝麻油或酥油中燃出溫暖橘點，把長夜溫柔點亮。",
      en: "Simple hand-shaped clay oil lamp whose tiny trembling flame softens darkness during quiet dusk."
    },
    note: {
      zh: "從每日常晚燈火到排燈節（Diwali）萬盞微光，承載最樸實的希望。",
      en: "Traditional earthenware lamp symbolizing quiet clarity pushing back night."
    },
    query: "\"diya\" lamp etymology India"
  },
  {
    id: "kullad",
    term: "Kullad",
    script: "कुल्हड़",
    pron: "kool-luhd",
    origin: { zh: "印地文・烏爾都文", en: "Hindi / Urdu" },
    tag: "craft",
    meaning: {
      zh: "印度街頭盛裝滾燙香料奶茶的無釉小陶杯：熱茶遇土散出一縷濕潤泥土香，用後即歸還大地。",
      en: "Un-glazed handleless clay cup lending hot chai an earthy scent before returning softly to soil."
    },
    note: {
      zh: "將雨後泥土的芬芳（petrichor）與冬晨熱茶揉進同一口掌心溫度。",
      en: "Biodegradable earthen cup cherished at dawn railway stations across northern India."
    },
    query: "\"kulhad\" clay tea cup India"
  },
  {
    id: "alap",
    term: "Ālāp",
    script: "आलाप",
    pron: "ah-lahp",
    origin: { zh: "梵文・印地文", en: "Sanskrit / Hindi" },
    tag: "solitude",
    meaning: {
      zh: "印度古典音樂開篇那段沒有節拍鼓點的慢速獨奏，像清晨一個人安靜推開窗、試探今日天氣。",
      en: "Unhurried, unmetered opening of a raga—exploring single notes calmly before rhythm enters."
    },
    note: {
      zh: "教聽者在故事正式起跑前，先學會把耳朵安靜打開。",
      en: "Meditative prelude introducing a raga’s mood gently note by note."
    },
    query: "\"alap\" Indian classical music raga"
  },
  {
    id: "mitti-ki-khushboo",
    term: "Mitti di khushboo",
    script: "मिट्टी दी ख़ुशबू",
    pron: "mee-tee dee khoosh-boo",
    origin: { zh: "旁遮普文・烏爾都文", en: "Punjabi / Urdu" },
    tag: "nature",
    meaning: {
      zh: "「泥土的芬芳」——夏日第一陣甘霖敲開乾裂紅土時撲面而來的熟悉家鄉氣味。",
      en: "“Fragrance of the soil”—the beloved earthy perfume rising when first monsoon drops hit hot ground."
    },
    note: {
      zh: "與英語科學造詞 petrichor 呼應，卻多了幾分土地與童年雨季的親密鄉愁。",
      en: "Poetic everyday counterpart to petrichor across Punjab and South Asia."
    },
    query: "\"mitti ki khushboo\" rain scent"
  },
  {
    id: "haveli",
    term: "Havelī",
    script: "हवेली",
    pron: "hah-veh-lee",
    origin: { zh: "印地文・烏爾都文", en: "Hindi / Urdu" },
    tag: "craft",
    meaning: {
      zh: "擁有層層內院、木門彩繪與雕花涼廊的南亞傳統大宅，把鄰里熱鬧溫柔擋在外牆之外。",
      en: "Traditional courtyard townhouse enclosing cool shaded verandas behind painted timber doorways."
    },
    note: {
      zh: "詞源來自波斯語／阿拉伯語 hawālī（「環繞之地」），像一座微型的安靜庇護所。",
      en: "Classic inward-facing domestic sanctuary of northern India and Pakistan."
    },
    query: "\"haveli\" architecture etymology"
  },
  {
    id: "rangoli",
    term: "Rangolī",
    script: "रंगोली",
    pron: "rahn-goh-lee",
    origin: { zh: "梵文・印地文", en: "Sanskrit / Hindi" },
    tag: "craft",
    meaning: {
      zh: "以彩米、花瓣與天然石粉在玄關地上鋪繪出的季節幾何迎賓畫，帶著「色彩排成行」的詩意。",
      en: "Threshold floor pattern formed from bright petals, colored rice, or sand to welcome light and guests."
    },
    note: {
      zh: "源自梵語 rangavalli（「色彩的藤蔓」），呼應坦米爾 kolam 的短暫與誠懇。",
      en: "From Sanskrit words for “row/creeper of color,” drawn anew each festival morning."
    },
    query: "\"rangoli\" Sanskrit etymology"
  },
  {
    id: "jugalbandi",
    term: "Jugalbandī",
    script: "जुगलबंदी",
    pron: "joo-guhl-bahn-dee",
    origin: { zh: "印地文", en: "Hindi" },
    tag: "gathering",
    meaning: {
      zh: "兩位樂手在台上一來一往、既各自獨奏又彼此傾聽呼應的即興對話，沒有輸贏只有共振。",
      en: "“Entwined twins”—an improvised musical duet where two instruments converse playfully on equal footing."
    },
    note: {
      zh: "完美比喻理想中的合作與對話：保留不同音色，卻共享同一個節奏。",
      en: "Joyful North Indian performance dialogue honoring mutual listening."
    },
    query: "\"jugalbandi\" Indian music meaning"
  },
  {
    id: "shishir",
    term: "Śiśira",
    script: "शिशिर",
    pron: "shee-shee-rah",
    origin: { zh: "梵文", en: "Sanskrit" },
    tag: "nature",
    meaning: {
      zh: "古印度六季裡的「露寒季」（一至二月）：清晨空氣清涼掛露，正是喝熱茶與讀書的好時候。",
      en: "The cool, dewy winter season closing India’s traditional six-season cycle before spring opens."
    },
    note: {
      zh: "印度傳統將一年細分為春、夏、雨、秋、初冬、露寒六季（ṛtu），呼應東亞節氣智慧。",
      en: "Sixth and final season of the classical Hindu calendar (ṛtu)."
    },
    query: "\"shishira\" ritu six seasons India"
  },
  {
    id: "vasanta",
    term: "Vasanta",
    script: "वसन्त",
    pron: "vah-sahn-tah",
    origin: { zh: "梵文・印地文", en: "Sanskrit / Hindi" },
    tag: "light",
    meaning: {
      zh: "芒果樹抽新芽、微風暖意漸濃的明朗之春，亦是古典詩詞裡歌頌花朵與色彩回歸的主角。",
      en: "Radiant spring across South Asia—bright yellow mustard fields, warm gusts, and blooming mango trees."
    },
    note: {
      zh: "詞源與希臘語 ἔαρ、拉丁語 ver 同源，見證印歐語系共享的遠古春日記憶。",
      en: "Ancient Indo-European spring cognate celebrated in poetry and Vasanta Panchami."
    },
    query: "\"vasanta\" Sanskrit spring etymology"
  },
  {
    id: "tiffin",
    term: "Tiffin",
    script: "टिफ़िन",
    pron: "tee-feen",
    origin: { zh: "印度英語", en: "Indian English" },
    tag: "warmth",
    meaning: {
      zh: "裝著熱騰騰家常菜與米飯的疊層不鏽鋼圓餐盒，每天由家人親手備好、送到辦公室或教室裡。",
      en: "Stacked metal lunchbox carrying warm home-cooked meals—quiet daily tether to a family kitchen."
    },
    note: {
      zh: "孟買 dabbawala 便當傳遞網更是百年不失手的城市人情奇蹟。",
      en: "Iconic steel dabba tradition carried daily across India by devoted delivery networks."
    },
    query: "\"tiffin\" dabbawala Mumbai history"
  },
  {
    id: "mithai",
    term: "Miṭhāī",
    script: "मिठाई",
    pron: "mee-tah-ee",
    origin: { zh: "印地文・烏爾都文", en: "Hindi / Urdu" },
    tag: "gathering",
    meaning: {
      zh: "以豆粉、牛奶、小荳蔻與番紅花慢熬的傳統節慶甜食，凡遇好消息一定先遞給鄰居一盒。",
      en: "Handmade cardamom-and-saffron sweets shared generously whenever good news arrives at the door."
    },
    note: {
      zh: "孟買與德里老話說「好消息要先用甜味說出口」（muh meetha karo）。",
      en: "Anchors warm social celebration through saffron, pistachio, and shared trays."
    },
    query: "\"mithai\" muh meetha karo India"
  },
  {
    id: "sandesh",
    term: "Sandeś",
    script: "সন্দেশ",
    pron: "shohn-dehsh",
    origin: { zh: "孟加拉文", en: "Bengali" },
    tag: "warmth",
    meaning: {
      zh: "奇異地同時指「好消息」與「柔軟乳酪小點心」——因為在舊時代，遞上一盤甜點就是帶去好消息。",
      en: "Means both “good news” and a delicate milk sweet—once delivered together to neighbors’ doorsteps."
    },
    note: {
      zh: "孟加拉最富詩意的飲食語源，把言語祝福揉進了掌心點心裡。",
      en: "Memorable dual meaning connecting welcome tidings directly to gentle sweets."
    },
    query: "\"sandesh\" Bengali sweet good news"
  },
  {
    id: "sunder",
    term: "Sundar",
    script: "সুন্দর / सुंदर",
    pron: "soon-dohr",
    origin: { zh: "梵文・印地文・孟加拉文", en: "Sanskrit / Hindi / Bengali" },
    tag: "light",
    meaning: {
      zh: "不只是外貌漂亮，更是協調、清澈、讓人心裡安靜舒暢的溫柔之美。",
      en: "Quiet, harmonious beauty—grace felt cleanly in simple gestures, voices, light, and song."
    },
    note: {
      zh: "流傳於整個南亞次大陸的日常詩詞，音節輕柔圓潤。",
      en: "Beloved pan-South Asian word honoring both outward elegance and kind spirit."
    },
    query: "\"sundar\" Sanskrit Hindi beauty"
  },
  {
    id: "tarang",
    term: "Taraṅg",
    script: "तरंग",
    pron: "tah-rahng",
    origin: { zh: "梵文・印地文", en: "Sanskrit / Hindi" },
    tag: "nature",
    meaning: {
      zh: "水面上緩緩推開的漣漪，也用來形容突然掠過心頭的一陣輕微旋律、靈感或情緒波動。",
      en: "A soft wave or ripple—describing moving river water and gentle stirring inside a quiet heart."
    },
    note: {
      zh: "像丟一顆小石子入湖，看不見終點卻安靜牽動了整片水面。",
      en: "Used poetically for ripples, sound waves, and subtle shifts of mood."
    },
    query: "\"tarang\" Sanskrit wave meaning"
  },
  {
    id: "neel",
    term: "Nīl",
    script: "नील",
    pron: "neel",
    origin: { zh: "梵文・印地文", en: "Sanskrit / Hindi" },
    tag: "light",
    meaning: {
      zh: "深邃沉靜的天然靛藍——也是藍寶石、雨季烏雲與古印度靛藍染缸的共同名字。",
      en: "Deep natural indigo—coloring ancient dye vats, monsoon horizons, and quiet evening skies."
    },
    note: {
      zh: "英文「indigo」（印度之藍）見證了這種溫潤藍色千年的貿易旅行。",
      en: "Classic pigment root linking indigo craft, sky hues, and ancient botanical dyes."
    },
    query: "\"neel\" indigo Sanskrit etymology"
  },
  {
    id: "chinar",
    term: "Chinār",
    script: "چنار",
    pron: "chee-nahr",
    origin: { zh: "波斯文・喀什米爾語", en: "Persian / Kashmiri" },
    tag: "memory",
    meaning: {
      zh: "喀什米爾山谷百年高聳的東方梧桐樹，秋末葉片燒成深紅與琥珀，靜靜見證數代人散步。",
      en: "Stately oriental plane tree of Kashmir whose vast autumn canopy glows copper across valleys."
    },
    note: {
      zh: "當地詩人常說只有看見紅葉的 chinar，才算真正聽懂秋天在山谷裡的嘆息。",
      en: "Cultural emblem of Kashmir cherished for deep summer shade and blazing autumn color."
    },
    query: "\"chinar\" Kashmir autumn tree"
  },
  {
    id: "baraka",
    term: "Baraka",
    script: "بركة",
    pron: "bah-rah-kah",
    origin: { zh: "阿拉伯文", en: "Arabic" },
    tag: "warmth",
    meaning: {
      zh: "隱藏在一頓粗茶淡飯、一間安靜老屋或一場順風之旅裡的「微小祝福與餘裕」。",
      en: "Quiet blessing—an intangible grace that makes modest meals, hours, or kindnesses stretch further."
    },
    note: {
      zh: "從北非到中亞皆熟悉這個溫厚詞彙，提醒豐足不總來自數量多寡。",
      en: "Widely treasured word recognizing subtle abundance inside humble gifts."
    },
    query: "\"baraka\" Arabic blessing meaning"
  },
  {
    id: "ashna",
    term: "Āshnā",
    script: "آشنا",
    pron: "ahsh-nah",
    origin: { zh: "波斯文・烏爾都文", en: "Persian / Urdu" },
    tag: "gathering",
    meaning: {
      zh: "「熟悉的、一見如故的」——不像剛認識的生客，反而像某條散過步的老巷那樣令人安心。",
      en: "Warmly familiar—an acquaintance, lane, or tune that feels quietly known from the very first moment."
    },
    note: {
      zh: "源自波斯語「熟識／知音」，在烏爾都詩詞裡尤其迷人。",
      en: "Conveys gentle recognition and comfort without stiff formality."
    },
    query: "\"ashna\" Persian Urdu familiar"
  },
  {
    id: "chaikhana",
    term: "Chaikhāna",
    script: "چایخانه",
    pron: "chye-khah-nah",
    origin: { zh: "波斯文・烏爾都文・中亞", en: "Persian / Central Asian" },
    tag: "gathering",
    meaning: {
      zh: "「茶屋」——絲路城鎮與山谷裡鋪滿編織毛毯的露天茶榻，旅人卸下塵土共享一壺綠茶與故事。",
      en: "Traditional Silk Road teahouse—carpeted wooden platforms where travelers linger over green tea and fruit."
    },
    note: {
      zh: "從伊朗一路延伸至烏茲別克與新疆，見證茶香如何織起歐亞大陸的款待記憶。",
      en: "Historic social sanctuary lining Silk Road bazaars from Iran to Samarkand."
    },
    query: "\"chaikhana\" Silk Road teahouse"
  },
  {
    id: "gloaming",
    term: "Gloaming",
    script: "",
    pron: "gloh-ming",
    origin: { zh: "蘇格蘭語・英文", en: "Scots / English" },
    tag: "light",
    meaning: {
      zh: "蘇格蘭詩人偏愛的柔和黃昏微暗，太陽落山後草坡與遠水仍留住一層薄灰藍餘光。",
      en: "Soft twilight—the hushed indigo half-hour settling across northern hills after sunset."
    },
    note: {
      zh: "源自古英語 glōm（微暗／薄暮），比 dusk 多了幾分民謠與霧氣的纏綿。",
      en: "From Old English glōm; preserved warmly in Scots ballads and northern verse."
    },
    query: "\"gloaming\" Scots etymology twilight"
  },
  {
    id: "crepuscular",
    term: "Crepuscular",
    script: "",
    pron: "kri-puhs-kyoo-lur",
    origin: { zh: "英文", en: "English" },
    tag: "light",
    meaning: {
      zh: "屬於黎明或黃昏微光時刻的——既指那道穿雲斜射的耶穌光，也指只在暮色裡現身的生靈。",
      en: "Of twilight—evoking slanted sunbeams pouring through clouds and creatures waking gently at dusk."
    },
    note: {
      zh: "源自拉丁語 crepusculum；「crepuscular rays」專指雲隙透出的扇形光束。",
      en: "From Latin crepusculum; famously names the dramatic slanted rays of dusk."
    },
    query: "\"crepuscular\" etymology rays"
  },
  {
    id: "belt-of-venus",
    term: "Belt of Venus",
    script: "",
    pron: "behlt uhv vee-nuhs",
    origin: { zh: "英文（天文氣象）", en: "English" },
    tag: "light",
    meaning: {
      zh: "日落或日出時，背對太陽那側地平線上悄悄浮起的柔和玫瑰粉光帶，底下壓著一抹地球自身的藍灰影子。",
      en: "The faint rose-pink atmospheric arc glowing opposite the rising or setting sun above Earth’s dark shadow."
    },
    note: {
      zh: "19 世紀起常見於歐洲天文散文，無須望遠鏡，只需傍晚回頭看一眼東方就能遇見。",
      en: "Visible effortlessly at clear dusk or dawn when facing away from the sun."
    },
    query: "\"Belt of Venus\" atmospheric phenomenon"
  },
  {
    id: "afterglow",
    term: "Afterglow",
    script: "",
    pron: "af-tur-gloh",
    origin: { zh: "英文", en: "English" },
    tag: "light",
    meaning: {
      zh: "太陽已徹底沉入山後，高空雲層卻仍溫柔燃燒著橘粉光暈——也指美好相聚散場後的淡淡暖意。",
      en: "Luminous warmth held high in clouds after sunset—and metaphorically, the quiet calm left by joyful hours."
    },
    note: {
      zh: "19 世紀中葉進入英文日常，同時描寫天空餘霞與心情餘韻。",
      en: "First attested in mid-1800s English for both alpine twilight and lingering warmth."
    },
    query: "\"afterglow\" English etymology"
  },
  {
    id: "noctilucent",
    term: "Noctilucent",
    script: "",
    pron: "nahk-ti-loo-suhnt",
    origin: { zh: "英文（氣象）", en: "English" },
    tag: "light",
    meaning: {
      zh: "「夜裡微微發光的」——夏夜極高空處在陽光斜照下閃著珍珠銀藍的稀有薄雲，像浮在黑天鵝絨上的波浪。",
      en: "“Night-shining”—rare high-altitude ice clouds glowing electric silver-blue deep after sunset."
    },
    note: {
      zh: "由拉丁語 nox（夜）與 lucere（發光）組成，常現身於高緯度夏季子夜。",
      en: "Literally “night-shining,” formed ~80 km aloft at the very edge of space."
    },
    query: "\"noctilucent clouds\" etymology"
  },
  {
    id: "parhelion",
    term: "Parhelion",
    script: "",
    pron: "pahr-hee-lee-uhn",
    origin: { zh: "英文（光學）", en: "English" },
    tag: "light",
    meaning: {
      zh: "「幻日」（sundog）：嚴寒晴天裡冰晶折射陽光，在太陽左右兩側映出兩顆柔和發光的小彩虹太陽。",
      en: "A “sundog”—bright iridescent twins flanking a low winter sun refracted softly through ice crystals."
    },
    note: {
      zh: "源自古希臘語 para（旁邊）與 hēlios（太陽），像天空安靜戴上的兩枚亮耳環。",
      en: "From Greek para (“beside”) + hēlios (“sun”), seen on crisp frosty mornings."
    },
    query: "\"parhelion\" sundog etymology"
  },
  {
    id: "virga",
    term: "Virga",
    script: "",
    pron: "vur-guh",
    origin: { zh: "英文（氣象）", en: "English" },
    tag: "nature",
    meaning: {
      zh: "在空中優雅垂落成薄紗條紋、卻在觸碰地面之前就被乾燥暖空氣悄悄蒸發的「空中小雨」。",
      en: "Wispy curtains of rain trailing downward from clouds that evaporate gently before reaching ground."
    },
    note: {
      zh: "源自拉丁語 virga（「細枝／嫩條」），常見於黃昏沙漠與高原遠景。",
      en: "From Latin virga (“twig/streak”); paints surreal trailing ribbons beneath dusk clouds."
    },
    query: "\"virga\" rain streak etymology"
  },
  {
    id: "iridescence",
    term: "Iridescence",
    script: "",
    pron: "ir-i-dehs-uhns",
    origin: { zh: "英文", en: "English" },
    tag: "light",
    meaning: {
      zh: "隨視角輕輕轉動而變幻出藍綠與紫金的虹彩——存在於肥皂泡、貝殼內壁與雨後油亮路面。",
      en: "Shifting pearl-and-opal sheen changing color softly across soap bubbles, nacre, or wet feathers."
    },
    note: {
      zh: "源自希臘彩虹女神 Iris，把短暫而脆弱的變色收進優雅的音節裡。",
      en: "Named after Iris, Greek goddess of the rainbow."
    },
    query: "\"iridescence\" Iris etymology"
  },
  {
    id: "opalescence",
    term: "Opalescence",
    script: "",
    pron: "oh-puh-lehs-uhns",
    origin: { zh: "英文", en: "English" },
    tag: "light",
    meaning: {
      zh: "像乳白蛋白石或清晨海霧裡透出的一層柔和奶色微暈，不刺眼卻暗暗流動。",
      en: "Milky, soft-lit sheen like fire opal or cool sea haze scattering pale hues quietly."
    },
    note: {
      zh: "比炫目閃爍更溫柔，常用來形容冬日薄雲與手工玻璃杯緣。",
      en: "Derived from opal (via Sanskrit upala, “precious stone”)."
    },
    query: "\"opalescence\" opal etymology"
  },
  {
    id: "vespertine",
    term: "Vespertine",
    script: "",
    pron: "vehs-pur-tyne",
    origin: { zh: "英文", en: "English" },
    tag: "light",
    meaning: {
      zh: "專屬於黃昏、傍晚鐘聲與夜花開放的——像許多只在天黑時才吐香的白花一樣安靜。",
      en: "Belonging to evening—opening or stirring softly at dusk, like night-scented blossoms."
    },
    note: {
      zh: "源自拉丁語 vesper（晚星／傍晚），與清晨的 matutinal 優雅成對。",
      en: "From Latin vesper (“evening star”); poetic twin to matutinal."
    },
    query: "\"vespertine\" etymology Latin vesper"
  },
  {
    id: "matutinal",
    term: "Matutinal",
    script: "",
    pron: "muh-too-ti-nuhl",
    origin: { zh: "英文", en: "English" },
    tag: "light",
    meaning: {
      zh: "只屬於破曉清晨的清脆與安靜，如帶著露珠的玫瑰與還沒擠滿行人的第一班電車。",
      en: "Of early morning—cool, crisp hours when dew stays untouched and streets belong to birds."
    },
    note: {
      zh: "源自拉丁語 Matuta（晨曦女神），比日常語 morning 多了份古典寧靜。",
      en: "Poetic twin to vespertine, naming dawn’s fleeting clarity."
    },
    query: "\"matutinal\" etymology dawn"
  },
  {
    id: "verdure",
    term: "Verdure",
    script: "",
    pron: "vur-jur",
    origin: { zh: "英文", en: "English" },
    tag: "nature",
    meaning: {
      zh: "初夏雨後那片厚實、新鮮、簡直要滴出綠汁的茂密青翠草木色。",
      en: "Lush, rain-fresh greenness clothing wooded hillsides and mossy meadows in early summer."
    },
    note: {
      zh: "經古法語 verd（綠）借入，常帶著清涼森林空氣的嗅覺聯想。",
      en: "From Old French verd (“green”); evokes deep leaf-shade after spring rain."
    },
    query: "\"verdure\" etymology green"
  },
  {
    id: "sough",
    term: "Sough",
    script: "",
    pron: "sow / suhf",
    origin: { zh: "英文・蘇格蘭語", en: "English / Scots" },
    tag: "nature",
    meaning: {
      zh: "風穿過高聳松林或枯葦叢時發出宛如低聲嘆息與遠海潮汐的柔和沙沙聲。",
      en: "A low, soft sighing or rushing sound made by wind moving through pines, reeds, or tall grass."
    },
    note: {
      zh: "唸作像風滑過樹梢的輕吐息，源自古英語 swōgan（「嗡鳴／低吟」）。",
      en: "Onomatopoeic Old English survival capturing gentle woodland wind."
    },
    query: "\"sough\" etymology wind sound"
  },
  {
    id: "susurrus",
    term: "Susurrus",
    script: "",
    pron: "soo-sur-uhs",
    origin: { zh: "英文（拉丁語源）", en: "English" },
    tag: "solitude",
    meaning: {
      zh: "耳邊細微而連續的低語與沙沙聲：翻書頁、夏夜風拂紗簾、人群在圖書館裡的輕聲息。",
      en: "A hushed whispering murmur—rustling leaves, turning pages, or quiet silk drifting in a room."
    },
    note: {
      zh: "直接借自拉丁語擬聲詞 susurrus（「低語」），連續三個 s 音本身就像風。",
      en: "Borrowed verbatim from Latin; its soft sibilants mimic the murmur itself."
    },
    query: "\"susurrus\" Latin etymology"
  },
  {
    id: "murmuration",
    term: "Murmuration",
    script: "",
    pron: "mur-mur-ay-shuhn",
    origin: { zh: "英文", en: "English" },
    tag: "nature",
    meaning: {
      zh: "傍晚黃昏時成千上萬隻椋鳥突然在灰粉天空合為一體，像流動的墨水雲般翻湧旋轉。",
      en: "A vast flock of starlings wheeling silently as one living cloud of dusk ink across winter skies."
    },
    note: {
      zh: "原指低語聲群，後來詩意描繪這場無須指揮、只靠鄰鳥感應的空中奇蹟。",
      en: "Describes both soft murmuring and the hypnotic aerial dance of starlings at dusk."
    },
    query: "\"murmuration\" starlings etymology"
  },
  {
    id: "hoarfrost",
    term: "Hoarfrost",
    script: "",
    pron: "hohr-frawst",
    origin: { zh: "英文", en: "English" },
    tag: "light",
    meaning: {
      zh: "寒夜水氣在枯枝、鐵門與長草尖凝成的銀白結晶絨毛，古英語字面意思是「白髮般斑白的霜」。",
      en: "Feathery white ice crystals frosting twigs overnight—from Old English hār (“aged, grey-white”)."
    },
    note: {
      zh: "詩意地把冬天草木想像成一夜之間長滿柔和銀絲。",
      en: "Old English hār (“grey-white, hoary”) preserves its quiet winter metaphor."
    },
    query: "\"hoarfrost\" etymology Old English"
  },
  {
    id: "gossamer",
    term: "Gossamer",
    script: "",
    pron: "gah-suh-mur",
    origin: { zh: "英文", en: "English" },
    tag: "light",
    meaning: {
      zh: "秋陽下細得幾乎看不見、飄浮在草尖間閃爍銀光的蜘蛛絲，也指輕如薄霧的絲紗。",
      en: "Delicate floating spider-silk glistening in autumn sun—said poetically to be “goose summer” film."
    },
    note: {
      zh: "源自中古英語 gosesomer（鵝之夏，聖馬丁節吃鵝的初秋晴日），畫面極致輕盈。",
      en: "Likely from “goose summer,” honoring crisp mild November days of gleaming silk."
    },
    query: "\"gossamer\" goose summer etymology"
  },
  {
    id: "spindrift",
    term: "Spindrift",
    script: "",
    pron: "spin-drift",
    origin: { zh: "蘇格蘭語・英文", en: "Scots / English" },
    tag: "nature",
    meaning: {
      zh: "大風自海浪尖端掀起來、水平飛散在空中帶著鹹味的細碎白浪沫。",
      en: "Fine salt spray blown horizontally off restless sea crests by brisk coastal winds."
    },
    note: {
      zh: "源自蘇格蘭語 speen（快速掃過）與 drift（飄散），留住海邊濕潤狂放的呼吸。",
      en: "Maritime Scots coinage vividly sketching ocean spray lifted clean into air."
    },
    query: "\"spindrift\" Scots sea spray etymology"
  },
  {
    id: "neap",
    term: "Neap tide",
    script: "",
    pron: "neep tyde",
    origin: { zh: "英文", en: "English" },
    tag: "nature",
    meaning: {
      zh: "上下弦月時分，海潮高低差縮小到最溫柔、海面起伏最安靜的小潮時節。",
      en: "The gentle tide of quarter-moon weeks when high and low water rest closest together in calm."
    },
    note: {
      zh: "源自古英語 nēp（「稀少／淺緩」），與大潮 spring tide 構成海岸的雙節拍。",
      en: "Old English tidal word evoking restrained, quiet ocean breathing."
    },
    query: "\"neap tide\" etymology Old English"
  },
  {
    id: "slackwater",
    term: "Slack water",
    script: "",
    pron: "slak wah-tur",
    origin: { zh: "英文", en: "English" },
    tag: "solitude",
    meaning: {
      zh: "漲潮與退潮剛剛好互換方向前，整條河口或海灣完全停滯靜止的那十幾分鐘。",
      en: "The brief breathless lull between rising and ebbing tide when harbor currents pause completely."
    },
    note: {
      zh: "航行者熟悉的神秘停頓，也溫柔提醒人生在兩段轉折間總有短暫緩衝。",
      en: "Coastal term capturing the quiet hinge before water reverses direction."
    },
    query: "\"slack water\" tide meaning"
  },
  {
    id: "glade",
    term: "Glade",
    script: "",
    pron: "glayd",
    origin: { zh: "英文", en: "English" },
    tag: "light",
    meaning: {
      zh: "密林中忽然敞開的一小塊明亮草坡，陽光直直灑在野花與青苔上，像森林的客廳。",
      en: "An open grassy space tucked inside dense woods where uninterrupted daylight rests softly."
    },
    note: {
      zh: "詞源可能與古英語「明亮／滑亮」有關，與法語 clairière 共享同一片林間天窗。",
      en: "Linked to ancient words for brightness and clear opening in deep woodland."
    },
    query: "\"glade\" etymology woodland light"
  },
  {
    id: "dingle",
    term: "Dingle",
    script: "",
    pron: "ding-guhl",
    origin: { zh: "英文", en: "English" },
    tag: "nature",
    meaning: {
      zh: "被濃密樹木與蕨葉溫柔抱住的幽深小山谷，谷底常有一條只聽得見水聲的小溪。",
      en: "A deep, shaded wooded hollow cradling ferns, mossy banks, and a quiet hidden stream."
    },
    note: {
      zh: "發音圓潤可愛，常出現在英格蘭田園詩與童話森林地圖裡。",
      en: "Traditional English landscape word suggesting sheltered green seclusion."
    },
    query: "\"dingle\" English valley etymology"
  },
  {
    id: "tarn",
    term: "Tarn",
    script: "",
    pron: "tahrn",
    origin: { zh: "英文（古北歐語源）", en: "Northern English" },
    tag: "solitude",
    meaning: {
      zh: "冰河時代在高山岩盆裡悄悄留下的小巧山湖，像一滴靜靜映著雲霧的藍綠色淚珠。",
      en: "A small, high mountain lake tucked inside a rock basin—often dark, still, and sky-bright."
    },
    note: {
      zh: "源自古北歐語 tjörn（「眼淚／小池」），在英格蘭湖區至今仍廣泛使用。",
      en: "From Old Norse tjörn; iconic across the English Lake District."
    },
    query: "\"tarn\" Old Norse etymology lake"
  },
  {
    id: "beck",
    term: "Beck",
    script: "",
    pron: "behk",
    origin: { zh: "英文（北英格蘭）", en: "Northern English" },
    tag: "nature",
    meaning: {
      zh: "蜿蜒流過鵝卵石與青苔羊腸道的清澈小山溪，名字帶著北歐祖先留下的俐落清脆。",
      en: "A brisk, clear little stream tumbling over mossy stones across northern English hills."
    },
    note: {
      zh: "源自古北歐語 bekkr，與德文 Bach 同源，一唸就像水流過淺灘。",
      en: "Sibling to German Bach and Old Norse bekkr across northern fells."
    },
    query: "\"beck\" stream etymology Norse"
  },
  {
    id: "rill",
    term: "Rill",
    script: "",
    pron: "ril",
    origin: { zh: "英文", en: "English" },
    tag: "nature",
    meaning: {
      zh: "比小溪更纖細、只有指頭寬卻仍閃著微光蜿蜒前行的細小泉線。",
      en: "A tiny, thread-thin streamlet trickling quietly through mossy stones and damp grass."
    },
    note: {
      zh: "音色輕巧，英國詩人常用來描繪春天融雪剛生出的最初水脈。",
      en: "Delicate hydrological word shared with poetic images of spring thaw."
    },
    query: "\"rill\" etymology small stream"
  },
  {
    id: "estuary",
    term: "Estuary",
    script: "",
    pron: "ehs-choo-er-ee",
    origin: { zh: "英文", en: "English" },
    tag: "wander",
    meaning: {
      zh: "「河海相擁之處」：淡水河與鹹潮海浪交會混合，每天隨潮汐變換形狀的寬廣水口。",
      en: "The wide tidal mouth where river freshwater mingles calmly with rising ocean salt."
    },
    note: {
      zh: "源自拉丁語 aestus（「翻湧／潮汐」），是候鳥與晚霞最愛的過渡風景。",
      en: "From Latin aestus (“tide”); rich liminal habitat between land and sea."
    },
    query: "\"estuary\" Latin etymology tide"
  },
  {
    id: "promontory",
    term: "Promontory",
    script: "",
    pron: "prah-muhn-toh-ree",
    origin: { zh: "英文", en: "English" },
    tag: "wander",
    meaning: {
      zh: "勇敢向前伸進深海的高聳岬角，站在風裡感覺左右兩側都是無限展開的藍色。",
      en: "A bold headland reaching cleanly into open sea—high enough to catch wind from three sides."
    },
    note: {
      zh: "多恩（John Donne）名句「No man is an island… a piece of the main, a promontory」令其永存詩史。",
      en: "Immortalized in John Donne’s Meditation XVII celebrating shared human belonging."
    },
    query: "\"promontory\" John Donne etymology"
  },
  {
    id: "cove",
    term: "Cove",
    script: "",
    pron: "kohv",
    origin: { zh: "英文", en: "English" },
    tag: "solitude",
    meaning: {
      zh: "被兩側溫柔岩石環抱的小小避風海灣，外頭再大的浪進到這裡也自然放輕了腳步。",
      en: "A sheltered pocket bay curved gently inside coastal rock where surf softens to lapping calm."
    },
    note: {
      zh: "源自古英語 cofa（「小室／庇護處」），把海岸寫成一間天然客廳。",
      en: "From Old English cofa (“chamber/shelter”), evoking safe maritime refuge."
    },
    query: "\"cove\" Old English etymology"
  },
  {
    id: "heath",
    term: "Heath",
    script: "",
    pron: "heeth",
    origin: { zh: "英文", en: "English" },
    tag: "nature",
    meaning: {
      zh: "種滿石楠花與低矮灌木的遼闊開闊荒原，秋初會被微紫色的石楠染成柔和絨毯。",
      en: "Open wildland blanketed with purple heather and brisk breeze beneath wide northern skies."
    },
    note: {
      zh: "從《咆哮山莊》到莎士比亞，石楠荒原總是帶著寂寥而自由的氣質。",
      en: "From Old English hǣþ; quintessential expanse of windswept British literature."
    },
    query: "\"heath\" heather English landscape"
  },
  {
    id: "bower",
    term: "Bower",
    script: "",
    pron: "bow-ur",
    origin: { zh: "英文", en: "English" },
    tag: "warmth",
    meaning: {
      zh: "藤蔓、金銀花與樹枝自然交織垂落的綠色涼亭或私密小角落，適合讀書與午憩。",
      en: "A leafy, shaded recess formed naturally by overarching boughs and climbing vines."
    },
    note: {
      zh: "古英語 būr 原意正是「居所／小房」，見證人類最早的家屋就是一片遮蔭。",
      en: "From Old English būr (“dwelling”); evokes verdant, fragrant calm."
    },
    query: "\"bower\" Old English etymology"
  },
  {
    id: "inglenook",
    term: "Inglenook",
    script: "",
    pron: "ing-guhl-nook",
    origin: { zh: "蘇格蘭語・英文", en: "Scots / English" },
    tag: "warmth",
    meaning: {
      zh: "古老壁爐左右兩側刻意留出的矮長凳凹角，冬夜縮進去被磚牆與橘紅爐火溫柔夾抱。",
      en: "A recessed bench seat tucked right beside an open hearth—coziest pocket in an old cottage."
    },
    note: {
      zh: "由蘇格蘭語 ingle（爐火）與 nook（角落）合成，光是發音就帶著烤麵包與木柴味。",
      en: "Compound of Scots ingle (“fire”) and nook (“corner”); prized in Arts & Crafts homes."
    },
    query: "\"inglenook\" Scots etymology fireplace"
  },
  {
    id: "hearth",
    term: "Hearth",
    script: "",
    pron: "hahrth",
    origin: { zh: "英文", en: "English" },
    tag: "warmth",
    meaning: {
      zh: "不只是壁爐石板，在古英語裡更是整個家的溫度與中心——只要這裡還有炭火，家就在。",
      en: "The brick or stone floor beneath a home fire—timeless emblem of shelter, warmth, and belonging."
    },
    note: {
      zh: "英文 heart（心）與 hearth（火爐）雖然來源不同，卻在視覺與情感裡奇異地貼近。",
      en: "Ancient symbol of domestic welcome spanning cottages and grand halls alike."
    },
    query: "\"hearth\" Old English etymology"
  },
  {
    id: "ember",
    term: "Ember",
    script: "",
    pron: "ehm-bur",
    origin: { zh: "英文", en: "English" },
    tag: "warmth",
    meaning: {
      zh: "火焰退去後仍深藏橘紅微光的滾燙餘炭，不張揚卻安靜守護著整晚最後一層暖意。",
      en: "A quietly glowing coal left after loud flames subside—still holding steady heat in silence."
    },
    note: {
      zh: "源自古英語 ǣmyrge，常溫柔比喻尚未完全熄滅的希望、記憶或友情。",
      en: "Old English fire word cherished equally for late-night camps and quiet devotion."
    },
    query: "\"ember\" Old English etymology"
  },
  {
    id: "cloister",
    term: "Cloister",
    script: "",
    pron: "kloy-stur",
    origin: { zh: "英文", en: "English" },
    tag: "solitude",
    meaning: {
      zh: "圍繞靜謐草坪與水井的四方有頂石拱長廊，走在陰影裡腳步會不自覺放輕。",
      en: "Covered stone arcade wrapping a silent inner garden—designed for pacing gently in shade and thought."
    },
    note: {
      zh: "源自拉丁語 claustrum（「圍起之所」），把喧鬧世界留在石拱之外。",
      en: "From Latin claustrum (“enclosed place”); classic sanctuary of contemplation."
    },
    query: "\"cloister\" Latin etymology architecture"
  },
  {
    id: "alcove",
    term: "Alcove",
    script: "",
    pron: "al-kohv",
    origin: { zh: "英文（阿拉伯語源）", en: "English" },
    tag: "solitude",
    meaning: {
      zh: "厚牆裡特意凹進一塊的小小閱讀窗台或書架窩位，讓人不用關門也能擁有自己的島嶼。",
      en: "A snug recessed pocket set cleanly into a wall—just wide enough for a cushion, lamp, and book."
    },
    note: {
      zh: "經西班牙語 alcoba 來自阿拉伯語 al-qubba（「小圓頂／內室」）。",
      en: "From Arabic al-qubba via Spanish alcoba; beloved human-scaled retreat."
    },
    query: "\"alcove\" Arabic etymology"
  },
  {
    id: "clerestory",
    term: "Clerestory",
    script: "",
    pron: "kleer-stoh-ree",
    origin: { zh: "英文（建築）", en: "English" },
    tag: "light",
    meaning: {
      zh: "建築高處靠近屋頂開出的一排「高窗」，不讓人看見外頭車流，只溫柔將天光與雲影放進天花板。",
      en: "High row of upper windows set above eye level, washing quiet interiors with sky light alone."
    },
    note: {
      zh: "古義「清朗之層」（clear story），在古羅馬巴西利卡與當代圖書館皆極具靈性。",
      en: "Historically “clear storey,” raising daylight softly above interior noise."
    },
    query: "\"clerestory\" architecture etymology"
  },
  {
    id: "oculus",
    term: "Oculus",
    script: "",
    pron: "ah-kyoo-luhs",
    origin: { zh: "英文（拉丁語建築）", en: "English / Latin" },
    tag: "light",
    meaning: {
      zh: "圓頂中央那一口對天空敞開的「眼睛」：陽光、雨絲與雲朵都循著它緩緩在石地上畫時鐘。",
      en: "“Eye”—a circular skylight crowning a dome, tracking sunlight quietly like an indoor sundial."
    },
    note: {
      zh: "最經典的例子是羅馬萬神殿（Pantheon）直徑近九米的無玻璃露天圓孔。",
      en: "From Latin oculus (“eye”); immortalized in the Pantheon’s sweeping beam of sun."
    },
    query: "\"oculus\" Pantheon Latin architecture"
  },
  {
    id: "conservatory",
    term: "Conservatory",
    script: "",
    pron: "kuhn-sur-vuh-toh-ree",
    origin: { zh: "英文", en: "English" },
    tag: "light",
    meaning: {
      zh: "「保存春天之室」——細緻玻璃屋裡擺滿檸檬樹與蕨類，讓北國寒冬也能隨時聞見濕潤青苔。",
      en: "A sunlit glass-walled room built to shelter tender winter greens, citrus trees, and quiet tea."
    },
    note: {
      zh: "詞源為「悉心守護」（conserve），既守護植物也守護音樂與光線。",
      en: "Historic sunlit refuge uniting botanical care with calm winter brightness."
    },
    query: "\"conservatory\" glasshouse etymology"
  },
  {
    id: "solarium",
    term: "Solarium",
    script: "",
    pron: "soh-ler-ee-uhm",
    origin: { zh: "英文（拉丁語源）", en: "English" },
    tag: "light",
    meaning: {
      zh: "整面朝南敞開玻璃的「日光室」，沒有複雜擺設，只為接住冬日最慷慨的那兩小時斜陽。",
      en: "A quiet sunlit room or glazed porch positioned squarely to catch warming rays across cool seasons."
    },
    note: {
      zh: "來自拉丁語 sol（「太陽」），在現代北歐與北美居家裡依然令人嚮往。",
      en: "From Latin sōl (“sun”); serene architectural gesture welcoming daylight indoors."
    },
    query: "\"solarium\" Latin etymology sun"
  },
  {
    id: "loggia",
    term: "Loggia",
    script: "",
    pron: "loh-jah",
    origin: { zh: "英文（義大利語源）", en: "English / Italian" },
    tag: "light",
    meaning: {
      zh: "房屋一側開放的柱廊陽台：仍留在屋簷庇護之內，卻能自由讓傍晚涼風與花香穿堂而過。",
      en: "An open-sided roofed gallery connecting calm interior rooms directly to gardens and air."
    },
    note: {
      zh: "義大利文藝復興建築贈予世界最溫柔的「半戶外呼吸空間」。",
      en: "Borrowed from Italian; gracefully softens the threshold between indoors and sky."
    },
    query: "\"loggia\" Italian architecture meaning"
  },
  {
    id: "veranda",
    term: "Veranda",
    script: "",
    pron: "vuh-ran-duh",
    origin: { zh: "英文（葡／印語源）", en: "English" },
    tag: "gathering",
    meaning: {
      zh: "環繞老屋前緣的有頂長廊，兩張藤椅與一壺冰茶就能陪人安靜聽完整場午後陣雨。",
      en: "A sheltered open porch wrapping a house’s front edge—built for slow rocking chairs and monsoon rain."
    },
    note: {
      zh: "詞源流轉於葡萄牙語 varanda 與南亞語言，跟著季風走遍全球海港老宅。",
      en: "Traveled through Portuguese and South Asian trade ports into subtropical homes worldwide."
    },
    query: "\"veranda\" etymology Portuguese India"
  },
  {
    id: "joinery",
    term: "Joinery",
    script: "",
    pron: "joy-nuh-ree",
    origin: { zh: "英文", en: "English" },
    tag: "craft",
    meaning: {
      zh: "木工以精準榫卯與燕尾接合木料而不依賴醜陋螺絲，讓家具像長在一起那般穩固耐久。",
      en: "Fine woodworking art of fitting timber together seamlessly through interlocking cuts rather than nails."
    },
    note: {
      zh: "與中國榫卯、日本木組（kumiko）遙相呼應，是雙手與木材順著木紋的誠懇對話。",
      en: "Honors patient grain-matching crafts from dovetails to mortise-and-tenon."
    },
    query: "\"joinery\" woodworking craft"
  },
  {
    id: "celadon",
    term: "Celadon",
    script: "",
    pron: "sehl-uh-dahn",
    origin: { zh: "英文（法語源）", en: "English" },
    tag: "craft",
    meaning: {
      zh: "泛著玉石與霧雨青灰光澤的青瓷釉色，17 世紀歐洲因一場牧羊人戲劇的淡綠衣裝而為它命名。",
      en: "Soft jade-green ceramic glaze cherished across East Asia—named in Europe after a pale-clad stage shepherd."
    },
    note: {
      zh: "典出法國作家 d’Urfé 小說《阿斯特雷》裡總穿淡灰綠長袍的牧羊人 Céladon。",
      en: "European name for Asian greenwares drawn from a literary shepherd in pale green ribbons."
    },
    query: "\"celadon\" shepherd etymology"
  },
  {
    id: "craquelure",
    term: "Craquelure",
    script: "",
    pron: "krak-uh-loor",
    origin: { zh: "英文（法語源）", en: "English / French" },
    tag: "memory",
    meaning: {
      zh: "老油畫與古瓷表面隨百年溫度起伏自然生出的細密蜘蛛網裂紋，溫柔紀錄著作品的年齡。",
      en: "Fine branching hairline cracks woven gently across aged oil paint or ceramic glaze over centuries."
    },
    note: {
      zh: "不像粗暴破損，它是真實歲月與呼吸留給畫布與陶土的溫潤印章。",
      en: "From French craqueler (“to crackle”); quiet signature of genuine antique age."
    },
    query: "\"craquelure\" art conservation etymology"
  },
  {
    id: "filigree",
    term: "Filigree",
    script: "",
    pron: "fil-i-gree",
    origin: { zh: "英文", en: "English" },
    tag: "craft",
    meaning: {
      zh: "將極細金絲銀線扭捲焊接成宛如霜花與蕾絲般通透的精緻鏤空金屬工藝。",
      en: "Delicate lace-like metalwork twisted patiently from hairline threads of silver or gold."
    },
    note: {
      zh: "源自拉丁語 filum（「線」）與 granum（「微粒」），展現指尖極致的克制與耐心。",
      en: "From Latin filum (“thread”) + granum (“bead”); timeless airy jewelry craft."
    },
    query: "\"filigree\" Latin etymology"
  },
  {
    id: "marquetry",
    term: "Marquetry",
    script: "",
    pron: "mahr-ki-tree",
    origin: { zh: "英文（法語源）", en: "English" },
    tag: "craft",
    meaning: {
      zh: "將胡桃木、楓木與梨木等不同天然木色切成薄片，如拼圖般鑲嵌成木匣與桌面上的風景。",
      en: "Inlaid picture-work piecing thin veneers of varied natural woods gently into one smooth surface."
    },
    note: {
      zh: "不靠顏料染色，完全借用樹木自身歷經數十年的色澤與紋理說故事。",
      en: "Classic cabinetmaking craft painting solely with natural timber shades."
    },
    query: "\"marquetry\" woodworking etymology"
  },
  {
    id: "loom",
    term: "Loom",
    script: "",
    pron: "loom",
    origin: { zh: "英文", en: "English" },
    tag: "craft",
    meaning: {
      zh: "「織布機」：源自古英語「工具」（gelōma），一經一緯穿梭之間把散落的細線織成溫暖布匹。",
      en: "Weaving frame turning loose, fragile threads steadily across warp and weft into lasting cloth."
    },
    note: {
      zh: "英文 heirloom（傳家寶）的後半字根正是同一個古老的「珍貴工具」字。",
      en: "Shares Old English gelōma (“tool”) directly with the warm word heirloom."
    },
    query: "\"loom\" heirloom Old English etymology"
  },
  {
    id: "heirloom",
    term: "Heirloom",
    script: "",
    pron: "ehr-loom",
    origin: { zh: "英文", en: "English" },
    tag: "memory",
    meaning: {
      zh: "代代相傳下來的舊懷錶、銅茶壺或菜籽品種——裡頭最貴重的不是金錢，而是曾握過它的那些掌心。",
      en: "A treasured object—watch, quilt, or garden seed—handed softly across generations carrying their stories."
    },
    note: {
      zh: "字面指「留給繼承人的珍貴器具」，現代也用來形容古老未改種的風味蔬果。",
      en: "Compound of heir + loom (“tool/implement”); spans antiques and heritage seeds."
    },
    query: "\"heirloom\" etymology Old English"
  },
  {
    id: "palimpsest",
    term: "Palimpsest",
    script: "",
    pron: "pal-imp-sehst",
    origin: { zh: "英文（希臘語源）", en: "English" },
    tag: "memory",
    meaning: {
      zh: "古代羊皮紙因珍貴而被刮去舊字再寫新章，卻仍隱隱透出底層昔日筆跡——也比喻城市與記憶的疊層。",
      en: "A reused parchment still faintly showing earlier erased writing beneath fresh ink—layered memory."
    },
    note: {
      zh: "源自希臘語 palin（再次）與 psēn（刮擦）；每一座老城市都是一張活的羊皮紙。",
      en: "From Greek palin (“again”) + psēn (“scrape”); rich metaphor for layered places."
    },
    query: "\"palimpsest\" Greek etymology"
  },
  {
    id: "marginalia",
    term: "Marginalia",
    script: "",
    pron: "mahr-ji-nay-lee-ah",
    origin: { zh: "英文（拉丁語源）", en: "English" },
    tag: "memory",
    meaning: {
      zh: "舊書頁邊空白處前一位讀者留下的鉛筆底線、日期與一句輕聲感嘆，像隔空與陌生人同桌讀書。",
      en: "Pencil notes, underlines, and faint thoughts left in book margins—quiet conversation across years."
    },
    note: {
      zh: "詩人柯勒律治（Coleridge）於 1819 年推入英文文學，讓舊書店充滿驚喜的溫度。",
      en: "Popularized in English by Samuel Taylor Coleridge in the early 1800s."
    },
    query: "\"marginalia\" Coleridge etymology"
  },
  {
    id: "colophon",
    term: "Colophon",
    script: "",
    pron: "kah-luh-fahn",
    origin: { zh: "英文（希臘語源）", en: "English" },
    tag: "craft",
    meaning: {
      zh: "書本最後一頁那段低調的小字「版權頁」：安靜記錄著紙張、字體、印刷日期與排字工坊的名字。",
      en: "The modest closing note at a book’s end naming typeface, paper stock, printer, and finishing date."
    },
    note: {
      zh: "源自希臘語「山頂／收尾一筆」，像職人完成一件作品後輕輕簽下的最後一行字。",
      en: "From Greek kolophōn (“summit/finishing touch”), honoring unseen bookmakers."
    },
    query: "\"colophon\" book printing etymology"
  },
  {
    id: "deckle-edge",
    term: "Deckle edge",
    script: "",
    pron: "dehk-uhl ehj",
    origin: { zh: "英文（造紙）", en: "English" },
    tag: "craft",
    meaning: {
      zh: "手工抄紙時紙漿在木框邊緣自然溢出留下的那一道柔和毛邊，保留著紙張最誠實的手作履歷。",
      en: "The soft, feathered untrimmed border of handmade paper, gently refusing guillotine precision."
    },
    note: {
      zh: "源自德文 Deckel（抄紙木框），讓每一頁書都保有觸摸得到纖維的溫柔。",
      en: "From German Deckel (papermaker’s frame); quiet hallmark of artisanal bookcraft."
    },
    query: "\"deckle edge\" papermaking etymology"
  },
  {
    id: "watermark",
    term: "Watermark",
    script: "",
    pron: "wah-tur-mahrk",
    origin: { zh: "英文", en: "English" },
    tag: "craft",
    meaning: {
      zh: "只有舉起手抄紙迎向窗光時才悄悄浮現的透明徽記——製紙匠留給光線的秘密簽名。",
      en: "A subtle translucent emblem pressed into damp paper fibers, visible only when lifted toward light."
    },
    note: {
      zh: "13 世紀起源於義大利法布里亞諾造紙坊，兼顧防偽與安靜美感。",
      en: "Born in 13th-century Fabriano paper mills; revealed solely against daylight."
    },
    query: "\"watermark\" Fabriano paper history"
  },
  {
    id: "ephemera",
    term: "Ephemera",
    script: "",
    pron: "i-fehm-ur-ah",
    origin: { zh: "英文", en: "English" },
    tag: "memory",
    meaning: {
      zh: "原本只打算用一天的舊車票、電影票根、咖啡店紙杯墊與手寫食譜，多年後卻成了最動人的時代證據。",
      en: "Short-lived paper traces—train tickets, postcards, menus, pressed stubs—kept warmly against forgetting."
    },
    note: {
      zh: "來自希臘語「只活一天之物」（ephemeros），溫柔反轉了「沒用之物」的定義。",
      en: "From Greek “lasting a day”; treasured archives of ordinary lived history."
    },
    query: "\"ephemera\" paper etymology"
  },
  {
    id: "ex-libris",
    term: "Ex libris",
    script: "",
    pron: "ehks lee-brees",
    origin: { zh: "拉丁文・英文", en: "Latin / English" },
    tag: "memory",
    meaning: {
      zh: "「出自某人之藏書」——貼在書封內側那一枚小小藏書票，安靜聲明這本書曾被誰溫柔讀過與借出。",
      en: "“From the books of”—a miniature engraved bookplate marking a volume’s grateful home on someone’s shelf."
    },
    note: {
      zh: "常以版畫刻上貓、貓頭鷹、窗台或座右銘，將閱讀變成可觸碰的歸屬儀式。",
      en: "Traditional bookplate inscription blending printmaking craft and bibliophile warmth."
    },
    query: "\"ex libris\" bookplate Latin history"
  },
  {
    id: "vellum",
    term: "Vellum",
    script: "",
    pron: "vehl-uhm",
    origin: { zh: "英文", en: "English" },
    tag: "craft",
    meaning: {
      zh: "細膩柔軟到彷彿能透光的頂級小牛皮紙，如今也常指同樣半透明且滑順如絲的書衣描圖紙。",
      en: "Silky fine calfskin parchment—and today, translucent smooth papers softening book jackets."
    },
    note: {
      zh: "詞源來自拉丁語 vitulus（「小牛」），歷經數百年依舊強韌柔美。",
      en: "From Latin via Old French velin; prized across manuscript illumination and book design."
    },
    query: "\"vellum\" etymology parchment"
  },
  {
    id: "folio",
    term: "Folio",
    script: "",
    pron: "foh-lee-oh",
    origin: { zh: "英文（拉丁語源）", en: "English" },
    tag: "craft",
    meaning: {
      zh: "對折一次而成的大開本古書或紙葉，拉丁語原義正是「一片葉子」——提醒書頁曾經長在樹上。",
      en: "A large sheet folded gently once—rooted in Latin folium (“leaf”), recalling trees inside books."
    },
    note: {
      zh: "同樣的葉子詞根，也悄然藏在 foliage（枝葉）與 portfolio（作品夾）裡。",
      en: "From Latin folium (“leaf”); links literature quietly back to forest canopy."
    },
    query: "\"folio\" Latin folium etymology"
  },
  {
    id: "commonplace",
    term: "Commonplace book",
    script: "",
    pron: "kah-muhn-plays book",
    origin: { zh: "英文", en: "English" },
    tag: "memory",
    meaning: {
      zh: "從文藝復興流傳至今的「個人摘抄小冊」：把偶遇的一句詩、一張食譜、一段靈感慢慢貼進同一本厚筆記裡。",
      en: "A personal notebook gathering stray poems, overheard lines, sketches, and recipes into one companion."
    },
    note: {
      zh: "不是給別人看的完美散文，而是幫自己記住「哪一句話曾經點亮過某個下午」。",
      en: "Historic reading practice cherished by John Locke, Virginia Woolf, and curious readers."
    },
    query: "\"commonplace book\" history meaning"
  },
  {
    id: "verdigris",
    term: "Verdigris",
    script: "",
    pron: "vur-di-grees",
    origin: { zh: "英文", en: "English" },
    tag: "craft",
    meaning: {
      zh: "老銅屋頂、海邊銅門環與古像經歷百年雨水後長出的那一層柔美薄荷藍綠銅鏽。",
      en: "Soft blue-green patina blossoming slowly over weathered copper domes, bells, and sea lanterns."
    },
    note: {
      zh: "源自古法語 vert de Grèce（「希臘之綠」），讓金屬老去時反而比新品更溫柔。",
      en: "From Old French “green of Greece”; prized architectural emblem of gentle age."
    },
    query: "\"verdigris\" copper patina etymology"
  },
  {
    id: "cerulean",
    term: "Cerulean",
    script: "",
    pron: "suh-roo-lee-uhn",
    origin: { zh: "英文", en: "English" },
    tag: "light",
    meaning: {
      zh: "晴朗無雲卻不過度刺眼的清澄天青藍，詞源來自拉丁語裡的「天空」（caelum）。",
      en: "Clear, serene azure—rooted in Latin caelum (“sky/heaven”), calmer than bright cobalt."
    },
    note: {
      zh: "曾讓 19 世紀印象派畫家深深著迷於繪製夏日空氣與水面反光。",
      en: "Derived from Latin caeruleus (“sky-blue”), evoking airy open horizons."
    },
    query: "\"cerulean\" Latin sky etymology"
  },
  {
    id: "ochre",
    term: "Ochre",
    script: "",
    pron: "oh-kur",
    origin: { zh: "英文", en: "English" },
    tag: "craft",
    meaning: {
      zh: "最古老的天然礦土黃褐顏料，從史前洞穴壁畫一路塗抹到托斯卡納夕陽下的暖黃老牆。",
      en: "Warm earthy yellow-amber clay—humanity’s earliest pigment glowing on cave stone and sunlit stucco."
    },
    note: {
      zh: "源自古希臘語 ōkhros（「淡黃」），帶著乾草、黏土與午後陽光的老味道。",
      en: "From Greek ōkhros; one of the oldest mineral pigments used by human hands."
    },
    query: "\"ochre\" pigment etymology Greek"
  },
  {
    id: "sienna",
    term: "Sienna",
    script: "",
    pron: "see-ehn-ah",
    origin: { zh: "英文（義大利語源）", en: "English" },
    tag: "craft",
    meaning: {
      zh: "取自義大利西恩納周邊山丘的溫潤赭土色，生土清雅、焙燒後轉成夕陽紅磚般溫暖。",
      en: "Earthy terracotta-brown named for Tuscany’s hill clay—soft when raw, toasted copper when burnt."
    },
    note: {
      zh: "見證地景顏色如何化作畫筆與紙張裡可隨身攜帶的故鄉。",
      en: "Named directly after Siena, Italy; cornerstone of warm classical palettes."
    },
    query: "\"sienna\" pigment Tuscany etymology"
  },
  {
    id: "umber",
    term: "Umber",
    script: "",
    pron: "uhm-bur",
    origin: { zh: "英文", en: "English" },
    tag: "memory",
    meaning: {
      zh: "沉靜深邃的暖棕暗影色，名字同時呼應義大利翁布里亞（Umbria）土與拉丁語裡的「陰影」（umbra）。",
      en: "Quiet earthy shadow brown evoking both Umbrian hill soil and Latin umbra (“shade”)."
    },
    note: {
      zh: "畫家總愛用一點點 umber 替過度刺眼的畫面調入令人安心的黃昏厚度。",
      en: "Linked to both Italy’s Umbria region and Latin umbra (“shadow”)."
    },
    query: "\"umber\" Umbria umbra etymology"
  },
  {
    id: "vermilion",
    term: "Vermilion",
    script: "",
    pron: "vur-mil-yuhn",
    origin: { zh: "英文", en: "English" },
    tag: "craft",
    meaning: {
      zh: "朱砂與硃印泥那種沉穩又帶著光澤的橘紅：既古樸莊重，也在陰雨天顯得格外生氣勃勃。",
      en: "Bright cinnabar orange-red—anchoring ancient lacquer seals, torii gates, and illuminated margins."
    },
    note: {
      zh: "語源有趣地流轉自「小胭脂蟲」（Latin vermiculus），見證古人向昆蟲與礦物借色的智慧。",
      en: "From Latin vermiculus (“little worm”), echoing ancient crimson dye origins."
    },
    query: "\"vermilion\" etymology Latin cinnabar"
  },
  {
    id: "aubade",
    term: "Aubade",
    script: "",
    pron: "oh-bahd",
    origin: { zh: "英文（法語源）", en: "English / French" },
    tag: "light",
    meaning: {
      zh: "與晚間小夜曲（nocturne）成對的「晨歌」——在破曉微光中向還在熟睡的世界或愛人輕聲道早安。",
      en: "A dawn song—the morning counterpart to a serenade, greeting first light and parting quietly."
    },
    note: {
      zh: "源自普羅旺斯語 alba（「黎明／白色」），中世紀吟遊詩人常以它寫盡離別前最後一分鐘。",
      en: "From Occitan alba (“dawn”); lyrical counterpart to evening serenades."
    },
    query: "\"aubade\" dawn song etymology"
  },
  {
    id: "interlude",
    term: "Interlude",
    script: "",
    pron: "in-tur-lood",
    origin: { zh: "英文", en: "English" },
    tag: "solitude",
    meaning: {
      zh: "兩段緊湊樂章或忙碌季節之間刻意插入的溫柔小停頓——詞根字面正是「在兩場遊戲之間」。",
      en: "A calm breathing gap nestled between two busy chapters—literally “between play.”"
    },
    note: {
      zh: "源自拉丁語 inter（之間）＋ludus（遊戲／演奏），提醒喘息本來就是樂譜的一部分。",
      en: "From Latin inter (“between”) + ludus (“play”); quiet measure of pacing."
    },
    query: "\"interlude\" Latin etymology"
  },
  {
    id: "respite",
    term: "Respite",
    script: "",
    pron: "rehs-pit",
    origin: { zh: "英文", en: "English" },
    tag: "solitude",
    meaning: {
      zh: "在漫長勞碌裡被溫柔准許的一小段喘息與暫緩，像夏日走進樹蔭下解開鞋帶的十分鐘。",
      en: "A welcome pocket of relief—short stillness softening effort before resuming the road ahead."
    },
    note: {
      zh: "源自古法語 respit（拉丁語 respectus，「回頭看一眼」），教人偶爾停下回望。",
      en: "From Latin respectus (“looking back”); a short grace note inside demanding weeks."
    },
    query: "\"respite\" etymology respectus"
  },
  {
    id: "solace",
    term: "Solace",
    script: "",
    pron: "sah-lis",
    origin: { zh: "英文", en: "English" },
    tag: "warmth",
    meaning: {
      zh: "不急著立刻解決全部問題，只是安靜陪在身邊、遞上一杯熱湯與理解所帶來的柔緩安慰。",
      en: "Gentle comfort in grief or weariness—warm steadiness that softens pain without pretending it vanishes."
    },
    note: {
      zh: "源自拉丁語 solari（「安慰／撫平」），像冬日牆邊那一小塊曬暖的陽光。",
      en: "From Latin sōlārī (“to comfort/soothe”); humble grace beside hard seasons."
    },
    query: "\"solace\" Latin etymology"
  },
  {
    id: "sojourn",
    term: "Sojourn",
    script: "",
    pron: "soh-jurn",
    origin: { zh: "英文", en: "English" },
    tag: "wander",
    meaning: {
      zh: "不是匆忙過境打卡，也不是永遠定居，而是像候鳥般在某座陌生小城暫時安靜停留一個季節。",
      en: "A temporary unhurried stay—dwelling lightly somewhere long enough to learn its bakeries and rain."
    },
    note: {
      zh: "來自古法語 sojorner（「度過一整天」），保留著慢下來過日子的旅人節奏。",
      en: "Derived from Old French meaning “to stay for a day,” honoring slow travel."
    },
    query: "\"sojourn\" etymology Old French"
  },
  {
    id: "wayfarer",
    term: "Wayfarer",
    script: "",
    pron: "way-fer-ur",
    origin: { zh: "英文", en: "English" },
    tag: "wander",
    meaning: {
      zh: "習慣靠雙腳一步一步丈量山路、小橋與季節更迭的旅人，行李輕盈、眼神總留在路上。",
      en: "A traveler journeying unhurriedly by foot—attuned closely to weather, inns, and turning miles."
    },
    note: {
      zh: "古英語 wægfaru 意為「沿道路前進」，比現代 tourist 多了份謙卑與故事感。",
      en: "Old English traveler word carrying deeper patience than hurried modern tourism."
    },
    query: "\"wayfarer\" Old English etymology"
  },
  {
    id: "peregrine",
    term: "Peregrine",
    script: "",
    pron: "per-i-grin",
    origin: { zh: "英文（拉丁語源）", en: "English" },
    tag: "wander",
    meaning: {
      zh: "「從遠方田野漂泊而來的」——遊隼的優雅之名，也是中世紀踏過陌生原野的旅人代稱。",
      en: "Wandering from afar—from Latin peregrinus (“traveler across lands”), gifting the falcon its name."
    },
    note: {
      zh: "詞根 per-（穿過）＋ager（田野），讓人想起寬闊天空下自由滑翔的翅膀。",
      en: "From Latin per (“through”) + ager (“field”); graceful emblem of wide movement."
    },
    query: "\"peregrine\" Latin etymology field"
  },
  {
    id: "equinox",
    term: "Equinox",
    script: "",
    pron: "ee-kwi-nahks",
    origin: { zh: "英文（拉丁語源）", en: "English" },
    tag: "light",
    meaning: {
      zh: "「相等之夜」——一年中春分與秋分那兩天，白晝與黑夜剛好在天平兩端靜靜取得短暫平衡。",
      en: "“Equal night”—the two quiet hinge days each year when daylight and dark balance evenly."
    },
    note: {
      zh: "源自拉丁語 aequus（相等）與 nox（夜），標記著地球與太陽最優雅的握手時刻。",
      en: "From Latin aequus (“equal”) + nox (“night”); twin hinges of spring and autumn."
    },
    query: "\"equinox\" Latin etymology"
  },
  {
    id: "solstice",
    term: "Solstice",
    script: "",
    pron: "sahl-stis",
    origin: { zh: "英文（拉丁語源）", en: "English" },
    tag: "light",
    meaning: {
      zh: "「太陽停佇之處」——盛夏極晝與深冬長夜的頂端，太陽彷彿短暫止步回望，再緩緩轉身折返。",
      en: "“Sun-standing-still”—summer and winter crests when daylight pauses briefly before turning back."
    },
    note: {
      zh: "由拉丁語 sol（太陽）與 sistere（駐足）合成，極具宇宙尺度的靜謐畫面。",
      en: "From Latin sōl (“sun”) + sistere (“stand still”); marks the year’s gentle pivots."
    },
    query: "\"solstice\" Latin etymology"
  },
  {
    id: "lull",
    term: "Lull",
    script: "",
    pron: "luhl",
    origin: { zh: "英文", en: "English" },
    tag: "solitude",
    meaning: {
      zh: "兩陣風雨或一場喧囂宴會中間忽然落下的短暫寂靜，也是搖籃曲（lullaby）那雙輕拍的溫柔節拍。",
      en: "A hushed, reassuring pause inside storm or noise—soft sibling word to “lullaby.”"
    },
    note: {
      zh: "中世紀以來作為擬聲哄睡字，把安穩停頓與輕柔呼吸綁在一起。",
      en: "Onomatopoeic root of lullaby; evokes calm quiet before weather shifts again."
    },
    query: "\"lull\" lullaby etymology"
  },
  {
    id: "idyll",
    term: "Idyll",
    script: "",
    pron: "eye-duhl",
    origin: { zh: "英文（希臘語源）", en: "English" },
    tag: "nature",
    meaning: {
      zh: "一幅短短的、不求驚天動地的田園靜景詩：牧羊人午睡、溪水與金黃麥浪構成的小小圓滿。",
      en: "A calm, unhurried scene of simple pastoral peace—bright enough to keep neatly in memory."
    },
    note: {
      zh: "源自希臘語 eidyllion（「小小畫面」），提醒幸福常常只佔一張明信片那麼大的篇幅。",
      en: "From Greek eidyllion (“little picture”); celebrates modest contentment."
    },
    query: "\"idyll\" Greek etymology little picture"
  },
  {
    id: "arcadia",
    term: "Arcadia",
    script: "",
    pron: "ahr-kay-dee-ah",
    origin: { zh: "英文（希臘地名）", en: "English" },
    tag: "nature",
    meaning: {
      zh: "源自古希臘伯羅奔尼撒的寧靜山區，後化為詩人心中「沒有趕路壓力、與森林共處」的溫柔理想鄉。",
      en: "Poetic shorthand for unspoiled pastoral harmony—named after Greece’s quiet, pine-shaded hills."
    },
    note: {
      zh: "比起宏偉烏托邦，Arcadia 更貼近「喝清水、聽風聲、不爭名利」的素淨日常。",
      en: "From Greece’s rustic mountain region, idealized across Renaissance verse and art."
    },
    query: "\"Arcadia\" Greece pastoral etymology"
  },
  {
    id: "keepsake",
    term: "Keepsake",
    script: "",
    pron: "keep-sayk",
    origin: { zh: "英文", en: "English" },
    tag: "memory",
    meaning: {
      zh: "「為了留存記憶而珍藏的小物」——一枚壓平的楓葉、一張寫著祝福的舊車票或一只略缺口的茶杯。",
      en: "A modest token held simply “for keeping’s sake”—tiny physical anchor for an unforgettable day."
    },
    note: {
      zh: "18 世紀晚期進入英文日常，詞義坦白而溫柔。",
      en: "Simple compound honoring memory over monetary value."
    },
    query: "\"keepsake\" English etymology"
  },
  {
    id: "memento",
    term: "Memento",
    script: "",
    pron: "muh-mehn-toh",
    origin: { zh: "英文（拉丁語源）", en: "English / Latin" },
    tag: "memory",
    meaning: {
      zh: "拉丁文祈使句「請記得」——不只是物件，也是微風輕拍肩膀提醒你：別忘記眼前這一切有多短暫珍貴。",
      en: "Latin imperative “remember”—any small keepsake gently recalling a place, promise, or fleeting hour."
    },
    note: {
      zh: "單純一個字便替物件賦予了說話的溫柔能力。",
      en: "Literally “remember!” from Latin meminī; bridges objects and living gratitude."
    },
    query: "\"memento\" Latin etymology remember"
  },
  {
    id: "bespoke",
    term: "Bespoke",
    script: "",
    pron: "bi-spohk",
    origin: { zh: "英文", en: "English" },
    tag: "craft",
    meaning: {
      zh: "「事先說定並專為你量身裁製的」——從一雙貼合足弓的皮鞋到一只契合掌心的木勺，帶著人的尺度。",
      en: "Crafted individually to fit a specific hand or life—literally “spoken for” in advance."
    },
    note: {
      zh: "由 be- 與 speak（預約談妥）演變，原是倫敦裁縫街巷裡的謙遜行話。",
      en: "Originally meant “ordered/spoken for”; honors patient dialogue between maker and user."
    },
    query: "\"bespoke\" etymology tailoring"
  },
  {
    id: "nacreous",
    term: "Nacreous",
    script: "",
    pron: "nay-kree-uhs",
    origin: { zh: "英文", en: "English" },
    tag: "light",
    meaning: {
      zh: "像珍珠母貝內壁那般細膩柔滑的粉彩銀光，也是極地平流層寒冬黃昏偶爾現身的稀世貝母雲。",
      en: "Mother-of-pearl sheen—naming both lustrous seashell lining and rare pastel winter stratospheric clouds."
    },
    note: {
      zh: "源自法語 nacre（珍珠母），描繪光線最輕盈優雅的折射質地。",
      en: "From French nacre; illuminates both coastal shells and rare polar twilight clouds."
    },
    query: "\"nacreous\" clouds etymology"
  },
  {
    id: "plash",
    term: "Plash",
    script: "",
    pron: "plash",
    origin: { zh: "英文", en: "English" },
    tag: "nature",
    meaning: {
      zh: "一滴水落入靜池、或木槳輕輕點過湖面時發出的那一聲清澈輕響。",
      en: "A soft, gentle splash—raindrop meeting still pond water or oars dipping cleanly into dusk."
    },
    note: {
      zh: "詩意的擬聲小字，比 splash 安靜一半，剛剛好留在耳畔而不驚走白鷺。",
      en: "Delicate onomatopoeia prized in English nature poetry for calm water sounds."
    },
    query: "\"plash\" water sound etymology"
  },
  {
    id: "purl",
    term: "Purl",
    script: "",
    pron: "purl",
    origin: { zh: "英文", en: "English" },
    tag: "nature",
    meaning: {
      zh: "淺溪繞過光滑圓石流淌時的微響與渦紋，同時也是織毛衣裡安穩交替的那一針反針節奏。",
      en: "The gentle murmuring swirl of shallow brook water—and the steady reverse loop of quiet knitting."
    },
    note: {
      zh: "水聲與針線共用同一個輕柔字眼，恰好都是讓人放慢心跳的重複韻律。",
      en: "Unites murmuring brooks and knitting loops in one soothing English syllable."
    },
    query: "\"purl\" brook knitting etymology"
  },
  {
    id: "meadowsweet",
    term: "Meadowsweet",
    script: "",
    pron: "mehd-oh-sweet",
    origin: { zh: "英文", en: "English" },
    tag: "nature",
    meaning: {
      zh: "盛夏潮濕溪畔綻放的乳白色野花，曬乾後散發淡淡杏仁與蜂蜜香，昔日人們總撒在石地上迎客。",
      en: "Creamy riverside wildflower scented lightly of honey and almonds—once strewn across cool summer floors."
    },
    note: {
      zh: "古英語 meodu（蜂蜜酒）暗示它曾用於釀酒添香，光是唸出名字就像走進夏日草坡。",
      en: "Named from medieval mead-flavoring heritage (“mead-sweet”), not modern meadows."
    },
    query: "\"meadowsweet\" etymology mead"
  },
  {
    id: "woodnote",
    term: "Woodnote",
    script: "",
    pron: "wood-noht",
    origin: { zh: "英文", en: "English" },
    tag: "nature",
    meaning: {
      zh: "林間野生鳥鳴或未經學院雕琢卻真誠清澈的自然詩句，帶著樹皮與露水的真實質地。",
      en: "Wild, unstudied melody—first referring to woodland birdsong, then natural unadorned verse."
    },
    note: {
      zh: "彌爾頓讚美莎士比亞「warble his native wood-notes wild」令此詞閃耀文學史。",
      en: "Immortalized by John Milton praising Shakespeare’s natural, effortless lyric voice."
    },
    query: "\"woodnote\" Milton Shakespeare meaning"
  },
  {
    id: "eave",
    term: "Eaves",
    script: "",
    pron: "eev-z",
    origin: { zh: "英文", en: "English" },
    tag: "warmth",
    meaning: {
      zh: "斜斜伸出牆面之外的那一截屋簷邊緣，替燕子留出築巢的乾爽角落，也替路人留出躲雨的半步空間。",
      en: "The quiet overhang of a roof sheltering doorways, nesting swallows, and brief rainy pauses."
    },
    note: {
      zh: "源自古英語 efes（「邊緣／林緣」），讓建築學會向風雨溫柔伸出手。",
      en: "From Old English efes (“edge”); also parent of the playful verb “eavesdrop.”"
    },
    query: "\"eaves\" eavesdrop etymology"
  },
  {
    id: "gable",
    term: "Gable",
    script: "",
    pron: "gay-buhl",
    origin: { zh: "英文", en: "English" },
    tag: "craft",
    meaning: {
      zh: "兩面斜屋頂相交處在正面牆上框出的那枚溫柔三角形，常見於北歐木屋、荷蘭運河磚樓與童話小屋。",
      en: "The calm triangular peak between sloping roofs, giving canal houses and mountain cottages quiet silhouettes."
    },
    note: {
      zh: "既是排水與採光的聰明結構，也像城市天際線上戴著的一頂頂尖帽。",
      en: "Classic architectural contour shaping Amsterdam, Bergen, and New England lanes."
    },
    query: "\"gable\" architecture etymology"
  },
  {
    id: "casement",
    term: "Casement",
    script: "",
    pron: "kays-muhnt",
    origin: { zh: "英文", en: "English" },
    tag: "light",
    meaning: {
      zh: "用合頁往外推開而非上下滑動的舊式木框窗，推開時彷彿把整片花園與晨風大方請進臥室。",
      en: "A hinged side-opening window swinging wide outward—welcoming breezes across the full opening."
    },
    note: {
      zh: "濟慈〈夜鶯頌〉名句「magic casements, opening on the foam」讓它滿載浪漫月光。",
      en: "Immortalized in John Keats’ Ode to a Nightingale as a threshold into wonder."
    },
    query: "\"casement\" Keats nightingale etymology"
  },
  {
    id: "threshold",
    term: "Threshold",
    script: "",
    pron: "thresh-hohld",
    origin: { zh: "英文", en: "English" },
    tag: "wander",
    meaning: {
      zh: "門檻——木頭橫臥在室內溫暖與外部未知之間的那一條短短線條，跨過去便開啟新的一章。",
      en: "The quiet wooden sill dividing shelter from wide world—every new season or journey starts here."
    },
    note: {
      zh: "源自古英語「脫粒踩踏之處」，保留了農舍入口拍掉穀屑與塵土的樸素記憶。",
      en: "Connected historically to threshing floors near doorways; now emblem of gentle transition."
    },
    query: "\"threshold\" Old English etymology"
  },
  {
    id: "fanlight",
    term: "Fanlight",
    script: "",
    pron: "fan-lyte",
    origin: { zh: "英文", en: "English" },
    tag: "light",
    meaning: {
      zh: "木門上方那一片半圓形放射狀細框玻璃窗，像打開一把半透明摺扇，讓狹窄玄關永遠留住天光。",
      en: "A half-round window crowning front doors like an open fan, guiding bright daylight into dim hallways."
    },
    note: {
      zh: "18 世紀喬治亞時期常見於都柏林與倫敦門廊，給歸家人一抹安靜迎面微光。",
      en: "Signature Georgian doorway grace brightening historic Dublin and London streets."
    },
    query: "\"fanlight\" Georgian architecture"
  },
  {
    id: "sundial",
    term: "Sundial",
    script: "",
    pron: "sun-dye-uhl",
    origin: { zh: "英文", en: "English" },
    tag: "light",
    meaning: {
      zh: "不靠電池也不走秒針，僅靠一根細銅針的影子在石盤上緩慢轉動，提醒人時間原是太陽的腳步。",
      en: "Stone timekeeper reading daylight solely through a quiet moving shadow across engraved numerals."
    },
    note: {
      zh: "許多歐洲老花園日晷上刻著拉丁銘文「Horas non numero nisi serenas」（我只計算晴朗的時辰）。",
      en: "Classic garden motto: “I count only the sunlit hours.”"
    },
    query: "\"sundial\" horas non numero nisi serenas"
  },
  {
    id: "lantern",
    term: "Lantern",
    script: "",
    pron: "lan-turn",
    origin: { zh: "英文", en: "English" },
    tag: "warmth",
    meaning: {
      zh: "玻璃與鐵框輕輕抱住一豆微火的提燈——照亮的不必是整座山，只要夠你看清腳邊下一塊石板就好。",
      en: "A small sheltered flame carried steadily inside glass—enough light to trace the very next step."
    },
    note: {
      zh: "源自拉丁語 lanterna，從古老夜巡街角到露營帳篷邊，永遠象徵安全與陪伴。",
      en: "Borrowed from Latin via Greek lamptēr (“torch”); gentle symbol of steady guidance."
    },
    query: "\"lantern\" etymology Greek"
  },
  {
    id: "eventide",
    term: "Eventide",
    script: "",
    pron: "ee-vuhn-tyde",
    origin: { zh: "英文（古雅）", en: "Archaic English" },
    tag: "light",
    meaning: {
      zh: "「暮潮之時」——古英語把傍晚溫柔稱為一陣慢慢退去光亮、迎來安歇的柔和潮汐。",
      en: "Evening conceived gracefully as a slow ebbing tide—quiet descent into lamplight and rest."
    },
    note: {
      zh: "由 evening 與 tide（時間／潮汐）合鑄，保留著古典詩篇對時間如水流動的感性。",
      en: "Archaic compound recalling Old English tīd (“time, season, tide”)."
    },
    query: "\"eventide\" Old English etymology"
  },
  {
    id: "yonder",
    term: "Yonder",
    script: "",
    pron: "yahn-dur",
    origin: { zh: "英文", en: "English" },
    tag: "wander",
    meaning: {
      zh: "比「那裡」更遠一點、帶點望向地平線彼端的悠揚距離感：就在那片山嶺或樹影那邊。",
      en: "Over there in the calm distance—pointing gently toward horizons within sight yet slightly beyond."
    },
    note: {
      zh: "源自古英語 geond，唸起來像站在高處用手輕輕遮住陽光遠望。",
      en: "Old Germanic directional word lending poetic distance to folk songs and hillsides."
    },
    query: "\"yonder\" Old English etymology"
  },
  {
    id: "incunabula",
    term: "Incunabula",
    script: "",
    pron: "in-kyoo-nab-yoo-lah",
    origin: { zh: "英文（拉丁語書誌）", en: "English / Latin" },
    tag: "memory",
    meaning: {
      zh: "「搖籃期印刷本」——專指 1501 年以前歐洲最初五十年誕生的古老活字印本，字面源自拉丁語的「搖籃」。",
      en: "“Cradle books”—European printed volumes produced before 1501, during printing’s tender infancy."
    },
    note: {
      zh: "源自拉丁語 incunabula（襁褓／搖籃），見證人類把文字從手抄送往千家萬戶的第一步。",
      en: "From Latin incunabula (“swaddling clothes/cradle”); treasured earliest chapter of printed books."
    },
    query: "\"incunabula\" Latin printing etymology"
  },
  {
    id: "selcouth",
    term: "Selcouth",
    script: "",
    pron: "sehl-kooth",
    origin: { zh: "蘇格蘭語・古英文", en: "Scots / Archaic English" },
    tag: "wander",
    meaning: {
      zh: "「罕見而讓人著迷的」——像在陌生山鎮遇見的一場不尋常好天氣，既陌生卻又莫名覺得可愛。",
      en: "Unfamiliar yet quietly wondrous—rare, marvelous sights that catch the traveler gently off guard."
    },
    note: {
      zh: "源自古英語 seld（罕見）與 cūþ（知曉），是托爾金等奇幻作家也鍾愛的古老寶藏詞。",
      en: "Old English compound meaning “seldom-known,” lingering lovingly in Scottish and literary prose."
    },
    query: "\"selcouth\" Old English etymology"
  },
  {
    id: "limerence",
    term: "Limerence",
    script: "",
    pron: "lim-ur-uhns",
    origin: { zh: "英文（心理學）", en: "Modern English" },
    tag: "memory",
    meaning: {
      zh: "心理學家 Dorothy Tennov 於 1979 年創造，專指心底悄然升起、滿是懸念與反覆回想的微甜暗戀迷霧。",
      en: "An involuntary, daydream-heavy state of longing and hopeful attentiveness toward someone dear."
    },
    note: {
      zh: "明確標註現代造詞：1979 年由學者 Dorothy Tennov 在《Love and Limerence》提出。",
      en: "Coined by psychologist Dorothy Tennov (1979) to distinguish tender longing from settled love."
    },
    query: "\"limerence\" Dorothy Tennov 1979"
  },
  {
    id: "hearthside",
    term: "Hearthside",
    script: "",
    pron: "hahrth-syde",
    origin: { zh: "英文", en: "English" },
    tag: "warmth",
    meaning: {
      zh: "爐火旁那一圈被橘光染暖、擺著舊毛毯與兩只馬克杯的安穩小圓圈，冬天一坐下就不想挪動。",
      en: "The calm circle of amber light and warmth gathered immediately beside a crackling home fire."
    },
    note: {
      zh: "詞義樸實明確，不需要華麗定義，光是一聽見就能聞到木柴餘香。",
      en: "Traditional English domestic noun uniting heat, listening, and winter companionship."
    },
    query: "\"hearthside\" English meaning"
  },
  {
    id: "burn",
    term: "Burn",
    script: "",
    pron: "burn",
    origin: { zh: "蘇格蘭語", en: "Scots" },
    tag: "nature",
    meaning: {
      zh: "高地石楠坡地上蹦跳奔流的小溪，發音帶著蘇格蘭人對清水與故鄉歌謠的深情。",
      en: "A lively Highland brook threading peat moss and rounded stones—sung softly across Scots verse."
    },
    note: {
      zh: "名曲〈友誼地久天長〉（Auld Lang Syne）裡一句「paidl’t i’ the burn」讓它流進世界記憶。",
      en: "Immortalized in Robert Burns’ Auld Lang Syne (“paddled in the burn”)."
    },
    query: "\"burn\" Scots Auld Lang Syne"
  },
  {
    id: "loch",
    term: "Loch",
    script: "",
    pron: "lohkh",
    origin: { zh: "蘇格蘭蓋爾語・蘇格蘭語", en: "Scots / Gaelic" },
    tag: "solitude",
    meaning: {
      zh: "被山霧與群峰環抱的深邃狹長湖泊（或細長海灣），水面常平靜得彷彿留住了前夜的雲。",
      en: "A deep mountain lake or sea inlet cupped quietly beneath misty Highland slopes."
    },
    note: {
      zh: "與愛爾蘭語 lough 同源，深沉的喉音尾韻彷彿石頭落入冷水的回聲。",
      en: "From Gaelic loch; shared across Scotland’s dramatic glens and sea-lochs."
    },
    query: "\"loch\" Gaelic etymology"
  },
  {
    id: "firth",
    term: "Firth",
    script: "",
    pron: "furth",
    origin: { zh: "蘇格蘭語", en: "Scots" },
    tag: "wander",
    meaning: {
      zh: "大河奔入北海前緩緩張開的遼闊海灣口，風帆與燈塔在灰藍天空下構成簡潔水平線。",
      en: "A broad coastal inlet where rivers relax into northern sea—twin word to Norwegian fjord."
    },
    note: {
      zh: "源自古北歐語 fjörðr，訴說蘇格蘭與斯堪地那維亞隔海遙望的古老語言血緣。",
      en: "Linguistic cousin of Norwegian fjord via Old Norse fjörðr."
    },
    query: "\"firth\" fjord Old Norse etymology"
  },
  {
    id: "glen",
    term: "Glen",
    script: "",
    pron: "glehn",
    origin: { zh: "蘇格蘭蓋爾語・英文", en: "Scots / Gaelic" },
    tag: "nature",
    meaning: {
      zh: "比普通山谷更幽長柔和的高地綠谷，常常有一條細溪與幾間白牆石屋安靜藏在雲影裡。",
      en: "A long, quiet Highland valley cradled steeply between green slopes and drifting silver clouds."
    },
    note: {
      zh: "來自蓋爾語 gleann，常見於高地地名與蘇格蘭民謠。",
      en: "Borrowed from Gaelic gleann; embodies open green silence and rain."
    },
    query: "\"glen\" Gaelic valley etymology"
  },
  {
    id: "crag",
    term: "Crag",
    script: "",
    pron: "krag",
    origin: { zh: "英文（凱爾特語源）", en: "English" },
    tag: "nature",
    meaning: {
      zh: "海岸或山嶺間陡峭兀立的古老裸岩，任憑風雨打磨千年仍穩穩守住地平線輪廓。",
      en: "A rugged outcrop of cliff rock standing patiently against Atlantic wind and nesting seabirds."
    },
    note: {
      zh: "源自古凱爾特語語根（威爾斯 craig），是英倫群島最古老的地形單字之一。",
      en: "Ancient Celtic substrate word echoing across Wales, Scotland, and Yorkshire."
    },
    query: "\"crag\" Celtic etymology rock"
  },
  {
    id: "shoal",
    term: "Shoal",
    script: "",
    pron: "shohl",
    origin: { zh: "英文", en: "English" },
    tag: "nature",
    meaning: {
      zh: "海面底下悄悄抬高的淺砂洲，也溫柔借指成群結隊游過亮晃晃陽光水域的銀亮小魚群。",
      en: "Both a calm shallow sandbank beneath bright surf and a shimmering ribbon of schooling fish."
    },
    note: {
      zh: "古英語 sceald（「淺的」），帶著能赤腳看見水底波紋的清透感。",
      en: "From Old English sceald (“shallow”); evokes sunlit sand ripples under clear water."
    },
    query: "\"shoal\" Old English etymology"
  },
  {
    id: "tidepool",
    term: "Tide pool",
    script: "",
    pron: "tyde pool",
    origin: { zh: "英文", en: "English" },
    tag: "nature",
    meaning: {
      zh: "退潮時留在礁岩窪洞裡的一方小小海水宇宙，海星、貝殼與天空一起在裡頭靜靜呼吸六小時。",
      en: "A pocket aquarium left behind in coastal rock at low tide—tiny sea worlds mirroring the sky."
    },
    note: {
      zh: "自然科學家 Rachel Carson 曾寫下無數優美文字凝視這些短暫的海岸微宇宙。",
      en: "Beloved coastal microcosm celebrated in Rachel Carson’s The Edge of the Sea."
    },
    query: "\"tide pool\" Rachel Carson meaning"
  },
  {
    id: "sunbeam",
    term: "Sunbeam",
    script: "",
    pron: "sun-beem",
    origin: { zh: "英文", en: "English" },
    tag: "light",
    meaning: {
      zh: "從百葉窗縫隙或教堂高窗筆直落下的那一柱陽光，連平時看不見的浮塵都突然變成跳動的金粉。",
      en: "A slender shaft of sunlight revealing drifting dust motes like quiet golden snow indoors."
    },
    note: {
      zh: "詞尾 beam 原指古英語「樹木／橫樑」，想像陽光也像一根支撐房間的亮木柱。",
      en: "Old English bēam literally meant “tree/timber,” turning daylight into quiet structure."
    },
    query: "\"sunbeam\" Old English beam etymology"
  },
  {
    id: "moonbeam",
    term: "Moonbeam",
    script: "",
    pron: "moon-beem",
    origin: { zh: "英文", en: "English" },
    tag: "light",
    meaning: {
      zh: "夜晚從半掩窗簾斜斜滑落地板的銀白光柱，安靜到讓人連走路都忍不住踮起腳尖。",
      en: "A pale thread of moonlight laid across quiet wooden floorboards while the house sleeps."
    },
    note: {
      zh: "比日間陽光柔軟許多，永遠帶著童話與搖籃曲的銀藍濾鏡。",
      en: "Shares Old English bēam (“pillar/ray”), imagining delicate nocturnal light beams."
    },
    query: "\"moonbeam\" English meaning"
  },
  {
    id: "starlight",
    term: "Starlight",
    script: "",
    pron: "stahr-lyte",
    origin: { zh: "英文", en: "English" },
    tag: "light",
    meaning: {
      zh: "穿越數十年甚至數千光年才終於抵達我們眼簾的那一點微弱舊光，抬頭便是在與往昔相遇。",
      en: "Ancient gentle light arriving from distant stars—every glance upward quietly greets the past."
    },
    note: {
      zh: "科學與詩意交會的最純粹字詞之一：你此刻看見的亮點早已出發很久。",
      en: "Links quiet night skies directly with deep cosmic travel and stillness."
    },
    query: "\"starlight\" poetic meaning"
  },
  {
    id: "almanac",
    term: "Almanac",
    script: "",
    pron: "ahl-muh-nak",
    origin: { zh: "英文", en: "English" },
    tag: "memory",
    meaning: {
      zh: "記載日出日落、潮汐月相、霜期與播種吉日的古老曆書，教人用自然循環而非只看電子通知過一年。",
      en: "An annual companion charting tides, moon phases, frosts, and harvests—keeping time by sky and sea."
    },
    note: {
      zh: "流傳逾千年，與日本《歳時記》、東亞農民曆一樣安靜陪伴人們順應四季。",
      en: "Historic yearly guide bridging astronomy, coastal rhythms, and garden patience."
    },
    query: "\"almanac\" etymology history"
  },
  {
    id: "stillness",
    term: "Stillness",
    script: "",
    pron: "stil-nihs",
    origin: { zh: "英文", en: "English" },
    tag: "solitude",
    meaning: {
      zh: "不是冰冷無物的空白，而是像深夜熱茶不再冒煙、湖心不再起浪時那種飽滿而溫柔的安靜。",
      en: "Calm quietude held effortlessly inside a room, meadow, or mind without tension."
    },
    note: {
      zh: "T. S. Eliot《四首四重奏》中寫道：「still point of the turning world」（旋轉世界裡的靜止之點）。",
      en: "Echoed in T. S. Eliot’s poetic meditation on poise inside constant motion."
    },
    query: "\"still point\" T.S. Eliot Four Quartets"
  },
  {
    id: "kindred",
    term: "Kindred",
    script: "",
    pron: "kin-drid",
    origin: { zh: "英文", en: "English" },
    tag: "gathering",
    meaning: {
      zh: "即使來自不同城市與背景，聊過兩句卻突然明白彼此心照不宣的「同頻之人」。",
      en: "Deeply aligned in temperament and curiosity—feeling softly recognizable across different paths."
    },
    note: {
      zh: "常出現於《清秀佳人》「kindred spirits」（靈魂相契的夥伴）的溫柔語境。",
      en: "Immortalized warmly in L. M. Montgomery’s Anne of Green Gables as “kindred spirits.”"
    },
    query: "\"kindred spirits\" etymology Montgomery"
  },
  {
    id: "vagabond",
    term: "Vagabond",
    script: "",
    pron: "vag-uh-bahnd",
    origin: { zh: "英文（拉丁語源）", en: "English" },
    tag: "wander",
    meaning: {
      zh: "原本指沒有固定屋簷、自由漂泊在四季路上的人；在詩歌裡常借喻不肯被 routine 鎖住的自由靈魂。",
      en: "A roaming wayfarer drifting freely between roads and towns rather than fixed routines."
    },
    note: {
      zh: "源自拉丁語 vagari（「漫遊」），與流浪和好奇心同樣接近。",
      en: "From Latin vagārī (“to wander”); evocative across travel memoirs and folk ballads."
    },
    query: "\"vagabond\" Latin etymology wander"
  },
  {
    id: "oasis",
    term: "Oasis",
    script: "",
    pron: "oh-ay-sis",
    origin: { zh: "英文（埃及／希臘語源）", en: "English" },
    tag: "solitude",
    meaning: {
      zh: "沙海中央意外冒出清泉與椰棗樹蔭的小綠洲——也指忙碌都市裡那間你總是躲進去的安靜小店。",
      en: "A pocket of living water and palm shade nestled inside dry expanse—literal or urban."
    },
    note: {
      zh: "源自古埃及語並經希臘語流傳至今，提醒人偶爾總能找到一片喘氣的樹蔭。",
      en: "Ancient Egyptian loanword via Greek; cherished metaphor for restorative corners."
    },
    query: "\"oasis\" ancient Egyptian etymology"
  },
  {
    id: "sanctuary",
    term: "Sanctuary",
    script: "",
    pron: "sank-choo-er-ee",
    origin: { zh: "英文", en: "English" },
    tag: "solitude",
    meaning: {
      zh: "一處你不用解釋自己、不用表演強大，一推門進去就能慢慢恢復力氣的溫柔避風港。",
      en: "A sheltered refuge—quiet library, coastal cliff, or lamp-lit desk where you can simply exhale."
    },
    note: {
      zh: "源自拉丁語 sanctus（神聖／受保護），象徵「這裡不允許匆忙與傷害進入」。",
      en: "Historic term of inviolable protection softened into peaceful personal haven."
    },
    query: "\"sanctuary\" Latin etymology"
  },
  {
    id: "lullaby",
    term: "Lullaby",
    script: "",
    pron: "luhl-uh-bye",
    origin: { zh: "英文", en: "English" },
    tag: "warmth",
    meaning: {
      zh: "傍晚昏暗燈光下哼出的緩慢搖籃曲：詞句未必講究，重點是那份「你安心睡，我在旁邊」的節拍。",
      en: "A soft twilight song sung gently to cradle sleep—reassuring rhythm carrying quiet protection."
    },
    note: {
      zh: "將安撫聲音化為黑夜裡最輕盈的毛毯。",
      en: "Beloved folk genre spanning every continent’s evening warmth."
    },
    query: "\"lullaby\" etymology cradle song"
  },
  {
    id: "vignette",
    term: "Vignette",
    script: "",
    pron: "veen-yeht",
    origin: { zh: "英文（法語源）", en: "English / French" },
    tag: "memory",
    meaning: {
      zh: "原本指古書章首裝飾用的小小葡萄藤雕花，後延伸形容一段短短幾行卻發著光的日常記憶素描。",
      en: "A brief, glowing sketch of an ordinary moment—originally tiny grapevine borders gracing old books."
    },
    note: {
      zh: "來自法語 vigne（「葡萄藤」），教人懂得用短短一幕就留住整個夏天。",
      en: "From French vigne (“vine”); celebrates fleeting miniature memories."
    },
    query: "\"vignette\" French grapevine etymology"
  },
  {
    id: "zephyrous",
    term: "Zephyrous",
    script: "",
    pron: "zehf-ur-uhs",
    origin: { zh: "英文", en: "English" },
    tag: "nature",
    meaning: {
      zh: "像西風拂過麥浪那般輕盈溫柔的觸感，連衣袖與窗簾也只微微起伏一下。",
      en: "Soft as a west wind—gentle, buoyant motion barely stirring linen curtains or dry grass."
    },
    note: {
      zh: "源自希臘西風神 Zephyros，保留著典雅的詩意語氣。",
      en: "Literary adjective recalling Mediterranean spring breezes."
    },
    query: "\"zephyrous\" etymology Zephyr"
  },
  {
    id: "zenith",
    term: "Zenith",
    script: "",
    pron: "zee-nith",
    origin: { zh: "英文（阿拉伯語源）", en: "English" },
    tag: "light",
    meaning: {
      zh: "頭頂正上方天空最高的一點「天頂」，與腳下正對的 nadir（天底）遙遙貫穿整片宇宙。",
      en: "The highest point of sky directly overhead—quiet astronomical crest paired with nadir below."
    },
    note: {
      zh: "經古法語來自阿拉伯語 samt al-raʾs（「頭頂之路」），提醒人偶爾記得抬頭望正上方。",
      en: "From Arabic samt al-raʾs (“path over the head”); poetic peak of height and clarity."
    },
    query: "\"zenith\" nadir Arabic etymology"
  },
  {
    id: "nadir",
    term: "Nadir",
    script: "",
    pron: "nay-deer",
    origin: { zh: "英文（阿拉伯語源）", en: "English" },
    tag: "solitude",
    meaning: {
      zh: "天頂正對面的最低點「天底」——但也正因為抵達最低點，往後每一步抬頭都是往回升的路。",
      en: "The quiet lowest point directly underfoot—astronomical twin to zenith where climbing begins anew."
    },
    note: {
      zh: "源自阿拉伯語 naẓīr（「相對之處」），帶點誠實而平靜的透視感。",
      en: "From Arabic naẓīr al-samt (“opposite the zenith”); calm symbol of cyclical turning."
    },
    query: "\"nadir\" Arabic etymology"
  },
  {
    id: "umbra",
    term: "Umbra",
    script: "",
    pron: "uhm-brah",
    origin: { zh: "英文（拉丁語）", en: "English / Latin" },
    tag: "light",
    meaning: {
      zh: "日食或老樹底下最深沉完整的那一塊核心影子，靜靜守護著烈日無法逼近的清涼。",
      en: "The deepest, quietest heart of a shadow cast during an eclipse or beneath broad summer canopy."
    },
    note: {
      zh: "與四周半明半暗的「半影」（penumbra）成對，展現陰影其實也有柔和漸層。",
      en: "From Latin umbra (“shade”); distinguishes deep shadow core from delicate penumbra."
    },
    query: "\"umbra\" penumbra Latin etymology"
  },
  {
    id: "penumbra",
    term: "Penumbra",
    script: "",
    pron: "pi-nuhm-brah",
    origin: { zh: "英文（拉丁語）", en: "English / Latin" },
    tag: "light",
    meaning: {
      zh: "「幾乎是影子」——明與暗柔和交疊的半明半暗邊界，像傍晚書架旁那道慢慢模糊的光緣。",
      en: "The soft feathered edge where bright light dissolves gently into deep shadow—neither wholly one nor the other."
    },
    note: {
      zh: "源自拉丁語 paene（「幾乎」）＋umbra（影），提醒世間多數風景都住在這層柔和過渡帶。",
      en: "Literally “almost-shadow” (paene + umbra); evocative of nuanced boundaries."
    },
    query: "\"penumbra\" Latin paene umbra etymology"
  },
  {
    id: "pole-pole",
    term: "Pole pole",
    script: "Pole pole",
    pron: "poh-leh poh-leh",
    origin: { zh: "史瓦希利文", en: "Swahili" },
    tag: "solitude",
    meaning: {
      zh: "「慢慢來、慢慢走」——爬吉力馬札羅山與東非日常的溫柔鐵律，穩健呼吸比搶快更能抵達山頂。",
      en: "“Slowly, slowly”—East African mountain and daily rhythm honoring steady breath over rushing."
    },
    note: {
      zh: "坦尚尼亞與肯亞最常送給旅人的叮嚀：慢一步反而看得更遠。",
      en: "Beloved Swahili wisdom heard along trails, ferries, and calm market lanes alike."
    },
    query: "\"pole pole\" Swahili meaning"
  },
  {
    id: "harambee",
    term: "Harambee",
    script: "Harambee",
    pron: "hah-rahm-beh",
    origin: { zh: "史瓦希利文", en: "Swahili" },
    tag: "gathering",
    meaning: {
      zh: "「大家一起拉」——社區為建學校、修水井或幫助困難鄰居而自發攜手匯聚力量的互助精神。",
      en: "“All pull together”—communal mobilization bringing neighbors together to raise shared goods."
    },
    note: {
      zh: "成為肯亞國家格言，也體現東非深厚的彼此照料網絡。",
      en: "Kenyan national motto expressing grassroots collective generosity."
    },
    query: "\"harambee\" Swahili etymology Kenya"
  },
  {
    id: "amani",
    term: "Amani",
    script: "Amani",
    pron: "ah-mah-nee",
    origin: { zh: "史瓦希利文", en: "Swahili" },
    tag: "solitude",
    meaning: {
      zh: "和平、安穩與心中沒有急迫浪潮的舒暢靜謐，像清晨桑給巴爾平靜的淺藍海岸。",
      en: "Peace—calm security stretching serenely across harbors, courtyards, and unburdened minds."
    },
    note: {
      zh: "源自阿拉伯語 amān（平安庇護），在東非亦是極為溫柔常見的名字。",
      en: "Loanword from Arabic amān cherished across Swahili coasts and given names."
    },
    query: "\"amani\" Swahili peace etymology"
  },
  {
    id: "bahati",
    term: "Bahati",
    script: "Bahati",
    pron: "bah-hah-tee",
    origin: { zh: "史瓦希利文", en: "Swahili" },
    tag: "warmth",
    meaning: {
      zh: "恰巧落進掌心的微小幸運與好時機，像趕上最後一班船或忽然遇見一位微笑的舊識。",
      en: "Good fortune—gentle grace arriving unexpectedly at the right bend of the day."
    },
    note: {
      zh: "在東非日常與歌謠裡總與感恩相隨。",
      en: "Everyday Swahili expression pairing luck softly with quiet thankfulness."
    },
    query: "\"bahati\" Swahili meaning luck"
  },
  {
    id: "asante",
    term: "Asante",
    script: "Asante",
    pron: "ah-sahn-teh",
    origin: { zh: "史瓦希利文", en: "Swahili" },
    tag: "warmth",
    meaning: {
      zh: "真誠溫潤的「謝謝你」——加上 sana（非常）就成了沉穩而敞開胸懷的致謝。",
      en: "Warm “thank you”—offered simply across markets, kitchens, and mountain paths in East Africa."
    },
    note: {
      zh: "詞源可追溯至阿拉伯語 aḥsanta（「你做得真好」），把感謝化作對對方善意的看見。",
      en: "Linked to Arabic aḥsanta (“you have done well”), honoring kindness directly."
    },
    query: "\"asante\" Swahili etymology"
  },
  {
    id: "baraza",
    term: "Baraza",
    script: "Baraza",
    pron: "bah-rah-zah",
    origin: { zh: "史瓦希利文", en: "Swahili" },
    tag: "gathering",
    meaning: {
      zh: "桑給巴爾石屋門前沿街砌成的長長石凳廊台：傍晚老人坐下喝香料茶、說往事、問候每一位行人。",
      en: "Built-in stone veranda bench lining coastal Swahili doorways for evening tea and neighborhood talk."
    },
    note: {
      zh: "既屬建築細節，也成為東非社區開放透明會議與聊天文化的名字。",
      en: "Iconic architectural bench turning house thresholds into welcoming street parlors."
    },
    query: "\"baraza\" Zanzibar Swahili bench"
  },
  {
    id: "kanga",
    term: "Kanga",
    script: "Kanga",
    pron: "kahn-gah",
    origin: { zh: "史瓦希利文", en: "Swahili" },
    tag: "craft",
    meaning: {
      zh: "東非婦女披在肩上的鮮豔棉布，最特別的是布邊總印著一句機智詩意的生活諺語，讓衣著會說話。",
      en: "Colorful coastal cotton wrap bordered with a printed proverb—turning everyday cloth into quiet voice."
    },
    note: {
      zh: "每條 kanga 的諺語（jina）皆可表達祝福、思念、提醒或幽默。",
      en: "Historic East African textile tradition pairing bold pattern with poetic mottoes."
    },
    query: "\"kanga\" Swahili cloth proverb"
  },
  {
    id: "sawubona",
    term: "Sawubona",
    script: "Sawubona",
    pron: "sah-woo-boh-nah",
    origin: { zh: "祖魯語", en: "Zulu" },
    tag: "gathering",
    meaning: {
      zh: "「我（與我的祖先們）看見你了」——超越匆忙「哈囉」，鄭重確認眼前這個人的存在與尊嚴。",
      en: "“I see you”—literally plural (“we see you”), greeting someone with full presence and dignity."
    },
    note: {
      zh: "傳統回應是「Yebo, sawubona」（是的，我也看見你了），與 ubuntu 哲學一脈相承。",
      en: "Paired classically with yebo, grounding encounter in mutual recognition."
    },
    query: "\"sawubona\" Zulu greeting meaning"
  },
  {
    id: "omoluwabi",
    term: "Ọmọlúàbí",
    script: "Ọmọlúàbí",
    pron: "oh-moh-loo-ah-bee",
    origin: { zh: "約魯巴語", en: "Yoruba" },
    tag: "gathering",
    meaning: {
      zh: "約魯巴最高人格理想：誠實、謙遜、勤勉、說話有分寸，在他人看不見的地方依然待人寬厚。",
      en: "Person of quiet integrity—honoring courage, humility, honesty, hard work, and gentle respect."
    },
    note: {
      zh: "融合勇氣、善意、智慧與體面，成為西非教育與故事裡恆久的北極星。",
      en: "Foundational Yoruba philosophical ethic celebrating character over mere status."
    },
    query: "\"omoluabi\" Yoruba philosophy"
  },
  {
    id: "ase-yoruba",
    term: "Àṣẹ",
    script: "Àṣẹ",
    pron: "ah-sheh",
    origin: { zh: "約魯巴語", en: "Yoruba" },
    tag: "warmth",
    meaning: {
      zh: "蘊藏在萬物呼吸、歌聲、祝福與決心裡那股「讓美好成真」的溫柔生命力與共振。",
      en: "Vital creative force—the quiet power inside sincere words, rhythm, and blessing that makes things unfold."
    },
    note: {
      zh: "在西非與拉美（如巴西 axé）文化中常作溫暖祝福語：「願生命順流明亮」。",
      en: "Lives vividly across West Africa and the diaspora (e.g., Brazilian Portuguese axé)."
    },
    query: "\"ase\" Yoruba meaning axe Brazil"
  },
  {
    id: "teranga",
    term: "Teranga",
    script: "Teranga",
    pron: "teh-rahn-gah",
    origin: { zh: "沃洛夫語（塞內加爾）", en: "Wolof" },
    tag: "gathering",
    meaning: {
      zh: "塞內加爾人刻進骨子裡的寬厚好客：即便只有一盤簡樸米飯，也笑著說「再加一雙碗筷就好」。",
      en: "Warm Senegalese hospitality—stretching a simple shared pot gracefully so no stranger eats alone."
    },
    note: {
      zh: "塞內加爾因此被親切稱為「Pays de la Teranga」（款待之國）。",
      en: "Defining national ethos of Senegal welcoming guests as honored family."
    },
    query: "\"teranga\" Wolof Senegal hospitality"
  },
  {
    id: "sankofa",
    term: "Sankofa",
    script: "Sankofa",
    pron: "sahn-koh-fah",
    origin: { zh: "阿坎語／特威語（迦納）", en: "Akan / Twi" },
    tag: "memory",
    meaning: {
      zh: "「回頭去取回那樣寶貴的東西並非不可」：一隻轉頭叼住背上金蛋的鳥，提醒前行前別忘記來路。",
      en: "“Go back and fetch it”—symbolized by a bird glancing backward so heritage lights the step ahead."
    },
    note: {
      zh: "西非阿丁克拉（Adinkra）經典符號之一，溫柔教導我們把過去的智慧收進行囊。",
      en: "Iconic Ghanaian Adinkra symbol linking memory thoughtfully with future growth."
    },
    query: "\"sankofa\" Twi Adinkra meaning"
  },
  {
    id: "tizita",
    term: "Tizita",
    script: "ትዝታ",
    pron: "tee-zee-tah",
    origin: { zh: "阿姆哈拉語（衣索比亞）", en: "Amharic" },
    tag: "memory",
    meaning: {
      zh: "衣索比亞最具代表性的思念曲調與情緒詞：在溫柔薩克斯風與五聲音階裡，安靜回望已逝舊時光。",
      en: "Bittersweet remembrance—a soulful Ethiopian memory mood and iconic five-note ballad tradition."
    },
    note: {
      zh: "類似葡萄牙 fado 與美國 blues，把懷念與感恩揉進緩慢搖曳的旋律裡。",
      en: "Deeply loved Ethiopian musical genre and emotional word for fond nostalgia."
    },
    query: "\"tizita\" Amharic nostalgia music"
  },
  {
    id: "bunna",
    term: "Buna",
    script: "ቡና",
    pron: "boo-nah",
    origin: { zh: "阿姆哈拉語（衣索比亞）", en: "Amharic" },
    tag: "gathering",
    meaning: {
      zh: "衣索比亞「咖啡儀式」：現烘綠咖啡豆、撒上乳香與青草，連泡三輪（abol、tona、baraka）聊滿午後。",
      en: "Ceremonial Ethiopian coffee roasted over coals on fresh grass—poured across three unhurried rounds."
    },
    note: {
      zh: "咖啡故鄉最莊重的款待方式，把日常一杯提神飲品還原成鄰里相聚的慢時光。",
      en: "Origin-land hospitality turning roasting, scent, and three pours into shared rhythm."
    },
    query: "\"Ethiopian coffee ceremony\" buna baraka"
  },
  {
    id: "nabad",
    term: "Nabad",
    script: "Nabad",
    pron: "nah-bahd",
    origin: { zh: "索馬利亞語", en: "Somali" },
    tag: "solitude",
    meaning: {
      zh: "既是「和平與寧靜」，也是街頭日常問候語「Ma nabad baa?」（一切安好平靜嗎？）。",
      en: "Peace and quiet well-being—woven seamlessly into ordinary Somali greetings of calm inquiry."
    },
    note: {
      zh: "在詩歌傳統悠久的索馬利亞文化裡，安寧總是所有祝福的第一句。",
      en: "Everyday greeting word framing serenity as the baseline wish for kin."
    },
    query: "\"nabad\" Somali peace greeting"
  },
  {
    id: "kora-west",
    term: "Kora",
    script: "Kora",
    pron: "koh-rah",
    origin: { zh: "曼丁卡語（西非）", en: "Mandinka" },
    tag: "memory",
    meaning: {
      zh: "以大葫蘆與二十一條琴弦製成的西非豎琴魯特琴，清澈如流水的聲音在幾百年間守住家族史與詩歌。",
      en: "Twenty-one-string gourd harp of West Africa whose cascading notes guard centuries of oral memory."
    },
    note: {
      zh: "由世襲說書樂師（griot / jeli）彈唱，音色既透亮又帶著暮色水波般的靜謐。",
      en: "Iconic West African instrument played by griots (jelis) preserving living histories."
    },
    query: "\"kora\" West African griot instrument"
  },
  {
    id: "indaba",
    term: "Indaba",
    script: "Indaba",
    pron: "een-dah-bah",
    origin: { zh: "祖魯語・科薩語", en: "Zulu / Xhosa" },
    tag: "gathering",
    meaning: {
      zh: "在樹蔭底下坐下來不急著投票或拍板，讓每個聲音都有機會被好好聽見的社區長談會議。",
      en: "A calm community council—gathering beneath shade so every voice gets heard patiently before deciding."
    },
    note: {
      zh: "重點不在辯論贏家，而在把關係與共識一起安穩留住。",
      en: "Traditional southern African dialogue form valuing consensus and respectful listening."
    },
    query: "\"indaba\" Zulu Xhosa meaning"
  },
  {
    id: "moyo",
    term: "Moyo",
    script: "Moyo",
    pron: "moh-yoh",
    origin: { zh: "史瓦希利文・修納語", en: "Swahili / Shona" },
    tag: "warmth",
    meaning: {
      zh: "「心」——在東非與南非許多語言裡同指那顆會疼、會記得善意、也懂得寬恕的溫熱心臟。",
      en: "Heart—shared Bantu root spanning courage, feeling, warmth, and honest intent across regions."
    },
    note: {
      zh: "日常一句「kwa moyo mmoja」（同心同德），聽起來就充滿踏實力量。",
      en: "Widely shared Bantu word anchoring phrases of sincerity and kinship."
    },
    query: "\"moyo\" Bantu heart meaning"
  },
  {
    id: "onye-aghala",
    term: "Onye aghala nwanne ya",
    script: "",
    pron: "oh-nyeh ah-ghah-lah nwah-nyeh yah",
    origin: { zh: "伊博語（奈及利亞）", en: "Igbo" },
    tag: "gathering",
    meaning: {
      zh: "「別把你的手足落在後面」——像鳥群一起飛行、旅伴互相等待一樣，確保沒有人被迫獨自面對黑夜。",
      en: "“Leave no sibling behind”—a traditional Igbo ethic of shared pacing and looking back for companions."
    },
    note: {
      zh: "體現西非社群重視同行溫度勝過單打獨鬥搶先抵達的智慧。",
      en: "Beloved Igbo proverb grounding everyday solidarity and collective care."
    },
    query: "\"onye aghala nwanne ya\" Igbo meaning"
  },
  {
    id: "kaay",
    term: "Kaay",
    script: "Kaay",
    pron: "kye",
    origin: { zh: "沃洛夫語（塞內加爾）", en: "Wolof" },
    tag: "gathering",
    meaning: {
      zh: "「快過來吧」——街邊永遠敞開的手勢，招呼過路朋友坐上小凳子分享三小杯薄荷甜茶（ataya）。",
      en: "“Come over”—a casual warm invitation drawing friends beside three slow rounds of sweet mint tea."
    },
    note: {
      zh: "簡單的招呼詞裡藏著整個西非街頭不設防備的善意。",
      en: "Everyday Wolof warmth paired closely with Senegalese ataya tea hospitality."
    },
    query: "\"ataya\" Senegal mint tea teranga"
  },
  {
    id: "ayni",
    term: "Ayni",
    script: "Ayni",
    pron: "eye-nee",
    origin: { zh: "克丘亞語（安地斯）", en: "Quechua" },
    tag: "gathering",
    meaning: {
      zh: "「今日為你，明日為我」——安地斯山脈跨越千年的神聖互惠精神：對鄰人、也對滋養人類的大地。",
      en: "“Today for you, tomorrow for me”—Andean reciprocity linking neighbors and the living mountain earth."
    },
    note: {
      zh: "不計冷冰冰利息，而是在世代之間讓善意與勞動溫柔循環。",
      en: "Core Inca and contemporary Andean ethic uniting solidarity and ecological respect."
    },
    query: "\"ayni\" Quechua reciprocity Andes"
  },
  {
    id: "pachamama",
    term: "Pachamama",
    script: "Pachamama",
    pron: "pah-chah-mah-mah",
    origin: { zh: "克丘亞語・艾馬拉語", en: "Quechua / Aymara" },
    tag: "nature",
    meaning: {
      zh: "安地斯原住民對「大地母親／時間與空間之母」的敬稱，提醒人我們只是借住在祂溫暖掌心裡的客人。",
      en: "Andean Mother Earth—uniting living soil, cycles of time, and quiet reverence in one word."
    },
    note: {
      zh: "「pacha」同時意指大地與時間，提醒人季節與土地本來就是同一個生命。",
      en: "Combines pacha (“world/time/era”) and mama (“mother”), honored across the Andes."
    },
    query: "\"Pachamama\" Quechua etymology"
  },
  {
    id: "sumak-kawsay",
    term: "Sumak kawsay",
    script: "Sumak kawsay",
    pron: "soo-mahk kow-sye",
    origin: { zh: "克丘亞語", en: "Quechua" },
    tag: "warmth",
    meaning: {
      zh: "「美好的生活」——不是無限囤積財富，而是吃得安穩、社群融洽、呼吸乾淨山風且與自然保持平衡。",
      en: "“Good living”—quiet fullness rooted in community harmony, clean water, and balance rather than excess."
    },
    note: {
      zh: "厄瓜多與玻利維亞皆曾將此古老原住民智慧寫入憲法對話之中。",
      en: "Andean philosophy (Spanish buen vivir) challenging endless accumulation."
    },
    query: "\"sumak kawsay\" Quechua buen vivir"
  },
  {
    id: "mitakuye-oyasin",
    term: "Mitákuye Oyás’iŋ",
    script: "Mitákuye Oyás’iŋ",
    pron: "mee-tah-koo-yeh oh-yah-seen",
    origin: { zh: "拉科塔語（北美原住民）", en: "Lakota" },
    tag: "nature",
    meaning: {
      zh: "「我們全都是彼此的親人」——不只指人類，也涵蓋松樹、石頭、河流、飛鳥與吹過草原的長風。",
      en: "“All my relations”—a quiet Lakota worldview weaving people, rivers, stone, wind, and wildlife into kin."
    },
    note: {
      zh: "既是祈禱也是日常視角：提醒我們從來不是孤立站在一片無情物質之上。",
      en: "Foundational Lakota phrase expressing deep kinship across the living world."
    },
    query: "\"Mitakuye Oyasin\" Lakota meaning"
  },
  {
    id: "mni-wiconi",
    term: "Mní Wičhóni",
    script: "Mní Wičhóni",
    pron: "mnee wee-choh-nee",
    origin: { zh: "拉科塔語", en: "Lakota" },
    tag: "nature",
    meaning: {
      zh: "「水就是生命」——短短兩個詞提醒所有城市與河流，清澈流動的水源是一切呼吸的前提。",
      en: "“Water is life”—two crisp Lakota words honoring rivers and rainfall as the quiet pulse of survival."
    },
    note: {
      zh: "簡單莊重，在現代環境思辨中喚回人類對水的最初謙遜。",
      en: "Concise enduring Lakota affirmation of stewardship toward waterways."
    },
    query: "\"Mni Wiconi\" Lakota water meaning"
  },
  {
    id: "minobimaadiziwin",
    term: "Mino-bimaadiziwin",
    script: "Mino-bimaadiziwin",
    pron: "mee-noh bee-mah-dee-zee-win",
    origin: { zh: "奧吉布韋語（北美原住民）", en: "Ojibwe" },
    tag: "warmth",
    meaning: {
      zh: "「以善美而有節制的方式行走於生命之中」——留意自己的腳步是否輕盈，是否留給後代一片清林。",
      en: "“Living the good life”—walking attentively with kindness, gratitude, and calm responsibility."
    },
    note: {
      zh: "與北歐平衡觀及南美 sumak kawsay 跨大陸彼此呼應的人類共同理想。",
      en: "Central Anishinaabe/Ojibwe teaching balancing health, community, and land."
    },
    query: "\"mino-bimaadiziwin\" Ojibwe meaning"
  },
  {
    id: "yollotl",
    term: "Yōllōtl",
    script: "Yōllōtl",
    pron: "yoh-llohtl",
    origin: { zh: "納瓦特爾語（阿茲特克）", en: "Nahuatl" },
    tag: "warmth",
    meaning: {
      zh: "納瓦特爾語裡的「心」，詞根原與「運動、生命脈動」（ōllin）緊密相連——有跳動才有活著。",
      en: "Heart—etymologically bound to Nahuatl ōllin (“movement”), honoring life as quiet living pulse."
    },
    note: {
      zh: "衍生詞 yōlīcia 與美麗的雙聯詞「in xōchitl in cuīcatl」（花與歌，指詩歌與真誠）並列詩史。",
      en: "Connected to ōllin (“motion”); anchors Aztec lyric metaphors of feeling and truth."
    },
    query: "\"yollotl\" Nahuatl etymology ollin"
  },
  {
    id: "xochitl-cuicatl",
    term: "In xōchitl in cuīcatl",
    script: "In xōchitl in cuīcatl",
    pron: "een shoh-cheetl een kwee-kahtl",
    origin: { zh: "納瓦特爾語", en: "Nahuatl" },
    tag: "craft",
    meaning: {
      zh: "「花朵與歌聲」——古代納瓦特爾詩人用來指稱「詩、藝術與心靈裡最真誠的微光」的溫柔暗號。",
      en: "“Flower and song”—classical Nahuatl metaphor naming poetry, art, and truth spoken honestly."
    },
    note: {
      zh: "15 世紀詩人 Nezahualcóyotl 曾詠嘆世間萬物皆短暫，唯有「花與歌」得以短暫抵抗遺忘。",
      en: "Signature difrasismo (paired metaphor) celebrating poetic beauty amid impermanence."
    },
    query: "\"in xochitl in cuicatl\" Nahuatl"
  },
  {
    id: "tekoha",
    term: "Tekohá",
    script: "Tekohá",
    pron: "teh-koh-hah",
    origin: { zh: "瓜拉尼語（南美）", en: "Guarani" },
    tag: "nature",
    meaning: {
      zh: "「我們得以好好生活的地方」——不只是土地座標，而是整片森林、水源、語言與祖先記憶共生的家園。",
      en: "“Where we are who we are”—a living home binding forest, clean rivers, kin, and language together."
    },
    note: {
      zh: "與 teko（「存在的方式／生命」）相通，說明沒有健康土地就很難安放完整靈魂。",
      en: "Core Guarani worldview linking place inextricably with cultural identity."
    },
    query: "\"tekoha\" Guarani meaning place"
  },
  {
    id: "pora",
    term: "Porã",
    script: "Porã",
    pron: "poh-rahn",
    origin: { zh: "瓜拉尼語", en: "Guarani" },
    tag: "light",
    meaning: {
      zh: "在巴拉圭與阿根廷北部耳熟能詳的柔和詞：美好、善良、明亮、順心，也用來祝福「祝你一路好」。",
      en: "Lovely, good, gentle—spanning aesthetic beauty, kind hearts, and clear easy weather."
    },
    note: {
      zh: "瓜拉尼語至今仍是巴拉圭官方雙語之一，讓古老雨林音色活在每日問候裡。",
      en: "Everyday Guarani warmth alive across Paraguay and northern Argentina."
    },
    query: "\"pora\" Guarani meaning beautiful"
  },
  {
    id: "sila",
    term: "Sila",
    script: "ᓯᓚ",
    pron: "see-lah",
    origin: { zh: "因紐特語（Inuktitut）", en: "Inuit (Inuktitut)" },
    tag: "nature",
    meaning: {
      zh: "同時涵蓋「天氣、天空、大氣」與「覺察力、智慧」——極圈文化認定看懂風雪就是學會理解世界。",
      en: "Unites “weather/open sky” with “awareness and wisdom”—knowing wind and ice as living intelligence."
    },
    note: {
      zh: "字根與寂靜的戶外呼吸相通，把「聰明」寫成了對環境的溫柔敏銳。",
      en: "Profound Inuit concept linking meteorology directly to calm human judgment."
    },
    query: "\"sila\" Inuit weather wisdom"
  },
  {
    id: "avatittinnik",
    term: "Avatittinnik",
    script: "ᐊᕙᑎᑦᑎᓐᓂᒃ",
    pron: "ah-vah-teet-teen-neek",
    origin: { zh: "因紐特語（Inuktitut）", en: "Inuit (Inuktitut)" },
    tag: "nature",
    meaning: {
      zh: "「我們周圍環繞的一切」——提醒人們冰雪、海豹、苔原與自己共享同一條脆弱而珍貴的呼吸線。",
      en: "“Everything surrounding us”—ecological respect framing Arctic sea, ice, and neighbor as one circle."
    },
    note: {
      zh: "常用於因紐特環境倫理語境，呼應「珍惜你借住的世界」。",
      en: "Inuit environmental stewardship principle emphasizing humble coexistence."
    },
    query: "\"Inuit environmental stewardship\" avatittinnik"
  },
  {
    id: "mate",
    term: "Mate",
    script: "Mate",
    pron: "mah-teh",
    origin: { zh: "瓜拉尼語・西班牙文", en: "Guarani / South American" },
    tag: "gathering",
    meaning: {
      zh: "南美草原上彼此輪流傳遞的那一只瑪黛茶葫蘆杯：用同一根金屬吸管喝完再回傳，分享的不只是茶，是信任。",
      en: "Shared gourd of warm yerba mate passed slowly hand to hand—turning bitter leaf into circle warmth."
    },
    note: {
      zh: "詞源源自克丘亞語 mati（「葫蘆容器」），烏拉圭、阿根廷與巴拉圭人幾乎離不開它。",
      en: "From Quechua mati (“gourd”); daily anchor of unhurried South American friendship."
    },
    query: "\"yerba mate\" Quechua mati etymology"
  },
  {
    id: "festina-lente",
    term: "Festina lente",
    script: "",
    pron: "fehs-tee-nah lehn-teh",
    origin: { zh: "拉丁文", en: "Latin" },
    tag: "solitude",
    meaning: {
      zh: "「慢慢地加快腳步」——不要匆忙失誤，也不必原地拖延，維持既清醒又從容的前進節奏。",
      en: "“Make haste slowly”—moving with steady calm urgency so care is never sacrificed to hurry."
    },
    note: {
      zh: "古羅馬奧古斯都皇帝鍾愛的座右銘，也是文藝復興威尼斯印刷家阿爾杜斯（Aldus）的書徽精神。",
      en: "Favorite motto of Emperor Augustus and Aldus Manutius’ dolphin-and-anchor mark."
    },
    query: "\"festina lente\" Latin Augustus Aldus"
  },
  {
    id: "carpe-diem",
    term: "Carpe diem",
    script: "",
    pron: "kahr-peh dee-ehm",
    origin: { zh: "拉丁文", en: "Latin" },
    tag: "light",
    meaning: {
      zh: "原意並非狂歡揮霍，而是像輕手「摘下熟透的一枚果子」那般，溫柔珍惜眼前這一個晴朗的日子。",
      en: "“Pluck the day”—gentle invitation to savor the ripe present hour like fruit from a low branch."
    },
    note: {
      zh: "典出古羅馬詩人賀拉斯（Horace）《頌歌》，本義遠比現代口號安靜優雅得多。",
      en: "From Horace’s Odes; literally “pluck/harvest” (carpe) rather than aggressively seize."
    },
    query: "\"carpe diem\" Horace pluck etymology"
  },
  {
    id: "otium",
    term: "Otium",
    script: "",
    pron: "oh-tee-uhm",
    origin: { zh: "拉丁文", en: "Latin" },
    tag: "solitude",
    meaning: {
      zh: "不是懶惰空轉，而是放下公務後專門留給閱讀、寫信、散步、思考與友情的「豐饒餘暇」。",
      en: "Productive, contemplative leisure—quiet time reserved purposefully for books, gardens, and thought."
    },
    note: {
      zh: "與商業忙碌 negotium（字面「沒有餘暇」）相對，見證古羅馬如何把留白視為公民修養。",
      en: "Antonym of negotium (“not-leisure” = business), honoring restorative solitude."
    },
    query: "\"otium\" negotium Latin etymology"
  },
  {
    id: "amor-fati",
    term: "Amor fati",
    script: "",
    pron: "ah-mohr fah-tee",
    origin: { zh: "拉丁文", en: "Latin" },
    tag: "warmth",
    meaning: {
      zh: "「愛上發生的這一切」——不只是咬牙忍耐突如其來的雨天或轉折，而是把它也溫柔擁進自己的人生畫幅裡。",
      en: "“Love of fate”—receiving unexpected detours and gray weather warmly rather than fighting them bitterly."
    },
    note: {
      zh: "雖源自斯多葛精神並由尼采鑄為拉丁短語，卻仍是一劑極為安靜寬厚的轉念。",
      en: "Latin phrase crystallized by Friedrich Nietzsche echoing Stoic acceptance."
    },
    query: "\"amor fati\" Stoic Nietzsche etymology"
  },
  {
    id: "tabula-rasa",
    term: "Tabula rasa",
    script: "",
    pron: "tah-boo-lah rah-sah",
    origin: { zh: "拉丁文", en: "Latin" },
    tag: "light",
    meaning: {
      zh: "「刮淨的蠟版」——每一個新清晨與新筆記本的第一頁，都安靜允許人放下昨天的筆跡重新開始。",
      en: "“Scraped tablet”—a calm clean wax slate offering fresh grace to begin again unburdened."
    },
    note: {
      zh: "古羅馬人日常以細尖筆書寫於蜂蠟板上，抹平後便可重新書寫。",
      en: "Metaphor drawn from reusable Roman wax tablets smoothed gently for new text."
    },
    query: "\"tabula rasa\" Latin wax tablet"
  },
  {
    id: "terra-incognita",
    term: "Terra incognita",
    script: "",
    pron: "teh-rah een-kohg-nee-tah",
    origin: { zh: "拉丁文", en: "Latin" },
    tag: "wander",
    meaning: {
      zh: "古老航海地圖上的留白角落——「尚未被探知的土地」，同時也象徵還沒走過的新生活與陌生小巷。",
      en: "“Unknown land”—blank spaces left humbly on old charts inviting curious footsteps ahead."
    },
    note: {
      zh: "提醒人不知道並不可怕，那往往正是冒險與風景開始的地方。",
      en: "Classic cartographic inscription welcoming honest wonder at the uncharted."
    },
    query: "\"terra incognita\" map Latin etymology"
  },
  {
    id: "aureus",
    term: "Aureus",
    script: "",
    pron: "ow-reh-uhs",
    origin: { zh: "拉丁文", en: "Latin" },
    tag: "light",
    meaning: {
      zh: "拉丁文裡的「金色」：指傍晚最後半小時將石牆與麥田染成蜂蜜色的光線，也是溫厚珍貴的歲月。",
      en: "Golden—evoking amber late-day sheen over limestone walls and cherished, generous years."
    },
    note: {
      zh: "源自 aurum（金），也是元素符號 Au 與法文「晨曦」靈感裡共享的溫暖光澤。",
      en: "Root of “aureole” and chemical symbol Au; glows across classical poetry."
    },
    query: "\"aureus\" Latin gold etymology"
  },
  {
    id: "lumen",
    term: "Lumen",
    script: "",
    pron: "loo-mehn",
    origin: { zh: "拉丁文", en: "Latin" },
    tag: "light",
    meaning: {
      zh: "不刺眼的柔和亮光、窗口、以及讓眼睛終於看得清眼前道路的那一道微光束。",
      en: "Light—both soft brightness pouring through an open window and lucid quiet clarity."
    },
    note: {
      zh: "成為現代光通量物理單位，卻依舊保留著拉丁文裡「眼睛之窗」的溫柔聯想。",
      en: "Now an SI light unit; originally named daylight, openings, and gentle sight."
    },
    query: "\"lumen\" Latin light etymology"
  },
  {
    id: "silentium",
    term: "Silentium",
    script: "",
    pron: "see-lehn-tee-uhm",
    origin: { zh: "拉丁文", en: "Latin" },
    tag: "solitude",
    meaning: {
      zh: "古修道院迴廊與老圖書館裡受人保護的寂靜：讓翻頁聲、鳥叫與自己的心跳重新變得聽得見。",
      en: "Protected silence—calm quiet kept thoughtfully so subtle thoughts and distant chimes can breathe."
    },
    note: {
      zh: "並非懲罰性的禁言，而是替喧鬧腦袋打開的安靜庇護罩。",
      en: "From Latin silēre (“to be still/calm”); roots English “silence.”"
    },
    query: "\"silentium\" Latin silence etymology"
  },
  {
    id: "amicus",
    term: "Amicus",
    script: "",
    pron: "ah-mee-kuhs",
    origin: { zh: "拉丁文", en: "Latin" },
    tag: "gathering",
    meaning: {
      zh: "源自拉丁語「去愛／去珍視」（amare）：所謂朋友，就是那個在你安靜時仍讓人放心的人。",
      en: "Friend—rooted directly in amāre (“to cherish”), the quiet kinship anchoring Italian amico and French ami."
    },
    note: {
      zh: "西塞羅在《論友誼》中寫道，友誼能把喜悅加倍、把哀愁分半。",
      en: "Ancestor of Romance words for friend; celebrated by Cicero in De Amicitia."
    },
    query: "\"amicus\" Cicero De Amicitia Latin"
  },
  {
    id: "pax",
    term: "Pax",
    script: "",
    pron: "pahks",
    origin: { zh: "拉丁文", en: "Latin" },
    tag: "solitude",
    meaning: {
      zh: "短短三個字母的「平靜與和平」，字根卻與「締結約定、讓鬆動之處穩固下來」緊緊相扣。",
      en: "Peace—rooted in harmony and quiet steadiness, anchoring peaceable evenings and settled truces."
    },
    note: {
      zh: "與英文 peace、法文 paix、義大利文 pace 一脈相傳，讀來短促卻沉穩。",
      en: "Ancestor of peace, paix, and pace; tied etymologically to calm accord."
    },
    query: "\"pax\" Latin peace etymology"
  },
  {
    id: "veritas",
    term: "Veritas",
    script: "",
    pron: "veh-ree-tahs",
    origin: { zh: "拉丁文", en: "Latin" },
    tag: "light",
    meaning: {
      zh: "清澈不加偽裝的真實與誠懇，像早晨涼水那樣乾淨、或許微涼卻總讓人踏實安心。",
      en: "Unadorned truth—candor calm and transparent as cold spring water on an honest morning."
    },
    note: {
      zh: "許多古老大學與圖書館選用此字，提醒探索終究是為了更靠近真實。",
      en: "Classic Latin emblem of steady, unhurried honesty and clarity."
    },
    query: "\"veritas\" Latin truth etymology"
  },
  {
    id: "memorabilia",
    term: "Memorabilia",
    script: "",
    pron: "meh-moh-rah-bee-lee-ah",
    origin: { zh: "拉丁文", en: "Latin" },
    tag: "memory",
    meaning: {
      zh: "「值得被記住的事物」——不必價值連城，也許只是舊海報、簽名書頁或外婆留下的一把舊湯匙。",
      en: "“Things worthy of remembering”—humble souvenirs keeping cherished voices and ordinary chapters vivid."
    },
    note: {
      zh: "來自拉丁語 memorare（「喚起記憶」），教人溫柔收藏生命裡的小證據。",
      en: "Neuter plural of memorābilis (“memorable”), uniting nostalgia and keepsakes."
    },
    query: "\"memorabilia\" Latin etymology"
  },
  {
    id: "tempus-fugit",
    term: "Tempus fugit",
    script: "",
    pron: "tehm-poos foo-geet",
    origin: { zh: "拉丁文", en: "Latin" },
    tag: "memory",
    meaning: {
      zh: "「時間像飛鳥般掠過」——常常悄悄刻在歐洲古老鐘樓與懷錶上，不為嚇人，只為提醒珍惜眼前。",
      en: "“Time flees”—quiet inscription on antique sundials and watches, inviting tenderness toward this hour."
    },
    note: {
      zh: "出自古羅馬詩人維吉爾《農事詩》，原句更柔：「不可追回的光陰飛逝」。",
      en: "From Virgil’s Georgics; gentle reminder to notice fleeting ordinary light."
    },
    query: "\"tempus fugit\" Virgil Georgics"
  },
  {
    id: "anima",
    term: "Anima",
    script: "",
    pron: "ah-nee-mah",
    origin: { zh: "拉丁文", en: "Latin" },
    tag: "nature",
    meaning: {
      zh: "「一口呼吸、一陣風」：拉丁文把呼吸的氣流與活生生的靈魂融為同一個溫柔詞根。",
      en: "“Breath” and “soul”—ancient root recognizing that being alive begins with quiet inhaling."
    },
    note: {
      zh: "與希臘語 anemos（風）同源，延伸出 animate（賦予生命）與 animal（有呼吸的生靈）。",
      en: "Cognate with Greek anemos (“wind”); reminds us spirit began as simple breath."
    },
    query: "\"anima\" Latin breath etymology"
  },
  {
    id: "lux",
    term: "Lux",
    script: "",
    pron: "looks",
    origin: { zh: "拉丁文", en: "Latin" },
    tag: "light",
    meaning: {
      zh: "明亮、直接、溫暖的日光或燭光，常與幽靜柔和的 lumen 並稱，共同照亮書房與地平線。",
      en: "Bright, radiant light—clear sunlit clarity standing boldly beside softer reflective lumen."
    },
    note: {
      zh: "詞音簡潔透明，今日仍作照度單位留存於日常生活科學裡。",
      en: "Root of “lucid,” “luminous,” and modern photometric measurement."
    },
    query: "\"lux\" Latin light etymology"
  },
  {
    id: "tashi-delek",
    term: "Tashi Delek",
    script: "བཀྲ་ཤིས་བདེ་ལེགས།",
    pron: "tah-shee deh-lehk",
    origin: { zh: "藏文", en: "Tibetan" },
    tag: "warmth",
    meaning: {
      zh: "高原上遇見陌生人與親友時雙手微合的祝福：「願吉祥、願平安、願今日順遂無憂」。",
      en: "Traditional Tibetan blessing of auspiciousness, good fortune, and gentle well-being for the journey."
    },
    note: {
      zh: "既作見面問候也作告別祝願，帶著雪山空氣般清透真摯的溫度。",
      en: "Cherished everyday greeting across Tibet, Ladakh, Bhutan, and Himalayan valleys."
    },
    query: "\"Tashi Delek\" Tibetan meaning"
  },
  {
    id: "khatag",
    term: "Khata",
    script: "ཁ་བཏགས།",
    pron: "khah-tah",
    origin: { zh: "藏文", en: "Tibetan" },
    tag: "gathering",
    meaning: {
      zh: "迎賓與送行時雙手獻上的純白絲綢哈達，潔白如雪山白雲，象徵毫無雜質的尊重與平安祝願。",
      en: "Pure silk ceremonial scarf offered warmly to welcome guests, bless departures, and honor kindness."
    },
    note: {
      zh: "折疊後雙手奉上，不在昂貴而在那份平靜無垢的心意。",
      en: "Himalayan tradition expressing pure intention, respect, and safe travels."
    },
    query: "\"khata\" Tibetan scarf tradition"
  },
  {
    id: "lungta",
    term: "Lungta",
    script: "རླུང་རྟ།",
    pron: "loong-tah",
    origin: { zh: "藏文", en: "Tibetan" },
    tag: "wander",
    meaning: {
      zh: "「風馬旗」：五色方巾掛在山口與橋頭，藏人溫柔相信每一次高山強風吹拂，就把祝福送往四方。",
      en: "“Wind horse”—five-colored prayer flags strung across passes so mountain wind carries quiet wishes."
    },
    note: {
      zh: "青、白、紅、綠、黃五色分別對應天空、風雲、火焰、水流與大地。",
      en: "Literally “wind-horse”; turns fierce alpine gales into gentle messengers of goodwill."
    },
    query: "\"lungta\" Tibetan wind horse flags"
  },
  {
    id: "ger",
    term: "Ger",
    script: "гэр",
    pron: "gehr",
    origin: { zh: "蒙古文", en: "Mongolian" },
    tag: "warmth",
    meaning: {
      zh: "「家」：不用一根鐵釘的白色羊毛氈圓頂帳篷，半天便能順應季節收起遷往新草場，天窗正對銀河。",
      en: "“Home”—nomadic felt-and-lattice round dwelling pitched smoothly across open steppe under one skylight."
    },
    note: {
      zh: "亦稱為 yurt（源自突厥語）；圓形結構讓寒風繞流、爐火居中均勻溫暖每個人。",
      en: "UNESCO-recognized traditional dwelling crafted seamlessly to fold with seasons."
    },
    query: "\"ger\" Mongolian home architecture"
  },
  {
    id: "zaya",
    term: "Zaya",
    script: "заяа",
    pron: "zah-yah",
    origin: { zh: "蒙古文", en: "Mongolian" },
    tag: "memory",
    meaning: {
      zh: "蒙古草原上溫柔談起「命運與緣分」的詞彙：像馬背上的雲影與季風，既有安排也保留寬闊自由。",
      en: "Destiny and quiet fortune—flowing gently like wind across wide Mongolian grasslands."
    },
    note: {
      zh: "常出現於長調民歌（urtin duu）裡，音色遼闊得彷彿能望見數十里外的地平線。",
      en: "Resonant motif in Mongolian long-song (urtin duu) poetry and reflection."
    },
    query: "\"zaya\" Mongolian fate meaning"
  },
  {
    id: "urtin-duu",
    term: "Urtin duu",
    script: "уртын дуу",
    pron: "oor-teen doo",
    origin: { zh: "蒙古文", en: "Mongolian" },
    tag: "wander",
    meaning: {
      zh: "「長調」：每個音節都像草原的風一樣拉得極長極遠，在無牆天地間迴盪出遼闊與蒼茫。",
      en: "“Long song”—traditional Mongolian vocal lines stretched gracefully across vast open horizons."
    },
    note: {
      zh: "2005 年列入聯合國無形文化遺產，無伴奏清唱就能聽出草原與夕陽的尺度。",
      en: "UNESCO-listed heritage famed for sustained lyrical phrasing mirroring steppe space."
    },
    query: "\"urtin duu\" Mongolian long song UNESCO"
  },
  {
    id: "bayan",
    term: "Bayan",
    script: "баян / بايان",
    pron: "bah-yahn",
    origin: { zh: "蒙古文・突厥語", en: "Mongolian / Turkic" },
    tag: "warmth",
    meaning: {
      zh: "不只是金錢富有，更是草原肥美、雨露適時、家人健康與馬匹安穩的那種「圓滿豐足」。",
      en: "Abundance—originally describing lush pastures, healthy herds, and generous skies rather than coin."
    },
    note: {
      zh: "橫跨中亞與東亞地名與祝福語，提醒真正富裕的源頭是大自然與彼此的平安。",
      en: "Ancient steppe word valuing natural plenty and shared well-being."
    },
    query: "\"bayan\" Turkic Mongolian etymology"
  },
  {
    id: "dastarkhan",
    term: "Dastarkhān",
    script: "دسترخوان / дастарқан",
    pron: "dahs-tahr-khahn",
    origin: { zh: "波斯文・哈薩克文・中亞", en: "Central Asian / Persian" },
    tag: "gathering",
    meaning: {
      zh: "「鋪在地板上的那塊長桌布」：只要布一攤開，茶、饢餅、杏乾與笑聲就讓旅人卸下所有防備。",
      en: "Traditional hospitality cloth spread across carpets—anchoring bread, dried apricots, tea, and warmth."
    },
    note: {
      zh: "從哈薩克草原到印度宮廷，一張布就是移動的家與最溫柔的邊界。",
      en: "Literally “meal-cloth”; beloved social heart across Silk Road households."
    },
    query: "\"dastarkhan\" Central Asian hospitality"
  },
  {
    id: "tunduk",
    term: "Tündük",
    script: "түндүк",
    pron: "toon-dook",
    origin: { zh: "吉爾吉斯文", en: "Kyrgyz" },
    tag: "light",
    meaning: {
      zh: "氈房頂端那一只交叉木環天窗：白天迎接陽光與雲彩，夜晚讓躺在地上的人直接仰望星空。",
      en: "The crowned wooden skylight ring topping a Kyrgyz yurt—framing daytime clouds and night stars."
    },
    note: {
      zh: "不僅是建築核心，更象徵「家人共同守住的一片頭頂天空」，印在吉爾吉斯國旗中央。",
      en: "Architectural emblem of home, light, and shared sky adorning the Kyrgyz flag."
    },
    query: "\"tunduk\" Kyrgyz yurt skylight"
  },
  {
    id: "suyunshi",
    term: "Süyinshi",
    script: "сүйінші",
    pron: "soo-yeen-shee",
    origin: { zh: "哈薩克文", en: "Kazakh" },
    tag: "gathering",
    meaning: {
      zh: "「我有好消息要告訴你！」——草原上第一時間奔去通報喜訊、開心討一小份謝禮的可愛傳統。",
      en: "Joyful announcement of good news—rewarded traditionally with a small heartfelt gift of thanks."
    },
    note: {
      zh: "把傳遞快樂變成一場彼此共享的暖心互動，讓好消息在村裡跑得比風快。",
      en: "Warm Kazakh custom turning welcome tidings into shared community celebration."
    },
    query: "\"suyinshi\" Kazakh good news tradition"
  },
  {
    id: "bossa-nova",
    term: "Bossa nova",
    script: "Bossa nova",
    pron: "boh-sah noh-vah",
    origin: { zh: "葡萄牙文（巴西）", en: "Brazilian Portuguese" },
    tag: "warmth",
    meaning: {
      zh: "「新的節奏與神韻」：1950 年代末里約熱內盧海邊公寓裡誕生，把森巴的搖擺放輕成耳邊微風。",
      en: "“New flair/wave”—soft, sunlit guitar rhythm born in 1950s Rio apartments whispering ocean breeze."
    },
    note: {
      zh: "「bossa」在巴西口語裡指一種獨特而難以複製的小巧思與個人味道。",
      en: "Coined in late-1950s Rio de Janeiro; bossa means natural flair or delicate knack."
    },
    query: "\"bossa nova\" etymology Rio 1958"
  },
  {
    id: "choro",
    term: "Choro",
    script: "Choro",
    pron: "shoh-roo",
    origin: { zh: "葡萄牙文（巴西）", en: "Brazilian Portuguese" },
    tag: "memory",
    meaning: {
      zh: "「輕輕哭泣」——巴西最古老的器樂合奏形式，音符輕快跳躍卻總在轉調裡藏著一絲甜美的感傷。",
      en: "“Weeping/lament”—lively yet tenderly wistful Brazilian instrumental music born in 19th-century Rio."
    },
    note: {
      zh: "展現了快樂與微酸如何和諧共存在同一支長笛與七弦吉他旋律裡。",
      en: "Literally “cry”; iconic Rio chamber street music uniting joy and gentle saudade."
    },
    query: "\"choro\" Brazilian music etymology"
  },
  {
    id: "smorgasbord",
    term: "Smörgåsbord",
    script: "Smörgåsbord",
    pron: "smuhr-gohs-bohrd",
    origin: { zh: "瑞典文", en: "Swedish" },
    tag: "gathering",
    meaning: {
      zh: "「抹奶油麵包桌」：原為北歐熱情待客時把冷暖家常小菜一次排開的長桌，讓人安心慢慢挑食。",
      en: "“Open-sandwich table”—generous Nordic buffet inviting unhurried plates and relaxed second rounds."
    },
    note: {
      zh: "「smörgås」字面是「奶油鵝」——想像打奶油時漂浮在乳清上的小白塊像水面遊鵝。",
      en: "Charmingly combines smör (butter) + gås (goose, little floating butter-curds) + bord (table)."
    },
    query: "\"smörgåsbord\" Swedish etymology goose"
  },
  {
    id: "snug",
    term: "Snug",
    script: "",
    pron: "snuhg",
    origin: { zh: "英文（北歐語源）", en: "English" },
    tag: "warmth",
    meaning: {
      zh: "大小剛剛好、光線剛剛好、不必縮小自己也不顯空蕩的溫暖小窩；英文裡也指港口裡那間安靜小角落。",
      en: "Comfortably sheltered and neatly proportioned—small enough to feel held safe against rough weather."
    },
    note: {
      zh: "源自低地德語／北歐語系，常令人想起英國雨天小酒館裡最小最暖的那間木隔間。",
      en: "Also names the cozy corner room of classic British and Irish pubs."
    },
    query: "\"snug\" etymology pub cozy"
  },
  {
    id: "bizen",
    term: "Bizen",
    script: "備前焼",
    pron: "bee-zehn",
    origin: { zh: "日文", en: "Japanese" },
    tag: "craft",
    meaning: {
      zh: "不上任何釉彩、只在松木柴窯裡燒足十餘天的備前陶器，靠火焰灰燼落下畫出獨一無二的窯變土色。",
      en: "Unglazed stoneware fired slowly in pine kilns for days, letting ash and flame paint each vessel."
    },
    note: {
      zh: "日本六古窯之一，茶人與花器迷珍視其「素顏入窯、浴火成詩」的質樸。",
      en: "One of Japan’s Six Ancient Kilns; prized for rough tactile grace and lasting freshness."
    },
    query: "\"Bizen-yaki\" 備前焼 Japanese pottery"
  },
  {
    id: "origami",
    term: "Origami",
    script: "折り紙",
    pron: "oh-ree-gah-mee",
    origin: { zh: "日文", en: "Japanese" },
    tag: "craft",
    meaning: {
      zh: "不剪不黏，僅憑一張正方形素紙與安靜的對折，便能讓鶴、蓮花與星星在掌心站立起來。",
      en: "Paper folding—turning one plain square quietly into cranes or blossoms using zero cuts or glue."
    },
    note: {
      zh: "「折」（ori）＋「紙」（kami）；同時啟發了當代建築結構與太空太陽能板展開技術。",
      en: "Traditional art bridging quiet meditation with elegant modern engineering."
    },
    query: "\"origami\" 折り紙 history"
  },
  {
    id: "ikebana",
    term: "Ikebana",
    script: "生け花",
    pron: "ee-keh-bah-nah",
    origin: { zh: "日文", en: "Japanese" },
    tag: "craft",
    meaning: {
      zh: "「讓花活起來」：不把花朵塞成擁擠花束，只用兩三枝線條與大量留白，呈現時間與季候的呼吸。",
      en: "“Making flowers live”—sculpting empty air, stem angle, and fleeting season as carefully as blooms."
    },
    note: {
      zh: "又稱華道（kadō）；一枝微彎的枯枝有時比整束玫瑰更動人。",
      en: "Also known as kadō (“way of flowers”); balances emptiness, asymmetry, and season."
    },
    query: "\"ikebana\" 生け花 Japanese art"
  },
  {
    id: "kodo",
    term: "Kōdō",
    script: "香道",
    pron: "koh-doh",
    origin: { zh: "日文", en: "Japanese" },
    tag: "solitude",
    meaning: {
      zh: "不說「聞香」而說「聽香」（聞香，monkō）——閉上眼把一縷細微沉香木煙安靜讀進心裡。",
      en: "“Way of fragrance”—reverently “listening” to faint wisps of heated incense wood in stillness."
    },
    note: {
      zh: "與茶道、華道並稱日本三大雅藝，教人把最細微的感官拉到靜音模式裡體會。",
      en: "Traditional Japanese incense art using the verb “to listen” (kiku) for subtle scent."
    },
    query: "\"kodo\" 香道 monkō listening incense"
  },
  {
    id: "shodo",
    term: "Shodō",
    script: "書道",
    pron: "shoh-doh",
    origin: { zh: "日文", en: "Japanese" },
    tag: "craft",
    meaning: {
      zh: "一筆落到吸墨和紙上便無法撤銷（Ctrl+Z），於是每一次呼吸與停頓都誠實留在了墨痕裡。",
      en: "“Way of writing”—ink brushwork where breath, speed, and hesitation stay visible on porous paper."
    },
    note: {
      zh: "承襲東亞書法千年傳統，提醒人美往往來自果斷而又放鬆的一次呼吸。",
      en: "Shared East Asian calligraphic discipline turning single breaths into lasting ink."
    },
    query: "\"shodo\" 書道 Japanese calligraphy"
  },
  {
    id: "kumiko",
    term: "Kumiko",
    script: "組子",
    pron: "koo-mee-koh",
    origin: { zh: "日文", en: "Japanese" },
    tag: "craft",
    meaning: {
      zh: "不用一滴膠水與鐵釘，將數百片薄檜木條精密切割嵌合，拼出如雪花與麻葉般透光的木格屏風。",
      en: "Nail-free wooden latticework assembling hundreds of delicate cedar slips into luminous patterns."
    },
    note: {
      zh: "光線穿過麻葉（asanoha）或胡麻格紋時，在地板投下柔和而精確的幾何詩篇。",
      en: "Traditional Japanese woodworking prized for intricate light-filtering shadows."
    },
    query: "\"kumiko\" 組子 Japanese lattice craft"
  },
  {
    id: "kiriko",
    term: "Edo Kiriko",
    script: "江戸切子",
    pron: "eh-doh kee-ree-koh",
    origin: { zh: "日文", en: "Japanese" },
    tag: "light",
    meaning: {
      zh: "江戶時代流傳下來的手工切面玻璃，把清澈杯壁刻出菊紋與波浪，裝入冰水便折射整室微光。",
      en: "Hand-faceted Tokyo cut glass etching crisp chrysanthemums and fish-scale lattices into crystal."
    },
    note: {
      zh: "1834 年江戶玻璃師開始切磨工藝，在光影與觸感之間留住夏日清涼。",
      en: "Historic Tokyo glass craft born in 1834, transforming daylight into bright facets."
    },
    query: "\"Edo Kiriko\" 江戸切子 glass craft"
  },
  {
    id: "rakugo",
    term: "Rakugo",
    script: "落語",
    pron: "rah-koo-goh",
    origin: { zh: "日文", en: "Japanese" },
    tag: "gathering",
    meaning: {
      zh: "一位落語家跪坐在小方墊上，只憑一把摺扇、一條手帕與眼神轉換，便演活一整座江戶小鎮的幽默日常。",
      en: "Sit-down comic storytelling using only one folded fan and hand towel to inhabit an entire town."
    },
    note: {
      zh: "扇子可以變成筷子、毛筆或煙管，留給觀眾最自由的想像空間。",
      en: "Centuries-old Japanese art of intimate solo storytelling and gentle humor."
    },
    query: "\"rakugo\" 落語 Japanese storytelling"
  },
  {
    id: "sumi-e",
    term: "Sumi-e",
    script: "水墨画",
    pron: "soo-mee-eh",
    origin: { zh: "日文・漢語", en: "Japanese / Chinese" },
    tag: "solitude",
    meaning: {
      zh: "「墨與水之畫」：只靠黑墨濃淡乾濕與紙上留白，不畫滿天空卻讓人看見雲霧、山雨與秋風。",
      en: "Monochrome ink-wash painting relying on diluted charcoal shades and blank paper to imply mist."
    },
    note: {
      zh: "追求少筆勝多筆的「氣韻」，與現代極簡美學隔著千年靜靜點頭。",
      en: "East Asian ink tradition evoking entire landscapes through spare strokes and water."
    },
    query: "\"sumi-e\" 水墨画 ink wash painting"
  },
  {
    id: "levain",
    term: "Levain",
    script: "Levain",
    pron: "luh-van",
    origin: { zh: "法文", en: "French" },
    tag: "craft",
    meaning: {
      zh: "天然酵種：只以麵粉、清水與空氣中沉睡的野生酵母慢慢餵養，讓時間替麵包寫出溫潤微酸香氣。",
      en: "Wild sourdough starter—flour, water, and patient ambient yeast fermenting slow, fragrant loaves."
    },
    note: {
      zh: "字源來自拉丁語 levare（「抬起／輕盈舉起」），像看不見的氣息默默托起麵團。",
      en: "From Latin levare (“to lift”); living culinary heir kept quietly across decades."
    },
    query: "\"levain\" sourdough Latin etymology"
  },
  {
    id: "croissant",
    term: "Croissant",
    script: "Croissant",
    pron: "kwah-sahn",
    origin: { zh: "法文", en: "French" },
    tag: "light",
    meaning: {
      zh: "「新月」：這個金黃酥脆的晨間符號，字面意思正是一彎剛掛在晨空裡的彎彎小月牙。",
      en: "“Crescent”—laminated flaky morning pastry literally named for the slender curve of a new moon."
    },
    note: {
      zh: "源自奧地利 kipferl（新月麵包）傳入巴黎後的千層奶油蛻變，把天空放進早餐盤裡。",
      en: "Adapted in 19th-century Paris from Austrian kipferl; named for the crescent moon."
    },
    query: "\"croissant\" kipferl crescent etymology"
  },
  {
    id: "kobo",
    term: "Kōbō",
    script: "酵母",
    pron: "koh-boh",
    origin: { zh: "日文・漢語", en: "Japanese / Chinese" },
    tag: "craft",
    meaning: {
      zh: "「發酵之母」——無論清酒、味噌、紅茶或酸種麵包，都靠看不見的微生物默默用時間換取溫潤深度。",
      en: "Yeast—“fermentation mother,” quiet unseen life transforming humble grain and water with patience."
    },
    note: {
      zh: "漢字「酵」與「母」並列，帶著敬重時間與自然孕育的溫柔語氣。",
      en: "Shared East Asian term honoring invisible fermentation across sake, miso, and bread."
    },
    query: "\"酵母\" fermentation etymology"
  },
  {
    id: "miso",
    term: "Miso",
    script: "味噌",
    pron: "mee-soh",
    origin: { zh: "日文", en: "Japanese" },
    tag: "warmth",
    meaning: {
      zh: "大豆、米麴與海鹽在木桶裡靜靜睡過一個甚至三個冬天，才能化作一碗清晨喝下就暖到指尖的湯。",
      en: "Slow-fermented soybean paste aged quietly across wooden cedar barrels for comforting dawn broth."
    },
    note: {
      zh: "在日本「手前味噌」謙稱自家釀的味道，帶著無數家庭季節累積的溫度。",
      en: "Centuries-old pantry cornerstone turning winter patience into savory morning calm."
    },
    query: "\"miso\" 味噌 cedar barrel fermentation"
  },
  {
    id: "koji",
    term: "Kōji",
    script: "麹",
    pron: "koh-jee",
    origin: { zh: "日文", en: "Japanese" },
    tag: "craft",
    meaning: {
      zh: "米粒表面輕輕長出一層如初雪絨毛般的米麴菌，是清酒、醬油、味醂與味噌所有鮮美的共同起點。",
      en: "Cultured grain blooming softly with white rice mold—quiet engine behind miso, soy, and sake."
    },
    note: {
      zh: "日本稱其「國菌」，彷彿在每一碗家常湯底下都住著一片看不見的柔和雪花。",
      en: "Beneficial Aspergillus oryzae culture central to East Asian fermentation heritage."
    },
    query: "\"koji\" 麹 fermentation Japan"
  },
  {
    id: "kintsukuroi",
    term: "Kintsukuroi",
    script: "金繕い",
    pron: "keen-tsoo-koo-roy",
    origin: { zh: "日文", en: "Japanese" },
    tag: "craft",
    meaning: {
      zh: "與金繼同義而更富詩意：「繕」字溫柔表示「修補、好好照顧」，讓破裂的器物得以體面留存。",
      en: "“Golden repair”—sister term to kintsugi emphasizing tender tending (tsukuroi) of broken vessels."
    },
    note: {
      zh: "提醒我們修復不是把錯誤藏到看不見，而是給傷口一道誠懇安靜的收邊。",
      en: "Closely paired with kintsugi; tsukuroi gently means mending and thoughtful care."
    },
    query: "\"kintsukuroi\" 金繕い meaning"
  },
  {
    id: "azuma-bukuro",
    term: "Azuma-bukuro",
    script: "吾妻袋",
    pron: "ah-zoo-mah boo-koo-roh",
    origin: { zh: "日文", en: "Japanese" },
    tag: "craft",
    meaning: {
      zh: "江戶時代庶民用兩條長方布對角縫成的極簡提袋，受西方包袋啟發卻完全零裁廢，隨折隨洗。",
      en: "Minimalist Edo-era origami-like cloth tote stitched cleanly from one straight strip with zero waste."
    },
    note: {
      zh: "結合和服布幅智慧與現代實用輕巧，折起來比手帕還小。",
      en: "Inspired by western bags seen in Edo Japan yet cut ingeniously from leftover kimono cloth."
    },
    query: "\"azuma bukuro\" 吾妻袋 pattern"
  },
  {
    id: "tanka",
    term: "Tanka",
    script: "短歌",
    pron: "tahn-kah",
    origin: { zh: "日文", en: "Japanese" },
    tag: "memory",
    meaning: {
      zh: "三十一音（5-7-5-7-7）的古老日本抒情短詩：比俳句多出兩行，剛好容納一縷微微轉折的私密心事。",
      en: "Thirty-one-syllable lyric poem adding two reflective lines beyond haiku to hold quiet feeling."
    },
    note: {
      zh: "從《萬葉集》到俵萬智《沙拉紀念日》，千年來始終是最親近日常情感的小容器。",
      en: "Ancient poetic form predating haiku, balancing nature image with intimate voice."
    },
    query: "\"tanka\" 短歌 poetry form"
  },
  {
    id: "renga",
    term: "Renga",
    script: "連歌",
    pron: "rehn-gah",
    origin: { zh: "日文", en: "Japanese" },
    tag: "gathering",
    meaning: {
      zh: "數名詩人輪流接龍寫出的「連環短歌」：一人起頭三句風景，下一位接上兩句意想不到的轉折。",
      en: "Collaborative linked verse where poets alternate stanzas, weaving one shared afternoon across voices."
    },
    note: {
      zh: "這項中世紀社交雅戲正是後來獨立成篇的俳句（由開篇「發句」演變而來）的溫柔母親。",
      en: "Social collaborative poetry whose opening verse (hokku) eventually birthed haiku."
    },
    query: "\"renga\" 連歌 haiku origin"
  },
  {
    id: "ennichi",
    term: "Ennichi",
    script: "縁日",
    pron: "ehn-nee-chee",
    origin: { zh: "日文", en: "Japanese" },
    tag: "gathering",
    meaning: {
      zh: "「結緣的日子」：寺院定期亮起燈籠的小夜市，撈金魚、棉花糖與木屐聲讓鄰里與神明短暫碰面。",
      en: "Temple fair day—“day of karmic connection,” lighting lantern stalls along quiet summer lanes."
    },
    note: {
      zh: "把宗教紀念化作每年孩子最盼望的溫暖夜色，至今仍點亮許多日本老街。",
      en: "Literally “connection day,” turning sacred calendar dates into festive community nights."
    },
    query: "\"ennichi\" 縁日 temple fair Japan"
  },
  {
    id: "furusato",
    term: "Furusato",
    script: "故郷",
    pron: "foo-roo-sah-toh",
    origin: { zh: "日文", en: "Japanese" },
    tag: "memory",
    meaning: {
      zh: "「舊時的家鄉」——不必是你出生在戶籍上的地址，而是聞見某股炊煙或稻香就想回去的心靈原鄉。",
      en: "Old hometown—a felt landscape of familiar hills, summer rain, and voices that call the heart back."
    },
    note: {
      zh: "名曲〈故郷〉百年傳唱，唱盡離開後才懂得珍惜的河水與山坡。",
      en: "Evokes warm emotional roots cherished deeply across Japanese songs and memoirs."
    },
    query: "\"furusato\" 故郷 Japanese song meaning"
  },
  {
    id: "kaze-no-michi",
    term: "Kaze no michi",
    script: "風の道",
    pron: "kah-zeh noh mee-chee",
    origin: { zh: "日文", en: "Japanese" },
    tag: "nature",
    meaning: {
      zh: "「風走過的小路」：古宅與街巷設計時刻意順應盛夏主風向留出的通風通道，讓風自由穿屋而過。",
      en: "“Path of the wind”—intentional alignment of lanes, courtyards, and doors inviting cool breezes through."
    },
    note: {
      zh: "既是建築氣候智慧，也是形容人生不把所有出口堵死的柔軟隱喻。",
      en: "Traditional passive architecture principle honoring airflow through open lanes."
    },
    query: "\"風の道\" kaze no michi architecture"
  },
  {
    id: "aizome",
    term: "Aizome",
    script: "藍染め",
    pron: "eye-zoh-meh",
    origin: { zh: "日文", en: "Japanese" },
    tag: "craft",
    meaning: {
      zh: "以發酵天然藍草反覆浸染棉麻的日本傳統藍染，布料愈洗愈柔軟，越穿越貼近主人的呼吸。",
      en: "Natural fermented indigo dyeing—deepening softly from sky pale to midnight across dozens of dips."
    },
    note: {
      zh: "德島縣（古阿波國）至今保留數百年藍染工坊，讓藍光長久住進布紋裡。",
      en: "Historic Japanese indigo craft famously cultivated in Tokushima Prefecture."
    },
    query: "\"aizome\" 藍染め indigo Japan"
  },
  {
    id: "shokunin",
    term: "Shokunin",
    script: "職人",
    pron: "shoh-koo-neen",
    origin: { zh: "日文", en: "Japanese" },
    tag: "craft",
    meaning: {
      zh: "對自己的手藝懷抱安靜敬重、哪怕沒人站在背後檢查也堅持把最後一毫米打磨乾淨的匠人精神。",
      en: "Dedicated artisan guided by quiet pride to do honest, thorough work even where no eye checks."
    },
    note: {
      zh: "強調不只是熟練技術，更是「對使用者與物件長久負責」的溫柔心態。",
      en: "Honors patient lifelong devotion across woodworkers, potters, bladesmiths, and bakers."
    },
    query: "\"shokunin\" 職人 artisan spirit"
  },
  {
    id: "tsuyukusa",
    term: "Tsuyukusa",
    script: "露草",
    pron: "tsoo-yoo-koo-sah",
    origin: { zh: "日文", en: "Japanese" },
    tag: "light",
    meaning: {
      zh: "夏秋清晨路邊綻開的兩瓣極亮湛藍小花，一到正午便安靜凋謝——古人卻拿它當作浮世繪最清透的藍。",
      en: "Asiatic dayflower—tiny vivid cobalt blooms opening only at dawn and closing by noon."
    },
    note: {
      zh: "「朝開暮落」卻仍把最好看的顏色毫無保留留給早起散步的人。",
      en: "Ephemeral morning wildflower used historically for delicate blue woodblock prints."
    },
    query: "\"tsuyukusa\" 露草 dayflower pigment"
  },
  {
    id: "shizuku",
    term: "Shizuku",
    script: "雫",
    pron: "shee-zoo-koo",
    origin: { zh: "日文", en: "Japanese" },
    tag: "nature",
    meaning: {
      zh: "停在竹葉尖端正準備落下、又微微顫動著映出整個天空倒影的那一顆晶亮水滴。",
      en: "A single hanging droplet clinging softly to a wet leaf tip, holding the sky upside down."
    },
    note: {
      zh: "和製漢字「雫」（「雨」下「下」），像把降雨放慢成一幅微型特寫。",
      en: "Coined Japanese kanji (kokuji) pairing rain over downward motion into one drop."
    },
    query: "\"雫\" shizuku kokuji kanji"
  },
  {
    id: "hoshizora",
    term: "Hoshizora",
    script: "星空",
    pron: "hoh-shee-zoh-rah",
    origin: { zh: "日文", en: "Japanese" },
    tag: "light",
    meaning: {
      zh: "遠離城市霓虹之後，抬頭整片像灑碎銀沙般澄澈無邊的夜空，靜靜照見自己的渺小與平靜。",
      en: "Star-filled night sky stretching wide beyond streetlamps—quiet vastness that softens daily worry."
    },
    note: {
      zh: "簡單兩個字，把整個銀河收藏成隨時可以抬頭擁有的風景。",
      en: "Paired in seasonal vocabulary with winter’s crisp air (fuyuginga, winter Milky Way)."
    },
    query: "\"星空\" hoshizora Japanese night sky"
  },
  {
    id: "kotonoha",
    term: "Kotonoha",
    script: "言の葉",
    pron: "koh-toh noh hah",
    origin: { zh: "日文", en: "Japanese" },
    tag: "memory",
    meaning: {
      zh: "「言語的葉子」：古日語把說出口的話語詩意地稱為枝頭長出的葉片，提醒人溫柔對待每一次開口。",
      en: "“Leaves of words”—archaic Japanese metaphor viewing spoken language as tender foliage on a branch."
    },
    note: {
      zh: "《古今和歌集》序言「やまとうたは、人の心を種として、万の言の葉とぞなれりける」流傳千年。",
      en: "Poetic classical phrasing from the Kokin Wakashū (905 CE) linking speech to living trees."
    },
    query: "\"言の葉\" kotonoha Kokin Wakashu"
  },
  {
    id: "sabi-iro",
    term: "Sabi-iro",
    script: "錆色",
    pron: "sah-bee-ee-roh",
    origin: { zh: "日文", en: "Japanese" },
    tag: "memory",
    meaning: {
      zh: "鐵壺與古瓦歷經數十年雨露氧化後泛出的深沉紅褐鏽色，靜靜訴說著安靜而不急躁的時光。",
      en: "Quiet rust-patina—warm russet-brown settled calmly over cast-iron kettles and aging garden tiles."
    },
    note: {
      zh: "提醒我們「生鏽」未必代表終結，有時正是最沉穩耐看的顏色。",
      en: "Ties age and weathering directly into the serene aesthetic root of sabi."
    },
    query: "\"錆色\" sabiiro patina Japan"
  },
  {
    id: "ekiben",
    term: "Ekiben",
    script: "駅弁",
    pron: "eh-kee-behn",
    origin: { zh: "日文", en: "Japanese" },
    tag: "wander",
    meaning: {
      zh: "「車站便當」：把沿線一個小鎮的山菜、海魚與當季米飯摺進木片小盒裡，陪旅人在窗景邊慢嚼整段旅程。",
      en: "Regional railway bento box—folding local hills, harbor catch, and season beside passing train windows."
    },
    note: {
      zh: "1885 年起流傳至今，木盒吸收餘溫與微香，將遠行記憶收進每一口。",
      en: "Beloved Japanese rail tradition turning regional terrain into compact travel feasts."
    },
    query: "\"ekiben\" 駅弁 history Japan"
  },
  {
    id: "shijima",
    term: "Shijima",
    script: "静寂",
    pron: "shee-jee-mah",
    origin: { zh: "日文", en: "Japanese" },
    tag: "solitude",
    meaning: {
      zh: "夜深到連冰箱低鳴與遠方電車都睡去之後，四周浮起的深沉而柔軟的萬籟俱寂。",
      en: "Deep hush—the still silence settling over sleeping neighborhoods and quiet midnight halls."
    },
    note: {
      zh: "訓讀「しじま」（shijima）比音讀「せいきょ」更具古意與文學呼吸感。",
      en: "Native Japanese reading shijima conveys intimate, velvety stillness."
    },
    query: "\"静寂\" shijima Japanese stillness"
  },
  {
    id: "yutaka",
    term: "Yutaka",
    script: "豊か",
    pron: "yoo-tah-kah",
    origin: { zh: "日文", en: "Japanese" },
    tag: "warmth",
    meaning: {
      zh: "不是塞得滿滿的擁擠，而是像秋收田野、溫厚聲音或充足時間那般「舒展而從容的豐盈」。",
      en: "Quiet richness—generous ease in harvest, tone, kindness, or unhurried hours without loud excess."
    },
    note: {
      zh: "常形容「心靈豐盈」（心が豊か），把富裕溫柔還原為有餘裕去感受微光的能力。",
      en: "Values emotional spaciousness and warmth alongside simple sufficiency."
    },
    query: "\"豊か\" yutaka Japanese meaning"
  }
];

if (typeof module !== 'undefined') module.exports = { WORLD_WORDS };
