import { useEffect, useState } from "react";
import { getProductById, type Product } from "../data/catalog";
import { BrandLogo, Icon } from "./Icons";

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
  formatPrice,
  onOpenProduct,
}: {
  formatPrice: (usd: number) => string;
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
          <h2 className="text-xl font-black tracking-[-0.03em] text-[#082d70] sm:text-2xl">zzestybd Lookbook Stories</h2>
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
                <span className="grid size-7 place-items-center rounded-full bg-[#ffd800] text-[#074cbb]">
                  <BrandLogo size={18} />
                </span>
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
                    <p className="text-[11px] font-bold text-[#074cbb]">{formatPrice(linkedProduct.price)} · Tap to inspect</p>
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
