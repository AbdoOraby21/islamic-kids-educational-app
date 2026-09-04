import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { WUDU_STEPS, WUDU_QUIZ } from "../data/prayer";
import { Icon } from "../components/Icon";
import { ChunkyButton, shade } from "../components/kit";
import { Quiz } from "../components/Quiz";
import { GuideBubble } from "../components/Guide";
import { useSpeech, sfx } from "../hooks/useAudio";
import { useAppStore, useActiveKid } from "../store/appStore";

// ─── درس الوضوء التفاعلي ───────────────────────────────────
export default function Wudu() {
  const kid = useActiveKid();
  const complete = useAppStore((s) => s.complete);
  const [mode, setMode] = useState<"learn" | "game" | "quiz">("learn");
  if (!kid) return null;

  const steps = [
    { id: "learn", label: "نتعلّم", icon: "BookOpen", done: !!kid.lessons["wudu"] },
    { id: "game", label: "نلعب", icon: "Sparkles", done: !!kid.lessons["wudu-game"] },
    { id: "quiz", label: "نختبر", icon: "Trophy", done: !!kid.lessons["quiz-wudu"] },
  ] as const;

  return (
    <div className="pb-8">
      {/* شريط علوي */}
      <div className="flex items-center gap-3 mb-5">
        <Link to="/prayer" onClick={() => sfx.tap()} className="grid place-items-center size-11 rounded-2xl bg-white border-b-4 border-sky-200 text-sky-600 active:translate-y-0.5">
          <Icon name="ArrowRight" size={22} />
        </Link>
        <div className="flex-1">
          <h1 className="text-2xl md:text-3xl font-extrabold text-sky-900">درس الوضوء</h1>
          <p className="font-bold text-sky-500 text-sm">ست خطوات سهلة = قلب نظيف وطهارة كاملة</p>
        </div>
      </div>

      {/* مؤشر المراحل */}
      <div className="flex justify-center gap-2 mb-6">
        {steps.map((s) => {
          const active = mode === s.id;
          return (
            <button
              key={s.id}
              onClick={() => {
                sfx.tap();
                setMode(s.id);
              }}
              className={`flex items-center gap-1.5 rounded-full px-4 py-2 font-extrabold text-sm border-b-4 transition-all ${
                active ? "bg-sky-500 border-sky-700 text-white" : "bg-white border-slate-200 text-slate-500"
              }`}
            >
              <Icon name={s.done && !active ? "Check" : s.icon} size={16} strokeWidth={2.8} />
              {s.label}
            </button>
          );
        })}
        <span className="sr-only">{i18nStepsLabel}</span>
      </div>

      <AnimatePresence mode="wait">
        {mode === "learn" && (
          <motion.div key="learn" initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 30 }}>
            <WuduLearn
              kidName={kid.name}
              onFinish={() => {
                if (!kid.lessons["wudu"]) complete({ kind: "lesson", id: "wudu", stars: 4, minutes: 6 });
                sfx.win();
                setMode("game");
              }}
            />
          </motion.div>
        )}
        {mode === "game" && (
          <motion.div key="game" initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 30 }}>
            <WuduGame
              onFinish={() => {
                if (!kid.lessons["wudu-game"]) complete({ kind: "lesson", id: "wudu-game", stars: 3, minutes: 3 });
                setMode("quiz");
              }}
            />
          </motion.div>
        )}
        {mode === "quiz" && (
          <motion.div key="quiz" initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 30 }}>
            <Quiz def={WUDU_QUIZ} accent="#0ea5e9" onDone={() => sfx.win()} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

const i18nStepsLabel = "مراحل الدرس";

