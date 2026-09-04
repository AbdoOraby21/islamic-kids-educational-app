import { motion } from "framer-motion";

// ─── شخصيات التطبيق: عمر وجنى ──────────────────────────────
// مرسومة بالكامل بـ SVG حتى تعمل أوفلاين وتبقى خفيفة

export type MascotPose = "wave" | "happy" | "point";

interface MascotProps {
  who: "omar" | "jana";
  pose?: MascotPose;
  size?: number;
  className?: string;
}

const waveTransition = { repeat: Infinity, duration: 1.4, ease: "easeInOut", repeatDelay: 0.4 } as const;

export function Mascot({ who, pose = "wave", size = 140, className }: MascotProps) {
  return (
    <svg viewBox="0 0 220 230" width={size} height={(size * 230) / 220} className={className} aria-hidden>
      {who === "omar" ? <OmarBody pose={pose} /> : <JanaBody pose={pose} />}
    </svg>
  );
}

function WaveArm({ skin, sleeve, x, y, flip = false }: { skin: string; sleeve: string; x: number; y: number; flip?: boolean }) {
  return (
    <motion.g
      style={{ originX: `${x}px`, originY: `${y}px` }}
      animate={{ rotate: [0, flip ? -16 : 16, 0, flip ? -12 : 12, 0] }}
      transition={waveTransition}
    >
      {flip ? (
        <g>
          <line x1={x} y1={y} x2={x - 26} y2={y - 34} stroke={sleeve} strokeWidth={17} strokeLinecap="round" />
          <circle cx={x - 30} cy={y - 40} r={9.5} fill={skin} />
        </g>
      ) : (
        <g>
          <line x1={x} y1={y} x2={x + 26} y2={y - 34} stroke={sleeve} strokeWidth={17} strokeLinecap="round" />
          <circle cx={x + 30} cy={y - 40} r={9.5} fill={skin} />
        </g>
      )}
    </motion.g>
  );
}

const SKIN = "#f3c79c";
const SKIN_DARK = "#e0ac7c";

function Face({ cx = 110, cy = 84 }: { cx?: number; cy?: number }) {
  return (
    <g>
      {/* blush */}
      <circle cx={cx - 22} cy={cy + 13} r={5.5} fill="#ff9e9e" opacity={0.55} />
      <circle cx={cx + 22} cy={cy + 13} r={5.5} fill="#ff9e9e" opacity={0.55} />
      {/* eyes */}
      <g>
        <ellipse cx={cx - 13} cy={cy + 2} rx={7} ry={8.5} fill="#fff" />
        <ellipse cx={cx + 13} cy={cy + 2} rx={7} ry={8.5} fill="#fff" />
        <circle cx={cx - 12} cy={cy + 3.4} r={3.8} fill="#3b2a20" />
        <circle cx={cx + 14} cy={cy + 3.4} r={3.8} fill="#3b2a20" />
        <circle cx={cx - 13.4} cy={cy + 1.6} r={1.3} fill="#fff" />
        <circle cx={cx + 12.6} cy={cy + 1.6} r={1.3} fill="#fff" />
      </g>
      {/* brows */}
      <path d={`M${cx - 20} ${cy - 9} q 7 -4 12 -1`} stroke="#5b4636" strokeWidth={2.4} fill="none" strokeLinecap="round" />
      <path d={`M${cx + 8} ${cy - 10} q 7 -3 12 1`} stroke="#5b4636" strokeWidth={2.4} fill="none" strokeLinecap="round" />
      {/* nose */}
      <path d={`M${cx} ${cy + 8} q 3 3 0 5`} stroke={SKIN_DARK} strokeWidth={2.2} fill="none" strokeLinecap="round" />
      {/* smile */}
      <path d={`M${cx - 12} ${cy + 19} q 12 10 24 0`} stroke="#8a4a2b" strokeWidth={3} fill="none" strokeLinecap="round" />
      <path d={`M${cx - 9} ${cy + 21} q 9 8 18 0`} fill="#b8573a" opacity={0.85} />
    </g>
  );
}

