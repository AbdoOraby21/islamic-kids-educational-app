import type { KidProfile } from "../store/appStore";
import { SURAHS } from "./quran";
import { STORIES, ETHICS } from "./islam";

// ─── الشارات ────────────────────────────────────────────
export interface Badge {
  id: string;
  name: string;
  desc: string;
  icon: string;
  color: string;
  earned: (k: KidProfile) => boolean;
}

export const BADGES: Badge[] = [
  {
    id: "seed",
    name: "بذرة الإيمان",
    desc: "أنهيتَ أول درس لك!",
    icon: "Sprout",
    color: "#34d399",
    earned: (k) =>
      Object.keys(k.lessons).length + Object.keys(k.surahs).length + Object.keys(k.stories).length > 0,
  },
  {
    id: "wudu",
    name: "بطل الوضوء",
    desc: "أتقنتَ خطوات الوضوء واختبارها.",
    icon: "Droplets",
    color: "#38bdf8",
    earned: (k) => !!k.lessons["quiz-wudu"],
  },
  {
    id: "salah",
    name: "نجم الصلاة",
    desc: "تعلمت الصلاة كاملة ونجحت باختبارها.",
    icon: "Moon",
    color: "#a78bfa",
    earned: (k) => !!k.lessons["quiz-salah"],
  },
  {
    id: "quran3",
    name: "قارئ صغير",
    desc: "حفظت 3 سور من جزء عمّ.",
    icon: "BookOpen",
    color: "#f59e0b",
    earned: (k) => Object.keys(k.surahs).length >= 3,
  },
  {
    id: "quranAll",
    name: "نجم جزء عمّ",
    desc: `حفظت كل السور السبع!`,
    icon: "Trophy",
    color: "#0ea5a3",
    earned: (k) => SURAHS.every((s) => k.surahs[s.id]),
  },
  {
    id: "manners",
    name: "سفير الأخلاق",
    desc: "أنهيت كل مواقف الأخلاق الحسنة.",
    icon: "HeartHandshake",
    color: "#fb7185",
    earned: (k) => ETHICS.every((e) => k.ethics[e.id]),
  },
  {
    id: "pillars",
    name: "عمود الدين",
    desc: "تعلمت أركان الإسلام الخمسة.",
    icon: "Landmark",
    color: "#8b5cf6",
    earned: (k) => k.pillarsDone,
  },
  {
    id: "stories",
    name: "عاشق القصص",
    desc: "قرأتَ قصتَي الأنبياء كاملتين.",
    icon: "BookHeart",
    color: "#f97316",
    earned: (k) => STORIES.every((s) => k.stories[s.id]),
  },
];

// ─── شجرة التقدم ────────────────────────────────────────
// مستويات الشجرة حسب مجموع النجوم
export const TREE_LEVELS = [
  { stars: 0, label: "بذرة", hint: "اجمع النجوم لتنمو شجرتك" },
  { stars: 8, label: "برعم", hint: "بدأت شجرتك تنبت!" },
  { stars: 18, label: "شتلة", hint: "شجرتك تكبر بسرعة" },
  { stars: 32, label: "شجرة صغيرة", hint: "أغصانك تمتد للسماء" },
  { stars: 50, label: "شجرة مثمرة", hint: "ما شاء الله! شجرة كاملة الأزهار" },
  { stars: 75, label: "شجرة الإيمان", hint: "أنت قدوة للبراعم كلها!" },
];

export const treeLevelFor = (stars: number) => {
  let lvl = 0;
  TREE_LEVELS.forEach((t, i) => {
    if (stars >= t.stars) lvl = i;
  });
  return lvl;
};

// ─── اكتمال الأقسام ─────────────────────────────────────
export const sectionDone = {
  prayer: (k: KidProfile) => !!k.lessons["quiz-wudu"] && !!k.lessons["quiz-salah"],
  quran: (k: KidProfile) => SURAHS.every((s) => k.surahs[s.id]),
  islam: (k: KidProfile) =>
    k.pillarsDone && STORIES.every((s) => k.stories[s.id]) && ETHICS.every((e) => k.ethics[e.id]),
};

export const sectionProgress = {
  prayer: (k: KidProfile) => {
    const parts = [k.lessons["wudu"], k.lessons["quiz-wudu"], k.lessons["salah"], k.lessons["quiz-salah"]];
    return parts.filter(Boolean).length / parts.length;
  },
  quran: (k: KidProfile) => Object.keys(k.surahs).length / SURAHS.length,
  islam: (k: KidProfile) => {
    const total = 1 + STORIES.length + ETHICS.length;
    const done =
      (k.pillarsDone ? 1 : 0) + STORIES.filter((s) => k.stories[s.id]).length + ETHICS.filter((e) => k.ethics[e.id]).length;
    return done / total;
  },
};

export const CERTIFICATES = [
  { id: "prayer", title: "شهادة إتقان الصلاة", subtitle: "لتعلُّم الوضوء والصلاة كاملة", icon: "Moon", color: "#0ea5a3" },
  { id: "quran", title: "شهادة نجم القرآن", subtitle: "لحفظ قصار سور جزء عمّ", icon: "BookOpen", color: "#f59e0b" },
  { id: "islam", title: "شهادة العقيدة والأخلاق", subtitle: "لتعلُّم الأركان والقصص والقيم", icon: "HeartHandshake", color: "#a78bfa" },
];
