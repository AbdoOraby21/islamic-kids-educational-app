import { motion, AnimatePresence } from "framer-motion";
import { Icon } from "./Icon";
import { ChunkyButton, shade } from "./kit";
import { useAppStore } from "../store/appStore";

// ─── شهادة تخرّج قابلة للطباعة ────────────────────────────
export function CertificateModal({
  open,
  onClose,
  kidName,
  title,
  subtitle,
  icon,
  color,
  sectionId,
}: {
  open: boolean;
  onClose: () => void;
  kidName: string;
  title: string;
  subtitle: string;
  icon: string;
  color: string;
  sectionId: string;
}) {
  const claim = useAppStore((s) => s.claimCertificate);
  const date = new Intl.DateTimeFormat("ar", { dateStyle: "long" }).format(new Date());

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[70] grid place-items-center bg-teal-950/60 backdrop-blur-sm p-4 overflow-y-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            initial={{ scale: 0.7, y: 60, rotate: -2 }}
            animate={{ scale: 1, y: 0, rotate: 0 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ type: "spring", stiffness: 160, damping: 17 }}
            className="w-full max-w-lg"
          >
            <div
              id="cert-print"
              className="relative overflow-hidden rounded-[2rem] bg-white p-6 md:p-8 border-8"
              style={{ borderColor: color, backgroundImage: "radial-gradient(circle at 15% 20%, #fff7dd55, transparent 40%), radial-gradient(circle at 90% 85%, #d3f5ef55, transparent 40%)" }}
            >
              {/* زخارف الأركان */}
              {[
                "top-3 right-3",
                "top-3 left-3 -scale-x-100",
                "bottom-3 right-3 -scale-y-100",
                "bottom-3 left-3 -scale-x-100 -scale-y-100",
              ].map((pos, i) => (
                <svg key={i} viewBox="0 0 60 60" className={`absolute ${pos} w-12 opacity-60`} aria-hidden>
                  <path d="M55 5 Q 30 5 20 18 Q 12 28 5 30" stroke={color} strokeWidth={3} fill="none" strokeLinecap="round" />
                  <circle cx={50} cy={14} r={3} fill={color} />
                  <circle cx={38} cy={8} r={2.4} fill={color} />
                  <path d="M30 24 l1.6 3.4 3.7 0.5 -2.7 2.6 0.7 3.7 -3.3 -1.8 -3.3 1.8 0.7 -3.7 -2.7 -2.6 3.7 -0.5 z" fill={shade(color, 18)} />
                </svg>
              ))}

              <div className="relative text-center pt-4">
                <div className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-extrabold text-white" style={{ background: color }}>
                  <Icon name="Award" size={16} />
                  براعم الإيمان
                </div>

                <motion.div
                  initial={{ scale: 0, rotate: -30 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: 0.25, type: "spring", stiffness: 200 }}
                  className="mx-auto mt-5 grid place-items-center size-24 rounded-full border-4 border-dashed"
                  style={{ borderColor: color, background: `${color}18` }}
                >
                  <Icon name={icon} size={48} style={{ color }} />
                </motion.div>

                <h2 className="mt-4 text-3xl md:text-4xl font-extrabold" style={{ color: shade(color, -15) }}>
                  {title}
                </h2>
                <p className="mt-1 font-bold text-slate-500">{subtitle}</p>

                <div className="mt-5">
                  <p className="text-sm font-bold text-slate-400">تُشهد أسرة براعم الإيمان بأن البطل/ة</p>
                  <motion.p
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="mt-1 text-4xl font-extrabold"
                    style={{ color: shade(color, -20) }}
                  >
                    {kidName}
                  </motion.p>
                  <div className="mx-auto mt-1 h-1 w-40 rounded-full" style={{ background: `${color}44` }} />
                  <p className="mt-3 font-bold text-slate-500 leading-relaxed text-sm px-4">
                    قد أتمّ هذا القسم بنجاح واجتهاد مبهر، ونرجو له دوام التوفيق ونور القرآن والإيمان.
                  </p>
                </div>

                <div className="mt-5 flex items-end justify-between px-4 text-sm font-bold text-slate-400">
                  <div className="text-center">
                    <p style={{ color: shade(color, -10) }}>فريق براعم الإيمان</p>
                    <p className="text-xs">التوقيع</p>
                  </div>
                  <div className="text-center">
                    <p>{date}</p>
                    <p className="text-xs">التاريخ</p>
                  </div>
                </div>

                <div className="mt-4 flex justify-center gap-1.5">
                  {[0, 1, 2].map((i) => (
                    <Icon key={i} name="Star" size={20} className="fill-amber-400 text-amber-500" />
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-4 flex justify-center gap-3">
              <ChunkyButton
                color="amber"
                onClick={() => {
                  claim(sectionId);
                  window.print();
                }}
              >
                <Icon name="Printer" size={20} />
                اطبع الشهادة
              </ChunkyButton>
              <ChunkyButton
                color="white"
                onClick={() => {
                  claim(sectionId);
                  onClose();
                }}
              >
                <Icon name="Check" size={20} />
                أحسنت!
              </ChunkyButton>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
