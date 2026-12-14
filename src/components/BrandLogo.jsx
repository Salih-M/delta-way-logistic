import { Link } from "react-router-dom";

function BrandLogo({ variant = "light" }) {
  const isDark = variant === "dark";

  return (
    <Link
      to="/"
      aria-label="Delta Way Logistics"
      className="inline-flex shrink-0 items-center gap-2.5"
    >
      <svg viewBox="0 0 40 40" className="h-9 w-9" aria-hidden="true">
        <path
          d="M20 2 L39 36 H29 L20 19 L11 36 H1 Z"
          className={isDark ? "fill-white" : "fill-primary"}
        />

        <path d="M20 24 L27 36 H13 Z" className="fill-accent" />
      </svg>

      <div className="flex flex-col">
        <span
          className={`font-heading text-lg font-extrabold leading-none tracking-tight ${
            isDark ? "text-white" : "text-primary"
          }`}
        >
          DELTA WAY
        </span>

        <span
          className={`mt-1 text-[9px] font-semibold tracking-[0.3em] ${
            isDark ? "text-white/60" : "text-muted"
          }`}
        >
          LOGISTICS
        </span>
      </div>
    </Link>
  );
}

export default BrandLogo;
