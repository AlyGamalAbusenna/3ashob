import type {
  ArchiveFilterType,
  FilmCategory,
  FilmWork,
  HonorItem,
  LegacyMilestone,
  LocalizedText,
  MediaVideo,
} from '../types/portfolio';

export const REAL_PORTRAITS = {
  heroCutout: '/src/assets/images/ashoub_tuxedo_cutout_1796664444000.jpg',
  bio: '/media/ashoub_bio.jpg',
  archiveBts: '/media/ashoub_gal6.jpg',
};

export const QUENEU_LOGO_SRC = '/media/queneu_logo_transparent.png';

export const BEFORE_AFTER_SADAT = {
  beforeImage: '/assets/aistudio/1_5205e7eb.jpg',
  afterImage: '/assets/aistudio/2_24c3187c.jpg',
  filmTitle: { ar: 'أيام السادات', en: 'Days of Sadat' },
  year: '2001',
  actor: { ar: 'أحمد زكي', en: 'Ahmed Zaki' },
  character: { ar: 'الرئيس محمد أنور السادات', en: 'President Anwar El-Sadat' },
  beforeLabel: { ar: 'قبل الماكياج · أحمد زكي', en: 'Before Makeup · Ahmed Zaki' },
  afterLabel: { ar: 'بعد الماكياج · أنور السادات', en: 'After Makeup · Anwar El-Sadat' },
  dragHint: { ar: 'اسحب المؤشر من المنتصف للمقارنة', en: 'Drag the center handle to compare' },
  hook: {
    ar: 'التحول الأيقوني الأشهر في تاريخ السينما العربية؛ حيث أعاد محمد عشوب تشكيل ملامح أحمد زكي لتطابق الرئيس الراحل أنور السادات بدقة أذهلت أسرة الرئيس والجمهور.',
    en: 'Arab cinema’s most celebrated transformation—where Mohamed Ashoub sculpted Ahmed Zaki’s features to mirror President Anwar El-Sadat with astonishing fidelity.',
  },
  prepDuration: { ar: 'مراحل عمرية ممتدة طوال التصوير', en: 'Multi-decade aging throughout filming' },
  materialsUsed: {
    ar: 'تشكيل جبهة وخط شعر + شارب وبشرة أرشيفية متطابقة',
    en: 'Custom hairline, brow sculpting & archival skin grading',
  },
  challengeDetails: {
    ar: 'تمثّل التحدي الأكبر في تحويل بنية وجه أحمد زكي الشابة إلى ملامح الرئيس أنور السادات عبر مراحل عمرية متعاقبة (تراجع خط الشعر، تفاصيل الجبهة والشارب، وظلال البشرة والتجاعيد) مع الحفاظ الكامل على مرونة عضلات الوجه ليتمكن أحمد زكي من الأداء التعبيري الصامت أمام الكاميرا.',
    en: 'The supreme challenge was bridging Ahmed Zaki’s youthful bone structure to President Sadat’s iconic visage across decades—receding hairline, brow structure, mustache, and skin texture—while preserving 100% natural facial mobility.',
  },
  btsFact: {
    ar: 'يروي محمد عشوب في لقاءاته المصوّرة أن شقيقة الرئيس السادات انبهرت تماماً عند رؤيتها لأحمد زكي بالماكياج، وأن أحمد زكي مازحه في أول تجربة قائلاً إنه يشبه «علي الكسار» قبل الوصول للشكل النهائي الخالد.',
    en: 'Mohamed Ashoub recounts in his interviews that Sadat’s own sister was amazed upon seeing Zaki in full makeup, after an initial test where Zaki joked he looked like classic comedian Ali El-Kassar before the final sculpting clicked.',
  },
  relatedVideoId: 'r1A9Cp6s_VA',
};

