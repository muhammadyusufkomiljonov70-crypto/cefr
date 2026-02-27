// ============ STATE ============
let currentLangCode = '';
let currentLevel = '';
let questions = [];
let currentQ = 0;
let answers = [];
let authMode = 'login';
let currentUser = null;
let auth = null;

// ============ CONSTANTS ============
const PROFILE_KEY = 'cefrProfile';
const HISTORY_KEY = 'cefrHistory';
const LOCAL_AUTH_USERS_KEY = 'cefrUsers';
const LOCAL_AUTH_SESSION_KEY = 'cefrSession';
const USER_NAME_KEY = 'cefrUserName';
const QUESTION_BANK_KEY_PREFIX = 'cefrQuestionBankV2';
const QUESTION_BANK_TARGET = 500; // 500 ta noyob savol

// CEFR STANDARTLARIGA MOS SAVOLLAR SONI
const CEFR_QUESTION_COUNT = {
    A1: 30,  // Boshlang'ich - 30 ta savol
    A2: 35,  // Elementar - 35 ta savol
    B1: 45,  // O'rta - 45 ta savol
    B2: 50,  // O'rtadan yuqori - 50 ta savol
    C1: 60,  // Yuqori - 60 ta savol
    C2: 70   // Mukammal - 70 ta savol
};

const FIREBASE_CONFIG = {
    apiKey: "h2wEH01skHzFuVC671jt97PRV06bWGPT6n4XXduc",
    authDomain: "YOUR_PROJECT.firebaseapp.com",
    projectId: "YOUR_PROJECT_ID",
    appId: "YOUR_APP_ID"
};

// TILLAR MA'LUMOTLARI
const LANG_INFO = {
    en: { name: 'Ingliz tili', flag: '🇬🇧', tag: 'EN', badgeClass: 'badge-en' },
    ru: { name: 'Rus tili', flag: '🇷🇺', tag: 'RU', badgeClass: 'badge-ru' },
    de: { name: 'Nemis tili', flag: '🇩🇪', tag: 'DE', badgeClass: 'badge-de' },
    fr: { name: 'Fransuz tili', flag: '🇫🇷', tag: 'FR', badgeClass: 'badge-fr' },
};

// DARAJALAR MA'LUMOTLARI
const LEVEL_INFO = {
    A1: { title: 'Beginner', desc: 'Siz til asoslarini bilasiz. Kundalik oddiy iboralarni tushunasiz.', color: '#10b981' },
    A2: { title: 'Elementary', desc: 'Siz asosiy gaplar va tanish mavzularda muloqot qila olasiz.', color: '#10b981' },
    B1: { title: 'Intermediate', desc: 'Siz kundalik hayotdagi ko\'pchilik vaziyatlarni hal qila olasiz.', color: '#f59e0b' },
    B2: { title: 'Upper-Intermediate', desc: 'Siz murakkab matnlarni tushunasiz va ravon muloqot qilasiz.', color: '#f59e0b' },
    C1: { title: 'Advanced', desc: 'Siz tilni professional darajada bilasiz.', color: '#ef4444' },
    C2: { title: 'Mastery', desc: 'Siz tilni ona tili darajasida egallagan holatsiz. Ajoyib!', color: '#ef4444' },
};

// ============ CEFR SKILLS (SPEAKING, READING, WRITING) ============
const CEFR_SKILLS = {
    en: {
        A1: {
            speaking: { level: 'A1', text: 'Can introduce yourself and others. Can ask and answer basic questions about personal details. Can interact simply when the other person speaks slowly and clearly.' },
            reading: { level: 'A1', text: 'Can understand familiar names, words and very simple sentences on notices, posters or catalogues. Can read basic instructions and timetables.' },
            writing: { level: 'A1', text: 'Can write a short, simple postcard. Can fill in forms with personal details such as name, nationality and address.' }
        },
        A2: {
            speaking: { level: 'A2', text: 'Can describe in simple terms aspects of your background, immediate environment and matters of immediate need. Can communicate in simple, routine tasks.' },
            reading: { level: 'A2', text: 'Can read very short, simple texts. Can find specific, predictable information in simple everyday material such as advertisements, menus and timetables.' },
            writing: { level: 'A2', text: 'Can write short, simple notes and messages. Can write a very simple personal letter, such as thanking someone for something.' }
        },
        B1: {
            speaking: { level: 'B1', text: 'Can deal with most situations likely to arise while travelling. Can enter unprepared into conversation on topics that are familiar or of personal interest.' },
            reading: { level: 'B1', text: 'Can understand texts that consist mainly of high-frequency everyday or job-related language. Can understand the description of events, feelings and wishes in personal letters.' },
            writing: { level: 'B1', text: 'Can write straightforward connected text on familiar topics. Can write personal letters describing experiences and impressions.' }
        },
        B2: {
            speaking: { level: 'B2', text: 'Can interact with a degree of fluency and spontaneity that makes regular interaction with native speakers quite possible. Can present clear, detailed descriptions on a wide range of subjects.' },
            reading: { level: 'B2', text: 'Can read articles and reports concerned with contemporary problems where writers adopt particular attitudes or viewpoints. Can understand contemporary literary prose.' },
            writing: { level: 'B2', text: 'Can write clear, detailed text on a wide range of subjects. Can write an essay or report passing on information or reasons for or against a given point of view.' }
        },
        C1: {
            speaking: { level: 'C1', text: 'Can express yourself fluently and spontaneously without much obvious searching for expressions. Can use language flexibly and effectively for social, academic and professional purposes.' },
            reading: { level: 'C1', text: 'Can understand long, complex factual and literary texts, appreciating distinctions of style. Can understand specialized articles and longer technical instructions.' },
            writing: { level: 'C1', text: 'Can express yourself in clear, well-structured text on complex subjects. Can write detailed expositions of complex subjects in a letter, essay or report.' }
        },
        C2: {
            speaking: { level: 'C2', text: 'Can express yourself spontaneously, very fluently and precisely, differentiating finer shades of meaning even in more complex situations. Native-level communication.' },
            reading: { level: 'C2', text: 'Can read with ease virtually all forms of the written language, including abstract, structurally complex, or highly colloquial literary and non-literary writings.' },
            writing: { level: 'C2', text: 'Can write clear, smoothly flowing text in an appropriate style. Can write complex letters, reports or articles which present a case with an effective logical structure.' }
        }
    },
    ru: {
        A1: {
            speaking: { level: 'A1', text: 'Умеет представляться и представлять других. Может задавать и отвечать на простые вопросы о себе: где живёт, каких людей знает, что имеет.' },
            reading: { level: 'A1', text: 'Понимает знакомые имена, слова и простые предложения на объявлениях, плакатах, в каталогах. Читает несложные вывески и указатели.' },
            writing: { level: 'A1', text: 'Умеет написать короткую простую открытку. Может заполнить формуляр с личными данными: имя, гражданство, адрес.' }
        },
        A2: {
            speaking: { level: 'A2', text: 'Умеет описать простыми словами свою семью, условия жизни и образование. Способен вести простые разговоры на бытовые темы.' },
            reading: { level: 'A2', text: 'Понимает очень короткие простые тексты. Способен находить конкретную предсказуемую информацию в простых бытовых материалах: объявлениях, меню, расписаниях.' },
            writing: { level: 'A2', text: 'Умеет писать короткие простые записки и сообщения. Способен написать очень простое личное письмо, например поблагодарить кого-либо.' }
        },
        B1: {
            speaking: { level: 'B1', text: 'Справляется с большинством ситуаций, возникающих во время путешествия. Умеет без подготовки включаться в беседу на знакомые или интересные темы.' },
            reading: { level: 'B1', text: 'Понимает тексты, состоящие преимущественно из часто употребляемых слов повседневной или профессиональной тематики. Понимает личные письма.' },
            writing: { level: 'B1', text: 'Умеет писать связные тексты на знакомые темы. Способен писать личные письма, описывая переживания и впечатления.' }
        },
        B2: {
            speaking: { level: 'B2', text: 'Общается достаточно бегло и непринуждённо. Умеет чётко и подробно высказываться на широкий круг тем, обосновывать свою точку зрения.' },
            reading: { level: 'B2', text: 'Понимает статьи и доклады по актуальным проблемам. Способен читать современную художественную прозу.' },
            writing: { level: 'B2', text: 'Умеет писать чёткие, подробные тексты на широкий круг тем. Способен написать эссе или доклад, аргументированно излагая точку зрения.' }
        },
        C1: {
            speaking: { level: 'C1', text: 'Говорит бегло и спонтанно, не испытывая затруднений с подбором слов. Гибко и эффективно использует язык в социальных, учебных и профессиональных целях.' },
            reading: { level: 'C1', text: 'Понимает длинные сложные художественные и нехудожественные тексты, различает стилистические оттенки. Читает специализированные статьи и технические инструкции.' },
            writing: { level: 'C1', text: 'Умеет ясно и хорошо структурированно излагать мысли на сложные темы. Пишет развёрнутые тексты на сложные темы в виде письма, эссе или доклада.' }
        },
        C2: {
            speaking: { level: 'C2', text: 'Говорит спонтанно, очень бегло и точно. Тонко различает оттенки смысла даже в самых сложных ситуациях. Уровень носителя языка.' },
            reading: { level: 'C2', text: 'Свободно читает практически любые письменные тексты, включая абстрактные, структурно сложные и художественные произведения.' },
            writing: { level: 'C2', text: 'Пишет ясные, плавные тексты в подходящем стиле. Способен написать сложные письма, доклады или статьи с чёткой логической структурой.' }
        }
    },
    de: {
        A1: {
            speaking: { level: 'A1', text: 'Kann sich und andere vorstellen. Kann einfache Fragen zur Person stellen und beantworten, wenn die Gesprächspartner langsam und deutlich sprechen.' },
            reading: { level: 'A1', text: 'Kann vertraute Namen, Wörter und sehr einfache Sätze auf Schildern, Plakaten oder in Katalogen verstehen. Liest einfache Anleitungen und Fahrpläne.' },
            writing: { level: 'A1', text: 'Kann eine kurze einfache Postkarte schreiben. Kann Formulare mit persönlichen Daten wie Name, Nationalität und Adresse ausfüllen.' }
        },
        A2: {
            speaking: { level: 'A2', text: 'Kann mit einfachen Mitteln die eigene Herkunft und Ausbildung beschreiben. Kann einfache Alltagsgespräche führen.' },
            reading: { level: 'A2', text: 'Kann sehr kurze, einfache Texte lesen. Kann spezifische, vorhersehbare Informationen in einfachen Alltagstexten wie Anzeigen, Speisekarten und Fahrplänen finden.' },
            writing: { level: 'A2', text: 'Kann kurze, einfache Notizen und Mitteilungen schreiben. Kann einen sehr einfachen persönlichen Brief schreiben, z.B. um sich zu bedanken.' }
        },
        B1: {
            speaking: { level: 'B1', text: 'Kann die meisten Situationen bewältigen, denen man auf Reisen begegnet. Kann sich ohne Vorbereitung an Gesprächen über vertraute Themen beteiligen.' },
            reading: { level: 'B1', text: 'Kann Texte verstehen, in denen vor allem sehr gebräuchliche alltags- oder berufsbezogene Sprache verwendet wird. Versteht persönliche Briefe.' },
            writing: { level: 'B1', text: 'Kann unkomplizierte, zusammenhängende Texte zu vertrauten Themen schreiben. Kann persönliche Briefe schreiben, in denen Erlebnisse beschrieben werden.' }
        },
        B2: {
            speaking: { level: 'B2', text: 'Kann so spontan und fließend kommunizieren, dass ein normales Gespräch mit Muttersprachlern möglich ist. Kann zu vielen Themen klare und detaillierte Beschreibungen geben.' },
            reading: { level: 'B2', text: 'Kann Artikel und Berichte über aktuelle Fragen lesen und verstehen. Kann zeitgenössische literarische Prosa lesen.' },
            writing: { level: 'B2', text: 'Kann klare, detaillierte Texte zu vielen Themen schreiben. Kann Aufsätze oder Berichte schreiben und dabei eine Meinung begründen.' }
        },
        C1: {
            speaking: { level: 'C1', text: 'Kann sich spontan und fließend ausdrücken, ohne öfter deutlich erkennbar nach Worten suchen zu müssen. Verwendet Sprache flexibel und wirkungsvoll für soziale und berufliche Zwecke.' },
            reading: { level: 'C1', text: 'Kann lange, komplexe Sachtexte und literarische Texte verstehen und Stilunterschiede wahrnehmen. Liest Fachbeiträge und längere technische Anleitungen.' },
            writing: { level: 'C1', text: 'Kann klare, gut strukturierte Texte zu komplexen Themen verfassen. Kann in Briefen, Aufsätzen oder Berichten komplexe Sachverhalte detailliert darstellen.' }
        },
        C2: {
            speaking: { level: 'C2', text: 'Kann sich spontan, sehr flüssig und genau ausdrücken und auch bei komplexeren Sachverhalten feinere Bedeutungsnuancen unterscheiden. Muttersprachliches Niveau.' },
            reading: { level: 'C2', text: 'Kann praktisch alle Formen der geschriebenen Sprache lesen und verstehen, einschließlich abstrakter, strukturell oder sprachlich komplexer Texte.' },
            writing: { level: 'C2', text: 'Kann klare, flüssige Texte in angemessenem Stil verfassen. Kann komplexe Briefe, Berichte oder Artikel mit klarer logischer Struktur schreiben.' }
        }
    },
    fr: {
        A1: {
            speaking: { level: 'A1', text: 'Peut se présenter et présenter les autres. Peut poser des questions simples sur les gens et y répondre si l\'interlocuteur parle lentement et clairement.' },
            reading: { level: 'A1', text: 'Peut comprendre des noms familiers, des mots ainsi que des phrases très simples sur des panneaux, des affiches ou des catalogues.' },
            writing: { level: 'A1', text: 'Peut écrire une courte carte postale simple. Peut remplir un formulaire avec des données personnelles telles que nom, nationalité et adresse.' }
        },
        A2: {
            speaking: { level: 'A2', text: 'Peut décrire avec des moyens simples sa formation et son environnement immédiat. Peut communiquer lors de tâches simples et habituelles.' },
            reading: { level: 'A2', text: 'Peut lire des textes courts et simples. Peut trouver des informations spécifiques dans des documents courants tels que publicités, menus et horaires.' },
            writing: { level: 'A2', text: 'Peut écrire des notes et messages simples et courts. Peut écrire une lettre personnelle très simple, par exemple pour remercier quelqu\'un.' }
        },
        B1: {
            speaking: { level: 'B1', text: 'Peut faire face à la majorité des situations rencontrées en voyage. Peut prendre part sans préparation à une conversation sur des sujets familiers.' },
            reading: { level: 'B1', text: 'Peut comprendre des textes rédigés dans un langage courant ou relatif au travail. Comprend les lettres personnelles décrivant des événements et sentiments.' },
            writing: { level: 'B1', text: 'Peut écrire un texte simple et cohérent sur des sujets familiers. Peut écrire des lettres personnelles décrivant des expériences et impressions.' }
        },
        B2: {
            speaking: { level: 'B2', text: 'Peut communiquer avec un degré de spontanéité et d\'aisance qui rend normalement possible une conversation avec des locuteurs natifs. Peut s\'exprimer de façon claire sur de nombreux sujets.' },
            reading: { level: 'B2', text: 'Peut lire des articles et des rapports sur des problèmes contemporains. Peut comprendre la prose littéraire contemporaine.' },
            writing: { level: 'B2', text: 'Peut écrire des textes clairs et détaillés sur une gamme étendue de sujets. Peut écrire une rédaction ou un rapport en soutenant un point de vue.' }
        },
        C1: {
            speaking: { level: 'C1', text: 'Peut s\'exprimer spontanément et couramment sans trop apparent chercher ses mots. Peut utiliser la langue de façon flexible et efficace à des fins sociales, académiques et professionnelles.' },
            reading: { level: 'C1', text: 'Peut comprendre des textes factuels et littéraires longs et complexes en appréciant les distinctions de style. Peut comprendre des articles spécialisés.' },
            writing: { level: 'C1', text: 'Peut s\'exprimer dans un texte clair et bien structuré et développer son point de vue. Peut écrire des exposés complexes dans une lettre, un essai ou un rapport.' }
        },
        C2: {
            speaking: { level: 'C2', text: 'Peut s\'exprimer spontanément, très couramment et précisément. Peut différencier de fines nuances de sens dans des situations complexes. Niveau langue maternelle.' },
            reading: { level: 'C2', text: 'Peut lire sans effort tout type de texte écrit, y compris les textes abstraits, structurellement ou linguistiquement complexes.' },
            writing: { level: 'C2', text: 'Peut écrire des textes clairs, fluides dans un style approprié. Peut rédiger des lettres, rapports ou articles complexes avec une structure logique efficace.' }
        }
    }
};

