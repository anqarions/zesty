import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AddToCartButton, PillExpandButton } from "./components/AnimatedControls";
import { CartDrawer, type CartItem } from "./components/CartDrawer";
import { CheckoutModal } from "./components/CheckoutModal";
import { AccountModal, LocationModal, StoreLocatorModal } from "./components/HeaderModals";
import { BrandLogo, CircleArrowButton, Icon, renderHighlightedMatch, SmartImage } from "./components/Icons";
import { ZestyStoriesSection } from "./components/InteractiveDiscovery";
import { ProductModal } from "./components/ProductModal";
import { ProductPage } from "./components/ProductPage";
import { WishlistDrawer } from "./components/WishlistDrawer";
import { categories, getProductById, products, type Category, type Product } from "./data/catalog";
import {
  CURRENCIES,
  fetchLiveRates,
  formatMoney,
  getCurrencyOption,
  getFallbackRates,
  SHIPPING_COUNTRIES,
  type ShippingCountry,
} from "./data/currency";
import { NavRow, useHideOnScroll, usePointerSpotlight, useRipple, useScrollProgress, useSkeleton } from "./motion";

function getProductIdFromPath(): string | null {
  const match = window.location.pathname.match(/^\/product\/([^/]+)\/?$/);
  return match ? decodeURIComponent(match[1]) : null;
}

const searchPlaceholders = [
  'Search "Luna lounge chair"...',
  'Search "Electronics & Technology"...',
  'Search "Organic harvest box"...',
  'Search "Travel carry-on"...',
  "Search across all 12 departments...",
];

