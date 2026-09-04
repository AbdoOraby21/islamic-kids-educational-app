import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { get as idbGet, set as idbSet, del as idbDel } from "idb-keyval";

// ─── التخزين المحلي عبر IndexedDB (يعمل بعد أول تحميل بلا إنترنت) ───
const idbStorage = {
  getItem: async (name: string) => (await idbGet<string>(name)) ?? null,
  setItem: async (name: string, value: string) => {
    await idbSet(name, value);
  },
  removeItem: async (name: string) => {
    await idbDel(name);
  },
};

export type AvatarId = "omar" | "jana";

export interface KidProfile {
  id: string;
  name: string;
  avatar: AvatarId;
  stars: number;
  minutes: number; // دقائق تقريبية من التعلم
  lessons: Record<string, { stars: number }>; // wudu / salah / quizzes
  surahs: Record<number, boolean>;
  stories: Record<string, boolean>;
  ethics: Record<string, boolean>;
  pillarsDone: boolean;
  certificates: string[]; // section ids: prayer | quran | islam
  createdAt: number;
}

export type Activity = {
  kind: "lesson" | "surah" | "story" | "ethic" | "pillars";
  id: string;
  stars: number;
  minutes: number;
};

interface AppState {
  hydrated: boolean;
  kids: KidProfile[];
  activeKidId: string | null;
  setHydrated: () => void;
  addKid: (name: string, avatar: AvatarId) => string;
  setActiveKid: (id: string | null) => void;
  removeKid: (id: string) => void;
  complete: (act: Activity) => void;
  claimCertificate: (section: string) => void;
  resetKid: (id: string) => void;
}

const makeKid = (name: string, avatar: AvatarId): KidProfile => ({
  id: Math.random().toString(36).slice(2, 10),
  name: name.trim() || "برعم صغير",
  avatar,
  stars: 0,
  minutes: 0,
  lessons: {},
  surahs: {},
  stories: {},
  ethics: {},
  pillarsDone: false,
  certificates: [],
  createdAt: Date.now(),
});

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      hydrated: false,
      kids: [],
      activeKidId: null,
      setHydrated: () => set({ hydrated: true }),
      addKid: (name, avatar) => {
        const kid = makeKid(name, avatar);
        set((s) => ({ kids: [...s.kids, kid], activeKidId: kid.id }));
        return kid.id;
      },
      setActiveKid: (id) => set({ activeKidId: id }),
      removeKid: (id) =>
        set((s) => {
          const kids = s.kids.filter((k) => k.id !== id);
          return { kids, activeKidId: s.activeKidId === id ? (kids[0]?.id ?? null) : s.activeKidId };
        }),
      complete: (act) =>
        set((s) => {
          const kid = s.kids.find((k) => k.id === s.activeKidId);
          if (!kid) return s;
          const updated: KidProfile = { ...kid, stars: kid.stars + act.stars, minutes: kid.minutes + act.minutes };
          if (act.kind === "lesson") {
            const prev = kid.lessons[act.id]?.stars ?? 0;
            updated.lessons = { ...kid.lessons, [act.id]: { stars: Math.max(prev, act.stars) } };
            if (prev > 0) updated.stars = kid.stars; // لا نكرر النجوم عند إعادة الدرس
          } else if (act.kind === "surah") {
            updated.surahs = { ...kid.surahs, [Number(act.id)]: true };
          } else if (act.kind === "story") {
            updated.stories = { ...kid.stories, [act.id]: true };
          } else if (act.kind === "ethic") {
            updated.ethics = { ...kid.ethics, [act.id]: true };
          } else if (act.kind === "pillars") {
            updated.pillarsDone = true;
          }
          return { kids: s.kids.map((k) => (k.id === kid.id ? updated : k)) };
        }),
      claimCertificate: (section) =>
        set((s) => ({
          kids: s.kids.map((k) =>
            k.id === s.activeKidId && !k.certificates.includes(section)
              ? { ...k, certificates: [...k.certificates, section] }
              : k
          ),
        })),
      resetKid: (id) =>
        set((s) => ({
          kids: s.kids.map((k) => (k.id === id ? { ...makeKid(k.name, k.avatar), id: k.id, createdAt: k.createdAt } : k)),
        })),
    }),
    {
      name: "baraem-iman-v1",
      storage: createJSONStorage(() => idbStorage),
      onRehydrateStorage: () => (state) => state?.setHydrated(),
    }
  )
);

export const useActiveKid = () => {
  const kids = useAppStore((s) => s.kids);
  const id = useAppStore((s) => s.activeKidId);
  return kids.find((k) => k.id === id) ?? null;
};