// ============ 500+ SAVOLLAR BANKI (BARCHA TILLAR) ============
const QUESTION_BANK = {
    // INGLIZ TILI (ENGLISH)
    en: {
        A1: [
            { type:'grammar', question:'My name ___ Anna.', options:['am','is','are','be'], correct:1, explanation:'"Is" u (she/he/it/name) bilan ishlatiladi.' },
            { type:'vocabulary', question:'What color is the sky?', options:['Red','Green','Blue','Yellow'], correct:2, explanation:'Osmon ko\'k rangda — "blue".' },
            { type:'grammar', question:'I ___ a student.', options:['is','are','am','be'], correct:2, explanation:'"Am" men (I) bilan ishlatiladi.' },
            { type:'vocabulary', question:'How many days in a week?', options:['5','6','7','8'], correct:2, explanation:'Haftada 7 kun bor.' },
            { type:'grammar', question:'She ___ a cat.', options:['have','has','had','having'], correct:1, explanation:'"Has" 3-shaxs birlik uchun.' },
            { type:'vocabulary', question:'The opposite of "big" is:', options:['tall','small','fat','long'], correct:1, explanation:'"Small" — "big"ning antonimi (kichik).' },
            { type:'grammar', question:'They ___ from France.', options:['is','am','are','be'], correct:2, explanation:'"Are" ko\'plik (they/we/you) bilan ishlatiladi.' },
            { type:'vocabulary', question:'What do you say in the morning?', options:['Good night','Goodbye','Good morning','See you'], correct:2, explanation:'Ertalab "Good morning" deyiladi.' },
            { type:'grammar', question:'___ you a teacher?', options:['Am','Is','Are','Be'], correct:2, explanation:'"Are" you bilan savol shaklida ishlatiladi.' },
            { type:'vocabulary', question:'1 + 1 = ___', options:['One','Two','Three','Four'], correct:1, explanation:'1 + 1 = 2 (two).' },
            { type:'grammar', question:'This ___ my book.', options:['am','is','are','be'], correct:1, explanation:'"Is" — this/that bilan ishlatiladi.' },
            { type:'vocabulary', question:'What animal says "meow"?', options:['Dog','Bird','Cat','Cow'], correct:2, explanation:'Mushuk "meow" deydi.' },
            { type:'grammar', question:'Where ___ you from?', options:['am','is','are','do'], correct:2, explanation:'"Are" — you bilan ishlatiladi.' },
            { type:'vocabulary', question:'What do you drink every morning?', options:['Soup','Water or tea','Bread','Rice'], correct:1, explanation:'Ertalab odatda suv yoki choy ichiladi.' },
            { type:'grammar', question:'I ___ two brothers.', options:['have','has','am','is'], correct:0, explanation:'"Have" — I bilan ishlatiladi.' },
            { type:'vocabulary', question:'What color is a banana?', options:['Red','Blue','Yellow','Green'], correct:2, explanation:'Banan sariq rangda — "yellow".' },
            { type:'grammar', question:'He ___ not my friend.', options:['am','is','are','be'], correct:1, explanation:'"Is" — he/she/it bilan inkor shakli.' },
            { type:'vocabulary', question:'How many letters are in "CAT"?', options:['1','2','3','4'], correct:2, explanation:'"CAT" so\'zida 3 ta harf bor.' },
            { type:'grammar', question:'We ___ students.', options:['am','is','are','be'], correct:2, explanation:'"Are" — we/you/they bilan ishlatiladi.' },
            { type:'vocabulary', question:'What is the opposite of "yes"?', options:['No','Go','Do','So'], correct:0, explanation:'"Yes"ning antonimi "no".' },
            { type:'grammar', question:'___ your name Anna?', options:['Am','Is','Are','Be'], correct:1, explanation:'"Is" — your name bilan savol shaklida.' },
            { type:'vocabulary', question:'Which number comes after 9?', options:['8','10','11','7'], correct:1, explanation:'9 dan keyin 10 keladi — "ten".' },
            { type:'grammar', question:'The children ___ happy.', options:['am','is','are','be'], correct:2, explanation:'"Are" — children (ko\'plik) bilan.' },
            { type:'vocabulary', question:'What do you use to write?', options:['Spoon','Pen','Key','Cup'], correct:1, explanation:'Yozish uchun qalam ("pen") ishlatiladi.' },
            { type:'grammar', question:'I ___ at school today.', options:['am not','is not','are not','not am'], correct:0, explanation:'"Am not" — I bilan inkor shakli.' },
            { type:'vocabulary', question:'What room do you sleep in?', options:['Kitchen','Bathroom','Bedroom','Office'], correct:2, explanation:'Yotish uchun "bedroom" xonasi.' },
            { type:'grammar', question:'___ he your teacher?', options:['Am','Is','Are','Do'], correct:1, explanation:'"Is" — he/she/it bilan savol shakli.' },
            { type:'vocabulary', question:'What do you wear on your feet?', options:['Hat','Gloves','Shoes','Scarf'], correct:2, explanation:'Oyoqqa "shoes" (poyabzal) kiyiladi.' }
        ],
        A2: [
            { type:'grammar', question:'Yesterday I ___ to the market.', options:['go','goes','went','going'], correct:2, explanation:'"Went" — "go" fe\'lining o\'tgan zamoni (past tense).' },
            { type:'vocabulary', question:'What do you call your mother\'s sister?', options:['Cousin','Niece','Aunt','Sister'], correct:2, explanation:'Onangizning singlisi/opasi — "aunt" (xola/amaki).' },
            { type:'grammar', question:'She ___ TV every evening.', options:['watch','watches','watched','watching'], correct:1, explanation:'"Watches" — 3-shaxs birlik uchun "-es" qo\'shiladi.' },
            { type:'vocabulary', question:'Where do you buy medicine?', options:['Bakery','Pharmacy','Library','Gym'], correct:1, explanation:'Dori "pharmacy" (dorixona)dan sotib olinadi.' },
            { type:'grammar', question:'We ___ dinner at 7 o\'clock.', options:['eats','eating','eat','ate'], correct:2, explanation:'"Eat" — we bilan present simple shakli.' },
            { type:'vocabulary', question:'The opposite of "expensive" is:', options:['cheap','big','new','old'], correct:0, explanation:'"Cheap" — "expensive"ning antonimi (arzon).' },
            { type:'grammar', question:'___ there a bank near here?', options:['Are','Is','Am','Be'], correct:1, explanation:'"Is there" — bitta narsa bormi? deb so\'rash.' },
            { type:'vocabulary', question:'What do you do at a restaurant?', options:['Sleep','Eat','Study','Exercise'], correct:1, explanation:'Restoranda ovqat yeyiladi — "eat".' },
            { type:'grammar', question:'I ___ like coffee. I prefer tea.', options:['do','does','don\'t','doesn\'t'], correct:2, explanation:'"Don\'t like" — inkor shakli men (I) uchun.' },
            { type:'vocabulary', question:'Which season comes after summer?', options:['Spring','Winter','Autumn','Summer'], correct:2, explanation:'Yozdan keyin kuz keladi — "Autumn".' },
            { type:'grammar', question:'She ___ to work by bus every day.', options:['go','goes','went','going'], correct:1, explanation:'"Goes" — 3-shaxs birlik, present simple.' },
            { type:'vocabulary', question:'What do you use to cut vegetables?', options:['Fork','Spoon','Knife','Plate'], correct:2, explanation:'Sabzavotlarni "knife" (pichoq) bilan kesiladi.' },
            { type:'grammar', question:'They ___ playing football right now.', options:['is','am','are','be'], correct:2, explanation:'"Are playing" — they bilan present continuous.' },
            { type:'vocabulary', question:'Where do you buy books?', options:['Pharmacy','Bookshop','Bakery','Hospital'], correct:1, explanation:'Kitoblar "bookshop" (kitob do\'koni)dan sotib olinadi.' },
            { type:'grammar', question:'I ___ never eaten sushi.', options:['have','has','had','am'], correct:0, explanation:'"Have never eaten" — present perfect: I bilan "have".' },
            { type:'vocabulary', question:'What does "hungry" mean?', options:['Tired','Thirsty','Need to eat','Happy'], correct:2, explanation:'"Hungry" — ovqat yeгisi kelayotgan, ош yeyishni istamoq.' },
            { type:'grammar', question:'Can you ___ Spanish?', options:['speak','speaks','speaking','spoken'], correct:0, explanation:'"Can + infinitive": "speak" — modal fe\'ldan keyin.' },
            { type:'vocabulary', question:'What is a "dentist"?', options:['A doctor for teeth','A teacher','A police officer','A chef'], correct:0, explanation:'"Dentist" — tish shifokori.' },
            { type:'grammar', question:'How long ___ you been waiting?', options:['have','has','had','are'], correct:0, explanation:'"Have you been" — present perfect continuous, you bilan "have".' },
            { type:'vocabulary', question:'The opposite of "early" is:', options:['soon','late','fast','first'], correct:1, explanation:'"Late" — "early"ning antonimi (kech).' },
            { type:'grammar', question:'She told me that she ___ busy.', options:['is','was','be','were'], correct:1, explanation:'"Was" — reported speech: "is" → "was".' },
            { type:'vocabulary', question:'Which of these is a fruit?', options:['Carrot','Tomato','Mango','Potato'], correct:2, explanation:'"Mango" — meva.' },
            { type:'grammar', question:'___ do you usually wake up?', options:['What time','Where','Who','Which'], correct:0, explanation:'"What time" — vaqtni so\'rash uchun.' },
            { type:'vocabulary', question:'What does "nervous" mean?', options:['Relaxed','Excited','Worried and anxious','Angry'], correct:2, explanation:'"Nervous" — xavotirli, tashvishli.' },
            { type:'grammar', question:'I ___ watching TV when you called.', options:['was','is','were','am'], correct:0, explanation:'"Was watching" — past continuous: I bilan "was".' },
            { type:'vocabulary', question:'What do you say when you receive a gift?', options:['Sorry','Please','Thank you','Excuse me'], correct:2, explanation:'Sovg\'a olganda "thank you" (rahmat) deyiladi.' },
            { type:'grammar', question:'We need ___ go now.', options:['to','for','of','at'], correct:0, explanation:'"Need to + infinitive" — kerak bo\'lmoq.' },
            { type:'vocabulary', question:'What is the opposite of "clean"?', options:['old','small','dirty','dark'], correct:2, explanation:'"Dirty" — "clean"ning antonimi (iflос).' }
        ],
        B1: [
            { type:'grammar', question:'I ___ never been to Japan.', options:['have','has','had','am'], correct:0, explanation:'"Have never been" — present perfect, tajriba ifodalaydi.' },
            { type:'vocabulary', question:'What does "exhausted" mean?', options:['Very happy','Very tired','Very hungry','Very angry'], correct:1, explanation:'"Exhausted" — juda charchagan, holdan toygan.' },
            { type:'grammar', question:'She ___ working here for 5 years.', options:['is','has been','was','had'], correct:1, explanation:'"Has been working" — present perfect continuous, davom etayotgan harakatni bildiradi.' },
            { type:'vocabulary', question:'Choose the correct word: "The government ___ a new law."', options:['passed','past','pass','passing'], correct:0, explanation:'"Passed a law" — qonun qabul qilmoq iborasi.' },
            { type:'grammar', question:'If it rains tomorrow, we ___ stay home.', options:['will','would','should','must'], correct:0, explanation:'"Will" — real shart: if + present → will + infinitive.' },
            { type:'vocabulary', question:'What does "approximately" mean?', options:['Exactly','Nearly','Never','Always'], correct:1, explanation:'"Approximately" — taxminan, yaqin miqdorda.' },
            { type:'grammar', question:'The meeting ___ cancelled due to illness.', options:['was','is','were','had'], correct:0, explanation:'"Was cancelled" — past passive voice (o\'tgan zamon nisbiy).' },
            { type:'vocabulary', question:'She is very ___ — she always sees the positive side.', options:['pessimistic','optimistic','realistic','critical'], correct:1, explanation:'"Optimistic" — har doim yaxshi tomoni ko\'radigan odam.' },
            { type:'grammar', question:'He asked me where I ___ from.', options:['am','was','were','come'], correct:1, explanation:'Indirect speech: present → past: "am" → "was".' },
            { type:'vocabulary', question:'What does "to postpone" mean?', options:['To cancel','To delay','To start','To finish'], correct:1, explanation:'"Postpone" — keyinga qoldirmoq, kechiktirmoq.' },
            { type:'grammar', question:'By the time she arrived, we ___ dinner.', options:['finished','had finished','have finished','finish'], correct:1, explanation:'"Had finished" — past perfect, undan oldin tugallangan harakat.' },
            { type:'vocabulary', question:'What does "generous" mean?', options:['Selfish','Giving and kind','Angry','Lazy'], correct:1, explanation:'"Generous" — saxiy, baxshanda.' },
            { type:'grammar', question:'She ___ speak French since she was 5.', options:['can','could','has been able to','is able'], correct:2, explanation:'"Has been able to" — present perfect: o\'tmishdan hozirga uzluksiz.' },
            { type:'vocabulary', question:'What does "to commute" mean?', options:['To travel to work regularly','To communicate','To compute','To complete'], correct:0, explanation:'"Commute" — muntazam ravishda ishga qatnash.' },
            { type:'grammar', question:'I wish I ___ more money.', options:['have','had','will have','would have'], correct:1, explanation:'"Wish + past simple" — hozirgi arzuga nisbatan.' },
            { type:'vocabulary', question:'What does "reliable" mean?', options:['Dangerous','Dependable','Slow','Expensive'], correct:1, explanation:'"Reliable" — ishonchli, tayanish mumkin bo\'lgan.' },
            { type:'grammar', question:'The house ___ built in 1990.', options:['was','is','were','be'], correct:0, explanation:'"Was built" — past passive voice.' },
            { type:'vocabulary', question:'"Curious" means someone who:', options:['Is bored','Wants to know things','Is afraid','Is happy'], correct:1, explanation:'"Curious" — bilishga qiziquvchan, qiziquvchan.' },
            { type:'grammar', question:'She suggested ___ a new approach.', options:['try','trying','to try','tried'], correct:1, explanation:'"Suggest + -ing": "trying" — suggest fe\'lidan keyin gerund.' },
            { type:'vocabulary', question:'What does "considerable" mean?', options:['Small','Quite large','Beautiful','Important'], correct:1, explanation:'"Considerable" — sezilarli, ancha katta/muhim.' },
            { type:'grammar', question:'I\'d rather ___ at home than go out.', options:['stay','staying','to stay','stayed'], correct:0, explanation:'"Would rather + infinitive" — afzal ko\'rmoq.' },
            { type:'vocabulary', question:'What does "to negotiate" mean?', options:['To argue','To discuss to reach agreement','To refuse','To accept immediately'], correct:1, explanation:'"Negotiate" — kelishuvga erishish uchun muzokarа qilmoq.' },
            { type:'grammar', question:'Having ___ the report, she sent it to her boss.', options:['finished','finish','finishing','been finished'], correct:0, explanation:'"Having + past participle" — perfect participle clause.' },
            { type:'vocabulary', question:'What does "ambition" mean?', options:['Fear','A strong desire to succeed','Laziness','Kindness'], correct:1, explanation:'"Ambition" — maqsad, g\'ayrat, yetishish istagi.' },
            { type:'grammar', question:'He\'s used to ___ early.', options:['wake','waking','wakes','wake up'], correct:1, explanation:'"Be used to + -ing" — odatlanganlik.' },
            { type:'vocabulary', question:'What does "fluent" mean when talking about language?', options:['Speaking very fast','Speaking with difficulty','Speaking easily and well','Speaking in many languages'], correct:2, explanation:'"Fluent" — til ravon gapirish.' },
            { type:'grammar', question:'She ___ have left already — her coat is gone.', options:['must','can','should','would'], correct:0, explanation:'"Must have" — o\'tmishdagi xulosa, ehtimol (deduction).' },
            { type:'vocabulary', question:'What does "eventually" mean?', options:['Never','Immediately','In the end','Sometimes'], correct:2, explanation:'"Eventually" — oxir-oqibat, pirovardida.' }
        ],
        B2: [
            { type:'grammar', question:'Had she studied harder, she ___ passed the exam.', options:['would have','will have','would','had'], correct:0, explanation:'"Would have passed" — 3rd conditional (o\'tmishdagi shart).' },
            { type:'vocabulary', question:'What does "ambiguous" mean?', options:['Very clear','Having two meanings','Impossible','Incorrect'], correct:1, explanation:'"Ambiguous" — ikki xil ma\'no kasb etishi mumkin bo\'lgan.' },
            { type:'grammar', question:'The report ___ be submitted by Friday.', options:['must','should','ought','can'], correct:0, explanation:'"Must" — majburiy, qat\'iy talab.' },
            { type:'vocabulary', question:'She made a ___ decision without thinking.', options:['hasty','haste','hastily','hastened'], correct:0, explanation:'"Hasty decision" — shoshilib qabul qilingan qaror. Sifat kerak.' },
            { type:'grammar', question:'Not only ___ he rude, but he also lied.', options:['was','he was','is','were'], correct:0, explanation:'"Not only was he" — inversion (inversiya) "not only" dan keyin.' },
            { type:'vocabulary', question:'"Inevitable" means:', options:['Possible to avoid','Certain to happen','Difficult to understand','Easy to change'], correct:1, explanation:'"Inevitable" — oldini olish mumkin bo\'lmagan, muqarrar.' },
            { type:'grammar', question:'The findings suggest that the theory ___ correct.', options:['may be','maybe','might','could be perhaps'], correct:0, explanation:'"May be" (ikki so\'z) — ehtimollik ifodalaydi. "Maybe" esa ravish.' },
            { type:'vocabulary', question:'What does "to jeopardize" mean?', options:['To improve','To protect','To risk damaging','To analyze'], correct:2, explanation:'"Jeopardize" — xavf ostiga qo\'ymoq, xavfga duchor qilmoq.' },
            { type:'grammar', question:'It was ___ hot that we couldn\'t work.', options:['so','such','too','very'], correct:0, explanation:'"So + adjective + that" — shunchalik...ki tuzilmasi.' },
            { type:'vocabulary', question:'"Meticulous" describes someone who:', options:['Works very fast','Pays great attention to detail','Avoids responsibility','Speaks very loudly'], correct:1, explanation:'"Meticulous" — juda diqqatli, puxta ishlaydigan.' },
            { type:'grammar', question:'No sooner ___ he left than the argument started.', options:['had','has','was','did'], correct:0, explanation:'"No sooner had" — inversion bilan past perfect.' },
            { type:'vocabulary', question:'What does "to scrutinize" mean?', options:['To ignore','To examine carefully','To approve quickly','To create'], correct:1, explanation:'"Scrutinize" — diqqat bilan tekshirmoq, sinchiklab ko\'rmoq.' },
            { type:'grammar', question:'She ___ have been more careful.', options:['ought to','ought','should have','must'], correct:2, explanation:'"Should have" — o\'tmishdagi mas\'uliyat/ta\'na.' },
            { type:'vocabulary', question:'What does "pragmatic" mean?', options:['Theoretical','Idealistic','Practical and realistic','Emotional'], correct:2, explanation:'"Pragmatic" — amaliy, realchilik tamoyiliga asoslangan.' },
            { type:'grammar', question:'The new policy, ___ was announced yesterday, will take effect next month.', options:['which','that','what','who'], correct:0, explanation:'"Which" — non-defining relative clause da verguldan keyin.' },
            { type:'vocabulary', question:'What does "to facilitate" mean?', options:['To block','To make something easier','To destroy','To delay'], correct:1, explanation:'"Facilitate" — osonlashtirmoq, yo\'l ochmoq.' },
            { type:'grammar', question:'___ I been told earlier, I could have helped.', options:['Had','If','Was','Should'], correct:0, explanation:'"Had I been told" — inversion bilan 3rd conditional.' },
            { type:'vocabulary', question:'What does "contentious" mean?', options:['Peaceful','Causing disagreement','Agreed upon','Clear and simple'], correct:1, explanation:'"Contentious" — bahsli, tortishuvli, kelishmovchilik keltirib chiqaradigan.' },
            { type:'grammar', question:'She acts as though she ___ everything.', options:['knows','knew','had known','know'], correct:1, explanation:'"As though + past subjunctive" — haqiqatga zid taqqoslash.' },
            { type:'vocabulary', question:'What does "to corroborate" mean?', options:['To deny','To support with evidence','To exaggerate','To confuse'], correct:1, explanation:'"Corroborate" — dalil bilan tasdiqlash.' },
            { type:'grammar', question:'The report ___ as soon as possible.', options:['should be submitted','should submit','must submitting','ought submit'], correct:0, explanation:'"Should be submitted" — passive voice bilan majburiyat.' },
            { type:'vocabulary', question:'What does "elusive" mean?', options:['Very common','Easy to find','Hard to catch or define','Obvious'], correct:2, explanation:'"Elusive" — qo\'lga tushirish qiyin, noaniq, tushunib bo\'lmas.' },
            { type:'grammar', question:'It is high time we ___ a decision.', options:['make','made','have made','will make'], correct:1, explanation:'"It is high time + past subjunctive" — endi qaror qilish vaqti keldi.' },
            { type:'vocabulary', question:'What does "detrimental" mean?', options:['Beneficial','Harmful','Neutral','Temporary'], correct:1, explanation:'"Detrimental" — zararli, salbiy ta\'sir ko\'rsatadigan.' },
            { type:'grammar', question:'___ being tired, she continued to work.', options:['Despite','Although','Even','In spite'], correct:0, explanation:'"Despite + -ing" — qaramay, shunga qaramay.' },
            { type:'vocabulary', question:'What does "unprecedented" mean?', options:['Very common','Having happened before','Never happened before','Expected'], correct:2, explanation:'"Unprecedented" — misli ko\'rilmagan, bundan avval bo\'lmagan.' },
            { type:'grammar', question:'He denied ___ the money.', options:['to steal','stealing','steal','have stolen'], correct:1, explanation:'"Deny + -ing" — inkor qilmoq + gerund.' },
            { type:'vocabulary', question:'What does "coherent" mean?', options:['Confusing','Logical and clear','Complicated','Incomplete'], correct:1, explanation:'"Coherent" — mantiqiy izchil, tushunарli.' }
        ],
        C1: [
            { type:'grammar', question:'___ he known the consequences, he would never have agreed.', options:['Had','If','Was','Should'], correct:0, explanation:'"Had he known" — inversion bilan 3rd conditional (rasmiy uslub).' },
            { type:'vocabulary', question:'The politician\'s speech was full of ___—saying much but meaning little.', options:['rhetoric','sincerity','clarity','precision'], correct:0, explanation:'"Rhetoric" — ko\'pincha bo\'sh, ta\'sirchan nutq; mohiyatsiz so\'zlar.' },
            { type:'grammar', question:'The results, ___ were unexpected, changed the course of research.', options:['which','that','what','who'], correct:0, explanation:'"Which" — non-defining relative clause da verguldan keyin ishlatiladi.' },
            { type:'vocabulary', question:'"Ephemeral" means:', options:['Permanent','Long-lasting','Short-lived','Historical'], correct:2, explanation:'"Ephemeral" — o\'tkinchi, qisqa muddatli, tez o\'tib ketadigan.' },
            { type:'grammar', question:'No sooner ___ he arrived than the meeting started.', options:['had','has','did','was'], correct:0, explanation:'"No sooner had he" — inversion bilan o\'tgan zamon.' },
            { type:'vocabulary', question:'The company\'s approach is ___ — they actively create change rather than react to it.', options:['proactive','reactive','passive','regressive'], correct:0, explanation:'"Proactive" — muammolar yuzaga kelmasdan oldin harakat qiladigan.' },
            { type:'grammar', question:'It is imperative that every student ___ the guidelines.', options:['follows','follow','following','followed'], correct:1, explanation:'"Imperative that + subjunctive": "follow" (infinitive shakli, -s qo\'shilmaydi).' },
            { type:'vocabulary', question:'"Ubiquitous" means:', options:['Rare','Found everywhere','Ancient','Dangerous'], correct:1, explanation:'"Ubiquitous" — hamma joyda uchraydigan, keng tarqalgan.' },
            { type:'grammar', question:'The report, together with its appendices, ___ been reviewed.', options:['has','have','had','is'], correct:0, explanation:'"Together with" asosiy egani o\'zgartirmaydi: "report has".' },
            { type:'vocabulary', question:'To "corroborate" evidence means to:', options:['Destroy it','Confirm it','Ignore it','Question it'], correct:1, explanation:'"Corroborate" — tasdiqlash, dalil keltirish, qo\'llab-quvvatlash.' },
            { type:'grammar', question:'So complex ___ the problem that few could solve it.', options:['was','were','is','are'], correct:0, explanation:'"So + adjective + was" — inversion.' },
            { type:'vocabulary', question:'"Tenacious" means:', options:['Weak','Persistent and determined','Flexible','Indifferent'], correct:1, explanation:'"Tenacious" — qat\'iyatli, maqsadida turib oladigan.' },
            { type:'grammar', question:'She is known to ___ the first female director.', options:['have been','be','being','been'], correct:0, explanation:'"Known to have been" — past infinitive bilan.' },
            { type:'vocabulary', question:'What does "to mitigate" mean?', options:['To worsen','To reduce the severity','To ignore','To cause'], correct:1, explanation:'"Mitigate" — yumshatmoq, kamayтirmoq.' },
            { type:'grammar', question:'Scarcely ___ he spoken when the news broke.', options:['had','has','was','did'], correct:0, explanation:'"Scarcely had" — inversion bilan past perfect.' },
            { type:'vocabulary', question:'"Inexorable" means:', options:['Flexible','Stoppable','Impossible to stop or change','Pleasant'], correct:2, explanation:'"Inexorable" — to\'xtatib bo\'lmas, muqarrar.' },
            { type:'grammar', question:'It is crucial that the data ___ before analysis.', options:['be verified','is verified','was verified','verify'], correct:0, explanation:'"Crucial that + subjunctive (bare infinitive)": "be verified".' },
            { type:'vocabulary', question:'What does "contentment" mean?', options:['Deep unhappiness','Satisfaction and peace','Excitement','Anger'], correct:1, explanation:'"Contentment" — qanoat, tinchlik, xotirjamlik.' },
            { type:'grammar', question:'Such ___ the impact that policy was reversed.', options:['was','is','were','had been'], correct:0, explanation:'"Such was the impact" — inversion, ta\'sirni ta\'kidlash.' },
            { type:'vocabulary', question:'What does "sanctimonious" mean?', options:['Genuinely moral','Pretending to be very moral','Rude','Kind'], correct:1, explanation:'"Sanctimonious" — o\'zini olim tutadigan, riyo bilan dindar ko\'rinuvchi.' },
            { type:'grammar', question:'The theory, ___ all along been contested, was finally disproven.', options:['having','which','that','who'], correct:0, explanation:'"Having been contested" — perfect participle clause.' },
            { type:'vocabulary', question:'What does "paradigm shift" mean?', options:['A small change','A fundamental change in thinking','A temporary trend','A political decision'], correct:1, explanation:'"Paradigm shift" — fikrlashdagi tub o\'zgarish.' },
            { type:'grammar', question:'Rarely ___ anyone questioned his authority.', options:['had','has','have','is'], correct:0, explanation:'"Rarely had" — inversion bilan past perfect.' },
            { type:'vocabulary', question:'What does "nuanced" mean?', options:['Simple','Showing fine distinctions','Obvious','Exaggerated'], correct:1, explanation:'"Nuanced" — nozik farqlarni ko\'rsatadigan, ko\'p qirrali.' },
            { type:'grammar', question:'Only by working together ___ we achieve lasting results.', options:['can','are','do','will'], correct:0, explanation:'"Only by + -ing ... can" — inversion bilan zaruratni ta\'kidlash.' },
            { type:'vocabulary', question:'What does "eloquent" mean?', options:['Silent','Speaking very well','Speaking rudely','Speaking quickly'], correct:1, explanation:'"Eloquent" — notiqlik san\'atiga ega, ta\'sirchan nutq aytuvchi.' }
        ],
        C2: [
            { type:'grammar', question:'"___ for the timely intervention, the situation would have deteriorated irreparably."', options:['Were it not','If it was not','Had it not','Should it not'], correct:0, explanation:'"Were it not for" — rasmiy, murakkab inversiya bilan shart.' },
            { type:'vocabulary', question:'"Sycophantic" behaviour describes someone who:', options:['Is genuinely honest','Flatters to gain favour','Criticizes harshly','Acts independently'], correct:1, explanation:'"Sycophantic" — yoqimli bo\'lish uchun bo\'rttirib maqtaydigan (yoloqchi).' },
            { type:'grammar', question:'The extent to ___ this policy will succeed remains uncertain.', options:['which','what','whom','that'], correct:0, explanation:'"The extent to which" — grammatik idiomatic tuzilma.' },
            { type:'vocabulary', question:'"Perfidious" means:', options:['Loyal','Treacherous','Courageous','Generous'], correct:1, explanation:'"Perfidious" — xoin, ishonchsiz, sotqin.' },
            { type:'grammar', question:'Rarely ___ such intellectual rigor been applied to the problem.', options:['has','have','had','is'], correct:0, explanation:'"Rarely has" — inversion bilan present perfect.' },
            { type:'vocabulary', question:'A "perspicacious" analyst is one who:', options:['Lacks insight','Has keen insight','Avoids conclusions','Relies on luck'], correct:1, explanation:'"Perspicacious" — keskin aql-zakovat bilan chuqur tushunuvchi.' },
            { type:'grammar', question:'The nuances of the text are such ___ even native speakers struggle.', options:['that','as','which','what'], correct:0, explanation:'"Such...that" — shunchalik...ki tuzilmasi.' },
            { type:'vocabulary', question:'"Garrulous" people tend to:', options:['Stay silent','Talk excessively','Listen carefully','Think deeply'], correct:1, explanation:'"Garrulous" — ortiqcha va keraksiz ko\'p gapiradigan.' },
            { type:'grammar', question:'___ the accusations be proven, the minister would resign immediately.', options:['Should','Would','Had','Were'], correct:0, explanation:'"Should + subject + infinitive" — rasmiy shart (ehtimoliy).' },
            { type:'vocabulary', question:'"Laconic" communication is characterized by:', options:['Verbosity','Brevity','Ambiguity','Repetition'], correct:1, explanation:'"Laconic" — qisqa va lo\'nda; kam so\'z bilan ko\'p ma\'no.' },
            { type:'grammar', question:'Not until the report was published ___ the truth emerge.', options:['did','had','was','does'], correct:0, explanation:'"Not until ... did" — inversion bilan o\'tgan zamoni.' },
            { type:'vocabulary', question:'"Solipsistic" thinking involves:', options:['Considering others\' views','Only believing in one\'s own existence','Logical reasoning','Scientific analysis'], correct:1, explanation:'"Solipsistic" — faqat o\'z mavjudligiga ishonish.' },
            { type:'grammar', question:'The legislation, ___ effect it may have, must be scrutinized.', options:['whatever','however','whoever','whichever'], correct:0, explanation:'"Whatever effect" — nima ta\'sir bo\'lishidan qat\'iy nazar.' },
            { type:'vocabulary', question:'"Obfuscate" means:', options:['To clarify','To make unclear and confusing','To simplify','To verify'], correct:1, explanation:'"Obfuscate" — chalkashtirib yubormoq, xiralashtirmoq.' },
            { type:'grammar', question:'It defies belief that such ___ measure could have been adopted.', options:['an ill-conceived','a ill-conceived','ill-conceived','the ill-conceived'], correct:0, explanation:'"Such + an + adjective + noun" — birlikda to\'g\'ri article ishlatish.' },
            { type:'vocabulary', question:'"Mendacious" means:', options:['Truthful','Dishonest and lying','Generous','Careful'], correct:1, explanation:'"Mendacious" — yolg\'onchi, aldamchi.' },
            { type:'grammar', question:'Be that ___ it may, the consequences are severe.', options:['as','what','how','so'], correct:0, explanation:'"Be that as it may" — shunday bo\'lsa ham, arxaik ibora.' },
            { type:'vocabulary', question:'"Recondite" knowledge is:', options:['Common knowledge','Little-known and obscure','Practical','Modern'], correct:1, explanation:'"Recondite" — kam bilingan, chuqur va noyob bilim.' },
            { type:'grammar', question:'Never before ___ such a challenge been faced.', options:['has','have','had','was'], correct:0, explanation:'"Never before has" — inversion bilan present perfect.' },
            { type:'vocabulary', question:'"Tautology" in logic means:', options:['A contradiction','A statement always true by definition','A hypothesis','A paradox'], correct:1, explanation:'"Tautology" — mantiqan har doim to\'g\'ri bo\'lgan ibora.' },
            { type:'grammar', question:'The extent ___ which the plan succeeds depends on commitment.', options:['to','of','at','for'], correct:0, explanation:'"The extent to which" — qancha darajada.' },
            { type:'vocabulary', question:'"Specious" reasoning is:', options:['Valid','Superficially correct but actually false','Deeply logical','Impossible to understand'], correct:1, explanation:'"Specious" — sirtdan to\'g\'ridek ko\'rinsa ham aslida noto\'g\'ri.' },
            { type:'grammar', question:'Come ___ may, we will not abandon our principles.', options:['what','how','who','which'], correct:0, explanation:'"Come what may" — nima bo\'lmasin, arxaik ibora.' },
            { type:'vocabulary', question:'"Pellucid" prose is:', options:['Obscure and unclear','Limpid and crystal clear','Technical and complex','Emotional'], correct:1, explanation:'"Pellucid" — tiniqqina tushunарli, ravon va aniq yozilgan.' },
            { type:'grammar', question:'Were the hypothesis to be confirmed, it ___ revolutionize the field.', options:['would','will','might','could'], correct:0, explanation:'"Were...to be + would" — rasmiy shart bayonot (formal conditional).' },
            { type:'vocabulary', question:'"Apocryphal" stories are:', options:['Well-documented','Of doubtful authenticity','Historically verified','Officially recognized'], correct:1, explanation:'"Apocryphal" — shubhali manbali, ehtimol to\'qilgan.' },
            { type:'grammar', question:'Little ___ she know that her work would change history.', options:['did','had','was','has'], correct:0, explanation:'"Little did she know" — inversion bilan past tense.' },
            { type:'vocabulary', question:'"Ineffable" describes something:', options:['Easy to explain','Too great to be expressed in words','Insignificant','Common'], correct:1, explanation:'"Ineffable" — so\'z bilan ifodalab bo\'lmaydigan darajada.' }
        ]
    },

    // RUS TILI (РУССКИЙ)
    ru: {
        A1: [
            { type:'grammar', question:'Это ___ кошка.', options:['мой','моя','моё','мои'], correct:1, explanation:'"Моя" — "кошка" so\'zi ayol jins (женский род).' },
            { type:'vocabulary', question:'Как по-русски "apple"?', options:['груша','апельсин','яблоко','банан'], correct:2, explanation:'"Apple" ruscha — "яблоко".' },
            { type:'grammar', question:'Я ___ студент.', options:['есть','являюсь','—','быть'], correct:2, explanation:'Ruscha hozirgi zamonda "to be" fe\'li tushiriladi: "Я студент".' },
            { type:'vocabulary', question:'Какой цвет у снега?', options:['красный','синий','белый','чёрный'], correct:2, explanation:'Qor oq rangda — "белый".' },
            { type:'grammar', question:'___ тебя зовут?', options:['Что','Как','Где','Кто'], correct:1, explanation:'"Как тебя зовут?" — Ism so\'rash.' },
            { type:'vocabulary', question:'Сколько месяцев в году?', options:['10','11','12','13'], correct:2, explanation:'Yilda 12 oy bor.' },
            { type:'grammar', question:'Она ___ в школе.', options:['есть','работает','работает','работаю'], correct:1, explanation:'"Работает" — u (она) bilan 3-shaxs birlik.' },
            { type:'vocabulary', question:'Что делают утром?', options:['Спят','Завтракают','Ужинают','Обедают'], correct:1, explanation:'Ertalab nonushta qilinadi — "завтракают".' },
            { type:'grammar', question:'Это мой ___.', options:['брат','сестра','мама','бабушка'], correct:0, explanation:'"Мой" — erkak jins bilan ishlatiladi; "брат" — erkak.' },
            { type:'vocabulary', question:'Как сказать "goodbye"?', options:['Привет','Спасибо','До свидания','Пожалуйста'], correct:2, explanation:'"До свидания" — xayrlashish so\'zi.' },
            { type:'grammar', question:'___ тебя зовут?', options:['Что','Как','Где','Кто'], correct:1, explanation:'"Как тебя зовут?" — ism so\'rash.' },
            { type:'vocabulary', question:'Какого цвета трава?', options:['Синего','Красного','Зелёного','Жёлтого'], correct:2, explanation:'O\'t yashil rangda — "зелёного".' },
            { type:'grammar', question:'Мы ___ студенты.', options:['есть','являемся','—','быть'], correct:2, explanation:'Hozirgi zamonda "to be" tushiriladi.' },
            { type:'vocabulary', question:'Сколько дней в неделе?', options:['5','6','7','8'], correct:2, explanation:'Haftada 7 kun.' },
            { type:'grammar', question:'Это ___ книга.', options:['мой','моя','моё','мои'], correct:1, explanation:'"Книга" — ayol jins (женский род), shuning uchun "моя".' },
            { type:'vocabulary', question:'Что значит "house" по-русски?', options:['Школа','Дом','Машина','Стол'], correct:1, explanation:'"House" ruscha — "дом".' },
            { type:'grammar', question:'Они ___ из России.', options:['из','из-за','от','у'], correct:0, explanation:'"Из + родительный падеж" — kelib chiqishni bildiradi.' },
            { type:'vocabulary', question:'Сколько пальцев на одной руке?', options:['4','5','6','3'], correct:1, explanation:'Bir qo\'lda 5 ta barmoq bor.' },
            { type:'grammar', question:'Это ___ стол.', options:['мой','моя','моё','мои'], correct:0, explanation:'"Стол" — erkak jins (мужской род), shuning uchun "мой".' },
            { type:'vocabulary', question:'Как называется столица России?', options:['Санкт-Петербург','Москва','Новосибирск','Казань'], correct:1, explanation:'Россиянинг poytaxti — Москва.' },
            { type:'grammar', question:'Где ___ ты?', options:['ты','нет','живёшь','работать'], correct:2, explanation:'"Где ты живёшь?" — qaerda yashaysan?' },
            { type:'vocabulary', question:'Что значит "water" по-русски?', options:['Сок','Вода','Молоко','Чай'], correct:1, explanation:'"Water" ruscha — "вода".' },
            { type:'grammar', question:'Моя мама ___ учитель.', options:['есть','является','—','быть'], correct:2, explanation:'Hozirgi zamonda "to be" tushiriladi.' },
            { type:'vocabulary', question:'Что делают вечером?', options:['Завтракают','Обедают','Ужинают','Спят'], correct:2, explanation:'Kechqurun kechki ovqat — "ужинают".' },
            { type:'grammar', question:'___ тебя есть ручка?', options:['Как','У','Где','Что'], correct:1, explanation:'"У тебя есть" — senda bor. Владение конструкцияси.' },
            { type:'vocabulary', question:'Что такое "кошка"?', options:['Собака','Кошка','Птица','Рыба'], correct:1, explanation:'"Кошка" — mushuk.' },
            { type:'grammar', question:'Он ___ студент или работает?', options:['—','есть','является','был'], correct:0, explanation:'Nominativ predikatlarda "to be" tushiriladi.' },
            { type:'vocabulary', question:'Что противоположно слову "большой"?', options:['Высокий','Маленький','Толстый','Длинный'], correct:1, explanation:'"Маленький" — "большой"нинг антоними.' }
        ],
        A2: [
            { type:'grammar', question:'Вчера я ___ в кино.', options:['иду','шёл','пойду','идёт'], correct:1, explanation:'"Шёл" — erkak kishining o\'tgan zamondagi harakati.' },
            { type:'vocabulary', question:'Что находится в аптеке?', options:['Хлеб','Лекарства','Книги','Одежда'], correct:1, explanation:'Dorixonada dori-darmon ("лекарства") bo\'ladi.' },
            { type:'grammar', question:'Она ___ читает книгу сейчас.', options:['всегда','сейчас','вчера','завтра'], correct:1, explanation:'"Сейчас" — hozir degan ma\'noda.' },
            { type:'vocabulary', question:'Антоним слова "холодный":', options:['тёплый','мокрый','большой','новый'], correct:0, explanation:'"Тёплый/горячий" — "холодный"ning antonimi.' },
            { type:'grammar', question:'Мне ___ лет.', options:['двадцать','двадцатый','двадцать один','двадцатая'], correct:0, explanation:'Yosh bildirish: "мне двадцать лет".' },
            { type:'vocabulary', question:'Где можно купить продукты?', options:['В библиотеке','В больнице','В магазине','В школе'], correct:2, explanation:'Oziq-ovqat "в магазине" (do\'konda) sotib olinadi.' },
            { type:'grammar', question:'Я не люблю ___ кофе.', options:['пить','пьёт','пьёшь','пьём'], correct:0, explanation:'"Не люблю + infinitive": "пить" — ichmoq.' },
            { type:'vocabulary', question:'Какое время года после зимы?', options:['Лето','Осень','Весна','Зима'], correct:2, explanation:'Qishdan keyin bahor keladi — "весна".' },
            { type:'grammar', question:'___ у тебя есть брат?', options:['Что','Где','Есть ли','Когда'], correct:2, explanation:'"Есть ли у тебя" — bor-yo\'qligini so\'rash.' },
            { type:'vocabulary', question:'Что значит "уставший"?', options:['Счастливый','Злой','Голодный','Утомлённый'], correct:3, explanation:'"Уставший" — charchagan, holdan toygan.' },
            { type:'grammar', question:'Завтра я ___ в кино.', options:['иду','шёл','пойду','идёт'], correct:2, explanation:'"Пойду" — birinchi shaxs, kelasi zamon.' },
            { type:'vocabulary', question:'Что делают в библиотеке?', options:['Едят','Плавают','Читают книги','Танцуют'], correct:2, explanation:'Kutubxonada kitob o\'qiladi.' },
            { type:'grammar', question:'Мне нравится ___ музыку.', options:['слушать','слушает','слушаю','слушай'], correct:0, explanation:'"Нравится + infinitive": "слушать" — eshitmoq.' },
            { type:'vocabulary', question:'Что значит "быстрый"?', options:['Медленный','Тихий','Скорый','Большой'], correct:2, explanation:'"Быстрый" — tez, shiddatli.' },
            { type:'grammar', question:'Он написал письмо ___ другу.', options:['своего','свой','своему','своих'], correct:2, explanation:'"Другу" — dativ holat, "своему" bilan mos.' },
            { type:'vocabulary', question:'Какой инструмент используют для рисования?', options:['Нож','Карандаш','Ложка','Молоток'], correct:1, explanation:'Chizish uchun "карандаш" (qalam) ishlatiladi.' },
            { type:'grammar', question:'Сколько ___ стоит эта книга?', options:['—','рублей','раз','годов'], correct:1, explanation:'"Сколько рублей стоит?" — narxni so\'rash.' },
            { type:'vocabulary', question:'Что такое "осень"?', options:['Время года после зимы','Время года после лета','Время года после весны','Первое время года'], correct:1, explanation:'"Осень" — kuz, yozdan keyingi fasl.' },
            { type:'grammar', question:'Мы ___ в школе вчера.', options:['были','будем','есть','идём'], correct:0, explanation:'"Были" — ko\'plikning o\'tgan zamoni.' },
            { type:'vocabulary', question:'Что значит "красивый"?', options:['Некрасивый','Привлекательный','Грустный','Умный'], correct:1, explanation:'"Красивый" — chiroyli, jozibali.' },
            { type:'grammar', question:'Я хочу ___ чай.', options:['выпить','выпил','выпьет','пьёт'], correct:0, explanation:'"Хочу + infinitive": "выпить" — ichmoq.' },
            { type:'vocabulary', question:'Где можно плавать?', options:['В библиотеке','В бассейне','В кино','В магазине'], correct:1, explanation:'Suzish uchun "бассейн" (basseyn) bor.' },
            { type:'grammar', question:'У меня ___ болит голова.', options:['—','есть','нет','был'], correct:0, explanation:'"У меня болит голова" — boshim og\'riyapти.' },
            { type:'vocabulary', question:'Что значит "дорогой" (о цене)?', options:['Дешёвый','Бесплатный','Стоящий много денег','Новый'], correct:2, explanation:'"Дорогой" — ko\'p pul tushadigan, qimmat.' },
            { type:'grammar', question:'Они ___ в Москве два года назад.', options:['жили','живут','будут жить','жил'], correct:0, explanation:'"Жили" — ko\'plik, o\'tgan zamon.' },
            { type:'vocabulary', question:'Что делают в спортзале?', options:['Готовят еду','Занимаются спортом','Учатся','Спят'], correct:1, explanation:'Sport zalida sport bilan shug\'ullaniladi.' },
            { type:'grammar', question:'Эта задача ___ сложная.', options:['очень','хорошо','быстро','громко'], correct:0, explanation:'"Очень сложная" — juda qiyin. "Очень" sifatni kuchaytiradi.' },
            { type:'vocabulary', question:'Что значит "голодный"?', options:['Сытый','Хочет есть','Устал','Злой'], correct:1, explanation:'"Голодный" — ovqat yeyishni xohlaydi.' }
        ],
        B1: [
            { type:'grammar', question:'Я ___ здесь уже три года.', options:['живу','жил','буду жить','живёт'], correct:0, explanation:'"Живу" — hozir ham davom etayotgan holat; "уже" bilan present.' },
            { type:'vocabulary', question:'Что означает "откладывать на потом"?', options:['Делать сразу','Медлить','Торопиться','Забывать'], correct:1, explanation:'"Откладывать" — keyinga qoldirmoq, kechiktirmoq.' },
            { type:'grammar', question:'Если бы у меня было время, я ___ путешествовал.', options:['бы','буду','был','есть'], correct:0, explanation:'"Бы" — shart mayli (conditional) ko\'rsatkichi.' },
            { type:'vocabulary', question:'Слово "искренний" означает:', options:['Лживый','Честный и открытый','Скучный','Умный'], correct:1, explanation:'"Искренний" — samimiy, ochiq ko\'ngil.' },
            { type:'grammar', question:'Книга, ___ я читаю, очень интересна.', options:['которую','который','которого','которой'], correct:0, explanation:'"Которую" — "книга" ayol jins, to\'ldiruvchi holat (Accusative).' },
            { type:'vocabulary', question:'Что значит "преодолевать трудности"?', options:['Создавать проблемы','Справляться с проблемами','Игнорировать','Бежать'], correct:1, explanation:'"Преодолевать" — qiyinchiliklarni yengib o\'tmoq.' },
            { type:'grammar', question:'Мне ___ пойти к врачу.', options:['надо','нужна','нужен','нужные'], correct:0, explanation:'"Надо" — kerak, lozim (безличное).' },
            { type:'vocabulary', question:'Синоним слова "огорчённый":', options:['Радостный','Расстроенный','Спокойный','Гордый'], correct:1, explanation:'"Расстроенный" — xafa bo\'lgan, ko\'ngli buzilgan.' },
            { type:'grammar', question:'Он попросил меня, чтобы я ___ ему.', options:['помог','помогу','помогаю','помогал бы'], correct:0, explanation:'"Чтобы + past tense": косвенная речь — "помог".' },
            { type:'vocabulary', question:'"Добросовестный" работник:', options:['Ленивый','Безответственный','Честный и старательный','Грубый'], correct:2, explanation:'"Добросовестный" — vijdonli, mehnatsevar, mas\'uliyatli.' },
            { type:'grammar', question:'Несмотря на усталость, он ___ продолжал работать.', options:['всё равно','никогда','иногда','редко'], correct:0, explanation:'"Всё равно" — baribir, shunga qaramay davom etdi.' },
            { type:'vocabulary', question:'Что значит "терпеливый"?', options:['Нетерпеливый','Умеющий ждать спокойно','Быстрый','Злой'], correct:1, explanation:'"Терпеливый" — sabr-toqatли, kutа oladigan.' },
            { type:'grammar', question:'Я ___ с тобой, когда ты позвонил.', options:['говорил бы','разговаривал','разговариваю','говорю'], correct:1, explanation:'"Разговаривал" — o\'tgan zamondagi davom etayotgan harakat.' },
            { type:'vocabulary', question:'Что значит "сомневаться"?', options:['Быть уверенным','Не быть уверенным','Знать точно','Радоваться'], correct:1, explanation:'"Сомневаться" — shubhalanmoq, ishonchsiz bo\'lmoq.' },
            { type:'grammar', question:'Эта книга ___ написана известным автором.', options:['была','будет','есть','будем'], correct:0, explanation:'"Была написана" — o\'tgan zamon passiv.' },
            { type:'vocabulary', question:'Что значит "вежливый"?', options:['Грубый','Деликатный и учтивый','Шумный','Непослушный'], correct:1, explanation:'"Вежливый" — xushmuomala, adabli.' },
            { type:'grammar', question:'Чем больше он читает, ___ больше знает.', options:['тем','тот','тогда','так'], correct:0, explanation:'"Чем больше...тем больше" — qancha ko\'p...shuncha ko\'p.' },
            { type:'vocabulary', question:'Что значит "достижение"?', options:['Провал','Успешный результат','Начало','Ошибка'], correct:1, explanation:'"Достижение" — yutuq, muvaffaqiyat.' },
            { type:'grammar', question:'Мне ___ выйти из комнаты?', options:['можно','нужно','должен','надо'], correct:0, explanation:'"Можно" — ruxsat so\'rash uchun.' },
            { type:'vocabulary', question:'Синоним слова "умный":', options:['Глупый','Толстый','Сообразительный','Слабый'], correct:2, explanation:'"Сообразительный" — aqlli, zehnli.' },
            { type:'grammar', question:'Он ___ работать здесь уже пять лет.', options:['начал','начинает','начнёт','начинал'], correct:0, explanation:'"Начал работать" — qachon boshlangani o\'tgan zamon.' },
            { type:'vocabulary', question:'Что значит "избегать"?', options:['Искать','Сторониться чего-то','Ценить','Помогать'], correct:1, explanation:'"Избегать" — qochmoq, yaqinlashtirmaslik.' },
            { type:'grammar', question:'Вы ___ позвонить мне завтра?', options:['сможете','смогли','можете ли','должны'], correct:0, explanation:'"Сможете" — kelasi zamon, qodirliq.' },
            { type:'vocabulary', question:'Что значит "способный"?', options:['Неумелый','Обладающий талантом','Ленивый','Медленный'], correct:1, explanation:'"Способный" — iste\'dodli, qobiliyatli.' },
            { type:'grammar', question:'Я рад, что ___ сюда приехал.', options:['ты','твой','вы','ваш'], correct:0, explanation:'"Что ты приехал" — cos bağlacından keyin شخص.' },
            { type:'vocabulary', question:'Что значит "неожиданный"?', options:['Ожидаемый','Предсказуемый','Внезапный','Медленный'], correct:2, explanation:'"Неожиданный" — kutilmagan, to\'satdan.' },
            { type:'grammar', question:'___ бы я знал об этом раньше!', options:['Если','Хотя','Что','Когда'], correct:0, explanation:'"Если бы" — conditional, arzu.' },
            { type:'vocabulary', question:'Что значит "предпочитать"?', options:['Ненавидеть','Любить больше других','Игнорировать','Бояться'], correct:1, explanation:'"Предпочитать" — afzal ko\'rmoq.' }
        ],
        B2: [
            { type:'grammar', question:'Несмотря на то что он устал, он ___ работать.', options:['продолжал','продолжает','продолжит','продолжил бы'], correct:0, explanation:'"Продолжал" — o\'tgan zamon, kontekst bo\'yicha to\'g\'ri.' },
            { type:'vocabulary', question:'"Неоднозначный" означает:', options:['Ясный','Имеющий двойной смысл','Правильный','Простой'], correct:1, explanation:'"Неоднозначный" — ikki ma\'noli, noaniq.' },
            { type:'grammar', question:'___ он ни старался, результат был плохим.', options:['Как бы','Что бы','Где бы','Когда бы'], correct:0, explanation:'"Как бы ни" — qancha urinmasin, konsessiv tuzilma.' },
            { type:'vocabulary', question:'Что значит "существенный"?', options:['Незначительный','Важный и значимый','Редкий','Дешёвый'], correct:1, explanation:'"Существенный" — muhim, asosiy, ahamiyatli.' },
            { type:'grammar', question:'Давно ___ столь сложная задача.', options:['не ставилась','не ставился','не ставились','не ставилось'], correct:0, explanation:'"Задача" — ayol jins, shuning uchun "ставилась".' },
            { type:'vocabulary', question:'"Апатия" — это:', options:['Сильный интерес','Полное безразличие','Радость','Злость'], correct:1, explanation:'"Апатия" — loqaydlik, hech narsaga qiziqmaslik.' },
            { type:'grammar', question:'Результаты оказались ___, чем ожидалось.', options:['лучше','самые лучшие','наилучший','хорошо'], correct:0, explanation:'"Лучше" — qiyosiy daraja (comparative); "чем" bilan.' },
            { type:'vocabulary', question:'"Компетентный" специалист:', options:['Некомпетентный','Обладающий нужными знаниями','Ленивый','Новичок'], correct:1, explanation:'"Kompetentny" — malakali, zarur bilimlarga ega.' },
            { type:'grammar', question:'Он сказал, что ___ приедет на следующий день.', options:['приедет','приехал','едет','ехал'], correct:0, explanation:'Косвенная речь: завтра → на следующий день; будущее сохраняется.' },
            { type:'vocabulary', question:'Антоним слова "процветать":', options:['Развиваться','Деградировать','Работать','Учиться'], correct:1, explanation:'"Деградировать" — inqirozga uchrash, "процветать"ning antonimi.' },
            { type:'grammar', question:'Решение ___ ещё не принято руководством.', options:['было','будет','не было','не принято'], correct:3, explanation:'"Не принято" — short passive form (краткое причастие).' },
            { type:'vocabulary', question:'Что значит "убедительный"?', options:['Слабый','Неуверенный','Заставляющий поверить','Противоречивый'], correct:2, explanation:'"Убедительный" — ishonтiruvchi, ta\'sirchan.' },
            { type:'grammar', question:'Вряд ли ___ это изменит ситуацию.', options:['что-то','что','это','он'], correct:0, explanation:'"Вряд ли что-то" — deyarli hech narsa o\'zgartirmaydi.' },
            { type:'vocabulary', question:'Что значит "перспективный"?', options:['Безнадёжный','Имеющий хорошие шансы','Устаревший','Неизменный'], correct:1, explanation:'"Перспективный" — istiqbolli, yaxshi imkoniyatlari bor.' },
            { type:'grammar', question:'Пусть ___ сам решит эту проблему.', options:['он','его','ему','него'], correct:0, explanation:'"Пусть он" — ruxsat/buyruq shakli.' },
            { type:'vocabulary', question:'Что значит "сокращать расходы"?', options:['Увеличивать траты','Тратить меньше','Менять бюджет','Зарабатывать больше'], correct:1, explanation:'"Сокращать расходы" — xarajatlarni qisqartirmoq.' },
            { type:'grammar', question:'Задача настолько сложная, что ___ справится с ней.', options:['никто','нет','ни один','тот'], correct:0, explanation:'"Никто не справится" — hech kim uddalay olmaydi.' },
            { type:'vocabulary', question:'Что значит "отстаивать точку зрения"?', options:['Менять мнение','Защищать своё мнение','Молчать','Критиковать'], correct:1, explanation:'"Отстаивать точку зрения" — o\'z fikrini himoya qilmoq.' },
            { type:'grammar', question:'___ бы то ни было, нам нужно двигаться вперёд.', options:['Как','Что','Кто','Где'], correct:0, explanation:'"Как бы то ни было" — qanday bo\'lmasin.' },
            { type:'vocabulary', question:'Что значит "целенаправленный"?', options:['Случайный','Действующий ради конкретной цели','Непоследовательный','Ленивый'], correct:1, explanation:'"Целенаправленный" — aniq maqsadga yo\'naltirilgan.' },
            { type:'grammar', question:'Ему ___ бы вовремя предупредить нас.', options:['следовало','следует','надо','нужно'], correct:0, explanation:'"Следовало бы" — o\'tmishdagi mas\'uliyat, ta\'na.' },
            { type:'vocabulary', question:'Что значит "инициатива"?', options:['Безразличие','Первый шаг или предложение','Закон','Запрет'], correct:1, explanation:'"Инициатива" — tashabbus, birinchi qadam.' },
            { type:'grammar', question:'Это единственное, ___ я прошу тебя.', options:['о чём','что','чем','которое'], correct:0, explanation:'"О чём" — genitive + preposition "о" bilan.' },
            { type:'vocabulary', question:'Что означает "фундаментальный"?', options:['Незначительный','Лежащий в основе','Редкий','Временный'], correct:1, explanation:'"Фундаментальный" — asosiy, poydevor bo\'luvchi.' },
            { type:'grammar', question:'Результаты тем лучше, ___ больше усилий прилагается.', options:['чем','тем','что','как'], correct:0, explanation:'"Тем...чем" — qancha ko\'p...shuncha yaxshi.' },
            { type:'vocabulary', question:'Что значит "противоречие"?', options:['Соответствие','Несоответствие двух утверждений','Договорённость','Объяснение'], correct:1, explanation:'"Противоречие" — qarama-qarshilik, ziddiyat.' },
            { type:'grammar', question:'Как ___ он ни пытался, ничего не вышло.', options:['бы','ни','же','то'], correct:0, explanation:'"Как бы ни пытался" — qancha urinmasin.' },
            { type:'vocabulary', question:'Что значит "исчерпывающий"?', options:['Неполный','Полный и подробный','Краткий','Частичный'], correct:1, explanation:'"Исчерпывающий" — to\'liq, batafsil.' }
        ],
        C1: [
            { type:'grammar', question:'Не будь он таким упрямым, решение ___ найдено раньше.', options:['было бы','будет','было','есть'], correct:0, explanation:'"Было бы найдено" — shart mayli + passive voice.' },
            { type:'vocabulary', question:'"Конъюнктура" в экономике означает:', options:['Простую ситуацию','Текущее состояние рынка','Личные отношения','Технические ошибки'], correct:1, explanation:'"Конъюнктура" — bozorning joriy holati, iqtisodiy vaziyat.' },
            { type:'grammar', question:'Как ___ он ни убеждал, она не соглашалась.', options:['бы','ни','же','то'], correct:1, explanation:'"Как ни убеждал" — qancha ishontirishga harakat qilmasin.' },
            { type:'vocabulary', question:'"Прерогатива" — это:', options:['Обязанность','Исключительное право','Запрет','Ошибка'], correct:1, explanation:'"Prérogative" — imtiyoz, mutlaq huquq.' },
            { type:'grammar', question:'Данные свидетельствуют о том, ___ теория требует пересмотра.', options:['чтобы','что','как','будто'], correct:1, explanation:'"О том, что" — косвенное дополнение.' },
            { type:'vocabulary', question:'"Дихотомия" означает:', options:['Единство','Разделение на две части','Постепенное изменение','Полную путаницу'], correct:1, explanation:'"Dichotomy" — ikki zid tushunchaga bo\'linish.' },
            { type:'grammar', question:'Стоит ___ упомянуть, что результаты неоднозначны.', options:['особо','особый','особого','особое'], correct:0, explanation:'"Стоит особо упомянуть" — alohida ta\'kidlash.' },
            { type:'vocabulary', question:'"Имплицитный" — это то, что:', options:['Прямо выражено','Подразумевается, но не сказано','Является ошибочным','Легко измерить'], correct:1, explanation:'"Имплицитный" — yashirin, to\'g\'ridan-to\'g\'ri aytilmagan.' },
            { type:'grammar', question:'Едва ___ он войти, как телефон зазвонил.', options:['успел','успеет','успевал','успевает'], correct:0, explanation:'"Едва успел...как" — hali kirib ulgurmay telefon jiringladi.' },
            { type:'vocabulary', question:'"Перманентный" означает:', options:['Временный','Постоянный','Редкий','Неожиданный'], correct:1, explanation:'"Permanentnyy" — doimiy, abadiy, o\'zgarmaydigan.' },
            { type:'grammar', question:'Что ___ ни говори, результат налицо.', options:['ни','бы','же','то'], correct:0, explanation:'"Что ни говори" — nima desang ham, baribir.' },
            { type:'vocabulary', question:'"Эфемерный" означает:', options:['Вечный','Кратковременный','Важный','Частый'], correct:1, explanation:'"Эфемерный" — o\'tkinchi, qisqa muddatli.' },
            { type:'grammar', question:'Редко ___ встретишь такого профессионала.', options:['когда','что','кого','где'], correct:0, explanation:'"Редко когда" — deyarli hech qachon bunday mutaxassis uchramaydi.' },
            { type:'vocabulary', question:'"Прецедент" — это:', options:['Новое явление','Ранее происшедший случай как пример','Закон','Исключение'], correct:1, explanation:'"Прецедент" — keyingi qararlarga asos bo\'luvchi oldingi hodisa.' },
            { type:'grammar', question:'Нельзя не ___ в таких условиях.', options:['признать','признавать','признаю','признаёт'], correct:0, explanation:'"Нельзя не + infinitive" — tan olmaslik mumkin emas.' },
            { type:'vocabulary', question:'"Компромисс" означает:', options:['Полная победа','Взаимные уступки ради договорённости','Отказ','Конфликт'], correct:1, explanation:'"Компромisс" — ikki tomonning o\'zaro yon bosishi.' },
            { type:'grammar', question:'Будь у него время, ___ сделал бы это.', options:['он','её','им','его'], correct:0, explanation:'"Будь у него...он бы" — conditional ma\'nosida.' },
            { type:'vocabulary', question:'"Лаконичный" ответ:', options:['Многословный','Краткий и точный','Запутанный','Грубый'], correct:1, explanation:'"Лаконичный" — qisqa va lo\'nda.' },
            { type:'grammar', question:'Лишь только ___ рассвело, они отправились в путь.', options:['как','что','чтобы','если'], correct:0, explanation:'"Лишь только как" — zudlik bilan, tong otishi bilan.' },
            { type:'vocabulary', question:'"Категоричный" означает:', options:['Мягкий и гибкий','Не допускающий возражений','Неопределённый','Вежливый'], correct:1, explanation:'"Категоричный" — qat\'iy, e\'tirozga yo\'l qo\'ymaydigan.' },
            { type:'grammar', question:'Сколько бы ___ ни прошло, воспоминания останутся.', options:['времени','время','времём','вреиени'], correct:0, explanation:'"Сколько бы времени ни прошло" — qancha vaqt o\'tmasin.' },
            { type:'vocabulary', question:'"Тенденция" — это:', options:['Случайность','Устойчивое направление развития','Мгновение','Исключение'], correct:1, explanation:'"Тенdenция" — barqaror yo\'nalish, trend.' },
            { type:'grammar', question:'Не в его ___ было отказаться от своих слов.', options:['правилах','правила','правилам','правилах'], correct:0, explanation:'"Не в его правилах" — uning odatiga mos emas.' },
            { type:'vocabulary', question:'"Субъективный" означает:', options:['Основанный на фактах','Основанный на личном мнении','Научный','Точный'], correct:1, explanation:'"Субъективный" — shaxsiy fikrga asoslangan.' },
            { type:'grammar', question:'Каков бы ___ исход ни был, мы продолжим.', options:['ни','бы','же','—'], correct:1, explanation:'"Каков бы ни был" — qanday natija bo\'lishidan qat\'iy nazar.' },
            { type:'vocabulary', question:'"Нюанс" — это:', options:['Главная мысль','Тонкое различие или оттенок','Очевидный факт','Ошибка'], correct:1, explanation:'"Нюанс" — nozik farq, ma\'no ottepeli.' },
            { type:'grammar', question:'Как ___ искусно он это скрывал, правда вышла наружу.', options:['бы','ни','уж','же'], correct:0, explanation:'"Как бы искусно" — qanchalik mahorat bilan yashirmasin.' },
            { type:'vocabulary', question:'"Консенсус" — это:', options:['Конфликт','Общее согласие','Закон','Противоречие'], correct:1, explanation:'"Консенсус" — umumiy kelishuv, yakdillik.' }
        ],
        C2: [
            { type:'grammar', question:'___ бы то ни было, решение следует принять немедленно.', options:['Как','Что','Кто','Где'], correct:0, explanation:'"Как бы то ни было" — bo\'lsa ham, qanday bo\'lmasin.' },
            { type:'vocabulary', question:'"Эпифания" означает:', options:['Медленный процесс','Внезапное озарение','Давнее воспоминание','Общая теория'], correct:1, explanation:'"Эпифания" — to\'satdan keladigan chuqur tushunish, kashfiyot.' },
            { type:'grammar', question:'Нельзя не ___ важность данного открытия.', options:['признать','признавать','признаёт','признания'], correct:0, explanation:'"Нельзя не признать" — tan olmaslik mumkin emas (double negative = positive).' },
            { type:'vocabulary', question:'"Квинтэссенция" чего-то — это:', options:['Наименее важная часть','Наиболее концентрированное выражение','Случайный элемент','Противоположность'], correct:1, explanation:'"Квинтэссенция" — mohiyatning eng sof ifodalanishi.' },
            { type:'grammar', question:'Его позиция, ___ ни посмотри, остаётся неизменной.', options:['как','что','кто','куда'], correct:0, explanation:'"Как ни посмотри" — qaysi tomondan qaraganda ham.' },
            { type:'vocabulary', question:'"Гносеология" изучает:', options:['Законы природы','Природу и пределы знания','Социальные структуры','Математические теории'], correct:1, explanation:'"Гносеология" — bilish nazariyasi, epistemologiya.' },
            { type:'grammar', question:'Вряд ли ___ столь виртуозное исполнение когда-либо повторится.', options:['подобное','подобного','подобному','подобным'], correct:0, explanation:'"Подобное" — именительный падеж (nominative), subject.' },
            { type:'vocabulary', question:'"Каузальность" — это:', options:['Случайность','Причинно-следственная связь','Параллельность','Противоречие'], correct:1, explanation:'"Каузальность" — sabab-oqibat bog\'liqligi.' },
            { type:'grammar', question:'Что ___ говорить об исключениях, если правила не соблюдаются.', options:['уж','же','ли','бы'], correct:0, explanation:'"Что уж говорить" — ustuvorlikni ta\'kidlovchi ustuvor ibora.' },
            { type:'vocabulary', question:'"Перифраз" в литературе — это:', options:['Прямая цитата','Непрямое описание','Краткое изложение','Повторение'], correct:1, explanation:'"Перифраз" — bilvosita tasvirlash, perifraz.' },
            { type:'grammar', question:'Что бы ___ ни случилось, решение принято.', options:['там','тут','—','же'], correct:0, explanation:'"Что бы там ни случилось" — u yerda nima bo\'lmasin.' },
            { type:'vocabulary', question:'"Парадокс" — это:', options:['Логичный вывод','Утверждение, противоречащее здравому смыслу','Простой факт','Исторический пример'], correct:1, explanation:'"Парадокс" — aqilga to\'g\'ri kelmaydigan, lekin haqiqiy tuyuladigan bayonot.' },
            { type:'grammar', question:'Нет такого ___, чего нельзя было бы преодолеть.', options:['препятствия','препятствие','препятствием','препятствию'], correct:0, explanation:'"Нет + родительный падеж": "нет препятствия".' },
            { type:'vocabulary', question:'"Синергия" означает:', options:['Одиночная работа','Эффект совместного действия, превышающий сумму частей','Конфликт','Бездействие'], correct:1, explanation:'"Синергия" — birgalikdagi harakat samarasi.' },
            { type:'grammar', question:'Сколько ___ ни размышляй, ответ не очевиден.', options:['—','бы','ни','уж'], correct:0, explanation:'"Сколько ни размышляй" — qancha o\'ylasang ham.' },
            { type:'vocabulary', question:'"Апофеоз" означает:', options:['Провал','Наивысшая точка','Начало','Середина'], correct:1, explanation:'"Апофеоз" — cho\'qqisi, eng yuqori nuqta.' },
            { type:'grammar', question:'Вопреки ___ прогнозам, эксперимент удался.', options:['всем','всего','всеми','всех'], correct:0, explanation:'"Вопреки всем прогнозам" — barcha bashoratlarga qaramasdan.' },
            { type:'vocabulary', question:'"Инвариантный" — это то, что:', options:['Постоянно меняется','Остаётся неизменным при любых условиях','Случайно','Временно'], correct:1, explanation:'"Инвариантный" — har qanday sharoitda o\'zgarmaydigan.' },
            { type:'grammar', question:'Не только результат, но ___ процесс важен.', options:['и','а','но','же'], correct:0, explanation:'"Не только...но и" — nafaqat...balki ham.' },
            { type:'vocabulary', question:'"Прагматизм" — это:', options:['Идеализм','Ориентация на практическую пользу','Теоретический подход','Пессимизм'], correct:1, explanation:'"Прагматизм" — amaliy foyda yo\'lida fikrlash.' },
            { type:'grammar', question:'Ни при каких ___ я не откажусь от своих принципов.', options:['обстоятельствах','обстоятельства','обстоятельствами','обстоятельству'], correct:0, explanation:'"Ни при каких обстоятельствах" — hech qanday holatda.' },
            { type:'vocabulary', question:'"Эпистемология" изучает:', options:['Звёзды','Природу знания и его границы','Историю','Математику'], correct:1, explanation:'"Эпистемология" — bilish nazariyasi.' },
            { type:'grammar', question:'Едва ли ___ найдётся человек, который бы не согласился.', options:['не','ли','же','уж'], correct:0, explanation:'"Едва ли не найдётся" — deyarli hamma rozi bo\'ladi.' },
            { type:'vocabulary', question:'"Рефлексия" в философии — это:', options:['Физическое движение','Осмысление своего мышления','Внешнее наблюдение','Научный эксперимент'], correct:1, explanation:'"Рефлексия" — o\'z fikrlashini o\'ylash, introspeksiya.' },
            { type:'grammar', question:'Как бы то ни ___, факты говорят сами за себя.', options:['было','был','была','были'], correct:0, explanation:'"Как бы то ни было" — нейтральный род: "было".' },
            { type:'vocabulary', question:'"Квинтэссенция" — это:', options:['Второстепенная деталь','Самое концентрированное выражение чего-либо','Случайное открытие','Теория'], correct:1, explanation:'"Квинтэссенция" — mohiyatning eng sof ifodalanishi.' },
            { type:'grammar', question:'Хоть убей, ___ не пойму, как это работает.', options:['я','мне','меня','мной'], correct:0, explanation:'"Хоть убей, я не пойму" — idiomatic: tushunmayman.' },
            { type:'vocabulary', question:'"Имманентный" означает:', options:['Внешний','Внутренне присущий','Временный','Заимствованный'], correct:1, explanation:'"Имманентный" — ichki, tug\'ma, mohiyatda mavjud bo\'lgan.' }
        ]
    },

    // NEMIS TILI (DEUTSCH)
    de: {
        A1: [
            { type:'grammar', question:'Das ist ___ Buch.', options:['ein','eine','einen','einem'], correct:0, explanation:'"Ein" — "Buch" netr jins (Neutrum), Nominativ.' },
            { type:'vocabulary', question:'Wie sagt man "hello" auf Deutsch?', options:['Tschüss','Danke','Hallo','Bitte'], correct:2, explanation:'"Hallo" — salomlashish so\'zi.' },
            { type:'grammar', question:'Ich ___ Student.', options:['bin','bist','ist','sind'], correct:0, explanation:'"Bin" — ich (men) uchun "sein" fe\'li.' },
            { type:'vocabulary', question:'Welche Farbe hat der Himmel?', options:['Rot','Grün','Blau','Gelb'], correct:2, explanation:'Osmon ko\'k — "Blau".' },
            { type:'grammar', question:'Er ___ einen Bruder.', options:['haben','habe','hat','hast'], correct:2, explanation:'"Hat" — er/sie/es uchun "haben" fe\'li.' },
            { type:'vocabulary', question:'Was ist das Gegenteil von "groß"?', options:['alt','klein','neu','schnell'], correct:1, explanation:'"Klein" — "groß"ning antonimi (kichik).' },
            { type:'grammar', question:'Wir ___ aus Deutschland.', options:['bin','bist','ist','kommen'], correct:3, explanation:'"Kommen" — wir uchun kelib chiqishni bildiradi.' },
            { type:'vocabulary', question:'Wie viele Tage hat eine Woche?', options:['5','6','7','8'], correct:2, explanation:'Haftada 7 kun bor.' },
            { type:'grammar', question:'___ heißen Sie?', options:['Was','Wie','Wer','Wo'], correct:1, explanation:'"Wie heißen Sie?" — Ismingiz nima? (rasmiy).' },
            { type:'vocabulary', question:'Was bedeutet "Danke"?', options:['Bitte','Hallo','Thank you','Goodbye'], correct:2, explanation:'"Danke" — rahmat degan ma\'noda.' }
        ],
        A2: [
            { type:'grammar', question:'Gestern ___ ich ins Kino gegangen.', options:['bin','habe','hat','ist'], correct:0, explanation:'"Bin gegangen" — harakatni bildiruvchi fe\'llar "sein" bilan Perfekt yasaydi.' },
            { type:'vocabulary', question:'Wo kauft man Medikamente?', options:['Bäckerei','Apotheke','Bibliothek','Schule'], correct:1, explanation:'Dori dorixonadan — "Apotheke" dan olinadi.' },
            { type:'grammar', question:'Sie ___ jeden Tag Deutsch.', options:['lernt','lerne','lernen','lernst'], correct:0, explanation:'"Lernt" — sie (u, ayol) uchun 3-shaxs birlik.' },
            { type:'vocabulary', question:'Das Gegenteil von "teuer" ist:', options:['billig','groß','neu','alt'], correct:0, explanation:'"Billig" — "teuer"ning antonimi (arzon).' },
            { type:'grammar', question:'___ gibt es einen Supermarkt?', options:['Was','Wo','Wer','Wie'], correct:1, explanation:'"Wo" — qayerda? deb joy so\'raladi.' },
            { type:'vocabulary', question:'Was macht man in einem Restaurant?', options:['Schlafen','Essen','Lernen','Sport treiben'], correct:1, explanation:'Restoranda ovqat yeyiladi — "Essen".' },
            { type:'grammar', question:'Ich ___ keinen Kaffee. Ich trinke lieber Tee.', options:['mag','magst','mögt','mögen'], correct:0, explanation:'"Mag" — ich uchun "mögen" fe\'li (yoqtirmoq).' },
            { type:'vocabulary', question:'Welche Jahreszeit kommt nach dem Sommer?', options:['Frühling','Winter','Herbst','Sommer'], correct:2, explanation:'Yozdan keyin kuz keladi — "Herbst".' },
            { type:'grammar', question:'Haben Sie ___ Kinder?', options:['einen','ein','eine','keine'], correct:3, explanation:'Ko\'plikda "Kinder" — "keine" ishlatiladi.' },
            { type:'vocabulary', question:'Was bedeutet "müde"?', options:['Glücklich','Traurig','Hungrig','Erschöpft'], correct:3, explanation:'"Müde/erschöpft" — charchagan.' }
        ],
        B1: [
            { type:'grammar', question:'Ich wäre froh, wenn er ___ käme.', options:['früher','früh','früheste','am frühesten'], correct:0, explanation:'"Früher" — qiyosiy daraja (comparativ), "ertaroq".' },
            { type:'vocabulary', question:'Was bedeutet "ausgezeichnet"?', options:['Mittelmäßig','Sehr gut','Schlecht','Langsam'], correct:1, explanation:'"Ausgezeichnet" — ajoyib, a\'lo darajada.' },
            { type:'grammar', question:'Das Buch ___ von Goethe geschrieben.', options:['wurde','wird','war','ist'], correct:0, explanation:'"Wurde geschrieben" — Passiv Präteritum (o\'tgan zamon nisbiy).' },
            { type:'vocabulary', question:'Was bedeutet "verschieben"?', options:['Starten','Beenden','Aufheben','Verlegen'], correct:3, explanation:'"Verschieben" — keyinga surmoq, kechiktirmoq.' },
            { type:'grammar', question:'Sie fragte mich, ob ich Zeit ___.', options:['hätte','habe','haben','hatte'], correct:0, explanation:'"Hätte" — Konjunktiv II, kosвенная речь uchun.' },
            { type:'vocabulary', question:'"Gründlich" bedeutet:', options:['Schnell','Sehr sorgfältig','Laut','Selten'], correct:1, explanation:'"Gründlich" — puxta, juda diqqatli.' },
            { type:'grammar', question:'Trotz des schlechten Wetters ___ wir spazieren gegangen.', options:['sind','haben','wurden','wären'], correct:0, explanation:'"Sind gegangen" — Perfekt, harakat fe\'li bilan "sein".' },
            { type:'vocabulary', question:'"Behaupten" bedeutet:', options:['Fragen','Bestreiten','Fest sagen','Schweigen'], correct:2, explanation:'"Behaupten" — qat\'iy da\'vo qilmoq, tasdiqlash.' },
            { type:'grammar', question:'Je mehr er übt, ___ besser wird er.', options:['desto','umso','sehr','mehr'], correct:0, explanation:'"Je mehr...desto besser" — qancha ko\'p...shuncha yaxshi.' },
            { type:'vocabulary', question:'Was bedeutet "überwältigt sein"?', options:['Gelangweilt','Von Gefühlen übermannt sein','Wütend','Ruhig'], correct:1, explanation:'"Überwältigt" — his-tuyg\'ular bosib ketgan.' }
        ],
        B2: [
            { type:'grammar', question:'Hätte er früher angefangen, ___ er fertig geworden.', options:['wäre','würde','ist','war'], correct:0, explanation:'"Wäre fertig geworden" — Konjunktiv II Perfekt (3rd conditional).' },
            { type:'vocabulary', question:'"Ambivalent" bedeutet:', options:['Eindeutig','Mit gemischten Gefühlen','Sicher','Negativ'], correct:1, explanation:'"Ambivalent" — qarama-qarshi his-tuyg\'ularga ega.' },
            { type:'grammar', question:'Nicht nur ___ er fleißig, sondern auch intelligent.', options:['ist','war','sei','wäre'], correct:0, explanation:'"Nicht nur ist er" — inversion, "nicht nur" dan keyin.' },
            { type:'vocabulary', question:'"Unvermeidlich" bedeutet:', options:['Vermeidbar','Sicher eintreffend','Unwahrscheinlich','Selten'], correct:1, explanation:'"Unvermeidlich" — oldini olish mumkin bo\'lmagan, muqarrar.' },
            { type:'grammar', question:'Es ist wichtig, dass man ___.', options:['pünktlich ist','pünktlich sei','pünktlich war','pünktlich wäre'], correct:0, explanation:'"Dass + Indikativ" — zamonaviy foydalanishda to\'g\'ri.' },
            { type:'vocabulary', question:'"Beeinträchtigen" bedeutet:', options:['Verbessern','Negativ beeinflussen','Ignorieren','Analysieren'], correct:1, explanation:'"Beeinträchtigen" — salbiy ta\'sir ko\'rsatmoq, zarar yetkazmoq.' },
            { type:'grammar', question:'So ___ er war, arbeitete er weiter.', options:['müde wie','müde als','wie müde','als müde'], correct:0, explanation:'"So müde wie er war" — qancha charchagan bo\'lmasin.' },
            { type:'vocabulary', question:'"Nachhaltigkeit" beschreibt:', options:['Kurzfristigkeit','Langfristige Umweltverträglichkeit','Wirtschaftswachstum','Technologie'], correct:1, explanation:'"Nachhaltigkeit" — barqarorlik, uzoq muddatli ekologik muvozanat.' },
            { type:'grammar', question:'Der Bericht, ___ Ergebnisse überraschend waren, wurde veröffentlicht.', options:['dessen','deren','dem','der'], correct:0, explanation:'"Dessen" — Genitiv Maskulinum/Neutrum, "Bericht" (m) uchun.' },
            { type:'vocabulary', question:'"Rhetorisch" meint Fragen, die:', options:['Echte Antworten erwarten','Keine Antwort benötigen','Zu kompliziert sind','Nicht verstanden werden'], correct:1, explanation:'"Rhetorische Frage" — javob talab qilmaydigan savol.' }
        ],
        C1: [
            { type:'grammar', question:'Kaum ___ er angekommen, klingelte das Telefon.', options:['war','ist','hatte','wäre'], correct:0, explanation:'"Kaum war er angekommen" — inversiya bilan Plusquamperfekt.' },
            { type:'vocabulary', question:'"Anachronismus" bezeichnet:', options:['Etwas Zeitgemäßes','Etwas zeitlich Fehlplatziertes','Eine moderne Erfindung','Eine historische Methode'], correct:1, explanation:'"Anachronismus" — zamonga to\'g\'ri kelmaydigan narsa/hodisa.' },
            { type:'grammar', question:'Es sei denn, er ___ rechtzeitig an.', options:['kommt','käme','kommen','komme'], correct:0, explanation:'"Es sei denn, er kommt" — zamonaviy foydalanish.' },
            { type:'vocabulary', question:'"Paradigmenwechsel" bedeutet:', options:['Kleine Verbesserung','Grundlegender Wandel des Denkens','Politische Entscheidung','Technische Änderung'], correct:1, explanation:'"Paradigmenwechsel" — asosiy fikrlash tizimining o\'zgarishi.' },
            { type:'grammar', question:'Wären ___ nicht gewesen, hätte er versagt.', options:['seine Freunde','sein Freund','seine Freundin','seinen Freunden'], correct:0, explanation:'"Wären seine Freunde nicht gewesen" — Konjunktiv II Perfekt, subject.' },
            { type:'vocabulary', question:'"Prädisponiert" sein bedeutet:', options:['Gut vorbereitet','Genetisch anfällig','Entschieden','Überzeugt'], correct:1, explanation:'"Prädisponiert" — moyil bo\'lgan, genetik jihatdan ta\'sirchan.' },
            { type:'grammar', question:'Er besteht darauf, ___ er Recht hat.', options:['dass','ob','wenn','weil'], correct:0, explanation:'"Darauf bestehen, dass" — ...ga qat\'iy turib olmoq.' },
            { type:'vocabulary', question:'"Kontraproduktiv" bedeutet:', options:['Sehr effizient','Das Gegenteil des Gewünschten bewirkend','Neutral','Konstruktiv'], correct:1, explanation:'"Kontraproduktiv" — maqsadga zid ta\'sir ko\'rsatadigan.' },
            { type:'grammar', question:'Zumal ___ er die Sprache fließend spricht.', options:['er','dass','ob','wenn'], correct:0, explanation:'"Zumal er" — ayniqsa u...ergashtiruvchi qurilma.' },
            { type:'vocabulary', question:'"Latent" beschreibt etwas, das:', options:['Offensichtlich ist','Verborgen vorhanden ist','Bekannt ist','Unmöglich ist'], correct:1, explanation:'"Latent" — yashirin, ko\'zga ko\'rinmaydigan, pinhoniy.' }
        ],
        C2: [
            { type:'grammar', question:'___ dem Protest der Bevölkerung zum Trotz setzte die Regierung ihre Politik fort.', options:['Allem','Aller','Allen','Alles'], correct:0, explanation:'"Allem...zum Trotz" — rasmiy iborasi, "barchaga qaramay".' },
            { type:'vocabulary', question:'"Kataklysmus" bezeichnet:', options:['Eine kleine Störung','Eine gewaltige Umwälzung','Einen normalen Wandel','Eine technische Panne'], correct:1, explanation:'"Kataklysmus" — ulkan inqiroz yoki to\'fonli o\'zgarish.' },
            { type:'grammar', question:'Er verhält sich, als ___ er nichts gewusst.', options:['hätte','habe','hat','hatte'], correct:0, explanation:'"Als hätte er" — Konjunktiv II Perfekt, taqqoslash (go\'yo bilmagonday).' },
            { type:'vocabulary', question:'"Apodiktisch" bedeutet:', options:['Zweifelnd','Absolut sicher und unbestreitbar','Fragend','Vorsichtig'], correct:1, explanation:'"Apodiktisch" — mutlaq haqiqat sifatida ta\'kidlangan.' },
            { type:'grammar', question:'So viel ___ man auch diskutiere, ein Konsens bleibt fern.', options:['wie','als','mag','ob'], correct:2, explanation:'"So viel man auch mag diskutieren" — qancha munozara qilinmasin.' },
            { type:'vocabulary', question:'"Synästhesie" beschreibt:', options:['Farbblindheit','Vermischung von Sinneseindrücken','Überschärftes Hören','Mangelndes Gefühl'], correct:1, explanation:'"Synästhesie" — bir sezgi boshqasini qo\'zg\'atishi.' },
            { type:'grammar', question:'___ geschehe was wolle, er bleibt bei seiner Entscheidung.', options:['Es','Was','Wie','Das'], correct:0, explanation:'"Es geschehe was wolle" — nima bo\'lmasin, arxaik Konjunktiv.' },
            { type:'vocabulary', question:'"Pejorativer" Ausdruck ist einer, der:', options:['Positiv bewertet','Abwertend ist','Neutral ist','Technisch ist'], correct:1, explanation:'"Pejorativ" — kamsituvchi, mensimaydigan tus beruvchi.' },
            { type:'grammar', question:'Die Frage ist, ___ derartige Maßnahmen gerechtfertigt sind.', options:['ob','dass','wenn','weil'], correct:0, explanation:'"Die Frage ist, ob" — ...bo\'ladimi yo\'qmi, indirect question.' },
            { type:'vocabulary', question:'"Tautologie" in der Logik ist:', options:['Ein Widerspruch','Eine stets wahre Aussage','Eine Hypothese','Ein Paradox'], correct:1, explanation:'"Tautologie" — har qanday holatda ham to\'g\'ri bo\'lgan bayonot.' }
        ]
    },

    // FRANSUZ TILI (FRANÇAIS)
    fr: {
        A1: [
            { type:'grammar', question:'Je ___ français.', options:['parle','parles','parlez','parlons'], correct:0, explanation:'"Parle" — je (men) uchun 1-shaxs birlik.' },
            { type:'vocabulary', question:'Comment dit-on "hello" en français?', options:['Au revoir','Merci','Bonjour','S\'il vous plaît'], correct:2, explanation:'"Bonjour" — salomlashish so\'zi.' },
            { type:'grammar', question:'C\'est ___ livre.', options:['un','une','des','de'], correct:0, explanation:'"Un" — "livre" erkak jins (masculin).' },
            { type:'vocabulary', question:'Quelle est la couleur du ciel?', options:['Rouge','Vert','Bleu','Jaune'], correct:2, explanation:'Osmon ko\'k — "bleu".' },
            { type:'grammar', question:'Il ___ un chat.', options:['ai','as','a','ont'], correct:2, explanation:'"A" — il/elle/on uchun "avoir" fe\'li.' },
            { type:'vocabulary', question:'Le contraire de "grand" est:', options:['vieux','petit','rapide','lent'], correct:1, explanation:'"Petit" — "grand"ning antonimi (kichik).' },
            { type:'grammar', question:'Nous ___ étudiants.', options:['suis','es','est','sommes'], correct:3, explanation:'"Sommes" — nous uchun "être" fe\'li.' },
            { type:'vocabulary', question:'Combien de mois dans une année?', options:['10','11','12','13'], correct:2, explanation:'Yilda 12 oy bor.' },
            { type:'grammar', question:'___ vous appelez-vous?', options:['Que','Comment','Où','Qui'], correct:1, explanation:'"Comment vous appelez-vous?" — Ismingiz nima?' },
            { type:'vocabulary', question:'Que signifie "merci"?', options:['S\'il vous plaît','Au revoir','Thank you','Bonjour'], correct:2, explanation:'"Merci" — rahmat degan ma\'noda.' }
        ],
        A2: [
            { type:'grammar', question:'Hier, je ___ au cinéma.', options:['vais','allais','suis allé','irai'], correct:2, explanation:'"Suis allé" — Passé composé, harakatni bildiruvchi "aller" fe\'li "être" bilan.' },
            { type:'vocabulary', question:'Où achète-t-on des médicaments?', options:['Boulangerie','Pharmacie','Bibliothèque','École'], correct:1, explanation:'Dori dorixonadan — "pharmacie" dan olinadi.' },
            { type:'grammar', question:'Elle ___ du français tous les jours.', options:['étudie','études','étudions','étudient'], correct:0, explanation:'"Étudie" — elle (u, ayol) uchun 3-shaxs birlik.' },
            { type:'vocabulary', question:'Le contraire de "cher" est:', options:['bon marché','grand','nouveau','vieux'], correct:0, explanation:'"Bon marché" — "cher"ning antonimi (arzon).' },
            { type:'grammar', question:'Il ___ une banque près d\'ici?', options:['y a-t-il','il y a','a-t-il','est-ce'], correct:0, explanation:'"Y a-t-il" — savol shakli "il y a" tuzilmasining.' },
            { type:'vocabulary', question:'Que fait-on dans un restaurant?', options:['Dormir','Manger','Étudier','Courir'], correct:1, explanation:'Restoranda ovqat yeyiladi — "manger".' },
            { type:'grammar', question:'Je ___ aime pas le café. Je préfère le thé.', options:['ne...pas','pas','non','ne'], correct:0, explanation:'"Ne...pas" — fransuzcha inkor (negation) tuzilmasi.' },
            { type:'vocabulary', question:'Quelle saison vient après l\'été?', options:['Printemps','Hiver','Automne','Été'], correct:2, explanation:'Yozdan keyin kuz keladi — "Automne".' },
            { type:'grammar', question:'Vous ___ français?', options:['parlez','parle','parlons','parlent'], correct:0, explanation:'"Parlez" — vous uchun 2-shaxs ko\'plik.' },
            { type:'vocabulary', question:'Que signifie "fatigué"?', options:['Heureux','Triste','Épuisé','En colère'], correct:2, explanation:'"Fatigué/Épuisé" — charchagan.' }
        ],
        B1: [
            { type:'grammar', question:'Si j\'avais le temps, je ___ voyager.', options:['voyagerais','voyagerai','voyage','ai voyagé'], correct:0, explanation:'"Voyagerais" — Conditionnel présent, si + imparfait → conditionnel.' },
            { type:'vocabulary', question:'Que signifie "acharné"?', options:['Détendu','Obstiné et déterminé','Distrait','Indifférent'], correct:1, explanation:'"Acharné" — qaysarona, ishtiyoq bilan tirishib ishlaydi.' },
            { type:'grammar', question:'Le rapport ___ par le directeur hier.', options:['a été signé','est signé','était signé','sera signé'], correct:0, explanation:'"A été signé" — Passif au Passé composé.' },
            { type:'vocabulary', question:'Que signifie "remettre à plus tard"?', options:['Commencer','Reporter','Terminer','Oublier'], correct:1, explanation:'"Remettre à plus tard" — keyinga qoldirmoq.' },
            { type:'grammar', question:'Elle m\'a demandé si je ___ venir.', options:['pouvais','peux','pourrai','puisse'], correct:0, explanation:'"Pouvais" — Imparfait, косвенная речь uchun.' },
            { type:'vocabulary', question:'"Épanoui" décrit quelqu\'un qui:', options:['Est triste','S\'est pleinement développé','Est confus','Est paresseux'], correct:1, explanation:'"Épanoui" — to\'la rivojlangan, gullab-yashnagan.' },
            { type:'grammar', question:'Plus il travaille, ___ il réussit.', options:['mieux','meilleur','bien','bon'], correct:0, explanation:'"Plus...mieux" — qancha ko\'p...shuncha yaxshi.' },
            { type:'vocabulary', question:'Que signifie "néanmoins"?', options:['De plus','Cependant','Par conséquent','Autrement'], correct:1, explanation:'"Néanmoins" — shunga qaramay, biroq, ammo.' },
            { type:'grammar', question:'Il faut que tu ___ cela.', options:['fasses','fais','faire','fait'], correct:0, explanation:'"Il faut que + subjonctif": "fasses" — subjonctif shakli.' },
            { type:'vocabulary', question:'"Perspicace" signifie:', options:['Distrait','À l\'esprit vif','Paresseux','Timide'], correct:1, explanation:'"Perspicace" — o\'tkir zehinli, nozik sezgirli.' }
        ],
        B2: [
            { type:'grammar', question:'Si elle avait travaillé plus dur, elle ___ réussi.', options:['aurait','aura','avait','a'], correct:0, explanation:'"Aurait réussi" — Conditionnel passé (3rd conditional).' },
            { type:'vocabulary', question:'"Ambiguïté" signifie:', options:['Clarté totale','Double sens possible','Certitude','Exactitude'], correct:1, explanation:'"Ambiguïté" — ikki xil ma\'noga yo\'l qo\'yadigan noaniqlik.' },
            { type:'grammar', question:'Non seulement il est paresseux, ___ il ment.', options:['mais aussi','et aussi','mais','et'], correct:0, explanation:'"Non seulement...mais aussi" — nafaqat...balki ham.' },
            { type:'vocabulary', question:'"Inéluctable" signifie:', options:['Évitable','Inévitable','Improbable','Rare'], correct:1, explanation:'"Inéluctable" — muqarrar, oldini olish imkonsiz.' },
            { type:'grammar', question:'Quoi qu\'il ___, la décision restera.', options:['dise','dit','dira','dirait'], correct:0, explanation:'"Quoi qu\'il dise" — subjonctif, nima demasin.' },
            { type:'vocabulary', question:'"Préjudiciable" signifie:', options:['Bénéfique','Nuisible','Neutre','Indéfini'], correct:1, explanation:'"Préjudiciable" — zararli, salbiy ta\'sir ko\'rsatadigan.' },
            { type:'grammar', question:'C\'est le meilleur livre ___ j\'aie jamais lu.', options:['que','qui','dont','où'], correct:0, explanation:'"Que" + subjonctif superlatif bilan: "le meilleur que j\'aie lu".' },
            { type:'vocabulary', question:'"Corroborer" des faits signifie:', options:['Les infirmer','Les confirmer','Les ignorer','Les modifier'], correct:1, explanation:'"Corroborer" — tasdiqlash, qo\'llab-quvvatlash.' },
            { type:'grammar', question:'Bien ___ fatigué, il continua à travailler.', options:['que','qui','dont','si'], correct:0, explanation:'"Bien que + subjonctif" — garchi charchagan bo\'lsa ham.' },
            { type:'vocabulary', question:'"Dichotomie" désigne:', options:['Une unité','Une division en deux parties opposées','Un accord','Un équilibre'], correct:1, explanation:'"Dichotomie" — ikki qarama-qarshi qismga bo\'linish.' }
        ],
        C1: [
            { type:'grammar', question:'___ qu\'il en soit, la réforme sera mise en œuvre.', options:['Quoi','Qui','Que','Dont'], correct:0, explanation:'"Quoi qu\'il en soit" — nima bo\'lmasin, rasmiy ibora.' },
            { type:'vocabulary', question:'"Anachronique" qualifie quelque chose:', options:['De moderne','De déplacé dans le temps','D\'intemporel','D\'historique'], correct:1, explanation:'"Anachronique" — zamonga to\'g\'ri kelmaydigan.' },
            { type:'grammar', question:'À peine ___ il arrivé que le téléphone sonna.', options:['était','est','serait','fut'], correct:0, explanation:'"À peine était-il arrivé que" — inversiya bilan Plus-que-parfait.' },
            { type:'vocabulary', question:'"Paradigme" en science signifie:', options:['Une erreur','Un modèle dominant de pensée','Une hypothèse','Une donnée'], correct:1, explanation:'"Paradigme" — hukmron ilmiy model yoki fikrlash tizimi.' },
            { type:'grammar', question:'Il est impératif que chaque membre ___ les règles.', options:['respecte','respectes','respecte','respectera'], correct:0, explanation:'"Il est impératif que + subjonctif": "respecte" — subjonctif shakli.' },
            { type:'vocabulary', question:'"Quintessence" de quelque chose est:', options:['Sa partie la moins importante','Son expression la plus pure','Sa définition technique','Son origine historique'], correct:1, explanation:'"Quintessence" — mohiyatning eng sof va to\'la ifodalanishi.' },
            { type:'grammar', question:'Or donc, ___ peut-on conclure de ces résultats?', options:['que','qu\'','quoi','dont'], correct:0, explanation:'"Que peut-on conclure?" — rasmiy, indirect question.' },
            { type:'vocabulary', question:'"Épistémologie" est l\'étude:', options:['Des lois naturelles','De la nature de la connaissance','Des structures sociales','Des mathématiques'], correct:1, explanation:'"Épistémologie" — bilim nazariyasi.' },
            { type:'grammar', question:'Les données laissent entendre ___ la théorie doit être révisée.', options:['que','si','dont','lequel'], correct:0, explanation:'"Laisser entendre que" — ...ni anglatmoqda.' },
            { type:'vocabulary', question:'"Immanent" signifie:', options:['Externe et imposé','Intrinsèque et inhérent','Temporaire','Inconnu'], correct:1, explanation:'"Immanent" — ichki, tug\'ma, mohiyatda mavjud bo\'lgan.' }
        ],
        C2: [
            { type:'grammar', question:'___ fût-il roi, il ne pourrait changer cela.', options:['Quand','Si','Même','Bien'], correct:2, explanation:'"Même fût-il" — Subjonctif imparfait, arxaik va adabiy uslub.' },
            { type:'vocabulary', question:'"Syncrétisme" désigne:', options:['Un conflit entre idées','Une fusion de croyances diverses','Une doctrine pure','Un rejet de tout système'], correct:1, explanation:'"Syncrétisme" — turli e\'tiqod va g\'oyalarni birlashtirish.' },
            { type:'grammar', question:'Que ___ qu\'il arrive, ne perdez pas courage.', options:['ce soit','c\'est','cela soit','c\'était'], correct:0, explanation:'"Quoi que ce soit" — nima bo\'lmasin, subjonctif bilan.' },
            { type:'vocabulary', question:'"Aporie" en philosophie est:', options:['Une solution simple','Une difficulté insoluble','Une thèse évidente','Un argument logique'], correct:1, explanation:'"Aporie" — hal qilib bo\'lmas qiyinchilik yoki qarama-qarshilik.' },
            { type:'grammar', question:'C\'est un problème auquel il ___ difficile de remédier.', options:['s\'avère','s\'avèrerait','s\'est avéré','s\'avérait'], correct:0, explanation:'"S\'avère" — hozirgi zamonning rasmiy ifodalanishi.' },
            { type:'vocabulary', question:'"Laconique" décrit un discours:', options:['Long et détaillé','Bref et concis','Ambigu','Technique'], correct:1, explanation:'"Laconique" — qisqa va lo\'nda, kam so\'z bilan ko\'p ma\'no.' },
            { type:'grammar', question:'Rare est ___ qui comprend ces nuances.', options:['celui','ceux','celui-là','cela'], correct:0, explanation:'"Rare est celui qui" — ularni tushunuvchi kamdan-kam.' },
            { type:'vocabulary', question:'"Pléonasme" est:', options:['Une contradiction','Une redondance d\'expression','Une métaphore','Un néologisme'], correct:1, explanation:'"Pléonasme" — bir xil ma\'noni takrorlash.' },
            { type:'grammar', question:'___ que l\'on analyse la situation, les problèmes subsistent.', options:['De quelque façon','Quelle que','Bien que','Quoi que'], correct:0, explanation:'"De quelque façon que" — qanday tahlil qilinmasin.' },
            { type:'vocabulary', question:'"Tautologie" en logique est:', options:['Un paradoxe','Un énoncé toujours vrai','Une hypothèse','Une analogie'], correct:1, explanation:'"Tautologie" — har qanday holatda ham to\'g\'ri bo\'lgan mantiqiy bayonot.' }
        ]
    }
};

