import { useEffect, useRef, useState } from "react";

/** Video 1 + Video 2: "+ Add to cart" -> inner concentric ripple & text lift -> solid cart icon -> green circle check */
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
  const [ripple, setRipple] = useState<{ x: number; y: number; id: number } | null>(null);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      timers.current.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX ? e.clientX - rect.left : rect.width / 2;
    const y = e.clientY ? e.clientY - rect.top : rect.height / 2;
    setRipple({ x, y, id: Date.now() });

    onClick();
    timers.current.forEach((t) => window.clearTimeout(t));
    setPhase("cart");
    const t1 = window.setTimeout(() => setPhase("done"), 640);
    const t2 = window.setTimeout(() => {
      setPhase("idle");
      setRipple(null);
    }, 1700);
    timers.current = [t1, t2];
  };

  const baseBg =
    phase === "done"
      ? "bg-[#5ea818] text-white shadow-[0_10px_24px_rgba(94,168,24,0.34)]"
      : variant === "dark"
        ? "bg-[#111317] text-white shadow-[0_8px_20px_rgba(16,24,40,0.22)] hover:bg-[#1e232b]"
        : "bg-[#074cbb] text-white shadow-[0_8px_20px_rgba(7,76,187,0.24)] hover:bg-[#063b90]";

  return (
    <button
      type="button"
      data-no-ripple
      onClick={handleClick}
      aria-label={label}
      className={`relative flex h-11 items-center justify-center overflow-hidden rounded-xl px-4 text-sm font-bold tracking-tight transition-colors duration-250 ${baseBg} ${className}`}
    >
      {ripple && (
        <span
          key={ripple.id}
          aria-hidden="true"
          className="pointer-events-none absolute rounded-full border-2 border-white/45 bg-white/15"
          style={{
            left: ripple.x,
            top: ripple.y,
            width: 12,
            height: 12,
            transform: "translate(-50%, -50%) scale(0)",
            animation: "ripple-ring-expand 520ms cubic-bezier(0.16, 1, 0.3, 1) forwards",
          }}
        />
      )}

      <span
        className={`flex items-center gap-1.5 whitespace-nowrap transition-all duration-250 ease-out ${
          phase === "idle" ? "translate-y-0 opacity-100" : "-translate-y-7 opacity-0"
        }`}
      >
        <span className="text-base leading-none font-semibold">+</span>
        <span>{label}</span>
      </span>

      {phase === "cart" && (
        <span className="animate-cart-in absolute inset-0 grid place-items-center" aria-hidden="true">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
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
      )}

      {phase === "done" && (
        <span className="animate-check-circle absolute inset-0 flex items-center justify-center gap-1.5" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path
              d="M5 12.5 9.5 17 19 7.5"
              stroke="currentColor"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="animate-check-path"
            />
          </svg>
          <span className="text-xs font-black uppercase tracking-wider">Added</span>
        </span>
      )}
    </button>
  );
}

/** Video 2: Green circular checkmark draw-in badge */
export function SuccessCheckBadge({ size = 68 }: { size?: number }) {
  return (
    <div
      className="animate-check-circle mx-auto grid place-items-center rounded-full bg-[#6cb227] text-white shadow-[0_12px_30px_rgba(108,178,39,0.32)]"
      style={{ width: size, height: size }}
    >
      <svg width={size * 0.52} height={size * 0.52} viewBox="0 0 24 24" fill="none">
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

/** Video 3: Dark circular chevron that expands into a full pill with arrow */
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
      className={`pill-expand-btn group text-xs sm:text-[13px] ${className}`}
    >
      <span className="pill-expand-icon relative" aria-hidden="true">
        <svg
          width="17"
          height="17"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="transition-all duration-250 group-hover:scale-75 group-hover:opacity-0 group-active:scale-75 group-active:opacity-0"
        >
          <path d="m9 6 6 6-6 6" />
        </svg>
        <svg
          width="17"
          height="17"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="absolute scale-75 opacity-0 transition-all duration-250 group-hover:scale-100 group-hover:opacity-100 group-active:scale-100 group-active:opacity-100"
        >
          <path d="M5 12h14" />
          <path d="m13 6 6 6-6 6" />
        </svg>
      </span>
      <span className="relative z-10 pr-1">{label}</span>
    </button>
  );
}
