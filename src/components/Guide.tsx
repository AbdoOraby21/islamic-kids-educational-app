import { motion } from "framer-motion";
import { Mascot } from "./Characters";
import { Icon } from "./Icon";
import { useSpeech } from "../hooks/useAudio";
import { sfx } from "../hooks/useAudio";
import { useActiveKid } from "../store/appStore";

// ─── فقاعة كلام مع المرشد (عمر أو جنى) ───────────────────
export function GuideBubble({
  text,
  pose = "happy",
  align = "start",
  size = 104,
  withVoice = true,
}: {
  text: string;
  pose?: "wave" | "happy" | "point";
  align?: "start" | "center";
  size?: number;
  withVoice?: boolean;
}) {
  const kid = useActiveKid();
  const who = kid?.avatar ?? "omar";
  const { speak, stop, supported } = useSpeech();

  return (
    <div className={`flex items-end gap-3 ${align === "center" ? "justify-center" : ""}`}>
      <motion.div
        initial={{ y: 20, opacity: 0, scale: 0.9 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 18 }}
        className="shrink-0"
      >
        <motion.div animate={{ y: [0, -6, 0] }} transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}>
          <Mascot who={who} pose={pose} size={size} />
        </motion.div>
      </motion.div>
      <motion.div
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.1 }}
        className="relative mb-8 max-w-xs rounded-3xl rounded-br-sm bg-white border-4 border-teal-100 p-4 shadow-soft"
      >
        <p className="font-bold text-teal-900 leading-relaxed">{text}</p>
        {withVoice && supported && (
          <button
            onClick={() => {
              sfx.pop();
              speak(text);
            }}
            className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-teal-50 border border-teal-200 px-3 py-1 text-xs font-bold text-teal-600 hover:bg-teal-100 transition-colors"
            onMouseLeave={stop}
          >
            <Icon name="Volume2" size={14} />
            اسمعيني
          </button>
        )}
      </motion.div>
    </div>
  );
}