// ============ UTILITY FUNCTIONS ============
function isFirebaseConfigured() {
    const cfg = FIREBASE_CONFIG || {};
    const required = ['apiKey', 'authDomain', 'projectId', 'appId'];
    const hasAllFields = required.every((k) => typeof cfg[k] === 'string' && cfg[k].trim() !== '');
    if (!hasAllFields) return false;

    const hasPlaceholders = required.some((k) => cfg[k].includes('YOUR_'));
    if (hasPlaceholders) return false;

    // Web API key format odatda "AIza..." bilan boshlanadi.
    return /^AIza[0-9A-Za-z_-]{20,}$/.test(cfg.apiKey);
}

function getHistoryKey() {
    return currentUser ? `${HISTORY_KEY}:${currentUser.uid}` : HISTORY_KEY;
}

function getProfileStorageKey() {
    return currentUser ? `${PROFILE_KEY}:${currentUser.uid}` : PROFILE_KEY;
}

function getQuestionCount(level) {
    return CEFR_QUESTION_COUNT[level] || 40;
}

function getQuestionBankKey(lang, level) {
    return `${QUESTION_BANK_KEY_PREFIX}:${lang}:${level}`;
}

// ============ QUESTION NORMALIZATION ============
function normalizeQuestions(list) {
    if (!Array.isArray(list)) return [];
    const clean = [];
    const seen = new Set();
    
    for (const q of list) {
        if (!q || typeof q !== 'object') continue;
        if (!q.question || !Array.isArray(q.options) || q.options.length !== 4) continue;
        if (typeof q.correct !== 'number' || q.correct < 0 || q.correct > 3) continue;
        
        const qText = String(q.question).trim();
        const optKey = q.options.map(opt => String(opt).trim().toLowerCase()).join('|');
        const uniqueId = `${qText.toLowerCase()}::${optKey}`;
        
        if (!uniqueId || seen.has(uniqueId)) continue;
        seen.add(uniqueId);
        
        clean.push({
            id: uniqueId,
            type: q.type || 'grammar',
            question: qText,
            options: q.options.map(opt => String(opt)),
            correct: q.correct,
            explanation: q.explanation ? String(q.explanation) : ''
        });
    }
    return clean;
}

