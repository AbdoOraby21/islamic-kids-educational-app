import { useCallback, useEffect } from "react";

// ─── نطق عربي للنصوص (أذكار / تعليمات) مع تعامل لطيف عند غياب دعم الصوت ───
export function useSpeech() {
  const supported = typeof window !== "undefined" && "speechSynthesis" in window;

  const speak = useCallback((text: string, opts?: { rate?: number; onend?: () => void }) => {
    if (!("speechSynthesis" in window)) {
      opts?.onend?.();
      return false;
    }
    const synth = window.speechSynthesis;
    synth.cancel();
    const u = new SpeechSynthesisUtterance(text.replace(/[ﷺ]/g, "صلى الله عليه وسلم"));
    u.lang = "ar-SA";
    u.rate = opts?.rate ?? 0.82;
    u.pitch = 1.05;
    const voices = synth.getVoices();
    const ar = voices.find((v) => v.lang?.toLowerCase().startsWith("ar"));
    if (ar) u.voice = ar;
    u.onend = () => opts?.onend?.();
    u.onerror = () => opts?.onend?.();
    synth.speak(u);
    return true;
  }, []);

  const stop = useCallback(() => {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  }, []);

  useEffect(() => {
    if (!supported) return;
    // تحميل الأصوات مسبقًا (بعض المتصفحات تحتاج هذا)
    window.speechSynthesis.getVoices();
    return () => stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { speak, stop, supported };
}

// ─── مؤثرات صوتية مرحة مولّدة بالكود (نقرة / نجاح / نجمة) ───
let ctx: AudioContext | null = null;
const audioCtx = () => {
  if (!ctx) {
    try {
      ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    } catch {
      ctx = null;
    }
  }
  return ctx;
};

const tone = (freq: number, t: number, dur = 0.12, type: OscillatorType = "sine", vol = 0.16) => {
  const c = audioCtx();
  if (!c) return;
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = type;
  o.frequency.value = freq;
  g.gain.setValueAtTime(vol, c.currentTime + t);
  g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + t + dur);
  o.connect(g).connect(c.destination);
  o.start(c.currentTime + t);
  o.stop(c.currentTime + t + dur);
};

export const sfx = {
  tap: () => tone(520, 0, 0.09, "sine", 0.1),
  pop: () => {
    tone(660, 0, 0.1, "sine", 0.12);
    tone(880, 0.06, 0.12, "sine", 0.1);
  },
  win: () => {
    [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.12, 0.22, "triangle", 0.13));
  },
  oops: () => {
    tone(300, 0, 0.16, "sawtooth", 0.05);
    tone(220, 0.12, 0.2, "sawtooth", 0.05);
  },
  star: () => {
    tone(988, 0, 0.12, "sine", 0.12);
    tone(1319, 0.09, 0.18, "sine", 0.12);
  },
};
