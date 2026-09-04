import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useAppStore, type AvatarId } from "../store/appStore";
import { Mascot } from "../components/Characters";
import { Icon } from "../components/Icon";
import { ChunkyButton, ProgressBar, shade } from "../components/kit";
import { sectionProgress } from "../data/gamify";
import { SURAHS } from "../data/quran";
import { sfx } from "../hooks/useAudio";

// ─── بوابة الأهل: سؤال حسابي ثم لوحة متابعة ───────────────
function makeQuestion() {
  const a = 3 + Math.floor(Math.random() * 6);
  const b = 3 + Math.floor(Math.random() * 5);
  const correct = a * b;
  const opts = new Set<number>([correct]);
  while (opts.size < 4) opts.add(correct + Math.floor(Math.random() * 10) - 5 + (Math.random() > 0.5 ? 1 : 2));
  return { a, b, correct, options: [...opts].sort(() => Math.random() - 0.5) };
}

export default function Parents() {
  const kids = useAppStore((s) => s.kids);
  const [unlocked, setUnlocked] = useState(false);
  const [question, setQuestion] = useState(makeQuestion);
  const [wrong, setWrong] = useState(false);

  return (
    <div className="pb-10">
      <div className="flex items-center gap-3 mb-5">
        <Link to="/" onClick={() => sfx.tap()} className="grid place-items-center size-11 rounded-2xl bg-white border-b-4 border-slate-200 text-slate-500 active:translate-y-0.5">
          <Icon name="ArrowRight" size={22} />
        </Link>
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-slate-800 flex items-center gap-2">
            <Icon name="Users" size={26} className="text-teal-600" />
            منطقة الأهل والمعلّم
          </h1>
          <p className="font-bold text-slate-400 text-sm">تابعوا تقدّم البراعم وأضيفوا أطفالًا جددًا</p>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {!unlocked ? (
          <motion.div
            key="gate"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, y: -20 }}
            className="mx-auto max-w-md rounded-[2.2rem] bg-white border-b-8 border-teal-500 p-8 text-center"
          >
            <div className="mx-auto grid place-items-center size-16 rounded-full bg-teal-100 text-teal-600">
              <Icon name="Lock" size={30} />
            </div>
            <h2 className="mt-3 text-2xl font-extrabold text-teal-900">سؤال صغير للكبار فقط</h2>
            <p className="font-bold text-slate-500">لمنع عبث الأصابع الصغيرة بالإعدادات:</p>
            <p className="mt-4 text-4xl font-extrabold text-teal-800">
              {question.a} × {question.b} = ؟
            </p>
            <div className="mt-5 grid grid-cols-2 gap-3">
              {question.options.map((o) => (
                <button
                  key={o}
                  onClick={() => {
                    if (o === question.correct) {
                      sfx.pop();
                      setUnlocked(true);
                    } else {
                      sfx.oops();
                      setWrong(true);
                      setTimeout(() => {
                        setWrong(false);
                        setQuestion(makeQuestion());
                      }, 900);
                    }
                  }}
                  className={`btn-chunky rounded-2xl px-4 py-3 text-2xl font-extrabold border-b-6 ${
                    wrong && o === question.correct ? "bg-emerald-100 border-emerald-300 text-emerald-700" : "bg-slate-50 border-slate-200 text-slate-700"
                  }`}
                  style={{ borderBottomWidth: 6 }}
                >
                  {o}
                </button>
              ))}
            </div>
            {wrong && <p className="mt-3 font-extrabold text-rose-500 animate-pulse">إجابة غير صحيحة… سؤال جديد!</p>}
          </motion.div>
        ) : (
          <motion.div key="dash" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Dashboard kids={kids} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Dashboard({ kids }: { kids: ReturnType<typeof useAppStore.getState>["kids"] }) {
  const setActive = useAppStore((s) => s.setActiveKid);
  const activeId = useAppStore((s) => s.activeKidId);
  const removeKid = useAppStore((s) => s.removeKid);
  const resetKid = useAppStore((s) => s.resetKid);
  const addKid = useAppStore((s) => s.addKid);

  const [adding, setAdding] = useState(false);
  const [name, setName] = useState("");
  const [avatar, setAvatar] = useState<AvatarId>("omar");

  const totals = useMemo(
    () => ({
      stars: kids.reduce((a, k) => a + k.stars, 0),
      minutes: kids.reduce((a, k) => a + k.minutes, 0),
    }),
    [kids]
  );

  return (
    <div className="space-y-5">
      {/* ملخص عام */}
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-3xl bg-white border-b-6 border-amber-300 p-4 flex items-center gap-3" style={{ borderBottomWidth: 6 }}>
          <Icon name="Star" size={28} className="fill-amber-400 text-amber-500" />
          <div>
            <p className="text-2xl font-extrabold text-slate-800">{totals.stars}</p>
            <p className="text-xs font-extrabold text-slate-400">نجمة جمعها كل البراعم</p>
          </div>
        </div>
        <div className="rounded-3xl bg-white p-4 flex items-center gap-3" style={{ borderBottom: "6px solid #7dd3fc" }}>
          <Icon name="Timer" size={28} className="text-sky-400" />
          <div>
            <p className="text-2xl font-extrabold text-slate-800">≈ {totals.minutes}</p>
            <p className="text-xs font-extrabold text-slate-400">دقيقة تعلّم ممتع</p>
          </div>
        </div>
      </div>

      {/* بطاقات الأطفال */}
      {kids.map((k) => {
        const active = k.id === activeId;
        const p = {
          prayer: sectionProgress.prayer(k),
          quran: sectionProgress.quran(k),
          islam: sectionProgress.islam(k),
        };
        const lessons = Object.keys(k.lessons).length;
        return (
          <motion.div
            key={k.id}
            layout
            className="rounded-[2rem] bg-white border-b-8 p-5"
            style={{ borderColor: active ? "#0ea5a3" : "#e2e8f0" }}
          >
            <div className="flex items-center gap-4 flex-wrap">
              <span className="grid place-items-center size-16 overflow-hidden rounded-full bg-gradient-to-br from-teal-50 to-sky-50 border-4 border-white shadow">
                <Mascot who={k.avatar} pose="happy" size={64} />
              </span>
              <div className="flex-1 min-w-[140px]">
                <h3 className="text-xl font-extrabold text-slate-800 flex items-center gap-2 flex-wrap">
                  {k.name}
                  {active && (
                    <span className="rounded-full bg-teal-100 border border-teal-300 px-2 py-0.5 text-[11px] font-extrabold text-teal-700">
                      الطفل الحالي
                    </span>
                  )}
                </h3>
                <p className="text-sm font-bold text-slate-400">
                  {k.stars} نجمة · {lessons} دروس · {Object.keys(k.surahs).length}/{SURAHS.length} سور · ≈{k.minutes} دقيقة
                </p>
              </div>
              <div className="flex gap-2">
                {!active && (
                  <ChunkyButton color="teal" className="!px-4 !py-2 !text-sm" onClick={() => setActive(k.id)}>
                    <Icon name="Check" size={16} />
                    تفعيل
                  </ChunkyButton>
                )}
                <button
                  onClick={() => {
                    if (confirm(`إعادة ضبط تقدّم ${k.name}؟`)) resetKid(k.id);
                  }}
                  title="إعادة الضبط"
                  className="grid place-items-center size-11 rounded-2xl bg-amber-50 border-b-4 border-amber-200 text-amber-600 active:translate-y-0.5"
                >
                  <Icon name="RotateCcw" size={18} />
                </button>
                <button
                  onClick={() => {
                    if (confirm(`حذف ملف ${k.name} نهائيًا؟`)) removeKid(k.id);
                  }}
                  title="حذف"
                  className="grid place-items-center size-11 rounded-2xl bg-rose-50 border-b-4 border-rose-200 text-rose-500 active:translate-y-0.5"
                >
                  <Icon name="Trash2" size={18} />
                </button>
              </div>
            </div>
            <div className="mt-4 grid gap-2">
              {(
                [
                  { label: "تعلّم الصلاة", v: p.prayer, c: "#a78bfa" },
                  { label: "تعلّم القرآن", v: p.quran, c: "#0ea5a3" },
                  { label: "ديني وقيمي", v: p.islam, c: "#fb7185" },
                ] as const
              ).map((row) => (
                <div key={row.label} className="flex items-center gap-3">
                  <span className="w-24 text-sm font-extrabold text-slate-500">{row.label}</span>
                  <ProgressBar value={row.v} color={row.c} className="flex-1" />
                  <span className="w-10 text-end text-sm font-extrabold" style={{ color: shade(row.c, -15) }}>
                    {Math.round(row.v * 100)}٪
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        );
      })}

      {/* إضافة طفل */}
      {adding ? (
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="rounded-[2rem] bg-white border-b-8 border-teal-200 p-6">
          <h3 className="font-extrabold text-xl text-teal-900 flex items-center gap-2">
            <Icon name="UserRoundPlus" size={22} />
            برعم جديد
          </h3>
          <div className="mt-3 grid grid-cols-2 gap-3">
            {(
              [
                { id: "omar", label: "مرشده عمر" },
                { id: "jana", label: "مرشدتها جنى" },
              ] as const
            ).map((a) => (
              <button
                key={a.id}
                onClick={() => setAvatar(a.id)}
                className="rounded-3xl border-4 p-3 flex flex-col items-center transition-all"
                style={{ borderColor: avatar === a.id ? "#0ea5a3" : "#e2e8f0", background: avatar === a.id ? "#f0fdfa" : "#fff" }}
              >
                <Mascot who={a.id} pose={avatar === a.id ? "wave" : "happy"} size={64} />
                <span className="text-sm font-extrabold text-slate-600">{a.label}</span>
              </button>
            ))}
          </div>
          <input
            value={name}
            onChange={(e) => setName(e.target.value.slice(0, 16))}
            placeholder="اسم الطفل…"
            className="mt-3 w-full rounded-2xl border-4 border-teal-100 focus:border-teal-400 outline-none px-4 py-2.5 text-lg font-extrabold text-teal-900 placeholder:text-slate-300 text-center"
          />
          <div className="mt-3 flex gap-2">
            <ChunkyButton color="amber" onClick={() => { addKid(name, avatar); setAdding(false); setName(""); sfx.win(); }}>
              <Icon name="Check" size={18} />
              إضافة
            </ChunkyButton>
            <ChunkyButton color="white" onClick={() => setAdding(false)}>
              إلغاء
            </ChunkyButton>
          </div>
        </motion.div>
      ) : (
        <button
          onClick={() => {
            sfx.tap();
            setAdding(true);
          }}
          className="w-full rounded-[2rem] border-4 border-dashed border-teal-300 bg-teal-50/60 p-5 font-extrabold text-teal-700 flex items-center justify-center gap-2 hover:bg-teal-50 transition-colors"
        >
          <Icon name="UserRoundPlus" size={22} />
          إضافة طفل جديد على هذا الجهاز
        </button>
      )}

      {/* ملاحظة خصوصية */}
      <div className="rounded-3xl bg-sky-50 border border-sky-200 p-4 flex gap-3">
        <Icon name="Shield" size={24} className="text-sky-500 shrink-0 mt-0.5" />
        <p className="text-sm font-bold text-sky-800 leading-relaxed">
          كل بيانات التقدّم محفوظة على هذا الجهاز فقط (IndexedDB) ولا تُرسل إلى أي خادم. التطبيق يعمل دون إنترنت بعد أول تحميل، ويُخزَّن ما يزوره الطفل للاستخدام لاحقًا.
        </p>
      </div>
    </div>
  );
}
