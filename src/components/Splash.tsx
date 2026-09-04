import { motion } from "framer-motion";
import { useEffect } from "react";
import { Mascot } from "./Characters";
import { Cloud, TwinkleStar } from "./Decor";

// ─── شاشة البداية ─────────────────────────────────────────
export function Splash({ onFinish }: { onFinish: () => void }) {
  useEffect(() => {
    const t = setTimeout(onFinish, 2800);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <motion.div
      className="fixed inset-0 z-[80] grid place-items-center overflow-hidden cursor-pointer"
      style={{ background: "linear-gradient(180deg, #b8ecf2 0%, #fdf3e0 70%, #ffeecf 100%)" }}
      onClick={onFinish}
      exit={{ opacity: 0, scale: 1.06 }}
      transition={{ duration: 0.45 }}
    >
      <img src="/img/hero-land.png" alt="" className="absolute inset-0 w-full h-full object-cover opacity-55" />
      <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(184,236,242,0.2), rgba(253,243,224,0.55) 75%)" }} />

      <Cloud className="top-14 right-[10%] w-32" />
      <Cloud className="bottom-40 left-[8%] w-24" delay={1.6} />
      <TwinkleStar className="top-[22%] left-[16%]" size={22} />
      <TwinkleStar className="top-[16%] right-[22%]" delay={1.2} />

      <div className="relative flex flex-col items-center px-6">
        <motion.img
          src="/img/icon-512.png"
          alt="براعم الإيمان"
          className="w-24 h-24 rounded-[1.8rem] shadow-soft border-4 border-white"
          initial={{ scale: 0, rotate: -14 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 200, damping: 14 }}
        />
        <motion.h1
          className="mt-4 text-5xl md:text-6xl font-extrabold text-teal-900 drop-shadow-sm"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.15 }}
        >
          بَراعِمُ الإيمان
        </motion.h1>
        <motion.p
          className="mt-2 text-lg md:text-xl font-bold text-teal-700/80"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          نتعلّم الصلاة والقرآن بمرح وحب
        </motion.p>

        <div className="mt-6 flex items-end gap-2">
          <motion.div initial={{ x: 50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.5 }}>
            <Mascot who="omar" size={110} />
          </motion.div>
          <motion.div initial={{ x: -50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.65 }}>
            <Mascot who="jana" size={110} />
          </motion.div>
        </div>

        <motion.div
          className="mt-6 flex gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
        >
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              className="block size-3 rounded-full"
              style={{ background: ["#0ea5a3", "#ffd166", "#fb7185"][i] }}
              animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.18 }}
            />
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
}
