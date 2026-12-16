import { useEffect, useState } from "react";
import { getProductById, type Product } from "../data/catalog";
import { PillExpandButton } from "./AnimatedControls";
import { Icon, SmartImage } from "./Icons";

interface StorySlide {
  badge: string;
  title: string;
  tip: string;
  image: string;
  productId: string;
}

interface Story {
  id: string;
  title: string;
  duration: string;
  cover: string;
  slides: StorySlide[];
}

const stories: Story[] = [
  {
    id: "desk-reset",
    title: "5-Min Desk Reset",
    duration: "3 slides",
    cover: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=500&q=80",
    slides: [
      {
        badge: "Workspace tip · 01",
        title: "Raise your screen to eye level",
        tip: "Elevating your laptop by 6 inches relieves neck tension and opens desk space underneath for notebooks and cables.",
        image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=1000&q=85",
        productId: "aero-usb-c-hub",
      },
      {
        badge: "Workspace tip · 02",
        title: "Use warm indirect lighting",
        tip: "A 2700K matte desk lamp next to your monitor cuts screen glare during evening sessions.",
        image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1000&q=85",
        productId: "noma-table-lamp",
      },
      {
        badge: "Workspace tip · 03",
        title: "Keep paper nearby for deep focus",
        tip: "Jotting daily priorities in a lay-flat notebook keeps browser tabs from stealing your attention.",
        image: "https://images.unsplash.com/photo-1456735190827-d1262f71b8a3?auto=format&fit=crop&w=1000&q=85",
        productId: "atelier-notebook-bundle",
      },
    ],
  },
  {
    id: "morning-ritual",
    title: "Morning Kitchen",
    duration: "3 slides",
    cover: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=500&q=80",
    slides: [
      {
        badge: "Kitchen edit · 01",
        title: "Clear the counter to two zones",
        tip: "Keep only daily coffee prep and fresh produce visible—everything else lives neatly in stackable bins.",
        image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85",
        productId: "artisan-sourdough-bundle",
      },
      {
        badge: "Kitchen edit · 02",
        title: "Cookware that stacks quietly",
        tip: "Three versatile pieces—fry pan, saucepan, Dutch oven—cover 95% of weekday meals.",
        image: "https://images.unsplash.com/photo-1584990347449-a4b2d0396d85?auto=format&fit=crop&w=1000&q=85",
        productId: "cove-cookware-set",
      },
      {
        badge: "Kitchen edit · 03",
        title: "Bring color to the table",
        tip: "Fresh seasonal produce in an open ceramic bowl doubles as living kitchen decor.",
        image: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1000&q=85",
        productId: "harvest-produce-box",
      },
    ],
  },
  {
    id: "cozy-corner",
    title: "Cozy Corner",
    duration: "2 slides",
    cover: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=500&q=80",
    slides: [
      {
        badge: "Living room · 01",
        title: "Anchor a corner with curves",
        tip: "A curved lounge chair angled 15 degrees toward a window turns dead floor space into your favorite spot.",
        image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=1000&q=85",
        productId: "luna-lounge-chair",
      },
      {
        badge: "Living room · 02",
        title: "Pair with a low-profile side tray",
        tip: "Keep your book, mug, and glasses within arm's reach without crowding walkways.",
        image: "https://images.unsplash.com/photo-1532372320572-cda25653a694?auto=format&fit=crop&w=1000&q=85",
        productId: "arc-side-table",
      },
    ],
  },
  {
    id: "pack-light",
    title: "Pack Light",
    duration: "2 slides",
    cover: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=500&q=80",
    slides: [
      {
        badge: "Travel guide · 01",
        title: "The 3-color capsule trick",
        tip: "Stick to navy, cream, and one bright accent so every outfit mixes effortlessly in a single carry-on.",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1000&q=85",
        productId: "nomad-carry-on-spinner",
      },
      {
        badge: "Travel guide · 02",
        title: "One bag from commute to weekend",
        tip: "A structured waxed-canvas tote slides over spinner handles and keeps laptops cushioned.",
        image: "https://images.unsplash.com/photo-1483985988635-76728e1935b8?auto=format&fit=crop&w=1000&q=85",
        productId: "meridian-weekender-tote",
      },
    ],
  },
  {
    id: "glow-routine",
    title: "Daily Glow",
    duration: "2 slides",
    cover: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=500&q=80",
    slides: [
      {
        badge: "Care ritual · 01",
        title: "Simplify to two morning steps",
        tip: "Antioxidant Vitamin C plus a lightweight barrier moisturizer is all most mornings need.",
        image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=1000&q=85",
        productId: "sola-botanical-serum",
      },
      {
        badge: "Care ritual · 02",
        title: "Soundtrack your wind-down",
        tip: "Soft acoustic audio sets an unhurried evening pace without staring at another screen.",
        image: "https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=1000&q=85",
        productId: "pulse-desk-speaker",
      },
    ],
  },
];

