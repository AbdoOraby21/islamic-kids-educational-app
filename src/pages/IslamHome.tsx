import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { PILLARS, STORIES, ETHICS, PILLARS_QUIZ } from "../data/islam";
import { PageHeader, ChunkyButton, IconBubble, shade } from "../components/kit";
import { Icon } from "../components/Icon";
import { GuideBubble } from "../components/Guide";
import { Quiz } from "../components/Quiz";
import { useActiveKid, useAppStore } from "../store/appStore";
import { sfx } from "../hooks/useAudio";

// ─── الصفحة الرئيسية لقسم ديني وقيمي ───────────────────────
export default function IslamHome() {
  const kid = useActiveKid();
  const complete = useAppStore((s) => s.complete);
  const [pillarIdx, setPillarIdx] = useState(0);
  const [showQuiz, setShowQuiz] = useState(false);
  if (!kid) return null;

  const pillar = PILLARS[pillarIdx];

  return (
    <div className="pb-8">
      <PageHeader title="ديني الجميل" subtitle="الأركان والقصص والأخلاق الحسنة" color="#fb7185" icon="HeartHandshake" />

      <GuideBubble text={`تعال يا ${kid.name}! سنعرّفك على أركان الإسلام الخمسة، ثم نقرأ قصصًا عجيبة من حياة الأنبياء!`} />

      {/* أركان الإسلام */}
      <section className="mt-6 rounded-[2.2rem] bg-white border-b-8 border-rose-200 p-5 md:p-6">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <h2 className="font-extrabold text-xl text-slate-800 flex items-center gap-2">
            <Icon name="Landmark" size={24} className="text-rose-400" />
            أركان الإسلام الخمسة
          </h2>
          {kid.pillarsDone && (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 border border-emerald-300 px-2.5 py-1 text-xs font-extrabold text-emerald-700">
              <Icon name="BadgeCheck" size={13} /> تعلمتَها!
            </span>
          )}
        </div>

        {/* رقع الأركان */}
        <div className="mt-4 grid grid-cols-5 gap-2">
          {PILLARS.map((p, i) => (
            <button
              key={p.id}
              onClick={() => {
                sfx.tap();
                setPillarIdx(i);
              }}
              className="relative rounded-3xl p-2 md:p-3 border-b-4 transition-all"
              style={{
                background: i === pillarIdx ? p.color : p.soft,
                borderColor: shade(p.color, -15),
                transform: i === pillarIdx ? "translateY(-4px)" : undefined,
              }}
            >
              <span className={`grid place-items-center mx-auto size-9 md:size-11 rounded-2xl ${i === pillarIdx ? "bg-white/25 text-white" : ""}`} style={i === pillarIdx ? {} : { color: p.color }}>
                <Icon name={p.icon} size={22} />
              </span>
              <p className={`mt-1 text-[10px] md:text-xs font-extrabold truncate ${i === pillarIdx ? "text-white" : "text-slate-500"}`}>
                {p.name}
              </p>
            </button>
          ))}
        </div>

        {/* قصة الركن */}
        <AnimatePresence mode="wait">
          <motion.div
            key={pillar.id}
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12 }}
            className="mt-4 rounded-3xl p-5 border-2"
            style={{ background: pillar.soft, borderColor: `${pillar.color}55` }}
          >
            <h3 className="text-2xl font-extrabold" style={{ color: shade(pillar.color, -18) }}>
              الركن {pillarIdx + 1}: {pillar.name}
            </h3>
            <p className="mt-1 font-bold text-slate-500">{pillar.desc}</p>
            <p className="mt-2 font-bold text-slate-700 leading-relaxed text-lg">{pillar.story}</p>
          </motion.div>
        </AnimatePresence>

        {showQuiz ? (
          <div className="mt-5">
            <Quiz
              def={{ ...PILLARS_QUIZ, questions: [...PILLARS_QUIZ.questions], intro: PILLARS_QUIZ.intro, id: "quiz-pillars", title: PILLARS_QUIZ.title, stars: PILLARS_QUIZ.stars }}
              accent="#fb7185"
              onDone={(stars) => {
                if (stars > 0) complete({ kind: "pillars", id: "pillars", stars: 0, minutes: 2 });
                setShowQuiz(false);
              }}
            />
          </div>
        ) : (
          <ChunkyButton color="coral" className="mt-4 w-full" onClick={() => setShowQuiz(true)}>
            <Icon name="Trophy" size={20} />
            أنا جاهز لاختبار الأركان!
          </ChunkyButton>
        )}
      </section>

      {/* قصص الأنبياء */}
      <section className="mt-6">
        <h2 className="font-extrabold text-xl text-slate-800 flex items-center gap-2 mb-3">
          <Icon name="BookHeart" size={24} className="text-orange-400" />
          قصص عجيبة من القرآن
        </h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {STORIES.map((s, i) => {
            const done = !!kid.stories[s.id];
            return (
              <motion.div key={s.id} initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.1 }}>
                <Link
                  to={`/islam/story/${s.id}`}
                  onClick={() => sfx.pop()}
                  className="group block overflow-hidden rounded-[2rem] bg-white border-b-8 hover:-translate-y-1 transition-transform"
                  style={{ borderColor: s.color }}
                >
                  <div className="relative h-40">
                    <img src={s.img} alt={s.title} loading="lazy" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/55 to-transparent" />
                    <div className="absolute bottom-2.5 right-3.5 text-white">
                      <p className="font-extrabold text-lg drop-shadow">{s.title}</p>
                      <p className="text-white/85 text-xs font-bold">{s.subtitle}</p>
                    </div>
                    {done && (
                      <span className="absolute top-3 left-3 grid place-items-center size-8 rounded-full bg-emerald-400 text-white border-2 border-white">
                        <Icon name="Check" size={16} strokeWidth={3.4} />
                      </span>
                    )}
                  </div>
                  <div className="flex items-center justify-between p-4">
                    <span className="text-sm font-extrabold text-slate-400 flex items-center gap-1.5">
                      <Icon name="Timer" size={16} />
                      {s.minutes} دقائق · {s.slides.length} صفحات
                    </span>
                    <span className="inline-flex items-center gap-1 font-extrabold" style={{ color: s.color }}>
                      اقرأ
                      <Icon name="ChevronLeft" size={18} />
                    </span>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* الأخلاق */}
      <section className="mt-6">
        <Link
          to="/islam/ethics"
          onClick={() => sfx.pop()}
          className="group flex items-center gap-4 rounded-[2rem] bg-gradient-to-l from-sky-50 to-blue-50 border-b-8 border-sky-300 p-5 hover:-translate-y-1 transition-transform"
        >
          <IconBubble name="HeartHandshake" color="#38bdf8" size={64} />
          <div className="flex-1">
            <h3 className="text-xl font-extrabold text-slate-800 flex items-center gap-2 flex-wrap">
              مواقف الأخلاق الحسنة
              {ETHICS.every((e) => kid.ethics[e.id]) && (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 border border-emerald-300 px-2 py-0.5 text-[11px] font-extrabold text-emerald-700">
                  <Icon name="BadgeCheck" size={12} /> مكتملة
                </span>
              )}
            </h3>
            <p className="font-bold text-slate-500 text-sm">ماذا تفعل لو كنت مكاني؟ {ETHICS.length} مواقف ممتعة</p>
            <div className="mt-2 flex gap-1.5">
              {ETHICS.map((e) => (
                <span key={e.id} className="size-3 rounded-full" style={{ background: kid.ethics[e.id] ? "#34d399" : "#cbd5e1" }} />
              ))}
            </div>
          </div>
          <span className="grid place-items-center size-11 rounded-full bg-sky-100 text-sky-500 transition-transform group-hover:-translate-x-1">
            <Icon name="ChevronLeft" size={22} />
          </span>
        </Link>
      </section>
    </div>
  );
}
