import { useState } from "react";
import { motion } from "framer-motion";
import { useActiveKid } from "../store/appStore";
import { BADGES, CERTIFICATES, sectionDone, sectionProgress } from "../data/gamify";
import { ProgressTree } from "../components/ProgressTree";
import { CertificateModal } from "../components/Certificate";
import { PageHeader, ProgressBar, shade } from "../components/kit";
import { Icon } from "../components/Icon";
import { sfx } from "../hooks/useAudio";
import { SURAHS } from "../data/quran";

// ─── صفحة إنجازي: الشجرة والشارات والشهادات ───────────────
export default function ProgressPage() {
  const kid = useActiveKid();
  const [cert, setCert] = useState<string | null>(null);
  if (!kid) return null;

  const lessonsDone = Object.keys(kid.lessons).length;
  const surahsDone = Object.keys(kid.surahs).length;

  return (
    <div className="pb-8">
      <PageHeader title={`عالَم ${kid.name}`} subtitle="شجرتك وشاراتك وشهاداتك في مكان واحد" color="#34d399" icon="Trophy" />

      {/* إحصاءات سريعة */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        {[
          { label: "نجمة ذهبية", value: kid.stars, icon: "Star", color: "#f59e0b" },
          { label: "تعلمت درسًا", value: lessonsDone, icon: "BookOpen", color: "#38bdf8" },
          { label: "سورة محفوظة", value: `${surahsDone}/${SURAHS.length}`, icon: "Sparkles", color: "#a78bfa" },
        ].map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="rounded-3xl bg-white border-b-6 border-4 border-white p-4 text-center"
            style={{ borderBottomColor: s.color, borderBottomWidth: 6 }}
          >
            <Icon name={s.icon} size={26} className="mx-auto" style={{ color: s.color }} />
            <p className="mt-1 text-2xl font-extrabold text-slate-800">{s.value}</p>
            <p className="text-xs font-extrabold text-slate-400">{s.label}</p>
          </motion.div>
        ))}
      </div>

      {/* الشجرة */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="rounded-[2.4rem] bg-white border-b-8 border-emerald-200 p-6 flex justify-center"
      >
        <ProgressTree stars={kid.stars} size={300} />
      </motion.div>

      {/* الشارات */}
      <h2 className="mt-8 mb-3 font-extrabold text-xl text-slate-800 flex items-center gap-2">
        <Icon name="Medal" size={24} className="text-amber-500" />
        شاراتي ({BADGES.filter((b) => b.earned(kid)).length} من {BADGES.length})
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {BADGES.map((b, i) => {
          const earned = b.earned(kid);
          return (
            <motion.div
              key={b.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className={`relative rounded-3xl border-b-6 p-4 text-center border-4 ${earned ? "bg-white" : "bg-slate-50/70"}`}
              style={{ borderColor: earned ? b.color : "#e2e8f0", borderBottomWidth: 6, filter: earned ? "none" : "grayscale(0.8)" }}
            >
              {earned && (
                <motion.span
                  initial={{ scale: 0, rotate: -30 }}
                  animate={{ scale: 1, rotate: 0 }}
                  className="absolute -top-2.5 -left-2.5 grid place-items-center size-7 rounded-full bg-emerald-400 text-white border-2 border-white"
                >
                  <Icon name="Check" size={14} strokeWidth={3.6} />
                </motion.span>
              )}
              <div
                className="mx-auto grid place-items-center size-14 rounded-2xl"
                style={{ background: earned ? b.color : "#cbd5e1" }}
              >
                <Icon name={b.icon} size={28} className="text-white" />
              </div>
              <p className={`mt-2 font-extrabold ${earned ? "text-slate-800" : "text-slate-400"}`}>{b.name}</p>
              <p className="text-[11px] font-bold text-slate-400 leading-snug mt-0.5">{b.desc}</p>
            </motion.div>
          );
        })}
      </div>

      {/* الشهادات */}
      <h2 className="mt-8 mb-3 font-extrabold text-xl text-slate-800 flex items-center gap-2">
        <Icon name="Award" size={24} className="text-rose-400" />
        شهاداتي الذهبية
      </h2>
      <div className="grid gap-3 sm:grid-cols-3">
        {CERTIFICATES.map((c, i) => {
          const done = sectionDone[c.id as keyof typeof sectionDone](kid);
          const prog = sectionProgress[c.id as keyof typeof sectionProgress](kid);
          const claimed = kid.certificates.includes(c.id);
          return (
            <motion.button
              key={c.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              onClick={() => {
                if (done) {
                  sfx.pop();
                  setCert(c.id);
                } else {
                  sfx.oops();
                }
              }}
              className="rounded-3xl bg-white border-b-6 p-5 text-center border-4 border-white transition-transform active:scale-95"
              style={{ borderBottomColor: done ? c.color : "#e2e8f0" }}
            >
              <motion.div
                animate={done ? { rotate: [0, -6, 6, 0] } : {}}
                transition={{ repeat: Infinity, duration: 3.2 }}
                className="mx-auto grid place-items-center size-16 rounded-full border-4 border-dashed"
                style={{ borderColor: done ? c.color : "#e2e8f0", background: done ? `${c.color}16` : "#f8fafc" }}
              >
                <Icon name={done ? c.icon : "Lock"} size={30} style={{ color: done ? c.color : "#94a3b8" }} />
              </motion.div>
              <p className="mt-2 font-extrabold" style={{ color: done ? shade(c.color, -15) : "#94a3b8" }}>
                {c.title}
              </p>
              <p className="text-xs font-bold text-slate-400">{c.subtitle}</p>
              {done ? (
                <span className="mt-2 inline-block rounded-full bg-amber-100 border border-amber-300 px-3 py-1 text-xs font-extrabold text-amber-700">
                  {claimed ? "شاهد شهادتك مجددًا" : "استلم شهادتك!"}
                </span>
              ) : (
                <div className="mt-2">
                  <ProgressBar value={prog} color={c.color} />
                  <p className="text-[11px] font-extrabold text-slate-400 mt-1">أكمل {Math.round(prog * 100)}٪ لتحصل عليها</p>
                </div>
              )}
            </motion.button>
          );
        })}
      </div>

      {cert && (
        <CertificateModal
          open={!!cert}
          onClose={() => setCert(null)}
          kidName={kid.name}
          sectionId={cert}
          title={CERTIFICATES.find((c) => c.id === cert)!.title}
          subtitle={CERTIFICATES.find((c) => c.id === cert)!.subtitle}
          icon={CERTIFICATES.find((c) => c.id === cert)!.icon}
          color={CERTIFICATES.find((c) => c.id === cert)!.color}
        />
      )}
    </div>
  );
}
