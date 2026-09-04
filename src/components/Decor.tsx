import { motion } from "framer-motion";

// ─── عناصر زخرفية: غيوم، نجوم، تلال ───────────────────────

export function Cloud({ className = "", delay = 0, scale = 1 }: { className?: string; delay?: number; scale?: number }) {
  return (
    <motion.svg
      viewBox="0 0 120 60"
      className={`pointer-events-none absolute ${className}`}
      style={{ scale }}
      animate={{ y: [0, -10, 0] }}
      transition={{ duration: 7 + delay, repeat: Infinity, ease: "easeInOut", delay }}
      aria-hidden
    >
      <g fill="#ffffff" opacity={0.9}>
        <circle cx={34} cy={38} r={18} />
        <circle cx={60} cy={26} r={24} />
        <circle cx={88} cy={40} r={16} />
        <rect x={18} y={36} width={86} height={20} rx={10} />
      </g>
    </motion.svg>
  );
}

export function TwinkleStar({ className = "", delay = 0, size = 18, color = "#ffd166" }: {
  className?: string;
  delay?: number;
  size?: number;
  color?: string;
}) {
  return (
    <motion.svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      className={`pointer-events-none absolute ${className}`}
      animate={{ opacity: [0.25, 1, 0.25], scale: [0.85, 1.12, 0.85], rotate: [0, 12, 0] }}
      transition={{ duration: 2.6 + delay, repeat: Infinity, ease: "easeInOut", delay }}
      aria-hidden
    >
      <path
        d="M12 2l2.4 6.8L21 11l-6.6 2.2L12 20l-2.4-6.8L3 11l6.6-2.2L12 2z"
        fill={color}
        opacity={0.9}
      />
    </motion.svg>
  );
}

// طبقة خلفية ثابتة لكل الصفحات
export function PageDecor() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden>
      <Cloud className="top-16 right-[6%] w-28" delay={0} />
      <Cloud className="top-40 left-[4%] w-20" delay={2} scale={0.8} />
      <Cloud className="bottom-32 right-[12%] w-24" delay={4} scale={0.9} />
      <TwinkleStar className="top-24 left-[18%]" delay={0.4} />
      <TwinkleStar className="top-[60%] right-[8%]" delay={1.4} size={14} />
      <TwinkleStar className="top-[30%] right-[32%]" delay={2.2} size={12} color="#a78bfa" />
      <TwinkleStar className="bottom-[18%] left-[10%]" delay={0.9} size={15} color="#5eead4" />
      <svg className="absolute -bottom-10 -left-16 w-72 opacity-60" viewBox="0 0 200 200" aria-hidden>
        <circle cx={100} cy={100} r={90} fill="#c8f7ee" />
      </svg>
      <svg className="absolute -top-16 -right-16 w-80 opacity-50" viewBox="0 0 200 200" aria-hidden>
        <circle cx={100} cy={100} r={90} fill="#fff1cf" />
      </svg>
    </div>
  );
}

// شريط عشب وتلال أسفل البطاقات الكبيرة
export function Meadow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 60" className={className} preserveAspectRatio="none" aria-hidden>
      <path d="M0 40 Q 60 10 130 34 T 270 30 T 400 38 V 60 H 0 Z" fill="#b8ebc5" opacity={0.9} />
      <path d="M0 48 Q 80 26 160 44 T 320 42 T 400 50 V 60 H 0 Z" fill="#97dfa9" />
      {[
        [36, 30], [120, 22], [212, 34], [300, 24], [360, 38],
      ].map(([x, y], i) => (
        <g key={i}>
          <line x1={x} y1={y + 16} x2={x} y2={y} stroke="#55b06c" strokeWidth={3} strokeLinecap="round" />
          <circle cx={x} cy={y - 4} r={5} fill={["#ffd166", "#fb7185", "#a78bfa", "#38bdf8", "#fb923c"][i]} />
        </g>
      ))}
    </svg>
  );
}
