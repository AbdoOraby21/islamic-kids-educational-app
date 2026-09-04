import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { QuizDef } from "../data/prayer";
import { ChunkyButton, StarBurst, shade } from "./kit";
import { Icon } from "./Icon";
import { Mascot } from "./Characters";
import { sfx } from "../hooks/useAudio";
import { useActiveKid, useAppStore } from "../store/appStore";

// ─── محرك اختبارات مرح للأطفال ──────────────────────────
export function Quiz({ def, onDone, accent = "#0ea5a3" }: {
  def: QuizDef;
  onDone?: (earnedStars: number, correct: number) => void;
  accent?: string;
}) {
  const kid = useActiveKid();
  const complete = useAppStore((s) => s.complete);
  const [phase, setPhase] = useState<"intro" | "play" | "result">("intro");
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [burst, setBurst] = useState(false);

  const q = def.questions[idx];
  const shuffledOptions = useMemo(() => q.options.map((t, i) => ({ t, i })), [q]);
  const stars = Math.round((score / def.questions.length) * def.stars);

  const pick = (origIdx: number) => {
    if (picked !== null) return;
    setPicked(origIdx);
    const good = origIdx === q.answer;
    if (good) {
      setScore((s) => s + 1);
      sfx.pop();
      setBurst(true);
      setTimeout(() => setBurst(false), 1200);
    } else {
      sfx.oops();
    }
    setTimeout(() => {
      if (idx + 1 < def.questions.length) {
        setIdx(idx + 1);
        setPicked(null);
      } else {
        const finalScore = good ? score + 1 : score;
        const earned = Math.round((finalScore / def.questions.length) * def.stars);
        setPhase("result");
        if (earned > 0) {
          complete({ kind: "lesson", id: def.id, stars: earned, minutes: 3 });
          sfx.win();
        }
        onDone?.(earned, finalScore);
      }
    }, good ? 1400 : 2200);
  };

  return (
    <div className="relative">
      <StarBurst show={burst} />
      <AnimatePresence mode="wait">
        {phase === "intro" && (
          <motion.div
            key="intro"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-white rounded-[2.2rem] border-4 p-8 text-center shadow-chunky"
            style={{ borderColor: shade(accent, 25) }}
          >
            <motion.div animate={{ y: [0, -8, 0] }} transition={{ repeat: Infinity, duration: 2.6 }} className="inline-block">
              <Mascot who={kid?.avatar ?? "omar"} pose="point" size={130} />
            </motion.div>
            <h2 className="text-3xl font-extrabold mt-2" style={{ color: shade(accent, -15) }}>{def.title}</h2>
            <p className="text-lg font-bold text-slate-500 mt-1">{def.intro}</p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-amber-50 border-2 border-amber-300 px-4 py-1.5 font-extrabold text-amber-600">
              <Icon name="Star" size={18} className="fill-amber-400 text-amber-500" />
              اجمع حتى {def.stars} نجوم!
            </div>
            <div className="mt-6">
              <ChunkyButton color="amber" onClick={() => setPhase("play")}>
                <Icon name="Play" size={22} className="fill-amber-950 text-amber-950" />
                هيّا نبدأ!
              </ChunkyButton>
            </div>
          </motion.div>
        )}

        {phase === "play" && (
          <motion.div key={`q-${idx}`} initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 40 }}>
            {/* progress dots */}
            <div className="flex items-center justify-center gap-2 mb-4">
              {def.questions.map((_, i) => (
                <span
                  key={i}
                  className="h-2.5 rounded-full transition-all"
                  style={{
                    width: i === idx ? 26 : 10,
                    background: i < idx ? "#34d399" : i === idx ? accent : "#e2e8f0",
                  }}
                />
              ))}
            </div>
            <div className="bg-white rounded-[2rem] border-b-8 border-slate-100 p-6 md:p-8">
              <span className="inline-block rounded-full px-3 py-1 text-xs font-extrabold text-white" style={{ background: accent }}>
                سؤال {idx + 1} من {def.questions.length}
              </span>
              <h3 className="text-xl md:text-2xl font-extrabold text-slate-800 mt-3 leading-relaxed">{q.q}</h3>
              <div className={`mt-5 grid gap-3 ${q.icons ? "grid-cols-2" : "grid-cols-1 md:grid-cols-2"}`}>
                {shuffledOptions.map(({ t, i }, pos) => {
                  const isPicked = picked === i;
                  const isRight = picked !== null && i === q.answer;
                  const isWrong = isPicked && i !== q.answer;
                  return (
                    <motion.button
                      key={pos}
                      whileTap={{ scale: 0.96 }}
                      onClick={() => pick(i)}
                      disabled={picked !== null}
                      className={`relative flex items-center gap-3 rounded-3xl border-b-6 border-4 p-4 text-start font-bold text-lg transition-colors ${q.icons ? "flex-col justify-center text-center gap-2 py-5" : ""}`}
                      style={{
                        background: isRight ? "#d1fae5" : isWrong ? "#ffe4e6" : "#f8fafc",
                        borderColor: isRight ? "#34d399" : isWrong ? "#fb7185" : "#e2e8f0",
                        borderBottomWidth: 6,
                      }}
                    >
                      {q.icons?.[i] && (
                        <span
                          className="grid place-items-center size-14 rounded-2xl text-white"
                          style={{ background: isRight ? "#34d399" : isWrong ? "#fb7185" : accent }}
                        >
                          <Icon name={q.icons[i]} size={28} />
                        </span>
                      )}
                      <span className="flex-1" style={{ color: isRight ? "#065f46" : isWrong ? "#9f1239" : "#334155" }}>
                        {t}
                      </span>
                      {isRight && <Icon name="CheckCircle2" size={26} className="text-emerald-500 shrink-0" />}
                      {isWrong && <Icon name="XCircle" size={26} className="text-rose-400 shrink-0" />}
                    </motion.button>
                  );
                })}
              </div>
              <AnimatePresence>
                {picked !== null && (
                  <motion.div
                    initial={{ opacity: 0, y: 16, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className={`mt-5 rounded-3xl p-4 font-extrabold text-center text-lg ${picked === q.answer ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-600"}`}
                  >
                    {picked === q.answer ? q.hooray : "ليست الإجابة الصحيحة… انظر للإجابة المضيئة وستتذكرها المرة القادمة!"}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}

        {phase === "result" && (
          <motion.div
            key="result"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 180, damping: 16 }}
            className="bg-white rounded-[2.2rem] border-4 p-8 text-center"
            style={{ borderColor: shade(accent, 25) }}
          >
            <Mascot who={kid?.avatar ?? "omar"} pose="happy" size={130} />
            <h2 className="text-3xl font-extrabold mt-1" style={{ color: shade(accent, -15) }}>
              {score === def.questions.length ? "مذهل! أنت بطل خارق!" : score >= def.questions.length / 2 ? "رائع جدًا!" : "محاولة شجاعة!"}
            </h2>
            <p className="font-bold text-slate-500 text-lg mt-1">
              أجبت بشكل صحيح على {score} من {def.questions.length}
            </p>
            <div className="flex justify-center gap-2 mt-4">
              {Array.from({ length: def.stars }).map((_, i) => (
                <motion.span key={i} initial={{ scale: 0, rotate: -40 }} animate={{ scale: 1, rotate: 0 }} transition={{ delay: 0.15 * i, type: "spring", stiffness: 250 }}>
                  <Icon name="Star" size={34} className={i < stars ? "fill-amber-400 text-amber-500" : "fill-slate-200 text-slate-300"} />
                </motion.span>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <ChunkyButton color="amber" onClick={() => { setPhase("play"); setIdx(0); setScore(0); setPicked(null); }}>
                <Icon name="RefreshCw" size={20} />
                العب من جديد
              </ChunkyButton>
              {onDone && (
                <ChunkyButton color="teal" onClick={() => onDone(stars, score)}>
                  متابعة
                  <Icon name="ChevronLeft" size={22} />
                </ChunkyButton>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// عدسة صغيرة تعرض إنجاز الدرس
export function LessonStarChip({ done, stars }: { done: boolean; stars?: number }) {
  if (!done) return null;
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 border border-emerald-300 px-2.5 py-1 text-xs font-extrabold text-emerald-700">
      <IconBubbleCheck />
      تمّ {stars ? `+${stars} نجمة` : ""}
    </span>
  );
}

function IconBubbleCheck() {
  return <Icon name="Check" size={13} strokeWidth={3.4} />;
}