// ── المرحلة 1: تعلم الخطوات ─────────────────────────────────
function WuduLearn({ onFinish, kidName }: { onFinish: () => void; kidName: string }) {
  const [idx, setIdx] = useState(0);
  const { speak, supported } = useSpeech();
  const step = WUDU_STEPS[idx];
  const [dir, setDir] = useState(1);

  return (
    <div>
      <GuideBubble text={`راقب يا ${kidName}! اضغط على كل خطوة لتتعلمها، ويمكنك سماعها صوتيًا أيضًا!`} />
      <AnimatePresence mode="wait" custom={dir}>
        <motion.div
          key={step.id}
          custom={dir}
          initial={{ opacity: 0, x: dir * -60, rotate: dir * -2 }}
          animate={{ opacity: 1, x: 0, rotate: 0 }}
          exit={{ opacity: 0, x: dir * 60, rotate: dir * 2 }}
          transition={{ type: "spring", stiffness: 220, damping: 22 }}
          className="mt-5 rounded-[2.4rem] bg-white border-b-8 p-6 md:p-8 text-center"
          style={{ borderColor: step.color }}
        >
          <span className="inline-block rounded-full px-4 py-1 font-extrabold text-white" style={{ background: step.color }}>
            الخطوة {step.id} من {WUDU_STEPS.length}
          </span>

          {/* أيقونة الخطوة مع قطرات ماء متحركة */}
          <div className="relative mx-auto mt-4 size-44 md:size-52">
            <motion.div
              className="absolute inset-0 rounded-[3rem] grid place-items-center"
              style={{ background: step.soft }}
              animate={{ scale: [1, 1.03, 1] }}
              transition={{ repeat: Infinity, duration: 2.4 }}
            >
              <motion.div
                initial={{ scale: 0, rotate: -14 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 200, damping: 12 }}
              >
                <Icon name={step.icon} size={88} style={{ color: step.color }} strokeWidth={1.8} />
              </motion.div>
            </motion.div>
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="absolute"
                style={{ left: `${20 + i * 30}%`, top: -6 }}
                animate={{ y: [0, 30], opacity: [0, 1, 0] }}
                transition={{ duration: 1.6, repeat: Infinity, delay: i * 0.5 }}
              >
                <Icon name="Droplets" size={18} className="text-sky-400" />
              </motion.div>
            ))}
          </div>

          <h2 className="mt-3 text-2xl md:text-3xl font-extrabold" style={{ color: shade(step.color, -18) }}>
            {step.title}
          </h2>
          {step.say && (
            <span className="mt-1 inline-block rounded-full bg-amber-100 border border-amber-300 px-3 py-0.5 font-extrabold text-amber-700 text-sm">
              نقول: {step.say}
            </span>
          )}
          <p className="mt-2 text-lg font-bold text-slate-600 leading-relaxed max-w-md mx-auto">{step.desc}</p>

          <div className="mx-auto mt-3 max-w-md rounded-2xl flex items-start gap-2 p-3 text-start" style={{ background: step.soft }}>
            <Icon name="Lightbulb" size={20} style={{ color: shade(step.color, -10) }} className="shrink-0 mt-0.5" />
            <p className="font-bold text-slate-600 text-sm">{step.tip}</p>
          </div>

          {supported && (
            <button
              onClick={() => {
                sfx.pop();
                speak(`${step.title}. ${step.desc}`);
              }}
              className="mt-4 inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-extrabold text-white border-b-4 active:translate-y-0.5 transition-all"
              style={{ background: step.color, borderColor: shade(step.color, -20) }}
            >
              <Icon name="Volume2" size={20} />
              اسمع الخطوة
            </button>
          )}
        </motion.div>
      </AnimatePresence>

      {/* تنقل */}
      <div className="mt-4 flex items-center justify-center gap-2">
        {WUDU_STEPS.map((s, i) => (
          <button
            key={s.id}
            aria-label={`خطوة ${s.id}`}
            onClick={() => {
              setDir(i > idx ? 1 : -1);
              setIdx(i);
              sfx.tap();
            }}
            className="h-3 rounded-full transition-all"
            style={{ width: i === idx ? 30 : 12, background: i === idx ? s.color : i < idx ? "#7dd3fc" : "#e2e8f0" }}
          />
        ))}
      </div>

      <div className="mt-5 flex justify-between items-center gap-3">
        <ChunkyButton
          color="white"
          disabled={idx === 0}
          onClick={() => {
            setDir(-1);
            setIdx(idx - 1);
          }}
        >
          <Icon name="ChevronRight" size={20} />
          السابق
        </ChunkyButton>
        {idx < WUDU_STEPS.length - 1 ? (
          <ChunkyButton
            color="sky"
            onClick={() => {
              setDir(1);
              setIdx(idx + 1);
            }}
          >
            الخطوة التالية
            <Icon name="ChevronLeft" size={20} />
          </ChunkyButton>
        ) : (
          <ChunkyButton color="amber" onClick={onFinish}>
            <Icon name="Sparkles" size={20} />
            رائع! نلعب الآن
          </ChunkyButton>
        )}
      </div>
    </div>
  );
}

