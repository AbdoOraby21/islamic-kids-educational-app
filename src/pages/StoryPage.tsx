import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { STORIES } from "../data/islam";
import { Icon } from "../components/Icon";
import { ChunkyButton, StarBurst, shade } from "../components/kit";
import { useSpeech, sfx } from "../hooks/useAudio";
import { useActiveKid, useAppStore } from "../store/appStore";

// ─── قارئ القصص المصوّر ───────────────────────────────────────
export default function StoryPage() {
  const { id } = useParams();
  const story = STORIES.find((s) => s.id === id);
  const kid = useActiveKid();
  const complete = useAppStore((s) => s.complete);
  const { speak, stop, supported } = useSpeech();

  const [idx, setIdx] = useState(0);
  const [done, setDone] = useState(false);

  if (!story || !kid) return null;

  const total = story.slides.length;
  const slide = story.slides[idx];
  const isLast = idx === total - 1;

  const finish = () => {
    stop();
    if (!kid.stories[story.id]) complete({ kind: "story", id: story.id, stars: 4, minutes: story.minutes });
    setDone(true);
    sfx.win();
  };

  return (
    <div className="pb-8">
      <div className="flex items-center gap-3 mb-5">
        <Link
          to="/islam"
          onClick={() => {
            stop();
            sfx.tap();
          }}
          className="grid place-items-center size-11 rounded-2xl bg-white border-b-4 active:translate-y-0.5"
          style={{ borderColor: story.color, color: story.color }}
        >
          <Icon name="ArrowRight" size={22} />
        </Link>
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold" style={{ color: shade(story.color, -20) }}>
            {story.title}
          </h1>
          <p className="font-bold text-slate-400 text-sm">{story.subtitle}</p>
        </div>
      </div>

      {/* أرقام الصفحات */}
      <div className="flex justify-center gap-1.5 mb-4">
        {story.slides.map((_, i) => (
          <span
            key={i}
            className="h-2.5 rounded-full transition-all"
            style={{ width: i === idx ? 26 : 10, background: i <= idx ? story.color : "#e2e8f0" }}
          />
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={idx}
          initial={{ opacity: 0, x: -50, rotate: -1.5 }}
          animate={{ opacity: 1, x: 0, rotate: 0 }}
          exit={{ opacity: 0, x: 50, rotate: 1.5 }}
          transition={{ type: "spring", stiffness: 200, damping: 22 }}
          className="overflow-hidden rounded-[2.4rem] bg-white border-b-8 shadow-soft"
          style={{ borderColor: story.color }}
        >
          {/* صورة الشريحة أو الترحيبية */}
          {(slide.img || idx === 0) && (
            <div className="relative h-52 md:h-72">
              <img src={slide.img ?? story.img} alt="" className="w-full h-full object-cover" loading="lazy" />
              <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white to-transparent" />
            </div>
          )}
          <div className="p-6 md:p-8 pt-2">
            <span
              className="inline-block rounded-full px-3 py-1 text-xs font-extrabold text-white"
              style={{ background: story.color }}
            >
              صفحة {idx + 1} من {total}
            </span>
            <p className="mt-3 text-xl md:text-2xl font-bold text-slate-700 leading-loose">{slide.text}</p>

            {supported && (
              <button
                onClick={() => {
                  sfx.pop();
                  speak(slide.text, { rate: 0.8 });
                }}
                className="mt-3 inline-flex items-center gap-2 rounded-full px-4 py-2 font-extrabold text-sm text-white border-b-4 active:translate-y-0.5"
                style={{ background: story.color, borderColor: shade(story.color, -20) }}
              >
                <Icon name="Volume2" size={17} />
                اقرأها لي
              </button>
            )}
          </div>
        </motion.div>
      </AnimatePresence>

      {/* تنقّل */}
      <div className="mt-5 flex items-center justify-between gap-3">
        <ChunkyButton color="white" disabled={idx === 0} onClick={() => { stop(); setIdx(idx - 1); }}>
          <Icon name="ChevronRight" size={20} />
          السابق
        </ChunkyButton>
        {!isLast ? (
          <ChunkyButton
            color={story.color === "#0ea5a3" ? "teal" : "grape"}
            onClick={() => {
              stop();
              sfx.tap();
              setIdx(idx + 1);
            }}
          >
            الصفحة التالية
            <Icon name="ChevronLeft" size={20} />
          </ChunkyButton>
        ) : (
          <ChunkyButton color="amber" onClick={finish}>
            <Icon name="Flag" size={20} />
            نهاية القصة!
          </ChunkyButton>
        )}
      </div>

      {/* خلاصة القصة */}
      {isLast && (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 rounded-[2rem] p-6 border-b-8"
          style={{ background: story.soft, borderColor: story.color }}
        >
          <h3 className="font-extrabold text-xl flex items-center gap-2" style={{ color: shade(story.color, -20) }}>
            <Icon name="Lightbulb" size={22} />
            {story.lessonTitle}
          </h3>
          <p className="mt-1.5 font-bold text-slate-600 text-lg leading-relaxed">{story.lesson}</p>
        </motion.div>
      )}

      {/* نافذة الاحتفال */}
      <AnimatePresence>
        {done && (
          <motion.div
            className="fixed inset-0 z-[60] grid place-items-center bg-teal-950/50 backdrop-blur-sm p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <StarBurst show />
            <motion.div
              initial={{ scale: 0.7, y: 40 }}
              animate={{ scale: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 180, damping: 15 }}
              className="w-full max-w-sm rounded-[2.2rem] bg-white border-b-8 border-amber-400 p-7 text-center"
            >
              <Icon name="PartyPopper" size={52} className="mx-auto text-amber-500" />
              <h2 className="mt-2 text-2xl font-extrabold text-amber-600">قصة مكتملة!</h2>
              <p className="font-bold text-slate-500">أحسنت الإصغاء والفهم يا بطل — +4 نجوم</p>
              <div className="mt-4 flex justify-center">
                <Link to="/islam">
                  <ChunkyButton color="teal" onClick={() => undefined}>
                    عودة للقصص
                    <Icon name="BookHeart" size={18} />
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