export const UI_COPY = {
  nav: {
    hero: { ar: 'الرئيسية', en: 'Home' },
    legacy: { ar: 'السيرة الذاتية', en: 'Biography' },
    transformations: { ar: 'قبل وبعد', en: 'Before & After' },
    works: { ar: 'أبرز الأعمال', en: 'Selected Works' },
    media: { ar: 'فيديوهات وكواليس', en: 'Videos & BTS' },
    honors: { ar: 'التكريمات', en: 'Honors' },
    langToggle: { ar: 'English', en: 'عربي' },
  },
  hero: {
    kicker: {
      ar: 'ماكيير سينمائي · خبير خدع بصرية · مصمم شخصيات',
      en: 'CINEMATIC MAKEUP PIONEER · PROSTHETICS · CHARACTER DESIGN',
    },
    intro: {
      ar: 'محمد عبدالعزيز عشوب؛ أحد أعمدة فن الماكياج السينمائي في مصر والوطن العربي. مسيرة استثنائية تضم 225 عملاً موثقاً في الماكياج وأكثر من 237 مشاركة فنية، صاغ خلالها ملامح أبرز الشخصيات التاريخية والسينمائية التي حفرت مكانها في وجدان الجمهور العربي.',
      en: 'Mohamed Abdelaziz Ashoub is a cornerstone of Egyptian and Arab cinematic makeup artistry. Across 225 documented makeup works and 237 total credits, he sculpted the unforgettable faces of cinema’s most iconic historical and dramatic characters.',
    },
    quote: {
      ar: '«الماكياج السينمائي الحقيقي ليس قناعاً يُخفي الممثل.. بل مفتاح يوقظ روح الشخصية في كل نظرة وتعبير.»',
      en: '“True cinematic makeup is never a mask hiding the actor—it is the key that awakens the character in every glance.”',
    },
    primaryCta: { ar: 'تصفح كل الأعمال', en: 'View All Works' },
    secondaryCta: { ar: 'فيديوهات وكواليس', en: 'Videos & BTS' },
    stats: [
      {
        value: '225',
        label: { ar: 'عمل ماكياج موثّق', en: 'Documented Makeup Works' },
      },
      {
        value: '+50',
        label: { ar: 'عاماً من الإبداع', en: 'Years of Mastery' },
      },
      {
        value: '4',
        label: { ar: 'مشاركات تمثيلية', en: 'Acting Appearances' },
      },
      {
        value: '3',
        label: { ar: 'أعمال إنتاجية', en: 'Production Credits' },
      },
    ],
  },
  legacy: {
    eyebrow: { ar: 'السيرة والمسيرة', en: 'BIOGRAPHY & LEGACY' },
    title: { ar: 'السيرة الذاتية', en: 'Biography & Mastery' },
    bioParagraph1: {
      ar: 'محمد عبدالعزيز عشوب ماكيير مصري قدير، عمل مع معظم نجوم الصف الأول في السينما والدراما المصرية والعربية على مدار أكثر من خمسة عقود. يوثّق أرشيفه الفني الكامل 225 عملاً في الماكياج السينمائي والتليفزيوني والمسرحي إلى جانب مشاركات في التمثيل والإنتاج.',
      en: 'Mohamed Abdelaziz Ashoub is a master Egyptian makeup artist who collaborated with generations of leading stars across more than five decades. His complete archive spans 225 makeup credits across cinema, television, and theater alongside acting and production roles.',
    },
    bioParagraph2: {
      ar: 'ارتبط اسمه بأضخم التحولات الشكلية في السينما العربية، وفي مقدمتها تعاونُه الأسطوري مع النجم الراحل أحمد زكي في أفلام «أيام السادات» و«معالي الوزير» و«البيه البواب»، واختير في أواخر عام 2002 ماكييراً شخصياً للرئيس المصري الأسبق محمد حسني مبارك، كما خاض تجارب في التمثيل والإنتاج السينمائي.',
      en: 'His name is synonymous with Arab cinema’s greatest character transformations—most famously alongside Ahmed Zaki in Days of Sadat, His Excellency the Minister, and Al-Bey Al-Bawab. In late 2002 he was selected as personal makeup artist to former Egyptian President Hosni Mubarak, alongside contributions in acting and production.',
    },
    expandBtn: { ar: 'اقرأ التفاصيل', en: 'Read Details' },
    collapseBtn: { ar: 'إخفاء التفاصيل', en: 'Hide Details' },
    techniquesLabel: { ar: 'أبرز السمات والتقنيات', en: 'Craft Signatures' },
  },
  transformations: {
    eyebrow: { ar: 'تحول أيقوني · قبل وبعد', en: 'ICONIC TRANSFORMATION · BEFORE & AFTER' },
    title: { ar: 'قبل وبعد الماكياج', en: 'Before & After Makeup' },
    subtitle: {
      ar: 'حرّك الفاصل الذهبي في المنتصف لتشاهد بعينك دقة تحويل النجم أحمد زكي إلى شخصية الرئيس أنور السادات.',
      en: 'Drag the gold center divider to witness the extraordinary transformation of Ahmed Zaki into President Anwar El-Sadat.',
    },
    prepLabel: { ar: 'التنفيذ والمراحل', en: 'Execution & Stages' },
    materialsLabel: { ar: 'تفاصيل التشكيل', en: 'Sculpting Details' },
    btsLabel: { ar: 'حكاية من الكواليس', en: 'Behind the Scenes' },
    expandChallenge: { ar: 'اقرأ تفاصيل التحدي الفني', en: 'Read Technical Breakdown' },
    hideChallenge: { ar: 'إخفاء التفاصيل', en: 'Hide Breakdown' },
    watchInterviewBtn: { ar: 'شاهد حكايته في الفيديو', en: 'Watch His Video Story' },
  },
  filmography: {
    eyebrow: { ar: 'مختارات من مسيرة 225+ عمل', en: 'HIGHLIGHTS FROM 225+ CREDITS' },
    title: { ar: 'أبرز الأعمال', en: 'Signature Works' },
    subtitle: {
      ar: 'أشهر وأميز المحطات السينمائية والدرامية في مسيرة محمد عشوب — اختر أي عمل للتفاصيل أو انتقل للأرشيف الكامل الذي يضم جميع الأعمال.',
      en: 'Mohamed Ashoub’s most distinguished screen masterpieces—select any work for details or open the complete 225+ archive.',
    },
    openExtendedBtn: { ar: 'عرض كل الأعمال (الأرشيف الكامل)', en: 'View All Works (Full Archive)' },
    extendedTitle: { ar: 'الأرشيف الكامل للأعمال', en: 'Complete Filmography Archive' },
    extendedSubtitle: {
      ar: 'جميع أعمال محمد عشوب الموثّقة بالبوسترات الأصلية (225 عمل ماكياج + 12 مشاركة في التمثيل والإنتاج والأدوار المتعددة) — اضغط على أي بوستر لاستعراض التفاصيل.',
      en: 'Every documented credit of Mohamed Ashoub with original posters (225 makeup works + 12 acting, production & multi-role credits)—click any poster for details.',
    },
    archiveSearchPlaceholder: {
      ar: 'ابحث باسم الفيلم أو المسلسل أو السنة أو الدور...',
      en: 'Search all 237 works by title, year, or role...',
    },
    backToHome: { ar: 'العودة للرئيسية', en: 'Back to Home' },
    noResults: { ar: 'لا توجد أعمال مطابقة لبحثك حالياً.', en: 'No works match your current search.' },
    detailsBtn: { ar: 'التفاصيل', en: 'Details' },
    closeModal: { ar: 'إغلاق', en: 'Close' },
    directorLabel: { ar: 'الإخراج', en: 'Director' },
    starringLabel: { ar: 'البطولة', en: 'Starring' },
    creditRoleLabel: { ar: 'الدور الموثق', en: 'Documented Credit' },
    workTypeLabel: { ar: 'نوع العمل', en: 'Format' },
    departmentLabel: { ar: 'القسم الفني', en: 'Department' },
    eraLabel: { ar: 'الحقبة الفنية', en: 'Career Era' },
    prostheticsLabel: { ar: 'بصمة الماكياج والتشكيل', en: 'Makeup & Character Craft' },
    btsLabel: { ar: 'معلومة من الأرشيف', en: 'Archive Note' },
    loadMoreBtn: { ar: 'عرض المزيد من الأعمال', en: 'Load More Works' },
    showAllBtn: { ar: 'عرض الكل', en: 'Show All' },
  },
  media: {
    eyebrow: { ar: 'لقاءات تليفزيونية مصوّرة', en: 'TELEVISED INTERVIEWS & BTS' },
    title: { ar: 'فيديوهات وكواليس', en: 'Videos & Behind the Scenes' },
    subtitle: {
      ar: 'لقاءات تليفزيونية حقيقية يروي فيها محمد عشوب بنفسه أسرار كواليس «أيام السادات» وعلاقته بالراحل أحمد زكي ونجوم السينما المصرية.',
      en: 'Authentic televised interviews where Mohamed Ashoub recounts behind-the-scenes stories from Days of Sadat, Ahmed Zaki, and classic Egyptian cinema.',
    },
    playlistHeading: { ar: 'فيديوهات', en: 'Videos' },
    watchOnYoutube: { ar: 'مشاهدة على يوتيوب', en: 'Watch on YouTube' },
    nowPlaying: { ar: 'يعرض الآن', en: 'Now Playing' },
    expandNotes: { ar: 'ملخص اللقاء', en: 'Interview Summary' },
    collapseNotes: { ar: 'إخفاء الملخص', en: 'Hide Summary' },
  },
  honors: {
    eyebrow: { ar: 'الجوائز والتكريمات', en: 'AWARDS & TRIBUTES' },
    title: { ar: 'التكريمات والجوائز', en: 'Honors & Awards' },
    subtitle: {
      ar: 'محطات التكريم والتقدير لمسيرة استثنائية في صناعة الماكياج السينمائي المصري والعربي.',
      en: 'Landmark tributes recognizing an extraordinary legacy in Egyptian and Arab cinema makeup artistry.',
    },
    backToTop: { ar: 'العودة للأعلى', en: 'Back to top' },
    archiveCredit: {
      ar: 'أرشيف فني توثيقي لمسيرة وأعمال رائد الماكياج السينمائي محمد عشوب.',
      en: 'Curated artistic archive documenting the career and works of cinema makeup pioneer Mohamed Ashoub.',
    },
  },
};