// ============ SHUFFLE OPTIONS ============
function shuffleOptions(question) {
    const options = [...question.options];
    const correctIndex = question.correct;
    const correctAnswer = options[correctIndex];
    
    for (let i = options.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [options[i], options[j]] = [options[j], options[i]];
    }
    
    const newCorrectIndex = options.indexOf(correctAnswer);
    
    return {
        ...question,
        options: options,
        correct: newCorrectIndex
    };
}

// ============ RANDOM QUESTION SELECTION ============
function pickRandomQuestions(pool, count) {
    const uniquePool = normalizeQuestions(pool);
    const shuffled = [...uniquePool];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled.slice(0, Math.min(count, uniquePool.length));
}

// ============ LOAD QUESTIONS ============
async function loadQuestions() {
    const targetCount = getQuestionCount(currentLevel);

    document.getElementById('question-area').innerHTML = `
        <div class="loading-card">
            <div class="spinner"></div>
            <div class="loading-text">${currentLevel} darajasi uchun ${targetCount} ta savol tayyorlanmoqda...</div>
            <div class="loading-sub">Savollar bankidan tanlanmoqda...</div>
        </div>`;

    try {
        // To'g'ridan-to'g'ri QUESTION_BANK dan savollar olish
        let bank = QUESTION_BANK[currentLangCode]?.[currentLevel] || QUESTION_BANK.en.A1;
        
        // Savollarni normalize qilish
        bank = normalizeQuestions(bank);
        
        // Test uchun tasodifiy savollar tanlash
        questions = pickRandomQuestions(bank, targetCount);
        questions = questions.map(q => shuffleOptions(q));
        
        if (questions.length < Math.min(5, targetCount)) {
            // Agar yetarli savol bo'lmasa, takrorlash
            const tempQuestions = [];
            while (tempQuestions.length < targetCount) {
                for (let q of bank) {
                    if (tempQuestions.length >= targetCount) break;
                    tempQuestions.push({
                        ...q,
                        id: `${q.id}-${tempQuestions.length}`
                    });
                }
            }
            questions = tempQuestions.map(q => shuffleOptions(q));
        }
        
        console.log(`${questions.length} ta savol yuklandi (CEFR ${currentLevel})`);
        
    } catch (e) {
        console.error('Savollarni yuklashda xatolik:', e);
        // Fallback - oddiy savollar
        questions = [
            { type:'grammar', question:'My name ___ Anna.', options:['am','is','are','be'], correct:1, explanation:'"Is" u (she/he/it/name) bilan ishlatiladi.' },
            { type:'vocabulary', question:'What color is the sky?', options:['Red','Green','Blue','Yellow'], correct:2, explanation:'Osmon ko\'k rangda — "blue".' }
        ];
    }
}

