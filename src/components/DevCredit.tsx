const PORTFOLIO_URL = "https://abdo-oraby.myftp.org";
const PORTFOLIO_LABEL = "abdo-oraby.myftp.org";

/** Developer signature. English only, always LTR, script typeface. */
export function DevCredit({ className = "" }: { className?: string }) {
  return (
    <div
      dir="ltr"
      className={`flex flex-col items-center gap-1 text-center ${className}`}
      style={{ direction: "ltr", color: "var(--color-slate-500)" }}
    >
      <span
        style={{
          fontFamily: '"Inter", sans-serif',
          fontSize: 10.5,
          letterSpacing: "0.32em",
          textTransform: "uppercase",
          fontWeight: 500,
        }}
      >
        Designed &amp; Developed by
      </span>
      <a
        href={PORTFOLIO_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Abdelrahman Oraby — portfolio"
        className="group inline-flex flex-col items-center"
        style={{ color: "inherit", textDecoration: "none" }}
      >
        <span
          className="text-[32px] sm:text-[38px]"
          style={{
            fontFamily: '"Great Vibes", "Playfair Display", cursive',
            lineHeight: 1.1,
            background: "linear-gradient(90deg, var(--color-sea) 0%, #5eead4 100%)",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            WebkitTextFillColor: "transparent",
            paddingInline: 6,
          }}
        >
          Abdelrahman Oraby
        </span>
        <span
          className="transition-opacity group-hover:opacity-70"
          style={{
            fontFamily: '"Playfair Display", serif',
            fontStyle: "italic",
            fontSize: 13,
            letterSpacing: "0.04em",
            borderBottom: "1px solid var(--color-sea)",
            paddingBottom: 1,
          }}
        >
          {PORTFOLIO_LABEL}
        </span>
      </a>
    </div>
  );
}
