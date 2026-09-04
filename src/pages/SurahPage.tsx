import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { SURAHS, ayahAudioUrl } from "../data/quran";
import { Icon } from "../components/Icon";
import { ChunkyButton, StarBurst, shade } from "../components/kit";
import { useActiveKid, useAppStore } from "../store/appStore";
import { sfx } from "../hooks/useAudio";

// ─── صفحة السورة: تلاوة + تظليل آيات متتابعة + تكرار ───────
export default function SurahPage() {
  const { id } = useParams();
  const surah = SURAHS.find((s) => s.id === Number(id));
  const kid = useActiveKid();
  const complete = useAppStore((s) => s.complete);

  const [current, setCurrent] = useState(-1);
  const [playing, setPlaying] = useState(false);
  const [durations, setDurations] = useState<Record<number, number>>({});
  const [finished, setFinished] = useState(false);
  const [offlineNote, setOfflineNote] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const stopFlag = useRef(false);
  const listRef = useRef<HTMLDivElement>(null);

  const estimate = (words: number) => 2.4 + words * 0.65;

  const clearTimer = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = null;
  };

  const stopAll = () => {
    stopFlag.current = true;
    clearTimer();
    audioRef.current?.pause();
    setPlaying(false);
  };

  useEffect(() => {
    return () => {
      stopFlag.current = true;
      clearTimer();
      audioRef.current?.pause();
    };
  }, [id]);

  // مرّر إلى الآية النشطة
  useEffect(() => {
    if (current >= 0 && listRef.current) {
      const el = listRef.current.querySelector<HTMLElement>(`[data-ayah="${current}"]`);
      el?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [current]);

  if (!surah || !kid) return null;

  const playAyah = (idx: number) => {
    if (stopFlag.current) return;
    setCurrent(idx);
    setPlaying(true);
    clearTimer();
    audioRef.current?.pause();

    const ayah = surah.ayahs[idx];
    const words = ayah.text.split(" ").length;
    const guessed = durations[idx] ?? estimate(words);

    const next = () => {
      if (stopFlag.current) return;
      if (idx + 1 < surah.ayahs.length) {
        playAyah(idx + 1);
      } else {
        // انتهت السورة
        setPlaying(false);
        setFinished(true);
        setCurrent(-1);
        sfx.win();
        if (!kid.surahs[surah.id]) complete({ kind: "surah", id: String(surah.id), stars: 5, minutes: 6 });
      }
    };

    const audio = new Audio(ayahAudioUrl(surah.id, ayah.n));
    audioRef.current = audio;
    audio.onloadedmetadata = () => {
      if (isFinite(audio.duration) && audio.duration > 0.4) {
        setDurations((d) => ({ ...d, [idx]: audio.duration }));
      }
    };
    audio.onended = next;
    audio.onerror = () => {
      setOfflineNote(true);
      // وضع القراءة الصامتة: نضيء الآيات بتوقيت تقديري
      timerRef.current = setTimeout(next, guessed * 1000);
    };
    audio.play().catch(() => {
      setOfflineNote(true);
      timerRef.current = setTimeout(next, guessed * 1000);
    });
  };

  const start = () => {
    stopFlag.current = false;
    setFinished(false);
    setOfflineNote(false);
    sfx.pop();
    playAyah(0);
  };

  const replay = () => {
    if (current >= 0) {
      stopFlag.current = false;
      sfx.tap();
      playAyah(current);
    }
  };

  const activeWords = useMemo(() => {
    if (current < 0) return 0;
    return surah.ayahs[current].text.split(" ").length;
  }, [current, surah]);

  return (
    <div className="pb-8">
      <div className="flex items-center gap-3 mb-5 flex-wrap">
        <Link
          to="/quran"
          onClick={() => {
            stopAll();
            sfx.tap();
          }}
          className="grid place-items-center size-11 rounded-2xl bg-white border-b-4 border-teal-200 text-teal-600 active:translate-y-0.5"
        >
          <Icon name="ArrowRight" size={22} />
        </Link>
        <div className="flex-1 min-w-[180px]">
          <h1 className="text-2xl md:text-3xl font-extrabold" style={{ color: shade(surah.color, -20) }}>
            سورة {surah.name}
          </h1>
          <p className="font-bold text-slate-400 text-sm">{surah.ayahs.length} آيات كريمة</p>
        </div>
        {kid.surahs[surah.id] && !finished && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 border border-emerald-300 px-3 py-1.5 text-sm font-extrabold text-emerald-700">
            <Icon name="BadgeCheck" size={16} />
            محفوظة
          </span>
        )}
      </div>

      {/* لوحة التحكم */}
      <div
        className="rounded-[2rem] p-5 md:p-6 border-b-8 text-white relative overflow-hidden"
        style={{ background: `linear-gradient(135deg, ${surah.color}, ${shade(surah.color, -18)})`, borderColor: shade(surah.color, -32) }}
      >
        <svg className="absolute -left-8 -top-8 w-44 opacity-15" viewBox="0 0 100 100" aria-hidden>
          <circle cx={50} cy={50} r={50} fill="#fff" />
        </svg>
        <div className="relative flex flex-wrap items-center gap-4">
          <div className="flex-1 min-w-[200px]">
            <p className="font-extrabold text-xl">استمع وردّد خلف القارئ</p>
            <p className="text-white/80 font-bold text-sm">
              {playing
                ? `الآية ${current + 1} من ${surah.ayahs.length} — ردّد بصوت عالٍ!`
                : finished
                ? "أتممتَ السورة! أحسنت أيها النجم"
                : "اضغط تشغيل وستُضيء كل آية عند تلاوتها"}
            </p>
          </div>
          <div className="flex items-center gap-2">
            {playing && (
              <button
                onClick={replay}
                title="إعادة الآية"
                className="grid place-items-center size-13 rounded-2xl bg-white/20 hover:bg-white/30 border-b-4 border-black/20 active:translate-y-0.5 transition-all size-12"
              >
                <Icon name="RotateCcw" size={22} />
              </button>
            )}
            <ChunkyButton
              color={playing ? "coral" : "white"}
              sound={false}
              onClick={() => (playing ? stopAll() : start())}
              className={playing ? "" : "!text-teal-800"}
            >
              <Icon name={playing ? "Pause" : "Play"} size={22} className={playing ? "" : "fill-teal-800"} />
              {playing ? "إيقاف" : "تشغيل"}
            </ChunkyButton>
          </div>
        </div>
        {/* شريط تقدم التلاوة */}
        <div className="relative mt-4 h-2.5 rounded-full bg-white/25 overflow-hidden">
          <motion.div
            className="h-full rounded-full bg-white"
            animate={{ width: `${((current + (playing ? 1 : 0)) / surah.ayahs.length) * 100}%` }}
          />
        </div>
        {offlineNote && (
          <p className="relative mt-2 text-xs font-bold text-white/85 flex items-center gap-1">
            <Icon name="Info" size={14} />
            التسجيل الصوتي غير متاح الآن — نتابع بالقراءة الصامتة المُضيئة
          </p>
        )}
      </div>

      {/* الآيات */}
      <div ref={listRef} className="mt-5 space-y-3">
        {surah.ayahs.map((a, i) => {
          const active = i === current && playing;
          const passed = i < current || finished;
          const words = a.text.split(" ");
          const dur = durations[i] ?? estimate(words.length);
          return (
            <motion.div
              key={a.n}
              data-ayah={i}
              layout
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className={`relative flex items-center gap-3 rounded-3xl border-4 p-4 transition-colors ${active ? "ayah-active border-amber-300" : "bg-white"}`}
              style={!active ? { borderColor: passed ? "#a7f3d0" : "#f1f5f9" } : {}}
            >
              <button
                onClick={() => {
                  stopFlag.current = false;
                  sfx.tap();
                  playAyah(i);
                }}
                className="grid place-items-center size-11 rounded-full font-extrabold text-white shrink-0 border-b-4 active:translate-y-0.5"
                style={{ background: active ? "#f59e0b" : surah.color, borderColor: shade(active ? "#f59e0b" : surah.color, -20) }}
                aria-label={`شغّل الآية ${a.n}`}
              >
                {playing && active ? (
                  <motion.span animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 1 }}>
                    <Icon name="AudioLines" size={20} />
                  </motion.span>
                ) : (
                  a.n
                )}
              </button>
              <p className="flex-1 font-quran text-2xl md:text-[1.7rem] leading-loose text-teal-950 flex flex-wrap gap-x-2">
                {words.map((w, wi) =>
                  active ? (
                    <motion.span
                      key={wi}
                      initial={{ color: "#94a3b8" }}
                      animate={{ color: "#0f766e" }}
                      transition={{ delay: (dur / Math.max(activeWords, 1)) * wi, duration: 0.4 }}
                    >
                      {w}
                    </motion.span>
                  ) : (
                    <span key={wi} style={{ color: passed ? "#0f766e" : undefined }} className={passed ? "" : "text-slate-700"}>
                      {w}
                    </span>
                  )
                )}
              </p>
              {passed && <Icon name="CheckCircle2" size={22} className="text-emerald-400 shrink-0" />}
            </motion.div>
          );
        })}
      </div>

      {/* معنى السورة بأسلوب قصصي */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-6 rounded-[2rem] bg-white border-b-8 p-6"
        style={{ borderColor: surah.color }}
      >
        <h3 className="font-extrabold text-xl flex items-center gap-2" style={{ color: shade(surah.color, -18) }}>
          <Icon name="Quote" size={22} />
          ما قصة هذه السورة؟
        </h3>
        <p className="mt-2 font-bold text-slate-600 leading-relaxed text-lg">{surah.meaning}</p>
      </motion.div>

      {/* الاحتفال بالإتمام */}
      <AnimatePresence>
        {finished && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-x-4 bottom-24 z-40 mx-auto max-w-md rounded-[2rem] bg-white border-b-8 border-amber-400 p-5 text-center shadow-soft"
          >
            <StarBurst show />
            <p className="text-2xl font-extrabold text-amber-600">{surah.reward}</p>
            <p className="font-bold text-slate-500">+5 نجوم لشجرتك</p>
            <div className="mt-3 flex justify-center gap-2">
              <ChunkyButton color="teal" onClick={() => setFinished(false)}>
                مرة أخرى
                <Icon name="RotateCcw" size={18} />
              </ChunkyButton>
              <Link to="/quran">
                <ChunkyButton color="amber" onClick={() => undefined}>
                  السور
                  <Icon name="BookOpen" size={18} />
                </ChunkyButton>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