export function ZestyStoriesSection({
  onOpenProduct,
}: {
  onOpenProduct: (product: Product) => void;
}) {
  const [activeStory, setActiveStory] = useState<Story | null>(null);
  const [slideIdx, setSlideIdx] = useState(0);
  const [seenIds, setSeenIds] = useState<string[]>([]);

  useEffect(() => {
    if (!activeStory) return;
    const timer = window.setTimeout(() => {
      if (slideIdx + 1 < activeStory.slides.length) {
        setSlideIdx((i) => i + 1);
      } else {
        const currentIndex = stories.findIndex((s) => s.id === activeStory.id);
        const next = stories[currentIndex + 1];
        if (next) {
          setActiveStory(next);
          setSlideIdx(0);
          setSeenIds((prev) => (prev.includes(next.id) ? prev : [...prev, next.id]));
        } else {
          setActiveStory(null);
        }
      }
    }, 5500);
    return () => window.clearTimeout(timer);
  }, [activeStory, slideIdx]);

  useEffect(() => {
    if (!activeStory) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveStory(null);
      if (e.key === "ArrowRight") {
        if (slideIdx + 1 < activeStory.slides.length) setSlideIdx((i) => i + 1);
        else setActiveStory(null);
      }
      if (e.key === "ArrowLeft" && slideIdx > 0) setSlideIdx((i) => i - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeStory, slideIdx]);

  const openStory = (story: Story) => {
    setActiveStory(story);
    setSlideIdx(0);
    setSeenIds((prev) => (prev.includes(story.id) ? prev : [...prev, story.id]));
  };

  const slide = activeStory?.slides[slideIdx];
  const linkedProduct = slide ? getProductById(slide.productId) : undefined;

  return (
    <section className="mx-auto max-w-[1440px] px-4 pt-8 pb-4 sm:px-6 lg:px-8">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <p className="text-[11px] font-black uppercase tracking-[0.14em] text-[#0067e8]">Tap to explore</p>
          <h2 className="text-xl font-black tracking-[-0.03em] text-[#082d70] sm:text-2xl">Zesty Lookbook Stories</h2>
        </div>
        <span className="rounded-full bg-[#e8f1fe] px-3 py-1 text-xs font-extrabold text-[#074cbb]">
          {seenIds.length}/{stories.length} viewed
        </span>
      </div>

      <div className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2">
        {stories.map((story) => {
          const seen = seenIds.includes(story.id);
          return (
            <button
              key={story.id}
              type="button"
              onClick={() => openStory(story)}
              className="group flex shrink-0 snap-start flex-col items-center gap-2 text-center"
            >
              <span
                className={`grid size-[82px] place-items-center rounded-full p-[3px] transition-transform duration-300 group-hover:scale-105 sm:size-[90px] ${
                  seen ? "bg-[#d0d5dd]" : "bg-gradient-to-tr from-[#074cbb] via-[#0067e8] to-[#ffd800]"
                }`}
              >
                <span className="block size-full overflow-hidden rounded-full border-2 border-white bg-[#eef2f6]">
                  <img src={story.cover} alt={story.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
                </span>
              </span>
              <span className="max-w-[92px] truncate text-xs font-extrabold text-[#101828]">{story.title}</span>
              <span className="-mt-1.5 text-[10px] font-semibold text-[#667085]">{story.duration}</span>
            </button>
          );
        })}
      </div>

      {activeStory && slide && (
        <div
          className="animate-backdrop-in fixed inset-0 z-50 flex items-center justify-center bg-[#061838]/85 p-3 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={activeStory.title}
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setActiveStory(null);
          }}
        >
          <div className="animate-modal-in relative flex h-[86vh] max-h-[720px] w-full max-w-md flex-col overflow-hidden rounded-[26px] bg-[#081631] text-white shadow-2xl">
            <img src={slide.image} alt={slide.title} className="absolute inset-0 h-full w-full object-cover opacity-80" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#061229] via-[#061229]/25 to-[#061229]/75" />

            {/* Top progress bars */}
            <div className="relative z-20 flex gap-1.5 px-4 pt-4">
              {activeStory.slides.map((s, i) => (
                <div key={s.title} className="h-1 flex-1 overflow-hidden rounded-full bg-white/30">
                  {i < slideIdx && <div className="h-full w-full bg-[#ffd800]" />}
                  {i === slideIdx && (
                    <div key={`${activeStory.id}-${slideIdx}`} className="story-bar-fill h-full w-full bg-[#ffd800]" />
                  )}
                </div>
              ))}
            </div>

            <div className="relative z-20 flex items-center justify-between px-4 pt-3">
              <div className="flex items-center gap-2">
                <span className="grid size-7 place-items-center rounded-full bg-[#ffd800] text-xs font-black text-[#074cbb]">Z</span>
                <span className="text-xs font-black tracking-wide">{activeStory.title}</span>
              </div>
              <button
                type="button"
                onClick={() => setActiveStory(null)}
                aria-label="Close story"
                className="grid size-8 place-items-center rounded-full bg-black/40 text-white hover:bg-black/60"
              >
                <Icon name="close" size={17} />
              </button>
            </div>

            {/* Tap navigation zones */}
            <div className="relative z-10 flex flex-1">
              <button
                type="button"
                aria-label="Previous slide"
                onClick={() => (slideIdx > 0 ? setSlideIdx((i) => i - 1) : null)}
                className="h-full w-1/3 bg-transparent"
              />
              <button
                type="button"
                aria-label="Next slide"
                onClick={() => {
                  if (slideIdx + 1 < activeStory.slides.length) setSlideIdx((i) => i + 1);
                  else setActiveStory(null);
                }}
                className="h-full w-2/3 bg-transparent"
              />
            </div>

            <div className="relative z-20 p-5">
              <span className="inline-block rounded-full bg-[#ffd800] px-3 py-1 text-[10px] font-black uppercase tracking-wider text-[#082d70]">
                {slide.badge}
              </span>
              <h3 className="mt-2.5 text-2xl font-black leading-tight tracking-tight">{slide.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/90">{slide.tip}</p>

              {linkedProduct && (
                <button
                  type="button"
                  onClick={() => {
                    setActiveStory(null);
                    onOpenProduct(linkedProduct);
                  }}
                  className="mt-4 flex w-full items-center gap-3 rounded-2xl bg-white/95 p-2.5 text-left text-[#101828] shadow-xl backdrop-blur-xs hover:bg-white"
                >
                  <img src={linkedProduct.image} alt="" className="size-12 shrink-0 rounded-xl object-cover" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-black">{linkedProduct.name}</p>
                    <p className="text-[11px] font-bold text-[#074cbb]">${linkedProduct.price} · Tap to inspect</p>
                  </div>
                  <Icon name="arrow" size={16} className="mr-1 text-[#074cbb]" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

interface RoomMood {
  id: string;
  label: string;
  vibe: string;
  image: string;
  palette: { name: string; hex: string }[];
  hotspots: { x: string; y: string; productId: string; note: string }[];
}

const roomMoods: RoomMood[] = [
  {
    id: "living",
    label: "Living Refresh",
    vibe: "Playful cobalt meets warm oak and sunlight.",
    image: "/assets/home-hero.png",
    palette: [
      { name: "Zesty Blue", hex: "#074CBB" },
      { name: "Sunburst", hex: "#FFD800" },
      { name: "Warm Chalk", hex: "#F8FAFC" },
    ],
    hotspots: [
      { x: "26%", y: "58%", productId: "luna-lounge-chair", note: "Curved seating corner" },
      { x: "52%", y: "66%", productId: "arc-side-table", note: "Compact tray table" },
      { x: "72%", y: "44%", productId: "noma-table-lamp", note: "2700K warm ambient glow" },
    ],
  },
  {
    id: "kitchen",
    label: "Morning Kitchen",
    vibe: "Clean prep zones, ceramic pans, and fresh bakes.",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=90",
    palette: [
      { name: "Slate Mist", hex: "#475467" },
      { name: "Birch Wood", hex: "#D6B792" },
      { name: "Espresso", hex: "#101828" },
    ],
    hotspots: [
      { x: "34%", y: "54%", productId: "cove-cookware-set", note: "Non-stick ceramic set" },
      { x: "64%", y: "52%", productId: "artisan-sourdough-bundle", note: "Morning bakery bundle" },
      { x: "50%", y: "36%", productId: "harvest-produce-box", note: "Daily organic harvest" },
    ],
  },
  {
    id: "studio",
    label: "Creative Studio",
    vibe: "Tactile acoustic comfort and clutter-free focus.",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1400&q=90",
    palette: [
      { name: "Deep Navy", hex: "#082D70" },
      { name: "Soft Sage", hex: "#6CB227" },
      { name: "Paper Cream", hex: "#F3F6FA" },
    ],
    hotspots: [
      { x: "38%", y: "60%", productId: "pulse-desk-speaker", note: "Rich acoustic audio" },
      { x: "66%", y: "56%", productId: "aero-usb-c-hub", note: "Ergonomic aluminum riser" },
      { x: "52%", y: "42%", productId: "atelier-notebook-bundle", note: "Lay-flat 120gsm paper" },
    ],
  },
];

export function InteractiveRoomExplorer({
  onQuickView,
  onOpenPage,
}: {
  onQuickView: (product: Product) => void;
  onOpenPage: (product: Product) => void;
}) {
  const [moodIdx, setMoodIdx] = useState(0);
  const [activeSpot, setActiveSpot] = useState(0);
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const mood = roomMoods[moodIdx];
  const spot = mood.hotspots[activeSpot] ?? mood.hotspots[0];
  const spotProduct = getProductById(spot.productId);

  const copyColor = (hex: string) => {
    navigator.clipboard?.writeText(hex).catch(() => {});
    setCopiedHex(hex);
    window.setTimeout(() => setCopiedHex(null), 1600);
  };

  return (
    <section className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="reveal reveal-up rounded-[26px] border border-[#e4e7ec] bg-[#f8fafc] p-5 sm:p-8 lg:p-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.14em] text-[#0067e8]">Interactive room studio</p>
            <h2 className="mt-1 text-2xl font-black tracking-[-0.04em] text-[#101828] sm:text-4xl">
              Tap pins, switch moods, steal the palette
            </h2>
          </div>

          <div className="no-scrollbar flex max-w-full gap-2 overflow-x-auto pb-1">
            {roomMoods.map((m, idx) => (
              <button
                key={m.id}
                type="button"
                onClick={() => {
                  setMoodIdx(idx);
                  setActiveSpot(0);
                }}
                className={`shrink-0 rounded-full px-4 py-2 text-xs font-black transition-all sm:text-sm ${
                  idx === moodIdx
                    ? "bg-[#074cbb] text-white shadow-md"
                    : "border border-[#d0d5dd] bg-white text-[#082d70] hover:border-[#074cbb]"
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <div className="relative aspect-[16/10] overflow-hidden rounded-[20px] bg-[#082d70] lg:col-span-8">
            <SmartImage
              key={mood.id}
              src={mood.image}
              alt={mood.label}
              className="h-full w-full object-cover"
              eager
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061838]/60 via-transparent to-transparent" />

            {mood.hotspots.map((pin, idx) => {
              const selected = idx === activeSpot;
              return (
                <button
                  key={pin.productId}
                  type="button"
                  onClick={() => setActiveSpot(idx)}
                  aria-label={`Inspect ${pin.note}`}
                  style={{ left: pin.x, top: pin.y }}
                  className="group absolute -translate-x-1/2 -translate-y-1/2 p-2"
                >
                  <span className="hotspot-ring absolute inset-1 rounded-full bg-[#ffd800]" />
                  <span
                    className={`relative grid size-8 place-items-center rounded-full border-2 border-white text-xs font-black shadow-lg transition-transform duration-300 ${
                      selected
                        ? "scale-125 bg-[#ffd800] text-[#082d70]"
                        : "bg-[#074cbb] text-white group-hover:scale-110"
                    }`}
                  >
                    {idx + 1}
                  </span>
                </button>
              );
            })}

            <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 text-white">
              <p className="text-sm font-bold drop-shadow-sm">{mood.vibe}</p>
              <span className="rounded-full bg-black/45 px-3 py-1 text-[11px] font-bold backdrop-blur-xs">
                Tap any numbered pin
              </span>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-5 lg:col-span-4">
            <div className="rounded-[20px] border border-[#e4e7ec] bg-white p-5 shadow-xs">
              <p className="text-[11px] font-black uppercase tracking-wider text-[#0067e8]">
                Room color palette (tap to copy)
              </p>
              <div className="mt-3 grid grid-cols-3 gap-2.5">
                {mood.palette.map((swatch) => (
                  <button
                    key={swatch.hex}
                    type="button"
                    onClick={() => copyColor(swatch.hex)}
                    className="group rounded-xl border border-[#eaecf0] p-1.5 text-left hover:border-[#074cbb]"
                  >
                    <span className="block h-10 w-full rounded-lg border border-black/5" style={{ backgroundColor: swatch.hex }} />
                    <span className="mt-1.5 block truncate text-[11px] font-black text-[#101828]">{swatch.name}</span>
                    <span className="block text-[10px] font-bold text-[#667085]">
                      {copiedHex === swatch.hex ? "Copied!" : swatch.hex}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {spotProduct && (
              <div key={spotProduct.id} className="animate-page-in flex flex-1 flex-col justify-between rounded-[20px] border border-[#e4e7ec] bg-white p-5 shadow-xs">
                <div className="flex gap-3.5">
                  <img src={spotProduct.image} alt={spotProduct.name} className="size-20 shrink-0 rounded-2xl object-cover" />
                  <div className="min-w-0 flex-1">
                    <span className="text-[11px] font-black uppercase tracking-wider text-[#074cbb]">
                      Pin {activeSpot + 1} · {spot.note}
                    </span>
                    <h3 className="mt-0.5 text-lg font-black leading-snug text-[#101828]">{spotProduct.name}</h3>
                    <p className="mt-1 text-base font-black text-[#074cbb]">${spotProduct.price}</p>
                  </div>
                </div>
                <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-[#475467]">{spotProduct.description}</p>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 pt-2">
                  <PillExpandButton label="Learn more" onClick={() => onOpenPage(spotProduct)} />
                  <button
                    type="button"
                    onClick={() => onQuickView(spotProduct)}
                    className="rounded-full bg-[#f2f4f7] px-4 py-2 text-xs font-black text-[#082d70] hover:bg-[#e8f1fe]"
                  >
                    Quick view
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
