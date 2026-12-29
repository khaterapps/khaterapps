/* ==========================================================================
   Khaterapps — site data
   --------------------------------------------------------------------------
   Everything the pages show comes from this file.

   To add an app:
     1. add one entry to APPS below,
     2. copy an app page (e.g. omar-calculator/index.html), rename the folder to match the
        new entry's "page" value, and change data-app to the new "id",
     3. drop the icon, the screenshots and the APK into assets/img and the
        site root.

   To change the feedback form: edit TALLY_FORM_ID (one place only).
   ========================================================================== */

var SITE = {
  name: "Khaterapps",
  owner: "Omar Khater",
  title: "Khaterapps — تطبيقات أندرويد",
  description:
    "تطبيقات أندرويد بعملها بنفسي. كل تطبيق ليه صفحته، والتحميل مباشر بصيغة APK.",
  heroLead:
    "تطبيقات أندرويد صغيرة وسريعة، بعملها بنفسي. حمّل التطبيق مباشرة بصيغة APK من غير متجر.",
  chips: ["تطبيقات أندرويد", "تحميل مباشر APK", "بدون تسجيل"],
  about:
    "الموقع ده بيتجمع فيه التطبيقات والألعاب اللي بعملها. كل واحدة ليها صفحتها لوحدها، وصور من جوه التطبيق أو اللعبة نفسها، والتحميل APK مباشر من غير متجر. لو حاجة مش شغالة، أو عندك اقتراح لتطبيق أو لعبة جديدة، اكتبه في خانة الملاحظات اللي في آخر صفحة أي تطبيق.",
  tiktok: "https://www.tiktok.com/@omar_kh_014",
  tiktokLabel: "تيك توك",
  year: new Date().getFullYear()
};

/* The feedback form. It is a Tally form: https://tally.so/r/Z9d4DB
   Used by every app page — to point the site at another form, change the id
   below and nothing else. */
var TALLY_FORM_ID = "Z9d4DB";

/* Embed options: no Tally title (the page has its own Arabic heading), no
   white box behind the form, and the iframe grows with the form. */
var TALLY_EMBED_QUERY = "alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1";

/* The public link to the same form, if a page ever needs it. */
var TALLY_FORM_URL = "https://tally.so/r/" + TALLY_FORM_ID;

