import { useEffect, useRef, useState, type ReactNode } from "react";

/** Tactile click ripple drawn on <body> so React nodes stay untouched. */
export function useRipple() {
  useEffect(() => {
    const onDown = (e: PointerEvent) => {
      if (e.button !== 0 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const el = (e.target as Element).closest<HTMLElement>(
        'button:not(.category-card, [class*="border-b"], [data-no-ripple])',
      );
      if (!el) return;
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      const size = 2 * Math.hypot(Math.max(x, r.width - x), Math.max(y, r.height - y));

      const clip = document.createElement("span");
      clip.className = "ripple-clip";
      Object.assign(clip.style, {
        left: `${r.left}px`,
        top: `${r.top}px`,
        width: `${r.width}px`,
        height: `${r.height}px`,
        borderRadius: getComputedStyle(el).borderRadius,
        color: getComputedStyle(el).color,
      });

      const dot = document.createElement("span");
      Object.assign(dot.style, {
        left: `${x - size / 2}px`,
        top: `${y - size / 2}px`,
        width: `${size}px`,
        height: `${size}px`,
      });
      clip.append(dot);
      document.body.append(clip);
      dot.animate(
        [
          { transform: "scale(0)", opacity: 0.28 },
          { transform: "scale(1)", opacity: 0 },
        ],
        { duration: 540, easing: "cubic-bezier(0.16, 1, 0.3, 1)" },
      ).onfinish = () => clip.remove();
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, []);
}

/** Smooth scroll progress (0..1) via requestAnimationFrame. */
export function useScrollProgress() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);
  return progress;
}

/** True while scrolling down, false again on the first scroll up. */
export function useHideOnScroll(offset = 140) {
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 8) return;
      setHidden(y > last && y > offset);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [offset]);
  return hidden;
}

/** Skeleton stays until the image is ready AND the card has been on screen for `min` ms. */
export function useSkeleton<T extends Element>(loaded: boolean, min = 360) {
  const ref = useRef<T>(null);
  const [waited, setWaited] = useState(false);
  useEffect(() => {
    let timer = 0;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      timer = window.setTimeout(() => setWaited(true), min);
    });
    if (ref.current) io.observe(ref.current);
    return () => {
      io.disconnect();
      window.clearTimeout(timer);
    };
  }, [min]);
  return [ref, !(loaded && waited)] as const;
}

/** Desktop pointer spotlight + subtle magnetic tilt handlers. */
export function usePointerSpotlight() {
  const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    el.style.setProperty("--mx", `${x.toFixed(1)}%`);
    el.style.setProperty("--my", `${y.toFixed(1)}%`);
  };
  return { onPointerMove };
}

/** Category row with a sliding spring pill indicator. */
export function NavRow({
  open,
  hidden,
  activeFilter,
  onSelect,
  icon,
}: {
  open: boolean;
  hidden: boolean;
  activeFilter?: string;
  onSelect: (item: string) => void;
  icon: ReactNode;
}) {
  const [pill, setPill] = useState({ x: 0, y: 0, w: 0, h: 0, on: false });

  const move = (el: HTMLElement) =>
    setPill({ x: el.offsetLeft, y: el.offsetTop, w: el.offsetWidth, h: el.offsetHeight, on: true });
  const clear = () => setPill((p) => ({ ...p, on: false }));

  const items = [
    "Shop all",
    "Electronics & Technology",
    "Grocery & Essentials",
    "Fashion & Apparel",
    "Furniture & Home",
    "Beauty & Personal Care",
    "Sports & Outdoors",
    "Deals",
  ];

  return (
    <nav
      className={`nav-row grid border-b border-[#d0d5dd] bg-white lg:visible lg:grid-rows-[1fr] ${
        open ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]"
      } ${hidden && !open ? "nav-row-hidden" : "pointer-events-auto"}`}
    >
      <div className="min-h-0 overflow-hidden">
        <div
          onMouseLeave={clear}
          onBlur={clear}
          className="relative flex w-full flex-col items-start gap-1 px-3 py-3 text-sm font-bold text-[#082d70] sm:px-5 lg:h-14 lg:flex-row lg:items-center lg:gap-1.5 lg:overflow-x-auto lg:px-6 lg:py-0 no-scrollbar"
        >
          <span
            aria-hidden="true"
            className="nav-pill"
            style={{
              transform: `translate3d(${pill.x}px, ${pill.y}px, 0)`,
              width: pill.w,
              height: pill.h,
              opacity: pill.on ? 1 : 0,
            }}
          />
          {items.map((item, i) => {
            const isActive =
              (item === "Shop all" && !activeFilter) ||
              (activeFilter && activeFilter.toLowerCase() === item.toLowerCase());
            return (
              <button
                key={item}
                type="button"
                onClick={() => onSelect(item)}
                onMouseEnter={(e) => move(e.currentTarget)}
                onFocus={(e) => move(e.currentTarget)}
                style={{ transitionDelay: open ? `${i * 25}ms` : "0ms" }}
                className={`nav-item flex shrink-0 items-center gap-2 rounded-full px-3 py-2 whitespace-nowrap ${
                  open ? "" : "nav-item-closed"
                } ${isActive ? "bg-[#e8f1fe] text-[#074cbb]" : ""} ${i === items.length - 1 ? "lg:ml-auto" : ""}`}
              >
                {i === 0 && icon}
                {item}
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
