'use strict';

// Curated atlas of 128 attested untranslatable words & subtle moods across world languages.
// Glosses are provided in Traditional Chinese (zh) and English (en); other UI locales fall back to en.
const WORLD_WORDS = [
  // --- Japanese (20) ---
  {
    id: 'komorebi',
    term: 'Komorebi',
    script: '木漏れ日',
    pron: 'ko-mo-re-bi',
    origin: { zh: '日文', en: 'Japanese' },
    tag: 'light',
    meaning: {
      zh: '陽光穿過層疊樹葉縫隙，在地面與衣肩搖晃的斑駁光影。',
      en: 'Sunlight sifting through moving tree leaves, scattering shifting dapples of light below.'
    },
    note: {
      zh: '由「木」（樹）、「漏れ」（漏出）與「日」（陽光）組成。',
      en: 'Compound of ko (tree), more (leaking through), and bi (sunlight).'
    },
    query: '"komorebi" 木漏れ日 Japanese word meaning etymology'
  },
  {
    id: 'kintsugi',
    term: 'Kintsugi',
    script: '金継ぎ',
    pron: 'kin-tsu-gi',
    origin: { zh: '日文', en: 'Japanese' },
    tag: 'craft',
    meaning: {
      zh: '以生漆調和金粉修補破裂陶器，不遮掩裂痕，反讓修補處成為器物履歷的一部分。',
      en: 'Mending broken pottery with lacquer dusted in gold, treating the repaired seam as part of the object’s history.'
    },
    note: {
      zh: '「金」（金粉）＋「継ぎ」（接合），又稱金繕（kintsukuroi）。',
      en: 'From kin (gold) and tsugi (joinery); also called kintsukuroi.'
    },
    query: '"kintsugi" 金継ぎ Japanese craft history'
  },
  {
    id: 'wabi-sabi',
    term: 'Wabi-sabi',
    script: '侘寂',
    pron: 'wa-bi sa-bi',
    origin: { zh: '日文', en: 'Japanese' },
    tag: 'craft',
    meaning: {
      zh: '在簡素、微缺、歷經歲月磨損的事物裡，看見安靜而不張揚的質地。',
      en: 'Quiet appreciation of simplicity, slight imperfection, and the gentle patina left by time.'
    },
    note: {
      zh: '「侘」偏重質樸少物，「寂」指向時間沉澱後的沈靜感。',
      en: 'Wabi evokes austere simplicity; sabi evokes calm beauty weathered by age.'
    },
    query: '"wabi-sabi" 侘寂 Japanese aesthetics meaning'
  },
  {
    id: 'mono-no-aware',
    term: 'Mono no aware',
    script: '物の哀れ',
    pron: 'mo-no no a-wa-re',
    origin: { zh: '日文', en: 'Japanese' },
    tag: 'memory',
    meaning: {
      zh: '明白萬物終將凋零或流逝，因此對眼前一瞬生出溫柔而微酸的憐惜。',
      en: 'A gentle, bittersweet tenderness toward things precisely because they pass away.'
    },
    note: {
      zh: '江戶時代國學者本居宣長用以闡釋《源氏物語》的核心審美。',
      en: 'Formulated as a literary aesthetic by Motoori Norinaga in his study of The Tale of Genji.'
    },
    query: '"mono no aware" 物の哀れ Motoori Norinaga meaning'
  },
  {
    id: 'yugen',
    term: 'Yūgen',
    script: '幽玄',
    pron: 'yoo-gen',
    origin: { zh: '日文', en: 'Japanese' },
    tag: 'nature',
    meaning: {
      zh: '言說未盡之處所蘊藏的幽深餘韻，如遠山薄霧遮住一半輪廓，越看越靜。',
      en: 'Profound grace held just beneath the surface—what is sensed rather than plainly shown.'
    },
    note: {
      zh: '借自漢語「幽玄」，後成為和歌與能劇中重要的留白美學。',
      en: 'Borrowed from Classical Chinese; central to waka poetry and Noh theater.'
    },
    query: '"yugen" 幽玄 Japanese aesthetics meaning'
  },
  {
    id: 'tsundoku',
    term: 'Tsundoku',
    script: '積ん読',
    pron: 'tsun-do-ku',
    origin: { zh: '日文', en: 'Japanese' },
    tag: 'solitude',
    meaning: {
      zh: '買回書後先疊在桌角或床頭，未必立刻讀完，卻安靜留著與它們相遇的可能。',
      en: 'Buying books and letting them gather in quiet stacks unread around the room.'
    },
    note: {
      zh: '明治時期已見於文獻，「積んでおく」（堆放）與「読」（讀）的諧音雙關。',
      en: 'A Meiji-era pun blending tsunde-oku (to pile up) with doku (to read).'
    },
    query: '"tsundoku" 積ん読 origin meaning'
  },
  {
    id: 'natsukashii',
    term: 'Natsukashii',
    script: '懐かしい',
    pron: 'na-tsu-ka-shii',
    origin: { zh: '日文', en: 'Japanese' },
    tag: 'memory',
    meaning: {
      zh: '突然被氣味、聲音或舊街景喚起往日記憶時，那股不帶哀怨的暖意懷念。',
      en: 'Warm, sudden fondness for a past moment triggered by a scent, sound, or familiar sight.'
    },
    note: {
      zh: '與「悲傷的想念」不同，更偏向「真高興那段時光曾經存在」。',
      en: 'Less sorrowful than homesickness; closer to gratitude that a memory happened.'
    },
    query: '"natsukashii" 懐かしい Japanese word nuance'
  },
  {
    id: 'setsunai',
    term: 'Setsunai',
    script: '切ない',
    pron: 'se-tsu-nai',
    origin: { zh: '日文', en: 'Japanese' },
    tag: 'memory',
    meaning: {
      zh: '胸口像被輕輕收緊般的微痛感，常在黃昏、離別前或一段說不出口的喜歡裡出現。',
      en: 'A quiet tightening in the chest—tender ache mixed with longing or unspoken affection.'
    },
    note: {
      zh: '古語原指迫切到喘不過氣，現代語意轉為柔軟而克制的情感酸澀。',
      en: 'Historically meant oppressive urgency; in modern speech it denotes a soft, lingering ache.'
    },
    query: '"setsunai" 切ない Japanese meaning nuance'
  },
  {
    id: 'yoin',
    term: 'Yoin',
    script: '余韻',
    pron: 'yo-in',
    origin: { zh: '日文', en: 'Japanese' },
    tag: 'memory',
    meaning: {
      zh: '鐘聲、樂句或一場會面結束之後，仍在空氣與心裡緩慢震盪的尾音。',
      en: 'The lingering echo left behind in the air and mind after a sound, story, or meeting ends.'
    },
    note: {
      zh: '直譯為「剩餘的韻響」，也常形容茶香與對話結束後的餘味。',
      en: 'Literally "remaining resonance"; also used for the aftertaste of tea or a quiet talk.'
    },
    query: '"yoin" 余韻 Japanese aesthetics meaning'
  },
  {
    id: 'ichigo-ichie',
    term: 'Ichigo ichie',
    script: '一期一会',
    pron: 'i-chi-go i-chi-e',
    origin: { zh: '日文', en: 'Japanese' },
    tag: 'gathering',
    meaning: {
      zh: '哪怕日後還會再見，今天這一刻的季節、光線與彼此心境，此生不會再重來一次。',
      en: 'Recognizing that this exact gathering and instant can never be repeated in the same way.'
    },
    note: {
      zh: '源自日本茶道傳統，提醒主客以不重演的心意款待當下的一次相逢。',
      en: 'Rooted in Japanese tea ceremony practice, honoring each encounter as unrepeatable.'
    },
    query: '"ichigo ichie" 一期一会 tea ceremony origin'
  },
  {
    id: 'shinrin-yoku',
    term: 'Shinrin-yoku',
    script: '森林浴',
    pron: 'shin-rin yo-ku',
    origin: { zh: '日文', en: 'Japanese' },
    tag: 'nature',
    meaning: {
      zh: '不帶目的地走進樹林，讓呼吸、耳朵與眼睛慢慢浸泡在枝葉氣息與風聲之中。',
      en: 'Slowing down beneath trees and letting the senses simply absorb the forest air and light.'
    },
    note: {
      zh: '1982 年由日本林野廳提出，後來衍生出對森林環境減壓的研究。',
      en: 'Coined in 1982 by Japan’s Forestry Agency to describe restorative time in woodland.'
    },
    query: '"shinrin-yoku" 森林浴 origin forest bathing'
  },
  {
    id: 'ma',
    term: 'Ma',
    script: '間',
    pron: 'mah',
    origin: { zh: '日文', en: 'Japanese' },
    tag: 'light',
    meaning: {
      zh: '音符之間的停頓、器物之間的空隙，也是讓意義得以呼吸的留白。',
      en: 'The intentional pause between notes or the open space between objects that lets meaning settle.'
    },
    note: {
      zh: '字形像門縫間透入的日光（古寫為門＋月），空間與時間共用同一概念。',
      en: 'Applies equally to spatial intervals in architecture and silences in music or speech.'
    },
    query: '"ma" 間 Japanese negative space concept'
  },
  {
    id: 'shibui',
    term: 'Shibui',
    script: '渋い',
    pron: 'shi-bu-i',
    origin: { zh: '日文', en: 'Japanese' },
    tag: 'craft',
    meaning: {
      zh: '初看沉靜素淡、毫無炫耀，細看與久用之後才浮現出內斂分寸的美感。',
      en: 'Understated, astringent beauty—plain at first glance, quietly deeper each time you return to it.'
    },
    note: {
      zh: '原指未熟柿子的澀味，室町以降成為衡量器物、服色與品格的詞彙。',
      en: 'Originally described the tartness of unripe persimmon before evolving into an aesthetic ideal.'
    },
    query: '"shibui" 渋い Japanese aesthetics meaning'
  },
  {
    id: 'ukiyo',
    term: 'Ukiyo',
    script: '浮世',
    pron: 'oo-ki-yo',
    origin: { zh: '日文', en: 'Japanese' },
    tag: 'wander',
    meaning: {
      zh: '知道人世浮動無常，乾脆把目光輕輕放回眼前的四季、燈火與日常歡愉。',
      en: 'Seeing life as drifting and fleeting, and choosing to notice its vivid present moments.'
    },
    note: {
      zh: '佛教語境原寫作「憂世」（哀傷的現世），江戶時代轉為同音的「浮世」。',
      en: 'Shifted in the Edo period from "sorrowful world" to the homophonous "floating world."'
    },
    query: '"ukiyo" 浮世 etymology Japanese meaning'
  },
  {
    id: 'hanafubuki',
    term: 'Hanafubuki',
    script: '花吹雪',
    pron: 'ha-na-fu-bu-ki',
    origin: { zh: '日文', en: 'Japanese' },
    tag: 'nature',
    meaning: {
      zh: '盛開的櫻花遇上一陣春風，花瓣如雪般斜斜飛散在半空與水面。',
      en: 'A swirling snowstorm of falling cherry blossoms swept across the air by spring wind.'
    },
    note: {
      zh: '「花」（特指櫻花）＋「吹雪」（暴風雪），為日本俳句春季季語之一。',
      en: 'Literally "flower blizzard," a classic spring seasonal word (kigo) in haiku.'
    },
    query: '"hanafubuki" 花吹雪 Japanese meaning kigo'
  },
  {
    id: 'kogarashi',
    term: 'Kogarashi',
    script: '木枯らし',
    pron: 'ko-ga-ra-shi',
    origin: { zh: '日文', en: 'Japanese' },
    tag: 'nature',
    meaning: {
      zh: '深秋至初冬第一陣把樹葉吹枯的冷風，像是為冬天拉開靜默序幕。',
      en: 'The sharp first wind of late autumn that strips trees bare and announces winter.'
    },
    note: {
      zh: '日本氣象廳每年會據此公告東京與近畿的「木枯らし1号」。',
      en: 'Literally "tree-withering wind"; Japan’s weather agency tracks its first arrival each season.'
    },
    query: '"kogarashi" 木枯らし meaning Japanese autumn wind'
  },
  {
    id: 'kuchisabishii',
    term: 'Kuchisabishii',
    script: '口寂しい',
    pron: 'ku-chi-sa-bi-shii',
    origin: { zh: '日文', en: 'Japanese' },
    tag: 'warmth',
    meaning: {
      zh: '其實肚子並不餓，只是嘴巴覺得寂寞，想找點小東西慢慢嚼著陪伴時間。',
      en: 'Not actually hungry—just longing for something to nibble because the mouth feels lonely.'
    },
    note: {
      zh: '「口」（嘴巴）＋「寂しい」（寂寞），極為傳神的日常口語。',
      en: 'Literally "lonely-mouthed," a vivid everyday Japanese phrase for idle snacking.'
    },
    query: '"kuchisabishii" 口寂しい Japanese meaning'
  },
  {
    id: 'shoshin',
    term: 'Shoshin',
    script: '初心',
    pron: 'sho-shin',
    origin: { zh: '日文', en: 'Japanese' },
    tag: 'craft',
    meaning: {
      zh: '即使已經熟練，仍像第一次遇見那件事一樣，保有一點空杯與好奇。',
      en: 'Meeting a familiar craft or moment with an open, unassuming beginner’s curiosity.'
    },
    note: {
      zh: '常見於禪宗修行與能劇師世阿彌《風姿花傳》「不忘初心」。',
      en: 'Central to Zen practice and Zeami’s 15th-century treatise on Noh theater.'
    },
    query: '"shoshin" 初心 Zeami beginner mind meaning'
  },
  {
    id: 'boketto',
    term: 'Boketto',
    script: 'ぼけっと',
    pron: 'bo-ket-to',
    origin: { zh: '日文', en: 'Japanese' },
    tag: 'solitude',
    meaning: {
      zh: '什麼也不特別去想，只是鬆鬆地看著遠方發呆，讓腦袋安靜透口氣。',
      en: 'Gazing vacantly into the distance without thinking of anything in particular.'
    },
    note: {
      zh: '來自副詞「ぼんやり」（朦朧鬆散），帶有允許自己短暫放空的寬鬆感。',
      en: 'Everyday Japanese adverb expressing gentle, unhurried mental drifting.'
    },
    query: '"boketto" ぼけっと Japanese meaning'
  },
  {
    id: 'kawaakari',
    term: 'Kawaakari',
    script: '川明かり',
    pron: 'ka-wa-a-ka-ri',
    origin: { zh: '日文', en: 'Japanese' },
    tag: 'light',
    meaning: {
      zh: '夜色已經沉下來，水面卻還留著一線微白的天光，替岸邊照出一點淡淡輪廓。',
      en: 'The faint pale glow lingering on the surface of a river just after dusk settles.'
    },
    note: {
      zh: '與「雪明かり」（雪光）、「海明かり」並列為日文獨有的微光自然詞。',
      en: 'Part of a Japanese family of dusk-glow words including yukiakari (snow-glow).'
    },
    query: '"kawaakari" 川明かり meaning'
  },

  // --- Korean (6) ---
  {
    id: 'yoonseul',
    term: 'Yoonseul',
    script: '윤슬',
    pron: 'yoon-seul',
    origin: { zh: '韓文', en: 'Korean' },
    tag: 'light',
    meaning: {
      zh: '陽光或月光照在微風吹皺的水面上，碎成一片輕輕閃爍的波光。',
      en: 'Sunlight or moonlight glistening across delicate ripples on the surface of water.'
    },
    note: {
      zh: '純韓語固有詞（고유어），不含漢字字根，常用於詩歌與散文。',
      en: 'A native Korean word without Hanja roots, prized in poetry and prose.'
    },
    query: '"yunseul" 윤슬 Korean word meaning'
  },
  {
    id: 'jeong',
    term: 'Jeong',
    script: '정',
    pron: 'jung',
    origin: { zh: '韓文', en: 'Korean' },
    tag: 'warmth',
    meaning: {
      zh: '隨著時間與共同日常慢慢積澱出來的情分，比愛情更寬厚，也比禮貌更貼近。',
      en: 'A slow-grown bond of affection and quiet loyalty built through shared time and small kindnesses.'
    },
    note: {
      zh: '漢字為「情」，在韓國文化中延伸到人與人、甚至對舊物與街角小店的依戀。',
      en: 'Written 情 in Hanja, extending from family and friends to familiar places and habits.'
    },
    query: '"jeong" 정 Korean cultural concept meaning'
  },
  {
    id: 'nunchi',
    term: 'Nunchi',
    script: '눈치',
    pron: 'noon-chee',
    origin: { zh: '韓文', en: 'Korean' },
    tag: 'gathering',
    meaning: {
      zh: '不靠對方說破，就能從語氣、停頓與眼神裡讀懂房間氣氛的細微感知。',
      en: 'Quiet social awareness—reading the mood, pace, and unspoken cues in a room.'
    },
    note: {
      zh: '字面接近「眼色衡量」，好的 nunchi 是讓在場每個人都感覺自在而不尷尬。',
      en: 'Roughly "eye-measure"; applied gently, it keeps conversation comfortable for everyone.'
    },
    query: '"nunchi" 눈치 Korean meaning'
  },
  {
    id: 'han',
    term: 'Han',
    script: '한',
    pron: 'hahn',
    origin: { zh: '韓文', en: 'Korean' },
    tag: 'memory',
    meaning: {
      zh: '長久壓在心底的遺憾、思念與未竟之願，既沉重卻也化作韌性與歌唱的來源。',
      en: 'A layered sorrow and unresolved longing that settles into quiet endurance and art.'
    },
    note: {
      zh: '常與輕快明朗的「흥」（heung）成對理解，共同構成韓國情感光譜。',
      en: 'Often paired with heung (buoyant joy) to describe the full arc of Korean expression.'
    },
    query: '"han" 한 Korean concept meaning'
  },
  {
    id: 'heung',
    term: 'Heung',
    script: '흥',
    pron: 'heung',
    origin: { zh: '韓文', en: 'Korean' },
    tag: 'gathering',
    meaning: {
      zh: '聽到合拍的節奏或見到投緣的人時，從心底自然涌上來的輕盈興致與歡欣。',
      en: 'A buoyant, unforced lift of spirit that rises naturally in good company or music.'
    },
    note: {
      zh: '漢字為「興」，強調不是刻意炒熱，而是彼此共鳴時自然生出的生氣。',
      en: 'Written 興 in Hanja; spontaneous warmth rather than forced excitement.'
    },
    query: '"heung" 흥 Korean meaning joy'
  },
  {
    id: 'ssum',
    term: 'Ssum',
    script: '썸',
    pron: 'ssum',
    origin: { zh: '韓文', en: 'Korean' },
    tag: 'warmth',
    meaning: {
      zh: '比朋友多出一點曖昧、卻還沒說出口的那段心照不宣的微妙距離。',
      en: 'The sparkling, unspoken space between friendship and romance before anything is named.'
    },
    note: {
      zh: '源自英文「something」的音譯簡寫，精準捕捉關係將明未明的一刻。',
      en: 'Derived from English "something," naming the gentle uncertainty before a relationship begins.'
    },
    query: '"ssum" 썸 Korean meaning'
  },

  // --- Nordic (19) ---
  {
    id: 'hygge',
    term: 'Hygge',
    script: '',
    pron: 'hoo-guh',
    origin: { zh: '丹麥文', en: 'Danish' },
    tag: 'warmth',
    meaning: {
      zh: '一盞暖燈、一杯熱飲、幾句不必撐場面的閒話，讓人卸下防備的安心暖意。',
      en: 'Unforced coziness—warm light, simple comfort, and easy companionship without pretense.'
    },
    note: {
      zh: '詞源與古挪威語「思考、安撫」相關，重點不在佈置，而在此刻覺得安全自在。',
      en: 'Rooted in Old Norse words for comfort and well-being; it names a feeling rather than décor.'
    },
    query: '"hygge" Danish word meaning etymology'
  },
  {
    id: 'arbejdsglaede',
    term: 'Arbejdsglæde',
    script: '',
    pron: 'ar-bites-glay-theh',
    origin: { zh: '丹麥文', en: 'Danish' },
    tag: 'craft',
    meaning: {
      zh: '不是單純拿到薪水，而是在把一件事順順做好、與人配合妥當時生出的踏實愉悅。',
      en: 'Quiet satisfaction drawn directly from doing meaningful work well and cleanly.'
    },
    note: {
      zh: '「arbejde」（工作）＋「glæde」（喜悅），在北歐職場中被視為基本品質。',
      en: 'Compound of arbejde (work) and glæde (joy).'
    },
    query: '"arbejdsglæde" Danish meaning'
  },
  {
    id: 'pyt',
    term: 'Pyt',
    script: '',
    pron: 'pewt',
    origin: { zh: '丹麥文', en: 'Danish' },
    tag: 'solitude',
    meaning: {
      zh: '事情已經發生又無從改變時，輕輕說一聲「算了，就這樣吧」把緊繃放掉。',
      en: 'A small mental exhale meaning "never mind, let it go" when something minor cannot be undone.'
    },
    note: {
      zh: '2018 年被丹麥圖書館學會票選為最受喜愛的丹麥單字。',
      en: 'Voted Denmark’s favorite Danish word in 2018.'
    },
    query: '"pyt" Danish word meaning'
  },
  {
    id: 'morgenfrisk',
    term: 'Morgenfrisk',
    script: '',
    pron: 'mor-gen-frisk',
    origin: { zh: '丹麥文', en: 'Danish' },
    tag: 'light',
    meaning: {
      zh: '睡夠一覺醒來，頭腦清亮、身體輕快，像剛推開清晨微涼的窗戶。',
      en: 'Waking up genuinely rested and clear-headed, ready for the early light.'
    },
    note: {
      zh: '「morgen」（早晨）＋「frisk」（清爽清新）。',
      en: 'From morgen (morning) and frisk (fresh).'
    },
    query: '"morgenfrisk" Danish meaning'
  },
  {
    id: 'fredagsslik',
    term: 'Fredagsslik',
    script: '',
    pron: 'freh-dahs-slik',
    origin: { zh: '丹麥文', en: 'Danish' },
    tag: 'gathering',
    meaning: {
      zh: '週五傍晚把一週的節奏收起來，一家人或朋友圍著分享一小袋糖果的小小儀式。',
      en: 'The unhurried Friday-night ritual of sharing a small bag of sweets as the week winds down.'
    },
    note: {
      zh: '瑞典也有對應說法「fredagsmys」（週五的放鬆時光）。',
      en: 'Paralleled in Sweden by fredagsmys (cozy Friday evening).'
    },
    query: '"fredagsslik" Danish tradition meaning'
  },
  {
    id: 'friluftsliv',
    term: 'Friluftsliv',
    script: '',
    pron: 'free-loofts-leev',
    origin: { zh: '挪威文', en: 'Norwegian' },
    tag: 'nature',
    meaning: {
      zh: '不分晴雨走進戶外空氣裡，把接觸自然當成日常呼吸，而非特別安排的運動。',
      en: 'Open-air living—stepping outside in all weather simply to stay close to nature.'
    },
    note: {
      zh: '「fri」（自由）＋「luft」（空氣）＋「liv」（生活），劇作家易卜生曾推崇此詞。',
      en: 'Literally "free-air life," popularized in print by Henrik Ibsen in 1859.'
    },
    query: '"friluftsliv" Norwegian Ibsen meaning'
  },
  {
    id: 'koselig',
    term: 'Koselig',
    script: '',
    pron: 'koo-shuh-lee',
    origin: { zh: '挪威文', en: 'Norwegian' },
    tag: 'warmth',
    meaning: {
      zh: '帶著一點屋外風冷、屋內爐火安穩的溫暖感，也常用來形容親切好相處的人。',
      en: 'A warm, welcoming sense of shelter and pleasant closeness—used for rooms, evenings, and people.'
    },
    note: {
      zh: '常與丹麥的 hygge 相提並論，更常延伸形容一頓好聊的飯局或一段山屋夜晚。',
      en: 'Close cousin to Danish hygge, often carrying a lively social warmth.'
    },
    query: '"koselig" Norwegian meaning vs hygge'
  },
  {
    id: 'forelsket',
    term: 'Forelsket',
    script: '',
    pron: 'for-el-sket',
    origin: { zh: '挪威文', en: 'Norwegian' },
    tag: 'warmth',
    meaning: {
      zh: '剛開始喜歡上一個人時，整個人像踩在微輕空氣上、藏也藏不住的雀躍感。',
      en: 'The luminous, weightless rush at the very beginning of falling in love.'
    },
    note: {
      zh: '在丹麥文與挪威文中皆常見，區別於更長久沉穩的「elske」（深愛）。',
      en: 'Distinct from long-term love; names the first bright season of infatuation.'
    },
    query: '"forelsket" Norwegian Danish meaning'
  },
  {
    id: 'utepils',
    term: 'Utepils',
    script: '',
    pron: 'oo-teh-pils',
    origin: { zh: '挪威文', en: 'Norwegian' },
    tag: 'gathering',
    meaning: {
      zh: '漫長冬天退去後，趁著第一道真正回暖的陽光，坐在戶外喝下的那一杯啤酒。',
      en: 'The very first cold beer enjoyed outdoors when spring sun finally feels warm enough.'
    },
    note: {
      zh: '「ute」（戶外）＋「pils」（皮爾森啤酒），是北歐迎接春季的小小標記。',
      en: 'Literally "outdoor pilsner," marking the quiet return of light in Norway.'
    },
    query: '"utepils" Norwegian meaning'
  },
  {
    id: 'lagom',
    term: 'Lagom',
    script: '',
    pron: 'lah-gom',
    origin: { zh: '瑞典文', en: 'Swedish' },
    tag: 'craft',
    meaning: {
      zh: '不多也不少，剛剛好夠用、剛剛好舒服，沒有過剩的負擔也沒有匱乏。',
      en: 'Neither too little nor too much—just the balanced measure that fits without excess.'
    },
    note: {
      zh: '語源來自古瑞典語「依循法律／恰當位置」（lag），而非坊間流傳的維京酒杯傳說。',
      en: 'Derived from an old dative form of lag (law/order), meaning "according to measure."'
    },
    query: '"lagom" Swedish etymology meaning'
  },
  {
    id: 'fika',
    term: 'Fika',
    script: '',
    pron: 'fee-kah',
    origin: { zh: '瑞典文', en: 'Swedish' },
    tag: 'gathering',
    meaning: {
      zh: '把正在忙的事暫時停下來，倒一杯咖啡配一塊小點心，認真地休息與聊幾句。',
      en: 'Pausing the day on purpose for coffee, a small pastry, and unhurried conversation.'
    },
    note: {
      zh: '源自 19 世紀「kaffi」（咖啡）音節倒置的俚語，既是名詞也是動詞。',
      en: 'Originated as a 19th-century slang inversion of kaffi (coffee).'
    },
    query: '"fika" Swedish etymology coffee break'
  },
  {
    id: 'mangata',
    term: 'Mångata',
    script: '',
    pron: 'mohn-gah-tah',
    origin: { zh: '瑞典文', en: 'Swedish' },
    tag: 'light',
    meaning: {
      zh: '滿月或彎月低垂時，月光倒映在暗色水面上，鋪成一條像是能走過去的銀色小路。',
      en: 'The shimmering road-like reflection cast by the moon across dark, still water.'
    },
    note: {
      zh: '「mån」（月亮）＋「gata」（街道），直譯就是「月亮的街道」。',
      en: 'Literally "moon-street," from måne (moon) and gata (road).'
    },
    query: '"mångata" Swedish word meaning'
  },
  {
    id: 'gokotta',
    term: 'Gökotta',
    script: '',
    pron: 'yer-kot-tah',
    origin: { zh: '瑞典文', en: 'Swedish' },
    tag: 'nature',
    meaning: {
      zh: '為了聽見清晨第一聲布穀鳥與鳥鳴，刻意在天還涼的時候早起出門散步。',
      en: 'Waking at dawn to step outside and listen to the first birdsong of the morning.'
    },
    note: {
      zh: '「gök」（布穀鳥）＋「otta」（黎明破曉），原是春夏之交的瑞典傳統。',
      en: 'From gök (cuckoo) and otta (early dawn).'
    },
    query: '"gökotta" Swedish meaning dawn'
  },
  {
    id: 'resfeber',
    term: 'Resfeber',
    script: '',
    pron: 'rays-feh-ber',
    origin: { zh: '瑞典文', en: 'Swedish' },
    tag: 'wander',
    meaning: {
      zh: '出發旅行前的那一晚，行李已經拉上拉鍊，心裡混合著一點忐忑與期待的微微發熱。',
      en: 'The restless flutter of nerves and anticipation felt right before setting out on a journey.'
    },
    note: {
      zh: '直譯「旅行熱」（旅＋發燒），德文亦稱 Reisefieber。',
      en: 'Literally "travel fever"; mirrored by German Reisefieber.'
    },
    query: '"resfeber" Swedish word meaning'
  },
  {
    id: 'smultronstalle',
    term: 'Smultronställe',
    script: '',
    pron: 'smool-tron-stel-leh',
    origin: { zh: '瑞典文', en: 'Swedish' },
    tag: 'solitude',
    meaning: {
      zh: '只有自己和極少數人知道的祕密角落，走進去就覺得安靜、被妥善安放。',
      en: 'A treasured, tucked-away spot known only to a few where you go to restore quiet.'
    },
    note: {
      zh: '直譯「野草莓生長的地方」，比喻那些不易被遊客打擾的小小寶地。',
      en: 'Literally "wild strawberry patch," a metaphor for a cherished personal refuge.'
    },
    query: '"smultronställe" Swedish meaning wild strawberry'
  },
  {
    id: 'sisu',
    term: 'Sisu',
    script: '',
    pron: 'see-soo',
    origin: { zh: '芬蘭文', en: 'Finnish' },
    tag: 'craft',
    meaning: {
      zh: '沒有激昂口號，在力氣好像快見底時仍靜靜往前多走一步的安靜骨氣。',
      en: 'Quiet, unsentimental grit—continuing calmly once ordinary stamina feels spent.'
    },
    note: {
      zh: '詞根原指「內在／腸腑」，常與北國長冬與耐力文化相連。',
      en: 'Rooted in the Finnish word for interior/guts; denotes steady resilience rather than bravado.'
    },
    query: '"sisu" Finnish concept meaning'
  },
  {
    id: 'kaamos',
    term: 'Kaamos',
    script: '',
    pron: 'kah-mos',
    origin: { zh: '芬蘭文', en: 'Finnish' },
    tag: 'light',
    meaning: {
      zh: '極圈冬季裡太陽整日不越過地平線的時節，天空終日留著靜謐的藍紫色微光。',
      en: 'The polar night season when the sun stays below the horizon and dusk lingers in deep blue.'
    },
    note: {
      zh: '並非全黑，芬蘭北部的積雪會把微弱天光折射成極為柔軟的藍調。',
      en: 'Far from pitch black—fresh snow reflects a serene, prolonged twilight glow.'
    },
    query: '"kaamos" Finnish polar night meaning'
  },
  {
    id: 'loyly',
    term: 'Löyly',
    script: '',
    pron: 'loy-loo',
    origin: { zh: '芬蘭文', en: 'Finnish' },
    tag: 'warmth',
    meaning: {
      zh: '把水澆上滾燙桑拿石時，那一瞬間騰起並包覆全身的溫熱蒸氣與呼吸感。',
      en: 'The gentle wave of steam and heat that rises when water is ladled onto hot sauna stones.'
    },
    note: {
      zh: '詞源可溯至古芬蘭-烏拉爾語中的「氣息、生命之靈」。',
      en: 'Historically connected in Uralic languages to "breath" or "spirit."'
    },
    query: '"löyly" Finnish sauna etymology meaning'
  },
  {
    id: 'gluggavedur',
    term: 'Gluggaveður',
    script: '',
    pron: 'glug-ga-veh-thur',
    origin: { zh: '冰島文', en: 'Icelandic' },
    tag: 'light',
    meaning: {
      zh: '隔著窗戶看出去陽光清朗得像好天氣，推門出去才發現風又冷又割人。',
      en: 'Weather that looks luminous and inviting through a window, yet bites cold the moment you step out.'
    },
    note: {
      zh: '「gluggi」（窗戶）＋「veður」（天氣），直譯就是「窗戶天氣」。',
      en: 'Literally "window-weather," from gluggi (window) and veður (weather).'
    },
    query: '"gluggaveður" Icelandic window weather'
  },

  // --- German (14) ---
  {
    id: 'waldeinsamkeit',
    term: 'Waldeinsamkeit',
    script: '',
    pron: 'vahlt-ine-zahm-kite',
    origin: { zh: '德文', en: 'German' },
    tag: 'solitude',
    meaning: {
      zh: '獨自走在安靜森林裡時，不覺得孤單，反而感到被樹木與天地穩穩擁住的自在。',
      en: 'The peaceful, grounded solitude of being alone in the woods, quietly connected to the trees.'
    },
    note: {
      zh: '由詩人路德維希·蒂克於 1796 年寫進童話，後來也影響了愛默生的自然散文。',
      en: 'Popularized by Ludwig Tieck (1796) and later echoed in Ralph Waldo Emerson’s poetry.'
    },
    query: '"Waldeinsamkeit" German word Tieck meaning'
  },
  {
    id: 'fernweh',
    term: 'Fernweh',
    script: '',
    pron: 'fairn-vay',
    origin: { zh: '德文', en: 'German' },
    tag: 'wander',
    meaning: {
      zh: '還沒去過遠方，心裡卻像生了一種對陌生海岸與異國街道的輕微鄉愁。',
      en: 'Homesickness for distant places you have never yet visited—an ache for the horizon.'
    },
    note: {
      zh: '與「Heimweh」（思鄉之痛）對照，「fern」（遠方）＋「weh」（痛／念想）。',
      en: 'Counterpart to Heimweh (homesickness); literally "far-ache."'
    },
    query: '"Fernweh" German etymology meaning'
  },
  {
    id: 'heimweh',
    term: 'Heimweh',
    script: '',
    pron: 'hime-vay',
    origin: { zh: '德文', en: 'German' },
    tag: 'memory',
    meaning: {
      zh: '離家在外久了，連熟悉樓梯的氣味或廚房的水壺聲都忽然變得令人心酸。',
      en: 'A quiet physical ache for home—its familiar light, voice, and unspoken rhythms.'
    },
    note: {
      zh: '17 世紀瑞士醫生曾以此詞形容離鄉士兵對阿爾卑斯山的深切思念。',
      en: 'First documented in 17th-century Swiss medicine to describe acute longing for home.'
    },
    query: '"Heimweh" German word origin meaning'
  },
  {
    id: 'sehnsucht',
    term: 'Sehnsucht',
    script: '',
    pron: 'zayn-zookht',
    origin: { zh: '德文', en: 'German' },
    tag: 'memory',
    meaning: {
      zh: '說不清究竟想回到過去還是前往某處，一種對更遠、更完整生活的長久惦念。',
      en: 'Deep, nameless yearning for something distant or unfinished that stays gently out of reach.'
    },
    note: {
      zh: '德國浪漫主義文學反覆描寫的核心情緒，難以用單一詞彙譯成中文或英文。',
      en: 'A central emotion of German Romanticism, blending longing with quiet wonder.'
    },
    query: '"Sehnsucht" German Romanticism meaning'
  },
  {
    id: 'geborgenheit',
    term: 'Geborgenheit',
    script: '',
    pron: 'geh-bor-gen-hite',
    origin: { zh: '德文', en: 'German' },
    tag: 'warmth',
    meaning: {
      zh: '知道自己被接住、不必防衛也不必證明什麼時的深層安全與安穩。',
      en: 'Deep shelter and reassurance—the feeling of being quietly held and completely safe.'
    },
    note: {
      zh: '來自古動詞「bergen」（妥善收藏與庇護），多於單純「沒有危險」的安靜感。',
      en: 'From bergen (to shelter/keep safe); deeper than mere physical safety.'
    },
    query: '"Geborgenheit" German word meaning'
  },
  {
    id: 'feierabend',
    term: 'Feierabend',
    script: '',
    pron: 'fy-er-ah-bent',
    origin: { zh: '德文', en: 'German' },
    tag: 'gathering',
    meaning: {
      zh: '一天的工作正式闔上電腦或收好工具後，真正屬於自己的傍晚與放鬆空氣。',
      en: 'The distinct hush and exhale of evening once the day’s work is cleanly put away.'
    },
    note: {
      zh: '原指節日前一晚的歇息準備，今日已成為德語日常最親切的「收工時間」。',
      en: 'Originally the eve before a holiday; now the cherished boundary marking work’s end.'
    },
    query: '"Feierabend" German meaning etymology'
  },
  {
    id: 'vorfreude',
    term: 'Vorfreude',
    script: '',
    pron: 'for-froy-deh',
    origin: { zh: '德文', en: 'German' },
    tag: 'warmth',
    meaning: {
      zh: '在真正盼望的事發生之前，光是在日曆上想著那一天就先涌上來的愉快。',
      en: 'The bright, quiet joy felt ahead of time while looking forward to something good.'
    },
    note: {
      zh: '「vor」（之前）＋「Freude」（喜悅），往往比事件本身維持得更從容。',
      en: 'Compound of vor (before) and Freude (joy); anticipatory gladness.'
    },
    query: '"Vorfreude" German meaning'
  },
  {
    id: 'weltschmerz',
    term: 'Weltschmerz',
    script: '',
    pron: 'velt-shmairts',
    origin: { zh: '德文', en: 'German' },
    tag: 'memory',
    meaning: {
      zh: '看見真實世界與心中期待之間的距離時，生出的那股低沉而清醒的嘆息。',
      en: 'A quiet weariness born from sensing the gap between how the world is and how it might be.'
    },
    note: {
      zh: '由德國作家尚·保羅（Jean Paul）於 1827 年所創，直譯「世界之痛」。',
      en: 'Coined by German writer Jean Paul in 1827; literally "world-pain."'
    },
    query: '"Weltschmerz" Jean Paul meaning'
  },
  {
    id: 'fingerspitzengefuhl',
    term: 'Fingerspitzengefühl',
    script: '',
    pron: 'fing-er-shpit-sen-geh-fewl',
    origin: { zh: '德文', en: 'German' },
    tag: 'craft',
    meaning: {
      zh: '像指尖一樣敏銳的分寸感，知道在細膩局勢裡該輕輕碰觸哪裡、退後幾步。',
      en: 'Delicate tactile intuition—knowing by feel how lightly to handle a subtle situation.'
    },
    note: {
      zh: '直譯「指尖的感覺」，常用於談判、演奏或照顧他人情緒。',
      en: 'Literally "fingertip feeling," applied to craft, diplomacy, and tact.'
    },
    query: '"Fingerspitzengefühl" German meaning'
  },
  {
    id: 'luftschloss',
    term: 'Luftschloss',
    script: '',
    pron: 'looft-shloss',
    origin: { zh: '德文', en: 'German' },
    tag: 'wander',
    meaning: {
      zh: '明知暫時未必能實現，仍偶爾在腦海裡認真蓋起的一座安靜空中城堡。',
      en: 'A castle built in the air—a gentle daydream sketched with more fondness than certainty.'
    },
    note: {
      zh: '「Luft」（空氣）＋「Schloss」（城堡），中文常近於「空中樓閣」卻更溫柔。',
      en: 'Compound of Luft (air) and Schloss (castle).'
    },
    query: '"Luftschloss" German word meaning'
  },
  {
    id: 'kummerspeck',
    term: 'Kummerspeck',
    script: '',
    pron: 'koom-er-shpek',
    origin: { zh: '德文', en: 'German' },
    tag: 'warmth',
    meaning: {
      zh: '失落或難過時靠著多吃一點安慰自己，不知不覺留在身上的那層柔軟「悲傷肉」。',
      en: 'The extra weight quietly gained from comforting oneself with food during sorrowful days.'
    },
    note: {
      zh: '「Kummer」（悲傷）＋「Speck」（培根／脂肪），帶著德語特有的冷幽默。',
      en: 'Literally "grief-bacon," a gently ironic everyday German compound.'
    },
    query: '"Kummerspeck" German word meaning'
  },
  {
    id: 'schnapsidee',
    term: 'Schnapsidee',
    script: '',
    pron: 'shnaps-ee-day',
    origin: { zh: '德文', en: 'German' },
    tag: 'gathering',
    meaning: {
      zh: '深夜聊天興起時覺得簡直絕妙，隔天清醒一看卻忍不住笑出聲的荒唐好點子。',
      en: 'A wildly bold idea that sounds brilliant late at night and mildly absurd in morning light.'
    },
    note: {
      zh: '「Schnaps」（烈酒）＋「Idee」（點子），常用於自嘲或朋友間打趣。',
      en: 'Literally "schnapps idea," used fondly for whimsical schemes.'
    },
    query: '"Schnapsidee" German meaning'
  },
  {
    id: 'torschlusspanik',
    term: 'Torschlusspanik',
    script: '',
    pron: 'tor-shloos-pah-nik',
    origin: { zh: '德文', en: 'German' },
    tag: 'memory',
    meaning: {
      zh: '像趕在城門即將關閉前的微慌，怕隨著年齡或時節推移，某些選擇會悄然關上。',
      en: 'The faint rush of urgency felt as time moves on, as though a gate might quietly close.'
    },
    note: {
      zh: '直譯「關門前的恐慌」，源於中世紀城門於黃昏準時上鎖的經驗。',
      en: 'Literally "gate-closing panic," evoking medieval town gates locking at dusk.'
    },
    query: '"Torschlusspanik" German etymology meaning'
  },
  {
    id: 'wanderlust',
    term: 'Wanderlust',
    script: '',
    pron: 'vahn-der-loost',
    origin: { zh: '德文', en: 'German' },
    tag: 'wander',
    meaning: {
      zh: '看見地圖上陌生小徑或聽到遠行腳步時，腳底自然生出的漫遊與出發衝動。',
      en: 'A quiet, persistent pull toward walking new paths and seeing unfamiliar landscapes.'
    },
    note: {
      zh: '「wandern」（徒步漫行）＋「Lust」（渴望），1902 年後被英語廣泛借用。',
      en: 'From wandern (to hike/roam) and Lust (desire); absorbed into English in the early 1900s.'
    },
    query: '"Wanderlust" German etymology hiking'
  },

  // --- French (11) ---
  {
    id: 'flaneur',
    term: 'Flâneur',
    script: '',
    pron: 'flah-nur',
    origin: { zh: '法文', en: 'French' },
    tag: 'wander',
    meaning: {
      zh: '不趕時間地沿著街廓慢慢走，把城市光影、櫥窗與擦肩而過的人都當作靜默閱讀。',
      en: 'An unhurried stroller who wanders city streets simply to observe light, faces, and rhythms.'
    },
    note: {
      zh: '由波特萊爾與班雅明賦予現代都市漫遊的觀察者意義。',
      en: 'Given literary permanence by Charles Baudelaire and Walter Benjamin.'
    },
    query: '"flâneur" Baudelaire Walter Benjamin meaning'
  },
  {
    id: 'depaysement',
    term: 'Dépaysement',
    script: '',
    pron: 'day-pay-eez-mahn',
    origin: { zh: '法文', en: 'French' },
    tag: 'wander',
    meaning: {
      zh: '離開熟悉的語言、街景與習慣後，因為一點點不習慣而突然重新看清眼前的清新感。',
      en: 'The alert, slightly disoriented freshness of stepping outside your familiar country and habits.'
    },
    note: {
      zh: '字根來自「pays」（鄉土），直譯是「被移出原本的地方」。',
      en: 'From pays (country/region); literally being gently un-placed.'
    },
    query: '"dépaysement" French meaning'
  },
  {
    id: 'retrouvailles',
    term: 'Retrouvailles',
    script: '',
    pron: 'ruh-troo-vie',
    origin: { zh: '法文', en: 'French' },
    tag: 'gathering',
    meaning: {
      zh: '分隔許久之後終於再見面時，話還沒說幾句就先感覺踏實與微笑的重逢瞬間。',
      en: 'The quiet relief and warmth of reuniting with someone after a long stretch apart.'
    },
    note: {
      zh: '總是採複數形式，如同這份喜悅是由好幾個擁抱、停頓與笑聲疊出來的。',
      en: 'Always used in the plural, as though reunion unfolds in several gentle beats.'
    },
    query: '"retrouvailles" French meaning plural'
  },
  {
    id: 'l-heure-bleue',
    term: 'L’heure bleue',
    script: '',
    pron: 'lur bluh',
    origin: { zh: '法文', en: 'French' },
    tag: 'light',
    meaning: {
      zh: '日落之後、全黑之前那短短二十分鐘，整座城市與天空都被染成柔軟的深藍。',
      en: 'The brief indigo hush between sunset and night, when sky and streetlights softly balance.'
    },
    note: {
      zh: '直譯「藍色時刻」，也是許多攝影師與散步者偏愛的靜謐光線。',
      en: 'Literally "the blue hour," prized by painters, photographers, and evening walkers.'
    },
    query: '"l\'heure bleue" French twilight meaning'
  },
  {
    id: 'esprit-de-l-escalier',
    term: 'Esprit de l’escalier',
    script: '',
    pron: 'es-pree duh les-kal-yay',
    origin: { zh: '法文', en: 'French' },
    tag: 'memory',
    meaning: {
      zh: '聚會散場、已經走到樓梯底下時，才後知後覺想到剛才最漂亮的一句回應。',
      en: 'Thinking of the exact right reply only after leaving the room and reaching the stairs.'
    },
    note: {
      zh: '由法國哲學家狄德羅（Denis Diderot）在晚宴失語後自嘲寫下，直譯「樓梯上的機智」。',
      en: 'Coined by Denis Diderot after a dinner party; literally "staircase wit."'
    },
    query: '"esprit de l\'escalier" Diderot origin'
  },
  {
    id: 'l-appel-du-vide',
    term: 'L’appel du vide',
    script: '',
    pron: 'la-pel doo veed',
    origin: { zh: '法文', en: 'French' },
    tag: 'solitude',
    meaning: {
      zh: '站在高處欄杆邊時，心頭一閃而過「如果跳下去會怎樣」的短促眩暈與清醒。',
      en: 'The fleeting, startled thought of leaping when standing on a high ledge—and stepping back.'
    },
    note: {
      zh: '心理學稱作「高處現象」，其實常伴隨著人更確定自己珍惜當下的生命。',
      en: 'Studied in psychology as the "high place phenomenon," reflecting life-preserving alertness.'
    },
    query: '"l\'appel du vide" high place phenomenon meaning'
  },
  {
    id: 'frisson',
    term: 'Frisson',
    script: '',
    pron: 'free-sohn',
    origin: { zh: '法文', en: 'French' },
    tag: 'light',
    meaning: {
      zh: '一段樂句突然轉折或文字直擊心底時，沿著肩頸與手背悄悄走過的一陣微顫。',
      en: 'The sudden brief shiver along the skin brought on by music, light, or a precise sentence.'
    },
    note: {
      zh: '字義兼具「寒顫」與「審美顫慄」，神經科學亦稱「皮膚高潮」或音樂冷顫。',
      en: 'Used in French and English psychology alike for aesthetic chills.'
    },
    query: '"frisson" aesthetic chills meaning'
  },
  {
    id: 'trouvaille',
    term: 'Trouvaille',
    script: '',
    pron: 'troo-vie',
    origin: { zh: '法文', en: 'French' },
    tag: 'wander',
    meaning: {
      zh: '本來沒刻意在找，卻在轉角舊書攤、抽屜或一場閒談裡意外撿到的小寶藏。',
      en: 'A small lucky discovery stumbled upon entirely by chance—a book, song, or quiet café.'
    },
    note: {
      zh: '源自法文動詞「trouver」（遇見／發現）。',
      en: 'From trouver (to find).'
    },
    query: '"trouvaille" French word meaning'
  },
  {
    id: 'serein',
    term: 'Serein',
    script: '',
    pron: 'suh-rahn',
    origin: { zh: '法文', en: 'French' },
    tag: 'nature',
    meaning: {
      zh: '晴朗無雲的黃昏，天空卻忽然飄下幾滴細如薄霧的小雨。',
      en: 'A fine, quiet evening rain falling unexpectedly out of an otherwise clear sky.'
    },
    note: {
      zh: '原與古法語「黃昏」（soir）有關，後來才與拉丁語「晴朗」（serenus）合流。',
      en: 'Historically linked to evening mist before blending with Latin serenus (clear, calm).'
    },
    query: '"serein" French rain clear sky meaning'
  },
  {
    id: 'reviens-y',
    term: 'Reviens-y',
    script: '',
    pron: 'ruh-vyahn-zee',
    origin: { zh: '法文', en: 'French' },
    tag: 'warmth',
    meaning: {
      zh: '菜餚或茶點清淡卻耐人尋味，吃完一口後不由自主又伸手再舀一口的餘韻。',
      en: 'A subtle, lingering taste in food or drink that quietly invites you back for one more bite.'
    },
    note: {
      zh: '源自「un goût de reviens-y」，直譯就是「讓人想再回來的味道」。',
      en: 'From un goût de reviens-y—literally "a taste of come-back-to-it."'
    },
    query: '"goût de reviens-y" French meaning'
  },
  {
    id: 'terroir',
    term: 'Terroir',
    script: '',
    pron: 'tair-wahr',
    origin: { zh: '法文', en: 'French' },
    tag: 'nature',
    meaning: {
      zh: '一片土地的土壤、雨量、海風與日照，悄悄寫進茶葉、稻米與葡萄酒裡的氣息。',
      en: 'The distinct signature of soil, rain, wind, and slope tasted in tea, grain, or wine.'
    },
    note: {
      zh: '中文常譯為「風土」，涵蓋自然條件與世代農人的照料方式。',
      en: 'Often translated as "sense of place," uniting natural microclimate with human stewardship.'
    },
    query: '"terroir" French meaning wine tea'
  },

  // --- Spanish (8) ---
  {
    id: 'sobremesa',
    term: 'Sobremesa',
    script: '',
    pron: 'so-breh-meh-sah',
    origin: { zh: '西班牙文', en: 'Spanish' },
    tag: 'gathering',
    meaning: {
      zh: '飯菜早就吃完了，盤子還留在桌上，大家卻沒急著起身，繼續鬆鬆聊天的一段時光。',
      en: 'The lingering conversation shared around the table long after the last plate is cleared.'
    },
    note: {
      zh: '直譯「在餐桌之上」（sobre + mesa），被視為西班牙與拉美餐桌最珍貴的部分。',
      en: 'Literally "over the table"; a cherished ritual across Spain and Latin America.'
    },
    query: '"sobremesa" Spanish word meaning'
  },
  {
    id: 'duende',
    term: 'Duende',
    script: '',
    pron: 'dwen-deh',
    origin: { zh: '西班牙文', en: 'Spanish' },
    tag: 'craft',
    meaning: {
      zh: '歌聲、舞步或詩句在某個瞬間不再只是技巧，而是像有一股不可言說的靈光穿身而過。',
      en: 'The electric, inexplicable spark when a song or performance moves past technique into presence.'
    },
    note: {
      zh: '詩人羅卡（Federico García Lorca）曾在著名演講中詳述此一藝術魔力。',
      en: 'Celebrated by poet Federico García Lorca in his 1933 lecture on flamenco and art.'
    },
    query: '"duende" Lorca Spanish meaning'
  },
  {
    id: 'querencia',
    term: 'Querencia',
    script: '',
    pron: 'keh-ren-syah',
    origin: { zh: '西班牙文', en: 'Spanish' },
    tag: 'solitude',
    meaning: {
      zh: '一個人不必用力也能回到自己的位置，像熟悉的老椅或家裡固定被陽光曬到的角落。',
      en: 'A quiet refuge where your energy gathers back and you feel unmistakably yourself.'
    },
    note: {
      zh: '源自動詞「querer」（喜愛、渴望），在日常中指讓人安心的歸屬角落。',
      en: 'Derived from querer (to love/seek); a place of innate calm and grounding.'
    },
    query: '"querencia" Spanish word meaning'
  },
  {
    id: 'estrenar',
    term: 'Estrenar',
    script: '',
    pron: 'es-treh-nar',
    origin: { zh: '西班牙文', en: 'Spanish' },
    tag: 'craft',
    meaning: {
      zh: '第一次穿上新外套、第一次啟用新筆記本或踏進一間新房間時，那份微亮的新鮮感。',
      en: 'To wear, open, or step into something for the very first time—honoring a clean beginning.'
    },
    note: {
      zh: '也是動詞，在西語裡一顆獨立的字就能說完「開新物使用」的輕快。',
      en: 'A single everyday Spanish verb capturing the small pleasure of a first use.'
    },
    query: '"estrenar" Spanish verb meaning'
  },
  {
    id: 'madrugada',
    term: 'Madrugada',
    script: '',
    pron: 'mah-droo-gah-dah',
    origin: { zh: '西班牙文', en: 'Spanish' },
    tag: 'light',
    meaning: {
      zh: '午夜已過、太陽還沒升起的那段安靜黑夜，街道與呼吸都顯得格外空曠透明。',
      en: 'The hushed, glassy stretch between midnight and dawn before the waking city begins.'
    },
    note: {
      zh: '在葡萄牙文中同樣存在，與單純的「清晨」（mañana）或「夜晚」（noche）清楚區分。',
      en: 'Shared with Portuguese; names the quiet liminal hours after dark and before sunrise.'
    },
    query: '"madrugada" Spanish Portuguese meaning'
  },
  {
    id: 'arrebol',
    term: 'Arrebol',
    script: '',
    pron: 'ah-reh-bol',
    origin: { zh: '西班牙文', en: 'Spanish' },
    tag: 'light',
    meaning: {
      zh: '日出或日落時分，雲層邊緣被低垂陽光悄悄染上的一抹珊瑚紅或橘粉光澤。',
      en: 'The warm coral and rose flush brushed across clouds at sunrise or sunset.'
    },
    note: {
      zh: '與拉丁語「rubor」（紅潤）同源，常出現在西班牙語詩歌中。',
      en: 'Related to Latin rubor (redness); a poetic word for sunlit cloud-glow.'
    },
    query: '"arrebol" Spanish word meaning clouds'
  },
  {
    id: 'friolero',
    term: 'Friolero',
    script: '',
    pron: 'free-oh-leh-roh',
    origin: { zh: '西班牙文', en: 'Spanish' },
    tag: 'warmth',
    meaning: {
      zh: '特別怕冷、在微微涼意裡就會立刻想拉起圍巾或把雙手收進杯子裡的人。',
      en: 'A person especially sensitive to the cold—quick to reach for a scarf or a warm mug.'
    },
    note: {
      zh: '在西班牙語裡是一個親切帶點笑意的日常形容詞（陰性作 friolera）。',
      en: 'An affectionate everyday noun/adjective (feminine: friolera).'
    },
    query: '"friolero" Spanish meaning'
  },
  {
    id: 'desvelado',
    term: 'Desvelado',
    script: '',
    pron: 'des-veh-lah-doh',
    origin: { zh: '西班牙文', en: 'Spanish' },
    tag: 'solitude',
    meaning: {
      zh: '不是單純沒睡著，而是夜裡眼睛還亮著、思緒清醒得放不下來，直到天色微白。',
      en: 'Lying wide awake through the night, mind clear and restless until morning arrives.'
    },
    note: {
      zh: '字面帶有「無法拉下眼瞼／面紗」的意象，也指熬夜守護一件事的人。',
      en: 'Literally "un-veiled"; also used warmly for keeping vigil over someone or a project.'
    },
    query: '"desvelado" Spanish word meaning'
  },

  // --- Portuguese (6) ---
  {
    id: 'saudade',
    term: 'Saudade',
    script: '',
    pron: 'sow-dah-jee',
    origin: { zh: '葡萄牙文', en: 'Portuguese' },
    tag: 'memory',
    meaning: {
      zh: '對曾深深珍愛、如今不在身邊的人事物，懷著一種柔軟而微酸的長久思念。',
      en: 'A bittersweet, tender longing for someone or something loved and no longer near.'
    },
    note: {
      zh: '與法朵（Fado）歌謠息息相關，連「可能永遠不再回來」的淡淡知覺也包含在內。',
      en: 'Deeply woven into Portuguese fado music; holds both gratitude and quiet absence.'
    },
    query: '"saudade" Portuguese meaning etymology'
  },
  {
    id: 'cafune',
    term: 'Cafuné',
    script: '',
    pron: 'kah-foo-neh',
    origin: { zh: '巴西葡文', en: 'Brazilian Portuguese' },
    tag: 'warmth',
    meaning: {
      zh: '什麼話也不用說，只是輕輕把手指穿過對方頭髮，慢慢安撫的溫柔觸碰。',
      en: 'Gently running your fingers through someone’s hair in quiet affection or comfort.'
    },
    note: {
      zh: '一般認為源自金本杜語（Kimbundu）詞根，是巴西日常裡極為親切的動詞片語。',
      en: 'Widely traced to Kimbundu roots brought to Brazil; used as fazer cafuné.'
    },
    query: '"cafuné" Brazilian Portuguese meaning etymology'
  },
  {
    id: 'desenrascanco',
    term: 'Desenrascanço',
    script: '',
    pron: 'deh-zen-ras-kan-soo',
    origin: { zh: '葡萄牙文', en: 'Portuguese' },
    tag: 'craft',
    meaning: {
      zh: '手邊明明沒有完美工具或現成答案，卻依然能冷靜用身邊的小東西解開難題。',
      en: 'Quietly improvising a workable way out of a jam using whatever happens to be at hand.'
    },
    note: {
      zh: '與印地語的 jugaad 遙相呼應，描寫的都是不慌不忙的民間巧思。',
      en: 'A Portuguese cousin to Hindi jugaad—calm resourcefulness without panic.'
    },
    query: '"desenrascanço" Portuguese meaning'
  },
  {
    id: 'aconchego',
    term: 'Aconchego',
    script: '',
    pron: 'ah-kohn-sheh-goo',
    origin: { zh: '葡萄牙文', en: 'Portuguese' },
    tag: 'warmth',
    meaning: {
      zh: '被妥善擁在暖和被窩、屋簷或親友身旁時，那份不用著急起身的安全舒坦。',
      en: 'Snug, reassuring warmth—the quiet comfort of shelter, soft linen, or familiar arms.'
    },
    note: {
      zh: '來自動詞「aconchegar」（輕輕拉近靠攏），語氣比「舒適」更貼身柔軟。',
      en: 'From aconchegar (to draw close); warmer and more intimate than mere comfort.'
    },
    query: '"aconchego" Portuguese meaning'
  },
  {
    id: 'desassossego',
    term: 'Desassossego',
    script: '',
    pron: 'deh-zah-soo-seh-goo',
    origin: { zh: '葡萄牙文', en: 'Portuguese' },
    tag: 'solitude',
    meaning: {
      zh: '外表看來一切平靜，心底卻有一種說不上名字的細微躁動與清醒不安。',
      en: 'A quiet, persistent inner restlessness beneath an otherwise still surface.'
    },
    note: {
      zh: '葡萄牙詩人費爾南多·佩索亞（Fernando Pessoa）的代表散文即名為《惶然錄》。',
      en: 'Title of Fernando Pessoa’s classic work, The Book of Disquiet (Livro do Desassossego).'
    },
    query: '"desassossego" Fernando Pessoa Portuguese meaning'
  },
  {
    id: 'mormaco',
    term: 'Mormaço',
    script: '',
    pron: 'mor-mah-soo',
    origin: { zh: '葡萄牙文', en: 'Portuguese' },
    tag: 'nature',
    meaning: {
      zh: '天色多雲甚至沒有直曬陽光，空氣卻悶悶暖暖、像一場雨正在暗暗醞釀。',
      en: 'Heavy, humid warmth hanging beneath overcast skies, often hinting at rain to come.'
    },
    note: {
      zh: '精準形容亞熱帶午後常見、既非晴朗亦非涼爽的厚重空氣。',
      en: 'Familiar across humid coasts—warmth without direct glare.'
    },
    query: '"mormaço" Portuguese weather meaning'
  },

  // --- Italian (7) ---
  {
    id: 'dolce-far-niente',
    term: 'Dolce far niente',
    script: '',
    pron: 'dol-cheh far nyen-teh',
    origin: { zh: '義大利文', en: 'Italian' },
    tag: 'solitude',
    meaning: {
      zh: '什麼也不必趕、什麼也不算進度，只是安心享受「無所事事的甜美」。',
      en: 'The unhurried sweetness of doing nothing at all, completely free of guilt.'
    },
    note: {
      zh: '與單純滑手機拖延不同，它是一段有意識地留給呼吸與日光的空白。',
      en: 'Not passive procrastination—an intentional pause to simply inhabit the afternoon.'
    },
    query: '"dolce far niente" Italian meaning'
  },
  {
    id: 'passeggiata',
    term: 'Passeggiata',
    script: '',
    pron: 'pah-sed-jah-tah',
    origin: { zh: '義大利文', en: 'Italian' },
    tag: 'gathering',
    meaning: {
      zh: '傍晚微涼時沿著廣場與街道慢慢走一圈，不為到達哪裡，只為看看鄰里與暮色。',
      en: 'The unhurried early-evening stroll taken purely to greet neighbors and catch the fading light.'
    },
    note: {
      zh: '在許多義大利小鎮，黃昏時分出門散步幾乎是一場不用預約的社區問候。',
      en: 'A daily ritual in Italian towns where walking itself becomes a quiet social gathering.'
    },
    query: '"passeggiata" Italian evening stroll tradition'
  },
  {
    id: 'abbiocco',
    term: 'Abbiocco',
    script: '',
    pron: 'ah-byok-koh',
    origin: { zh: '義大利文', en: 'Italian' },
    tag: 'warmth',
    meaning: {
      zh: '吃過一頓豐盛溫暖的午餐後，眼皮自然變重、整個人只想靠在椅背打個盹的微倦。',
      en: 'The pleasant, heavy-lidded drowsiness that gently rolls in after a hearty meal.'
    },
    note: {
      zh: '帶有一點可愛的日常感，在週日家庭午餐後尤其常見。',
      en: 'An affectionate everyday Italian word, especially true after Sunday lunch.'
    },
    query: '"abbiocco" Italian word meaning'
  },
  {
    id: 'culaccino',
    term: 'Culaccino',
    script: '',
    pron: 'koo-laht-chee-noh',
    origin: { zh: '義大利文', en: 'Italian' },
    tag: 'craft',
    meaning: {
      zh: '冰涼玻璃杯拿開之後，安靜留在木桌表面那一圈微濕的圓形水痕。',
      en: 'The faint, damp ring left behind on a table by the bottom of a cold glass.'
    },
    note: {
      zh: '原本也指長條麵包的頭尾兩端，後來也常指杯底留下的短暫印記。',
      en: 'Also used for the crust end of a loaf, as well as the transient ring of condensation.'
    },
    query: '"culaccino" Italian word meaning glass ring'
  },
  {
    id: 'meriggiare',
    term: 'Meriggiare',
    script: '',
    pron: 'meh-rid-jah-reh',
    origin: { zh: '義大利文', en: 'Italian' },
    tag: 'nature',
    meaning: {
      zh: '正午陽光最烈的時候，退到樹蔭或牆影底下靜靜歇息，聽著蟬聲走過中午。',
      en: 'Resting quietly in cool shade during the brightest heat of midday.'
    },
    note: {
      zh: '諾貝爾文學獎詩人蒙塔萊（Eugenio Montale）有著名詩作以此詞開篇。',
      en: 'Made iconic by Nobel laureate Eugenio Montale’s poem Meriggiare pallido e assorto.'
    },
    query: '"meriggiare" Eugenio Montale Italian meaning'
  },
  {
    id: 'sprezzatura',
    term: 'Sprezzatura',
    script: '',
    pron: 'spret-sah-too-rah',
    origin: { zh: '義大利文', en: 'Italian' },
    tag: 'craft',
    meaning: {
      zh: '背後其實下足了工夫，呈現出來卻顯得毫不費力、自然得像天生如此。',
      en: 'Studied ease—making practiced craft look natural, calm, and completely effortless.'
    },
    note: {
      zh: '由文藝復興作家卡斯蒂利奧內於 1528 年《廷臣論》中提出。',
      en: 'Introduced by Baldassare Castiglione in The Book of the Courtier (1528).'
    },
    query: '"sprezzatura" Castiglione meaning'
  },
  {
    id: 'magari',
    term: 'Magari',
    script: '',
    pron: 'mah-gah-ree',
    origin: { zh: '義大利文', en: 'Italian' },
    tag: 'wander',
    meaning: {
      zh: '把「要真能那樣就好了」這整句輕輕含在一個詞裡，帶點嚮往又帶著微笑。',
      en: 'A single word holding both wistfulness and hope: "if only," or "how nice that would be."'
    },
    note: {
      zh: '來自古希臘語「makários」（有福的），單獨脫口而出就能表達心情。',
      en: 'Traces back to Greek makários (blessed); versatile across conversation.'
    },
    query: '"magari" Italian word meaning etymology'
  },

  // --- Dutch (5) ---
  {
    id: 'gezelligheid',
    term: 'Gezelligheid',
    script: '',
    pron: 'kheh-zel-ikh-hite',
    origin: { zh: '荷蘭文', en: 'Dutch' },
    tag: 'gathering',
    meaning: {
      zh: '空氣裡那股讓人想多坐一會兒的融洽與熱絡，不奢華，只要燈光柔和、談話自然。',
      en: 'Warm, convivial atmosphere—the inviting ease of a cozy room and good company.'
    },
    note: {
      zh: '荷蘭人日常最常用的形容詞之一，涵蓋空間、氣氛與相聚時的舒服感。',
      en: 'One of the most central untranslatable words in Dutch daily life.'
    },
    query: '"gezelligheid" Dutch meaning'
  },
  {
    id: 'uitwaaien',
    term: 'Uitwaaien',
    script: '',
    pron: 'owt-vie-en',
    origin: { zh: '荷蘭文', en: 'Dutch' },
    tag: 'nature',
    meaning: {
      zh: '刻意走到海邊或迎風步道，讓強勁的風把一整天擠在腦海裡的雜訊吹散。',
      en: 'Walking out into crisp wind on purpose to let it clear and air out your mind.'
    },
    note: {
      zh: '「uit」（向外）＋「waaien」（吹風），直譯就是「出去被風吹透」。',
      en: 'From uit (out) and waaien (to blow); literally "to walk out into the wind."'
    },
    query: '"uitwaaien" Dutch word meaning'
  },
  {
    id: 'niksen',
    term: 'Niksen',
    script: '',
    pron: 'nik-sen',
    origin: { zh: '荷蘭文', en: 'Dutch' },
    tag: 'solitude',
    meaning: {
      zh: '不追求效率、也沒有一定要完成的目的，單純放空坐著聽雨或看雲移過去。',
      en: 'Doing nothing without purpose—simply sitting still and letting the mind drift unsteered.'
    },
    note: {
      zh: '源自荷蘭語「niks」（什麼都沒有），是刻意反對過度緊繃的小習慣。',
      en: 'Derived from niks (nothing), embracing quiet idleness as mental rest.'
    },
    query: '"niksen" Dutch meaning doing nothing'
  },
  {
    id: 'voorpret',
    term: 'Voorpret',
    script: '',
    pron: 'for-pret',
    origin: { zh: '荷蘭文', en: 'Dutch' },
    tag: 'warmth',
    meaning: {
      zh: '快樂還沒真正抵達之前，光是翻看行程、準備衣服或倒數日子就先享受到的歡喜。',
      en: 'The bright enjoyment of looking forward to an outing or celebration before it arrives.'
    },
    note: {
      zh: '與德文 Vorfreude 同義，另有相反概念「napret」（結束後的回味）。',
      en: 'Paralleled by German Vorfreude; paired with napret (joy lingering afterward).'
    },
    query: '"voorpret" Dutch word meaning'
  },
  {
    id: 'kuieren',
    term: 'Kuieren',
    script: '',
    pron: 'kow-yuh-ren',
    origin: { zh: '荷蘭文', en: 'Dutch' },
    tag: 'wander',
    meaning: {
      zh: '不為了趕路也不為了計步數，只是雙手插在口袋裡、腳步輕輕地四處閒晃。',
      en: 'To stroll slowly and aimlessly for the pure quiet pleasure of moving unhurriedly.'
    },
    note: {
      zh: '在荷蘭北部方言中，還引申出「坐著慢慢聊天」的親切意思。',
      en: 'In regional Dutch dialects, it also extends to chatting leisurely.'
    },
    query: '"kuieren" Dutch verb meaning'
  },

  // --- English & Modern Coinages (9, clearly labeled where coined) ---
  {
    id: 'sonder',
    term: 'Sonder',
    script: '',
    pron: 'son-der',
    origin: { zh: '現代英文', en: 'Modern English' },
    tag: 'wander',
    meaning: {
      zh: '某個瞬間突然意識到，擦肩而過的每個陌生人，也各自活在和自己一樣龐雜細膩的人生裡。',
      en: 'The sudden realization that every passerby is living a life as vivid and layered as your own.'
    },
    note: {
      zh: '由 John Koenig 於 2012 年《模糊悲傷辭典》所創，雖非古典詞彙卻廣受共鳴。',
      en: 'Coined in 2012 by John Koenig in The Dictionary of Obscure Sorrows.'
    },
    query: '"sonder" John Koenig Dictionary of Obscure Sorrows'
  },
  {
    id: 'petrichor',
    term: 'Petrichor',
    script: '',
    pron: 'peh-tri-kor',
    origin: { zh: '英文', en: 'English' },
    tag: 'nature',
    meaning: {
      zh: '久旱之後第一陣雨落上乾燥泥土與石面時，緩緩升起的那股清冽泥土香氣。',
      en: 'The unmistakable earthy scent rising when rain first falls on dry soil and warm stone.'
    },
    note: {
      zh: '由澳洲科學家 Bear 與 Thomas 於 1964 年命名，源自希臘語「石頭」與「神之血」。',
      en: 'Coined by researchers Isabel Joy Bear and Richard Thomas in Nature (1964).'
    },
    query: '"petrichor" 1964 Bear Thomas Nature etymology'
  },
  {
    id: 'vellichor',
    term: 'Vellichor',
    script: '',
    pron: 'vel-i-kor',
    origin: { zh: '現代英文', en: 'Modern English' },
    tag: 'memory',
    meaning: {
      zh: '走進舊書店時，紙頁微黃氣息與滿牆被他人翻閱過的故事所喚起的安靜迷惘。',
      en: 'The wistful stillness felt inside used bookstores lined with pages already lived through.'
    },
    note: {
      zh: '同樣出自 John Koenig 的現代造詞，融合 vellum（羊皮紙）與 ichor 的意象。',
      en: 'A modern coinage by John Koenig blending vellum (parchment) and ichor.'
    },
    query: '"vellichor" John Koenig meaning'
  },
  {
    id: 'apricity',
    term: 'Apricity',
    script: '',
    pron: 'uh-pri-si-tee',
    origin: { zh: '古英文詞彙', en: 'Archaic English' },
    tag: 'light',
    meaning: {
      zh: '清冷冬日裡，恰好曬在臉龐與手背上的那一小塊安靜陽光與暖度。',
      en: 'The quiet warmth of the sun felt on your face during a crisp winter day.'
    },
    note: {
      zh: '收錄於 1656 年 Thomas Blount 辭典，源自拉丁語 apricus（向陽溫暖的）。',
      en: 'Recorded in Thomas Blount’s Glossographia (1656), from Latin apricus (sunny).'
    },
    query: '"apricity" 1656 Thomas Blount winter sun'
  },
  {
    id: 'serendipity',
    term: 'Serendipity',
    script: '',
    pron: 'seh-ren-di-pi-tee',
    origin: { zh: '英文', en: 'English' },
    tag: 'wander',
    meaning: {
      zh: '並未刻意尋找，卻在留心與偶然之間剛好遇見一件出乎意料的美好事物。',
      en: 'Stumbling upon something unexpectedly fortunate through chance paired with quiet attention.'
    },
    note: {
      zh: '1754 年由作家 Horace Walpole 依據波斯童話《錫蘭三王子》所創。',
      en: 'Coined in 1754 by Horace Walpole after the fairy tale The Three Princes of Serendip.'
    },
    query: '"serendipity" Horace Walpole 1754 origin'
  },
  {
    id: 'halcyon',
    term: 'Halcyon',
    script: '',
    pron: 'hal-see-on',
    origin: { zh: '英文', en: 'English' },
    tag: 'memory',
    meaning: {
      zh: '回頭想起時顯得風平浪靜、光色柔暖的一段安好往日。',
      en: 'Calm, golden, and unhurried—often used for peaceful days looked back upon fondly.'
    },
    note: {
      zh: '典出希臘神話中的翠鳥，傳說牠在海上築巢的冬日裡海面會平息無波。',
      en: 'From Greek halkyōn (kingfisher), rumored in myth to calm winter seas while nesting.'
    },
    query: '"halcyon" etymology kingfisher myth'
  },
  {
    id: 'psithurism',
    term: 'Psithurism',
    script: '',
    pron: 'sith-yoo-riz-um',
    origin: { zh: '英文', en: 'English' },
    tag: 'nature',
    meaning: {
      zh: '風穿過樹林枝葉時，層層輕輕摩挲發出的細碎沙沙聲。',
      en: 'The soft whispering rustle of wind passing gently through leaves and branches.'
    },
    note: {
      zh: '源自古希臘語 psithúrisma（低語聲），在英語中是極具畫面感的擬聲文學詞。',
      en: 'From Ancient Greek psithúrisma (a whispering sound).'
    },
    query: '"psithurism" etymology wind leaves'
  },
  {
    id: 'liminal',
    term: 'Liminal',
    script: '',
    pron: 'li-mi-nal',
    origin: { zh: '英文', en: 'English' },
    tag: 'light',
    meaning: {
      zh: '站在「已經離開」與「尚未到達」之間的過渡門檻上，像清晨的空月台或換季前一晚。',
      en: 'In-between and transitional—like an empty platform at dawn or the eve between seasons.'
    },
    note: {
      zh: '源自拉丁語 limen（門檻），人類學家用以描述狀態轉換的靜默階段。',
      en: 'From Latin limen (threshold), adopted in anthropology for transitional states.'
    },
    query: '"liminal" etymology threshold anthropology'
  },
  {
    id: 'alpenglow',
    term: 'Alpenglow',
    script: '',
    pron: 'al-pen-gloh',
    origin: { zh: '英文', en: 'English' },
    tag: 'light',
    meaning: {
      zh: '太陽將落或剛出前，遠處雪白山稜獨自被斜射成粉金色的短暫餘暉。',
      en: 'The soft rose and amber glow lighting high mountain peaks just before sunrise or after dusk.'
    },
    note: {
      zh: '譯借自德文 Alpenglühen，指的是大氣折射留在高處岩雪上的微光。',
      en: 'Calque of German Alpenglühen, naming indirect twilight light across high summits.'
    },
    query: '"alpenglow" Alpenglühen optical phenomenon'
  },

  // --- Celtic: Welsh, Scottish Gaelic, Irish (4) ---
  {
    id: 'hiraeth',
    term: 'Hiraeth',
    script: '',
    pron: 'hee-rythe',
    origin: { zh: '威爾斯文', en: 'Welsh' },
    tag: 'memory',
    meaning: {
      zh: '對家鄉、過往或某個也許從未真正存在過的地方，所懷有的沉靜鄉愁。',
      en: 'A quiet homesickness for a home, time, or place you cannot return to—or perhaps never quite knew.'
    },
    note: {
      zh: '在威爾斯文化中承載極深情感，常與葡文 saudade 並稱為世界最難翻譯的詞之一。',
      en: 'Often placed alongside Portuguese saudade as an emblem of layered longing.'
    },
    query: '"hiraeth" Welsh word meaning etymology'
  },
  {
    id: 'cwtch',
    term: 'Cwtch',
    script: '',
    pron: 'kootch',
    origin: { zh: '威爾斯文', en: 'Welsh' },
    tag: 'warmth',
    meaning: {
      zh: '既像一個把人整個人藏起來的安全擁抱，也指家裡某個能安心縮進去的小角落。',
      en: 'A sheltering, unhurried hug—or the cozy cupboard-like nook where something is kept safe.'
    },
    note: {
      zh: '母音唸法接近英文「butcher」裡的 u，帶有濃厚威爾斯日常溫情。',
      en: 'Pronounced to rhyme with "butch"; blends affection with a sense of safe harbor.'
    },
    query: '"cwtch" Welsh word meaning hug'
  },
  {
    id: 'cosagach',
    term: 'Còsagach',
    script: '',
    pron: 'ko-sa-gakh',
    origin: { zh: '蘇格蘭蓋爾文', en: 'Scottish Gaelic' },
    tag: 'warmth',
    meaning: {
      zh: '窗外海風正緊、雨點打在屋簷上時，躲在室內感受的踏實遮蔽與暖意。',
      en: 'Feeling snug, sheltered, and quietly warm while weather moves fiercely outside.'
    },
    note: {
      zh: '字源與「小窩、縫隙」（còs）有關，被視為高地版的安心避風感。',
      en: 'Related to còs (hollow/recess), describing snug refuge from rough coastal weather.'
    },
    query: '"còsagach" Scottish Gaelic meaning'
  },
  {
    id: 'craic',
    term: 'Craic',
    script: '',
    pron: 'krak',
    origin: { zh: '愛爾蘭文', en: 'Irish' },
    tag: 'gathering',
    meaning: {
      zh: '合拍的笑話、輕鬆的音樂與自然流動的談天，讓整個晚上不知不覺變得很明亮。',
      en: 'Warm, lively banter and easy good fun shared effortlessly among friends.'
    },
    note: {
      zh: '從中古英語 crack 演變入愛爾蘭語並重新回到英語，問候常說 “What’s the craic?”。',
      en: 'Gaelicized form of English/Scots crack; central to Irish conversation.'
    },
    query: '"craic" Irish meaning etymology'
  },

  // --- Slavic (6) ---
  {
    id: 'toska',
    term: 'Toska',
    script: 'тоска',
    pron: 'toh-skah',
    origin: { zh: '俄文', en: 'Russian' },
    tag: 'memory',
    meaning: {
      zh: '有時說不出任何具體原因，心底卻泛起一層薄霧般深沉而靜默的鬱悶與思念。',
      en: 'A dull, aching heaviness of spirit—sometimes sharp longing, sometimes quiet, groundless wistfulness.'
    },
    note: {
      zh: '作家納博可夫曾寫道：英文裡沒有任何單字能承接 toska 的每一層陰影。',
      en: 'Vladimir Nabokov famously wrote that no single English word renders all shades of toska.'
    },
    query: '"toska" тоска Nabokov Russian meaning'
  },
  {
    id: 'uyut',
    term: 'Uyut',
    script: 'уют',
    pron: 'oo-yoot',
    origin: { zh: '俄文', en: 'Russian' },
    tag: 'warmth',
    meaning: {
      zh: '房間整齊、燈光低柔、門窗關好之後那股屬於家的安穩與妥貼氣息。',
      en: 'The quiet domestic harmony of a room made gentle, orderly, and deeply welcoming.'
    },
    note: {
      zh: '常與廚房茶壺、羊毛毯與冬天雪夜連在一起，是俄語裡最溫暖的日常詞之一。',
      en: 'Evokes kettle warmth, woven blankets, and sheltered calm against winter.'
    },
    query: '"uyut" уют Russian meaning coziness'
  },
  {
    id: 'nezhnost',
    term: 'Nezhnost',
    script: 'нежность',
    pron: 'nyezh-nost',
    origin: { zh: '俄文', en: 'Russian' },
    tag: 'warmth',
    meaning: {
      zh: '不帶佔有也不張揚，像把易碎的東西輕輕捧在掌心裡的柔和與體貼。',
      en: 'Quiet, careful tenderness—treating someone or a moment with unhurried gentleness.'
    },
    note: {
      zh: '形容詞為 нежный，既可描寫觸感、晨光，也可形容一個人說話的分寸。',
      en: 'Applies equally to a soft voice, dawn light, and quiet affection.'
    },
    query: '"nezhnost" нежность Russian meaning'
  },
  {
    id: 'tesknota',
    term: 'Tęsknota',
    script: '',
    pron: 'ten-sknoh-tah',
    origin: { zh: '波蘭文', en: 'Polish' },
    tag: 'memory',
    meaning: {
      zh: '夾帶著一點惆悵、一點期盼與說不出口的柔軟缺席感的靜默渴望。',
      en: 'A pensive, wistful longing—quiet sorrow braided with fond attachment to what is absent.'
    },
    note: {
      zh: '波蘭學者常以它描寫對童年記憶、家園與逝去季節的複合情感。',
      en: 'Central in Polish poetry and memoir for layered nostalgia and longing.'
    },
    query: '"tęsknota" Polish word meaning'
  },
  {
    id: 'pohoda',
    term: 'Pohoda',
    script: '',
    pron: 'poh-hoh-dah',
    origin: { zh: '捷克文', en: 'Czech' },
    tag: 'solitude',
    meaning: {
      zh: '一切順順妥妥、心裡沒有疙瘩也沒有催促，連天氣與步伐都剛剛好。',
      en: 'Unruffled ease—a calm state where mood, company, and weather simply fall into harmony.'
    },
    note: {
      zh: '在捷克語中也常當成「沒關係、很輕鬆」的日常回應，語氣明亮舒坦。',
      en: 'Used warmly for both peaceful weather and an easygoing "all is well."'
    },
    query: '"pohoda" Czech word meaning'
  },
  {
    id: 'merak',
    term: 'Merak',
    script: 'мерак',
    pron: 'meh-rahk',
    origin: { zh: '塞爾維亞文', en: 'Serbian' },
    tag: 'warmth',
    meaning: {
      zh: '不靠花大錢，只憑一杯濃咖啡、一段舊歌或幾位老友，就覺得人生剛好的滿足。',
      en: 'Wholehearted delight taken from the simplest daily pleasures shared without haste.'
    },
    note: {
      zh: '跨巴爾幹地區通用的生活語彙，詞源可追溯至鄂圖曼土耳其語。',
      en: 'Beloved across the Balkans, carrying the ease of slowing down for small joys.'
    },
    query: '"merak" Serbian Balkan word meaning'
  },

  // --- Greek, Turkish, Arabic, Persian, Hebrew (13) ---
  {
    id: 'meraki',
    term: 'Meraki',
    script: 'μεράκι',
    pron: 'meh-rah-kee',
    origin: { zh: '希臘文', en: 'Greek' },
    tag: 'craft',
    meaning: {
      zh: '哪怕只是煮一壺咖啡或整理一張書桌，都安安靜靜把自己的一點心意放進去。',
      en: 'Doing even a modest task with quiet care, soul, and a piece of your own attention.'
    },
    note: {
      zh: '現代希臘日常用詞，源自土耳其語 merak（熱衷與細心喜愛）。',
      en: 'Everyday modern Greek word borrowed historically from Turkish merak.'
    },
    query: '"meraki" μεράκι Greek meaning'
  },
  {
    id: 'filoxenia',
    term: 'Filoxenia',
    script: 'φιλοξενία',
    pron: 'fee-lok-seh-nee-ah',
    origin: { zh: '希臘文', en: 'Greek' },
    tag: 'gathering',
    meaning: {
      zh: '把剛遇見的陌生人當作遠道而來的朋友，自然而然為他多擺一張椅子。',
      en: 'Warm hospitality extended instinctively to a stranger as if greeting a friend.'
    },
    note: {
      zh: '直譯「對陌生人的友善」（phílos ＋ xénos），是地中海古老的待客倫理。',
      en: 'Literally "love of the stranger," an ancient cornerstone of Greek hospitality.'
    },
    query: '"philoxenia" φιλοξενία Greek hospitality'
  },
  {
    id: 'parea',
    term: 'Parea',
    script: 'παρέα',
    pron: 'pah-reh-ah',
    origin: { zh: '希臘文', en: 'Greek' },
    tag: 'gathering',
    meaning: {
      zh: '一群相處時不用演戲的朋友，聚在一起分享想法、價值觀與輕鬆笑聲的圈子。',
      en: 'A close circle of friends who gather regularly to trade thoughts, laughter, and quiet support.'
    },
    note: {
      zh: '源自希臘語「共同在場」（paréa），重點在於彼此精神上合得來。',
      en: 'Describes both the company of friends and the shared spirit between them.'
    },
    query: '"parea" παρέα Greek meaning friends'
  },
  {
    id: 'volta',
    term: 'Volta',
    script: 'βόλτα',
    pron: 'vol-tah',
    origin: { zh: '希臘文', en: 'Greek' },
    tag: 'wander',
    meaning: {
      zh: '沒有非去不可的目的地，只是在傍晚走出門、順著風慢慢繞一圈再回家。',
      en: 'A casual outing or twilight walk taken simply for air, motion, and a change of scene.'
    },
    note: {
      zh: '借自義大利文「繞一圈」（volta），在希臘日常裡幾乎天天出現。',
      en: 'From Italian volta (a turn); central to everyday evening life in Greece.'
    },
    query: '"volta" βόλτα Greek stroll meaning'
  },
  {
    id: 'yakamoz',
    term: 'Yakamoz',
    script: '',
    pron: 'yah-kah-mohz',
    origin: { zh: '土耳其文', en: 'Turkish' },
    tag: 'light',
    meaning: {
      zh: '夜海裡被波紋輕輕晃動的月光，或水下生物在划過水面時散出的那一層淡藍微光。',
      en: 'Moonlight flickering across dark sea waves—and in strict usage, gentle marine bioluminescence.'
    },
    note: {
      zh: '源自希臘語，意指光線透過水面折射而成的微光，常在土耳其語詩意詞選中名列前茅。',
      en: 'Derived from Greek roots describing refracted light; cherished in Turkish for night-water shimmer.'
    },
    query: '"yakamoz" Turkish meaning etymology'
  },
  {
    id: 'keyif',
    term: 'Keyif',
    script: '',
    pron: 'kay-yeef',
    origin: { zh: '土耳其文', en: 'Turkish' },
    tag: 'solitude',
    meaning: {
      zh: '身體舒坦、心境清明，泡完一杯紅茶後慢慢靠著窗邊享受當下的圓滿餘暇。',
      en: 'Pleasant, unhurried contentment—settling into a quiet pause with zero desire to rush.'
    },
    note: {
      zh: '來自阿拉伯語 kayf（愉悅的心境狀態），常用在「慢慢享用」的日常語句。',
      en: 'Related to Arabic kayf; expresses relaxed enjoyment of mood and moment.'
    },
    query: '"keyif" Turkish word meaning'
  },
  {
    id: 'huzun',
    term: 'Hüzün',
    script: '',
    pron: 'hoo-zoon',
    origin: { zh: '土耳其文', en: 'Turkish' },
    tag: 'memory',
    meaning: {
      zh: '並非絕望，而是一整座舊城、黃昏渡輪與微冷冬雨裡共同承載的溫柔悵惘。',
      en: 'A communal, soft-edged melancholy woven into old streets, fading empires, and misty dusk.'
    },
    note: {
      zh: '諾貝爾文學獎得主奧罕·帕慕克（Orhan Pamuk）於《伊斯坦堡》中細膩闡釋。',
      en: 'Deeply explored by Nobel laureate Orhan Pamuk in his memoir Istanbul.'
    },
    query: '"hüzün" Orhan Pamuk Istanbul meaning'
  },
  {
    id: 'kolay-gelsin',
    term: 'Kolay gelsin',
    script: '',
    pron: 'koh-lie gel-sin',
    origin: { zh: '土耳其文', en: 'Turkish' },
    tag: 'gathering',
    meaning: {
      zh: '經過正在工作、清掃或賣麵包的人身邊時，順口道出「願這件事做起來輕鬆些」。',
      en: 'A gentle greeting offered to anyone at work, wishing that their task comes easily.'
    },
    note: {
      zh: '比「辛苦了」多出一分輕盈祝願，讓陌生人的勞動也被安靜看見。',
      en: 'Literally "may it come easy to you"; spoken warmly to strangers and friends alike.'
    },
    query: '"kolay gelsin" Turkish phrase meaning'
  },
  {
    id: 'tarab',
    term: 'Tarab',
    script: 'طرب',
    pron: 'tah-rahb',
    origin: { zh: '阿拉伯文', en: 'Arabic' },
    tag: 'light',
    meaning: {
      zh: '音樂或歌聲深入耳際時，全身心輕輕被抬起來、忘了時間的陶醉與共鳴。',
      en: 'The quiet ecstasy and emotional lift felt when music carries listener and performer together.'
    },
    note: {
      zh: '古典阿拉伯音樂美學的核心詞彙，強調聽眾與歌者之間的即時呼應。',
      en: 'Central to classical Arabic music—describing mutual enchantment between sound and ear.'
    },
    query: '"tarab" طرب Arabic music meaning'
  },
  {
    id: 'samar',
    term: 'Samar',
    script: 'سمر',
    pron: 'sah-mar',
    origin: { zh: '阿拉伯文', en: 'Arabic' },
    tag: 'gathering',
    meaning: {
      zh: '夜幕落定、微風轉涼之後，圍坐在月色下慢慢說著故事與閒話的安靜長談。',
      en: 'Quiet conversation and storytelling shared beneath moonlight after night settles in.'
    },
    note: {
      zh: '詞根同時保留了「月影」與「夜間伴談」的雙重畫面。',
      en: 'Carries poetic roots tied to both moonlight shadows and late-evening companionship.'
    },
    query: '"samar" سمر Arabic word night conversation'
  },
  {
    id: 'uns',
    term: 'Uns',
    script: 'أُنس',
    pron: 'oons',
    origin: { zh: '阿拉伯文', en: 'Arabic' },
    tag: 'warmth',
    meaning: {
      zh: '有人安靜坐在你旁邊不用硬找話題，卻讓夜晚立刻不再空蕩的親切陪伴感。',
      en: 'Warm, unstrained intimacy—feeling quietly at home in the company of another or of stillness.'
    },
    note: {
      zh: '與「人類」（insān）共享同一詞根，提示人天生渴望安心的親近。',
      en: 'Shares its triconsonantal root with insān (human), tying humanity to gentle companionship.'
    },
    query: '"uns" أُنس Arabic root intimacy meaning'
  },
  {
    id: 'deltangi',
    term: 'Deltangi',
    script: 'دلتنگی',
    pron: 'del-tan-gee',
    origin: { zh: '波斯文', en: 'Persian' },
    tag: 'memory',
    meaning: {
      zh: '想念一個人或一段日子想到心口像變窄了一點，安靜卻清楚地感覺到空位。',
      en: 'A feeling of the heart tightening slightly from quiet, sincere longing for someone absent.'
    },
    note: {
      zh: '由「del」（心）＋「tang」（窄／緊）組成，直譯就是「心變得狹窄」。',
      en: 'Literally "narrow-heartedness," from del (heart) and tang (tight).'
    },
    query: '"deltangi" دلتنگی Persian word meaning'
  },
  {
    id: 'firgun',
    term: 'Firgun',
    script: 'פרגון',
    pron: 'feer-goon',
    origin: { zh: '希伯來文', en: 'Hebrew' },
    tag: 'warmth',
    meaning: {
      zh: '看見別人有好事發生時，心裡沒有一絲比較或羨慕，只是純粹替他開心。',
      en: 'Unconditional, generous delight taken purely in someone else’s good fortune.'
    },
    note: {
      zh: '源自意第緒語口語，是希伯來文日常裡極具溫度的常用詞。',
      en: 'Entered modern Hebrew via Yiddish; names selfless gladness without envy.'
    },
    query: '"firgun" פרגון Hebrew meaning'
  },

  // --- South & Southeast Asia, Pacific, Arctic, Africa, Americas (18) ---
  {
    id: 'sukoon',
    term: 'Sukoon',
    script: 'سُکون',
    pron: 'soo-koon',
    origin: { zh: '烏爾都文／印地文', en: 'Urdu / Hindi' },
    tag: 'solitude',
    meaning: {
      zh: '不是單純外部沒聲音，而是心底所有的波紋終於靜下來，安然貼著當下的平靜。',
      en: 'Deep, settled stillness—when noise inside quiets down and peace rests lightly in the chest.'
    },
    note: {
      zh: '源於阿拉伯語詞根（靜止、棲息），在南亞詩歌與日常中皆珍貴非常。',
      en: 'Traceable to Arabic roots meaning stillness and rest; beloved in South Asian verse.'
    },
    query: '"sukoon" Urdu Hindi meaning stillness'
  },
  {
    id: 'jugaad',
    term: 'Jugaad',
    script: 'जुगाड़',
    pron: 'joo-gahd',
    origin: { zh: '印地文', en: 'Hindi' },
    tag: 'craft',
    meaning: {
      zh: '在資源有限時保持清醒，靠著簡單而機巧的變通，做出剛剛好解決問題的辦法。',
      en: 'Flexible, frugal ingenuity—solving a practical hitch cleanly with simple means on hand.'
    },
    note: {
      zh: '常見於北印度日常，強調不等待完美條件就先動手理出可行方案。',
      en: 'Used across North India for inventive, down-to-earth problem solving.'
    },
    query: '"jugaad" Hindi word meaning'
  },
  {
    id: 'goya',
    term: 'Goya',
    script: 'گویا',
    pron: 'goh-yah',
    origin: { zh: '烏爾都文', en: 'Urdu' },
    tag: 'memory',
    meaning: {
      zh: '聽一段極好的故事時，在那一瞬間悄悄放下懷疑，像是真的走進了故事裡面。',
      en: 'The quiet suspension of disbelief when a story feels so alive it momentarily becomes real.'
    },
    note: {
      zh: '字面亦帶「彷彿、宛如」之意，常出現在南亞詩作與敘事之間。',
      en: 'Literally "as if," capturing the soft crossing between storytelling and felt reality.'
    },
    query: '"goya" گویا Urdu word meaning story'
  },
  {
    id: 'kilig',
    term: 'Kilig',
    script: '',
    pron: 'kee-leeg',
    origin: { zh: '他加祿文', en: 'Tagalog' },
    tag: 'warmth',
    meaning: {
      zh: '想到喜歡的人或看見一個微小溫柔的瞬間時，胃裡像輕輕翻了個跟斗的雀躍感。',
      en: 'The bright, fluttering thrill in your stomach sparked by a tender or romantic moment.'
    },
    note: {
      zh: '已在 2016 年正式收錄進《牛津英語詞典》，形容日常裡不張揚的心動。',
      en: 'Added to the Oxford English Dictionary in 2016.'
    },
    query: '"kilig" Tagalog Oxford English Dictionary'
  },
  {
    id: 'gigil',
    term: 'Gigil',
    script: '',
    pron: 'gee-geel',
    origin: { zh: '他加祿文', en: 'Tagalog' },
    tag: 'warmth',
    meaning: {
      zh: '遇見可愛得讓人受不了的小貓或嬰兒時，忍不住想輕輕捏一下臉頰的滿溢疼愛。',
      en: 'The irresistible urge to gently squeeze something unbearably cute or dear.'
    },
    note: {
      zh: '也可指強烈激動時緊咬牙關的瞬間衝動，是一種滿到溢出來的情緒。',
      en: 'Also denotes a rush of intense emotion when feeling overflows restraint.'
    },
    query: '"gigil" Tagalog word meaning'
  },
  {
    id: 'bayanihan',
    term: 'Bayanihan',
    script: '',
    pron: 'bah-yah-nee-hahn',
    origin: { zh: '他加祿文', en: 'Tagalog' },
    tag: 'gathering',
    meaning: {
      zh: '不需要計算誰幫了幾分，鄰里自然伸手一起把一件沉重的事順順抬起來的默契。',
      en: 'Unforced communal spirit—neighbors pitching in together to lift a load without tallying favors.'
    },
    note: {
      zh: '字根來自 bayan（村鎮／群體），最經典的意象是眾人合力搬遷整座竹屋。',
      en: 'Rooted in bayan (community); traditionally pictured as neighbors carrying a house together.'
    },
    query: '"bayanihan" Tagalog meaning origin'
  },
  {
    id: 'tampo',
    term: 'Tampo',
    script: '',
    pron: 'tahm-poh',
    origin: { zh: '他加祿文', en: 'Tagalog' },
    tag: 'memory',
    meaning: {
      zh: '受了點小委屈卻不想吵架，只是安靜退後半步、不怎麼開口，等著被輕聲察覺。',
      en: 'A quiet, temporary withdrawal after feeling slightly hurt—less anger than waiting to be noticed.'
    },
    note: {
      zh: '與冷戰報復不同，通常帶有「我依然在乎這段關係」的柔軟前提。',
      en: 'Often gentler than sulking, signaling quiet affection waiting for reassurance.'
    },
    query: '"tampo" Tagalog Filipino word meaning'
  },
  {
    id: 'rindu',
    term: 'Rindu',
    script: '',
    pron: 'reen-doo',
    origin: { zh: '印尼文／馬來文', en: 'Indonesian / Malay' },
    tag: 'memory',
    meaning: {
      zh: '安靜沉在心底、帶著幾分思念與期待的深深掛念，不喧嘩卻始終都在。',
      en: 'Quiet, deep longing—missing someone or home with patient warmth rather than clamor.'
    },
    note: {
      zh: '在印尼與馬來歌謠裡頻繁出現，是表達親情、鄉愁與思念的核心字詞。',
      en: 'Found across Indonesian and Malay poetry and song for enduring fondness.'
    },
    query: '"rindu" Indonesian Malay meaning'
  },
  {
    id: 'lepak',
    term: 'Lepak',
    script: '',
    pron: 'leh-pahk',
    origin: { zh: '馬來文', en: 'Malay' },
    tag: 'solitude',
    meaning: {
      zh: '沒什麼急事要辦，只是找張板凳或咖啡店坐著吹風、發呆或閒聊的鬆散餘暇。',
      en: 'Hanging out unhurriedly with no agenda—just sitting, talking, and watching the day drift.'
    },
    note: {
      zh: '源自馬來半島與星馬日常文化，象徵留給彼此的一點鬆動空檔。',
      en: 'Everyday Malay and Singlish word celebrating unhurried downtime.'
    },
    query: '"lepak" Malay Singlish meaning'
  },
  {
    id: 'kreng-jai',
    term: 'Kreng jai',
    script: 'เกรงใจ',
    pron: 'kreng jai',
    origin: { zh: '泰文', en: 'Thai' },
    tag: 'gathering',
    meaning: {
      zh: '擔心自己的請求會打擾到對方，因體貼與分寸而寧願先多退讓一步的心意。',
      en: 'Thoughtful reluctance to impose on another person out of care for their comfort and peace.'
    },
    note: {
      zh: '直譯接近「對他人的心保持敬意」，是理解泰國日常禮節的重要鑰匙。',
      en: 'Roughly "feeling considerate toward another’s heart."'
    },
    query: '"kreng jai" เกรงใจ Thai meaning'
  },
  {
    id: 'sabai',
    term: 'Sabai',
    script: 'สบาย',
    pron: 'sah-bye',
    origin: { zh: '泰文', en: 'Thai' },
    tag: 'solitude',
    meaning: {
      zh: '身心都鬆鬆貼合著眼前的溫度與節奏，像午後電風扇吹過時剛好的舒坦。',
      en: 'Unhurried ease of body and mind—feeling light, comfortable, and at peace where you are.'
    },
    note: {
      zh: '常見問候語「สบายดีไหม」（sabai dee mai）字面就是「一切安好舒坦嗎」。',
      en: 'Heard daily in the greeting sabai dee mai? ("Are you well and at ease?").'
    },
    query: '"sabai" สบาย Thai word meaning'
  },
  {
    id: 'bang-khuang',
    term: 'Bâng khuâng',
    script: '',
    pron: 'bahng khwahng',
    origin: { zh: '越南文', en: 'Vietnamese' },
    tag: 'memory',
    meaning: {
      zh: '說不上高興也說不上難過，像站在午後陽台上忽然想起某件遙遠的事而略微出神。',
      en: 'A drifting, gently wistful reverie—caught between vague nostalgia and quiet reflection.'
    },
    note: {
      zh: '屬於越南詩歌裡常見的疊韻感性詞，形容思緒輕輕飄散的質地。',
      en: 'A lyrical Vietnamese reduplicative word expressing soft, suspended nostalgia.'
    },
    query: '"bâng khuâng" Vietnamese word meaning'
  },
  {
    id: 'tam-su',
    term: 'Tâm sự',
    script: '',
    pron: 'tuhm soo',
    origin: { zh: '越南文', en: 'Vietnamese' },
    tag: 'gathering',
    meaning: {
      zh: '在信任的人面前，終於不必維持體面，安靜把心裡積著的話說出來的深談。',
      en: 'Opening one’s heart quietly to someone trusted—confiding what has been held unspoken.'
    },
    note: {
      zh: '源自漢越詞「心事」，在越南日常裡常用作動詞「一起聊聊心裡話」。',
      en: 'From Sino-Vietnamese meaning "heart’s matters," used warmly as a verb.'
    },
    query: '"tâm sự" Vietnamese meaning confide'
  },
  {
    id: 'pono',
    term: 'Pono',
    script: '',
    pron: 'poh-noh',
    origin: { zh: '夏威夷文', en: 'Hawaiian' },
    tag: 'craft',
    meaning: {
      zh: '對自己、他人與這片土地都維持誠實、平衡與妥善的位置，讓事情回到順暢的正軌。',
      en: 'Living in quiet balance, integrity, and rightness with oneself, others, and the land.'
    },
    note: {
      zh: '出現在夏威夷州格言之中，涵蓋倫理、秩序與身心之間的和諧。',
      en: 'Embedded in the Hawaiian motto, uniting fairness, honesty, and natural balance.'
    },
    query: '"pono" Hawaiian concept meaning balance'
  },
  {
    id: 'turangawaewae',
    term: 'Tūrangawaewae',
    script: '',
    pron: 'too-rah-ngah-why-why',
    origin: { zh: '毛利文', en: 'Māori' },
    tag: 'nature',
    meaning: {
      zh: '那片只要雙腳踩上去，心裡就明白「我屬於這裡、有權利站著」的歸屬之地。',
      en: 'A place to stand—where you feel deeply rooted, empowered, and quietly at home.'
    },
    note: {
      zh: '由 tūranga（立足處）＋ waewae（雙腳）組成，連結土地、記憶與共同體。',
      en: 'From tūranga (standing place) and waewae (feet).'
    },
    query: '"tūrangawaewae" Māori meaning place to stand'
  },
  {
    id: 'ubuntu',
    term: 'Ubuntu',
    script: '',
    pron: 'oo-boon-too',
    origin: { zh: '祖魯／科薩文', en: 'Zulu / Xhosa' },
    tag: 'gathering',
    meaning: {
      zh: '我之所以能成為我，是因為有我們彼此看見與承接——人的完整從不孤立存在。',
      en: 'Shared humanity—the quiet understanding that a person becomes whole through others.'
    },
    note: {
      zh: '源自南部非洲班圖語系格言 “Umuntu ngumuntu ngabantu”。',
      en: 'Rooted in the Nguni proverb "Umuntu ngumuntu ngabantu."'
    },
    query: '"ubuntu" Nguni Zulu Xhosa philosophy meaning'
  },
  {
    id: 'iktsuarpok',
    term: 'Iktsuarpok',
    script: '',
    pron: 'ik-tsoo-ar-pohk',
    origin: { zh: '因紐特文', en: 'Inuit (Inuktitut)' },
    tag: 'gathering',
    meaning: {
      zh: '等著重要的人來訪時，按捺不住一次又一次走到門口探望巷子是否出現他的身影。',
      en: 'The eager habit of stepping outside again and again to check if someone you await is arriving.'
    },
    note: {
      zh: '描寫的是一種帶有微溫期待的坐立難安，特別貼合靜謐冬日裡的守候。',
      en: 'Names the warm restlessness of peering down the lane for a long-expected guest.'
    },
    query: '"iktsuarpok" Inuit Inuktitut meaning'
  },
  {
    id: 'shemomedjamo',
    term: 'Shemomedjamo',
    script: 'შემომეჭამა',
    pron: 'sheh-moh-meh-chah-mah',
    origin: { zh: '喬治亞文', en: 'Georgian' },
    tag: 'warmth',
    meaning: {
      zh: '明明早就已經吃飽了，卻因為菜實在太好吃而「不小心」把整盤吃得乾乾淨淨。',
      en: 'Eating well past the point of fullness simply because the food tastes too good to stop.'
    },
    note: {
      zh: '喬治亞語特有的動詞結構，帶著一點「真不是故意的」可愛無奈。',
      en: 'A Georgian verb construction roughly meaning "I accidentally ate the whole thing."'
    },
    query: '"shemomedjamo" Georgian word meaning'
  },

  // --- Additional Attested Gems (17 to reach 128 total) ---
  {
    id: 'yumeutsutsu',
    term: 'Yumeutsutsu',
    script: '夢現',
    pron: 'yoo-meh oo-tsoo-tsoo',
    origin: { zh: '日文', en: 'Japanese' },
    tag: 'light',
    meaning: {
      zh: '剛醒或半睡之間，還分不清眼前是窗外的晨光，還是剛才夢裡尚未散去的尾聲。',
      en: 'The soft drifting edge between dreaming and waking, where morning light feels half-imagined.'
    },
    note: {
      zh: '「夢」＋「現」（現實），精準捕捉意識在邊界輕輕搖曳的幾秒。',
      en: 'Literally "dream-reality," capturing the delicate blur just before waking fully.'
    },
    query: '"yumeutsutsu" 夢現 Japanese meaning'
  },
  {
    id: 'tsukikage',
    term: 'Tsukikage',
    script: '月影',
    pron: 'tsoo-kee-kah-geh',
    origin: { zh: '日文', en: 'Japanese' },
    tag: 'light',
    meaning: {
      zh: '既指灑在地面與水面上的柔和月光，也指月光映照下輕輕搖曳的影子輪廓。',
      en: 'At once the quiet sheen of moonlight and the silhouette cast softly beneath it.'
    },
    note: {
      zh: '古日語「影」（kage）原兼指「光」與「影」，保留了光影一體的語感。',
      en: 'Classical Japanese kage held both "light" and "shadow" within one image.'
    },
    query: '"tsukikage" 月影 Japanese meaning'
  },
  {
    id: 'engawa',
    term: 'Engawa',
    script: '縁側',
    pron: 'en-gah-wah',
    origin: { zh: '日文', en: 'Japanese' },
    tag: 'solitude',
    meaning: {
      zh: '屋子裡與庭院之間那條木質長廊，既遮得住雨，也留得住整片四季的風與光。',
      en: 'A weathered wooden veranda bridging inside and garden—neither wholly room nor wholly yard.'
    },
    note: {
      zh: '是建築語彙，也是日本日常裡最適合坐著切西瓜、聽雨發呆的過渡空間。',
      en: 'An architectural threshold prized for watching rain or quietly greeting a neighbor.'
    },
    query: '"engawa" 縁側 Japanese architecture meaning'
  },
  {
    id: 'esprit-de-finesse',
    term: 'Esprit de finesse',
    script: '',
    pron: 'es-pree duh fee-nes',
    origin: { zh: '法文', en: 'French' },
    tag: 'craft',
    meaning: {
      zh: '不靠硬算公式，而憑細膩直覺與生活觀察，一眼看見事情微妙關聯的領悟力。',
      en: 'Supple, intuitive perception—grasping subtle patterns that resist rigid formulas.'
    },
    note: {
      zh: '數學家兼哲學家帕斯卡（Blaise Pascal）在《沉思錄》中提出的思考方式。',
      en: 'Contrasted with esprit de géométrie by Blaise Pascal in his Pensées.'
    },
    query: '"esprit de finesse" Pascal Pensées meaning'
  },
  {
    id: 'ataraxia',
    term: 'Ataraxia',
    script: 'ἀταραξία',
    pron: 'ah-tah-rak-see-ah',
    origin: { zh: '古希臘文', en: 'Ancient Greek' },
    tag: 'solitude',
    meaning: {
      zh: '不被無謂擔憂與喧鬧擾亂心神的平穩清澈，像無風時看得見底的淺水。',
      en: 'Lucid, unperturbed calm—clarity of mind free from needless agitation.'
    },
    note: {
      zh: '伊比鳩魯學派與斯多葛學派皆以之形容內在安定的自在狀態。',
      en: 'Valued in Epicurean, Stoic, and Pyrrhonian thought as tranquil equilibrium.'
    },
    query: '"ataraxia" ἀταραξία Ancient Greek meaning'
  },
  {
    id: 'eudaimonia',
    term: 'Eudaimonia',
    script: 'εὐδαιμονία',
    pron: 'yoo-dye-moh-nee-ah',
    origin: { zh: '古希臘文', en: 'Ancient Greek' },
    tag: 'craft',
    meaning: {
      zh: '不是一時興奮的快樂，而是順著自己的本性踏實生活、慢慢舒展開來的圓滿。',
      en: 'Deep human flourishing—living truthfully and steadily rather than chasing fleeting thrills.'
    },
    note: {
      zh: '亞里斯多德《尼各馬科倫理學》的核心概念，中文常譯作「繁盛」或「善生」。',
      en: 'Central to Aristotle’s ethics; closer to flourishing well than momentary happiness.'
    },
    query: '"eudaimonia" Aristotle ethics meaning'
  },
  {
    id: 'kairos',
    term: 'Kairos',
    script: 'καιρός',
    pron: 'kye-ros',
    origin: { zh: '古希臘文', en: 'Ancient Greek' },
    tag: 'light',
    meaning: {
      zh: '不同於鐘錶一格格走過的客觀時間，而是事情剛好成熟、正適合開口或動身的那一瞬。',
      en: 'The right, ripened moment for action—qualitative time as opposed to ticking clock time.'
    },
    note: {
      zh: '古希臘人以 Chronos 指線性流逝的時間，以 Kairos 指值得把握的契機。',
      en: 'Paired in Greek thought with Chronos (sequential clock time).'
    },
    query: '"kairos" vs "chronos" Ancient Greek meaning'
  },
  {
    id: 'storge',
    term: 'Storge',
    script: 'στοργή',
    pron: 'stor-gay',
    origin: { zh: '古希臘文', en: 'Ancient Greek' },
    tag: 'warmth',
    meaning: {
      zh: '不戲劇化也不求回報，像家人之間隨著歲月長出來的安靜依賴與守護。',
      en: 'Natural, steady affection born of familiarity—the quiet love found in families and old habits.'
    },
    note: {
      zh: '古希臘語區分愛的多種面向，storge 專指平實長久的親情與日常照顧。',
      en: 'One of several Greek words for love, naming calm, enduring familial warmth.'
    },
    query: '"storge" στοργή Greek love meaning'
  },
  {
    id: 'feinsinn',
    term: 'Feinsinn',
    script: '',
    pron: 'fine-zin',
    origin: { zh: '德文', en: 'German' },
    tag: 'craft',
    meaning: {
      zh: '能分辨極為輕微的語氣差異、光影層次與他人沒說完的心意的細緻感知。',
      en: 'Fine-grained sensitivity—a quiet eye and ear for nuance, tact, and subtle tone.'
    },
    note: {
      zh: '「fein」（細微雅致）＋「Sinn」（感官／心意），多用以讚許不張揚的體貼。',
      en: 'From fein (delicate) and Sinn (sense/mind).'
    },
    query: '"Feinsinn" German word meaning'
  },
  {
    id: 'naedhi',
    term: 'Næði',
    script: '',
    pron: 'nye-thi',
    origin: { zh: '冰島文', en: 'Icelandic' },
    tag: 'solitude',
    meaning: {
      zh: '難得沒有電話、也沒有人催促的完整空檔，可以安靜讀書或單純聽屋內時鐘走動。',
      en: 'Uninterrupted quiet and personal leisure—peaceful stillness free from clamor or hurry.'
    },
    note: {
      zh: '在冰島日常裡，把這段留給自己的空白叫做「í næði」（安安靜靜地）。',
      en: 'Often heard in the everyday Icelandic phrase í næði ("in peace and quiet").'
    },
    query: '"næði" Icelandic peace quiet meaning'
  },
  {
    id: 'tretar',
    term: 'Tretår',
    script: '',
    pron: 'treh-tor',
    origin: { zh: '瑞典文', en: 'Swedish' },
    tag: 'gathering',
    meaning: {
      zh: '聊得太投入又捨不得起身，咖啡杯底已經空了之後，再慢慢倒進去的第三杯。',
      en: 'The third cheerful refill of coffee poured when nobody is quite ready to end the visit.'
    },
    note: {
      zh: '瑞典語甚至細分成 påtår（第二杯）與 tretår（第三杯），極具生活溫度。',
      en: 'Follows påtår (second cup); testimony to Sweden’s unhurried coffee culture.'
    },
    query: '"tretår" "påtår" Swedish coffee meaning'
  },
  {
    id: 'kalsarikannit',
    term: 'Kalsarikännit',
    script: '',
    pron: 'kahl-sah-ree-kan-nit',
    origin: { zh: '芬蘭文', en: 'Finnish' },
    tag: 'solitude',
    meaning: {
      zh: '索性取消所有外出邀約，換上最鬆軟的居家服待在家裡，毫無包袱地獨自小酌放鬆。',
      en: 'Staying happily at home in your comfiest lounge clothes for a quiet drink with zero plans to go out.'
    },
    note: {
      zh: '直譯帶有幽默自嘲色彩，芬蘭外交部甚至曾把它編進國家微笑辭典。',
      en: 'Playfully featured by Finland’s Ministry for Foreign Affairs as an emblem of home ease.'
    },
    query: '"kalsarikännit" Finnish meaning'
  },
  {
    id: 'paseo',
    term: 'Paseo',
    script: '',
    pron: 'pah-seh-oh',
    origin: { zh: '西班牙文', en: 'Spanish' },
    tag: 'wander',
    meaning: {
      zh: '夕陽斜下來後出門走上一段平坦的路，不談運動量，只為透一口晚風與看天色。',
      en: 'A relaxed, aimless stroll taken to stretch the legs, greet the evening, and breathe.'
    },
    note: {
      zh: '同時也指街道上那條綠蔭成排、最適合並肩慢行的林蔭步道。',
      en: 'Also names the tree-lined promenade built for unhurried walking.'
    },
    query: '"paseo" Spanish stroll meaning'
  },
  {
    id: 'sereno',
    term: 'Sereno',
    script: '',
    pron: 'seh-reh-noo',
    origin: { zh: '葡萄牙文', en: 'Portuguese' },
    tag: 'nature',
    meaning: {
      zh: '晴朗夜晚在露水與夜風交會時，悄悄落上草葉、車窗與衣領的那層微涼濕氣。',
      en: 'The cool, quiet night dew settling over grass and streets under a clear evening sky.'
    },
    note: {
      zh: '長輩常會溫柔叮囑出門別著涼：「Cuidado com o sereno」（小心夜露）。',
      en: 'Often heard in gentle advice at dusk: beware the cool night dew.'
    },
    query: '"sereno" Portuguese night dew meaning'
  },
  {
    id: 'sfumato',
    term: 'Sfumato',
    script: '',
    pron: 'sfoo-mah-toh',
    origin: { zh: '義大利文', en: 'Italian' },
    tag: 'light',
    meaning: {
      zh: '色彩與陰影之間沒有生硬邊界，像一縷淡淡的煙慢慢融進周圍的空氣裡。',
      en: 'Softening edges and shadows until tones drift gently into one another like thin smoke.'
    },
    note: {
      zh: '源自義大利語 fumo（煙），是達文西描繪微笑與遠山霧氣的著名技法。',
      en: 'From fumo (smoke), famously used by Leonardo da Vinci for lifelike transitions.'
    },
    query: '"sfumato" Leonardo da Vinci Italian meaning'
  },
  {
    id: 'mamihlapinatapai',
    term: 'Mamihlapinatapai',
    script: '',
    pron: 'mah-mee-lah-pee-nah-tah-pie',
    origin: { zh: '雅甘語', en: 'Yaghan' },
    tag: 'gathering',
    meaning: {
      zh: '兩個人心照不宣地交換一個眼神——彼此都想往前邁一步、做點什麼，卻都還沒先開口。',
      en: 'A quiet glance shared between two people who both wish the other would begin what both desire.'
    },
    note: {
      zh: '來自南美洲火地島原住民雅甘語（Yaghan），由傳教士 Thomas Bridges 記錄於 19 世紀辭典。',
      en: 'Recorded from the Yaghan language of Tierra del Fuego by Thomas Bridges in the 1800s.'
    },
    query: '"mamihlapinatapai" Yaghan Thomas Bridges meaning'
  },
  {
    id: 'numinous',
    term: 'Numinous',
    script: '',
    pron: 'noo-mi-nus',
    origin: { zh: '英文', en: 'English' },
    tag: 'nature',
    meaning: {
      zh: '走進古老樹林、空曠教堂或星空底下時，突然升起的敬畏、屏息與微小靜謐感。',
      en: 'A hushed sense of quiet awe and vastness, as if standing inside something far larger than yourself.'
    },
    note: {
      zh: '源自拉丁語 numen（靈光／在場感），由神學家 Rudolf Otto 推入現代思想詞彙。',
      en: 'From Latin numen (presence); popularized in modern English by Rudolf Otto (1917).'
    },
    query: '"numinous" Rudolf Otto etymology meaning'
  }
];

if (typeof module !== 'undefined') module.exports = { WORLD_WORDS };
