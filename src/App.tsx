import { useEffect, useMemo, useRef, useState } from "react";
import { AddToCartButton, PillExpandButton } from "./components/AnimatedControls";
import { CartDrawer, type CartItem } from "./components/CartDrawer";
import { CheckoutModal } from "./components/CheckoutModal";
import { AccountModal, LocationModal, StoreLocatorModal } from "./components/HeaderModals";
import { CircleArrowButton, Icon, renderHighlightedMatch, SmartImage } from "./components/Icons";
import { ProductModal } from "./components/ProductModal";
import { ProductPage } from "./components/ProductPage";
import { categories, getProductById, products, type Category, type Product } from "./data/catalog";
import { NavRow, useHideOnScroll, useRipple, useSkeleton } from "./motion";

function getProductIdFromPath(): string | null {
  const match = window.location.pathname.match(/^\/product\/([^/]+)\/?$/);
  return match ? decodeURIComponent(match[1]) : null;
}

function ProductCard({
  product,
  favorite,
  onFavorite,
  onAdd,
  onQuickView,
  onOpenPage,
}: {
  product: Product;
  favorite: boolean;
  onFavorite: () => void;
  onAdd: () => void;
  onQuickView: () => void;
  onOpenPage: () => void;
}) {
  const [loaded, setLoaded] = useState(false);
  const [ref, loading] = useSkeleton<HTMLElement>(loaded);

  return (
    <article className="reveal reveal-scale product-card group" ref={ref} data-loading={loading} data-in="">
      <div data-sk className="relative aspect-[4/4.5] overflow-hidden rounded-[18px] bg-white">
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
            className="h-full w-full object-cover group-hover:scale-[1.03]"
          />
        </button>
        <span className="pointer-events-none absolute left-3 top-3 bg-[#ffd800] px-2.5 py-1.5 text-[11px] font-black uppercase tracking-wide text-[#082d70]">
          {product.tag}
        </span>
        <button
          type="button"
          onClick={onFavorite}
          className={`icon-button heart-button absolute right-3 top-3 grid size-10 place-items-center rounded-full bg-white shadow-sm ${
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
          className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-black text-[#082d70] opacity-100 shadow-md transition-opacity duration-200 sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100"
        >
          <Icon name="eye" size={14} /> Quick view
        </button>
      </div>
      <div className="pt-4">
        <p data-sk className="w-fit text-xs font-bold uppercase tracking-wide text-[#667085]">
          {product.category}
        </p>
        <h3 data-sk className="mt-1 w-full text-lg font-black tracking-[-0.02em]">
          <button type="button" onClick={onOpenPage} className="text-left hover:text-[#074cbb]">
            {product.name}
          </button>
        </h3>
        <div data-sk className="mt-3 flex items-center justify-between gap-2">
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-black text-[#074cbb]">${product.price}</span>
            <span className="text-sm text-[#667085] line-through">${product.oldPrice}</span>
          </div>
          <AddToCartButton
            variant="dark"
            label="Add to cart"
            onClick={onAdd}
            className="min-w-[132px] rounded-xl"
          />
        </div>
      </div>
    </article>
  );
}

function CategoryCard({ category, onClick }: { category: Category; onClick: () => void }) {
  const [loaded, setLoaded] = useState(false);
  const [ref, loading] = useSkeleton<HTMLButtonElement>(loaded);

  return (
    <button
      ref={ref}
      data-loading={loading}
      onClick={onClick}
      className="reveal reveal-up category-card group flex flex-col rounded-[18px] border border-[#e4e7ec] bg-white p-3 text-left hover:border-[#074cbb]"
    >
      <div data-sk className="relative aspect-[16/10] w-full overflow-hidden rounded-[12px] bg-[#eef2f6]">
        <SmartImage src={category.image} alt="" onReady={() => setLoaded(true)} className="h-full w-full object-cover group-hover:scale-105" />
        <span className="absolute left-2.5 top-2.5 rounded-full bg-[#ffd800] px-2.5 py-0.5 text-[11px] font-black text-[#082d70]">
          {category.number}
        </span>
      </div>
      <span data-sk className="mt-3 flex items-center justify-between gap-2 text-sm font-black text-[#082d70] sm:text-base">
        <span>{category.label}</span>
        <Icon name="arrow" size={17} className="shrink-0" />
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
  const [locationLabel, setLocationLabel] = useState("Brooklyn, 11201");
  const [userName, setUserName] = useState<string | null>(() => localStorage.getItem("zesty-user-v1"));

  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [activeProductId, setActiveProductId] = useState<string | null>(() => getProductIdFromPath());
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [locationOpen, setLocationOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [storeOpen, setStoreOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const searchBoxRef = useRef<HTMLDivElement>(null);
  const mobileSearchBoxRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart]);
  const activeProduct = useMemo(() => (activeProductId ? getProductById(activeProductId) ?? null : null), [activeProductId]);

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
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-in", "");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );

    document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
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
    };
    document.addEventListener("mousedown", handlePointerDown);
    return () => document.removeEventListener("mousedown", handlePointerDown);
  }, []);

  useRipple();
  const scrolledDown = useHideOnScroll();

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
    setFavorites((current) =>
      current.includes(name) ? current.filter((item) => item !== name) : [...current, name],
    );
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
    setToast(`Added ${quantity}× ${product.name} to cart`);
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
    if (item === "Shop all" || item === "Rooms" || item === "Ideas & inspiration") {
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

  return (
    <div className="min-h-screen bg-white text-[#101828]">
      <div className="bg-[#ffd800] px-4 py-2 text-center text-[13px] font-bold tracking-tight text-[#082d70]">
        Free delivery on orders over $75 · Easy returns for 30 days
      </div>

      <header className="pointer-events-none sticky top-0 z-40">
        <div className="pointer-events-auto relative z-10 bg-[#074cbb] text-white">
          <div className="flex h-[64px] w-full items-center gap-3 px-3 sm:px-5 md:h-[72px] lg:gap-4 lg:px-6">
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
              aria-label="Zesty home"
            >
              <span className="grid size-9 place-items-center rounded-full bg-[#ffd800] text-base font-black text-[#074cbb]">
                Z
              </span>
              <span className="text-[21px] font-black tracking-[-0.04em]">zesty</span>
            </a>

            <button
              type="button"
              onClick={() => setLocationOpen(true)}
              className="nav-action hidden h-10 items-center gap-2 border-l border-white/25 pl-4 pr-2 text-left text-sm font-semibold lg:flex"
            >
              <Icon name="location" size={19} />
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
                    placeholder="Search furniture, lamps, kitchen..."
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
                          <p className="text-[11px] font-black uppercase tracking-wider text-[#667085]">Popular searches</p>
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
                                  {item.category} · ${item.price}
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

            <div className="ml-auto flex items-center gap-2 md:ml-0">
              <button
                type="button"
                onClick={() => setAccountOpen(true)}
                className="nav-action flex items-center gap-2 px-2 text-sm font-semibold"
                aria-label="Account"
              >
                <Icon name="user" />
                <span className="hidden xl:inline">{userName ? `Hi, ${userName}` : "Hi, sign in"}</span>
              </button>
              <button
                type="button"
                onClick={() => setCartOpen(true)}
                className="nav-action relative flex items-center gap-2 px-2 text-sm font-semibold"
                aria-label={`Cart with ${cartCount} items`}
              >
                <Icon name="bag" size={25} />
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
            <div className="relative z-50 overflow-hidden rounded-2xl bg-white text-[#101828] shadow-[0_8px_24px_rgba(6,43,104,0.22)]">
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
                  placeholder="Search furniture, lamps, kitchen..."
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
                      <p className="text-[11px] font-black uppercase tracking-wider text-[#667085]">Popular searches</p>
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
                            <p className="text-xs text-[#98a2b3]">{item.category} · ${item.price}</p>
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
        </div>

        <NavRow
          open={menuOpen}
          hidden={scrolledDown}
          icon={<Icon name="menu" size={19} />}
          onSelect={handleNavSelect}
        />
      </header>

      <main>
        {activeProduct ? (
          <ProductPage
            product={activeProduct}
            favorite={favorites.includes(activeProduct.name)}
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
              <div className="relative min-h-[480px] overflow-hidden rounded-[20px] lg:col-span-9 lg:min-h-[550px]">
                <SmartImage
                  src="/assets/home-hero.png"
                  alt="Bright living room with a blue sofa and yellow accent chair"
                  className="absolute inset-0 h-full w-full object-cover"
                  eager
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#071b3b]/75 via-[#071b3b]/20 to-transparent" />
                <div className="relative flex h-full max-w-[570px] flex-col items-start justify-end p-7 text-white sm:p-10 lg:p-14">
                  <span className="mb-auto rounded-sm bg-[#ffd800] px-3 py-1.5 text-xs font-black uppercase tracking-[0.12em] text-[#082d70]">
                    Fresh spaces · better prices
                  </span>
                  <p className="mb-3 text-sm font-bold uppercase tracking-[0.14em] text-[#ffe55c]">The home refresh event</p>
                  <h1 className="text-[44px] font-black leading-[0.95] tracking-[-0.05em] sm:text-[62px]">
                    Big style for real life.
                  </h1>
                  <p className="mt-5 max-w-md text-base leading-7 text-white/90 sm:text-lg">
                    Thoughtful furniture and everyday essentials made to work hard, look good, and cost less.
                  </p>
                  <button
                    type="button"
                    onClick={scrollToShop}
                    className="btn-lift btn-arrow mt-7 flex h-12 items-center gap-3 rounded-full bg-[#ffd800] px-6 font-black text-[#082d70]"
                  >
                    Shop the event <Icon name="arrow" size={20} />
                  </button>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:col-span-3 lg:grid-cols-1">
                <article className="promo-card flex min-h-[265px] flex-col justify-between rounded-[20px] bg-[#ffd800] p-7 text-[#082d70]">
                  <p className="text-xs font-black uppercase tracking-[0.13em]">Zesty members</p>
                  <div>
                    <h2 className="max-w-[240px] text-3xl font-black leading-[1.02] tracking-[-0.04em]">Save 20% on storage</h2>
                    <CircleArrowButton
                      onClick={() => applySearchFilter("Storage")}
                      ariaLabel="Shop storage"
                      className="mt-5 size-12 text-[#082d70] [--circle-fill-ink:#ffd800]"
                    />
                  </div>
                </article>
                <article className="promo-card flex min-h-[265px] flex-col justify-between rounded-[20px] bg-[#073c92] p-7 text-white">
                  <p className="text-xs font-black uppercase tracking-[0.13em] text-[#ffe55c]">Pickup today</p>
                  <div>
                    <h2 className="max-w-[240px] text-3xl font-black leading-[1.02] tracking-[-0.04em]">Ready when you are.</h2>
                    <p className="mt-3 text-sm leading-6 text-blue-100">Order online, collect at your local store.</p>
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

            <section className="reveal reveal-up border-y border-[#d0d5dd] bg-[#f8fafc]">
              <div className="mx-auto grid max-w-[1440px] divide-y divide-[#d0d5dd] px-4 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-6 lg:px-8">
                {[
                  ["Fast your way", "Delivery, pickup, or ship to home"],
                  ["Prices you’ll love", "Great value across every room"],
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

            <section className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
              <div className="reveal reveal-up mb-8 flex items-end justify-between gap-4">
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
                    onClick={() => applySearchFilter(category.label)}
                  />
                ))}
              </div>
            </section>

            <section id="shop" className="bg-[#f3f6fa] py-14 lg:py-20">
              <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
                <div className="reveal reveal-up mb-8 flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <p className="mb-2 text-xs font-black uppercase tracking-[0.14em] text-[#0067e8]">Top picks this week</p>
                    <h2 className="text-3xl font-black tracking-[-0.04em] sm:text-4xl">
                      {query ? `Results for “${query}”` : "Great finds, right now"}
                    </h2>
                  </div>
                  {query && (
                    <button type="button" onClick={() => setQuery("")} className="nav-link text-sm font-bold">
                      Clear search
                    </button>
                  )}
                </div>

                {filteredProducts.length ? (
                  <div className="grid gap-x-4 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
                    {filteredProducts.map((product) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        favorite={favorites.includes(product.name)}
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
                    <p className="mt-2 text-[#667085]">Try furniture, kitchen, electronics, outdoor, or storage.</p>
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
              <article className="reveal reveal-left relative min-h-[460px] overflow-hidden rounded-[20px]">
                <SmartImage
                  src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=90"
                  alt="Warm modern kitchen"
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-8 text-white">
                  <p className="text-sm font-bold">A kitchen that works harder</p>
                  <h2 className="mt-2 max-w-lg text-4xl font-black leading-none tracking-[-0.04em]">Small upgrades, big difference.</h2>
                  <button type="button" onClick={() => applySearchFilter("Kitchen")} className="btn-arrow mt-5 flex items-center gap-2 font-bold">
                    Get inspired <Icon name="arrow" />
                  </button>
                </div>
              </article>
              <article className="reveal reveal-right flex min-h-[460px] flex-col justify-between rounded-[20px] bg-[#ffd800] p-8 text-[#082d70] sm:p-12">
                <div className="flex items-center justify-between border-b border-[#082d70]/25 pb-5">
                  <p className="text-xs font-black uppercase tracking-[0.14em]">The Zesty edit · 01</p>
                  <span className="text-sm font-bold">Living room</span>
                </div>
                <div>
                  <p className="max-w-md text-[40px] font-black leading-[0.98] tracking-[-0.05em] sm:text-[52px]">
                    Color, comfort, and room to be yourself.
                  </p>
                  <CircleArrowButton
                    onClick={() => applySearchFilter("Furniture")}
                    ariaLabel="Read the living room edit"
                    size={22}
                    className="mt-8 size-14 text-[#082d70] [--circle-fill-ink:#ffd800]"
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
            <div className="flex items-center gap-2 text-2xl font-black tracking-[-0.04em]">
              <span className="grid size-10 place-items-center rounded-full bg-[#ffd800] text-[#074cbb]">Z</span> zesty
            </div>
            <p className="mt-4 max-w-xs text-sm leading-6 text-blue-100">Good design, useful things, and fair prices for every kind of home.</p>
          </div>
          {[
            ["Shop", "Furniture", "Kitchen", "Electronics"],
            ["Help", "Contact us", "Delivery", "Returns"],
            ["About", "Our story", "Sustainability", "Careers"],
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
        <div className="border-t border-white/20 px-4 py-4 text-center text-xs text-blue-200">
          © 2026 Zesty Home · Built by Anqarion. Designed for everyday living.
        </div>
        <div className="select-none overflow-hidden px-3 pt-2 text-center sm:px-6">
          <p
            aria-hidden="true"
            className="translate-y-[16%] text-[24vw] font-black leading-[0.76] tracking-[-0.06em] text-white sm:text-[20vw] lg:text-[18vw]"
          >
            Zesty
          </p>
        </div>
      </footer>

      {toast && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-full bg-[#082d70] py-2.5 pl-4 pr-2.5 text-sm font-bold text-white shadow-2xl">
          <span>{toast}</span>
          <button
            type="button"
            onClick={() => {
              setToast(null);
              setCartOpen(true);
            }}
            className="rounded-full bg-[#ffd800] px-3.5 py-1 text-xs font-black text-[#082d70]"
          >
            View cart
          </button>
        </div>
      )}

      <ProductModal
        product={quickViewProduct}
        favorite={quickViewProduct ? favorites.includes(quickViewProduct.name) : false}
        onToggleFavorite={toggleFavorite}
        onAddToCart={addToCart}
        onOpenFullPage={openProductPage}
        onClose={() => setQuickViewProduct(null)}
      />

      <CartDrawer
        open={cartOpen}
        items={cart}
        promoCode={promoCode}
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

      <CheckoutModal
        open={checkoutOpen}
        items={cart}
        promoCode={promoCode}
        defaultCityZip={locationLabel}
        userName={userName}
        onOrderComplete={() => {
          setCart([]);
          setPromoCode("");
        }}
        onClose={() => setCheckoutOpen(false)}
      />

      <LocationModal
        open={locationOpen}
        currentLocation={locationLabel}
        onSave={setLocationLabel}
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
