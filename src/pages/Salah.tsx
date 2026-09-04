import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { SALAH_STEPS, SALAH_QUIZ } from "../data/prayer";
import { Icon } from "../components/Icon";
import { ChunkyButton, shade } from "../components/kit";
import { Quiz } from "../components/Quiz";
import { PoseFigure } from "../components/Characters";
import { GuideBubble } from "../components/Guide";
import { useSpeech, sfx } from "../hooks/useAudio";
import { useAppStore, useActiveKid } from "../store/appStore";

// ─── درس الصلاة التفاعلي ─────────────────────────────────────
export default function Salah() {
  const kid = useActiveKid();
  const complete = useAppStore((s) => s.complete);
  const [mode, setMode] = useState<"learn" | "quiz">("learn");
  if (!kid) return null;

  return (
    <div className="pb-8">
      <div className="flex items-center gap-3 mb-5">
        <Link to="/prayer" onClick={() => sfx.tap()} className="grid place-items-center size-11 rounded-2xl bg-white border-b-4 border-violet-200 text-violet-600 active:translate-y-0.5">
          <Icon name="ArrowRight" size={22} />
        </Link>
        <div className="flex-1">
          <h1 className="text-2xl md:text-3xl font-extrabold text-violet-900">درس الصلاة</h1>
          <p className="font-bold text-violet-500 text-sm">{SALAH_STEPS.length} مواضع نعبد بها ربنا بفرح</p>
        </div>
        <div className="flex gap-2">
          {(
            [
              { id: "learn", label: "نتعلّم", icon: "BookOpen", done: !!kid.lessons["salah"] },
              { id: "quiz", label: "نختبر", icon: "Trophy", done: !!kid.lessons["quiz-salah"] },
            ] as const
          ).map((s) => (
            <button
              key={s.id}
              onClick={() => {
                sfx.tap();
                setMode(s.id);
              }}
              className={`flex items-center gap-1.5 rounded-full px-4 py-2 font-extrabold text-sm border-b-4 transition-all ${
                mode === s.id ? "bg-violet-500 border-violet-700 text-white" : "bg-white border-slate-200 text-slate-500"
              }`}
            >
              <Icon name={s.done && mode !== s.id ? "Check" : s.icon} size={16} strokeWidth={2.8} />
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {mode === "learn" ? (
          <motion.div key="learn" initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 30 }}>
            <SalahLearn
              kidName={kid.name}
              girl={kid.avatar === "jana"}
              onFinish={() => {
                if (!kid.lessons["salah"]) complete({ kind: "lesson", id: "salah", stars: 5, minutes: 8 });
                sfx.win();
                setMode("quiz");
              }}
            />
          </motion.div>
        ) : (
          <motion.div key="quiz" initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 30 }}>
            <Quiz def={SALAH_QUIZ} accent="#8b5cf6" onDone={() => sfx.win()} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function SalahLearn({ onFinish, kidName, girl }: { onFinish: () => void; kidName: string; girl: boolean }) {
  const [idx, setIdx] = useState(0);
  const { speak, supported } = useSpeech();
  const step = SALAH_STEPS[idx];
  const [dir, setDir] = useState(1);

  return (
    <div>
      <GuideBubble
        text={`شاهدني يا ${kidName}! أحرّك جسدي معك موضعًا موضعًا. قل ما أقوله، وافعل ما أفعله!`}
        pose="point"
      />

      <AnimatePresence mode="wait" custom={dir}>
        <motion.div
          key={step.id}
          custom={dir}
          initial={{ opacity: 0, x: dir * -60 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: dir * 60 }}
          transition={{ type: "spring", stiffness: 220, damping: 22 }}
          className="mt-5 overflow-hidden rounded-[2.4rem] bg-white border-b-8"
          style={{ borderColor: step.color }}
        >
          <div className="grid md:grid-cols-2">
            {/* الشكل المتحرك */}
            <div className="relative grid place-items-center p-6" style={{ background: `${step.color}14` }}>
              <motion.div
                key={`pose-${step.id}`}
                initial={{ scale: 0.6, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                transition={{ type: "spring", stiffness: 160, damping: 15 }}
              >
                <PoseFigure pose={step.pose} color={step.color} girl={girl} size={230} />
              </motion.div>
              <span
                className="absolute top-4 right-4 grid place-items-center size-10 rounded-full font-extrabold text-lg text-white"
                style={{ background: step.color }}
              >
                {step.id}
              </span>
            </div>

            {/* النص */}
            <div className="p-6 md:p-7">
              <h2 className="text-2xl md:text-3xl font-extrabold" style={{ color: shade(step.color, -18) }}>
                {step.name}
              </h2>
              <p className="mt-2 font-bold text-slate-600 leading-relaxed">{step.desc}</p>

              <div className="mt-4 rounded-3xl p-4 text-center" style={{ background: `${step.color}14`, border: `2px dashed ${step.color}66` }}>
                <p className="text-xs font-extrabold" style={{ color: shade(step.color, -10) }}>
                  نقول:
                </p>
                <p className="mt-1 font-quran text-2xl leading-loose" style={{ color: shade(step.color, -22) }}>
                  {step.say}
                </p>
                {step.repeat && (
                  <span className="mt-2 inline-block rounded-full bg-white px-3 py-1 text-xs font-extrabold" style={{ color: step.color }}>
                    {step.repeat}
                  </span>
                )}
              </div>

              {supported && (
                <button
                  onClick={() => {
                    sfx.pop();
                    speak(`${step.name}. ${step.say}، ${step.desc}`);
                  }}
                  className="mt-4 inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-extrabold text-white border-b-4 active:translate-y-0.5 transition-all"
                  style={{ background: step.color, borderColor: shade(step.color, -20) }}
                >
                  <Icon name="Volume2" size={20} />
                  استمع وردّد
                </button>
              )}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="mt-4 flex items-center justify-center gap-1.5 flex-wrap">
        {SALAH_STEPS.map((s, i) => (
          <button
            key={s.id}
            aria-label={s.name}
            onClick={() => {
              setDir(i > idx ? 1 : -1);
              setIdx(i);
              sfx.tap();
            }}
            className="grid place-items-center rounded-full font-extrabold text-xs text-white transition-all"
            style={{
              width: i === idx ? 34 : 26,
              height: 26,
              background: i === idx ? s.color : i < idx ? "#c4b5fd" : "#e2e8f0",
              color: i < idx || i === idx ? "#fff" : "#94a3b8",
            }}
          >
            {s.id}
          </button>
        ))}
      </div>

      <div className="mt-5 flex justify-between items-center gap-3">
        <ChunkyButton color="white" disabled={idx === 0} onClick={() => { setDir(-1); setIdx(idx - 1); }}>
          <Icon name="ChevronRight" size={20} />
          السابق
        </ChunkyButton>
        {idx < SALAH_STEPS.length - 1 ? (
          <ChunkyButton color="grape" onClick={() => { setDir(1); setIdx(idx + 1); }}>
            الموضع التالي
            <Icon name="ChevronLeft" size={20} />
          </ChunkyButton>
        ) : (
          <ChunkyButton color="amber" onClick={onFinish}>
            <Icon name="Trophy" size={20} />
            صليت معي! نذهب للاختبار
          </ChunkyButton>
        )}
      </div>
    </div>
  );
}