// ── المرحلة 2: لعبة ترتيب الفقاعات ──────────────────────────
function WuduGame({ onFinish }: { onFinish: () => void }) {
  const shuffled = useMemo(() => [...WUDU_STEPS].sort(() => Math.random() - 0.5), []);
  const [nextExpected, setNextExpected] = useState(1);
  const [wrongId, setWrongId] = useState<number | null>(null);
  const [won, setWon] = useState(false);

  const tap = (id: number) => {
    if (id === nextExpected) {
      sfx.pop();
      if (id === WUDU_STEPS.length) {
        setWon(true);
        sfx.win();
      }
      setNextExpected((n) => n + 1);
    } else {
      sfx.oops();
      setWrongId(id);
      setTimeout(() => setWrongId(null), 600);
    }
  };

  return (
    <div className="rounded-[2.4rem] bg-white border-b-8 border-sky-300 p-6 md:p-8 text-center">
      <h2 className="text-2xl md:text-3xl font-extrabold text-sky-900">رتّب فقاعات الوضوء!</h2>
      <p className="mt-1 font-bold text-slate-500">اضغط الخطوات بالترتيب الصحيح من 1 إلى {WUDU_STEPS.length}</p>

      {/* شريط التقدم */}
      <div className="mx-auto mt-4 flex max-w-sm justify-center gap-1.5">
        {WUDU_STEPS.map((s) => (
          <span
            key={s.id}
            className="grid place-items-center size-8 rounded-full font-extrabold text-white text-sm transition-colors"
            style={{ background: s.id < nextExpected ? "#34d399" : "#e2e8f0" }}
          >
            {s.id < nextExpected ? <Icon name="Check" size={15} strokeWidth={3.4} /> : s.id}
          </span>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-2 md:grid-cols-3 gap-3">
        {shuffled.map((s, i) => {
          const doneIt = s.id < nextExpected;
          return (
            <motion.button
              key={s.id}
              layout
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1, x: wrongId === s.id ? [0, -8, 8, -6, 6, 0] : 0 }}
              transition={{ delay: i * 0.07, type: "spring", stiffness: 220 }}
              whileTap={{ scale: 0.92 }}
              onClick={() => !doneIt && tap(s.id)}
              disabled={doneIt}
              className="relative rounded-3xl border-b-6 p-4 text-center"
              style={{
                background: doneIt ? "#d1fae5" : s.soft,
                borderColor: doneIt ? "#34d399" : s.color,
                borderWidth: 3,
                borderBottomWidth: 6,
                opacity: doneIt ? 0.55 : 1,
              }}
            >
              <div className="mx-auto grid place-items-center size-14 rounded-2xl text-white" style={{ background: doneIt ? "#34d399" : s.color }}>
                <Icon name={doneIt ? "Check" : s.icon} size={26} />
              </div>
              <p className="mt-2 font-extrabold text-sm" style={{ color: shade(s.color, -20) }}>
                {s.title}
              </p>
            </motion.button>
          );
        })}
      </div>

      <AnimatePresence>
        {won && (
          <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="mt-6">
            <p className="text-2xl font-extrabold text-emerald-600">ترتيب مثالي! صرت تعرف الوضوء بقلبك!</p>
            <div className="mt-4">
              <ChunkyButton color="amber" onClick={onFinish}>
                <Icon name="Trophy" size={20} />
                نذهب إلى الاختبار!
              </ChunkyButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
