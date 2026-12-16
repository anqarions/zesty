import { useEffect, useRef, useState } from "react";

/** Clean, smooth Add-to-cart micro-interaction: label -> cart glide -> subtle check confirmation */
export function AddToCartButton({
  onClick,
  label = "Add to cart",
  className = "",
  variant = "dark",
}: {
  onClick: () => void;
  label?: string;
  className?: string;
  variant?: "dark" | "blue";
}) {
  const [phase, setPhase] = useState<"idle" | "cart" | "done">("idle");
  const timers = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      timers.current.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  const handleClick = () => {
    onClick();
    timers.current.forEach((t) => window.clearTimeout(t));
    setPhase("cart");
    const t1 = window.setTimeout(() => setPhase("done"), 420);
    const t2 = window.setTimeout(() => setPhase("idle"), 1500);
    timers.current = [t1, t2];
  };

  const baseBg =
    phase === "done"
      ? "bg-[#16a34a] text-white shadow-sm"
      : variant === "dark"
        ? "bg-[#111317] text-white hover:bg-[#1e232b]"
        : "bg-[#074cbb] text-white hover:bg-[#063b90]";

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={label}
      className={`relative flex h-11 items-center justify-center overflow-hidden rounded-xl px-4 text-sm font-bold tracking-tight transition-colors duration-200 ${baseBg} ${className}`}
    >
      <span
        className={`flex items-center gap-1.5 whitespace-nowrap transition-all duration-200 ease-out ${
          phase === "idle" ? "translate-y-0 opacity-100" : "-translate-y-3 opacity-0"
        }`}
      >
        <span className="text-base leading-none font-semibold">+</span>
        <span>{label}</span>
      </span>

      <span
        aria-hidden="true"
        className={`absolute inset-0 grid place-items-center transition-all duration-200 ease-out ${
          phase === "cart" ? "scale-100 opacity-100" : "scale-90 opacity-0 pointer-events-none"
        }`}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <path
            d="M2.5 4h2.8l2.2 9.5h10.2l2.3-7H6.2"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M7.5 13.5h10.2l1.8-6H6.5l1 6Z" fill="currentColor" />
          <circle cx="9.2" cy="18.2" r="1.7" fill="currentColor" />
          <circle cx="16.5" cy="18.2" r="1.7" fill="currentColor" />
        </svg>
      </span>

      <span
        aria-hidden="true"
        className={`absolute inset-0 flex items-center justify-center gap-1.5 transition-all duration-200 ease-out ${
          phase === "done" ? "scale-100 opacity-100" : "scale-95 opacity-0 pointer-events-none"
        }`}
      >
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none">
          <path
            d="M5 12.5 9.5 17 19 7.5"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span className="text-xs font-black uppercase tracking-wider">Added</span>
      </span>
    </button>
  );
}

/** Green circular checkmark draw-in badge */
export function SuccessCheckBadge({ size = 68 }: { size?: number }) {
  return (
    <div
      className="animate-check-circle mx-auto grid place-items-center rounded-full bg-[#16a34a] text-white shadow-[0_10px_24px_rgba(22,163,74,0.28)]"
      style={{ width: size, height: size }}
    >
      <svg width={size * 0.5} height={size * 0.5} viewBox="0 0 24 24" fill="none">
        <path
          d="M5 12.5 9.5 17 19 7.5"
          stroke="currentColor"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="animate-check-path"
        />
      </svg>
    </div>
  );
}

/** Clean pill CTA with smooth sliding arrow */
export function PillExpandButton({
  label,
  onClick,
  className = "",
}: {
  label: string;
  onClick: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`group inline-flex h-11 items-center gap-2.5 rounded-full bg-[#101828] px-4 text-xs font-black uppercase tracking-wider text-white transition-colors duration-200 hover:bg-[#074cbb] sm:text-[13px] ${className}`}
    >
      <span>{label}</span>
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="transition-transform duration-200 group-hover:translate-x-1"
      >
        <path d="M5 12h14" />
        <path d="m13 6 6 6-6 6" />
      </svg>
    </button>
  );
}