var APPS = [
  {
    id: "omar-calculator",
    page: "omar-calculator/",
    kind: "app",
    name: "Omar Calculator",
    tagline: "حاسبة سريعة وبسيطة للجوال",
    summary:
      "آلة حاسبة عربية بتصميم داكن، وبتشتغل من غير إنترنت.",
    description:
      "Omar Calculator آلة حاسبة عربية بتصميم داكن وألوان نيون، وبتشتغل من غير إنترنت خالص. وجواها في الإعدادات حسابات المطوّر اللي بتوصّلك بحسابه على تيك توك.",
    icon: "assets/img/calc-icon.png",
    platform: "أندرويد",
    format: "APK",
    sizeLabel: "7.82 ميجابايت",
    downloadUrl: "https://khaterapps-stats.khaterapps-eg.workers.dev/dl/omar-calculator",
    downloadLabel: "حمّل التطبيق (APK)",
    downloadNote: "بيتحمّل ملف واحد، وتثبّته على طول.",
    downloads: [
      {
        icon: "android",
        title: "حمّل التطبيق للأندرويد",
        sub: "APK · 7.82 ميجابايت",
        url: "https://khaterapps-stats.khaterapps-eg.workers.dev/dl/omar-calculator",
        primary: true,
        download: true
      }
    ],
    installNote:
      "لو ظهرت رسالة تحذير عند التثبيت، اسمح بـ «تثبيت تطبيقات من مصادر غير معروفة» للمتصفح اللي بتحمّل منه.",
    screenshots: [
      {
        src: "assets/img/calc-splash.jpg",
        alt: "شاشة البداية في تطبيق Omar Calculator",
        caption: "شاشة البداية"
      },
      {
        src: "assets/img/calc-main.jpg",
        alt: "شاشة الحاسبة وعليها عملية 1250 × 3.5 = 4,375",
        caption: "الحاسبة"
      },
      {
        src: "assets/img/calc-converter.jpg",
        alt: "محول الوحدات، تحويل 38 مئوية إلى فهرنهايت",
        caption: "محول الوحدات"
      },
      {
        src: "assets/img/calc-tools.jpg",
        alt: "حاسبة الخصومات ونسبة الربح ومؤشر كتلة الجسم",
        caption: "الخصومات والأرباح"
      },
      {
        src: "assets/img/calc-history.jpg",
        alt: "سجل العمليات الحسابية في التطبيق",
        caption: "سجل العمليات"
      },
      {
        src: "assets/img/calc-settings.jpg",
        alt: "شاشة الإعدادات في تطبيق Omar Calculator",
        caption: "الإعدادات"
      }
    ]
  },
  {
    id: "cirrus",
    page: "cirrus/",
    kind: "app",
    name: "Cirrus",
    tagline: "الطقس في لمحة",
    summary:
      "بيوريك الطقس الحالي والساعات الجاية و7 أيام، وبيدوّر على أي مدينة، وبيعرض آخر قراءة محفوظة لو النت قطع.",
    description:
      "Cirrus تطبيق طقس عربي بسيط: الطقس الحالي، والساعات الـ24 الجاية، وتوقعات 7 أيام، وبحث عن أي مدينة. فيه وضع فاتح ووضع داكن، ولو مفيش إنترنت بيفضل عارض آخر قراءة محفوظة عشان تفضل عارف الجو. البيانات من Open-Meteo من غير حساب ولا مفتاح.",
    icon: "assets/img/cirrus-icon.png",
    platform: "أندرويد",
    format: "APK",
    version: "1.0.1",
    sizeLabel: "6.46 ميجابايت",
    downloadUrl: "https://khaterapps-stats.khaterapps-eg.workers.dev/dl/cirrus",
    downloadLabel: "حمّل التطبيق (APK)",
    downloadNote: "بيتحمّل ملف واحد، وتثبّته على طول.",
    downloads: [
      {
        icon: "android",
        title: "حمّل التطبيق للأندرويد",
        sub: "APK · 6.46 ميجابايت",
        url: "https://khaterapps-stats.khaterapps-eg.workers.dev/dl/cirrus",
        primary: true,
        download: true
      }
    ],
    glow: true,
    note:
      "بيشتغل من غير إنترنت على آخر قراءة محفوظة، والبيانات من Open-Meteo.",
    screenshots: [
      {
        src: "assets/img/cirrus-shot-now.jpg",
        alt: "شاشة الطقس الحالي في تطبيق Cirrus، بنها بالليل",
        caption: "الطقس الحالي"
      },
      {
        src: "assets/img/cirrus-shot-week.jpg",
        alt: "الساعات الجاية وتوقعات 7 أيام في تطبيق Cirrus",
        caption: "الساعات الجاية و7 أيام"
      },
      {
        src: "assets/img/cirrus-shot-home.jpg",
        alt: "الشاشة الرئيسية لتطبيق Cirrus مع بحث المدن",
        caption: "بحث المدن"
      }
    ]
  },
  {
    id: "maro",
    page: "maro/",
    kind: "app",
    name: "Maro",
    tagline: "مساعد ذكي بيرد بالمصري",
    summary:
      "مساعد ذكي بالعربي المصري: تسأله في أي حاجة، وبيرد عليك ويكمّل معاك المحادثة.",
    description:
      "مارو مساعد ذكي بالعربي المصري. بتسأله في أي حاجة، ويرد عليك بجُمَل طبيعية زي ما بتحكي مع حد، وبيفتكر سياق المحادثة عشان تكمّل من غير ما تعيد نفسك. الدخول بحساب، ومحادثاتك بتتحفظ على حسابك.",
    icon: "assets/img/maro-icon.png",
    platform: "الويب",
    specs: [
      ["المنصة", "الويب"],
      ["الإصدار", "1.0.0"],
      ["الحساب", "مطلوب"]
    ],
    glow: true,
    soonTitle: "مفيش ملف تحميل لسه",
    soonNote: "ملف التحميل هيتحط هنا أول ما يجهز.",
    note: "الدخول بحساب، ومحادثاتك بتتحفظ على حسابك. وكل رسالة بتتبعت للموديل عشان يجيب الرد.",
    screenshots: [
      {
        src: "assets/img/maro-chat.jpg",
        alt: "محادثة في مارو: سؤال عن أكلات مصرية، والرد بيقترح كشري وفتة بالصلصة وطعمية",
        caption: "محادثة مع مارو"
      },
      {
        src: "assets/img/maro-home.jpg",
        alt: "الشاشة الرئيسية في مارو قبل بداية المحادثة",
        caption: "الشاشة الرئيسية"
      }
    ]
  },
  {
    id: "tempo",
    page: "tempo/",
    kind: "app",
    name: "Tempo",
    tagline: "ساعة وساعة إيقاف ومؤقت في تطبيق واحد",
    summary:
      "تلاتة في تطبيق واحد: الساعة وساعة الإيقاف والمؤقت، ووضع بالعرض بيخليه ساعة مكتب على الترابيزة.",
    description:
      "Tempo تطبيق واحد فيه تلاتة: الساعة، وساعة الإيقاف، والمؤقت، وبتتنقل بينهم من شريط واحد فوق. لما تلف الموبايل بالعرض بيتحوّل لساعة مكتب: الخانات بتاخد عرض الشاشة كلها، ولوحة أرقام المؤقت بتقعد على اليمين جنب الأرقام مش فوقها. وفيه زرار بيمسح الهيدر والشريط والأزرار ويسيب الأرقام بس على الشاشة، ولمسة واحدة ترجّعك تاني.",
    icon: "assets/img/tempo-icon.png",
    platform: "أندرويد",
    format: "APK",
    version: "1.0.1",
    sizeLabel: "149 كيلوبايت",
    downloadUrl: "https://khaterapps-stats.khaterapps-eg.workers.dev/dl/tempo",
    downloadLabel: "حمّل التطبيق (APK)",
    downloadNote: "بيتحمّل ملف واحد، وتثبّته على طول.",
    downloads: [
      {
        icon: "android",
        title: "حمّل التطبيق للأندرويد",
        sub: "APK · 149 كيلوبايت",
        url: "https://khaterapps-stats.khaterapps-eg.workers.dev/dl/tempo",
        primary: true,
        download: true
      }
    ],
    glow: true,
    specs: [
      ["المنصة", "أندرويد"],
      ["الإصدار", "1.0.1"],
      ["الحجم", "149 كيلوبايت"],
      ["الأوضاع", "الساعة · ساعة الإيقاف · المؤقت"],
      ["الشاشة", "طولي وبالعرض"]
    ],
    installNote:
      "لو ظهرت رسالة تحذير عند التثبيت، اسمح بـ «تثبيت تطبيقات من مصادر غير معروفة» للمتصفح اللي بتحمّل منه.",
    accounts: [
      {
        name: "Omar Khater",
        handle: "omar_kh_014",
        avatar: "assets/img/omar-avatar.jpg",
        url: "https://www.tiktok.com/@omar_kh_014"
      },
      {
        name: "Khater Apps",
        handle: "khaterapps",
        avatar: "assets/img/khaterapps-avatar.png",
        url: "https://www.tiktok.com/@khaterapps"
      }
    ],
    note: "ساعة الإيقاف بالساعة والدقيقة والثانية، واللفات بتتحفظ بنفس الشكل عشان تقدر تقارنها بالوقت الكلي.",
    screenshots: [
      {
        src: "assets/img/tempo-shot-clock.jpg",
        alt: "شاشة الساعة في تطبيق Tempo على 12:32:41 وتحتها التاريخ",
        caption: "الساعة"
      },
      {
        src: "assets/img/tempo-shot-run.jpg",
        alt: "ساعة الإيقاف في تطبيق Tempo وهي شغالة على 00:00:29",
        caption: "ساعة الإيقاف شغالة"
      },
      {
        src: "assets/img/tempo-shot-laps.jpg",
        alt: "ساعة الإيقاف متوقفة على 00:00:59 وفيها 3 لفات، كل لفة بالساعة والدقيقة والثانية",
        caption: "ساعة الإيقاف متوقفة، وفيها 3 لفات"
      },
      {
        src: "assets/img/tempo-shot-timer.jpg",
        alt: "المؤقت في تطبيق Tempo على 00:04:36 وهو شغال، وتحته إيقاف و+ دقيقة وتصفير",
        caption: "المؤقت شغال"
      }
    ]
  },
  {
    id: "zone-zero",
    page: "zone-zero/",
    kind: "game",
    name: "ZONE ZERO",
    tagline: "آخر واحد واقف هو اللي يكسب",
    summary: "لعبة أونلاين سريعة، واللي يفضل واقف في آخر الجولة هو اللي يكسب.",
    description:
      "ZONE ZERO لعبة أونلاين سريعة: كل جولة ليها منطقة، واللي يفضل واقف في آخرها هو اللي يكسب. بتتلعب بنفس الحساب على أي جهاز، ونتايجك بتتحفظ وتظهر في المتصدرين.",
    icon: "assets/img/zone-zero-icon.png",
    platform: "أندرويد",
    format: "APK",
    version: "1.0.0",
    status: "قريب",
    glow: true,
    soonTitle: "اللعبة لسه مش جاهزة للتحميل",
    soonNote: "أول ما ملف APK يجهز هيظهر هنا زرار تحميل مباشر.",
    note: "اللعب محتاج حساب، ونتيجتك بتتحفظ وتظهر في المتصدرين.",
    screenshots: [
      {
        src: "assets/img/zone-zero-menu.jpg",
        alt: "الشاشة الرئيسية للعبة ZONE ZERO بالعرض، وفيها اللعب والحساب والإعدادات والعب أونلاين",
        caption: "الشاشة الرئيسية",
        wide: true
      },
      {
        src: "assets/img/zone-zero-settings.jpg",
        alt: "شاشة الإعدادات في ZONE ZERO بالعرض، وفيها الصوت وتسجيل الخروج وحسابات المطور",
        caption: "الإعدادات",
        wide: true
      }
    ]
  }
];