// ============ USER STATISTICS ============
function calculateUserStats() {
    const history = JSON.parse(localStorage.getItem(getHistoryKey()) || '[]');
    
    if (!history.length) return null;
    
    const stats = {
        totalTests: history.length,
        averageScore: Math.round(history.reduce((sum, r) => sum + r.score, 0) / history.length),
        bestScore: Math.max(...history.map(r => r.score)),
        worstScore: Math.min(...history.map(r => r.score)),
        totalQuestions: history.reduce((sum, r) => sum + (r.totalQuestions || r.correct + r.wrong), 0),
        totalTime: history.reduce((sum, r) => sum + (r.estimatedTime || 0), 0),
        
        languageStats: Object.keys(LANG_INFO).map(lang => {
            const langTests = history.filter(r => r.lang === lang);
            return {
                lang: lang,
                name: LANG_INFO[lang].name,
                flag: LANG_INFO[lang].flag,
                count: langTests.length,
                avgScore: langTests.length ? Math.round(langTests.reduce((s, r) => s + r.score, 0) / langTests.length) : 0
            };
        }).filter(l => l.count > 0),
        
        levelStats: ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].map(level => {
            const levelTests = history.filter(r => r.cefr === level);
            return {
                level: level,
                count: levelTests.length,
                avgScore: levelTests.length ? Math.round(levelTests.reduce((s, r) => s + r.score, 0) / levelTests.length) : 0
            };
        }),
        
        strongestLevel: getStrongestLevel(history),
        weakestLevel: getWeakestLevel(history),
        weeklyTrend: getWeeklyTrend(history),
        currentStreak: calculateStreak(history),
        longestStreak: calculateLongestStreak(history)
    };
    
    return stats;
}