function OmarBody({ pose }: { pose: MascotPose }) {
  const shirt = "#0ea5a3";
  const shirtDark = "#0b8f8d";
  return (
    <g>
      {/* ground shadow */}
      <ellipse cx={110} cy={220} rx={52} ry={9} fill="#0b7d7b" opacity={0.14} />
      {/* hair (back circle) */}
      <circle cx={110} cy={74} r={46} fill="#4e3826" />
      {/* ears */}
      <circle cx={66} cy={88} r={7} fill={SKIN} />
      <circle cx={154} cy={88} r={7} fill={SKIN} />
      {/* face */}
      <circle cx={110} cy={86} r={40} fill={SKIN} />
      {/* hair fringe swoosh */}
      <path
        d="M70 78 q4 -34 40 -36 q36 -2 40 34 q-1 6 -7 4 q-18 -10 -34 -10 q-16 0 -32 10 q-6 3 -7 -2 z"
        fill="#4e3826"
      />
      <path d="M84 52 q 12 -10 26 -9 q -16 4 -26 9 z" fill="#6b4f38" opacity={0.8} />
      <Face />
      {/* neck */}
      <rect x={101} y={118} width={18} height={18} rx={8} fill={SKIN_DARK} />
      {/* body — playful teal hoodie */}
      <path d="M74 148 q0 -18 18 -18 h36 q18 0 18 18 v34 q0 12 -12 12 h-48 q-12 0 -12 -12 z" fill={shirt} />
      <path d="M74 148 q0 -18 18 -18 h36 q18 0 18 18 v6 h-72 z" fill={shirtDark} opacity={0.5} />
      <circle cx={110} cy={158} r={9} fill="#ffd166" />
      <path d="M106 158 l3 3 l6 -6" stroke="#7a5a17" strokeWidth={2.4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {/* left/down arm */}
      {pose !== "point" && (
        <>
          <line x1={82} y1={146} x2={70} y2={172} stroke={shirt} strokeWidth={17} strokeLinecap="round" />
          <circle cx={68} cy={176} r={9.5} fill={SKIN} />
        </>
      )}
      {pose === "point" && (
        <g>
          <line x1={82} y1={146} x2={52} y2={140} stroke={shirt} strokeWidth={17} strokeLinecap="round" />
          <circle cx={46} cy={139} r={9.5} fill={SKIN} />
        </g>
      )}
      {/* right arm — waving or down */}
      {pose === "wave" ? (
        <WaveArm skin={SKIN} sleeve={shirt} x={138} y={146} />
      ) : (
        <>
          <line x1={138} y1={146} x2={150} y2={172} stroke={shirt} strokeWidth={17} strokeLinecap="round" />
          <circle cx={152} cy={176} r={9.5} fill={SKIN} />
        </>
      )}
      {/* legs */}
      <rect x={88} y={192} width={20} height={22} rx={9} fill="#3b4a6b" />
      <rect x={112} y={192} width={20} height={22} rx={9} fill="#3b4a6b" />
      {/* shoes */}
      <ellipse cx={96} cy={216} rx={15} ry={7} fill="#fff" />
      <ellipse cx={124} cy={216} rx={15} ry={7} fill="#fff" />
      <ellipse cx={96} cy={218} rx={15} ry={4} fill="#ffd166" />
      <ellipse cx={124} cy={218} rx={15} ry={4} fill="#ffd166" />
    </g>
  );
}

function JanaBody({ pose }: { pose: MascotPose }) {
  const hijab = "#a78bfa";
  const hijabDark = "#8b6ee8";
  const dress = "#fb7185";
  return (
    <g>
      <ellipse cx={110} cy={220} rx={52} ry={9} fill="#0b7d7b" opacity={0.14} />
      {/* hijab tail */}
      <path d="M64 92 q-4 56 18 78 q10 10 8 -6 q-12 -14 -14 -44 z" fill={hijabDark} />
      <path d="M156 92 q4 56 -18 78 q-10 10 -8 -6 q12 -14 14 -44 z" fill={hijabDark} />
      {/* hijab head */}
      <circle cx={110} cy={80} r={48} fill={hijab} />
      <path d="M64 82 q2 -44 46 -48 q44 -4 46 46 q-6 -8 -14 -10 q-11 28 -32 34 q-22 6 -34 -6 q-8 -8 -12 -16 z" fill={hijabDark} opacity={0.55} />
      {/* face */}
      <circle cx={110} cy={88} r={36} fill={SKIN} />
      <Face cy={88} />
      {/* hijab fold under chin */}
      <path d="M76 106 q34 30 68 0 q-6 20 -34 26 q-28 -6 -34 -26 z" fill={hijab} />
      {/* flower pin */}
      <g transform="translate(148 52)">
        {[0, 72, 144, 216, 288].map((r) => (
          <ellipse key={r} cx={0} cy={-6.4} rx={3.6} ry={5.6} fill="#ffd166" transform={`rotate(${r})`} />
        ))}
        <circle r={3.4} fill="#fb7185" />
      </g>
      {/* body — dress */}
      <path d="M80 146 q0 -18 16 -18 h28 q16 0 16 18 l8 42 q2 12 -10 12 h-56 q-12 0 -10 -12 z" fill={dress} />
      <path d="M80 146 q0 -18 16 -18 h28 q16 0 16 18 l2 10 h-62 z" fill="#e2495f" opacity={0.45} />
      <circle cx={110} cy={162} r={8} fill="#fff" opacity={0.9} />
      <path d="M107 162 l2.5 2.5 l5 -5" stroke="#fb7185" strokeWidth={2.2} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {/* arms */}
      {pose !== "point" && (
        <>
          <line x1={86} y1={144} x2={74} y2={170} stroke={dress} strokeWidth={16} strokeLinecap="round" />
          <circle cx={72} cy={174} r={9} fill={SKIN} />
        </>
      )}
      {pose === "point" && (
        <g>
          <line x1={86} y1={144} x2={56} y2={140} stroke={dress} strokeWidth={16} strokeLinecap="round" />
          <circle cx={50} cy={139} r={9} fill={SKIN} />
        </g>
      )}
      {pose === "wave" ? (
        <WaveArm skin={SKIN} sleeve={dress} x={134} y={144} />
      ) : (
        <>
          <line x1={134} y1={144} x2={146} y2={170} stroke={dress} strokeWidth={16} strokeLinecap="round" />
          <circle cx={148} cy={174} r={9} fill={SKIN} />
        </>
      )}
      {/* shoes peeking from dress */}
      <ellipse cx={96} cy={214} rx={13} ry={6} fill="#fff" />
      <ellipse cx={124} cy={214} rx={13} ry={6} fill="#fff" />
    </g>
  );
}

// ─── شكل مصلّي مبسّط لكل موضع من مواضع الصلاة ─────────────
import type { SalahPose } from "../data/prayer";

interface PoseFigureProps {
  pose: SalahPose;
  color?: string;
  girl?: boolean;
  size?: number;
}

const ROBE_DEFAULT = "#0ea5a3";

export function PoseFigure({ pose, color = ROBE_DEFAULT, girl = false, size = 220 }: PoseFigureProps) {
  const robe = color;
  const robeDark = shade(robe, -18);
  const cap = girl ? "#c4b5fd" : "#ffffff";
  const side = ["ruku", "sujud", "julus", "tashahhud"].includes(pose);

  return (
    <svg viewBox="0 0 240 200" width={size} height={(size * 200) / 240} aria-hidden>
      {/* prayer rug */}
      <rect x={46} y={164} width={152} height={20} rx={10} fill="#fbe3c2" />
      <rect x={54} y={168} width={136} height={12} rx={6} fill={robe} opacity={0.14} />
      <rect x={46} y={164} width={152} height={20} rx={10} fill="none" stroke="#eab676" strokeWidth={2} strokeDasharray="6 6" opacity={0.7} />

      {!side && (
        <g>
          {/* standing body */}
          <line x1={120} y1={92} x2={120} y2={164} stroke={robe} strokeWidth={33} strokeLinecap="round" />
          {/* head */}
          <circle cx={120} cy={68} r={17} fill={SKIN} />
          {/* cap / hijab */}
          {girl ? (
            <g>
              <circle cx={120} cy={67} r={21} fill={cap} />
              <circle cx={120} cy={70} r={16.5} fill={SKIN} />
            </g>
          ) : (
            <path d="M104 66 a16.5 16.5 0 0 1 33 0 l0 -3 q-16.5 -8 -33 0 z" fill={cap} stroke="#e5dcc9" strokeWidth={1.4} />
          )}
          {/* face front */}
          <circle cx={114} cy={70} r={2.2} fill="#3b2a20" />
          <circle cx={126} cy={70} r={2.2} fill="#3b2a20" />
          <path d="M115 77 q5 4 10 0" stroke="#8a4a2b" strokeWidth={2} fill="none" strokeLinecap="round" />

          {pose === "qiyam-takbir" && (
            <g>
              <line x1={108} y1={96} x2={86} y2={66} stroke={robeDark} strokeWidth={15} strokeLinecap="round" />
              <line x1={132} y1={96} x2={154} y2={66} stroke={robeDark} strokeWidth={15} strokeLinecap="round" />
              <circle cx={86} cy={64} r={8} fill={SKIN} />
              <circle cx={154} cy={64} r={8} fill={SKIN} />
            </g>
          )}
          {pose === "qiyam-qiraah" && (
            <g>
              <line x1={102} y1={108} x2={138} y2={116} stroke={robeDark} strokeWidth={14} strokeLinecap="round" />
              <line x1={138} y1={112} x2={106} y2={120} stroke={robeDark} strokeWidth={14} strokeLinecap="round" />
              <circle cx={128} cy={112} r={7.5} fill={SKIN} />
              <circle cx={112} cy={118} r={7.5} fill={SKIN} />
            </g>
          )}
          {pose === "qiyam-itisal" && (
            <g>
              <line x1={104} y1={98} x2={99} y2={140} stroke={robeDark} strokeWidth={13} strokeLinecap="round" />
              <line x1={136} y1={98} x2={141} y2={140} stroke={robeDark} strokeWidth={13} strokeLinecap="round" />
              <circle cx={99} cy={144} r={7} fill={SKIN} />
              <circle cx={141} cy={144} r={7} fill={SKIN} />
            </g>
          )}
        </g>
      )}

      {side && (
        <g>
          {pose === "ruku" && (
            <g>
              {/* legs */}
              <line x1={148} y1={126} x2={148} y2={166} stroke={robe} strokeWidth={26} strokeLinecap="round" />
              {/* flat back */}
              <line x1={146} y1={118} x2={86} y2={102} stroke={robe} strokeWidth={28} strokeLinecap="round" />
              {/* head */}
              <HeadSide x={70} y={100} cap={cap} girl={girl} />
              {/* arms to knees */}
              <line x1={102} y1={106} x2={146} y2={130} stroke={robeDark} strokeWidth={12} strokeLinecap="round" />
              <circle cx={147} cy={131} r={7} fill={SKIN} />
            </g>
          )}
          {pose === "sujud" && (
            <g>
              {/* folded legs */}
              <line x1={152} y1={138} x2={152} y2={162} stroke={robeDark} strokeWidth={24} strokeLinecap="round" />
              <line x1={152} y1={162} x2={172} y2={163} stroke={robeDark} strokeWidth={14} strokeLinecap="round" />
              {/* back sloping down */}
              <line x1={150} y1={130} x2={96} y2={146} stroke={robe} strokeWidth={27} strokeLinecap="round" />
              {/* head on ground */}
              <HeadSide x={78} y={152} cap={cap} girl={girl} down />
              {/* arms flat ahead */}
              <line x1={101} y1={148} x2={60} y2={163} stroke={robeDark} strokeWidth={11} strokeLinecap="round" />
              <circle cx={57} cy={164} r={7} fill={SKIN} />
            </g>
          )}
          {(pose === "julus" || pose === "tashahhud") && (
            <g>
              {/* folded legs on ground */}
              <line x1={128} y1={160} x2={168} y2={160} stroke={robeDark} strokeWidth={22} strokeLinecap="round" />
              <line x1={168} y1={160} x2={174} y2={150} stroke={robeDark} strokeWidth={12} strokeLinecap="round" />
              {/* torso */}
              <line x1={128} y1={156} x2={128} y2={104} stroke={robe} strokeWidth={29} strokeLinecap="round" />
              <HeadSide x={128} y={86} cap={cap} girl={girl} />
              {/* hands on thighs */}
              <line x1={118} y1={126} x2={150} y2={132} stroke={robeDark} strokeWidth={11} strokeLinecap="round" />
              <circle cx={152} cy={132} r={7} fill={SKIN} />
              {pose === "tashahhud" && (
                <g>
                  <line x1={152} y1={128} x2={152} y2={114} stroke={SKIN} strokeWidth={4.6} strokeLinecap="round" />
                  <circle cx={152} cy={112} r={2.6} fill={SKIN} />
                </g>
              )}
            </g>
          )}
        </g>
      )}
    </svg>
  );
}

function HeadSide({ x, y, cap, girl, down = false }: { x: number; y: number; cap: string; girl: boolean; down?: boolean }) {
  return (
    <g>
      {girl && <circle cx={x + 3} cy={y - 3} r={19} fill={cap} />}
      <circle cx={x} cy={y} r={16} fill={SKIN} />
      {!girl && <path d={`M${x - 15} ${y - 2} a 15.5 15.5 0 0 1 31 0 l0 -4 q -15.5 -7 -31 0 z`} fill={cap} stroke="#e5dcc9" strokeWidth={1.2} />}
      {/* face hints toward left */}
      <circle cx={x - 8} cy={down ? y - 6 : y - 2} r={2} fill="#3b2a20" />
      <path d={`M${x - 12} ${down ? y + 2 : y + 5} q 3.4 2.6 7 0.6`} stroke="#8a4a2b" strokeWidth={1.8} fill="none" strokeLinecap="round" />
    </g>
  );
}

function shade(hex: string, amt: number) {
  const num = parseInt(hex.replace("#", ""), 16);
  const clamp = (v: number) => Math.max(0, Math.min(255, v));
  const r = clamp((num >> 16) + Math.round(2.55 * amt));
  const g = clamp(((num >> 8) & 0xff) + Math.round(2.55 * amt));
  const b = clamp((num & 0xff) + Math.round(2.55 * amt));
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
}
