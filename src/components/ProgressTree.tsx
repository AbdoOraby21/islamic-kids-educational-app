import { motion, AnimatePresence } from "framer-motion";
import { TREE_LEVELS, treeLevelFor } from "../data/gamify";
import { Icon } from "./Icon";

// ─── شجرة التقدم: تنمو كلما جمع الطفل نجومًا ──────────────
export function ProgressTree({ stars, size = 300 }: { stars: number; size?: number }) {
  const level = treeLevelFor(stars);
  const info = TREE_LEVELS[level];
  const next = TREE_LEVELS[level + 1];

  return (
    <div className="flex flex-col items-center">
      <div className="relative" style={{ width: size, height: size }}>
        <svg viewBox="0 0 300 300" className="absolute inset-0">
          {/* الشمس */}
          <motion.g animate={{ rotate: 360 }} transition={{ duration: 40, repeat: Infinity, ease: "linear" }} style={{ originX: "248px", originY: "52px" }}>
            {Array.from({ length: 8 }).map((_, i) => (
              <line
                key={i}
                x1={248} y1={18} x2={248} y2={28}
                stroke="#ffd166" strokeWidth={5} strokeLinecap="round"
                transform={`rotate(${i * 45} 248 52)`}
              />
            ))}
          </motion.g>
          <circle cx={248} cy={52} r={20} fill="#ffd166" />
          <circle cx={242} cy={47} r={5} fill="#ffe9a8" />

          {/* سحابة */}
          <g opacity={0.95} fill="#fff">
            <circle cx={50} cy={52} r={14} />
            <circle cx={70} cy={44} r={18} />
            <circle cx={88} cy={54} r={12} />
          </g>

          {/* الأرض */}
          <ellipse cx={150} cy={272} rx={130} ry={22} fill="#8ed8a4" />
          <ellipse cx={150} cy={268} rx={110} ry={17} fill="#a9e8bb" />
          {/* زهور صغيرة في الأرض */}
          {[[52, 268, "#fb7185"], [248, 262, "#a78bfa"], [92, 276, "#ffd166"], [208, 274, "#38bdf8"]].map(([x, y, c], i) => (
            <g key={i}>
              <line x1={x as number} y1={y as number} x2={x as number} y2={(y as number) - 10} stroke="#4c9e6d" strokeWidth={2.6} strokeLinecap="round" />
              <circle cx={x as number} cy={(y as number) - 13} r={4.4} fill={c as string} />
            </g>
          ))}
        </svg>

        {/* مراحل نمو الشجرة */}
        <AnimatePresence mode="wait">
          <motion.svg
            key={level}
            viewBox="0 0 300 300"
            className="absolute inset-0"
            initial={{ scale: 0.4, opacity: 0, y: 30 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.5, opacity: 0 }}
            transition={{ type: "spring", stiffness: 170, damping: 15 }}
            style={{ originX: "150px", originY: "270px" }}
          >
            {level === 0 && (
              <g>
                <ellipse cx={150} cy={262} rx={26} ry={10} fill="#a8845c" />
                <ellipse cx={150} cy={256} rx={13} ry={9} fill="#c09768" stroke="#8a6741" strokeWidth={2.5} />
                <path d="M144 252 q6 6 13 1" stroke="#8a6741" strokeWidth={2} fill="none" />
              </g>
            )}
            {level === 1 && (
              <g>
                <line x1={150} y1={262} x2={150} y2={228} stroke="#4c9e6d" strokeWidth={6} strokeLinecap="round" />
                <path d="M150 240 q-24 -2 -30 -22 q26 0 30 22 z" fill="#5fbe84" />
                <path d="M150 236 q24 -4 26 -26 q-26 2 -26 26 z" fill="#79d69c" />
              </g>
            )}
            {level === 2 && (
              <g>
                <line x1={150} y1={264} x2={150} y2={188} stroke="#9a6b3f" strokeWidth={10} strokeLinecap="round" />
                <circle cx={150} cy={172} r={30} fill="#5fbe84" />
                <circle cx={126} cy={186} r={20} fill="#79d69c" />
                <circle cx={176} cy={184} r={18} fill="#79d69c" />
                <circle cx={158} cy={150} r={16} fill="#8fdca9" />
              </g>
            )}
            {level === 3 && (
              <g>
                <path d="M150 264 L146 210 h8 z" fill="#9a6b3f" />
                <line x1={150} y1={220} x2={120} y2={188} stroke="#9a6b3f" strokeWidth={7} strokeLinecap="round" />
                <line x1={150} y1={226} x2={182} y2={196} stroke="#9a6b3f" strokeWidth={7} strokeLinecap="round" />
                <circle cx={120} cy={170} r={32} fill="#4fb275" />
                <circle cx={182} cy={176} r={30} fill="#5fbe84" />
                <circle cx={150} cy={148} r={36} fill="#79d69c" />
                <circle cx={166} cy={186} r={22} fill="#8fdca9" />
              </g>
            )}
            {level >= 4 && (
              <g>
                {/* الجذع */}
                <path d="M150 266 L142 196 h16 z" fill="#8a5c36" />
                <line x1={148} y1={214} x2={112} y2={176} stroke="#8a5c36" strokeWidth={8} strokeLinecap="round" />
                <line x1={152} y1={220} x2={192} y2={180} stroke="#8a5c36" strokeWidth={8} strokeLinecap="round" />
                {/* المظلة */}
                <circle cx={112} cy={156} r={36} fill="#3fa565" />
                <circle cx={192} cy={160} r={36} fill="#4fb275" />
                <circle cx={150} cy={128} r={44} fill="#5fbe84" />
                <circle cx={150} cy={166} r={30} fill="#79d69c" />
                <circle cx={120} cy={120} r={22} fill="#8fdca9" opacity={0.8} />
                {/* ثمار نجومية / زهور */}
                {level >= 4 && (
                  <g>
                    {[[118, 146], [182, 150], [150, 108], [140, 172], [170, 122]].map(([x, y], i) => (
                      <motion.g key={i} animate={{ scale: [1, 1.25, 1] }} transition={{ duration: 2, repeat: Infinity, delay: i * 0.4 }}>
                        <path
                          d={`M${x} ${y - 7} l2 4 4.4 0.6 -3.2 3.1 0.8 4.4 -4 -2.1 -4 2.1 0.8 -4.4 -3.2 -3.1 4.4 -0.6 z`}
                          fill={level >= 5 ? "#ffd166" : i % 2 ? "#fb7185" : "#ffd166"}
                          stroke={level >= 5 ? "#eab308" : "transparent"}
                          strokeWidth={1.4}
                        />
                      </motion.g>
                    ))}
                  </g>
                )}
                {level >= 5 && (
                  <g>
                    {/* عصفوران */}
                    <path d="M96 84 q6 -8 12 0 q6 -8 12 0" stroke="#38bdf8" strokeWidth={3} fill="none" strokeLinecap="round" />
                    <path d="M196 92 q5 -7 10 0 q5 -7 10 0" stroke="#a78bfa" strokeWidth={3} fill="none" strokeLinecap="round" />
                  </g>
                )}
              </g>
            )}
          </motion.svg>
        </AnimatePresence>
      </div>

      <div className="mt-1 text-center">
        <div className="inline-flex items-center gap-2 rounded-full bg-emerald-100 border-2 border-emerald-300 px-4 py-1.5">
          <Icon name={level >= 5 ? "TreeDeciduous" : "Sprout"} size={18} className="text-emerald-600" />
          <span className="font-extrabold text-emerald-700">{info.label}</span>
        </div>
        <p className="mt-2 font-bold text-slate-500 text-sm">{info.hint}</p>
        {next && (
          <div className="mt-3 w-56 mx-auto">
            <div className="h-3 rounded-full bg-slate-100 border border-slate-200 overflow-hidden">
              <motion.div
                className="h-full rounded-full bg-gradient-to-l from-emerald-400 to-teal-400"
                animate={{ width: `${Math.min(100, Math.round(((stars - info.stars) / (next.stars - info.stars)) * 100))}%` }}
              />
            </div>
            <p className="mt-1 text-xs font-bold text-slate-400">
              {next.stars - stars} نجوم للمرحلة التالية: {next.label}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
