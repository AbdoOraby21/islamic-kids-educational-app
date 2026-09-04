// ─── بيانات قسم تعلّم الصلاة ───────────────────────────────

export interface WuduStep {
  id: number;
  title: string;
  desc: string;
  tip: string;
  say?: string;
  icon: string; // lucide key
  color: string; // tailwind-friendly hex
  soft: string; // soft bg hex
}

export const WUDU_STEPS: WuduStep[] = [
  {
    id: 1,
    title: "النيّة وغسل الكفّين",
    desc: "أنوي بقلبي الوضوء للصلاة، ثم أغسل كفّيّ ثلاث مرات.",
    tip: "النية مكانها القلب، لا نحتاج أن نقولها بصوت عالٍ.",
    say: "بسم الله",
    icon: "Sparkles",
    color: "#0ea5a3",
    soft: "#d3f5ef",
  },
  {
    id: 2,
    title: "المضمضة والاستنشاق",
    desc: "أُضمضم فمي بالماء ثلاث مرات، ثم أستنشق الماء بأنفي ثلاث مرات.",
    tip: "خذ ماءً قليلًا كي لا تتأذّى، واللطف من صفات المؤمن.",
    icon: "Waves",
    color: "#38bdf8",
    soft: "#e0f2fe",
  },
  {
    id: 3,
    title: "غسل الوجه",
    desc: "أغسل وجهي كلّه من الجبهة إلى الذقن ثلاث مرات.",
    tip: "تذكّر: الماء يجعل وجهك مشرقًا وقلبك سعيدًا.",
    icon: "Smile",
    color: "#f59e0b",
    soft: "#fef3c7",
  },
  {
    id: 4,
    title: "غسل اليدين إلى المرفقين",
    desc: "أغسل يدي اليمنى من الأصابع إلى المرفق، ثم اليسرى، ثلاث مرات.",
    tip: "نبدأ دائمًا باليمين، تمامًا كما علّمنا النبي ﷺ.",
    icon: "Hand",
    color: "#fb7185",
    soft: "#ffe4e6",
  },
  {
    id: 5,
    title: "مسح الرأس والأذنين",
    desc: "أبلل يديّ وأمسح رأسي من الأمام للخلف، ثم أمسح أذنيّ مرة واحدة.",
    tip: "مسحة واحدة تكفي، بنعومة وبهدوء.",
    icon: "Ear",
    color: "#a78bfa",
    soft: "#ede9fe",
  },
  {
    id: 6,
    title: "غسل القدمين",
    desc: "أغسل قدمي اليمنى مع الكعب ثلاث مرات، ثم اليسرى.",
    tip: "لا تنسَ ما بين الأصابع! هكذا يكتمل الوضوء.",
    icon: "Footprints",
    color: "#34d399",
    soft: "#d1fae5",
  },
];

export type SalahPose =
  | "qiyam-takbir"
  | "qiyam-qiraah"
  | "ruku"
  | "qiyam-itisal"
  | "sujud"
  | "julus"
  | "tashahhud";

export interface SalahStep {
  id: number;
  name: string;
  pose: SalahPose;
  say: string;
  repeat?: string;
  desc: string;
  color: string;
}

export const SALAH_STEPS: SalahStep[] = [
  {
    id: 1,
    name: "الاستعداد والنيّة",
    pose: "qiyam-itisal",
    say: "نقف باتجاه القبلة وقلوبنا هادئة",
    desc: "نغسل أيدينا ونقف على سجادة نظيفة، ونواجه اتجاه القبلة وننوي الصلاة في قلوبنا.",
    color: "#0ea5a3",
  },
  {
    id: 2,
    name: "تكبيرة الإحرام",
    pose: "qiyam-takbir",
    say: "اللهُ أَكْبَر",
    desc: "نرفع أيدينا بجانب أذنينا ونقول الله أكبر، وبهذا تبدأ الصلاة!",
    color: "#f59e0b",
  },
  {
    id: 3,
    name: "قراءة الفاتحة",
    pose: "qiyam-qiraah",
    say: "سورة الفاتحة",
    repeat: "نقرأ الفاتحة في كل ركعة",
    desc: "نضع يدنا اليمنى فوق اليسرى على صدرنا، ونقرأ لطيفًا سورة الفاتحة.",
    color: "#38bdf8",
  },
  {
    id: 4,
    name: "الركوع",
    pose: "ruku",
    say: "سُبْحَانَ رَبِّيَ الْعَظِيم",
    repeat: "ثلاث مرات",
    desc: "ننحني وظهرنا مستقيم كطاولة صغيرة، ويدينا على ركبنا.",
    color: "#a78bfa",
  },
  {
    id: 5,
    name: "الاعتدال من الركوع",
    pose: "qiyam-itisal",
    say: "سَمِعَ اللهُ لِمَنْ حَمِدَه — رَبَّنَا وَلَكَ الْحَمْد",
    desc: "نقف منتصبين من جديد ونحمد الله على كل النِعم.",
    color: "#fb7185",
  },
  {
    id: 6,
    name: "السجود",
    pose: "sujud",
    say: "سُبْحَانَ رَبِّيَ الأَعْلَى",
    repeat: "ثلاث مرات",
    desc: "أجمل موضع! نسجد بجبهتنا وأنفنا وكفّينا وركبنا وأصابع أقدامنا، ونحن أقرب ما نكون إلى الله.",
    color: "#34d399",
  },
  {
    id: 7,
    name: "الجلسة بين السجدتين",
    pose: "julus",
    say: "رَبِّ اغْفِرْ لِي وَارْحَمْنِي",
    desc: "نجلس بهدوء مطمئنّين ونطلب من الله المغفرة والرحمة.",
    color: "#f97316",
  },
  {
    id: 8,
    name: "السجدة الثانية",
    pose: "sujud",
    say: "سُبْحَانَ رَبِّيَ الأَعْلَى",
    repeat: "ثلاث مرات",
    desc: "نسجد مرة أخرى مثل السجدة الأولى تمامًا، وبها تكتمل الركعة!",
    color: "#10b981",
  },
  {
    id: 9,
    name: "التشهّد والسلام",
    pose: "tashahhud",
    say: "السَّلامُ عَلَيْكُمْ وَرَحْمَةُ الله",
    desc: "نجلس ونقرأ التشهد ونصلّي على النبي ﷺ، ثم ندير وجهنا يمينًا ويسارًا ونقول: السلام عليكم ورحمة الله.",
    color: "#8b5cf6",
  },
];

