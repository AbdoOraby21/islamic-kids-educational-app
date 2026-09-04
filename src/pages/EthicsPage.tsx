import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ETHICS } from "../data/islam";
import { Icon } from "../components/Icon";
import { ChunkyButton, StarBurst, shade } from "../components/kit";
import { Mascot } from "../components/Characters";
import { useSpeech, sfx } from "../hooks/useAudio";
import { useActiveKid, useAppStore } from "../store/appStore";

// ─── مواقف الأخلاق: اختر التصرف الصحيح ───────────────────────
export default function EthicsPage() {
  const kid = useActiveKid();
  const complete = useAppStore((s) => s.complete);
  const { speak, supported } = useSpeech();
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [allDone, setAllDone] = useState(false);

  if (!kid) return null;
  const sc = ETHICS[idx];

  const pick = (i: number) => {
    if (picked !== null) return;
    setPicked(i);
    const opt = sc.options[i];
    if (opt.good) {
      sfx.pop();
      if (!kid.ethics[sc.id]) complete({ kind: "ethic", id: sc.id, stars: 2, minutes: 2 });
    } else {
      sfx.oops();
    }
  };

  const nextScenario = () => {
    setPicked(null);
    if (idx + 1 < ETHICS.length) {
      setIdx(idx + 1);
      sfx.tap();
    } else {
      setAllDone(true);
      sfx.win();
    }
  };

  return (
    <div className="pb-8">
      <div className="flex items-center gap-3 mb-5">
        <Link to="/islam" onClick={() => sfx.tap()} className="grid place-items-center size-11 rounded-2xl bg-white border-b-4 border-sky-200 text-sky-600 active:translate-y-0.5">
          <Icon name="ArrowRight" size={22} />
        </Link>
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-sky-900">مواقف الأخلاق الحسنة</h1>
          <p className="font-bold text-sky-500 text-sm">الموقف {idx + 1} من {ETHICS.length} · فضيلة «{sc.virtue}»</p>
        </div>
      </div>

      <div className="flex justify-center gap-1.5 mb-5">
        {ETHICS.map((e, i) => (
          <span key={e.id} className="h-2.5 rounded-full transition-all" style={{ width: i === idx ? 26 : 10, background: i < idx || kid.ethics[e.id] ? "#34d399" : i === idx ? sc.color : "#e2e8f0" }} />
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={sc.id} initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
          {/* بطاقة الموقف */}
          <div className="rounded-[2.2rem] bg-white border-b-8 p-6 md:p-8" style={{ borderColor: sc.color }}>
            <div className="flex items-center gap-3">
              <div className="grid place-items-center size-14 rounded-2xl text-white" style={{ background: sc.color }}>
                <Icon name={sc.icon} size={28} />
              </div>
              <div>
                <span className="text-xs font-extrabold text-slate-400">خلُق اليوم</span>
                <h2 className="text-2xl font-extrabold" style={{ color: shade(sc.color, -18) }}>
                  {sc.virtue}
                </h2>
              </div>
              {supported && (
                <button
                  onClick={() => {
                    sfx.pop();
                    speak(`${sc.story} ${sc.question}`);
                  }}
                  className="ms-auto grid place-items-center size-11 rounded-full border-b-4 text-white active:translate-y-0.5"
                  style={{ background: sc.color, borderColor: shade(sc.color, -20) }}
                  aria-label="اسمع الموقف"
                >
                  <Icon name="Volume2" size={20} />
                </button>
              )}
            </div>

            <div className="mt-4 rounded-3xl p-5 text-lg md:text-xl font-bold text-slate-700 leading-loose" style={{ background: sc.soft }}>
              {sc.story}
            </div>
            <p className="mt-4 font-extrabold text-lg text-slate-800">{sc.question}</p>

            <div className="mt-3 grid gap-3">
              {sc.options.map((opt, i) => {
                const isPicked = picked === i;
                const showGood = picked !== null && opt.good;
                return (
                  <motion.button
                    key={i}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => pick(i)}
                    disabled={picked !== null}
                    className="flex items-center gap-3 rounded-3xl border-4 border-b-6 p-4 text-start font-bold text-lg transition-colors"
                    style={{
                      background: showGood ? "#d1fae5" : isPicked && !opt.good ? "#ffe4e6" : "#f8fafc",
                      borderColor: showGood ? "#34d399" : isPicked && !opt.good ? "#fb7185" : "#e2e8f0",
                    }}
                  >
                    <span
                      className="grid place-items-center size-10 rounded-full text-white font-extrabold shrink-0"
                      style={{ background: showGood ? "#34d399" : isPicked && !opt.good ? "#fb7185" : "#cbd5e1" }}
                    >
                      {showGood ? <Icon name="Check" size={20} strokeWidth={3.4} /> : isPicked && !opt.good ? <Icon name="X" size={20} strokeWidth={3.4} /> : i + 1}
                    </span>
                    <span className={showGood ? "text-emerald-800" : isPicked && !opt.good ? "text-rose-700" : "text-slate-600"}>
                      {opt.text}
                    </span>
                  </motion.button>
                );
              })}
            </div>

            <AnimatePresence>
              {picked !== null && (
                <motion.div
                  initial={{ opacity: 0, y: 16, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  className={`mt-4 rounded-3xl p-4 flex items-start gap-3 ${sc.options[picked].good ? "bg-emerald-50" : "bg-amber-50"}`}
                >
                  <div className="shrink-0 -mt-6">
                    <Mascot who={kid.avatar} pose="happy" size={72} />
                  </div>
                  <div>
                    <p className={`font-extrabold text-lg ${sc.options[picked].good ? "text-emerald-700" : "text-amber-700"}`}>
                      {sc.options[picked].feedback}
                    </p>
                    {sc.options[picked].good ? (
                      <ChunkyButton color="amber" className="mt-3" onClick={nextScenario}>
                        {idx + 1 < ETHICS.length ? "الموقف التالي" : "أنهيت المواقف!"}
                        <Icon name="ChevronLeft" size={18} />
                      </ChunkyButton>
                    ) : (
                      <button
                        onClick={() => setPicked(null)}
                        className="mt-3 inline-flex items-center gap-2 rounded-full bg-white border-2 border-amber-300 px-4 py-2 font-extrabold text-amber-700"
                      >
                        <Icon name="RefreshCw" size={16} />
                        فكّر وحاول مجددًا
                      </button>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* نهاية المواقف */}
      <AnimatePresence>
        {allDone && (
          <motion.div className="fixed inset-0 z-[60] grid place-items-center bg-teal-950/50 backdrop-blur-sm p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <StarBurst show />
            <motion.div
              initial={{ scale: 0.7 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 180, damping: 15 }}
              className="w-full max-w-sm rounded-[2.2rem] bg-white border-b-8 border-emerald-400 p-7 text-center"
            >
              <Icon name="HeartHandshake" size={52} className="mx-auto text-emerald-500" />
              <h2 className="mt-2 text-2xl font-extrabold text-emerald-600">أنت سفير الأخلاق!</h2>
              <p className="font-bold text-slate-500">تصرّفت بوصفك مسلمًا صغيرًا رائعًا في كل المواقف</p>
              <div className="mt-4 flex justify-center">
                <Link to="/islam">
                  <ChunkyButton color="green" onClick={() => undefined}>
                    عودة
                    <Icon name="Check" size={18} />
                  </ChunkyButton>
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
