import { useEffect, useRef, useState } from "react";

export type IconName =
  | "arrow"
  | "arrow-left"
  | "arrow-up-right"
  | "bag"
  | "check"
  | "chevron"
  | "close"
  | "eye"
  | "heart"
  | "location"
  | "menu"
  | "minus"
  | "plus"
  | "search"
  | "shield"
  | "star"
  | "trash"
  | "truck"
  | "user";

export function Icon({ name, size = 22, className = "" }: { name: IconName; size?: number; className?: string }) {
  const paths: Record<IconName, React.ReactNode> = {
    arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
    "arrow-left": <><path d="M19 12H5" /><path d="m11 6-6 6 6 6" /></>,
    "arrow-up-right": <><path d="M7 17 17 7" /><path d="M9 7h8v8" /></>,
    bag: <><path d="M5 8h14l-1 12H6L5 8Z" /><path d="M9 9V6a3 3 0 0 1 6 0v3" /></>,
    check: <path d="m5 12 5 5L20 7" />,
    chevron: <path d="m8 10 4 4 4-4" />,
    close: <path d="M18 6 6 18M6 6l12 12" />,
    eye: <><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" /><circle cx="12" cy="12" r="3" /></>,
    heart: <path d="M20.8 4.6a5.4 5.4 0 0 0-7.6 0L12 5.8l-1.2-1.2a5.4 5.4 0 0 0-7.6 7.6l1.2 1.2L12 21l7.6-7.6 1.2-1.2a5.4 5.4 0 0 0 0-7.6Z" />,
    location: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
    minus: <path d="M5 12h14" />,
    plus: <><path d="M12 5v14" /><path d="M5 12h14" /></>,
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    shield: <path d="M12 3 4 7v5c0 5 3.5 8.5 8 10 4.5-1.5 8-5 8-10V7l-8-4Z" />,
    star: <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />,
    trash: <><path d="M3 6h18" /><path d="M8 6V4h8v2" /><path d="m6 6 1 14h10l1-14" /></>,
    truck: <><path d="M1 3h15v13H1z" /><path d="M16 8h4l3 3v5h-7V8z" /><circle cx="5.5" cy="18.5" r="2.5" /><circle cx="18.5" cy="18.5" r="2.5" /></>,
    user: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
  };

  return (
    <svg
      aria-hidden="true"
      fill="none"
      height={size}
      viewBox="0 0 24 24"
      width={size}
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      className={className}
    >
      {paths[name]}
    </svg>
  );
}

export function BrandLogo({ size = 36, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Shop awning with 3 scalloped arches */}
      <path
        d="M27 17h46c4 0 7.5 2.3 9.3 5.8l7.5 14.8c2.2 4.3.7 9.6-3.4 12.1-4.8 3-11 1.4-13.7-3.4-.6-1.1-2.2-1.1-2.8 0-3.2 5.4-10.7 5.4-13.9 0-.6-1.1-2.2-1.1-2.8 0-3.2 5.4-10.7 5.4-13.9 0-.6-1.1-2.2-1.1-2.8 0-2.7 4.8-8.9 6.4-13.7 3.4-4.1-2.5-5.6-7.8-3.4-12.1l7.5-14.8C19.5 19.3 23 17 27 17Z"
        fill="currentColor"
      />
      {/* Rounded U-shaped store body */}
      <path
        d="M20 48v22c0 8.8 7.2 16 16 16h28c8.8 0 16-7.2 16-16V48"
        stroke="currentColor"
        strokeWidth="9.5"
        strokeLinecap="round"
      />
      {/* Friendly smile */}
      <path
        d="M37 64c4 6.2 10 9.2 13 9.2s9-3 13-9.2"
        stroke="currentColor"
        strokeWidth="8.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function CircleArrowButton({
  onClick,
  ariaLabel,
  className = "",
  size = 20,
}: {
  onClick?: () => void;
  ariaLabel: string;
  className?: string;
  size?: number;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      className={`circle-arrow-btn grid place-items-center ${className}`}
    >
      <span className="relative z-10 grid size-6 place-items-center overflow-hidden">
        <span className="circle-arrow-out absolute inset-0 grid place-items-center">
          <Icon name="arrow-up-right" size={size} />
        </span>
        <span className="circle-arrow-in absolute inset-0 grid place-items-center">
          <Icon name="arrow-up-right" size={size} />
        </span>
      </span>
    </button>
  );
}

export function SmartImage({
  src,
  alt,
  className,
  eager = false,
  onReady,
}: {
  src: string;
  alt: string;
  className: string;
  eager?: boolean;
  onReady?: () => void;
}) {
  const [loaded, setLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);
  const done = () => {
    setLoaded(true);
    onReady?.();
  };

  useEffect(() => {
    setLoaded(false);
    if (imgRef.current?.complete) done();
  }, [src]);

  return (
    <>
      {loaded === false && <span className="skeleton absolute inset-0" aria-hidden="true" />}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        className={`${className} transition-[opacity,scale] duration-500 ${loaded ? "opacity-100" : "opacity-0"}`}
        loading={eager ? "eager" : "lazy"}
        onLoad={done}
        onError={done}
      />
    </>
  );
}

export function renderHighlightedMatch(text: string, term: string) {
  const clean = term.trim();
  if (clean.length === 0) return <span className="font-semibold text-[#101828]">{text}</span>;
  const idx = text.toLowerCase().indexOf(clean.toLowerCase());
  if (idx === -1) return <span className="font-medium text-[#667085]">{text}</span>;
  const before = text.slice(0, idx);
  const match = text.slice(idx, idx + clean.length);
  const after = text.slice(idx + clean.length);
  return (
    <>
      <span className="text-[#667085]">{before}</span>
      <span className="font-extrabold text-[#101828]">{match}</span>
      <span className="text-[#667085]">{after}</span>
    </>
  );
}
