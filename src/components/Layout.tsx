import { NavLink, Outlet, Link, useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useEffect } from "react";
import { PageDecor } from "./Decor";
import { Mascot } from "./Characters";
import { Icon } from "./Icon";
import { StarsPill } from "./kit";
import { useActiveKid } from "../store/appStore";
import { sfx } from "../hooks/useAudio";
import { DevCredit } from "./DevCredit";

const NAV = [
  { to: "/", label: "بيتي", icon: "Home", color: "#f59e0b" },
  { to: "/prayer", label: "صلاتي", icon: "Moon", color: "#a78bfa" },
  { to: "/quran", label: "قرآني", icon: "BookOpen", color: "#0ea5a3" },
  { to: "/islam", label: "ديني", icon: "HeartHandshake", color: "#fb7185" },
  { to: "/progress", label: "إنجازي", icon: "Trophy", color: "#34d399" },
];

export function Layout() {
  const kid = useActiveKid();
  const loc = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [loc.pathname]);

  if (!kid) return null;

  return (
    <div className="relative min-h-dvh pb-32">
      <PageDecor />

      {/* الشريط العلوي */}
      <header className="sticky top-0 z-40 px-4 pt-3">
        <div className="mx-auto max-w-5xl flex items-center gap-3 rounded-full bg-white/85 backdrop-blur-md border-b-4 border-teal-100 px-4 py-2 shadow-soft">
          <Link to="/progress" onClick={() => sfx.tap()} className="flex items-center gap-2.5 group">
            <span className="grid place-items-center size-11 overflow-hidden rounded-full bg-gradient-to-br from-teal-100 to-sky-100 border-2 border-white shadow group-active:scale-90 transition-transform">
              <Mascot who={kid.avatar} pose="happy" size={44} />
            </span>
            <span className="font-extrabold text-teal-900 leading-none">
              <span className="block text-[11px] text-teal-500 font-bold">أهلًا يا بطل</span>
              {kid.name}
            </span>
          </Link>
          <div className="ms-auto flex items-center gap-2">
            <StarsPill count={kid.stars} />
            <button
              onClick={() => {
                sfx.tap();
                navigate("/parents");
              }}
              aria-label="بوابة الأهل"
              className="grid place-items-center size-10 rounded-full bg-slate-100 border-2 border-slate-200 text-slate-500 hover:bg-slate-200 active:scale-90 transition"
            >
              <Icon name="Lock" size={17} />
            </button>
          </div>
        </div>
      </header>

      {/* المحتوى */}
      <main className="relative z-10 mx-auto max-w-5xl px-4 pt-5">
        <Outlet />
      </main>

      <footer className="relative z-10 mx-auto max-w-5xl px-4 pt-10 pb-4 text-center">
        <p className="text-xs font-bold text-slate-500">© {new Date().getFullYear()} براعم الإيمان</p>
        <DevCredit className="mt-8" />
      </footer>

      {/* شريط تنقل سفلي للأطفال */}
      <nav className="fixed bottom-0 inset-x-0 z-40 px-3 pb-3">
        <div className="mx-auto max-w-md rounded-[2rem] bg-white/90 backdrop-blur-md border-b-8 border-slate-200 shadow-soft px-2 py-2 flex items-center justify-between">
          {NAV.map((item) => {
            const active = item.to === "/" ? loc.pathname === "/" : loc.pathname.startsWith(item.to);
            return (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => sfx.tap()}
                className="relative flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-2xl"
              >
                {active && (
                  <motion.span
                    layoutId="nav-bubble"
                    className="absolute inset-0 rounded-2xl"
                    style={{ background: `${item.color}22`, border: `2px solid ${item.color}` }}
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <motion.span animate={active ? { y: -2, scale: 1.15 } : { y: 0, scale: 1 }} className="relative">
                  <Icon name={item.icon} size={24} style={{ color: active ? item.color : "#94a3b8" }} />
                </motion.span>
                <span className="relative text-[11px] font-extrabold" style={{ color: active ? item.color : "#94a3b8" }}>
                  {item.label}
                </span>
              </NavLink>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
