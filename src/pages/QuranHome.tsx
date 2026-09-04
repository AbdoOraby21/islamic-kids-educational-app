import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { SURAHS } from "../data/quran";
import { PageHeader } from "../components/kit";
import { Icon } from "../components/Icon";
import { GuideBubble } from "../components/Guide";
import { useActiveKid } from "../store/appStore";
import { sfx } from "../hooks/useAudio";

// ─── قائمة السور ────────────────────────────────────────────
export default function QuranHome() {
  const kid = useActiveKid();
  if (!kid) return null;

  const doneCount = SURAHS.filter((s) => kid.surahs[s.id]).length;

  return (
    <div className="pb-8">
      <PageHeader title="مكتبة القرآن" subtitle="قصار سور جزء عمّ مع تلاوة عطرة" color="#0ea5a3" icon="BookOpen" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-[2.4rem] border-b-8 border-teal-700 mb-6"
      >
        <img src="/img/quran-art.jpg" alt="مصحف مفتوح تتصاعد منه النجوم" className="w-full h-56 md:h-72 object-cover" />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-teal-950/70 to-transparent p-5 pt-14">
          <p className="text-white font-extrabold text-2xl drop-shadow">«خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ»</p>
          <p className="text-teal-100/90 font-bold text-sm">حفظت {doneCount} من {SURAHS.length} سور</p>
        </div>
      </motion.div>

      <GuideBubble
        text={`يا ${kid.name} الحبيب! اختر سورة، اسمع القارئ الجميل، وردّد خلفه آية آية. الكلام المضيء يُريك أين وصلنا!`}
      />

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {SURAHS.map((s, i) => {
          const done = !!kid.surahs[s.id];
          return (
            <motion.div
              key={s.id}
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.07 }}
            >
              <Link
                to={`/quran/${s.id}`}
                onClick={() => sfx.pop()}
                className="group flex items-center gap-4 rounded-[2rem] bg-white border-b-8 p-4 hover:-translate-y-1 transition-transform"
                style={{ borderColor: s.color }}
              >
                <div className="relative grid place-items-center size-16 rounded-3xl text-white border-b-4 shrink-0 transition-transform group-hover:scale-110" style={{ background: s.color, borderColor: "rgba(0,0,0,0.15)" }}>
                  <Icon name={s.icon} size={30} />
                  {done && (
                    <span className="absolute -top-2 -left-2 grid place-items-center size-6 rounded-full bg-emerald-400 border-2 border-white">
                      <Icon name="Check" size={13} strokeWidth={3.5} />
                    </span>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-xl font-extrabold text-slate-800">سورة {s.name}</h3>
                  <p className="text-sm font-bold text-slate-400">{s.ayahs.length} آيات · نجمة عند الحفظ</p>
                </div>
                <span className="grid place-items-center size-10 rounded-full transition-transform group-hover:-translate-x-1" style={{ background: s.soft, color: s.color }}>
                  <Icon name="Play" size={18} className="fill-current" />
                </span>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