function getStrongestLevel(history) {
    const levelScores = {};
    history.forEach(r => {
        if (!levelScores[r.cefr]) {
            levelScores[r.cefr] = { total: 0, count: 0 };
        }
        levelScores[r.cefr].total += r.score;
        levelScores[r.cefr].count++;
    });
    
    let strongest = null;
    let highestAvg = 0;
    
    for (const [level, data] of Object.entries(levelScores)) {
        const avg = data.total / data.count;
        if (avg > highestAvg) {
            highestAvg = avg;
            strongest = level;
        }
    }
    
    return strongest;
}

function getWeakestLevel(history) {
    const levelScores = {};
    history.forEach(r => {
        if (!levelScores[r.cefr]) {
            levelScores[r.cefr] = { total: 0, count: 0 };
        }
        levelScores[r.cefr].total += r.score;
        levelScores[r.cefr].count++;
    });
    
    let weakest = null;
    let lowestAvg = 100;
    
    for (const [level, data] of Object.entries(levelScores)) {
        const avg = data.total / data.count;
        if (avg < lowestAvg) {
            lowestAvg = avg;
            weakest = level;
        }
    }
    
    return weakest;
}

function getWeeklyTrend(history) {
    const now = Date.now();
    const oneDay = 24 * 60 * 60 * 1000;
    const trend = [];
    
    for (let i = 6; i >= 0; i--) {
        const dayStart = now - (i * oneDay);
        const dayEnd = dayStart + oneDay;
        const dayTests = history.filter(r => r.timestamp >= dayStart && r.timestamp < dayEnd);
        
        trend.push({
            day: new Date(dayStart).toLocaleDateString('uz-UZ', { weekday: 'short' }),
            count: dayTests.length,
            avgScore: dayTests.length ? Math.round(dayTests.reduce((s, r) => s + r.score, 0) / dayTests.length) : 0
        });
    }
    
    return trend;
}

function calculateStreak(history) {
    if (!history.length) return 0;
    
    const oneDay = 24 * 60 * 60 * 1000;
    const today = new Date().setHours(0, 0, 0, 0);
    let streak = 0;
    
    const testDays = [...new Set(history.map(r => {
        const date = new Date(r.timestamp || Date.parse(r.date));
        return date.setHours(0, 0, 0, 0);
    }))].sort((a, b) => b - a);
    
    for (let i = 0; i < testDays.length; i++) {
        const expectedDay = today - (i * oneDay);
        if (Math.abs(testDays[i] - expectedDay) < oneDay) {
            streak++;
        } else {
            break;
        }
    }
    
    return streak;
}

function calculateLongestStreak(history) {
    if (!history.length) return 0;
    
    const oneDay = 24 * 60 * 60 * 1000;
    const testDays = [...new Set(history.map(r => {
        const date = new Date(r.timestamp || Date.parse(r.date));
        return date.setHours(0, 0, 0, 0);
    }))].sort((a, b) => a - b);
    
    let longestStreak = 1;
    let currentStreak = 1;
    
    for (let i = 1; i < testDays.length; i++) {
        if (testDays[i] - testDays[i-1] <= oneDay) {
            currentStreak++;
            longestStreak = Math.max(longestStreak, currentStreak);
        } else {
            currentStreak = 1;
        }
    }
    
    return longestStreak;
}

// ============ ACHIEVEMENT SYSTEM ============
const ACHIEVEMENTS = [
    { id: 'first_test', name: 'Birinchi qadam', icon: '🎯', description: 'Birinchi testni topshiring', condition: (stats) => stats.totalTests >= 1 },
    { id: 'perfect_score', name: 'Mukammal', icon: '🏅', description: '100% ball oling', condition: (stats, history) => history.some(r => r.score === 100) },
    { id: 'polyglot', name: 'Poliglot', icon: '🗣️', description: '3 xil tilda test topshiring', condition: (stats) => stats.languageStats.length >= 3 },
    { id: 'master_c2', name: 'C2 Master', icon: '👑', description: 'C2 darajasiga erishing', condition: (stats, history) => history.some(r => r.cefr === 'C2') },
    { id: 'streak_7', name: 'Hafta davomida', icon: '🔥', description: '7 kun ketma-ket test topshiring', condition: (stats) => stats.currentStreak >= 7 },
    { id: 'streak_30', name: 'Bir oy', icon: '⚡', description: '30 kun ketma-ket test topshiring', condition: (stats) => stats.currentStreak >= 30 },
    { id: 'hard_worker', name: 'Mehnatkash', icon: '💪', description: '500 ta savolga javob bering', condition: (stats) => stats.totalQuestions >= 500 },
    { id: 'scholar', name: 'Bilimdon', icon: '📚', description: '1000 ta savolga javob bering', condition: (stats) => stats.totalQuestions >= 1000 },
    { id: 'quick_learner', name: 'Tez o\'rganuvchi', icon: '🚀', description: '1 oyda 10 ta test topshiring', condition: (stats, history) => {
        const oneMonthAgo = Date.now() - (30 * 24 * 60 * 60 * 1000);
        return history.filter(r => r.timestamp >= oneMonthAgo).length >= 10;
    }},
    { id: 'all_levels', name: 'Barcha darajalar', icon: '🎓', description: 'Har bir darajada test topshiring', condition: (stats, history) => {
        const levels = new Set(history.map(r => r.level));
        return levels.size >= 6;
    }},
    { id: 'rising_star', name: 'Yulduz', icon: '⭐', description: '10 ta testda 90%+ ball oling', condition: (stats, history) => history.filter(r => r.score >= 90).length >= 10 },
    { id: 'expert', name: 'Mutaxassis', icon: '🔬', description: 'C1 darajasida 5 ta test topshiring', condition: (stats, history) => history.filter(r => r.cefr === 'C1').length >= 5 }
];

function checkAchievements() {
    const history = JSON.parse(localStorage.getItem(getHistoryKey()) || '[]');
    const stats = calculateUserStats();
    if (!stats) return [];
    
    const earnedAchievements = JSON.parse(localStorage.getItem(getAchievementKey()) || '[]');
    const newAchievements = [];
    
    ACHIEVEMENTS.forEach(achievement => {
        if (!earnedAchievements.includes(achievement.id) && achievement.condition(stats, history)) {
            earnedAchievements.push(achievement.id);
            newAchievements.push(achievement);
        }
    });
    
    if (newAchievements.length > 0) {
        localStorage.setItem(getAchievementKey(), JSON.stringify(earnedAchievements));
        showAchievementNotifications(newAchievements);
    }
    
    return newAchievements;
}

function getAchievementKey() {
    return currentUser ? `cefrAchievements:${currentUser.uid}` : 'cefrAchievements';
}

function showAchievementNotifications(achievements) {
    achievements.forEach((achievement, index) => {
        setTimeout(() => {
            const notification = document.createElement('div');
            notification.className = 'achievement-notification';
            notification.innerHTML = `
                <div class="achievement-icon">${achievement.icon}</div>
                <div class="achievement-content">
                    <div class="achievement-title">Yangi yutuq!</div>
                    <div class="achievement-name">${achievement.name}</div>
                    <div class="achievement-desc">${achievement.description}</div>
                </div>
            `;
            document.body.appendChild(notification);
            
            setTimeout(() => {
                notification.classList.add('show');
            }, 100);
            
            setTimeout(() => {
                notification.classList.remove('show');
                setTimeout(() => notification.remove(), 500);
            }, 5000);
        }, index * 1000);
    });
}

// ============ DAILY CHALLENGES ============
const DAILY_CHALLENGES = [
    { id: 'daily_1', name: 'Kunlik test', description: 'Bugun 1 ta test topshiring', reward: '10 XP', target: 1, type: 'test' },
    { id: 'daily_2', name: '30 ta savol', description: 'Bugun 30 ta savolga javob bering', reward: '20 XP', target: 30, type: 'questions' },
    { id: 'daily_3', name: '90%+ ball', description: 'Bugun 90% dan yuqori ball oling', reward: '25 XP', target: 90, type: 'score' }
];

function getDailyChallenges() {
    const today = new Date().toDateString();
    const stored = localStorage.getItem(getDailyKey());
    
    if (stored) {
        const data = JSON.parse(stored);
        if (data.date === today) {
            return data.challenges;
        }
    }
    
    const challenges = DAILY_CHALLENGES.map(ch => ({
        ...ch,
        progress: 0,
        completed: false,
        date: today
    }));
    
    const selected = challenges.sort(() => 0.5 - Math.random()).slice(0, 3);
    
    localStorage.setItem(getDailyKey(), JSON.stringify({
        date: today,
        challenges: selected
    }));
    
    return selected;
}

function updateDailyProgress(type, value) {
    const today = new Date().toDateString();
    const stored = localStorage.getItem(getDailyKey());
    
    if (!stored) return;
    
    const data = JSON.parse(stored);
    if (data.date !== today) return;
    
    let updated = false;
    
    data.challenges.forEach(ch => {
        if (!ch.completed) {
            if (ch.type === type) {
                ch.progress += value;
                if (ch.progress >= ch.target) {
                    ch.completed = true;
                    addXP(ch.reward);
                }
                updated = true;
            } else if (type === 'test' && ch.type === 'questions') {
                ch.progress += value;
                if (ch.progress >= ch.target) {
                    ch.completed = true;
                    addXP(ch.reward);
                }
                updated = true;
            }
        }
    });
    
    if (updated) {
        localStorage.setItem(getDailyKey(), JSON.stringify(data));
        if (document.getElementById('page-profile').classList.contains('active')) {
            renderEnhancedProfile();
        }
    }
}

function getDailyKey() {
    return currentUser ? `cefrDaily:${currentUser.uid}` : 'cefrDaily';
}

function addXP(amount) {
    const xpKey = currentUser ? `cefrXP:${currentUser.uid}` : 'cefrXP';
    const currentXP = parseInt(localStorage.getItem(xpKey) || '0');
    const newXP = currentXP + parseInt(amount);
    localStorage.setItem(xpKey, newXP.toString());
    
    checkLevelUp(currentXP, newXP);
}

function checkLevelUp(oldXP, newXP) {
    const oldLevel = Math.floor(oldXP / 100);
    const newLevel = Math.floor(newXP / 100);
    
    if (newLevel > oldLevel) {
        const notification = document.createElement('div');
        notification.className = 'achievement-notification';
        notification.innerHTML = `
            <div class="achievement-icon">⭐</div>
            <div class="achievement-content">
                <div class="achievement-title">Level Up!</div>
                <div class="achievement-name">Level ${newLevel}</div>
                <div class="achievement-desc">Tabriklaymiz! Yangi darajaga yetdingiz!</div>
            </div>
        `;
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.classList.add('show');
        }, 100);
        
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 500);
        }, 5000);
    }
}

// ============ PROFILE IMAGE FUNCTIONS ============
function getProfileImageKey() {
    return currentUser ? `cefrProfileImage:${currentUser.uid}` : 'cefrProfileImage';
}

function saveProfileImage(imageData) {
    try {
        localStorage.setItem(getProfileImageKey(), imageData);
        return true;
    } catch (e) {
        console.error('Rasm saqlashda xatolik:', e);
        return false;
    }
}

function loadProfileImage() {
    return localStorage.getItem(getProfileImageKey()) || null;
}

function triggerImageUpload() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.style.display = 'none';
    
    input.onchange = function(e) {
        const file = e.target.files[0];
        if (!file) return;
        
        if (file.size > 2 * 1024 * 1024) {
            alert('Rasm hajmi 2MB dan kichik bo\'lishi kerak!');
            return;
        }
        
        const reader = new FileReader();
        reader.onload = function(event) {
            const imageData = event.target.result;
            if (saveProfileImage(imageData)) {
                renderEnhancedProfile();
                showNotification('Rasm muvaffaqiyatli yuklandi!', 'success');
            } else {
                showNotification('Rasm yuklashda xatolik yuz berdi!', 'error');
            }
        };
        reader.readAsDataURL(file);
    };
    
    document.body.appendChild(input);
    input.click();
    document.body.removeChild(input);
}

function removeProfileImage() {
    if (confirm('Profil rasmini o\'chirishni tasdiqlaysizmi?')) {
        localStorage.removeItem(getProfileImageKey());
        renderEnhancedProfile();
        showNotification('Rasm o\'chirildi!', 'info');
    }
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-icon">${type === 'success' ? '✅' : type === 'error' ? '❌' : 'ℹ️'}</div>
        <div class="notification-message">${message}</div>
    `;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ============ RENDER QUESTION ============
function renderQuestion() {
    const q = questions[currentQ];
    const total = questions.length;
    
    document.getElementById('q-counter').textContent = `${currentQ + 1} / ${total}`;
    document.getElementById('progress-fill').style.width = `${((currentQ + 1) / total) * 100}%`;
    document.getElementById('next-btn').disabled = true;

    const letters = ['A', 'B', 'C', 'D'];
    const optionsHTML = q.options.map((opt, i) => `
        <div class="option" onclick="selectAnswer(${i})" id="opt-${i}">
            <div class="opt-letter">${letters[i]}</div>
            <div>${opt}</div>
        </div>
    `).join('');

    const qText = q.question.replace(/___/g, '<span class="blank">___</span>');

    document.getElementById('question-area').innerHTML = `
        <div class="q-card">
            <div class="q-type-label">${q.type === 'grammar' ? '📝 Grammatika' : q.type === 'vocabulary' ? '📚 Lug\'at' : '📖 O\'qish'}</div>
            <div class="q-text">${qText}</div>
            <div class="options">${optionsHTML}</div>
            <div class="explanation" id="explanation">
                <strong>💡 Izoh:</strong> ${q.explanation}
            </div>
        </div>
    `;
}

function selectAnswer(idx) {
    const opts = document.querySelectorAll('.option');
    if (opts[0].classList.contains('locked')) return;

    opts.forEach(o => o.classList.remove('selected'));
    opts[idx].classList.add('selected');
    answers[currentQ] = idx;

    const q = questions[currentQ];
    opts.forEach((o, i) => {
        o.classList.add('locked');
        if (i === idx && idx === q.correct) o.classList.add('correct');
        else if (i === idx && idx !== q.correct) o.classList.add('wrong');
    });

    document.getElementById('next-btn').disabled = false;
}

function nextQuestion() {
    if (currentQ < questions.length - 1) {
        currentQ++;
        renderQuestion();
    } else {
        showResults();
    }
}

// ============ SHOW RESULTS ============
function showResults() {
    const correct = answers.filter((ans, i) => ans === questions[i].correct).length;
    const total = questions.length;
    const pct = Math.round((correct / total) * 100);

    const levels = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
    const idx = levels.indexOf(currentLevel);
    let cefrIdx;
    
    if (pct >= 90) {
        cefrIdx = Math.min(idx + 1, 5);
    } else if (pct >= 80) {
        cefrIdx = idx;
    } else if (pct >= 65) {
        cefrIdx = Math.max(idx - 1, 0);
    } else if (pct >= 50) {
        cefrIdx = Math.max(idx - 2, 0);
    } else {
        cefrIdx = 0;
    }
    
    const cefrResult = levels[cefrIdx];
    const info = LEVEL_INFO[cefrResult] || LEVEL_INFO[currentLevel];

    const estimatedTime = Math.round(total * 1.2);

    const record = {
        lang: currentLangCode,
        level: currentLevel,
        cefr: cefrResult,
        score: pct,
        correct: correct,
        wrong: total - correct,
        totalQuestions: total,
        estimatedTime: estimatedTime,
        date: new Date().toLocaleString('uz-UZ'),
        timestamp: Date.now()
    };
    
    const history = JSON.parse(localStorage.getItem(getHistoryKey()) || '[]');
    history.unshift(record);
    
    if (history.length > 50) {
        history.pop();
    }
    
    localStorage.setItem(getHistoryKey(), JSON.stringify(history));

    const deg = (pct / 100) * 360;
    document.getElementById('result-circle').style.background =
        `conic-gradient(${info.color} ${deg}deg, var(--border) ${deg}deg)`;

    document.getElementById('result-percent').textContent = pct + '%';
    document.getElementById('result-level').textContent = cefrResult;
    document.getElementById('result-level').style.color = info.color;
    document.getElementById('result-title').textContent = info.title;
    document.getElementById('result-desc').textContent = info.desc;
    document.getElementById('res-lang').textContent = LANG_INFO[currentLangCode].name;
    document.getElementById('res-level-tested').textContent = currentLevel;
    document.getElementById('res-correct').textContent = correct;
    document.getElementById('res-wrong').textContent = total - correct;
    document.getElementById('res-cefr').textContent = cefrResult;

    // Skills bo'limini ko'rsatish (Speaking, Reading, Writing)
    renderSkillsSection(cefrResult);

    showPage('result');

    
    // Yangi yutuqlarni tekshirish
    checkAchievements();
    
    // Daily challenge progress yangilash
    updateDailyProgress('test', 1);
    updateDailyProgress('questions', total);
    if (pct >= 90) updateDailyProgress('score', pct);
}

// ============ SKILLS SECTION RENDERER ============
function renderSkillsSection(cefrLevel) {
    const el = document.getElementById('result-skills-section');
    if (!el) return;
    
    const lang = currentLangCode;
    const skills = CEFR_SKILLS[lang]?.[cefrLevel] || CEFR_SKILLS['en']?.[cefrLevel];
    if (!skills) { el.innerHTML = ''; return; }
    
    const levelColor = LEVEL_INFO[cefrLevel]?.color || '#6366f1';
    
    // Til bo'yicha sarlavhalar
    const labels = {
        en: { title: 'Your CEFR Skills', speaking: '🗣️ Speaking', reading: '📖 Reading', writing: '✍️ Writing' },
        ru: { title: 'Ваши навыки CEFR', speaking: '🗣️ Говорение', reading: '📖 Чтение', writing: '✍️ Письмо' },
        de: { title: 'Ihre CEFR-Kompetenzen', speaking: '🗣️ Sprechen', reading: '📖 Lesen', writing: '✍️ Schreiben' },
        fr: { title: 'Vos compétences CEFR', speaking: '🗣️ Expression orale', reading: '📖 Lecture', writing: '✍️ Expression écrite' }
    };
    const lbl = labels[lang] || labels.en;
    
    el.innerHTML = `
        <div class="skills-section">
            <div class="skills-header">
                <span class="skills-badge" style="background:${levelColor}22;color:${levelColor};border:1px solid ${levelColor}44">${cefrLevel}</span>
                <h3 class="skills-title">${lbl.title}</h3>
            </div>
            <div class="skill-card">
                <div class="skill-card-icon" style="background:${levelColor}18">🗣️</div>
                <div class="skill-card-body">
                    <div class="skill-card-label">${lbl.speaking.replace('🗣️ ','')}</div>
                    <div class="skill-card-text">${skills.speaking.text}</div>
                </div>
                <div class="skill-level-tag" style="color:${levelColor};border-color:${levelColor}55">${cefrLevel}</div>
            </div>
            <div class="skill-card">
                <div class="skill-card-icon" style="background:${levelColor}18">📖</div>
                <div class="skill-card-body">
                    <div class="skill-card-label">${lbl.reading.replace('📖 ','')}</div>
                    <div class="skill-card-text">${skills.reading.text}</div>
                </div>
                <div class="skill-level-tag" style="color:${levelColor};border-color:${levelColor}55">${cefrLevel}</div>
            </div>
            <div class="skill-card">
                <div class="skill-card-icon" style="background:${levelColor}18">✍️</div>
                <div class="skill-card-body">
                    <div class="skill-card-label">${lbl.writing.replace('✍️ ','')}</div>
                    <div class="skill-card-text">${skills.writing.text}</div>
                </div>
                <div class="skill-level-tag" style="color:${levelColor};border-color:${levelColor}55">${cefrLevel}</div>
            </div>
        </div>`;
}

// ============ PAGE NAVIGATION ============
function showPage(id) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    document.getElementById('page-' + id).classList.add('active');
}

function goHome() {
    showPage('home');
    document.getElementById('home-nav').classList.add('active');
}

function selectLang(lang) {
    currentLangCode = lang;
    document.getElementById('level-select-title').textContent = 
        LANG_INFO[lang].flag + ' ' + LANG_INFO[lang].name + ' — Daraja tanlang';
    showPage('level');
}

async function startTest(level) {
    currentLevel = level;
    questions = [];
    currentQ = 0;
    answers = [];
    
    showPage('test');
    document.getElementById('test-lang-tag').textContent = LANG_INFO[currentLangCode].tag;
    document.getElementById('test-level-tag').textContent = level;
    
    await loadQuestions();
    renderQuestion();
}

function retakeTest() { 
    startTest(currentLevel); 
}

// ============ HISTORY FUNCTIONS ============
function renderHistory() {
    const history = JSON.parse(localStorage.getItem(getHistoryKey()) || '[]');
    const el = document.getElementById('history-content');
    
    if (!history.length) {
        el.innerHTML = `<div class="history-empty"><div class="icon">📭</div><p>Hozircha testlar yo'q</p></div>`;
        return;
    }
    
    const totalTests = history.length;
    const avgScore = Math.round(history.reduce((sum, r) => sum + r.score, 0) / totalTests);
    const bestScore = Math.max(...history.map(r => r.score));
    const totalQuestions = history.reduce((sum, r) => sum + (r.totalQuestions || r.correct + r.wrong), 0);
    
    el.innerHTML = `
        <div class="history-stats">
            <div class="stat-card">
                <span class="stat-label">Jami testlar</span>
                <span class="stat-value">${totalTests}</span>
            </div>
            <div class="stat-card">
                <span class="stat-label">O'rtacha ball</span>
                <span class="stat-value">${avgScore}%</span>
            </div>
            <div class="stat-card">
                <span class="stat-label">Eng yaxshi</span>
                <span class="stat-value">${bestScore}%</span>
            </div>
            <div class="stat-card">
                <span class="stat-label">Jami savollar</span>
                <span class="stat-value">${totalQuestions}</span>
            </div>
        </div>
        <div class="history-list">
            ${history.map((r, index) => {
                const date = new Date(r.timestamp || Date.parse(r.date));
                const formattedDate = date.toLocaleDateString('uz-UZ', {
                    day: '2-digit',
                    month: '2-digit',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                });
                
                return `
                <div class="history-item">
                    <div class="history-left">
                        <div class="history-flag">${LANG_INFO[r.lang]?.flag || '🌍'}</div>
                        <div class="history-info">
                            <h4>${LANG_INFO[r.lang]?.name || r.lang} — ${r.level} darajasi</h4>
                            <p>
                                <span class="badge ${r.cefr.startsWith('A') ? 'badge-a' : r.cefr.startsWith('B') ? 'badge-b' : 'badge-c'}">
                                    ${r.cefr}
                                </span>
                                <span class="history-details">• ${r.correct}/${r.totalQuestions || r.correct + r.wrong} to'g'ri • ${r.score}%</span>
                            </p>
                        </div>
                    </div>
                    <div class="history-right">
                        <div class="history-score">${r.score}%</div>
                        <div class="history-date">${formattedDate}</div>
                    </div>
                </div>
            `}).join('')}
        </div>
    `;
}

function showHistory() {
    showPage('history');
    document.getElementById('history-nav').classList.add('active');
    renderHistory();
}

function clearHistory() {
    if (confirm('Tarixni tozalashni tasdiqlaysizmi?')) {
        localStorage.removeItem(getHistoryKey());
        renderHistory();
    }
}

