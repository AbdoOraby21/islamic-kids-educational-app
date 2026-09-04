import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Mascot } from "../components/Characters";
import { ChunkyButton } from "../components/kit";
import { Icon } from "../components/Icon";
import { Cloud, TwinkleStar } from "../components/Decor";
import { useAppStore, type AvatarId } from "../store/appStore";
import { sfx } from "../hooks/useAudio";

// ─── شاشة الترحيب واختيار الشخصية ─────────────────────────
export default function Onboarding() {
  const navigate = useNavigate();
  const addKid = useAppStore((s) => s.addKid);
  const setActive = useAppStore((s) => s.setActiveKid);
  const kids = useAppStore((s) => s.kids);

  const [step, setStep] = useState<"pick" | "new">(kids.length > 0 ? "pick" : "new");
  const [name, setName] = useState("");
  const [avatar, setAvatar] = useState<AvatarId>("omar");

  const start = () => {
    addKid(name || "برعم صغير", avatar);
    sfx.win();
    navigate("/");
  };

  return (
    <div className="relative min-h-dvh overflow-hidden flex items-center justify-center p-4" style={{ background: "linear-gradient(180deg,#cdf0f5,#fdf3e0 70%)" }}>
      <img src="/img/hero-land.png" alt="" className="absolute inset-x-0 bottom-0 w-full h-[45%] object-cover opacity-60" />
      <Cloud className="top-10 right-[8%] w-28" />
      <Cloud className="top-32 left-[6%] w-20" delay={2} />
      <TwinkleStar className="top-24 left-[22%]" />
      <TwinkleStar className="top-[18%] right-[26%]" delay={1.1} size={15} color="#a78bfa" />

      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        className="relative w-full max-w-md rounded-[2.4rem] bg-white/95 backdrop-blur border-b-8 border-teal-100 shadow-soft p-7 md:p-9 text-center"
      >
        <div className="inline-flex items-center gap-2 rounded-full bg-teal-50 border-2 border-teal-200 px-4 py-1 font-extrabold text-teal-700 text-sm">
          <Icon name="Sparkles" size={16} />
          أهلًا بك في بيت الإيمان!
        </div>
        <h1 className="mt-3 text-4xl font-extrabold text-teal-900">بَراعِم الإيمان</h1>

        <AnimatePresence mode="wait">
          {step === "pick" ? (
            <motion.div key="pick" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}>
              <p className="mt-2 font-bold text-slate-500">من الذي سيتعلّم اليوم؟</p>
              <div className="mt-5 grid grid-cols-2 gap-3">
                {kids.map((k) => (
                  <motion.button
                    key={k.id}
                    whileTap={{ scale: 0.94 }}
                    onClick={() => {
                      sfx.pop();
                      setActive(k.id);
                      navigate("/");
                    }}
                    className="rounded-3xl border-4 border-teal-100 hover:border-teal-300 bg-teal-50/60 p-4 flex flex-col items-center gap-1 transition-colors"
                  >
                    <Mascot who={k.avatar} pose="happy" size={84} />
                    <span className="font-extrabold text-teal-900">{k.name}</span>
                    <span className="inline-flex items-center gap-1 text-amber-600 font-extrabold text-sm">
                      <Icon name="Star" size={14} className="fill-amber-400 text-amber-400" />
                      {k.stars}
                    </span>
                  </motion.button>
                ))}
                <motion.button
                  whileTap={{ scale: 0.94 }}
                  onClick={() => {
                    sfx.tap();
                    setStep("new");
                  }}
                  className="rounded-3xl border-4 border-dashed border-amber-300 bg-amber-50 p-4 flex flex-col items-center justify-center gap-2 min-h-[168px]"
                >
                  <span className="grid place-items-center size-16 rounded-full bg-amber-200 text-amber-700">
                    <Icon name="UserRoundPlus" size={30} />
                  </span>
                  <span className="font-extrabold text-amber-700">برعم جديد</span>
                </motion.button>
              </div>
            </motion.div>
          ) : (
            <motion.div key="new" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}>
              <p className="mt-2 font-bold text-slate-500">اختر صديقك المرشد ثم اكتب اسمك</p>

              <div className="mt-5 grid grid-cols-2 gap-3">
                {(
                  [
                    { id: "omar", label: "عمر", desc: "يحب الاستكشاف" },
                    { id: "jana", label: "جنى", desc: "تحب النجوم" },
                  ] as const
                ).map((a) => {
                  const active = avatar === a.id;
                  return (
                    <motion.button
                      key={a.id}
                      whileTap={{ scale: 0.94 }}
                      onClick={() => {
                        sfx.pop();
                        setAvatar(a.id);
                      }}
                      className={`rounded-3xl border-4 p-4 flex flex-col items-center transition-all ${
                        active ? "border-teal-400 bg-teal-50 shadow-soft" : "border-slate-100 bg-white"
                      }`}
                    >
                      <Mascot who={a.id} pose={active ? "wave" : "happy"} size={92} />
                      <span className="font-extrabold text-lg text-teal-900 mt-1">{a.label}</span>
                      <span className="text-xs font-bold text-slate-400">{a.desc}</span>
                      {active && (
                        <motion.span layoutId="avatar-check" className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-teal-500 text-white text-xs font-extrabold px-2.5 py-0.5">
                          <Icon name="Check" size={12} strokeWidth={3.2} /> مرشدي!
                        </motion.span>
                      )}
                    </motion.button>
                  );
                })}
              </div>

              <label className="block mt-5 text-start">
                <span className="font-extrabold text-teal-800 text-sm">ما اسمك الجميل؟</span>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value.slice(0, 16))}
                  onKeyDown={(e) => e.key === "Enter" && start()}
                  placeholder="اكتب اسمك هنا…"
                  className="mt-1.5 w-full rounded-2xl border-4 border-teal-100 focus:border-teal-400 outline-none bg-white px-4 py-3 text-xl font-extrabold text-teal-900 placeholder:text-slate-300 transition-colors text-center"
                />
              </label>

              <ChunkyButton color="amber" className="mt-5 w-full text-xl" onClick={start}>
                <Icon name="Sparkles" size={22} />
                هيّا نبدأ المغامرة!
              </ChunkyButton>

              {kids.length > 0 && (
                <button onClick={() => setStep("pick")} className="mt-3 text-sm font-bold text-slate-400 hover:text-slate-600">
                  ← العودة لاختيار برعم موجود
                </button>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