export const LEGACY_MILESTONES: LegacyMilestone[] = [
  {
    id: 'early-classics',
    index: '01',
    era: { ar: '1967 – 1979', en: '1967 – 1979' },
    title: {
      ar: 'التأسيس في العصر الذهبي للسينما',
      en: 'Forged in Cinema’s Golden Era',
    },
    shortHook: {
      ar: 'انطلاقة مبكرة في روائع الستينيات والسبعينيات من «الزوجة الثانية» إلى «الرسالة».',
      en: 'Early mastery across 1960s–70s classics from The Second Wife to The Message.',
    },
    summaryPoints: {
      ar: [
        'بدأ مشواره العملي في أواخر الستينيات كمساعد ماكيير في أفلام خالدة مثل «الزوجة الثانية» (1967) و«أرض النفاق» (1968).',
        'شارك في أعمال جماهيرية كبرى خلال السبعينيات أبرزها «البحث عن فضيحة» (1973)، «أبناء الصمت» (1974)، وفيلم «الرسالة» (1976).',
      ],
      en: [
        'Began in the late 1960s as assistant makeup artist on immortal classics including The Second Wife (1967) and Land of Hypocrisy (1968).',
        'Contributed to landmark 1970s productions including Searching for a Scandal (1973), Sons of Silence (1974), and The Message (1976).',
      ],
    },
    expandedStory: {
      ar: 'تشكّلت خبرة محمد عشوب الميدانية داخل استوديوهات القاهرة الكبرى وسط عمالقة الإخراج والتصوير والتمثيل. هذا الاحتكاك المبكر أكسبه فهماً دقيقاً لعلاقة الإضاءة السينمائية وعدسات الكاميرا بلون البشرة وبنية الوجه، ما مهّد لانتقاله السريع إلى قيادة فرق الماكياج في أضخم الأفلام المصرية.',
      en: 'Working inside Cairo’s historic studios alongside legendary directors and cinematographers taught Mohamed Ashoub how cinema lighting and film stock interact with skin tone and facial anatomy—laying the foundation for his leadership in major productions.',
    },
    techniques: {
      ar: ['ماكياج الشخصيات الشعبية', 'معالجة الإضاءة السينمائية', 'التحول العمري المبكر'],
      en: ['Character Realism', 'Film Lighting Calibration', 'Early Aging Craft'],
    },
    archiveNote: {
      ar: 'موثق ضمن سجله الفني بدءاً من فيلم «الزوجة الثانية» عام 1967.',
      en: 'Documented in his screen career beginning with The Second Wife (1967).',
    },
  },
  {
    id: 'biopic-revolution',
    index: '02',
    era: { ar: '1987 – 2010', en: '1987 – 2010' },
    title: {
      ar: 'ثنائية أحمد زكي والسير الذاتية',
      en: 'Ahmed Zaki & Historical Biopics',
    },
    shortHook: {
      ar: 'تحولات تاريخية خالدة في «أيام السادات» وتكليف رسمي كماكيير للرئاسة.',
      en: 'Iconic transformations in Days of Sadat and appointment as presidential makeup artist.',
    },
    summaryPoints: {
      ar: [
        'أنجز مع النجم الراحل أحمد زكي تحولات تاريخية لا تُنسى في «البيه البواب» و«أيام السادات» و«معالي الوزير».',
        'نال إشادة مباشرة من أسرة الرئيس الراحل أنور السادات لشدة التطابق، وتوّج مشواره باختياره عام 2002 ماكييراً شخصياً للرئيس حسني مبارك.',
      ],
      en: [
        'Delivered unforgettable transformations with Ahmed Zaki in Al-Bey Al-Bawab, Days of Sadat, and His Excellency the Minister.',
        'Earned direct praise from President Sadat’s family for uncanny likeness, and in late 2002 was chosen as personal makeup artist to President Hosni Mubarak.',
      ],
    },
    expandedStory: {
      ar: 'في فيلم «أيام السادات» (2001) واجه محمد عشوب أحد أصعب اختبارات الماكياج في تاريخ السينما العربية: تجسيد مراحل عمرية ممتدة للرئيس أنور السادات على وجه أحمد زكي مع الحفاظ الكامل على مرونة التعبير الدرامي. وامتدت هذه المدرسة لاحقاً إلى أعمال درامية ضخمة مثل «أسمهان» (2008) و«ملكة في المنفى» (2010) و«المسافر» (2010).',
      en: 'In Days of Sadat (2001), Ashoub mastered one of Arab cinema’s hardest character challenges: portraying multiple decades of President Sadat on Ahmed Zaki while preserving complete expressive freedom. He expanded this legacy across television epics like Asmahan (2008), Queen in Exile (2010), and The Traveller (2010).',
    },
    techniques: {
      ar: ['تصميم ملامح السير الذاتية', 'التحول عبر مراحل عمرية', 'ماكياج الشخصيات المتعددة'],
      en: ['Historical Likeness Design', 'Multi-Decade Aging', 'Multi-Role Transformations'],
    },
    archiveNote: {
      ar: 'يروي عشوب تفاصيل مكالمة أحمد زكي الساعة 7 صباحاً وانبهار شقيقة السادات في لقاءاته التليفزيونية المرفقة.',
      en: 'Ashoub recounts Ahmed Zaki’s 7 AM call and Sadat’s sister’s astonishment in the featured interviews below.',
    },
  },
  {
    id: 'contemporary-legacy',
    index: '03',
    era: { ar: '2011 – الحاضر', en: '2011 – Present' },
    title: {
      ar: 'الإشراف الفني والتمثيل والإنتاج',
      en: 'Supervision, Acting & Production',
    },
    shortHook: {
      ar: 'إشراف فني على كبرى مسلسلات الدراما الحديثة مع تجارب بارزة في التمثيل والإنتاج.',
      en: 'Supervising major modern TV epics alongside acting and production credits.',
    },
    summaryPoints: {
      ar: [
        'أشرف على الماكياج وتصميم الشخصيات في أعمال حديثة بارزة منها «بنت اسمها ذات» (2013)، «صديق العمر» (2014)، «المشخصاتي 2» (2016)، و«ليلة السقوط» (2023).',
        'شارك بنفسه أمام الكاميرا في 4 أعمال تمثيلية وساهم في الإنتاج السينمائي، إلى جانب تخريج جيل كامل من فناني الماكياج العرب.',
      ],
      en: [
        'Supervised makeup and character design in major modern works including A Girl Named Zat (2013), Friend of a Lifetime (2014), Al-Moshakhasaty 2 (2016), and Night of the Fall (2023).',
        'Appeared onscreen in 4 acting roles, produced 3 projects, and mentored an entire generation of Arab makeup artists.',
      ],
    },
    expandedStory: {
      ar: 'لم يقتصر أثر محمد عشوب على تنفيذ الشخصيات فقط، بل امتد لتطوير لغة الإشراف على الماكياج في الدراما العربية الحديثة. ففي مسلسل «بنت اسمها ذات» قاد تحول بطلة العمل عبر أكثر من خمسة عقود متواصلة، وفي «المشخصاتي 2» أشرف على تحويل تامر عبدالمنعم لعدة شخصيات سياسية وعامة في فيلم واحد.',
      en: 'Mohamed Ashoub’s influence extends beyond execution into full artistic supervision. In A Girl Named Zat he guided character aging across five decades, and in Al-Moshakhasaty 2 he oversaw multiple political and public-figure transformations in a single feature.',
    },
    techniques: {
      ar: ['الإشراف الكامل على فرق الماكياج', 'الاستمرارية الدرامية عبر العقود', 'تصميم الشخصيات المتعددة'],
      en: ['Department Supervision', 'Cross-Decade Continuity', 'Multi-Character Prosthetics'],
    },
    archiveNote: {
      ar: 'يتجاوز إجمالي رصيده الموثّق 225 عمل ماكياج ضمن 237 مشاركة سينمائية ودرامية ومسرحية.',
      en: 'Documented credits encompass 225 makeup works across 237 total cinema, television, and theater entries.',
    },
  },
];

export const FILM_CATEGORIES: { id: FilmCategory; label: LocalizedText }[] = [
  { id: 'all', label: { ar: 'كل المختارات', en: 'All Highlights' } },
  { id: 'biopics', label: { ar: 'سير ذاتية وتاريخي', en: 'Biopics & Historical' } },
  { id: 'cinema', label: { ar: 'سينما', en: 'Cinema' } },
  { id: 'drama', label: { ar: 'دراما تليفزيونية', en: 'TV Drama' } },
];

export const ARCHIVE_FILTER_TABS: { id: ArchiveFilterType; label: LocalizedText }[] = [
  { id: 'all', label: { ar: 'الكل', en: 'All' } },
  { id: 'film', label: { ar: 'أفلام سينمائية', en: 'Films' } },
  { id: 'series', label: { ar: 'مسلسلات ودراما', en: 'TV Series' } },
  { id: 'stage', label: { ar: 'مسرح وسهرات', en: 'Stage & Specials' } },
  { id: 'acting_producing', label: { ar: 'تمثيل وإنتاج وأدوار أخرى', en: 'Acting, Production & Other' } },
];