// ─── اختبارات ──────────────────────────────────────────
export type QuizType = "image-choice" | "order";

export interface QuizQuestion {
  q: string;
  options: string[]; // texts (icons resolved by parent if image-choice)
  icons?: string[];
  answer: number; // index of correct option
  hooray: string;
}

export interface QuizDef {
  id: string;
  title: string;
  intro: string;
  stars: number;
  questions: QuizQuestion[];
}

export const WUDU_QUIZ: QuizDef = {
  id: "quiz-wudu",
  title: "اختبار الوضوء",
  intro: "هيّا نتأكد أنك صرت بطل الوضوء!",
  stars: 5,
  questions: [
    {
      q: "ماذا نفعل أول شيء عند الوضوء؟",
      options: ["غسل القدمين", "النيّة وغسل الكفّين", "مسح الرأس", "غسل الوجه"],
      icons: ["Footprints", "Sparkles", "Ear", "Smile"],
      answer: 1,
      hooray: "صحيح! نبدأ بالنية في قلوبنا.",
    },
    {
      q: "كم مرة نغسل الوجه في الوضوء؟",
      options: ["مرة واحدة", "ثلاث مرات", "سبع مرات", "عشر مرات"],
      answer: 1,
      hooray: "أحسنت! ثلاث مرات.",
    },
    {
      q: "ماذا نغسل بعد الوجه مباشرة؟",
      options: ["القدمين", "الرأس", "اليدين إلى المرفقين", "الأذنين"],
      icons: ["Footprints", "User", "Hand", "Ear"],
      answer: 2,
      hooray: "رائع! اليدين إلى المرفقين.",
    },
    {
      q: "أي قدم نغسل أولًا؟",
      options: ["اليسرى", "اليمنى", "الاثنتان معًا", "لا يهم"],
      answer: 1,
      hooray: "ممتاز! نبدأ دائمًا باليمين.",
    },
  ],
};

export const SALAH_QUIZ: QuizDef = {
  id: "quiz-salah",
  title: "اختبار الصلاة",
  intro: "أرني كيف أصبحت نجمًا في الصلاة!",
  stars: 6,
  questions: [
    {
      q: "بماذا تبدأ الصلاة؟",
      options: ["بالسجود", "بتكبيرة الإحرام", "بالسلام", "بالتشهد"],
      answer: 1,
      hooray: "صحيح! الله أكبر بداية كل صلاة.",
    },
    {
      q: "ماذا نقول في الركوع؟",
      options: ["سبحان ربي الأعلى", "رب اغفر لي", "سبحان ربي العظيم", "السلام عليكم"],
      answer: 2,
      hooray: "أحسنت! سبحان ربي العظيم.",
    },
    {
      q: "ماذا نقول في السجود؟",
      options: ["سبحان ربي الأعلى", "سبحان ربي العظيم", "سمع الله لمن حمده", "الله أكبر فقط"],
      answer: 0,
      hooray: "رائع! سبحان ربي الأعلى.",
    },
    {
      q: "في أي موضع نكون أقرب إلى الله؟",
      options: ["القيام", "الجلوس", "السجود", "الركوع"],
      answer: 2,
      hooray: "جميل! في السجود نكون أقرب ما نكون إلى الله.",
    },
    {
      q: "كيف تنتهي الصلاة؟",
      options: ["بقراءة الفاتحة", "بالتسليم يمينًا ويسارًا", "بالركوع الأخير", "بغسل اليدين"],
      answer: 1,
      hooray: "ممتاز! السلام عليكم ورحمة الله.",
    },
  ],
};

export const ADHKAR_AFTER_SALAH = [
  { text: "أَسْتَغْفِرُ الله", times: "٣ مرات" },
  { text: "سُبْحَانَ الله", times: "٣٣ مرة" },
  { text: "الْحَمْدُ لِله", times: "٣٣ مرة" },
  { text: "اللهُ أَكْبَر", times: "٣٣ مرة" },
];
