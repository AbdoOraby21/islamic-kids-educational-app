import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useActiveKid } from "../store/appStore";
import { Icon } from "../components/Icon";
import { GuideBubble } from "../components/Guide";
import { ProgressBar, ProgressTree } from "../components/ProgressTreeBridge";
import { sectionProgress } from "../data/gamify";
import { sfx } from "../hooks/useAudio";
import { BADGES } from "../data/gamify";

const SECTIONS = [
  {
    to: "/prayer",
    title: "تعلّم الصلاة",
    desc: "الوضوء وبيت الركعات خطوة بخطوة",
    icon: "Moon",
    color: "#a78bfa",
    soft: "#ede9fe",
    progressKey: "prayer" as const,
  },
  {
    to: "/quran",
    title: "تعلّم القرآن",
    desc: "قصار السور بالتلاوة والتكرار",
    icon: "BookOpen",
    color: "#0ea5a3",
    soft: "#d3f5ef",
    progressKey: "quran" as const,
  },
  {
    to: "/islam",
    title: "ديني وقيمي",
    desc: "الأركان والقصص والأخلاق الحسنة",
    icon: "HeartHandshake",
    color: "#fb7185",
    soft: "#ffe4e6",
    progressKey: "islam" as const,
  },
];

export default function Home() {
  const kid = useActiveKid();
  if (!kid) return null;

  const earnedBadges = BADGES.filter((b) => b.earned(kid)).length;

  return (
    <div className="pb-6">
      {/* الترحيب */}
      <div className="flex flex-wrap items-center gap-4">
        <GuideBubble
          text={`صباح النور يا ${kid.name}! ماذا نتعلّم اليوم؟ كل درس تُكمله يملأ شجرتك بالنجوم!`}
          size={112}
        />
        <div className="ms-auto hidden sm:block">
          <ProgressTree stars={kid.stars} size={200} />
        </div>
      </div>

      {/* لافتة بطل */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="relative mt-4 overflow-hidden rounded-[2.4rem] border-b-8 border-amber-300 bg-gradient-to-l from-amber-100 to-orange-50 p-5 md:p-6"
      >
        <img
          src="/img/hero-land.png"
          alt=""
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-white/40 via-transparent to-transparent" />
        <div className="relative max-w-sm">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/85 border border-amber-300 px-3 py-1 text-xs font-extrabold text-amber-700">
            <Icon name="Sparkle" size={14} />
            مغامرة اليوم
          </span>
          <h2 className="mt-2 text-2xl md:text-3xl font-extrabold text-teal-950 leading-snug">
            كل نجمة تجمعها = شجرة إيمانك تكبر!
          </h2>
          <p className="mt-1 font-bold text-teal-800/70">
            جمعتَ {kid.stars} نجمة · {earnedBadges} من {BADGES.length} شارات
          </p>
        </div>
      </motion.div>

      {/* الأقسام */}
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {SECTIONS.map((s, i) => {
          const prog = sectionProgress[s.progressKey](kid);
          return (
            <motion.div
              key={s.to}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.1 }}
            >
              <Link
                to={s.to}
                onClick={() => sfx.pop()}
                className="group block rounded-[2rem] bg-white border-b-8 p-5 transition-transform hover:-translate-y-1.5 active:translate-y-0"
                style={{ borderColor: s.color, boxShadow: "0 10px 30px -12px rgba(11,125,123,0.25)" }}
              >
                <div className="flex items-start justify-between">
                  <span
                    className="grid place-items-center size-16 rounded-3xl text-white border-b-4 transition-transform group-hover:scale-110 group-hover:rotate-6"
                    style={{ background: s.color, borderColor: "rgba(0,0,0,0.12)" }}
                  >
                    <Icon name={s.icon} size={32} />
                  </span>
                  {prog === 1 && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 border border-emerald-300 px-2 py-0.5 text-[11px] font-extrabold text-emerald-700">
                      <Icon name="BadgeCheck" size={12} /> مكتمل!
                    </span>
                  )}
                </div>
                <h3 className="mt-3 text-xl font-extrabold text-slate-800">{s.title}</h3>
                <p className="font-bold text-slate-400 text-sm">{s.desc}</p>
                <div className="mt-3">
                  <ProgressBar value={prog} color={s.color} />
                  <p className="mt-1 text-[11px] font-extrabold text-slate-400">{Math.round(prog * 100)}٪ مكتمل</p>
                </div>
                <span className="mt-2 inline-flex items-center gap-1 font-extrabold" style={{ color: s.color }}>
                  ابدأ التعلّم
                  <Icon name="ChevronLeft" size={18} className="transition-transform group-hover:-translate-x-1" />
                </span>
              </Link>
            </motion.div>
          );
        })}
      </div>

      {kid.stars === 0 && (
        <div className="sm:hidden mt-6 flex justify-center">
          <ProgressTree stars={kid.stars} size={220} />
        </div>
      )}
    </div>
  );
}
