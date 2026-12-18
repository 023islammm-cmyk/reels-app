// Nov 28 (owner, docs/mockups/upload-guide-maket.html, variant 1): «Видео жүктеу» — one screen that shows what to send.
// Each step: a small frame changing once a second (5 example frames), short marks under it and its own
// «0/1 Видео жүктеу» button that turns into «✓ Видео қабылданды»; the last row shows the finished result.
// Everything fits ONE screen (no scrolling). The page's globals (style, D, T, upload, haptic, HOSTED) are used.
(function () {
  // the page's top-level let/const (D, T, HOSTED, style) are shared globals, not window properties
  const app = () => (typeof D !== "undefined" && D) || {};
  const ru = () => app().lang === "ru";
  const L = (o) => (o && typeof o === "object") ? (o[app().lang] || o.kk) : (o || "");
  // a few marks every talking-head style shares
  const TALL = {kk: "📱 Тік 9:16", ru: "📱 Вертикально 9:16", en: "📱 Vertical 9:16"};
  const VOICE = {kk: "🎙 Дауыс анық", ru: "🎙 Чёткий голос", en: "🎙 Clear speech"};
  const ANY = {kk: "🎬 Кез келген кадр", ru: "🎬 Любой кадр", en: "🎬 Any framing"};
  const LIM = {kk: "⏱ {lim} дейін", ru: "⏱ до {lim}", en: "⏱ Up to {lim}"};
  const NOPHOTO = {kk: "🚫 Фото емес", ru: "🚫 Не фото", en: "🚫 No photos"};
  const NOMUTE = {kk: "🔇 Дауыссыз емес", ru: "🔇 Не без звука", en: "🔇 Sound required"};
  const OWN = {kk: "Өзіңіз сөйлеген видео", ru: "Видео, где вы говорите", en: "Video of you speaking"};
  const blogUpload = () => style.id.startsWith("blog2_");
  const film = {
    kk: ["Видеоңызды қалай түсіресіз?", "Телефонды көз деңгейіне қойып, 1–1,5 м шегініңіз. Кеудеңізге дейін көрініп, басыңыздың үстінде аздап орын қалсын.", "Жарық алдыңыздан түссін. Тыныш жерде музыкасыз, анық сөйлеңіз.", "Ұзақ үзілістерді қысқартып, түсті түзетеміз. Сөзіңізге сай субтитр қосамыз."],
    ru: ["Как снять видео?", "Поставьте телефон на уровне глаз в 1–1,5 м от себя. Снимайте по грудь, оставьте немного места над головой.", "Свет спереди. Говорите чётко, в тишине, без музыки.", "Сократим длинные паузы, скорректируем цвет и добавим субтитры в такт речи."],
    en: ["How to film", "Set your phone at eye level, about 1–1.5 m away. Frame yourself from the chest up with a little space above your head.", "Face the light. Speak clearly in a quiet place without music.", "We’ll shorten long pauses, adjust the color and sync captions to your speech."]
  };
  const filming = () => film[app().lang] || film.kk;
  function tips() {
    const [title, frame, sound] = filming();
    return `<div class="gfilm"><div class="gttl">${title}</div><p>${frame}</p><p>${sound}</p></div>`;
  }
  const talk = (extra = [], title = OWN) => ({t: title, chips: [TALL, LIM, VOICE, ANY, ...extra], no: [NOPHOTO, NOMUTE], lim: "max", f: "s1"});

  window.GUIDES = {
    blog2_j11: {steps: [talk()], result: {"kk": "Журнал мұқабасы мен нәзік дәйексөз. Тақырып сөзіңізден алынады.", "ru": "Журнальная обложка и нежные цитаты. Заголовок берётся из вашей речи.", "en": "Magazine cover and soft quotes. The title comes from your speech."}},
    blog2_j12: {steps: [talk()], result: {"kk": "Қолжазба тақырып пен сөз екпіні. Тақырып сөзіңізден алынады.", "ru": "Рукописный заголовок и акценты. Заголовок берётся из вашей речи.", "en": "Handwriting and word accents. The title comes from your speech."}},
    blog2_j13: {steps: [talk()], result: {"kk": "Жіңішке әріп пен ашық өріс. Тақырып сөзіңізден алынады.", "ru": "Тонкие буквы и светлые поля. Заголовок берётся из вашей речи.", "en": "Fine lettering and pale panels. The title comes from your speech."}},
    blog2_j14: {steps: [talk()], result: {"kk": "Нәзік сопақша мен көлбеу жазу. Тақырып сөзіңізден алынады.", "ru": "Тонкий овал и курсив. Заголовок берётся из вашей речи.", "en": "Fine oval and italic type. The title comes from your speech."}},
    blog2_j15: {steps: [talk()], result: {"kk": "Жылы реңк пен өрнекті атау. Тақырып сөзіңізден алынады.", "ru": "Тёплая палитра и фигурный заголовок. Заголовок берётся из вашей речи.", "en": "Warm tones and a decorative title. The title comes from your speech."}},
    blog2_j16: {steps: [talk()], result: {"kk": "Ақ-қара портрет пен ірі әріп. Тақырып сөзіңізден алынады.", "ru": "Монохромный портрет и крупный шрифт. Заголовок берётся из вашей речи.", "en": "Monochrome portrait and bold type. The title comes from your speech."}},
    blog2_j17: {steps: [talk()], result: {"kk": "Сән журналы мен шарап түсті екпін. Тақырып сөзіңізден алынады.", "ru": "Модная обложка и бордовые акценты. Заголовок берётся из вашей речи.", "en": "Fashion cover and burgundy accents. The title comes from your speech."}},
    blog2_j18: {steps: [talk()], result: {"kk": "Жұмсақ күлгін реңк пен жарық доғасы. Тақырып сөзіңізден алынады.", "ru": "Лиловые тона и дуга света. Заголовок берётся из вашей речи.", "en": "Lilac hues and a soft arc. The title comes from your speech."}},
    blog2_j19: {steps: [talk()], result: {"kk": "Иілген жазу мен жылы реңктер. Тақырып сөзіңізден алынады.", "ru": "Плавные буквы и тёплые оттенки. Заголовок берётся из вашей речи.", "en": "Curved letters and warm tones. The title comes from your speech."}},
    blog2_j20: {steps: [talk()], result: {"kk": "Алтын доға мен қазақы ою. Тақырып сөзіңізден алынады.", "ru": "Золотая арка и казахский орнамент. Заголовок берётся из вашей речи.", "en": "Gold arch and Kazakh ornament. The title comes from your speech."}},
    blog2_m11: {steps: [talk()], result: {"kk": "Кино реңкі мен алтын тақырып. Тақырып сөзіңізден алынады.", "ru": "Кинематографичный свет и золотой титр. Заголовок берётся из вашей речи.", "en": "Amber film titles. The title comes from your speech."}},
    blog2_m12: {steps: [talk()], result: {"kk": "Қозғалмалы ірі әріптер. Тақырып сөзіңізден алынады.", "ru": "Крупная кинетическая типографика. Заголовок берётся из вашей речи.", "en": "Giant kinetic type. The title comes from your speech."}},
    blog2_m13: {steps: [talk()], result: {"kk": "Жұлдыздар мен орбита. Тақырып сөзіңізден алынады.", "ru": "Звёзды и орбита. Заголовок берётся из вашей речи.", "en": "Stars and orbit. The title comes from your speech."}},
    blog2_m14: {steps: [talk()], result: {"kk": "Естелік пен кинопленка. Тақырып сөзіңізден алынады.", "ru": "Архивная киноплёнка. Заголовок берётся из вашей речи.", "en": "Archive film. The title comes from your speech."}},
    blog2_m15: {steps: [talk()], result: {"kk": "Жарық сканері мен тор. Тақырып сөзіңізден алынады.", "ru": "Световой сканер и сетка. Заголовок берётся из вашей речи.", "en": "Scanning light and mesh. The title comes from your speech."}},
    blog2_m16: {steps: [talk()], result: {"kk": "Көлемді сандар мен деректер. Тақырып сөзіңізден алынады.", "ru": "Объёмные цифры и данные. Заголовок берётся из вашей речи.", "en": "Numbers and data. The title comes from your speech."}},
    blog2_m17: {steps: [talk()], result: {"kk": "Ақ-қара портрет пен күміс әріп. Тақырып сөзіңізден алынады.", "ru": "Монохром и серебро. Заголовок берётся из вашей речи.", "en": "Monochrome and silver. The title comes from your speech."}},
    blog2_m18: {steps: [talk()], result: {"kk": "Сахна жарығы мен перде. Тақырып сөзіңізден алынады.", "ru": "Театральный свет и занавес. Заголовок берётся из вашей речи.", "en": "Spotlight and curtains. The title comes from your speech."}},
    blog2_m19: {steps: [talk()], result: {"kk": "Журнал беті мен қызыл екпін. Тақырып сөзіңізден алынады.", "ru": "Журнальная полоса с красным акцентом. Заголовок берётся из вашей речи.", "en": "Magazine layout with scarlet accents. The title comes from your speech."}},
    blog2_m20: {steps: [talk()], result: {"kk": "Кеңістікке енетін жазу. Тақырып сөзіңізден алынады.", "ru": "Текст с эффектом глубины. Заголовок берётся из вашей речи.", "en": "Perspective titles. The title comes from your speech."}},
    blog2_p11: {steps: [talk()], result: {"kk": "Сағат пен уақыт аралығы. Графика сөзіңізге сай қосылады.", "ru": "Часы и отрезки времени. Графика подбирается по речи.", "en": "Clock and time spans. Graphics follow your words."}},
    blog2_p12: {steps: [talk()], result: {"kk": "Кідіріс пен жауап екпіні. Графика сөзіңізге сай қосылады.", "ru": "Акцент на паузе и ответе. Графика подбирается по речи.", "en": "Pauses and replies. Graphics follow your words."}},
    blog2_p13: {steps: [talk()], result: {"kk": "Әр қадамға жеке сызба. Графика сөзіңізге сай қосылады.", "ru": "Схемы действий по шагам. Графика подбирается по речи.", "en": "Step-by-step diagrams. Graphics follow your words."}},
    blog2_p14: {steps: [talk()], result: {"kk": "Ойларды жалғайтын сызықтар. Графика сөзіңізге сай қосылады.", "ru": "Связи между мыслями. Графика подбирается по речи.", "en": "Links between ideas. Graphics follow your words."}},
    blog2_p15: {steps: [talk()], result: {"kk": "Екі ойды қатар салыстыру. Графика сөзіңізге сай қосылады.", "ru": "Сопоставление двух идей. Графика подбирается по речи.", "en": "Side-by-side contrast. Graphics follow your words."}},
    blog2_p16: {steps: [talk()], result: {"kk": "Мұрағат қағазы мен сия. Графика сөзіңізге сай қосылады.", "ru": "Архивная бумага и чернила. Графика подбирается по речи.", "en": "Archive paper and ink. Graphics follow your words."}},
    blog2_p17: {steps: [talk()], result: {"kk": "Сұрақ пен ойлану сәті. Графика сөзіңізге сай қосылады.", "ru": "Вопрос и пауза на размышление. Графика подбирается по речи.", "en": "A question and time to reflect. Graphics follow your words."}},
    blog2_p18: {steps: [talk()], result: {"kk": "Сома мен ақша қозғалысы. Графика сөзіңізге сай қосылады.", "ru": "Суммы и движение денег. Графика подбирается по речи.", "en": "Amounts and money flow. Graphics follow your words."}},
    blog2_p19: {steps: [talk()], result: {"kk": "Қолжазба және ой екпіні. Графика сөзіңізге сай қосылады.", "ru": "Рукописные акценты. Графика подбирается по речи.", "en": "Handwritten emphasis. Graphics follow your words."}},
    blog2_p20: {steps: [talk()], result: {"kk": "Тірек сөздің өзгеруі. Графика сөзіңізге сай қосылады.", "ru": "Смена ключевых слов. Графика подбирается по речи.", "en": "Evolving keywords. Graphics follow your words."}},
    blog2_a11: {steps: [talk()], result: {"kk": "Інжу мен нәзік алтын жазу. Графика сөзіңізге сай қосылады.", "ru": "Жемчуг и золотые акценты. Графика подбирается по речи.", "en": "Pearls and golden accents. Graphics follow your words."}},
    blog2_a12: {steps: [talk()], result: {"kk": "Ай сәулесі мен жұмсақ көлбеу әріп. Графика сөзіңізге сай қосылады.", "ru": "Лунный свет и мягкий курсив. Графика подбирается по речи.", "en": "Moonlight and soft italics. Graphics follow your words."}},
    blog2_a13: {steps: [talk()], result: {"kk": "Қағаз беті мен маржан түсті екпін. Графика сөзіңізге сай қосылады.", "ru": "Бумага и коралловые акценты. Графика подбирается по речи.", "en": "Paper and coral accents. Graphics follow your words."}},
    blog2_a14: {steps: [talk()], result: {"kk": "Зәйтүн жапырағы мен дөңгелек әріп. Графика сөзіңізге сай қосылады.", "ru": "Листья оливы и округлый шрифт. Графика подбирается по речи.", "en": "Olive leaves and rounded type. Graphics follow your words."}},
    blog2_a15: {steps: [talk()], result: {"kk": "Көгілдір сызықтар мен кеңістік. Графика сөзіңізге сай қосылады.", "ru": "Голубые линии и перспектива. Графика подбирается по речи.", "en": "Blue lines and perspective. Graphics follow your words."}},
    blog2_a16: {steps: [talk()], result: {"kk": "Жібек иірімі мен жылы реңк. Графика сөзіңізге сай қосылады.", "ru": "Шёлковые линии и тёплый тон. Графика подбирается по речи.", "en": "Silk ribbons and warm tones. Graphics follow your words."}},
    blog2_a17: {steps: [talk()], result: {"kk": "Күлгін толқындар мен анық жазу. Графика сөзіңізге сай қосылады.", "ru": "Сиреневые волны и чёткий текст. Графика подбирается по речи.", "en": "Lilac ripples and crisp type. Graphics follow your words."}},
    blog2_a18: {steps: [talk()], result: {"kk": "Қолтаңба мен көбелек қанаты. Графика сөзіңізге сай қосылады.", "ru": "Рукопись и крылья бабочки. Графика подбирается по речи.", "en": "Handwriting and butterfly wings. Graphics follow your words."}},
    blog2_a19: {steps: [talk()], result: {"kk": "Сахна жарығы мен биік әріп. Графика сөзіңізге сай қосылады.", "ru": "Свет сцены и высокий шрифт. Графика подбирается по речи.", "en": "Spotlight and tall type. Graphics follow your words."}},
    blog2_a20: {steps: [talk()], result: {"kk": "Алтын жіп пен кітап қарпі. Графика сөзіңізге сай қосылады.", "ru": "Золотая нить и книжный шрифт. Графика подбирается по речи.", "en": "Golden thread and book type. Graphics follow your words."}},
    blog2_m01: {steps: [talk()], result: {kk: "Қою әріп, алтын екпін. Түс видеоңызға сай түзетіледі.", ru: "Крупный шрифт и золото. Цвет подстраивается под видео.", en: "Bold gold accents. Color adjusts to your video."}},
    blog2_m02: {steps: [talk()], result: {kk: "Жасыл маркер сөзбен ілеседі. Түс видеоңызға сай түзетіледі.", ru: "Лаймовый маркер по словам. Цвет подстраивается под видео.", en: "Lime word tracking. Color adjusts to your video."}},
    blog2_m03: {steps: [talk()], result: {kk: "Ақшыл қағаз, қызыл жиек. Түс видеоңызға сай түзетіледі.", ru: "Бумага с красным краем. Цвет подстраивается под видео.", en: "Paper and red trim. Color adjusts to your video."}},
    blog2_m04: {steps: [talk()], result: {kk: "Жұмсақ өрік реңкі. Түс видеоңызға сай түзетіледі.", ru: "Мягкий абрикосовый акцент. Цвет подстраивается под видео.", en: "Soft apricot highlights. Color adjusts to your video."}},
    blog2_m05: {steps: [talk()], result: {kk: "Сол жақтағы жіңішке сызық. Түс видеоңызға сай түзетіледі.", ru: "Строка слева с подчёркиванием. Цвет подстраивается под видео.", en: "Left-aligned fine rule. Color adjusts to your video."}},
    blog2_m06: {steps: [talk()], result: {kk: "Қою көк фонда мыс реңкі. Түс видеоңызға сай түзетіледі.", ru: "Медь на тёмно-синем. Цвет подстраивается под видео.", en: "Copper on navy. Color adjusts to your video."}},
    blog2_m07: {steps: [talk()], result: {kk: "Көк сызық сөзбен жылжиды. Түс видеоңызға сай түзетіледі.", ru: "Голубая линия за речью. Цвет подстраивается под видео.", en: "Blue word underline. Color adjusts to your video."}},
    blog2_m08: {steps: [talk()], result: {kk: "Көлбеу қаріп, жұқа сызық. Түс видеоңызға сай түзетіледі.", ru: "Курсив и тонкая линия. Цвет подстраивается под видео.", en: "Italic with a fine rule. Color adjusts to your video."}},
    blog2_m09: {steps: [talk()], result: {kk: "Сары маркер, ірі әріптер. Түс видеоңызға сай түзетіледі.", ru: "Жёлтый маркер и прописные. Цвет подстраивается под видео.", en: "Yellow marker in caps. Color adjusts to your video."}},
    blog2_m10: {steps: [talk()], result: {kk: "Көгілдір екпін, анық әріптер. Түс видеоңызға сай түзетіледі.", ru: "Чёткий шрифт с бирюзой. Цвет подстраивается под видео.", en: "Crisp turquoise type. Color adjusts to your video."}},
    blog2_w01: {steps: [talk()], result: {kk: "Кітап қарпі, алтын сызық. Түс видеоңызға сай түзетіледі.", ru: "Книжный шрифт, золотая черта. Цвет подстраивается под видео.", en: "Book type and a gold rule. Color adjusts to your video."}},
    blog2_w02: {steps: [talk()], result: {kk: "Қолтаңба, нәзік қызғылт түс. Түс видеоңызға сай түзетіледі.", ru: "Рукопись в розовых тонах. Цвет подстраивается под видео.", en: "Rose handwriting. Color adjusts to your video."}},
    blog2_w03: {steps: [talk()], result: {kk: "Күлгін жиек, ашық мәтін. Түс видеоңызға сай түзетіледі.", ru: "Сиреневый край и светлый текст. Цвет подстраивается под видео.", en: "Lilac edge and light type. Color adjusts to your video."}},
    blog2_w04: {steps: [talk()], result: {kk: "Ақшыл фонда қоңыр жазу. Түс видеоңызға сай түзетіледі.", ru: "Тёмный текст на кремовом. Цвет подстраивается под видео.", en: "Dark type on cream. Color adjusts to your video."}},
    blog2_w05: {steps: [talk()], result: {kk: "Биік әріптер, жылы екпін. Түс видеоңызға сай түзетіледі.", ru: "Высокие буквы и тёплый акцент. Цвет подстраивается под видео.", en: "Tall warm lettering. Color adjusts to your video."}},
    blog2_w06: {steps: [talk()], result: {kk: "Бал түсті маркер. Түс видеоңызға сай түзетіледі.", ru: "Медовый маркер. Цвет подстраивается под видео.", en: "Honey marker. Color adjusts to your video."}},
    blog2_w07: {steps: [talk()], result: {kk: "Жалбыз түсті сызық. Түс видеоңызға сай түзетіледі.", ru: "Мятное подчёркивание. Цвет подстраивается под видео.", en: "Mint underline. Color adjusts to your video."}},
    blog2_w08: {steps: [talk()], result: {kk: "Жұмсақ көлбеу әріп. Түс видеоңызға сай түзетіледі.", ru: "Мягкий курсив. Цвет подстраивается под видео.", en: "Gentle italics. Color adjusts to your video."}},
    blog2_w09: {steps: [talk()], result: {kk: "Жасыл фонда ірі әріптер. Түс видеоңызға сай түзетіледі.", ru: "Прописные на зелёном. Цвет подстраивается под видео.", en: "Caps on deep green. Color adjusts to your video."}},
    blog2_w10: {steps: [talk()], result: {kk: "Сол жақтағы кітап мәтіні. Түс видеоңызға сай түзетіледі.", ru: "Книжная строка слева. Цвет подстраивается под видео.", en: "Left-aligned book type. Color adjusts to your video."}},
    motion_pro: {steps: [talk()], result: {kk: "Сөзіңіз әдемі жазумен, шыны терезелер дыбыспен шығады", ru: "Красивые надписи и стеклянные окна под ваш голос", en: "Captions and glass panels follow your voice"}},
    explainer: {steps: [talk([{kk: "🗣 Түсіндіріп сөйлеңіз", ru: "🗣 Объясняйте", en: "🗣 Explain a topic"}])],
                result: {kk: "Сіз кішкентай терезеде, қасында тірі инфографика", ru: "Вы в окошке, рядом живая инфографика", en: "You appear next to animated infographics"}},
    inform: {steps: [talk([{kk: "📚 Білім, кеңес", ru: "📚 Знания, советы", en: "📚 Share advice"}])],
             result: {kk: "Сіз төменде, үстінде карточкалар, жоғарыда таймер", ru: "Вы внизу, сверху карточки и таймер", en: "Cards and a timer appear above you"}},
    expert: {steps: [talk([{kk: "🧍 Белге дейін, сәл алыстан", ru: "🧍 По пояс, чуть дальше", en: "🧍 Waist up, step back"}])],
             result: {kk: "Сіз қиылып, жылы сахнада шыны карта алдында тұрасыз", ru: "Вы вырезаны и стоите в тёплой сцене", en: "A warm studio backdrop frames you"}},
    zerkalo: {steps: [talk([{kk: "🧍 Белге дейін", ru: "🧍 По пояс", en: "🧍 Waist up"}])],
              result: {kk: "Бөлме қараңғыланады, артта түсті жарық, шыны панельдер", ru: "Комната темнеет, цветной свет, стеклянные панели", en: "Soft light and glass panels"}},
    kreativ: {steps: [talk([{kk: "📣 Бот туралы айтыңыз", ru: "📣 Расскажите о боте", en: "📣 Talk about the bot"}], {kk: "Шикі видеоңыз", ru: "Ваше сырое видео", en: "Your raw video"})],
              result: {kk: "Шикі мен дайын видео бір кадрда, астында бот жолағы", ru: "Сырое и готовое видео в одном кадре", en: "Original and edit side by side"}},
    animation: {steps: [{t: {kk: "Видео не дауыс", ru: "Видео или голос", en: "Video or voice"}, lim: "max", f: "s1",
                         chips: [{kk: "🎙 Дауыс міндетті", ru: "🎙 Голос обязателен", en: "🎙 Speech required"}, {kk: "🙈 Бет керек емес", ru: "🙈 Лицо не нужно", en: "🙈 No face needed"},
                                 {kk: "📲 Дайын видео да болады", ru: "📲 Можно готовое видео", en: "📲 Existing video OK"}, {kk: "📐 Кез келген формат", ru: "📐 Любой формат", en: "📐 Any format"}, LIM],
                         no: [NOPHOTO, NOMUTE]}],
                result: {kk: "Сөзіңізге сай кейіпкерлер, суреттер мен жазулар", ru: "Персонажи, картинки и надписи под ваши слова", en: "Characters and captions illustrate your story"}},
    duel: {steps: [
             {t: {kk: "Өзіңіз сөйлейсіз", ru: "Вы говорите", en: "Your narration"}, lim: "max", f: "s1",
              chips: [{kk: "🤫 Ортада 20–30 с үндемейсіз", ru: "🤫 В середине молчите 20–30 с", en: "🤫 Pause for 20–30 s in the middle"}, TALL, LIM, VOICE]},  // the key mark first
             {t: {kk: "Монтаждалмаған видео", ru: "Видео без монтажа", en: "Unedited clip"}, lim: "other", f: "s2",
              chips: [{kk: "🎞 Бастапқы нұсқасы", ru: "🎞 Исходная версия", en: "🎞 Original"}, LIM]},
             {t: {kk: "Монтаждалған видео", ru: "Смонтированное видео", en: "Edited clip"}, lim: "other", f: "s3",
              chips: [{kk: "✨ Дайын нұсқасы", ru: "✨ Готовая версия", en: "✨ Final cut"}, LIM], no: [NOPHOTO]}],
           result: {kk: "Сіз сөйлейсіз, төменде екі видео қатар салыстырылады", ru: "Вы говорите, внизу два видео сравниваются", en: "Two clips appear below you"}},
    kreativ2: {steps: [
                 {t: OWN, lim: "max", f: "s1", chips: [{kk: "🧍 Белге дейін, таза фон", ru: "🧍 По пояс, чистый фон", en: "🧍 Waist up, plain background"}, TALL, LIM, VOICE],
                  no: [NOPHOTO]},
                 {t: {kk: "Карусель видеолары", ru: "Видео для карусели", en: "Carousel clips"}, lim: "other", f: "s2", multi: [3, 8],
                  chips: [{kk: "🎠 3–8 видео", ru: "🎠 3–8 видео", en: "🎠 3–8 clips"}, {kk: "⏱ әрқайсысы 4 с бастап", ru: "⏱ каждое от 4 с", en: "⏱ At least 4 s each"}, LIM]}],
               result: {kk: "Видеолар кеудеңізді айнала карусель болып айналады", ru: "Видео крутятся каруселью вокруг вас", en: "Videos rotate around you"}},
    kontent: {steps: [
                {t: {kk: "Өз кіріспеңіз", ru: "Ваше вступление", en: "Your introduction"}, lim: "other", f: "s1",
                 chips: [{kk: "📱 Тік не көлденең", ru: "📱 Верт. или гориз.", en: "📱 Portrait or landscape"}, {kk: "⏱ 5–10 секунд", ru: "⏱ 5–10 секунд", en: "⏱ 5–10 seconds"}, VOICE,
                         {kk: "🙂 Бас пен иық", ru: "🙂 Голова и плечи", en: "🙂 Head and shoulders"}]},
                {t: {kk: "Шетел видеосы", ru: "Зарубежное видео", en: "Foreign video"}, lim: "max", f: "s2",
                 chips: [{kk: "🌍 Кез келген тіл", ru: "🌍 Любой язык", en: "🌍 Any language"}, LIM], no: [NOPHOTO]}],
              result: {kk: "Басында сіз, сосын видео толық экранда қазақша сөйлейді", ru: "Сначала вы, потом видео на весь экран по-казахски", en: "Your intro, then a full-screen video in Kazakh"}},
  };
  GUIDES.animation2 = {steps: GUIDES.animation.steps,
                       result: {kk: "Код салған стикер-кейіпкерлер, тез кесу", ru: "Стикер-персонажи, быстрый монтаж", en: "Sticker characters and quick cuts"}};

  const CSS = `
#pgGuide{position:absolute;inset:0;z-index:33;display:none;flex-direction:column;background:radial-gradient(120% 60% at 50% 0%,#3a2b10 0%,#0b0b0d 55%) #0b0b0d;
  padding:calc(var(--top, 0px) + 12px) 14px calc(var(--bottom, 0px) + 14px);color:#f3f3f6}
#pgGuide.show{display:flex}
#pgGuide.blogGuide .grows{overflow:auto;overscroll-behavior:contain}
#pgGuide.blogGuide .grow{flex:1 0 202px}
#pgGuide.blogGuide .grow.res{flex:1 0 175px}
#pgGuide.blogGuide .gside{overflow:visible;justify-content:center;gap:9px}
#pgGuide.blogGuide .gres{font-size:12px;line-height:1.38;opacity:.94}
#pgGuide.blogGuide .gchip{font-size:11.5px}
#pgGuide.blogGuide .gchips{overflow:visible}
#pgGuide.blogGuide .gup{min-height:42px}
#pgGuide.blogGuide .gfilm{flex:none;padding:12px 14px;border-radius:16px;background:#ffffff0c;border:1px solid #ffdfa32b;font-size:13px;line-height:1.4}
#pgGuide.blogGuide .gfilm .gttl{color:#ffe1a5;font-size:14px}
#pgGuide.blogGuide .gfilm p{margin:6px 0 0;color:#f3f1ec}
#pgGuide.blogGuide .gtime{color:#ffe1a5;font-weight:700;opacity:1;font-size:12px}
@media(max-width:360px){
 #pgGuide.blogGuide .grow.res{flex-basis:211px}
 #pgGuide.blogGuide .grow:has(.greel img[src*="blog2_"]) .greel{width:min(32cqw,56.25cqh)}
}

#pgGuide .gtop{display:flex;align-items:center;gap:10px;flex:none;margin-bottom:10px}
#pgGuide .gtop .gx{width:32px;height:32px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,.1);cursor:pointer;flex:none}
#pgGuide .gtop b{font-size:15px;font-weight:800;display:block}
#pgGuide .gtop small{font-size:11px;opacity:.65;font-weight:600}
#pgGuide .grows{flex:1;min-height:0;display:flex;flex-direction:column;gap:9px}
#pgGuide .grow{flex:1;min-height:0;display:flex;gap:10px;padding:8px;border-radius:16px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12)}
#pgGuide .grow.res{border-color:rgba(255,209,92,.45);background:linear-gradient(160deg,rgba(255,209,92,.13),rgba(255,209,92,.02))}
#pgGuide .greel{position:relative;height:100%;aspect-ratio:9/16;max-width:34%;border-radius:11px;overflow:hidden;background:#000;flex:none}
#pgGuide .greel img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity .3s}
#pgGuide .greel img.on{opacity:1}
#pgGuide .grow:has(.greel img[src*="blog2_"]){container-type:size}
#pgGuide .grow:has(.greel img[src*="blog2_"]) .greel{height:auto;width:min(39cqw,56.25cqh);max-width:39%;align-self:center;aspect-ratio:9/16}
#pgGuide .greel .gtag{position:absolute;left:4px;top:4px;z-index:2;font-size:8.5px;font-weight:800;background:rgba(0,0,0,.6);border-radius:999px;padding:2px 6px}
#pgGuide .greel .gdots{position:absolute;left:0;right:0;bottom:4px;z-index:2;display:flex;gap:2px;justify-content:center}
#pgGuide .greel .gdots i{width:8px;height:2px;border-radius:2px;background:rgba(255,255,255,.35)}
#pgGuide .greel .gdots i.on{background:#fff}
#pgGuide .gside{flex:1;min-width:0;display:flex;flex-direction:column;gap:5px;justify-content:space-between;overflow:hidden}
#pgGuide .gttl{display:flex;align-items:center;gap:6px;font-weight:800;font-size:13px}
#pgGuide .gnum{width:20px;height:20px;border-radius:50%;background:#FFD15C;color:#1a1200;display:inline-flex;align-items:center;justify-content:center;font-size:11px;font-weight:900;flex:none}
#pgGuide .gchips{display:flex;flex-wrap:wrap;gap:4px;overflow:hidden}
#pgGuide .gchip{font-size:10px;font-weight:700;padding:3px 7px;border-radius:999px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.14);white-space:nowrap}
#pgGuide .gchip.no{color:#ff9a9a;border-color:rgba(229,72,77,.4);background:rgba(229,72,77,.1)}
#pgGuide .gres{font-size:11px;opacity:.75;line-height:1.35}
#pgGuide .gup{width:100%;min-height:34px;border-radius:11px;border:1.5px dashed rgba(255,209,92,.75);background:rgba(255,209,92,.08);color:#FFD15C;
  font-family:inherit;font-weight:800;font-size:12px;cursor:pointer;flex:none}
#pgGuide .gup.done{border:1.5px solid #2fb457;background:rgba(47,180,87,.15);color:#7fe39c}
#pgGuide .gerr{font-size:10.5px;color:#ff8a8a;font-weight:700}
#pgGuide .gerr:empty{display:none}
#pgGuide .gsend{flex:none;margin-top:10px;width:100%;height:48px;border-radius:15px;border:0;font-family:inherit;font-weight:900;font-size:15px;color:#1a1200;
  background:linear-gradient(180deg,#ffe08a,#f5b400);opacity:.35;transition:opacity .3s}
#pgGuide .gsend.ready{opacity:1;box-shadow:0 8px 24px rgba(245,180,0,.35)}
#pgGuide .grow.compact .gchip{font-size:9px;padding:2px 6px}
#pgGuide .grow.compact .gttl{font-size:12px}
#pgGuide .grow.compact .gup{min-height:30px;font-size:11px}
#pgGuide .grow.compact .gside{gap:4px}`;

  const W = {
    en: {need:"file(s) required", up:"⬆ 0/1 Choose file", ok:"✓ 1/1 Added", upMany:"⬆ 0/{n} Choose files",
         okMany:"✓ {k} added", result:"Result", send:"Send", ex:"Example", made:"Edit",
         few:"Select at least {n} videos", long:"Video is {len}. Limit: {max}"},
    kk: {need: "видео керек", up: "⬆ 0/1 Видео жүктеу", ok: "✓ 1/1 Видео қабылданды", upMany: "⬆ 0/{n} Видео жүктеу",
         okMany: "✓ {k} видео қабылданды", result: "Қорытынды нәтиже", send: "Жіберу", ex: "Мысал", made: "Нәтиже",
         few: "Кемінде {n} видео керек", long: "Видео ұзын: {len}. Ең көбі {max}"},
    ru: {need: "видео нужно", up: "⬆ 0/1 Загрузить видео", ok: "✓ 1/1 Видео принято", upMany: "⬆ 0/{n} Загрузить видео",
         okMany: "✓ Принято видео: {k}", result: "Итоговый результат", send: "Отправить", ex: "Пример", made: "Итог",
         few: "Нужно минимум {n} видео", long: "Видео длинное: {len}. Максимум {max}"},
  };
  const w = () => W[app().lang] || W.kk;
  const base = () => ((typeof HOSTED !== "undefined" && HOSTED) ? "guide/" : "/app/guide/");
  function seconds(s) {   // 150 -> «2,5 минутқа» / «2,5 минут»
    if (s === 150) return L({kk:"2 мин 30 с", ru:"2 мин 30 с", en:"2 min 30 sec"});
    if (app().lang === "en") return s + " s";
    if (s >= 60 && s % 30 === 0) { const m = String(s / 60).replace(".", ","); return ru() ? `${m} мин` : `${m} минутқа`; }
    return ru() ? `${s} секунд` : `${s} секундқа`;
  }
  const limitOf = (step) => step.lim === "other" ? (style.maxOther || style.max || 0) : (style.max || 0);

  let picked = [], timer = null, tick = 0;
  function ensure() {
    if (document.getElementById("pgGuide")) return;
    const st = document.createElement("style"); st.textContent = CSS; document.head.append(st);
    const pg = document.createElement("div"); pg.id = "pgGuide"; document.body.append(pg);
    const input = document.createElement("input"); input.type = "file"; input.id = "gfile"; input.style.display = "none"; document.body.append(input);
    input.onchange = onFiles;
  }
  function reel(styleId, prefix, tag) {
    const imgs = [0, 1, 2, 3, 4].map(k => `<img src="${base()}${styleId}/${prefix}_${k}.jpg" alt=""${k ? "" : ' class="on"'}>`).join("");
    return `<div class="greel">${imgs}<span class="gtag">${tag}</span><div class="gdots">${"<i></i>".repeat(5)}</div></div>`;
  }
  const chip = (c, no) => `<span class="gchip${no ? " no" : ""}">${L(c).replace("{lim}", "%LIM%")}</span>`;

  window.openGuide = function () {
    ensure();
    const g = GUIDES[style.id]; picked = g.steps.map(() => []);
    const blog = blogUpload();
    document.getElementById("pgGuide").classList.toggle("blogGuide", blog);
    const n = g.steps.length, compact = n >= 3 ? " compact" : "";
    const rows = g.steps.map((s, i) => {
      const lim = seconds(limitOf(s));
      const chips = blog ? [TALL, VOICE, "1080 × 1920"].map(c => chip(c)).join("") : (s.chips || []).map(c => chip(c)).join("") + (s.no || []).map(c => chip(c, true)).join("");
      const label = s.multi ? w().upMany.replace("{n}", s.multi[0] + "–" + s.multi[1]) : w().up;
      return `<div class="grow${compact}">${reel(style.id, s.f, w().ex)}<div class="gside">
        <div class="gttl"><span class="gnum">${i + 1}</span>${L(s.t)}</div>
        <div class="gchips">${chips.replaceAll("%LIM%", lim)}</div>
        <div class="gerr" id="gerr${i}"></div>
        <button class="gup" data-i="${i}">${label}</button></div></div>`;
    }).join("");
    const count = g.steps.reduce((a, s) => a + (s.multi ? s.multi[0] : 1), 0);
    document.getElementById("pgGuide").innerHTML = `
      <div class="gtop"><span class="gx" id="gclose" style="width:auto;padding:0 12px;border-radius:20px;color:#f0ce91;font-size:13px">‹ ${backLabel()}</span><div><b>${(typeof icon === "function" ? icon(style) + " " : "") + (window.goldName?.(style.id) || label(style))}</b>
        <small class="${blog ? "gtime" : ""}">${count}${g.steps.some(s => s.multi) ? "+" : ""} ${w().need}${blog ? " · " + L({kk:"Ең көбі",ru:"До",en:"Up to"}) + " " + seconds(limitOf(g.steps[0])) : ""}</small></div></div>
      <div class="grows">${blog ? tips() : ""}${rows}
        <div class="grow res${compact}">${reel(style.id, "r", w().made)}<div class="gside" style="justify-content:center;gap:8px">
          <div class="gttl"><span class="gnum">✨</span>${w().result}</div><div class="gres">${L(g.result)}${blog ? " " + filming()[3] : ""}</div></div></div></div>
      <button class="gsend" id="gsend">${w().send}</button>`;
    const pg = document.getElementById("pgGuide");
    pg.querySelectorAll(".gup").forEach(b => b.onclick = () => {
      const s = g.steps[+b.dataset.i], input = document.getElementById("gfile");
      input.accept = style.accept; input.multiple = !!s.multi; input.value = ""; input.dataset.i = b.dataset.i; input.click();
    });
    document.getElementById("gclose").onclick = () => closeGuide();
    document.getElementById("gsend").onclick = send;
    pg.classList.add("show");
    pg.querySelector(".grows").scrollTop = 0;
    clearInterval(timer); tick = 0;
    timer = setInterval(() => {   // every example changes its frame once a second (5 frames x 1 s)
      tick++;
      pg.querySelectorAll(".greel").forEach(r => {
        const ims = r.querySelectorAll("img"), ds = r.querySelectorAll(".gdots i"), k = tick % ims.length;
        ims.forEach((im, i) => im.classList.toggle("on", i === k)); ds.forEach((d, i) => d.classList.toggle("on", i === k));
      });
    }, 1000);
    pg.querySelectorAll(".greel").forEach(r => { const d = r.querySelectorAll(".gdots i"); if (d[0]) d[0].classList.add("on"); });
  };
  function closeGuide() { clearInterval(timer); const pg = document.getElementById("pgGuide"); if (pg) pg.classList.remove("show"); }
  window.closeGuide = closeGuide;

  async function onFiles() {
    const input = document.getElementById("gfile"), i = +input.dataset.i, g = GUIDES[style.id], s = g.steps[i];
    let files = Array.from(input.files || []); if (!files.length) return;
    const err = document.getElementById("gerr" + i), max = limitOf(s);
    for (const f of files) {
      const len = typeof duration === "function" ? await duration(f) : 0;
      if (max && len && len > max + (blogUpload() ? 0 : 1)) {
        err.textContent = w().long.replace("{len}", typeof fmt === "function" ? fmt(len) : Math.round(len) + " с").replace("{max}", seconds(max));
        return;
      }
      if (app().maxBytes && f.size > app().maxBytes) { err.textContent = (typeof T !== "undefined" && T && T.app_too_big) || "Too big"; return; }
    }
    if (s.multi) {
      files = picked[i].concat(files).slice(0, s.multi[1]);
      if (files.length < s.multi[0]) { picked[i] = files; err.textContent = w().few.replace("{n}", s.multi[0]); mark(i); return; }
    } else files = files.slice(0, 1);
    err.textContent = ""; picked[i] = files; mark(i);
    if (typeof haptic === "function") haptic("light");
  }
  function mark(i) {
    const g = GUIDES[style.id], s = g.steps[i], b = document.querySelector(`#pgGuide .gup[data-i="${i}"]`), k = picked[i].length;
    const ok = s.multi ? k >= s.multi[0] : k >= 1;
    b.classList.toggle("done", ok);
    b.textContent = ok ? (s.multi ? w().okMany.replace("{k}", k) : w().ok)
                       : (s.multi && k ? `⬆ ${k}/${s.multi[0]}–${s.multi[1]}` : (s.multi ? w().upMany.replace("{n}", s.multi[0] + "–" + s.multi[1]) : w().up));
    document.getElementById("gsend").classList.toggle("ready", ready());
  }
  function ready() {
    const g = GUIDES[style.id];
    return g.steps.every((s, i) => s.multi ? picked[i].length >= s.multi[0] : picked[i].length >= 1);
  }
  function send() {
    if (!ready()) { if (typeof haptic === "function") haptic("light"); return; }
    const files = picked.flat();   // in the steps' order: the first step's video is 1.mp4
    closeGuide(); upload(files);
  }
})();