// ============ PROFILE PAGE IMPROVEMENT ============
function renderEnhancedProfile() {
    const stats = calculateUserStats();
    const achievements = JSON.parse(localStorage.getItem(getAchievementKey()) || '[]');
    const dailyChallenges = getDailyChallenges();
    const xp = parseInt(localStorage.getItem(currentUser ? `cefrXP:${currentUser.uid}` : 'cefrXP') || '0');
    const level = Math.floor(xp / 100) + 1;
    const nextLevelXP = (level) * 100;
    const progress = (xp % 100) / 100 * 100;
    
    const profileImage = loadProfileImage();
    
    const profileHTML = `
        <div class="profile-enhanced">
            <div class="profile-header">
                <div class="profile-avatar-container">
                    <div class="profile-avatar" onclick="triggerImageUpload()" title="Rasmni o'zgartirish uchun bosing">
                        ${profileImage ? 
                            `<img src="${profileImage}" alt="Profile" class="profile-image">` : 
                            `<div class="avatar-circle">
                                <span class="avatar-emoji">${getLevelEmoji(level)}</span>
                            </div>`
                        }
                        <div class="avatar-overlay">
                            <span class="avatar-edit-icon">📷</span>
                        </div>
                    </div>
                    ${profileImage ? `
                        <button class="avatar-remove-btn" onclick="removeProfileImage()" title="Rasmni o'chirish">
                            <span class="remove-icon">🗑️</span>
                        </button>
                    ` : ''}
                </div>
                <div class="profile-info">
                    <div class="profile-name-row">
                        <h2 id="profile-display-name">${getFullName()}</h2>
                        <button class="name-edit-btn" onclick="toggleNameEdit()" title="Tahrirlash">✏️</button>
                    </div>
                    <div id="profile-name-edit" style="display:none;" class="name-edit-form">
                        <input type="text" id="edit-firstname" placeholder="Ism" value="${loadUserName().firstName || ''}" />
                        <input type="text" id="edit-lastname" placeholder="Familiya" value="${loadUserName().lastName || ''}" />
                        <div class="name-edit-btns">
                            <button class="btn btn-primary" style="padding:6px 14px;font-size:13px;" onclick="saveNameEdit()">Saqlash</button>
                            <button class="btn btn-ghost" style="padding:6px 14px;font-size:13px;" onclick="toggleNameEdit()">Bekor</button>
                        </div>
                    </div>
                    <div style="font-size:12px;color:var(--muted);margin-bottom:4px;">${currentUser?.email || ''}</div>
                    <div class="level-badge">Level ${level}</div>
                    <div class="xp-bar">
                        <div class="xp-progress" style="width: ${progress}%"></div>
                    </div>
                    <div class="xp-text">${xp} / ${nextLevelXP} XP</div>
                </div>
            </div>
            
            <div class="stats-grid">
                <div class="stat-card">
                    <div class="stat-icon">📊</div>
                    <div class="stat-value">${stats?.totalTests || 0}</div>
                    <div class="stat-label">Testlar</div>
                </div>
                <div class="stat-card">
                    <div class="stat-icon">📝</div>
                    <div class="stat-value">${stats?.totalQuestions || 0}</div>
                    <div class="stat-label">Savollar</div>
                </div>
                <div class="stat-card">
                    <div class="stat-icon">⭐</div>
                    <div class="stat-value">${stats?.averageScore || 0}%</div>
                    <div class="stat-label">O'rtacha</div>
                </div>
                <div class="stat-card">
                    <div class="stat-icon">🔥</div>
                    <div class="stat-value">${stats?.currentStreak || 0}</div>
                    <div class="stat-label">Seriya</div>
                </div>
            </div>
            
            <div class="daily-section">
                <h3>Kunlik challenge 📅</h3>
                <div class="challenges-list">
                    ${dailyChallenges.map(ch => `
                        <div class="challenge-item ${ch.completed ? 'completed' : ''}">
                            <div class="challenge-icon">${ch.completed ? '✅' : '🎯'}</div>
                            <div class="challenge-content">
                                <div class="challenge-name">${ch.name}</div>
                                <div class="challenge-progress">
                                    <div class="progress-bar">
                                        <div class="progress-fill" style="width: ${(ch.progress / ch.target) * 100}%"></div>
                                    </div>
                                    <span class="progress-text">${ch.progress}/${ch.target}</span>
                                </div>
                            </div>
                            <div class="challenge-reward">${ch.reward}</div>
                        </div>
                    `).join('')}
                </div>
            </div>
            
            <div class="achievements-section">
                <h3>Yutuqlar 🏆 <span class="achievement-count">${achievements.length}/${ACHIEVEMENTS.length}</span></h3>
                <div class="achievements-grid">
                    ${ACHIEVEMENTS.slice(0, 6).map(ach => {
                        const earned = achievements.includes(ach.id);
                        return `
                            <div class="achievement-card ${earned ? 'earned' : 'locked'}">
                                <div class="achievement-icon">${ach.icon}</div>
                                <div class="achievement-name">${ach.name}</div>
                                ${!earned ? '<div class="achievement-lock">🔒</div>' : ''}
                            </div>
                        `;
                    }).join('')}
                    ${achievements.length > 6 ? '<div class="more-achievements">+' + (achievements.length - 6) + '</div>' : ''}
                </div>
            </div>
            
            <div class="language-stats">
                <h3>Tillar bo'yicha natijalar 🌍</h3>
                <div class="lang-progress-list">
                    ${(stats?.languageStats || []).map(l => `
                        <div class="lang-progress-item">
                            <span class="lang-flag">${l.flag}</span>
                            <span class="lang-name">${l.name}</span>
                            <span class="lang-count">${l.count} ta test</span>
                            <span class="lang-score">${l.avgScore}%</span>
                            <div class="lang-bar">
                                <div class="lang-bar-fill" style="width: ${l.avgScore}%"></div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
            
            <div class="quick-actions">
                <button class="btn btn-primary" onclick="quickTest()">⚡ Tezkor test</button>
                <button class="btn btn-ghost" onclick="shareProgress()">📤 Ulashish</button>
            </div>
        </div>
    `;
    
    const dataWrap = document.getElementById('profile-data-wrap');
    if (dataWrap) {
        dataWrap.innerHTML = profileHTML;
    }
}

function getLevelEmoji(level) {
    if (level >= 20) return '👑';
    if (level >= 15) return '🌟';
    if (level >= 10) return '⭐';
    if (level >= 5) return '✨';
    return '🌱';
}

function quickTest() {
    const levels = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
    const randomLevel = levels[Math.floor(Math.random() * levels.length)];
    selectLang(currentLangCode || 'en');
    startTest(randomLevel);
}

function shareProgress() {
    const stats = calculateUserStats();
    const text = `Men CEFR Test Hub'da ${stats?.totalTests || 0} ta test topshirdim va o'rtacha ${stats?.averageScore || 0}% ball oldim! 🎯 Siz ham sinab ko'ring!`;
    
    if (navigator.share) {
        navigator.share({
            title: 'CEFR Test Hub',
            text: text,
            url: window.location.href
        });
    } else {
        navigator.clipboard.writeText(text);
        alert('Matn nusxalandi!');
    }
}

// ============ AUTH FUNCTIONS ============
function getLocalUsers() {
    return JSON.parse(localStorage.getItem(LOCAL_AUTH_USERS_KEY) || '[]');
}

function setLocalUsers(users) {
    localStorage.setItem(LOCAL_AUTH_USERS_KEY, JSON.stringify(users));
}

function setLocalSession(user) {
    localStorage.setItem(LOCAL_AUTH_SESSION_KEY, JSON.stringify(user));
}

function clearLocalSession() {
    localStorage.removeItem(LOCAL_AUTH_SESSION_KEY);
}


// ============ USER NAME FUNCTIONS ============
function getUserNameKey() {
    return currentUser ? `${USER_NAME_KEY}:${currentUser.uid}` : USER_NAME_KEY;
}
function saveUserName(firstName, lastName) {
    localStorage.setItem(getUserNameKey(), JSON.stringify({ firstName, lastName }));
}
function loadUserName() {
    try { return JSON.parse(localStorage.getItem(getUserNameKey()) || '{}'); } catch(e) { return {}; }
}
function getFullName() {
    const d = loadUserName();
    if (!d.firstName && !d.lastName) return currentUser?.email?.split('@')[0] || 'Foydalanuvchi';
    return (d.firstName + ' ' + (d.lastName || '')).trim();
}

function setAuthModeUI() {
    const isLogin = authMode === 'login';
    document.getElementById('auth-title').textContent = isLogin ? 'Kirish' : "Ro'yxatdan o'tish";
    document.getElementById('auth-sub').textContent = isLogin ? 'Akkauntingizga kiring' : 'Ism, familiya va email kiriting';
    document.getElementById('auth-main-btn').textContent = isLogin ? 'Kirish' : "Ro'yxatdan o'tish";
    document.getElementById('auth-switch-btn').textContent = isLogin ? "Akkaunt yo'qmi? Ro'yxatdan o'ting" : 'Akkauntingiz bormi? Kirish';
    const ng = document.getElementById('auth-name-group');
    const lg = document.getElementById('auth-lastname-group');
    if (ng) ng.style.display = isLogin ? 'none' : 'block';
    if (lg) lg.style.display = isLogin ? 'none' : 'block';
    setGoogleAuthUI();
    setAuthMessage('');
}

function toggleAuthMode() {
    authMode = authMode === 'login' ? 'signup' : 'login';
    setAuthModeUI();
}

function setAuthMessage(msg, isError = false, isOk = false) {
    const el = document.getElementById('auth-msg');
    if (!el) return;
    el.textContent = msg;
    el.className = `auth-msg${isError ? ' error' : ''}${isOk ? ' ok' : ''}`;
}

function refreshProfileView() {
    const authWrap = document.getElementById('profile-auth-wrap');
    const dataWrap = document.getElementById('profile-data-wrap');
    if (!authWrap || !dataWrap) return;
    if (currentUser) {
        authWrap.style.display = 'none';
        dataWrap.style.display = 'grid';
        renderEnhancedProfile();
    } else {
        dataWrap.style.display = 'none';
        authWrap.style.display = 'block';
        setAuthModeUI();
    }
}

async function submitAuth() {
    const email = document.getElementById('auth-email').value.trim();
    const pass = document.getElementById('auth-pass').value;
    
    if (!email || !pass) {
        setAuthMessage('Email va parolni kiriting.', true);
        return;
    }
    
    if (!auth) {
        const users = getLocalUsers();
        if (authMode === 'signup') {
            if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
                setAuthMessage('Bu email bilan akkaunt mavjud.', true);
                return;
            }
            const firstName = (document.getElementById('auth-firstname')?.value || '').trim();
            const lastName = (document.getElementById('auth-lastname')?.value || '').trim();
            if (!firstName || !lastName) {
                setAuthMessage('Ism va familiyangizni kiriting.', true);
                return;
            }
            const user = { uid: `local_${Date.now()}`, email, password: pass, firstName, lastName };
            users.push(user);
            setLocalUsers(users);
            const sessionUser = { uid: user.uid, email: user.email, firstName, lastName, provider: 'local' };
            setLocalSession(sessionUser);
            currentUser = sessionUser;
            saveUserName(firstName, lastName);
            updateAuthNav();
            setAuthMessage('Akkaunt yaratildi!', false, true);
            showProfile();
            return;
        }
        
        const found = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === pass);
        if (!found) {
            setAuthMessage('Email yoki parol noto`g`ri.', true);
            return;
        }
        const sessionUser = { uid: found.uid, email: found.email, firstName: found.firstName || '', lastName: found.lastName || '', provider: 'local' };
        setLocalSession(sessionUser);
        currentUser = sessionUser;
        if (found.firstName) saveUserName(found.firstName, found.lastName || '');
        updateAuthNav();
        setAuthMessage('Muvaffaqiyatli kirdingiz!', false, true);
        showProfile();
        return;
    }
    
    try {
        if (authMode === 'login') {
            await auth.signInWithEmailAndPassword(email, pass);
            setAuthMessage('Muvaffaqiyatli kirdingiz.', false, true);
        } else {
            await auth.createUserWithEmailAndPassword(email, pass);
            setAuthMessage('Akkaunt yaratildi.', false, true);
        }
        showProfile();
    } catch (err) {
        setAuthMessage(err?.message || 'Kirishda xatolik.', true);
    }
}

async function loginWithGoogle() {
    if (!auth) {
        setAuthMessage('Google kirish hozircha mavjud emas.', true);
        return;
    }
    try {
        const provider = new firebase.auth.GoogleAuthProvider();
        await auth.signInWithPopup(provider);
        setAuthMessage('Google orqali kirildi.', false, true);
        goHome();
    } catch (err) {
        setAuthMessage(err?.message || 'Google kirishda xatolik.', true);
    }
}

async function logoutUser() {
    if (!auth) {
        clearLocalSession();
        currentUser = null;
        updateAuthNav();
        goHome();
        return;
    }
    await auth.signOut();
    goHome();
}

function updateAuthNav() {
    const hasUser = !!currentUser;
    document.getElementById('auth-logout-nav').style.display = hasUser ? 'inline-flex' : 'none';
    document.getElementById('auth-user-chip').style.display = hasUser ? 'inline-flex' : 'none';
    document.getElementById('auth-user-chip').textContent = hasUser ? (getFullName() || currentUser.email || 'User') : '';
    refreshProfileView();
}

function initFirebaseAuth() {
    if (!isFirebaseConfigured()) {
        currentUser = JSON.parse(localStorage.getItem(LOCAL_AUTH_SESSION_KEY) || 'null');
        setGoogleAuthUI();
        updateAuthNav();
        return;
    }
    firebase.initializeApp(FIREBASE_CONFIG);
    auth = firebase.auth();
    setGoogleAuthUI();
    auth.onAuthStateChanged((user) => {
        currentUser = user || null;
        updateAuthNav();
    });
}

function setGoogleAuthUI() {
    const googleBtn = document.getElementById('auth-google-btn');
    const sep = document.getElementById('auth-sep');
    if (!googleBtn || !sep) return;
    const enabled = isFirebaseConfigured();
    googleBtn.style.display = enabled ? 'inline-flex' : 'none';
    sep.style.display = enabled ? 'flex' : 'none';
}

function showProfile() {
    showPage('profile');
    document.getElementById('profile-nav').classList.add('active');
    refreshProfileView();
}


// ============ CERTIFICATE FUNCTIONS ============
let _certData = null;

