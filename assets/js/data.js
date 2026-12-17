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
    "الموقع ده بيتجمع فيه التطبيقات اللي بعملها. كل تطبيق ليه صفحته لوحده، والتحميل مباشر بصيغة APK من غير متجر. لو حاجة مش شغالة، أو عندك اقتراح لتطبيق جديد، اكتبه في خانة الملاحظات اللي في آخر صفحة أي تطبيق.",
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
    name: "Omar Calculator",
    tagline: "حاسبة سريعة وبسيطة للجوال",
    summary:
      "آلة حاسبة عربية بتصميم داكن، وبتشتغل من غير إنترنت.",
    description:
      "Omar Calculator آلة حاسبة عربية بتصميم داكن وألوان نيون، وبتشتغل من غير إنترنت خالص. وجواها في الإعدادات حسابات المطوّر اللي بتوصّلك بحسابه على تيك توك.",
    icon: "assets/img/calc-icon.png",
    platform: "أندرويد · ويندوز",
    format: "APK · EXE",
    sizeLabel: "7.77 ميجابايت",
    downloadType: "مباشر، من غير متجر",
    downloadUrl: "OmarCalculator.apk",
    downloadLabel: "حمّل التطبيق (APK)",
    downloadNote: "نسخة الأندرويد ملف APK بيتثبّت على طول. نسخة الويندوز ملف واحد للويندوز 10 و11، 64 بت، بتشغّله من غير تثبيت.",
    downloads: [
      {
        icon: "android",
        title: "حمّل التطبيق للأندرويد",
        sub: "APK · 7.77 ميجابايت",
        url: "OmarCalculator.apk",
        primary: true,
        download: true
      },
      {
        icon: "windows",
        title: "حمّل التطبيق للويندوز",
        sub: "EXE · 8.4 ميجابايت · ويندوز 10 و11",
        url: "https://github.com/khaterapps/khaterapps/releases/download/desktop-v1.0.3/OmarCalculator-Windows-x64.exe"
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
  }
];