export const FILMOGRAPHY_WORKS: FilmWork[] = [
  {
    id: 'days-of-sadat',
    title: { ar: 'أيام السادات', en: 'Days of Sadat' },
    year: '2001',
    category: 'biopics',
    categoryLabel: { ar: 'سير ذاتية وتاريخي', en: 'Biopics & Historical' },
    creditRole: { ar: 'ماكيير', en: 'Makeup Artist' },
    director: { ar: 'محمد خان', en: 'Mohamed Khan' },
    starring: { ar: 'أحمد زكي · ميرفت أمين · منى زكي', en: 'Ahmed Zaki · Mervat Amin · Mona Zaki' },
    hook: {
      ar: 'الأيقونة الأهم في السير الذاتية العربية بتجسيد مذهل للرئيس أنور السادات.',
      en: 'Arab cinema’s defining historical biopic portraying President Anwar El-Sadat.',
    },
    posterImage: '/media/work_sadat.jpg',
    featured: true,
    fullCredits: { ar: 'ماكيير — فيلم سيرة ذاتية وتاريخي مصري (2001)', en: 'Makeup Artist — Egyptian Historical Biopic (2001)' },
    prostheticBreakdown: {
      ar: 'تشكيل كامل للمراحل العمرية للرئيس السادات على ملامح أحمد زكي بما يشمل خط الشعر وتجاعيد التقدم في السن وتوحيد الملامح الأرشيفية.',
      en: 'Complete multi-decade aging and historical likeness sculpting for Ahmed Zaki matching archival footage.',
    },
    behindTheScenes: {
      ar: 'تحدث محمد عشوب في عدة لقاءات تليفزيونية عن انبهار أسرة الرئيس الراحل السادات بالتطابق المذهل عند رؤية أحمد زكي.',
      en: 'Ashoub frequently recalls President Sadat’s family’s amazement at the likeness achieved with Ahmed Zaki.',
    },
  },
  {
    id: 'maali-al-wazir',
    title: { ar: 'معالي الوزير', en: 'His Excellency the Minister' },
    year: '2002',
    category: 'cinema',
    categoryLabel: { ar: 'سينما', en: 'Cinema' },
    creditRole: { ar: 'ماكيير أحمد زكي', en: 'Makeup Artist (Ahmed Zaki)' },
    director: { ar: 'سمير سيف', en: 'Samir Seif' },
    starring: { ar: 'أحمد زكي · لبلبة · يسرا · هشام عبدالحميد', en: 'Ahmed Zaki · Lebleba · Yousra' },
    hook: {
      ar: 'تعاون خاص كـ«ماكيير أحمد زكي» في أحد أعظم أدواره النفسية والسياسية.',
      en: 'Dedicated makeup artistry for Ahmed Zaki in one of his finest dramatic performances.',
    },
    posterImage: '/media/work_maali_wazir.jpg',
    featured: true,
    fullCredits: { ar: 'ماكيير أحمد زكي — تأليف وحيد حامد وإخراج سمير سيف', en: 'Ahmed Zaki’s Makeup Artist — Written by Wahid Hamed' },
    prostheticBreakdown: {
      ar: 'صياغة ملامح الوقار السلطوي ثم الانتقال التدريجي لملامح التوتر والأرق المرضي مع تصاعد كوابيس الوزير.',
      en: 'Crafted formal ministerial gravitas shifting gradually into deep psychological exhaustion.',
    },
    behindTheScenes: {
      ar: 'أحد أهم أفلام السينما المصرية في الألفية الجديدة واستمرار للثنائية التاريخية بين زكي وعشوب.',
      en: 'A landmark Egyptian film of the 2000s continuing the iconic Zaki–Ashoub partnership.',
    },
  },
  {
    id: 'al-irhab-wal-kabab',
    title: { ar: 'الإرهاب والكباب', en: 'Terrorism and Kebab' },
    year: '1992',
    category: 'cinema',
    categoryLabel: { ar: 'سينما', en: 'Cinema' },
    creditRole: { ar: 'ماكيير', en: 'Makeup Artist' },
    director: { ar: 'شريف عرفة', en: 'Sherif Arafa' },
    starring: { ar: 'عادل إمام · يسرا · كمال الشناوي', en: 'Adel Imam · Yousra · Kamal El-Shennawy' },
    hook: {
      ar: 'واقعية قاهرية صادقة في واحدة من خالدات الكوميديا السوداء بالسينما المصرية.',
      en: 'Grounded Cairene realism in one of Egyptian cinema’s greatest dark comedies.',
    },
    posterImage: '/media/work_irhab_kabab.jpg',
    featured: true,
    fullCredits: { ar: 'ماكيير — تأليف وحيد حامد وإخراج شريف عرفة (1992)', en: 'Makeup Artist — Directed by Sherif Arafa (1992)' },
    prostheticBreakdown: {
      ar: 'إبراز ملامح الإرهاق اليومي والاحتقان الداخلي لعشرات الشخصيات المحاصرة داخل مجمع التحرير بدون تكلف مصطنع.',
      en: 'Naturalistic sweat, fatigue, and everyday authenticity across an ensemble cast inside the Mogamma building.',
    },
    behindTheScenes: {
      ar: 'يُعد من أبرز الأعمال الجماهيرية التي جمعت عشوب بالنجم عادل إمام والمخرج شريف عرفة.',
      en: 'One of Ashoub’s celebrated collaborations with Adel Imam and director Sherif Arafa.',
    },
  },
  {
    id: 'al-bey-al-bawab',
    title: { ar: 'البيه البواب', en: 'Al-Bey Al-Bawab' },
    year: '1987',
    category: 'cinema',
    categoryLabel: { ar: 'سينما', en: 'Cinema' },
    creditRole: { ar: 'ماكيير', en: 'Makeup Artist' },
    director: { ar: 'حسن إبراهيم', en: 'Hassan Ibrahim' },
    starring: { ar: 'أحمد زكي · صفية العمري · فؤاد المهندس', en: 'Ahmed Zaki · Safia El-Emari · Fouad El-Mohandes' },
    hook: {
      ar: 'التحول الاجتماعي والشكلي الشهير لشخصية «عبدالسميع» من بواب بسيط إلى رجل أعمال.',
      en: 'The unforgettable social and visual transformation of Abdel-Samie from doorkeeper to tycoon.',
    },
    posterImage: '/media/work_beeh_bawab.jpg',
    featured: true,
    fullCredits: { ar: 'ماكيير — فيلم كوميدي اجتماعي (1987)', en: 'Makeup Artist — Social Comedy Feature (1987)' },
    prostheticBreakdown: {
      ar: 'رسم نقلة بصرية واضحة في البشرة والشعر والهيئة العامة للشخصية تترجم صعودها المادي السريع.',
      en: 'Designed a sharp visual evolution in skin grooming, hair, and posture reflecting sudden wealth.',
    },
    behindTheScenes: {
      ar: 'محطة مبكرة رسّخت التفاهم الفني الكبير بين محمد عشوب والنجم أحمد زكي.',
      en: 'An early milestone cementing the creative bond between Mohamed Ashoub and Ahmed Zaki.',
    },
  },
  {
    id: 'al-moshakhasaty',
    title: { ar: 'المشخصاتي', en: 'Al-Moshakhasaty' },
    year: '2003',
    category: 'cinema',
    categoryLabel: { ar: 'سينما', en: 'Cinema' },
    creditRole: { ar: 'ماكيير (وظهر بشخصيته)', en: 'Makeup Artist & Cameo' },
    director: { ar: 'فخر الدين نجيدة', en: 'Fakhr El-Din Nagida' },
    starring: { ar: 'تامر عبدالمنعم · شيماء عقيد · حجاج عبدالعظيم', en: 'Tamer Abdel Moneim · Haggag Abdel Azim' },
    hook: {
      ar: 'معمل متكامل لفن التقمص والماكياج وتغيير الملامح لعدة مشاهير في فيلم واحد.',
      en: 'A full showcase of disguise and multi-celebrity facial transformation in one feature.',
    },
    posterImage: '/media/work_moshakhasaty.jpg',
    featured: true,
    fullCredits: { ar: 'ماكيير + مشاركة تمثيلية — فيلم كوميدي (2003)', en: 'Makeup Artist & Special Appearance (2003)' },
    prostheticBreakdown: {
      ar: 'تصميم وتنفيذ عشرات التحولات الشكلية السريعة لتقليد شخصيات فنية وإعلامية بارزة بدقة لافتة.',
      en: 'Executed numerous celebrity impersonation transformations using custom facial pieces and wigs.',
    },
    behindTheScenes: {
      ar: 'واحد من 4 أعمال موثقة ظهر فيها محمد عشوب أمام الكاميرا إلى جانب عمله كماكيير.',
      en: 'One of 4 documented credits where Mohamed Ashoub also appeared onscreen.',
    },
  },
  {
    id: 'asmahan-2008',
    title: { ar: 'مسلسل أسمهان', en: 'Asmahan (TV Series)' },
    year: '2008',
    category: 'biopics',
    categoryLabel: { ar: 'سير ذاتية وتاريخي', en: 'Biopics & Historical' },
    creditRole: { ar: 'ماكيير', en: 'Makeup Artist' },
    director: { ar: 'شوقي الماجري', en: 'Shawqi Al-Majri' },
    starring: { ar: 'سولاف فواخرجي · فراس إبراهيم · أحمد شاكر', en: 'Sulaf Fawakherji · Firas Ibrahim' },
    hook: {
      ar: 'إحياء سحر الثلاثينيات والأربعينيات وسيرة أسطورة الطرب العربي أسمهان.',
      en: 'Recreating the golden glamour of 1930s–40s Cairo and Beirut for the Asmahan biopic.',
    },
    posterImage: '/media/work_asmahan.jpg',
    featured: true,
    fullCredits: { ar: 'ماكيير — مسلسل سيرة ذاتية عربي مشترك (2008)', en: 'Makeup Artist — Pan-Arab Biopic Series (2008)' },
    prostheticBreakdown: {
      ar: 'تشكيل الملامح الكلاسيكية لشخصيات الفن والسياسة في النصف الأول من القرن العشرين بدقة تاريخية.',
      en: 'Period-accurate character makeup for major musical and political figures of the early 20th century.',
    },
    behindTheScenes: {
      ar: 'أحد أنجح مسلسلات السير الذاتية في تاريخ الدراما العربية الحديثة.',
      en: 'Widely celebrated as one of the most successful biographical dramas in modern Arab television.',
    },
  },
  {
    id: 'malika-fi-al-manfa',
    title: { ar: 'ملكة في المنفى', en: 'Queen in Exile' },
    year: '2010',
    category: 'biopics',
    categoryLabel: { ar: 'سير ذاتية وتاريخي', en: 'Biopics & Historical' },
    creditRole: { ar: 'ماكياج شخصية الملكة نازلي', en: 'Queen Nazli Makeup Artist' },
    director: { ar: 'محمد زهير رجب · وائل فهمي عبدالحميد', en: 'Mohamed Zoheir Ragab' },
    starring: { ar: 'نادية الجندي · محمود قابيل · كمال أبو رية', en: 'Nadia El-Gendy · Mahmoud Kabil' },
    hook: {
      ar: 'تصميم ملامح الملكة نازلي عبر خمسة عقود من المجد الملكي إلى المنفى.',
      en: 'Five decades of transformation portraying Queen Nazli from royal court to exile.',
    },
    posterImage: '/media/work_malika_manfa.jpg',
    featured: true,
    fullCredits: { ar: 'ماكياج شخصية الملكة نازلي — مسلسل تاريخي (2010)', en: 'Makeup Artist for Queen Nazli — Historical Drama (2010)' },
    prostheticBreakdown: {
      ar: 'تدرج عمري وملكي دقيق يربط بين شباب الملكة في قصر عابدين وشيخوختها في الولايات المتحدة.',
      en: 'Detailed royal styling and multi-stage aging connecting youth in Abdeen Palace to late life abroad.',
    },
    behindTheScenes: {
      ar: 'أفردت تترات المسلسل تنويهاً خاصاً بدور محمد عشوب في تصميم ماكياج شخصية الملكة نازلي.',
      en: 'The series credits specially highlight Ashoub’s dedicated design of Queen Nazli’s character makeup.',
    },
  },
  {
    id: 'bint-esmaha-zat',
    title: { ar: 'بنت اسمها ذات', en: 'A Girl Named Zat' },
    year: '2013',
    category: 'drama',
    categoryLabel: { ar: 'دراما تليفزيونية', en: 'TV Drama' },
    creditRole: { ar: 'مشرف الماكيير', en: 'Makeup Supervisor' },
    director: { ar: 'كاملة أبو ذكري · خيري بشارة', en: 'Kamla Abu Zekri · Khairy Beshara' },
    starring: { ar: 'نيللي كريم · باسم سمرة · انتصار', en: 'Nelly Karim · Bassem Samra · Entesar' },
    hook: {
      ar: 'إشراف على التطور العمري والزمني لشخصيات المسلسل عبر 60 عاماً من تاريخ مصر.',
      en: 'Supervising six decades of naturalistic aging across modern Egyptian history.',
    },
    posterImage: '/media/work_zat.jpg',
    featured: true,
    fullCredits: { ar: 'مشرف الماكيير — عن رواية صنع الله إبراهيم (2013)', en: 'Makeup Supervisor — Based on Sonallah Ibrahim’s novel (2013)' },
    prostheticBreakdown: {
      ar: 'مراقبة الاستمرارية البصرية لملامح نيللي كريم وباسم سمرة من الخمسينيات حتى ثورة يناير دون مبالغة درامية.',
      en: 'Guided subtle decade-by-decade visual continuity for Nelly Karim and Bassem Samra from the 1950s to 2011.',
    },
    behindTheScenes: {
      ar: 'يُصنّف «بنت اسمها ذات» كأحد أعظم المسلسلات في تاريخ الدراما المصرية الحديثة.',
      en: 'Widely hailed as one of the finest television dramas in modern Egyptian history.',
    },
  },
  {
    id: 'al-moshakhasaty-2',
    title: { ar: 'المشخصاتي 2', en: 'Al-Moshakhasaty 2' },
    year: '2016',
    category: 'cinema',
    categoryLabel: { ar: 'سينما', en: 'Cinema' },
    creditRole: { ar: 'المشرف على الشخصيات والمكياج', en: 'Character & Makeup Supervisor' },
    director: { ar: 'محمد صلاح أبو سيف', en: 'Mohamed Salah Abu Seif' },
    starring: { ar: 'تامر عبدالمنعم · يوسف شعبان · انتصار', en: 'Tamer Abdel Moneim · Youssef Shaaban' },
    hook: {
      ar: 'إشراف كامل على صناعة شخصيات سياسية وعامة معاصرة بدقة تقنية عالية.',
      en: 'Full supervision of complex contemporary political and public-figure disguises.',
    },
    posterImage: '/media/work_moshakhasaty2.jpg',
    featured: false,
    fullCredits: { ar: 'المشرف على الشخصيات والمكياج (2016)', en: 'Character & Makeup Supervisor (2016)' },
    prostheticBreakdown: {
      ar: 'استخدام تقنيات قوالب وتنكر احترافية لتجسيد شخصيات حقيقية من المشهد السياسي والاجتماعي الحديث.',
      en: 'Supervised prosthetic sculpting and likeness makeup for contemporary political personas.',
    },
    behindTheScenes: {
      ar: 'شهد الجزء الثاني توسيع دور عشوب ليتولى الإشراف الكامل على تصميم الشخصيات بالفيلم.',
      en: 'Expanded Ashoub’s role to complete character and makeup supervision across the sequel.',
    },
  },
  {
    id: 'sadiq-al-omr',
    title: { ar: 'صديق العمر', en: 'Friend of a Lifetime' },
    year: '2014',
    category: 'biopics',
    categoryLabel: { ar: 'سير ذاتية وتاريخي', en: 'Biopics & Historical' },
    creditRole: { ar: 'ماكيير', en: 'Makeup Artist' },
    director: { ar: 'عثمان أبو لبن', en: 'Othman Abu Laban' },
    starring: { ar: 'جمال سليمان · باسم سمرة · درة', en: 'Jamal Soliman · Bassem Samra · Dorra' },
    hook: {
      ar: 'تجسيد الشخصيات القيادية التاريخية في حقبة الخمسينيات والستينيات بدقة لافتة.',
      en: 'Portraying iconic 1950s–60s Egyptian historical leaders with painstaking fidelity.',
    },
    posterImage: '/media/work_sadiq_omr.jpg',
    featured: false,
    fullCredits: { ar: 'ماكيير — مسلسل تاريخي وسيرة ذاتية (2014)', en: 'Makeup Artist — Historical Biopic Series (2014)' },
    prostheticBreakdown: {
      ar: 'تشكيل ملامح الرئيس جمال عبدالناصر والمشير عبدالحكيم عامر وكبار قيادات الحقبة عبر مراحل زمنية متعاقبة.',
      en: 'Likeness crafting for Gamal Abdel Nasser, Abdel Hakim Amer, and key historical figures across decades.',
    },
    behindTheScenes: {
      ar: 'استعان فريق العمل بخبرة عشوب التاريخية الفريدة في السير السياسية المصرية.',
      en: 'The production relied on Ashoub’s unmatched track record in Egyptian political biopics.',
    },
  },
  {
    id: 'al-mosafer',
    title: { ar: 'المسافر', en: 'The Traveller' },
    year: '2010',
    category: 'cinema',
    categoryLabel: { ar: 'سينما', en: 'Cinema' },
    creditRole: { ar: 'ماكيير', en: 'Makeup Artist' },
    director: { ar: 'أحمد ماهر', en: 'Ahmed Maher' },
    starring: { ar: 'عمر الشريف · خالد النبوي · سيرين عبدالنور', en: 'Omar Sharif · Khaled El-Nabawy · Cyrine Abdelnour' },
    hook: {
      ar: 'عمل سينمائي دولي بمشاركة النجم العالمي عمر الشريف مثّل مصر في مهرجان فينيسيا.',
      en: 'An international feature starring Omar Sharif that competed at the Venice Film Festival.',
    },
    posterImage: '/media/work_mosafer.jpg',
    featured: false,
    fullCredits: { ar: 'ماكيير — المسابقة الرسمية لمهرجان فينيسيا السينمائي', en: 'Makeup Artist — Venice Film Festival Official Competition' },
    prostheticBreakdown: {
      ar: 'مواكبة ثلاث حقب زمنية مختلفة (1948، 1973، 2001) في إضاءة سينمائية شعرية عالية الدقة.',
      en: 'Crafted period looks across three eras (1948, 1973, 2001) under poetic cinematic lighting.',
    },
    behindTheScenes: {
      ar: 'تعاون مميز جمع محمد عشوب بأسطورة السينما العالمية عمر الشريف والنجم خالد النبوي.',
      en: 'A prestigious collaboration uniting Mohamed Ashoub with international icon Omar Sharif.',
    },
  },
  {
    id: 'leilat-al-soqout',
    title: { ar: 'ليلة السقوط', en: 'Night of the Fall' },
    year: '2023',
    category: 'drama',
    categoryLabel: { ar: 'دراما تليفزيونية', en: 'TV Drama' },
    creditRole: { ar: 'ماكيير', en: 'Makeup Artist' },
    director: { ar: 'ناجي طعمي', en: 'Naji Toami' },
    starring: { ar: 'طارق لطفي · صبا مبارك · باسم ياخور', en: 'Tarek Lotfy · Saba Mubarak · Bassem Yakhour' },
    hook: {
      ar: 'مؤثرات وجروح ومعارك واقعية في إنتاج عربي ضخم يوثق أحداث الموصل.',
      en: 'Realist battle trauma and character effects in a major Arab dramatic production.',
    },
    posterImage: '/media/work_leilat_soqout.jpg',
    featured: false,
    fullCredits: { ar: 'ماكيير — مسلسل درامي وتاريخي معاصر (2023)', en: 'Makeup Artist — Contemporary Historical Drama (2023)' },
    prostheticBreakdown: {
      ar: 'تنفيذ آثار المعارك والإصابات وتغيير هيئات الشخصيات المتطرفة بدقة واقعية قاسية تلائم الأجواء التوثيقية للعمل.',
      en: 'Delivered raw, documentary-grade battle injuries, aging, and austere character transformations.',
    },
    behindTheScenes: {
      ar: 'أحدث محطات محمد عشوب الدرامية الكبرى التي تؤكد استمرار حضوره وتأثيره في الصناعة.',
      en: 'One of Ashoub’s most recent major productions, proving his enduring creative vitality.',
    },
  },
  {
    id: 'al-ressala',
    title: { ar: 'الرسالة', en: 'The Message' },
    year: '1976',
    category: 'biopics',
    categoryLabel: { ar: 'سير ذاتية وتاريخي', en: 'Biopics & Historical' },
    creditRole: { ar: 'فريق الماكياج', en: 'Makeup Team' },
    director: { ar: 'مصطفى العقاد', en: 'Moustapha Akkad' },
    starring: { ar: 'عبدالله غيث · منى واصف · حمدي غيث', en: 'Abdullah Ghaith · Muna Wassef · Hamdi Ghaith' },
    hook: {
      ar: 'الملحمة التاريخية العالمية للمخرج مصطفى العقاد التي شكّلت علامة فارقة في السينما.',
      en: 'Moustapha Akkad’s international historical epic that set new standards for Arab cinema.',
    },
    posterImage: '/media/work_ressala.jpg',
    featured: false,
    fullCredits: { ar: 'عمل تاريخي ملحمي عالمي (1976)', en: 'International Historical Epic (1976)' },
    prostheticBreakdown: {
      ar: 'ماكياج تاريخي وصحراوي ومعارك مفتوحة تحت شمس الصحراء القاسية لآلاف الممثلين والمجاميع.',
      en: 'Desert-endurance historical makeup, facial hair, and battle craft under harsh outdoor conditions.',
    },
    behindTheScenes: {
      ar: 'أحد أبرز الأفلام الملحمية الموثقة ضمن محطات السبعينيات في مسيرة محمد عشوب.',
      en: 'A standout epic production from the 1970s chapter of Ashoub’s career.',
    },
  },
  {
    id: 'al-bahth-an-fadeha',
    title: { ar: 'البحث عن فضيحة', en: 'Searching for a Scandal' },
    year: '1973',
    category: 'cinema',
    categoryLabel: { ar: 'سينما', en: 'Cinema' },
    creditRole: { ar: 'مساعد ماكيير', en: 'Assistant Makeup Artist' },
    director: { ar: 'نيازي مصطفى', en: 'Niazi Mostafa' },
    starring: { ar: 'عادل إمام · سمير صبري · ميرفت أمين', en: 'Adel Imam · Samir Sabri · Mervat Amin' },
    hook: {
      ar: 'أحد أشهر كلاسيكيات الكوميديا المصرية التي جمعت نخبة من كبار نجوم السبعينيات.',
      en: 'One of Egypt’s most beloved 1970s comedy classics uniting a stellar ensemble cast.',
    },
    posterImage: '/media/work_bahth_fadeha.jpg',
    featured: false,
    fullCredits: { ar: 'مساعد ماكيير — إخراج نيازي مصطفى (1973)', en: 'Assistant Makeup Artist — Directed by Niazi Mostafa (1973)' },
    prostheticBreakdown: {
      ar: 'تصميم الإطلالات الكوميدية والملامح المميزة لنجوم الفيلم وضيوف الشرف في حقبة السبعينيات.',
      en: 'Classic 1970s comedic styling and expressive character looks across the star-studded cast.',
    },
    behindTheScenes: {
      ar: 'بداية مبكرة للعمل مع النجم عادل إمام استمرت لعقود لاحقة.',
      en: 'An early collaboration with Adel Imam that blossomed over the decades that followed.',
    },
  },
  {
    id: 'ard-al-nefaq',
    title: { ar: 'أرض النفاق', en: 'Land of Hypocrisy' },
    year: '1968',
    category: 'cinema',
    categoryLabel: { ar: 'سينما', en: 'Cinema' },
    creditRole: { ar: 'مساعد ماكيير', en: 'Assistant Makeup Artist' },
    director: { ar: 'فطين عبدالوهاب', en: 'Fatin Abdel Wahab' },
    starring: { ar: 'فؤاد المهندس · شويكار · سميحة أيوب', en: 'Fouad El-Mohandes · Shwikar · Samiha Ayoub' },
    hook: {
      ar: 'تحفة فطين عبدالوهاب وفؤاد المهندس بالأبيض والأسود في بدايات مسيرة عشوب.',
      en: 'Fatin Abdel Wahab and Fouad El-Mohandes’s black-and-white masterpiece from Ashoub’s early years.',
    },
    posterImage: '/media/work_ard_nefaq.jpg',
    featured: false,
    fullCredits: { ar: 'مساعد ماكيير — عن رواية يوسف السباعي (1968)', en: 'Assistant Makeup Artist — Based on Youssef El-Sebai’s novel (1968)' },
    prostheticBreakdown: {
      ar: 'تشكيل درجات الظل والنور للماكياج الكلاسيكي الخاص بالتصوير السينمائي بالأبيض والأسود.',
      en: 'Precision monochrome tonal shading tailored specifically for classic black-and-white cinematography.',
    },
    behindTheScenes: {
      ar: 'تعلّم عشوب في هذه المرحلة أسرار الماكياج السينمائي للأبيض والأسود على يد رواد الجيل الأول.',
      en: 'Honed the specialized craft of black-and-white cinema makeup alongside Egypt’s first-generation masters.',
    },
  },
  {
    id: 'al-zawga-al-tanya',
    title: { ar: 'الزوجة الثانية', en: 'The Second Wife' },
    year: '1967',
    category: 'cinema',
    categoryLabel: { ar: 'سينما', en: 'Cinema' },
    creditRole: { ar: 'م. ماكيير', en: 'Assistant Makeup Artist' },
    director: { ar: 'صلاح أبو سيف', en: 'Salah Abu Seif' },
    starring: { ar: 'سعاد حسني · شكري سرحان · صلاح منصور', en: 'Soad Hosny · Shoukry Sarhan · Salah Mansour' },
    hook: {
      ar: 'أحد أهم 100 فيلم في تاريخ السينما المصرية ومن أوائل الأعمال الموثّقة في مسيرة عشوب.',
      en: 'One of Egyptian cinema’s top 100 films and among the earliest documented credits of Ashoub’s career.',
    },
    posterImage: '/media/work_zawga_tanya.jpg',
    featured: false,
    fullCredits: { ar: 'مساعد ماكيير — إخراج صلاح أبو سيف (1967)', en: 'Assistant Makeup Artist — Directed by Salah Abu Seif (1967)' },
    prostheticBreakdown: {
      ar: 'واقعية ريفية خالصة تبرز تفاصيل الوجوه تحت عدسة الواقعية المصرية الخالدة.',
      en: 'Pure rural Egyptian realism crafted for Salah Abu Seif’s iconic realist lens.',
    },
    behindTheScenes: {
      ar: 'يمثل الفيلم نقطة انطلاق ذهبية موثقة لمحمد عشوب بجوار عمالقة مثل سعاد حسني وصلاح منصور وسناء جميل.',
      en: 'A golden documented starting point alongside legends Soad Hosny, Salah Mansour, and Sanaa Gamil.',
    },
  },
];

