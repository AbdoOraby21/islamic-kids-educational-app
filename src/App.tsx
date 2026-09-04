import { lazy, Suspense, useEffect, useState } from "react";
import { Routes, Route, useLocation, Navigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Layout } from "./components/Layout";
import { Loader } from "./components/kit";
import { useAppStore, useActiveKid } from "./store/appStore";
import Onboarding from "./pages/Onboarding";
import { Splash } from "./components/Splash";
import React from "react";

// ─── الصفحات تُحمَّل على دفعات (Lazy) لأداء أسرع ──────────
const Home = lazy(() => import("./pages/Home"));
const PrayerHome = lazy(() => import("./pages/PrayerHome"));
const Wudu = lazy(() => import("./pages/Wudu"));
const Salah = lazy(() => import("./pages/Salah"));
const QuranHome = lazy(() => import("./pages/QuranHome"));
const SurahPage = lazy(() => import("./pages/SurahPage"));
const IslamHome = lazy(() => import("./pages/IslamHome"));
const StoryPage = lazy(() => import("./pages/StoryPage"));
const EthicsPage = lazy(() => import("./pages/EthicsPage"));
const ProgressPage = lazy(() => import("./pages/ProgressPage"));
const Parents = lazy(() => import("./pages/Parents"));

function RequireKid({ children }: { children: React.ReactNode }) {
  const kid = useActiveKid();
  if (!kid) return <Navigate to="/welcome" replace />;
  return <>{children}</>;
}

function AnimatedPage({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 22, scale: 0.99 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -16, scale: 0.99 }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default function App() {
  const hydrated = useAppStore((s) => s.hydrated);
  const [splashDone, setSplashDone] = useState(false);
  const loc = useLocation();

  useEffect(() => {
    // مهلة سقوط آمنة: حتى لو تأخر الترطيب، لا نعلق في البداية
    const t = setTimeout(() => setSplashDone(true), 2600);
    return () => clearTimeout(t);
  }, []);

  const showSplash = !splashDone && loc.pathname !== "/parents";

  return (
    <>
      <AnimatePresence>{showSplash && <Splash onFinish={() => setSplashDone(true)} />}</AnimatePresence>
      {(!hydrated || showSplash) && !hydrated ? null : (
        <Suspense fallback={<Loader />}>
          <AnimatePresence mode="wait" initial={false}>
            <Routes location={loc} key={loc.pathname}>
              <Route path="/welcome" element={<AnimatedPage><Onboarding /></AnimatedPage>} />
              <Route
                element={
                  <RequireKid>
                    <Layout />
                  </RequireKid>
                }
              >
                <Route path="/" element={<AnimatedPage><Home /></AnimatedPage>} />
                <Route path="/prayer" element={<AnimatedPage><PrayerHome /></AnimatedPage>} />
                <Route path="/prayer/wudu" element={<AnimatedPage><Wudu /></AnimatedPage>} />
                <Route path="/prayer/salah" element={<AnimatedPage><Salah /></AnimatedPage>} />
                <Route path="/quran" element={<AnimatedPage><QuranHome /></AnimatedPage>} />
                <Route path="/quran/:id" element={<AnimatedPage><SurahPage /></AnimatedPage>} />
                <Route path="/islam" element={<AnimatedPage><IslamHome /></AnimatedPage>} />
                <Route path="/islam/story/:id" element={<AnimatedPage><StoryPage /></AnimatedPage>} />
                <Route path="/islam/ethics" element={<AnimatedPage><EthicsPage /></AnimatedPage>} />
                <Route path="/progress" element={<AnimatedPage><ProgressPage /></AnimatedPage>} />
                <Route path="/parents" element={<AnimatedPage><Parents /></AnimatedPage>} />
              </Route>
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </AnimatePresence>
        </Suspense>
      )}
    </>
  );
}