function openCertificate() {
    const overlay = document.getElementById('cert-overlay');
    if (!overlay) return;

    const langName = LANG_INFO[currentLangCode]?.name || currentLangCode;
    const langFlag = LANG_INFO[currentLangCode]?.flag || '';
    const correct = answers.filter((ans, i) => ans === questions[i].correct).length;
    const total = questions.length;
    const pct = Math.round((correct / total) * 100);
    const levels = ['A1','A2','B1','B2','C1','C2'];
    const idx = levels.indexOf(currentLevel);
    let cefrIdx = idx;
    if (pct >= 90) cefrIdx = Math.min(idx+1,5);
    else if (pct >= 80) cefrIdx = idx;
    else if (pct >= 65) cefrIdx = Math.max(idx-1,0);
    else if (pct >= 50) cefrIdx = Math.max(idx-2,0);
    else cefrIdx = 0;
    const cefrResult = levels[cefrIdx];
    const info = LEVEL_INFO[cefrResult];
    const fullName = getFullName();
    const dateStr = new Date().toLocaleDateString('uz-UZ', { year:'numeric', month:'long', day:'numeric' });
    const certId = 'CEFR-' + Date.now().toString(36).toUpperCase();

    _certData = { langName, langFlag, cefrResult, info, fullName, dateStr, certId, pct };

    const certColor  = cefrResult.startsWith('A') ? '#10b981' : cefrResult.startsWith('B') ? '#f59e0b' : '#ef4444';
    const certColor2 = cefrResult.startsWith('A') ? '#059669' : cefrResult.startsWith('B') ? '#d97706' : '#dc2626';

    document.getElementById('cert-wrapper').innerHTML = `
        <div class="certificate" id="certificate-canvas">
            <div class="cert-corner cert-tl" style="border-color:${certColor}"></div>
            <div class="cert-corner cert-tr" style="border-color:${certColor}"></div>
            <div class="cert-corner cert-bl" style="border-color:${certColor}"></div>
            <div class="cert-corner cert-br" style="border-color:${certColor}"></div>
            <div class="cert-glow" style="background:radial-gradient(circle,${certColor}18 0%,transparent 70%)"></div>

            <div class="cert-header">
                <div class="cert-line" style="background:linear-gradient(90deg,transparent,${certColor}60)"></div>
                <span class="cert-brand">CEFRHub</span>
                <div class="cert-line" style="background:linear-gradient(90deg,${certColor}60,transparent)"></div>
            </div>
            <div class="cert-subtitle">Sertifikat &nbsp;·&nbsp; Certificate of Achievement</div>

            <div class="cert-badge" style="border-color:${certColor};background:linear-gradient(135deg,${certColor}22,${certColor2}11);box-shadow:0 0 30px ${certColor}44">
                <span class="cert-badge-text" style="color:${certColor};text-shadow:0 0 15px ${certColor}">${cefrResult}</span>
            </div>

            <div class="cert-given">Ushbu sertifikat</div>
            <div class="cert-name">${fullName}</div>
            <div class="cert-to">ga berildi</div>

            <div class="cert-divider" style="background:linear-gradient(90deg,transparent,${certColor}40,transparent)"></div>

            <div class="cert-info-row">
                <div class="cert-info-item">
                    <div class="cert-info-label">Til</div>
                    <div class="cert-info-val">${langFlag} ${langName}</div>
                </div>
                <div class="cert-info-item">
                    <div class="cert-info-label">Daraja</div>
                    <div class="cert-info-val" style="color:${certColor}">${cefrResult} · ${info.title}</div>
                </div>
                <div class="cert-info-item">
                    <div class="cert-info-label">Ball</div>
                    <div class="cert-info-val">${pct}%</div>
                </div>
            </div>

            <div class="cert-divider" style="background:linear-gradient(90deg,transparent,${certColor}40,transparent)"></div>

            <div class="cert-footer">
                <div>
                    <div class="cert-footer-label">Sertifikat ID</div>
                    <div class="cert-footer-val cert-mono">${certId}</div>
                </div>
                <div style="text-align:center;">
                    <div style="font-size:24px;margin-bottom:2px;">🏆</div>
                    <div class="cert-footer-brand" style="color:${certColor}">CEFR HUB</div>
                </div>
                <div style="text-align:right;">
                    <div class="cert-footer-label">Sana</div>
                    <div class="cert-footer-val">${dateStr}</div>
                </div>
            </div>
        </div>
    `;

    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeCertificate(e) {
    if (e && e.target !== document.getElementById('cert-overlay')) return;
    document.getElementById('cert-overlay').classList.remove('active');
    document.body.style.overflow = '';
}

async function downloadCertificate() {
    try {
        if (typeof html2canvas === 'undefined') {
            const s = document.createElement('script');
            s.src = 'https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js';
            document.head.appendChild(s);
            await new Promise(res => { s.onload = res; });
        }
        const el = document.getElementById('certificate-canvas');
        const c = await html2canvas(el, { backgroundColor: '#0a0f20', scale: 2, useCORS: true, logging: false });
        const link = document.createElement('a');
        const name = (_certData?.fullName || 'certificate').replace(/\s+/g,'_');
        link.download = `CEFR_Sertifikat_${name}_${_certData?.cefrResult || ''}.png`;
        link.href = c.toDataURL('image/png');
        link.click();
        showNotification('Sertifikat yuklab olindi! ✅', 'success');
    } catch(err) {
        showNotification('Yuklab olishda xatolik. Screenshot oling.', 'error');
    }
}


// ============ NAME EDIT FUNCTIONS ============
function toggleNameEdit() {
    const form = document.getElementById('profile-name-edit');
    const display = document.getElementById('profile-display-name');
    if (!form) return;
    const isHidden = form.style.display === 'none';
    form.style.display = isHidden ? 'block' : 'none';
    if (display) display.style.display = isHidden ? 'none' : 'block';
}

function saveNameEdit() {
    const firstName = (document.getElementById('edit-firstname')?.value || '').trim();
    const lastName  = (document.getElementById('edit-lastname')?.value || '').trim();
    if (!firstName && !lastName) {
        showNotification('Ism yoki familiyani kiriting.', 'error');
        return;
    }
    saveUserName(firstName, lastName);
    // Update session
    if (currentUser) {
        currentUser.firstName = firstName;
        currentUser.lastName  = lastName;
        setLocalSession(currentUser);
    }
    updateAuthNav();
    renderEnhancedProfile();
    showNotification('Ism muvaffaqiyatli saqlandi! ✅', 'success');
}

// ============ BOOTSTRAP ============
initFirebaseAuth();
updateAuthNav();

// ============================================================
//  CHALLENGES & FRIENDS/DUEL SYSTEM
// ============================================================

// ---- KEYS ----
function getChallengeKey()  { return currentUser ? `cefrChallenges:${currentUser.uid}` : 'cefrChallenges'; }
function getFriendsKey()    { return currentUser ? `cefrFriends:${currentUser.uid}`    : 'cefrFriends'; }
function getDuelKey()       { return currentUser ? `cefrDuels:${currentUser.uid}`      : 'cefrDuels'; }
function getGlobalUsersKey(){ return 'cefrAllUsers'; }

// Register user in global list so friends can find them
function registerGlobalUser() {
    if (!currentUser) return;
    const all = JSON.parse(localStorage.getItem(getGlobalUsersKey()) || '[]');
    const idx = all.findIndex(u => u.uid === currentUser.uid);
    const entry = {
        uid: currentUser.uid,
        email: currentUser.email,
        name: getFullName(),
        xp: parseInt(localStorage.getItem(currentUser ? `cefrXP:${currentUser.uid}` : 'cefrXP') || '0'),
        lastSeen: Date.now()
    };
    if (idx >= 0) all[idx] = entry; else all.push(entry);
    localStorage.setItem(getGlobalUsersKey(), JSON.stringify(all));
}

// ================================================================
//  CHALLENGES PAGE
// ================================================================
const CHALLENGE_DEFINITIONS = [
    // Daily
    { id:'d1', type:'daily', icon:'🌅', title:'Kunlik issinish',    desc:'Bugun 1 ta test topshiring',              goal:1,   metric:'tests',    reward:15,  xpTag:'XP' },
    { id:'d2', type:'daily', icon:'📝', title:'30 savol bajari',    desc:'Bugun 30 ta savolga javob bering',        goal:30,  metric:'questions', reward:25,  xpTag:'XP' },
    { id:'d3', type:'daily', icon:'🎯', title:'Aniqlik ustasi',     desc:'Bugun 80%+ ball bilan test tugatish',     goal:1,   metric:'score80',   reward:30,  xpTag:'XP' },
    { id:'d4', type:'daily', icon:'🔥', title:'Ikki til',           desc:'Bugun 2 xil tilda test topshiring',      goal:2,   metric:'langs',     reward:40,  xpTag:'XP' },
    // Weekly
    { id:'w1', type:'weekly', icon:'📚', title:'Haftalik qahramonlik', desc:'Bu hafta 5 ta test topshiring',       goal:5,   metric:'tests',    reward:100, xpTag:'XP' },
    { id:'w2', type:'weekly', icon:'💎', title:'Barcha darajalar',   desc:'Bu hafta A1 dan C1 gacha test topshiring', goal:5, metric:'levels',  reward:150, xpTag:'XP' },
    { id:'w3', type:'weekly', icon:'🏆', title:'Haftalik champion',  desc:'Bu hafta 90%+ ball × 3 ta test',        goal:3,   metric:'score90',  reward:120, xpTag:'XP' },
    { id:'w4', type:'weekly', icon:'🌍', title:'Poliglot',           desc:'Bu hafta 3 xil tilda test topshiring',  goal:3,   metric:'langs',    reward:200, xpTag:'XP' },
    // Special
    { id:'s1', type:'special', icon:'⚡', title:'Tezkor challenger',  desc:'1 daqiqada 10 ta test topshiring (sessiya)', goal:10, metric:'session_tests', reward:300, xpTag:'XP' },
    { id:'s2', type:'special', icon:'👑', title:'C2 Master',          desc:'C2 darajasida 90%+ ball olish',           goal:1,  metric:'c2_90',    reward:500, xpTag:'XP' },
    { id:'s3', type:'special', icon:'🎓', title:"Til professori",     desc:'Barcha 4 tilda test topshiring',          goal:4,  metric:'all_langs', reward:400, xpTag:'XP' },
];

function loadChallengeProgress() {
    return JSON.parse(localStorage.getItem(getChallengeKey()) || '{}');
}
function saveChallengeProgress(data) {
    localStorage.setItem(getChallengeKey(), JSON.stringify(data));
}

function updateChallengeProgress(metric, value, langCode) {
    const prog = loadChallengeProgress();
    const today = new Date().toDateString();
    const week  = getWeekString();
    const history = JSON.parse(localStorage.getItem(getHistoryKey()) || '[]');

    CHALLENGE_DEFINITIONS.forEach(ch => {
        const key = ch.id;
        if (!prog[key]) prog[key] = { progress: 0, completed: false, resetDate: metric === 'daily' ? today : week };

        // Reset daily/weekly
        if (ch.type === 'daily'  && prog[key].resetDate !== today) { prog[key] = { progress:0, completed:false, resetDate: today }; }
        if (ch.type === 'weekly' && prog[key].resetDate !== week)  { prog[key] = { progress:0, completed:false, resetDate: week }; }
        if (prog[key].completed) return;

        let increment = 0;
        switch(ch.metric) {
            case 'tests':
                if (metric === 'test') increment = value;
                break;
            case 'questions':
                if (metric === 'questions') increment = value;
                break;
            case 'score80':
                if (metric === 'score' && value >= 80) increment = 1;
                break;
            case 'score90':
                if (metric === 'score' && value >= 90) increment = 1;
                break;
            case 'c2_90':
                if (metric === 'c2_score90' && value >= 90) increment = 1;
                break;
            case 'langs':
                if (metric === 'lang') {
                    // count unique langs today/week
                    const cutoff = ch.type === 'daily'
                        ? new Date().setHours(0,0,0,0)
                        : getWeekStart();
                    const langs = [...new Set(history.filter(r=>r.timestamp>=cutoff).map(r=>r.lang))];
                    prog[key].progress = langs.length;
                }
                break;
            case 'levels':
                if (metric === 'level') {
                    const cutoff = getWeekStart();
                    const levels = [...new Set(history.filter(r=>r.timestamp>=cutoff).map(r=>r.level))];
                    prog[key].progress = levels.length;
                }
                break;
            case 'all_langs':
                if (metric === 'lang') {
                    const allLangs = [...new Set(history.map(r=>r.lang))];
                    prog[key].progress = allLangs.length;
                }
                break;
            case 'session_tests':
                if (metric === 'test') increment = value;
                break;
        }
        if (increment > 0) prog[key].progress += increment;

        if (prog[key].progress >= ch.goal && !prog[key].completed) {
            prog[key].completed = true;
            addXP(ch.reward);
            showAchievementNotifications([{ icon: ch.icon, name: ch.title, description: `+${ch.reward} XP qo'shildi!` }]);
        }
    });
    saveChallengeProgress(prog);
}

function getWeekString() {
    const d = new Date();
    const startOfYear = new Date(d.getFullYear(), 0, 1);
    const week = Math.ceil(((d - startOfYear) / 86400000 + startOfYear.getDay() + 1) / 7);
    return `${d.getFullYear()}-W${week}`;
}
function getWeekStart() {
    const d = new Date();
    d.setHours(0,0,0,0);
    d.setDate(d.getDate() - d.getDay());
    return d.getTime();
}

function showChallenges() {
    showPage('challenges');
    document.querySelectorAll('.nav-btn').forEach(b=>b.classList.remove('active'));
    document.getElementById('challenges-nav').classList.add('active');
    renderChallenges();
}

function renderChallenges() {
    const prog = loadChallengeProgress();
    const el = document.getElementById('challenges-content');
    if (!el) return;

    const types = [
        { key:'daily',   label:'🌅 Kunlik',   color:'#10b981' },
        { key:'weekly',  label:'📅 Haftalik',  color:'#f59e0b' },
        { key:'special', label:'⚡ Maxsus',    color:'#8b5cf6' },
    ];

    let html = '';
    types.forEach(t => {
        const defs = CHALLENGE_DEFINITIONS.filter(c => c.type === t.key);
        html += `<div class="ch-section">
            <div class="ch-section-header" style="border-color:${t.color}20">
                <span class="ch-section-title" style="color:${t.color}">${t.label}</span>
                <span class="ch-section-count">${defs.filter(d => prog[d.id]?.completed).length}/${defs.length}</span>
            </div>
            <div class="ch-list">`;
        defs.forEach(ch => {
            const p = prog[ch.id] || { progress:0, completed:false };
            const pct = Math.min(100, Math.round((p.progress / ch.goal) * 100));
            html += `
            <div class="ch-card ${p.completed ? 'ch-done' : ''}">
                <div class="ch-icon">${ch.icon}</div>
                <div class="ch-body">
                    <div class="ch-title">${ch.title} ${p.completed ? '<span class="ch-badge-done">✅ Bajarildi</span>' : ''}</div>
                    <div class="ch-desc">${ch.desc}</div>
                    <div class="ch-bar-wrap">
                        <div class="ch-bar"><div class="ch-fill" style="width:${pct}%;background:${t.color}"></div></div>
                        <span class="ch-prog-txt">${p.progress}/${ch.goal}</span>
                    </div>
                </div>
                <div class="ch-reward" style="color:${t.color}">+${ch.reward}<br><span style="font-size:10px;">XP</span></div>
            </div>`;
        });
        html += `</div></div>`;
    });
    el.innerHTML = html;
}

// ================================================================
//  FRIENDS & DUEL SYSTEM
// ================================================================
function loadFriends() {
    return JSON.parse(localStorage.getItem(getFriendsKey()) || '[]');
}
function saveFriends(list) {
    localStorage.setItem(getFriendsKey(), JSON.stringify(list));
}
function loadDuels() {
    return JSON.parse(localStorage.getItem(getDuelKey()) || '[]');
}
function saveDuels(list) {
    localStorage.setItem(getDuelKey(), JSON.stringify(list));
}

function showFriends() {
    showPage('friends');
    document.querySelectorAll('.nav-btn').forEach(b=>b.classList.remove('active'));
    document.getElementById('friends-nav').classList.add('active');
    if (currentUser) registerGlobalUser();
    renderFriends();
}

function renderFriends() {
    const el = document.getElementById('friends-content');
    if (!el) return;
    const friends = loadFriends();
    const duels   = loadDuels().filter(d => d.status !== 'done');
    const allUsers = JSON.parse(localStorage.getItem(getGlobalUsersKey()) || '[]');
    const myUid    = currentUser?.uid || 'guest';

    if (!currentUser) {
        el.innerHTML = `<div class="friends-login-msg">
            <div style="font-size:48px;margin-bottom:16px;">🔒</div>
            <h3>Kirish talab qilinadi</h3>
            <p>Do'stlar va duel funksiyasidan foydalanish uchun akkauntga kiring.</p>
            <button class="btn btn-primary" onclick="showProfile()" style="margin-top:16px;">Kirish</button>
        </div>`;
        return;
    }

    // Active duels
    let duelsHtml = '';
    if (duels.length > 0) {
        duelsHtml = `<div class="fr-section">
            <div class="fr-section-title">⚔️ Faol duellar</div>
            <div class="fr-duel-list">`;
        duels.forEach(d => {
            const opponent = friends.find(f => f.uid === (d.challengerId === myUid ? d.opponentId : d.challengerId));
            const myScore  = d.scores?.[myUid] ?? null;
            const oppScore = d.scores?.[opponent?.uid] ?? null;
            const isMyTurn = d.currentTurn === myUid;
            duelsHtml += `
            <div class="fr-duel-card ${isMyTurn ? 'my-turn' : ''}">
                <div class="fr-duel-header">
                    <span class="fr-duel-type">${getDuelTypeLabel(d.type)}</span>
                    ${isMyTurn ? '<span class="fr-turn-badge">Sizning navbatingiz!</span>' : ''}
                </div>
                <div class="fr-duel-players">
                    <div class="fr-player me">
                        <div class="fr-player-name">Siz</div>
                        <div class="fr-player-score">${myScore !== null ? myScore : '—'}</div>
                    </div>
                    <div class="fr-vs">VS</div>
                    <div class="fr-player opp">
                        <div class="fr-player-name">${opponent?.name || 'Do\'st'}</div>
                        <div class="fr-player-score">${oppScore !== null ? oppScore : '—'}</div>
                    </div>
                </div>
                <div class="fr-duel-actions">
                    ${isMyTurn ? `<button class="btn btn-primary" onclick="startDuelTurn('${d.id}')">🎯 Boshlash</button>` : '<span style="color:var(--muted);font-size:13px;">Raqib o\'ynamoqda...</span>'}
                    <button class="btn btn-ghost" onclick="viewDuelResult('${d.id}')" style="font-size:12px;">Natijalar</button>
                </div>
            </div>`;
        });
        duelsHtml += `</div></div>`;
    }

    // Friends list
    let friendsHtml = `<div class="fr-section">
        <div class="fr-section-header">
            <div class="fr-section-title">👥 Do'stlarim (${friends.length})</div>
            <button class="btn btn-primary" style="padding:6px 14px;font-size:13px;" onclick="showAddFriend()">+ Do'st qo'shish</button>
        </div>`;

    if (friends.length === 0) {
        friendsHtml += `<div class="fr-empty">
            <div style="font-size:48px;margin-bottom:12px;">🤝</div>
            <p>Hali do'st qo'shilmagan. Do'st qo'shib duel boshlang!</p>
        </div>`;
    } else {
        friendsHtml += `<div class="fr-list">`;
        friends.forEach(fr => {
            const globalFr = allUsers.find(u => u.uid === fr.uid);
            const frXP = globalFr?.xp || 0;
            friendsHtml += `
            <div class="fr-card">
                <div class="fr-avatar">${(fr.name||'?')[0].toUpperCase()}</div>
                <div class="fr-info">
                    <div class="fr-name">${fr.name || fr.email}</div>
                    <div class="fr-email">${fr.email}</div>
                    <div class="fr-xp">⭐ ${frXP} XP</div>
                </div>
                <div class="fr-actions">
                    <button class="btn btn-primary" style="padding:6px 12px;font-size:12px;" onclick="showDuelSetup('${fr.uid}')">⚔️ Duel</button>
                    <button class="btn btn-ghost" style="padding:6px 12px;font-size:12px;color:var(--danger);" onclick="removeFriend('${fr.uid}')">✕</button>
                </div>
            </div>`;
        });
        friendsHtml += `</div>`;
    }
    friendsHtml += `</div>`;

    // Search / add friend
    const otherUsers = allUsers.filter(u => u.uid !== myUid && !friends.find(f=>f.uid===u.uid));
    let searchHtml = `
    <div class="fr-section" id="add-friend-section" style="display:none;">
        <div class="fr-section-title">🔍 Foydalanuvchi qidirish</div>
        <div class="fr-search-row">
            <input type="text" id="friend-search-input" placeholder="Email yoki ism bo'yicha qidiring..." oninput="filterFriendSearch()" />
        </div>
        <div class="fr-search-results" id="friend-search-results">`;
    if (otherUsers.length === 0) {
        searchHtml += `<div style="color:var(--muted);font-size:13px;padding:12px;">Hali boshqa foydalanuvchilar ro'yxatdan o'tmagan.</div>`;
    } else {
        otherUsers.forEach(u => {
            searchHtml += `
            <div class="fr-search-item" data-name="${(u.name||'').toLowerCase()}" data-email="${(u.email||'').toLowerCase()}">
                <div class="fr-avatar sm">${(u.name||u.email||'?')[0].toUpperCase()}</div>
                <div class="fr-info">
                    <div class="fr-name">${u.name || u.email}</div>
                    <div class="fr-email">${u.email}</div>
                </div>
                <button class="btn btn-primary" style="padding:5px 12px;font-size:12px;" onclick="addFriend('${u.uid}','${u.email}','${u.name||''}')">Do'st qo'shish</button>
            </div>`;
        });
    }
    searchHtml += `</div></div>`;

    el.innerHTML = duelsHtml + friendsHtml + searchHtml;
}

function showAddFriend() {
    const sec = document.getElementById('add-friend-section');
    if (sec) { sec.style.display = sec.style.display === 'none' ? 'block' : 'none'; }
}

function filterFriendSearch() {
    const q = (document.getElementById('friend-search-input')?.value || '').toLowerCase();
    document.querySelectorAll('.fr-search-item').forEach(item => {
        const match = item.dataset.name?.includes(q) || item.dataset.email?.includes(q);
        item.style.display = match ? 'flex' : 'none';
    });
}

function addFriend(uid, email, name) {
    const friends = loadFriends();
    if (friends.find(f => f.uid === uid)) { showNotification('Bu foydalanuvchi allaqachon do\'stingiz!', 'info'); return; }
    friends.push({ uid, email, name, addedAt: Date.now() });
    saveFriends(friends);
    showNotification(`${name || email} do'stlar ro'yxatiga qo'shildi! 🤝`, 'success');
    renderFriends();
}

function removeFriend(uid) {
    if (!confirm('Do\'stlar ro\'yxatidan o\'chirishni tasdiqlaysizmi?')) return;
    const friends = loadFriends().filter(f => f.uid !== uid);
    saveFriends(friends);
    renderFriends();
}

// ---- DUEL SETUP ----
const DUEL_TYPES = [
    { id:'test_score',   icon:'📊', label:'Test ball',        desc:'Kim 1 ta testda ko\'proq ball oladi?' },
    { id:'word_chain',   icon:'🔤', label:'So\'z zanjiri',    desc:'Ketma-ket to\'g\'ri javob kim ko\'p beradi?' },
    { id:'speed',        icon:'⚡', label:'Tezlik dueli',     desc:'10 savolni kim tezroq yechadi?' },
    { id:'vocab',        icon:'📖', label:'Lug\'at musobaqasi',desc:'Vocabulary savollaridan kim ko\'proq oladi?' },
    { id:'grammar',      icon:'✏️', label:'Grammatika jang',  desc:'Grammar savollaridan kim ko\'proq oladi?' },
];

function getDuelTypeLabel(id) {
    return DUEL_TYPES.find(t=>t.id===id)?.label || id;
}

let _selectedDuelOpponent = null;
let _selectedDuelType = null;
let _activeDuelId = null;

function showDuelSetup(opponentUid) {
    const friends = loadFriends();
    const opp = friends.find(f => f.uid === opponentUid);
    if (!opp) return;
    _selectedDuelOpponent = opp;

    // Show duel modal
    let modal = document.getElementById('duel-setup-modal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'duel-setup-modal';
        modal.className = 'modal-overlay';
        modal.onclick = (e) => { if(e.target === modal) modal.style.display='none'; };
        document.body.appendChild(modal);
    }
    modal.innerHTML = `
    <div class="modal-box">
        <h3 style="margin-bottom:4px;">⚔️ Duel boshlash</h3>
        <p style="color:var(--muted);font-size:13px;margin-bottom:20px;">Raqib: <strong style="color:var(--text)">${opp.name || opp.email}</strong></p>
        <div style="font-size:13px;font-weight:600;margin-bottom:12px;color:var(--muted);">Duel turini tanlang:</div>
        <div class="duel-type-grid">
            ${DUEL_TYPES.map(t=>`
            <div class="duel-type-card" id="dt-${t.id}" onclick="selectDuelType('${t.id}')">
                <div class="duel-type-icon">${t.icon}</div>
                <div class="duel-type-label">${t.label}</div>
                <div class="duel-type-desc">${t.desc}</div>
            </div>`).join('')}
        </div>
        <div class="modal-actions">
            <button class="btn btn-ghost" onclick="document.getElementById('duel-setup-modal').style.display='none'">Bekor</button>
            <button class="btn btn-primary" id="start-duel-btn" onclick="createDuel()" disabled>⚔️ Duel boshlash</button>
        </div>
    </div>`;
    modal.style.display = 'flex';
}

function selectDuelType(typeId) {
    _selectedDuelType = typeId;
    document.querySelectorAll('.duel-type-card').forEach(c => c.classList.remove('selected'));
    document.getElementById(`dt-${typeId}`)?.classList.add('selected');
    const btn = document.getElementById('start-duel-btn');
    if (btn) btn.disabled = false;
}

function createDuel() {
    if (!_selectedDuelOpponent || !_selectedDuelType) return;
    const myUid = currentUser?.uid || 'guest';
    const duel = {
        id: 'duel_' + Date.now(),
        type: _selectedDuelType,
        challengerId: myUid,
        opponentId: _selectedDuelOpponent.uid,
        scores: {},
        currentTurn: myUid,
        status: 'active',
        createdAt: Date.now()
    };
    const duels = loadDuels();
    duels.unshift(duel);
    saveDuels(duels);
    document.getElementById('duel-setup-modal').style.display = 'none';
    showNotification(`Duel boshlandi! ${getDuelTypeLabel(_selectedDuelType)} ⚔️`, 'success');
    startDuelTurn(duel.id);
}

function startDuelTurn(duelId) {
    _activeDuelId = duelId;
    const duels = loadDuels();
    const duel = duels.find(d => d.id === duelId);
    if (!duel) return;
    const duelType = DUEL_TYPES.find(t => t.id === duel.type);

    showPage('duel');
    renderDuelGame(duel, duelType);
}

function renderDuelGame(duel, duelType) {
    const el = document.getElementById('duel-content');
    if (!el) return;

    // Pick questions based on duel type
    let questionPool = [];
    const lang = currentLangCode || 'en';
    const allQs = [];
    Object.values(QUESTION_BANK[lang] || QUESTION_BANK.en).forEach(arr => allQs.push(...arr));

    if (duel.type === 'vocab') {
        questionPool = allQs.filter(q => q.type === 'vocabulary');
    } else if (duel.type === 'grammar') {
        questionPool = allQs.filter(q => q.type === 'grammar');
    } else {
        questionPool = [...allQs];
    }

    // Shuffle and pick 10
    for (let i = questionPool.length-1; i>0; i--) {
        const j = Math.floor(Math.random()*(i+1));
        [questionPool[i],questionPool[j]] = [questionPool[j],questionPool[i]];
    }
    const duelQuestions = questionPool.slice(0, 10).map(q => shuffleOptions(q));

    let duelState = { qIndex: 0, correct: 0, answers: [], startTime: Date.now() };

    function renderDuelQ() {
        if (duelState.qIndex >= duelQuestions.length) {
            finishDuelTurn(duel, duelState);
            return;
        }
        const q = duelQuestions[duelState.qIndex];
        const letters = ['A','B','C','D'];
        const elapsed = duel.type === 'speed' ? `<div class="duel-timer" id="duel-timer">⏱ ${Math.round((Date.now()-duelState.startTime)/1000)}s</div>` : '';
        el.innerHTML = `
        <div class="duel-game">
            <div class="duel-game-header">
                <div class="duel-game-title">${duelType.icon} ${duelType.label}</div>
                <div class="duel-progress">${duelState.qIndex+1} / ${duelQuestions.length}</div>
            </div>
            <div class="duel-game-bar"><div class="duel-game-fill" style="width:${((duelState.qIndex)/duelQuestions.length)*100}%"></div></div>
            ${elapsed}
            <div class="duel-score-display">✅ To'g'ri: <strong>${duelState.correct}</strong></div>
            <div class="duel-q-card">
                <div class="q-type-label">${q.type === 'grammar' ? '📝 Grammatika' : '📚 Lug\'at'}</div>
                <div class="q-text">${q.question.replace(/___/g,'<span class="blank">___</span>')}</div>
                <div class="options">
                    ${q.options.map((opt,i)=>`
                    <div class="option" id="duel-opt-${i}" onclick="selectDuelAnswer(${i}, ${q.correct}, this)">
                        <div class="opt-letter">${letters[i]}</div>
                        <div>${opt}</div>
                    </div>`).join('')}
                </div>
            </div>
            <div style="text-align:center;margin-top:16px;">
                <button class="btn btn-ghost" onclick="confirmQuitDuel()">Tark etish</button>
            </div>
        </div>`;

        if (duel.type === 'speed') {
            const interval = setInterval(() => {
                const t = document.getElementById('duel-timer');
                if (t) t.textContent = `⏱ ${Math.round((Date.now()-duelState.startTime)/1000)}s`;
                else clearInterval(interval);
            }, 500);
        }
    }

    window.selectDuelAnswer = function(idx, correct, el2) {
        const opts = document.querySelectorAll('.duel-q-card .option');
        opts.forEach(o => { o.onclick = null; o.classList.add('locked'); });
        if (idx === correct) {
            el2.classList.add('correct');
            duelState.correct++;
        } else {
            el2.classList.add('wrong');
        }
        duelState.answers.push({ selected: idx, correct });
        duelState.qIndex++;
        setTimeout(renderDuelQ, 600);
    };

    renderDuelQ();
}

function finishDuelTurn(duel, state) {
    const myUid = currentUser?.uid || 'guest';
    const duels = loadDuels();
    const idx = duels.findIndex(d => d.id === duel.id);
    if (idx < 0) return;

    const timeMs = Date.now() - state.startTime;
    let score = state.correct * 10;
    if (duel.type === 'speed') {
        const timeBonus = Math.max(0, 300 - Math.floor(timeMs/1000));
        score += timeBonus;
    }

    duels[idx].scores[myUid] = score;

    const bothDone = duels[idx].scores[duel.challengerId] !== undefined &&
                     duels[idx].scores[duel.opponentId]   !== undefined;
    if (bothDone) {
        duels[idx].status = 'done';
        duels[idx].currentTurn = null;
    } else {
        duels[idx].currentTurn = myUid === duel.challengerId ? duel.opponentId : duel.challengerId;
    }
    saveDuels(duels);

    const el = document.getElementById('duel-content');
    const myScore = score;
    const oppUid = myUid === duel.challengerId ? duel.opponentId : duel.challengerId;
    const oppScore = duels[idx].scores[oppUid];
    const friends = loadFriends();
    const opp = friends.find(f => f.uid === oppUid);

    let resultMsg = '';
    if (bothDone) {
        if (myScore > (oppScore||0)) resultMsg = '🏆 Siz yutdingiz!';
        else if (myScore < (oppScore||0)) resultMsg = '😔 Raqib yutdi.';
        else resultMsg = '🤝 Durrang!';
    } else {
        resultMsg = '⏳ Raqib o\'ynashini kuting...';
    }

    addXP(myScore);

    el.innerHTML = `
    <div class="duel-result">
        <div class="duel-result-icon">${bothDone ? (myScore>(oppScore||0)?'🏆':myScore<(oppScore||0)?'😔':'🤝') : '⏳'}</div>
        <h2 class="duel-result-title">${resultMsg}</h2>
        <div class="duel-scores-row">
            <div class="duel-score-box me">
                <div class="dsb-label">Siz</div>
                <div class="dsb-score">${myScore}</div>
                <div class="dsb-detail">${state.correct}/10 to'g'ri</div>
            </div>
            ${bothDone ? `
            <div class="duel-vs-big">VS</div>
            <div class="duel-score-box opp">
                <div class="dsb-label">${opp?.name || 'Raqib'}</div>
                <div class="dsb-score">${oppScore}</div>
            </div>` : ''}
        </div>
        <div style="color:var(--muted);font-size:13px;margin-bottom:8px;">+${myScore} XP qo'shildi</div>
        <div style="display:flex;gap:12px;justify-content:center;margin-top:20px;">
            <button class="btn btn-ghost" onclick="showFriends()">👥 Do'stlar</button>
            <button class="btn btn-primary" onclick="goHome()">🏠 Bosh sahifa</button>
        </div>
    </div>`;
}

function viewDuelResult(duelId) {
    const duels = loadDuels();
    const duel = duels.find(d => d.id === duelId);
    if (!duel) return;
    const myUid = currentUser?.uid || 'guest';
    const oppUid = myUid === duel.challengerId ? duel.opponentId : duel.challengerId;
    const friends = loadFriends();
    const opp = friends.find(f => f.uid === oppUid);
    const myScore  = duel.scores[myUid]  ?? '—';
    const oppScore = duel.scores[oppUid] ?? '—';
    showNotification(`Siz: ${myScore} | ${opp?.name||'Raqib'}: ${oppScore}`, 'info');
}

function confirmQuitDuel() {
    if (confirm('Dueldan chiqishni tasdiqlaysizmi? Natija 0 sifatida saqlanadi.')) {
        if (_activeDuelId) {
            const myUid = currentUser?.uid || 'guest';
            const duels = loadDuels();
            const idx = duels.findIndex(d => d.id === _activeDuelId);
            if (idx >= 0) { duels[idx].scores[myUid] = 0; saveDuels(duels); }
        }
        showFriends();
    }
}

// Hook into existing showResults to update challenge progress
const _origShowResults = showResults;
window.showResults = function() {
    _origShowResults();
    const correct = answers.filter((ans, i) => ans === questions[i].correct).length;
    const pct = Math.round((correct / questions.length) * 100);
    updateChallengeProgress('test', 1);
    updateChallengeProgress('questions', questions.length);
    updateChallengeProgress('score', pct);
    updateChallengeProgress('lang', currentLangCode);
    updateChallengeProgress('level', currentLevel);
    if (currentLevel === 'C2' && pct >= 90) updateChallengeProgress('c2_score90', pct);
    if (currentUser) registerGlobalUser();
};
