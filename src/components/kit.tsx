import { motion, AnimatePresence } from "framer-motion";
import type { ReactNode } from "react";
import { Icon } from "./Icon";
import { sfx } from "../hooks/useAudio";

// ─── زر ضخم ملائم لأصابع الأطفال ─────────────────────────
const BUTTON_COLORS: Record<string, string> = {
  teal: "bg-teal-500 border-teal-700 text-white",
  amber: "bg-amber-400 border-amber-600 text-amber-950",
  coral: "bg-rose-400 border-rose-600 text-white",
  grape: "bg-violet-400 border-violet-600 text-white",
  sky: "bg-sky-400 border-sky-600 text-white",
  green: "bg-emerald-400 border-emerald-600 text-emerald-950",
  white: "bg-white border-slate-200 text-slate-700",
};

export function ChunkyButton({
  children,
  color = "teal",
  onClick,
  className = "",
  disabled,
  sound = true,
  type = "button",
}: {
  children: ReactNode;
  color?: keyof typeof BUTTON_COLORS;
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
  sound?: boolean;
  type?: "button" | "submit";
}) {
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={() => {
        if (sound) sfx.tap();
        onClick?.();
      }}
      className={`btn-chunky px-6 py-3.5 text-lg ${BUTTON_COLORS[color]} ${className}`}
    >
      {children}
    </button>
  );
}

// ─── نجوم مع عداد ────────────────────────────────────────
export function StarsPill({ count, size = "md" }: { count: number; size?: "sm" | "md" | "lg" }) {
  const sizes = { sm: "px-3 py-1 text-sm gap-1", md: "px-4 py-1.5 text-base gap-1.5", lg: "px-5 py-2 text-xl gap-2" };
  const starSz = { sm: 15, md: 18, lg: 24 };
  return (
    <div className={`inline-flex items-center rounded-full bg-amber-100 border-2 border-amber-300 font-extrabold text-amber-600 ${sizes[size]}`}>
      <Icon name="Star" size={starSz[size]} className="fill-amber-400 text-amber-500" />
      <span>{count}</span>
    </div>
  );
}

// ─── عنوان صفحة لطيف ─────────────────────────────────────
export function PageHeader({ title, subtitle, color = "#0ea5a3", icon }: {
  title: string;
  subtitle?: string;
  color?: string;
  icon?: string;
}) {
  return (
    <div className="relative mb-6">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-[2rem] border-b-8 px-6 py-5 flex items-center gap-4"
        style={{ backgroundColor: color, borderColor: shade(color, -15) }}
      >
        <svg className="absolute -left-6 -top-10 w-40 opacity-20" viewBox="0 0 100 100" aria-hidden>
          <circle cx={50} cy={50} r={50} fill="#fff" />
        </svg>
        <svg className="absolute left-24 top-8 w-16 opacity-15" viewBox="0 0 100 100" aria-hidden>
          <circle cx={50} cy={50} r={50} fill="#fff" />
        </svg>
        {icon && (
          <div className="relative grid place-items-center size-14 rounded-2xl bg-white/25 text-white shrink-0">
            <Icon name={icon} size={30} />
          </div>
        )}
        <div className="relative">
          <h1 className="text-2xl md:text-3xl font-extrabold text-white leading-tight">{title}</h1>
          {subtitle && <p className="text-white/85 font-bold text-sm md:text-base mt-0.5">{subtitle}</p>}
        </div>
      </motion.div>
    </div>
  );
}

// ─── شريط تقدم لامع ──────────────────────────────────────
export function ProgressBar({ value, color = "#f59e0b", className = "" }: { value: number; color?: string; className?: string }) {
  return (
    <div className={`h-4 rounded-full bg-slate-100 overflow-hidden border border-slate-200 ${className}`}>
      <motion.div
        className="h-full rounded-full relative"
        style={{ background: `linear-gradient(90deg, ${color}, ${shade(color, 20)})` }}
        initial={{ width: 0 }}
        animate={{ width: `${Math.round(value * 100)}%` }}
        transition={{ type: "spring", stiffness: 60, damping: 18 }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-white/40 to-transparent rounded-full" />
      </motion.div>
    </div>
  );
}

// ─── انفجار نجوم احتفالي ─────────────────────────────────
export function StarBurst({ show }: { show: boolean }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div className="pointer-events-none fixed inset-0 z-50 grid place-items-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          {Array.from({ length: 18 }).map((_, i) => {
            const angle = (i / 18) * Math.PI * 2;
            const dist = 140 + (i % 3) * 70;
            return (
              <motion.div
                key={i}
                className="absolute"
                initial={{ x: 0, y: 0, scale: 0, rotate: 0 }}
                animate={{
                  x: Math.cos(angle) * dist,
                  y: Math.sin(angle) * dist,
                  scale: [0, 1.4, 0.9, 0],
                  rotate: 220,
                }}
                transition={{ duration: 1.3, ease: "easeOut" }}
              >
                <Icon
                  name="Star"
                  size={i % 2 ? 30 : 20}
                  className="fill-amber-400 text-amber-500 drop-shadow"
                />
              </motion.div>
            );
          })}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ─── محمّل لطيف للصفحات الكسولة ───────────────────────────
export function Loader() {
  return (
    <div className="fixed inset-0 z-40 grid place-items-center bg-cream/80" style={{ background: "linear-gradient(180deg,#eefbfd,#fef9ee)" }}>
      <div className="flex flex-col items-center gap-4">
        <div className="flex gap-2">
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              className="block size-4 rounded-full"
              style={{ background: ["#0ea5a3", "#ffd166", "#fb7185"][i] }}
              animate={{ y: [0, -14, 0] }}
              transition={{ duration: 0.7, repeat: Infinity, delay: i * 0.14 }}
            />
          ))}
        </div>
        <p className="font-bold text-teal-800">لحظات صغيرة ونجهّز المرح…</p>
      </div>
    </div>
  );
}

// ─── بطاقة بيضاء ضخمة بظل لطيف ───────────────────────────
export function Card({ children, className = "", style }: { children: ReactNode; className?: string; style?: React.CSSProperties }) {
  return (
    <div className={`bg-white rounded-[2rem] shadow-chunky border-4 border-white ${className}`} style={style}>
      {children}
    </div>
  );
}

export function IconBubble({ name, color, size = 56 }: { name: string; color: string; size?: number }) {
  return (
    <div
      className="grid place-items-center rounded-2xl text-white shrink-0 border-b-4"
      style={{ width: size, height: size, background: color, borderColor: shade(color, -20) }}
    >
      <Icon name={name} size={size * 0.52} />
    </div>
  );
}

export function shade(hex: string, amt: number) {
  const num = parseInt(hex.replace("#", ""), 16);
  const clamp = (v: number) => Math.max(0, Math.min(255, v));
  const r = clamp((num >> 16) + Math.round(2.55 * amt));
  const g = clamp(((num >> 8) & 0xff) + Math.round(2.55 * amt));
  const b = clamp((num & 0xff) + Math.round(2.55 * amt));
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
}