export const MEDIA_VIDEOS: MediaVideo[] = [
  {
    id: 'hpTuxQAfZ9s',
    title: {
      ar: 'أحمد زكي قالي أنا في ماكياج السادات شبه علي الكسار.. ورشدي أباظة تنبأ بمرضه',
      en: 'Ahmed Zaki Joked He Looked Like Ali El-Kassar in Sadat Makeup Test',
    },
    channel: { ar: 'قناة ألفا · Alfa Tv Network', en: 'Alfa Tv Network' },
    duration: '30:13',
    category: { ar: 'حوار خاص', en: 'Special Interview' },
    youtubeId: 'hpTuxQAfZ9s',
    youtubeUrl: 'https://www.youtube.com/watch?v=hpTuxQAfZ9s',
    thumbnail: '/media/yt_hpTuxQAfZ9s.jpg',
    hook: {
      ar: 'حكايات طريفة ونادرة يرويها محمد عشوب عن كواليس أول تجربة ماكياج لفيلم «أيام السادات» وذكرياته مع رشدي أباظة.',
      en: 'Rare stories from Mohamed Ashoub about the very first Sadat makeup test with Ahmed Zaki and memories with Rushdy Abaza.',
    },
    expandedNotes: {
      ar: 'يتناول اللقاء كواليس العمل مع كبار نجوم السينما المصرية، وتفاصيل الصداقة الإنسانية التي جمعت محمد عشوب بأحمد زكي، وكيف تحول القلق الأولي في غرفة الماكياج إلى واحدة من أعظم لحظات السينما العربية.',
      en: 'Covers intimate studio memories with Egypt’s biggest stars, his bond with Ahmed Zaki, and how initial makeup-room doubts turned into an unforgettable cinema triumph.',
    },
  },
  {
    id: 'vJQqZn_13kI',
    title: {
      ar: 'مفاجأة عن إشادة شقيقة السادات.. وسر مكالمة أحمد زكي له في الـ 7 صباحاً',
      en: 'Sadat’s Sister’s Praise & Ahmed Zaki’s 7 AM Phone Call',
    },
    channel: { ar: 'تلفزيون النهار · Al Nahar TV', en: 'Al Nahar TV' },
    duration: '07:12',
    category: { ar: 'كواليس السادات', en: 'Sadat BTS' },
    youtubeId: 'vJQqZn_13kI',
    youtubeUrl: 'https://www.youtube.com/watch?v=vJQqZn_13kI',
    thumbnail: '/media/yt_vJQqZn_13kI.jpg',
    hook: {
      ar: 'يكشف محمد عشوب عن رد فعل شقيقة الرئيس الراحل أنور السادات عند رؤية الماكياج وسر مكالمة أحمد زكي المبكرة.',
      en: 'Ashoub reveals the emotional reaction of President Sadat’s sister and the story behind Ahmed Zaki’s early morning call.',
    },
    expandedNotes: {
      ar: 'يروي عشوب تفاصيل إنسانية مؤثرة حول لحظة مشاهدة أسرة الرئيس السادات لأحمد زكي بملامح الشخصية، وما دار بينه وبين النجم الراحل قبل انطلاق التصوير.',
      en: 'A heartfelt recounting of the moment Sadat’s family first saw Zaki transformed, and the conversation that preceded principal photography.',
    },
  },
  {
    id: 'r1A9Cp6s_VA',
    title: {
      ar: 'كيف حوّل ملامح أحمد زكي إلى الرئيس أنور السادات وانبهار أسرة الريس',
      en: 'How He Transformed Ahmed Zaki Into President Anwar El-Sadat',
    },
    channel: { ar: 'EGY Group', en: 'EGY Group' },
    duration: '04:25',
    category: { ar: 'أسرار الماكياج', en: 'Makeup Craft' },
    youtubeId: 'r1A9Cp6s_VA',
    youtubeUrl: 'https://www.youtube.com/watch?v=r1A9Cp6s_VA',
    thumbnail: '/media/yt_r1A9Cp6s_VA.jpg',
    hook: {
      ar: 'شرح مركز من محمد عشوب لأسرار وتفاصيل تحويل وجه أحمد زكي ليصبح نسخة طبق الأصل من الرئيس الراحل.',
      en: 'A focused walkthrough by Mohamed Ashoub on the exact techniques used to sculpt President Sadat’s likeness.',
    },
    expandedNotes: {
      ar: 'يتوقف عشوب عند التفاصيل التشريحية الدقيقة في الوجه والشعر التي صنعت الفارق البصري الحقيقي في «أيام السادات».',
      en: 'Highlights the subtle anatomical and hairline adjustments that created the unmistakable screen likeness in Days of Sadat.',
    },
  },
  {
    id: 'IMwqtFTIVDo',
    title: {
      ar: 'لقاء مطول: أسرار كواليس أحمد زكي والمخرج محمد خان وبيت الريس',
      en: 'Full Interview: Behind the Scenes with Ahmed Zaki & Director Mohamed Khan',
    },
    channel: { ar: 'النهار إنتي', en: 'Al Nahar Enti' },
    duration: '55:42',
    category: { ar: 'لقاء مطول', en: 'Full Feature' },
    youtubeId: 'IMwqtFTIVDo',
    youtubeUrl: 'https://www.youtube.com/watch?v=IMwqtFTIVDo',
    thumbnail: '/media/yt_IMwqtFTIVDo.jpg',
    hook: {
      ar: 'حوار شامل يمتد لقرابة ساعة كاملة يستعرض فيها عشوب محطات من تاريخ السينما المصرية وكواليس التصوير.',
      en: 'An in-depth nearly hour-long conversation spanning Egyptian cinema history, Mohamed Khan, and iconic film sets.',
    },
    expandedNotes: {
      ar: 'شهادة تاريخية ثرية من ذاكرة محمد عشوب حول أجواء البلاتوهات المصرية، ومواقف طريفة وحساسة جمعته بأحمد زكي والمخرج الراحل محمد خان.',
      en: 'A rich historical testimony recounting Egyptian soundstage stories and unforgettable moments with Ahmed Zaki and director Mohamed Khan.',
    },
  },
  {
    id: 'L2bf--R5X0U',
    title: {
      ar: 'العيلة — محمد عشوب يوضح بداية علاقته بالفنان الراحل أحمد زكي',
      en: 'How Mohamed Ashoub’s Bond with Ahmed Zaki Began',
    },
    channel: { ar: 'شبكة تلفزيون الحياة · Alhayah TV', en: 'Alhayah TV Network' },
    duration: '03:29',
    category: { ar: 'ذكريات فنية', en: 'Memories' },
    youtubeId: 'L2bf--R5X0U',
    youtubeUrl: 'https://www.youtube.com/watch?v=L2bf--R5X0U',
    thumbnail: '/media/yt_L2bf--R5X0U.jpg',
    hook: {
      ar: 'بداية التعارف الفني والإنساني بين محمد عشوب والنجم أحمد زكي وكيف تحولت إلى شراكة تاريخية.',
      en: 'The origin story of the artistic and personal friendship between Mohamed Ashoub and Ahmed Zaki.',
    },
    expandedNotes: {
      ar: 'مقطع قصير يوثق بدايات التعاون بين الاثنين والثقة الكبيرة التي منحها أحمد زكي لفن محمد عشوب.',
      en: 'A concise clip documenting their first collaborations and the artistic trust that defined their careers.',
    },
  },
  {
    id: 'Fr5TyBnlPv8',
    title: {
      ar: 'كنت متخانق مع أحمد زكي ورجعنا في فيلم أيام السادات',
      en: 'Reuniting with Ahmed Zaki for Days of Sadat',
    },
    channel: { ar: 'EGY Group', en: 'EGY Group' },
    duration: '04:06',
    category: { ar: 'كواليس خاصة', en: 'Exclusive BTS' },
    youtubeId: 'Fr5TyBnlPv8',
    youtubeUrl: 'https://www.youtube.com/watch?v=Fr5TyBnlPv8',
    thumbnail: '/media/yt_Fr5TyBnlPv8.jpg',
    hook: {
      ar: 'قصة إنسانية عن المصالحة التي جمعتهما مجدداً قبيل تصوير أضخم مشروع في مسيرتهما المشتركة.',
      en: 'The human story behind their reunion right before embarking on the most ambitious film of their partnership.',
    },
    expandedNotes: {
      ar: 'يروي عشوب بصدق وعفوية كيف تجاوز الخلاف مع أحمد زكي ليخرجا معاً بواحدة من أهم علامات السينما المصرية.',
      en: 'Ashoub candidly shares how they bridged a disagreement to create one of Egyptian cinema’s greatest achievements.',
    },
  },
];

