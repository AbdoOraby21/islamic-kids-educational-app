import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { PageHeader, IconBubble } from "../components/kit";
import { Icon } from "../components/Icon";
import { GuideBubble } from "../components/Guide";
import { PoseFigure } from "../components/Characters";
import { useActiveKid } from "../store/appStore";
import { ADHKAR_AFTER_SALAH, SALAH_STEPS, WUDU_STEPS } from "../data/prayer";
import { sectionDone } from "../data/gamify";
import { useSpeech, sfx } from "../hooks/useAudio";

// ─── الصفحة الرئيسية لقسم الصلاة ──────────────────────────
export default function PrayerHome() {
  const kid = useActiveKid();
  const { speak, supported } = useSpeech();
  if (!kid) return null;

  const lessons = [
    {
      to: "/prayer/wudu",
      title: "درس الوضوء",
      desc: `${WUDU_STEPS.length} خطوات تنظف الجسد والقلب`,
      icon: "Droplets",
      color: "#38bdf8",
      done: !!kid.lessons["wudu"],
      quizDone: !!kid.lessons["quiz-wudu"],
      tag: "الدرس الأول",
    },
    {
      to: "/prayer/salah",
      title: "درس الصلاة",
      desc: `${SALAH_STEPS.length} مواضع نصلي بها لله`,
      icon: "Moon",
      color: "#a78bfa",
      done: !!kid.lessons["salah"],
      quizDone: !!kid.lessons["quiz-salah"],
      tag: "الدرس الثاني",
    },
  ];

  return (
    <div className="pb-8">
      <PageHeader title="بيتُ الصلاة" subtitle="نتحضّر للقاء الله خمس مرات كل يوم" color="#8b5cf6" icon="Moon" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-[2.4rem] border-b-8 border-violet-300 mb-6"
      >
        <img src="/img/salah-hero.jpg" alt="طفل يصلي على سجادته" className="w-full h-56 md:h-72 object-cover" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-violet-950/60 to-transparent" />
        <p className="absolute bottom-4 right-5 text-white font-extrabold text-xl drop-shadow">
          «أقِمِ الصلاةَ لِدُلوكِ الشمسِ»
        </p>
      </motion.div>

      <GuideBubble
        text={`هيّا يا ${kid.name}! نتعلّم أولًا الوضوء لنتطهّر، ثم نتعلّم كيف نصلي خطوة خطوة. بعد كل درس اختبار ممتع ونجوم!`}
      />

      {/* مسار الدروس */}
      <div className="mt-6 space-y-4">
        {lessons.map((l, i) => (
          <motion.div
            key={l.to}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15 + i * 0.12 }}
          >
            <Link
              to={l.to}
              onClick={() => sfx.pop()}
              className="group flex items-center gap-4 rounded-[2rem] bg-white border-b-8 p-4 md:p-5 hover:-translate-y-1 transition-transform"
              style={{ borderColor: l.color }}
            >
              <IconBubble name={l.icon} color={l.color} size={64} />
              <div className="flex-1 min-w-0">
                <span className="text-[11px] font-extrabold text-slate-400">{l.tag}</span>
                <h3 className="text-xl md:text-2xl font-extrabold text-slate-800 flex items-center gap-2 flex-wrap">
                  {l.title}
                  {l.quizDone && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 border border-emerald-300 px-2 py-0.5 text-[11px] font-extrabold text-emerald-700">
                      <Icon name="BadgeCheck" size={12} /> متقن
                    </span>
                  )}
                </h3>
                <p className="font-bold text-slate-400 text-sm">{l.desc}</p>
              </div>
              <span className="grid place-items-center size-11 rounded-full transition-transform group-hover:-translate-x-1" style={{ background: `${l.color}22`, color: l.color }}>
                <Icon name="ChevronLeft" size={22} />
              </span>
            </Link>
          </motion.div>
        ))}
      </div>

      {/* معاينة المواضع */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mt-6 rounded-[2rem] bg-white border-b-8 border-violet-200 p-5"
      >
        <h3 className="font-extrabold text-xl text-slate-800 flex items-center gap-2">
          <Icon name="ListOrdered" size={22} className="text-violet-500" />
          مواضع الصلاة باختصار
        </h3>
        <div className="mt-4 flex gap-3 overflow-x-auto pb-2 snap-x">
          {SALAH_STEPS.map((s) => (
            <Link
              to="/prayer/salah"
              key={s.id}
              className="snap-start shrink-0 w-36 rounded-3xl border-2 p-3 text-center transition-transform hover:scale-105"
              style={{ background: `${s.color}12`, borderColor: `${s.color}44` }}
            >
              <PoseFigure pose={s.pose} color={s.color} girl={kid.avatar === "jana"} size={110} />
              <p className="mt-1 font-extrabold text-sm" style={{ color: s.color }}>
                {s.id}. {s.name}
              </p>
            </Link>
          ))}
        </div>
      </motion.div>

      {/* أذكار بعد الصلاة */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="mt-6 rounded-[2rem] bg-gradient-to-l from-violet-50 to-purple-50 border-b-8 border-violet-200 p-5"
      >
        <h3 className="font-extrabold text-xl text-slate-800 flex items-center gap-2">
          <Icon name="Sparkles" size={22} className="text-violet-500" />
          أذكار ما بعد الصلاة
          {supported && <span className="text-xs font-bold text-slate-400">(اضغط لسماع الذكر)</span>}
        </h3>
        <div className="mt-3 grid grid-cols-2 md:grid-cols-4 gap-3">
          {ADHKAR_AFTER_SALAH.map((d, i) => (
            <button
              key={i}
              onClick={() => {
                sfx.pop();
                speak(d.text);
              }}
              className="rounded-3xl bg-white border-2 border-violet-200 p-4 text-center hover:border-violet-400 hover:-translate-y-1 transition-all active:scale-95"
            >
              <p className="font-quran text-xl text-violet-900 leading-relaxed">{d.text}</p>
              <p className="mt-1 text-xs font-extrabold text-violet-400">{d.times}</p>
            </button>
          ))}
        </div>
        {sectionDone.prayer(kid) && (
          <motion.p initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="mt-4 text-center font-extrabold text-violet-700 bg-white/70 rounded-2xl py-2.5 border border-violet-200">
            ما شاء الله! أتقنتَ قسم الصلاة كاملًا — شهادتك بانتظارك في صفحة «إنجازي»
          </motion.p>
        )}
      </motion.div>
    </div>
  );
}