function ProductCard({
  product,
  favorite,
  formatPrice,
  onFavorite,
  onAdd,
  onQuickView,
  onOpenPage,
}: {
  product: Product;
  favorite: boolean;
  formatPrice: (usd: number) => string;
  onFavorite: () => void;
  onAdd: () => void;
  onQuickView: () => void;
  onOpenPage: () => void;
}) {
  const [loaded, setLoaded] = useState(false);
  const [ref, loading] = useSkeleton<HTMLElement>(loaded);
  const { onPointerMove } = usePointerSpotlight();

  return (
    <article
      className="reveal reveal-scale product-card tilt-card group rounded-[22px] bg-white p-3 shadow-[0_2px_10px_rgba(8,45,112,0.04)]"
      ref={ref}
      data-loading={loading}
      data-in=""
      onPointerMove={onPointerMove}
    >
      <span className="tilt-sheen" aria-hidden="true" />
      <div data-sk className="relative aspect-[4/4.3] overflow-hidden rounded-[16px] bg-[#f3f6fa]">
        <button
          type="button"
          onClick={onOpenPage}
          aria-label={`View ${product.name} page`}
          className="block h-full w-full text-left"
        >
          <SmartImage
            src={product.image}
            alt={product.name}
            onReady={() => setLoaded(true)}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />
        </button>
        <span className="pointer-events-none absolute left-3 top-3 rounded-sm bg-[#ffd800] px-2.5 py-1 text-[11px] font-black uppercase tracking-wide text-[#082d70] shadow-xs">
          {product.tag}
        </span>
        <button
          type="button"
          onClick={onFavorite}
          className={`icon-button heart-button absolute right-3 top-3 grid size-10 place-items-center rounded-full bg-white/95 shadow-sm backdrop-blur-xs ${
            favorite ? "text-[#0067e8]" : "text-[#101828]"
          }`}
          aria-label={`Favorite ${product.name}`}
          aria-pressed={favorite}
        >
          <Icon name="heart" size={19} />
        </button>
        <button
          type="button"
          onClick={onQuickView}
          className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-black text-[#082d70] opacity-100 shadow-md backdrop-blur-xs transition-all duration-200 sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100"
        >
          <Icon name="eye" size={14} /> Quick view
        </button>
      </div>
      <div className="px-1 pt-3.5 pb-1">
        <div className="flex items-center justify-between gap-2">
          <p data-sk className="truncate text-[11px] font-bold uppercase tracking-wide text-[#667085]">
            {product.category}
          </p>
          <span className="inline-flex shrink-0 items-center gap-1 text-xs font-extrabold text-[#082d70]">
            <Icon name="star" size={12} className="fill-[#ffd800] text-[#ffd800]" />
            {product.rating}
          </span>
        </div>
        <h3 data-sk className="mt-1 w-full truncate text-lg font-black tracking-[-0.02em]">
          <button type="button" onClick={onOpenPage} className="text-left hover:text-[#074cbb]">
            {product.name}
          </button>
        </h3>
        <div data-sk className="mt-3 flex items-center justify-between gap-2">
          <div className="flex flex-wrap items-baseline gap-1.5">
            <span className="text-xl font-black text-[#074cbb]">{formatPrice(product.price)}</span>
            <span className="text-xs text-[#667085] line-through">{formatPrice(product.oldPrice)}</span>
          </div>
          <AddToCartButton
            variant="dark"
            label="Add to cart"
            onClick={onAdd}
            className="min-w-[128px] rounded-xl"
          />
        </div>
      </div>
    </article>
  );
}

function CategoryCard({ category, active, onClick }: { category: Category; active?: boolean; onClick: () => void }) {
  const [loaded, setLoaded] = useState(false);
  const [ref, loading] = useSkeleton<HTMLButtonElement>(loaded);
  const { onPointerMove } = usePointerSpotlight();

  return (
    <button
      ref={ref}
      data-loading={loading}
      onClick={onClick}
      onPointerMove={onPointerMove}
      className={`reveal reveal-up category-card tilt-card group flex flex-col rounded-[18px] border p-3 text-left ${
        active
          ? "border-[#074cbb] bg-[#e8f1fe]/45 shadow-md"
          : "border-[#e4e7ec] bg-white hover:border-[#074cbb]"
      }`}
    >
      <span className="tilt-sheen" aria-hidden="true" />
      <div data-sk className="relative aspect-[16/10] w-full overflow-hidden rounded-[12px] bg-[#eef2f6]">
        <SmartImage
          src={category.image}
          alt=""
          onReady={() => setLoaded(true)}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-2.5 top-2.5 rounded-full bg-[#ffd800] px-2.5 py-0.5 text-[11px] font-black text-[#082d70]">
          {category.number}
        </span>
      </div>
      <span data-sk className="mt-3 flex items-center justify-between gap-2 text-sm font-black text-[#082d70] sm:text-base">
        <span>{category.label}</span>
        <Icon name="arrow" size={17} className="shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
      </span>
      <p data-sk className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#667085]">
        {category.description}
      </p>
    </button>
  );
}

export default function App() {
  const [query, setQuery] = useState("");
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem("zesty-favorites-v1");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem("zesty-cart-v1");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [promoCode, setPromoCode] = useState("");
  const [locationLabel, setLocationLabel] = useState(() => localStorage.getItem("zzestybd-location-v1") || "Dhaka, 1205");
  const [activeCountry, setActiveCountry] = useState<ShippingCountry>(
    () =>
      SHIPPING_COUNTRIES.find((c) => c.code === localStorage.getItem("zzestybd-country-v1")) ??
      SHIPPING_COUNTRIES[0],
  );
  const [currencyCode, setCurrencyCode] = useState(() => localStorage.getItem("zzestybd-currency-v1") || "USD");
  const [fxRates, setFxRates] = useState<Record<string, number>>(() => getFallbackRates());
  const [ratesLive, setRatesLive] = useState(false);

  const [userName, setUserName] = useState<string | null>(() => localStorage.getItem("zesty-user-v1"));
  const [placeholderIdx, setPlaceholderIdx] = useState(0);

  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [currencyOpen, setCurrencyOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [activeProductId, setActiveProductId] = useState<string | null>(() => getProductIdFromPath());
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [locationOpen, setLocationOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [storeOpen, setStoreOpen] = useState(false);
  const [toast, setToast] = useState<{ text: string; action?: "cart" | "wishlist" } | null>(null);

  const searchBoxRef = useRef<HTMLDivElement>(null);
  const mobileSearchBoxRef = useRef<HTMLDivElement>(null);
  const currencyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart]);
  const activeProduct = useMemo(() => (activeProductId ? getProductById(activeProductId) ?? null : null), [activeProductId]);
  const scrollProgress = useScrollProgress();
  const currentCurrency = useMemo(() => getCurrencyOption(currencyCode), [currencyCode]);

  const formatPrice = useCallback(
    (usdAmount: number, exact = false) => formatMoney(usdAmount, currencyCode, fxRates, exact),
    [currencyCode, fxRates],
  );

  useEffect(() => {
    let active = true;
    fetchLiveRates().then(({ rates, isLive }) => {
      if (!active) return;
      setFxRates(rates);
      setRatesLive(isLive);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    localStorage.setItem("zzestybd-currency-v1", currencyCode);
  }, [currencyCode]);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setPlaceholderIdx((i) => (i + 1) % searchPlaceholders.length);
    }, 3400);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("zesty-cart-v1", JSON.stringify(cart));
    } catch {
      // ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem("zesty-favorites-v1", JSON.stringify(favorites));
    } catch {
      // ignore
    }
  }, [favorites]);

  useEffect(() => {
    const onPopState = () => {
      setActiveProductId(getProductIdFromPath());
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const filteredProducts = useMemo(() => {
    const clean = query.trim().toLowerCase();
    if (!clean) return products;
    if (clean === "deals") return products.filter((p) => p.oldPrice > p.price);
    return products.filter((product) =>
      `${product.name} ${product.category} ${product.tag} ${product.description}`.toLowerCase().includes(clean),
    );
  }, [query]);

  const hasTyped = query.trim().length > 0;
  const suggestions = useMemo(() => {
    const clean = query.trim().toLowerCase();
    if (clean.length === 0) return [];
    return products.filter((p) => `${p.name} ${p.category} ${p.tag}`.toLowerCase().includes(clean));
  }, [query]);

  useEffect(() => {
    setActiveIndex(-1);
  }, [query]);

  useEffect(() => {
    const revealVisible = () => {
      document.querySelectorAll(".reveal").forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight * 1.05) {
          el.setAttribute("data-in", "");
        }
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-in", "");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -2% 0px", threshold: 0.01 },
    );

    revealVisible();
    document.querySelectorAll(".reveal:not([data-in])").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [filteredProducts, activeProductId]);

  useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      const target = event.target as Node;
      const inDesktop = searchBoxRef.current?.contains(target);
      const inMobile = mobileSearchBoxRef.current?.contains(target);
      if (!inDesktop && !inMobile) {
        setSearchOpen(false);
      }
      if (currencyRef.current && !currencyRef.current.contains(target)) {
        setCurrencyOpen(false);
      }
    };
    document.addEventListener("mousedown", handlePointerDown);
    return () => document.removeEventListener("mousedown", handlePointerDown);
  }, []);

  useRipple();
  const scrolledDown = useHideOnScroll();

  const handleSelectCountry = (country: ShippingCountry) => {
    setActiveCountry(country);
    setLocationLabel(country.defaultCity);
    setCurrencyCode(country.currencyCode);
    localStorage.setItem("zzestybd-country-v1", country.code);
    localStorage.setItem("zzestybd-location-v1", country.defaultCity);
    setToast({ text: `Shipping to ${country.flag} ${country.name} (${country.currencyCode})` });
  };

  const navigateHome = (scrollToId?: string) => {
    if (window.location.pathname !== "/") {
      window.history.pushState({}, "", "/");
    }
    setActiveProductId(null);
    if (scrollToId) {
      setTimeout(() => document.getElementById(scrollToId)?.scrollIntoView({ behavior: "smooth" }), 60);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const openProductPage = (product: Product) => {
    const nextPath = `/product/${encodeURIComponent(product.id)}`;
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, "", nextPath);
    }
    setActiveProductId(product.id);
    setSearchOpen(false);
    setQuickViewProduct(null);
  };

  const toggleFavorite = (name: string) => {
    setFavorites((current) => {
      const exists = current.includes(name);
      const next = exists ? current.filter((item) => item !== name) : [...current, name];
      setToast({
        text: exists ? `Removed ${name} from moodboard` : `Saved ${name} to moodboard`,
        action: "wishlist",
      });
      return next;
    });
  };

  const addToCart = (product: Product, color = product.colors[0] ?? "Default", quantity = 1) => {
    setCart((current) => {
      const existing = current.find((item) => item.id === product.id && item.color === color);
      if (existing) {
        return current.map((item) =>
          item.id === product.id && item.color === color
            ? { ...item, quantity: item.quantity + quantity }
            : item,
        );
      }
      return [
        ...current,
        {
          id: product.id,
          name: product.name,
          price: product.price,
          oldPrice: product.oldPrice,
          image: product.image,
          color,
          quantity,
        },
      ];
    });
    setToast({ text: `Added ${quantity}× ${product.name} to cart`, action: "cart" });
  };

  const updateCartQty = (id: string, color: string, delta: number) => {
    setCart((current) =>
      current
        .map((item) =>
          item.id === id && item.color === color ? { ...item, quantity: item.quantity + delta } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const removeFromCart = (id: string, color: string) => {
    setCart((current) => current.filter((item) => !(item.id === id && item.color === color)));
  };

  const scrollToShop = () => {
    if (activeProductId) {
      navigateHome("shop");
    } else {
      document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const applySearchFilter = (value: string) => {
    setQuery(value);
    setSearchOpen(false);
    if (activeProductId) {
      navigateHome("shop");
    } else {
      scrollToShop();
    }
  };

  const clearSearch = () => {
    setQuery("");
    setSearchOpen(false);
  };

  const handleSurpriseMe = () => {
    const pool = products.filter((p) => p.id !== quickViewProduct?.id);
    const pick = pool[Math.floor(Math.random() * pool.length)] ?? products[0];
    setQuickViewProduct(pick);
  };

  const handleInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Escape") {
      setSearchOpen(false);
      return;
    }
    if (event.key === "ArrowDown" && suggestions.length > 0) {
      event.preventDefault();
      setActiveIndex((prev) => (prev + 1) % suggestions.length);
      return;
    }
    if (event.key === "ArrowUp" && suggestions.length > 0) {
      event.preventDefault();
      setActiveIndex((prev) => (prev <= 0 ? suggestions.length - 1 : prev - 1));
      return;
    }
    if (event.key === "Enter") {
      event.preventDefault();
      if (activeIndex >= 0 && suggestions[activeIndex]) {
        openProductPage(suggestions[activeIndex]);
      } else {
        applySearchFilter(query);
      }
    }
  };

  const handleNavSelect = (item: string) => {
    setMenuOpen(false);
    if (item === "Shop all") {
      setQuery("");
      navigateHome("shop");
      return;
    }
    if (item === "Deals") {
      applySearchFilter("deals");
      return;
    }
    applySearchFilter(item);
  };

  const popularTerms = [
    "Electronics & Technology",
    "Grocery & Essentials",
    "Fashion & Apparel",
    "Furniture & Home",
    "Beauty & Personal Care",
    "Travel & Lifestyle",
  ];

  const marqueeItems = [
    `Free delivery on orders over ${formatPrice(75)}`,
    "12 curated departments",
    "Worldwide shipping to 7 countries",
    `Live currency: ${currentCurrency.flag} ${currentCurrency.code}`,
    "Use code ZESTY20 for 20% off",
  ];

  return (
    <div className="min-h-screen bg-white text-[#101828]">
      {/* Kinetic announcement ticker */}
      <div className="marquee-wrap overflow-hidden bg-[#ffd800] py-2 text-[12px] font-extrabold tracking-tight text-[#082d70] sm:text-[13px]">
        <div className="marquee-track">
          {[...marqueeItems, ...marqueeItems].map((msg, idx) => (
            <span key={`${msg}-${idx}`} className="mx-6 inline-flex items-center gap-3 whitespace-nowrap">
              <span>{msg}</span>
              <span aria-hidden="true" className="size-1.5 rounded-full bg-[#074cbb]" />
            </span>
          ))}
        </div>
      </div>

      <header className="pointer-events-none sticky top-0 z-40">
        <div className="pointer-events-auto relative z-10 bg-[#074cbb] text-white">
          <div className="flex h-[64px] w-full items-center gap-2 px-3 sm:px-5 md:h-[72px] lg:gap-3 lg:px-6">
            <button
              type="button"
              className="icon-button grid size-10 shrink-0 place-items-center rounded-full hover:bg-white/10 lg:hidden"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
            >
              <Icon name="menu" />
            </button>

            <a
              className="mr-1 flex shrink-0 items-center gap-2"
              href="/"
              onClick={(e) => {
                e.preventDefault();
                setQuery("");
                navigateHome();
              }}
              aria-label="zzestybd home"
            >
              <span className="grid size-9 place-items-center rounded-xl bg-[#ffd800] text-[#074cbb] shadow-xs">
                <BrandLogo size={24} />
              </span>
              <span className="text-[19px] font-black tracking-[-0.04em] sm:text-[21px]">zzestybd</span>
            </a>

            <button
              type="button"
              onClick={() => setLocationOpen(true)}
              className="nav-action hidden h-10 items-center gap-2 border-l border-white/25 pl-3 pr-2 text-left text-sm font-semibold lg:flex"
            >
              <span className="text-lg leading-none">{activeCountry.flag}</span>
              <span>
                <span className="block text-[11px] font-medium text-blue-100">Delivery to</span>
                {locationLabel}
              </span>
              <Icon name="chevron" size={17} />
            </button>

            {/* Desktop always-open searchbar (never folds into a single icon) */}
            <div className="relative mx-auto hidden h-11 flex-1 max-w-xl md:block" ref={searchBoxRef}>
              <div className="absolute inset-x-0 top-0 z-50 overflow-hidden rounded-2xl bg-white text-[#101828] shadow-[0_8px_24px_rgba(6,43,104,0.22)]">
                <div className="flex h-11 items-center">
                  <button
                    type="button"
                    onClick={() => {
                      if (hasTyped) applySearchFilter(query);
                      else {
                        setSearchOpen(true);
                        inputRef.current?.focus();
                      }
                    }}
                    aria-label="Search"
                    className="grid size-11 shrink-0 place-items-center text-[#074cbb]"
                  >
                    <Icon name="search" size={20} />
                  </button>

                  <input
                    ref={inputRef}
                    className="h-full min-w-0 flex-1 bg-transparent text-base font-medium text-[#101828] placeholder:text-[#98a2b3] outline-none md:text-[15px]"
                    onFocus={() => setSearchOpen(true)}
                    onChange={(event) => {
                      setQuery(event.target.value);
                      if (!searchOpen) setSearchOpen(true);
                    }}
                    onKeyDown={handleInputKeyDown}
                    placeholder={searchPlaceholders[placeholderIdx]}
                    value={query}
                  />

                  {query && (
                    <button
                      type="button"
                      onClick={clearSearch}
                      aria-label="Clear search"
                      className="mr-1.5 grid size-8 shrink-0 place-items-center rounded-full text-[#101828] transition-colors hover:bg-[#f2f4f7]"
                    >
                      <Icon name="close" size={18} />
                    </button>
                  )}
                </div>

                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-250 ease-out ${
                    searchOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="border-t border-[#eaecf0] py-2">
                      {!hasTyped ? (
                        <div className="px-4 py-2">
                          <p className="text-[11px] font-black uppercase tracking-wider text-[#667085]">Popular departments</p>
                          <div className="mt-2 flex flex-wrap gap-1.5">
                            {popularTerms.map((term) => (
                              <button
                                key={term}
                                type="button"
                                onClick={() => applySearchFilter(term)}
                                className="rounded-full bg-[#f2f4f7] px-3 py-1 text-xs font-bold text-[#082d70] hover:bg-[#e8f1fe] hover:text-[#074cbb]"
                              >
                                {term}
                              </button>
                            ))}
                          </div>
                        </div>
                      ) : suggestions.length > 0 ? (
                        <>
                          {suggestions.map((item, idx) => (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => openProductPage(item)}
                              className={`flex w-full items-center gap-3 px-4 py-2 text-left transition-colors ${
                                idx === activeIndex ? "bg-[#f2f4f7]" : "hover:bg-[#f8fafc]"
                              }`}
                            >
                              <img src={item.image} alt="" className="size-10 shrink-0 rounded-lg object-cover" />
                              <div className="min-w-0 flex-1">
                                <p className="truncate text-[14px] leading-snug">
                                  {renderHighlightedMatch(item.name, query)}
                                </p>
                                <p className="text-xs text-[#98a2b3]">
                                  {item.category} · {formatPrice(item.price)}
                                </p>
                              </div>
                              <span className="text-xs font-black text-[#074cbb]">View</span>
                            </button>
                          ))}
                          <button
                            type="button"
                            onClick={() => applySearchFilter(query)}
                            className="mt-1 flex w-full items-center justify-between border-t border-[#eaecf0] px-4 py-2.5 text-xs font-black text-[#074cbb] hover:bg-[#f8fafc]"
                          >
                            <span>See all results for “{query}”</span>
                            <Icon name="arrow" size={14} />
                          </button>
                        </>
                      ) : (
                        <div className="px-4 py-3">
                          <p className="text-sm font-semibold text-[#667085]">No matching products for “{query}”</p>
                          <button
                            type="button"
                            onClick={clearSearch}
                            className="mt-1 text-xs font-bold text-[#074cbb] hover:underline"
                          >
                            Reset search
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="ml-auto flex items-center gap-1 sm:gap-2 md:ml-0">
              {/* Live Currency Switcher */}
              <div className="relative" ref={currencyRef}>
                <button
                  type="button"
                  onClick={() => setCurrencyOpen((o) => !o)}
                  aria-label="Change currency"
                  aria-expanded={currencyOpen}
                  className="flex h-9 items-center gap-1.5 rounded-full bg-[#082d70] px-2.5 text-xs font-extrabold text-white hover:bg-[#062255] sm:px-3"
                >
                  <span>{currentCurrency.flag}</span>
                  <span>{currentCurrency.code}</span>
                  <Icon name="chevron" size={14} />
                </button>

                {currencyOpen && (
                  <div className="animate-modal-in absolute right-0 top-11 z-50 w-64 overflow-hidden rounded-2xl border border-[#e4e7ec] bg-white text-[#101828] shadow-2xl">
                    <div className="flex items-center justify-between border-b border-[#eaecf0] bg-[#f8fafc] px-3.5 py-2.5">
                      <span className="text-[11px] font-black uppercase tracking-wider text-[#082d70]">
                        Select Currency ({CURRENCIES.length})
                      </span>
                      <span className={`rounded-full px-2 py-0.5 text-[10px] font-black ${ratesLive ? "bg-[#dcfce7] text-[#166534]" : "bg-[#e8f1fe] text-[#074cbb]"}`}>
                        {ratesLive ? "Live FX" : "Standard"}
                      </span>
                    </div>
                    <div className="max-h-72 overflow-y-auto py-1">
                      {CURRENCIES.map((curr) => {
                        const selected = curr.code === currencyCode;
                        return (
                          <button
                            key={curr.code}
                            type="button"
                            onClick={() => {
                              setCurrencyCode(curr.code);
                              setCurrencyOpen(false);
                              setToast({ text: `Prices switched to ${curr.flag} ${curr.name} (${curr.code})` });
                            }}
                            className={`flex w-full items-center justify-between px-3.5 py-2 text-left text-xs transition-colors ${
                              selected ? "bg-[#e8f1fe] font-black text-[#074cbb]" : "font-semibold text-[#101828] hover:bg-[#f8fafc]"
                            }`}
                          >
                            <span className="flex items-center gap-2">
                              <span className="text-base">{curr.flag}</span>
                              <span>{curr.name}</span>
                            </span>
                            <span className="font-black text-[#475467]">
                              {curr.symbol.trim()} {curr.code}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => setWishlistOpen(true)}
                className="nav-action relative flex items-center gap-1.5 px-1.5 text-sm font-semibold sm:px-2"
                aria-label={`Saved moodboard with ${favorites.length} items`}
              >
                <Icon name="heart" size={21} />
                <span className="hidden xl:inline">Saved</span>
                {favorites.length > 0 && (
                  <span
                    key={favorites.length}
                    className="badge-pop absolute -right-1 -top-2 grid min-w-5 place-items-center rounded-full bg-white px-1 text-[11px] font-black text-[#074cbb]"
                  >
                    {favorites.length}
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={() => setAccountOpen(true)}
                className="nav-action flex items-center gap-2 px-1.5 text-sm font-semibold sm:px-2"
                aria-label="Account"
              >
                <Icon name="user" size={21} />
                <span className="hidden xl:inline">{userName ? `Hi, ${userName}` : "Sign in"}</span>
              </button>

              <button
                type="button"
                onClick={() => setCartOpen(true)}
                className="nav-action relative flex items-center gap-2 px-1.5 text-sm font-semibold sm:px-2"
                aria-label={`Cart with ${cartCount} items`}
              >
                <Icon name="bag" size={23} />
                <span className="hidden xl:inline">Cart</span>
                <span
                  key={cartCount}
                  className="badge-pop absolute -right-1 -top-2 grid min-w-5 place-items-center rounded-full bg-[#ffd800] px-1 text-[11px] font-black text-[#082d70]"
                >
                  {cartCount}
                </span>
              </button>
            </div>
          </div>

          {/* Mobile always-open full-width searchbar (never folds into a single icon) */}
          <div className="relative px-3 pb-3 md:hidden" ref={mobileSearchBoxRef}>
            <div className="relative z-40 overflow-hidden rounded-2xl bg-white text-[#101828] shadow-[0_8px_24px_rgba(6,43,104,0.22)]">
              <div className="flex h-11 items-center">
                <button
                  type="button"
                  onClick={() => {
                    if (hasTyped) applySearchFilter(query);
                    else setSearchOpen(true);
                  }}
                  aria-label="Search"
                  className="grid size-11 shrink-0 place-items-center text-[#074cbb]"
                >
                  <Icon name="search" size={20} />
                </button>
                <input
                  className="h-full min-w-0 flex-1 bg-transparent text-base font-medium text-[#101828] placeholder:text-[#98a2b3] outline-none"
                  onFocus={() => setSearchOpen(true)}
                  onChange={(event) => {
                    setQuery(event.target.value);
                    if (!searchOpen) setSearchOpen(true);
                  }}
                  onKeyDown={handleInputKeyDown}
                  placeholder={searchPlaceholders[placeholderIdx]}
                  value={query}
                />
                {query && (
                  <button
                    type="button"
                    onClick={clearSearch}
                    aria-label="Clear search"
                    className="mr-1.5 grid size-8 shrink-0 place-items-center rounded-full text-[#101828] hover:bg-[#f2f4f7]"
                  >
                    <Icon name="close" size={18} />
                  </button>
                )}
              </div>

              {searchOpen && (
                <div className="border-t border-[#eaecf0] py-2">
                  {!hasTyped ? (
                    <div className="px-4 py-2">
                      <p className="text-[11px] font-black uppercase tracking-wider text-[#667085]">Popular departments</p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {popularTerms.map((term) => (
                          <button
                            key={term}
                            type="button"
                            onClick={() => applySearchFilter(term)}
                            className="rounded-full bg-[#f2f4f7] px-3 py-1.5 text-xs font-bold text-[#082d70]"
                          >
                            {term}
                          </button>
                        ))}
                      </div>
                    </div>
                  ) : suggestions.length > 0 ? (
                    <>
                      {suggestions.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => openProductPage(item)}
                          className="flex w-full items-center gap-3 px-4 py-2.5 text-left active:bg-[#f2f4f7]"
                        >
                          <img src={item.image} alt="" className="size-10 shrink-0 rounded-lg object-cover" />
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-sm">{renderHighlightedMatch(item.name, query)}</p>
                            <p className="text-xs text-[#98a2b3]">{item.category} · {formatPrice(item.price)}</p>
                          </div>
                          <span className="text-xs font-black text-[#074cbb]">View</span>
                        </button>
                      ))}
                      <button
                        type="button"
                        onClick={() => applySearchFilter(query)}
                        className="mt-1 flex w-full items-center justify-between border-t border-[#eaecf0] px-4 py-2.5 text-xs font-black text-[#074cbb]"
                      >
                        <span>See all results for “{query}”</span>
                        <Icon name="arrow" size={14} />
                      </button>
                    </>
                  ) : (
                    <div className="px-4 py-3">
                      <p className="text-sm font-semibold text-[#667085]">No matching products for “{query}”</p>
                      <button type="button" onClick={clearSearch} className="mt-1 text-xs font-bold text-[#074cbb]">
                        Reset search
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Scroll progress indicator */}
          <div className="h-[3px] w-full bg-[#063b90]">
            <div
              className="h-full origin-left bg-[#ffd800] transition-transform duration-75 ease-out"
              style={{ transform: `scaleX(${scrollProgress})` }}
            />
          </div>
        </div>

        <NavRow
          open={menuOpen}
          hidden={scrolledDown}
          activeFilter={query}
          icon={<Icon name="menu" size={19} />}
          onSelect={handleNavSelect}
        />
      </header>

      <main>
        {activeProduct ? (
          <ProductPage
            product={activeProduct}
            favorite={favorites.includes(activeProduct.name)}
            formatPrice={(usd) => formatPrice(usd)}
            onToggleFavorite={toggleFavorite}
            onAddToCart={(product, color, quantity) => addToCart(product, color, quantity)}
            onBuyNow={(product, color, quantity) => {
              addToCart(product, color, quantity);
              setCheckoutOpen(true);
            }}
            onBack={() => navigateHome("shop")}
            onSelectCategory={(cat) => applySearchFilter(cat)}
            onSelectProduct={openProductPage}
          />
        ) : (
          <>
            <section className="reveal reveal-up mx-auto grid max-w-[1440px] gap-4 px-4 py-4 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-6">
              <div className="relative min-h-[440px] overflow-hidden rounded-[22px] lg:col-span-9 lg:min-h-[550px]">
                <SmartImage
                  src="/assets/home-hero.png"
                  alt="Bright living room with a blue sofa and yellow accent chair"
                  className="hero-ambient absolute inset-0 h-full w-full object-cover"
                  eager
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#071b3b]/80 via-[#071b3b]/30 to-transparent" />
                <div className="relative flex h-full max-w-[590px] flex-col items-start justify-end p-6 text-white sm:p-10 lg:p-14">
                  <span className="float-gentle mb-auto rounded-full bg-[#ffd800] px-3.5 py-1.5 text-xs font-black uppercase tracking-[0.12em] text-[#082d70] shadow-md">
                    zzestybd · 12 departments · 7 countries
                  </span>
                  <p className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-[#ffe55c] sm:text-sm">
                    The global home & lifestyle event
                  </p>
                  <h1 className="text-[40px] font-black leading-[0.95] tracking-[-0.05em] sm:text-[62px]">
                    Big style for real life.
                  </h1>
                  <p className="mt-4 max-w-md text-sm leading-6 text-white/90 sm:mt-5 sm:text-lg sm:leading-7">
                    Explore 12 departments, daily lookbook stories, and live multi-currency pricing with shipping to 7 countries.
                  </p>
                  <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-7">
                    <button
                      type="button"
                      onClick={scrollToShop}
                      className="btn-lift btn-arrow flex h-12 items-center gap-3 rounded-full bg-[#ffd800] px-6 font-black text-[#082d70]"
                    >
                      Shop the event <Icon name="arrow" size={20} />
                    </button>
                    <button
                      type="button"
                      onClick={handleSurpriseMe}
                      className="flex h-12 items-center gap-2 rounded-full border border-white/40 bg-white/15 px-5 text-sm font-black text-white backdrop-blur-xs hover:bg-white/25"
                    >
                      Surprise find
                    </button>
                  </div>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:col-span-3 lg:grid-cols-1">
                <article className="promo-card tilt-card flex min-h-[240px] flex-col justify-between rounded-[22px] bg-[#ffd800] p-7 text-[#082d70] lg:min-h-[265px]">
                  <span className="tilt-sheen" aria-hidden="true" />
                  <p className="text-xs font-black uppercase tracking-[0.13em]">Curate & save</p>
                  <div>
                    <h2 className="max-w-[240px] text-2xl font-black leading-[1.04] tracking-[-0.04em] sm:text-3xl">
                      Save 20% on home & travel
                    </h2>
                    <CircleArrowButton
                      onClick={() => applySearchFilter("Travel & Lifestyle")}
                      ariaLabel="Shop travel and lifestyle"
                      className="mt-5 size-12 text-[#082d70] [--circle-fill-ink:#ffd800]"
                    />
                  </div>
                </article>
                <article className="promo-card tilt-card flex min-h-[240px] flex-col justify-between rounded-[22px] bg-[#073c92] p-7 text-white lg:min-h-[265px]">
                  <span className="tilt-sheen" aria-hidden="true" />
                  <p className="text-xs font-black uppercase tracking-[0.13em] text-[#ffe55c]">Pickup & global shipping</p>
                  <div>
                    <h2 className="max-w-[240px] text-2xl font-black leading-[1.04] tracking-[-0.04em] sm:text-3xl">
                      Ready when you are.
                    </h2>
                    <p className="mt-2.5 text-sm leading-6 text-blue-100">Order online, collect in store or ship worldwide.</p>
                    <button
                      type="button"
                      onClick={() => setStoreOpen(true)}
                      className="btn-arrow mt-4 inline-flex items-center gap-2 border-b border-white pb-1 text-sm font-bold"
                    >
                      Find a store <Icon name="arrow" size={17} />
                    </button>
                  </div>
                </article>
              </div>
            </section>

            {/* Tap-through Lookbook Stories */}
            <ZestyStoriesSection formatPrice={(usd) => formatPrice(usd)} onOpenProduct={(p) => setQuickViewProduct(p)} />

            <section className="reveal reveal-up border-y border-[#d0d5dd] bg-[#f8fafc]">
              <div className="mx-auto grid max-w-[1440px] divide-y divide-[#d0d5dd] px-4 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-6 lg:px-8">
                {[
                  ["Shipping to 7 countries", "BD, US, UK, CA, AE, IN & JP"],
                  ["Live 15+ currencies", "Instant USD, BDT, JPY, INR & more"],
                  ["Help when needed", "Real support from real people"],
                ].map(([title, text], index) => (
                  <div className="flex gap-4 py-5 sm:px-6 first:pl-0" key={title}>
                    <span className="text-2xl font-black text-[#0067e8]">0{index + 1}</span>
                    <div>
                      <p className="font-black text-[#082d70]">{title}</p>
                      <p className="mt-1 text-sm text-[#667085]">{text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
              <div className="reveal reveal-up mb-8 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="mb-2 text-xs font-black uppercase tracking-[0.14em] text-[#0067e8]">12 Departments</p>
                  <h2 className="text-3xl font-black tracking-[-0.04em] sm:text-4xl">Shop by category</h2>
                </div>
                <PillExpandButton
                  label="View all"
                  onClick={() => {
                    setQuery("");
                    scrollToShop();
                  }}
                />
              </div>
              <div className="reveal-grid grid grid-cols-1 gap-3.5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {categories.map((category) => (
                  <CategoryCard
                    key={category.label}
                    category={category}
                    active={query.toLowerCase() === category.label.toLowerCase()}
                    onClick={() => applySearchFilter(category.label)}
                  />
                ))}
              </div>
            </section>

            <section id="shop" className="bg-[#f3f6fa] py-14 lg:py-20">
              <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
                <div className="reveal reveal-up mb-6 flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <p className="mb-2 text-xs font-black uppercase tracking-[0.14em] text-[#0067e8]">Curated finds</p>
                    <h2 className="text-3xl font-black tracking-[-0.04em] sm:text-4xl">
                      {query ? `Results for “${query}”` : "Great finds, right now"}
                    </h2>
                  </div>
                  <div className="flex items-center gap-3">
                    {query && (
                      <button type="button" onClick={() => setQuery("")} className="nav-link text-sm font-bold text-[#074cbb]">
                        Clear filter
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={handleSurpriseMe}
                      className="rounded-full bg-[#082d70] px-4 py-2 text-xs font-black text-white hover:bg-[#074cbb]"
                    >
                      Surprise me
                    </button>
                  </div>
                </div>

                {/* Mobile & Desktop swipeable department pill filter strip */}
                <div className="no-scrollbar mb-7 flex gap-2 overflow-x-auto pb-1">
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    className={`shrink-0 rounded-full px-4 py-2 text-xs font-black transition-all ${
                      !query
                        ? "bg-[#074cbb] text-white shadow-sm"
                        : "border border-[#d0d5dd] bg-white text-[#082d70] hover:border-[#074cbb]"
                    }`}
                  >
                    All ({products.length})
                  </button>
                  {categories.map((cat) => {
                    const active = query.toLowerCase() === cat.label.toLowerCase();
                    return (
                      <button
                        key={cat.label}
                        type="button"
                        onClick={() => setQuery(active ? "" : cat.label)}
                        className={`shrink-0 rounded-full px-4 py-2 text-xs font-black transition-all ${
                          active
                            ? "bg-[#074cbb] text-white shadow-sm"
                            : "border border-[#d0d5dd] bg-white text-[#082d70] hover:border-[#074cbb]"
                        }`}
                      >
                        {cat.number}. {cat.label}
                      </button>
                    );
                  })}
                </div>

                {filteredProducts.length ? (
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {filteredProducts.map((product) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        favorite={favorites.includes(product.name)}
                        formatPrice={(usd) => formatPrice(usd)}
                        onFavorite={() => toggleFavorite(product.name)}
                        onAdd={() => addToCart(product)}
                        onQuickView={() => setQuickViewProduct(product)}
                        onOpenPage={() => openProductPage(product)}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="rounded-[18px] border border-[#d0d5dd] bg-white p-12 text-center">
                    <h3 className="text-xl font-black">No matches yet</h3>
                    <p className="mt-2 text-[#667085]">Try browsing one of the 12 departments above.</p>
                    <button
                      type="button"
                      onClick={() => setQuery("")}
                      className="mt-5 rounded-full bg-[#074cbb] px-6 py-2.5 text-sm font-black text-white"
                    >
                      Show all products
                    </button>
                  </div>
                )}
              </div>
            </section>

            <section className="mx-auto grid max-w-[1440px] gap-4 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-20">
              <article className="reveal reveal-left relative min-h-[420px] overflow-hidden rounded-[22px] sm:min-h-[460px]">
                <SmartImage
                  src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=90"
                  alt="Warm modern kitchen"
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-7 text-white sm:p-8">
                  <p className="text-sm font-bold">A kitchen that works harder</p>
                  <h2 className="mt-2 max-w-lg text-3xl font-black leading-none tracking-[-0.04em] sm:text-4xl">
                    Small upgrades, big difference.
                  </h2>
                  <button type="button" onClick={() => applySearchFilter("Furniture & Home")} className="btn-arrow mt-5 flex items-center gap-2 font-bold">
                    Get inspired <Icon name="arrow" />
                  </button>
                </div>
              </article>
              <article className="reveal reveal-right flex min-h-[420px] flex-col justify-between rounded-[22px] bg-[#ffd800] p-8 text-[#082d70] sm:min-h-[460px] sm:p-12">
                <div className="flex items-center justify-between border-b border-[#082d70]/25 pb-5">
                  <p className="text-xs font-black uppercase tracking-[0.14em]">The zzestybd edit · 01</p>
                  <span className="text-sm font-bold">Living room</span>
                </div>
                <div>
                  <p className="max-w-md text-[36px] font-black leading-[0.98] tracking-[-0.05em] sm:text-[52px]">
                    Color, comfort, and room to be yourself.
                  </p>
                  <PillExpandButton
                    label="Explore living"
                    onClick={() => applySearchFilter("Furniture & Home")}
                    className="mt-7"
                  />
                </div>
              </article>
            </section>
          </>
        )}
      </main>

      <footer className="overflow-hidden bg-[#062b68] text-white">
        <div className="mx-auto grid max-w-[1440px] gap-10 px-4 py-12 sm:px-6 md:grid-cols-4 lg:px-8">
          <div>
            <div className="flex items-center gap-2.5 text-2xl font-black tracking-[-0.04em]">
              <span className="grid size-10 place-items-center rounded-xl bg-[#ffd800] text-[#074cbb]">
                <BrandLogo size={26} />
              </span>
              zzestybd
            </div>
            <p className="mt-4 max-w-xs text-sm leading-6 text-blue-100">Good design, useful things, and fair prices for every kind of home.</p>
          </div>
          {[
            ["Shop", "Electronics & Technology", "Furniture & Home", "Travel & Lifestyle"],
            ["Help", "Contact us", "Delivery", "Returns"],
            ["About", "Our story", "Moodboard", "Pickup stores"],
          ].map(([heading, ...links]) => (
            <div key={heading}>
              <h3 className="font-black text-[#ffe55c]">{heading}</h3>
              <div className="mt-4 flex flex-col gap-3 text-sm text-blue-100">
                {links.map((link) => (
                  <button
                    key={link}
                    type="button"
                    onClick={() => {
                      if (heading === "Shop") applySearchFilter(link);
                      else if (link === "Delivery") setLocationOpen(true);
                      else if (link === "Moodboard") setWishlistOpen(true);
                      else setStoreOpen(true);
                    }}
                    className="nav-link w-fit text-left"
                  >
                    {link}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Delivery to & 7 shipping countries with flags */}
        <div className="border-t border-white/15 bg-[#052355]/70">
          <div className="mx-auto flex max-w-[1440px] flex-col gap-4 px-4 py-6 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.14em] text-[#ffe55c]">
                Delivery to · We ship to 7 countries
              </p>
              <p className="mt-1 text-sm text-blue-100">
                Currently delivering to <span className="font-bold text-white">{activeCountry.flag} {activeCountry.name} ({locationLabel})</span> · Currency: <span className="font-bold text-white">{currentCurrency.flag} {currentCurrency.code}</span>
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {SHIPPING_COUNTRIES.map((country) => {
                const selected = country.code === activeCountry.code;
                return (
                  <button
                    key={country.code}
                    type="button"
                    onClick={() => handleSelectCountry(country)}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-bold transition-colors ${
                      selected
                        ? "border-[#ffd800] bg-[#ffd800] text-[#082d70]"
                        : "border-white/20 bg-white/5 text-white hover:border-white/50 hover:bg-white/15"
                    }`}
                  >
                    <span className="text-base leading-none">{country.flag}</span>
                    <span>{country.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 px-4 py-4 text-center text-xs text-blue-200">
          © 2026 zzestybd · Built by Anqarion. Designed for everyday living.
        </div>
        <div className="select-none overflow-hidden px-3 pt-2 text-center sm:px-6">
          <p
            aria-hidden="true"
            className="translate-y-[16%] text-[17vw] font-black leading-[0.76] tracking-[-0.06em] text-white sm:text-[15vw] lg:text-[13vw]"
          >
            zzestybd
          </p>
        </div>
      </footer>

      {toast && (
        <div className="animate-toast-in fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-full bg-[#082d70] py-2.5 pl-4 pr-3 text-sm font-bold text-white shadow-2xl">
          <span>{toast.text}</span>
          {toast.action && (
            <button
              type="button"
              onClick={() => {
                const target = toast.action;
                setToast(null);
                if (target === "wishlist") setWishlistOpen(true);
                else setCartOpen(true);
              }}
              className="rounded-full bg-[#ffd800] px-3.5 py-1 text-xs font-black text-[#082d70]"
            >
              {toast.action === "wishlist" ? "View saved" : "View cart"}
            </button>
          )}
        </div>
      )}

      <ProductModal
        product={quickViewProduct}
        favorite={quickViewProduct ? favorites.includes(quickViewProduct.name) : false}
        formatPrice={(usd) => formatPrice(usd)}
        onToggleFavorite={toggleFavorite}
        onAddToCart={addToCart}
        onOpenFullPage={openProductPage}
        onClose={() => setQuickViewProduct(null)}
      />

      <CartDrawer
        open={cartOpen}
        items={cart}
        promoCode={promoCode}
        formatPrice={formatPrice}
        onApplyPromo={setPromoCode}
        onUpdateQty={updateCartQty}
        onRemove={removeFromCart}
        onClear={() => setCart([])}
        onCheckout={() => {
          setCartOpen(false);
          setCheckoutOpen(true);
        }}
        onClose={() => setCartOpen(false)}
      />

      <WishlistDrawer
        open={wishlistOpen}
        favoriteNames={favorites}
        formatPrice={(usd) => formatPrice(usd)}
        onToggleFavorite={toggleFavorite}
        onAddToCart={(product) => addToCart(product)}
        onOpenPage={openProductPage}
        onClose={() => setWishlistOpen(false)}
      />

      <CheckoutModal
        open={checkoutOpen}
        items={cart}
        promoCode={promoCode}
        defaultCityZip={locationLabel}
        userName={userName}
        formatPrice={formatPrice}
        onOrderComplete={() => {
          setCart([]);
          setPromoCode("");
        }}
        onClose={() => setCheckoutOpen(false)}
      />

      <LocationModal
        open={locationOpen}
        currentLocation={locationLabel}
        onSave={(loc) => {
          setLocationLabel(loc);
          localStorage.setItem("zzestybd-location-v1", loc);
        }}
        onSelectCountry={handleSelectCountry}
        onClose={() => setLocationOpen(false)}
      />

      <AccountModal
        open={accountOpen}
        userName={userName}
        onSignIn={(name) => {
          setUserName(name);
          localStorage.setItem("zesty-user-v1", name);
        }}
        onSignOut={() => {
          setUserName(null);
          localStorage.removeItem("zesty-user-v1");
        }}
        onClose={() => setAccountOpen(false)}
      />

      <StoreLocatorModal open={storeOpen} onClose={() => setStoreOpen(false)} />
    </div>
  );
}