export const HONORS_LIST: HonorItem[] = [
  {
    id: 'port-said-festival',
    year: '2025',
    image: '/assets/aistudio/_____81786e04.jpg',
    imagePosition: 'object-top',
    title: {
      ar: 'تكريم مهرجان بورسعيد السينمائي الدولي',
      en: 'Port Said International Film Festival Tribute',
    },
    institution: {
      ar: 'الدورة الأولى — دورة النجم محمود ياسين',
      en: 'Inaugural Edition — Mahmoud Yassin Tribute',
    },
    citation: {
      ar: 'تقديراً لمسيرته الحافلة وإسهاماته الرائدة في الارتقاء بفن الماكياج السينمائي وتصميم الشخصيات على الساحتين المصرية والعربية.',
      en: 'Honoring his distinguished career and pioneering contributions to elevating cinema makeup and character design across Egypt and the Arab world.',
    },
  },
  {
    id: 'sada-elbalad-shield',
    year: '2024',
    image: '/media/honor_press_2.jpg',
    imagePosition: 'object-top',
    title: {
      ar: 'درع تكريم مؤسسة صدى البلد عن مشواره الفني',
      en: 'Sada El-Balad Lifetime Achievement Shield',
    },
    institution: {
      ar: 'مؤسسة صدى البلد · ندوة تكريم خاصة',
      en: 'Sada El-Balad · Special Career Tribute Seminar',
    },
    citation: {
      ar: 'تكريم صحفي وإعلامي خاص عن مجمل مشواره الفني الممتد لأكثر من خمسة عقود كأحد أبرز رواد فن الماكياج في العالم العربي.',
      en: 'Special media tribute recognizing more than five decades as one of the foremost masters of cinematic makeup in the Arab world.',
    },
  },
  {
    id: 'catholic-center-cinema',
    year: '2016',
    image: '/media/honor_studio_archive.jpg',
    imagePosition: 'object-top',
    title: {
      ar: 'تكريم مهرجان المركز الكاثوليكي المصري للسينما',
      en: 'Egyptian Catholic Center Cinema Festival Tribute',
    },
    institution: {
      ar: 'المركز الكاثوليكي المصري للسينما · القاهرة',
      en: 'Egyptian Catholic Center for Cinema · Cairo',
    },
    citation: {
      ar: 'تقديراً لعطائه الاستثنائي وإخلاصه المهني في خدمة السينما المصرية وتخريج أجيال من فناني الماكياج السينمائي.',
      en: 'Recognizing his extraordinary dedication to Egyptian cinema and his mentorship of generations of makeup artists.',
    },
  },
  {
    id: 'presidential-selection',
    year: '2002',
    image: '/media/ashoub_bio.jpg',
    imagePosition: 'object-top',
    title: {
      ar: 'الاختيار الرسمي كماكيير شخصي للرئيس الأسبق',
      en: 'Personal Makeup Artist to the Former President',
    },
    institution: {
      ar: 'رئاسة الجمهورية · القاهرة',
      en: 'Presidency of Egypt · Cairo',
    },
    citation: {
      ar: 'تتويج لثقة رسمية نادرة ومكانة مهنية رفيعة اكتسبها عقب إبداعه في السير الذاتية والسينما المصرية والعربية.',
      en: 'A rare mark of official trust earned through his unmatched artistry in Egyptian cinema and historical biopics.',
    },
  },
  {
    id: 'cairo-film-festival',
    year: '1988',
    image: '/media/honor_festival_gala.jpg',
    imagePosition: 'object-top',
    title: {
      ar: 'تكريم مهرجان القاهرة السينمائي الدولي',
      en: 'Cairo International Film Festival Honor',
    },
    institution: {
      ar: 'مهرجان القاهرة السينمائي الدولي · دار الأوبرا',
      en: 'Cairo International Film Festival · Cairo',
    },
    citation: {
      ar: 'إشادة دولية بإنجازاته المتميزة في تصميم ملامح الشخصيات التاريخية والاجتماعية في السينما المصرية خلال السبعينيات والثمانينيات.',
      en: 'International recognition celebrating his mastery of historical and dramatic character makeup across the 1970s and 1980s.',
    },
  },
  {
    id: 'abnaa-al-samt-award',
    year: '1974',
    image: '/media/ashoub_hero.jpg',
    imagePosition: 'object-top',
    title: {
      ar: 'أول جائزة تقديرية في الماكياج — «أبناء الصمت»',
      en: 'First Appreciation Award in Makeup — Sons of Silence',
    },
    institution: {
      ar: 'السينما المصرية · عن فيلم «أبناء الصمت»',
      en: 'Egyptian Cinema · For Sons of Silence (1974)',
    },
    citation: {
      ar: 'أولى الجوائز التقديرية الكبرى في مسيرته، تقديراً لواقعته المؤثرة في تنفيذ ماكياج المعارك والجبهة بفيلم «أبناء الصمت».',
      en: 'His inaugural major career award, honoring the raw realism of his battlefront makeup craft in the war classic Sons of Silence.',
    },
  },
];
