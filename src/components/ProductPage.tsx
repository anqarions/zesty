import { useEffect, useState } from "react";
import { products, type Product } from "../data/catalog";
import { AddToCartButton } from "./AnimatedControls";
import { Icon, SmartImage } from "./Icons";

export function ProductPage({
  product,
  favorite,
  formatPrice,
  onToggleFavorite,
  onAddToCart,
  onBuyNow,
  onBack,
  onSelectCategory,
  onSelectProduct,
}: {
  product: Product;
  favorite: boolean;
  formatPrice: (usd: number) => string;
  onToggleFavorite: (name: string) => void;
  onAddToCart: (product: Product, color: string, quantity: number) => void;
  onBuyNow: (product: Product, color: string, quantity: number) => void;
  onBack: () => void;
  onSelectCategory: (category: string) => void;
  onSelectProduct: (product: Product) => void;
}) {
  const [selectedColor, setSelectedColor] = useState(product.colors[0] ?? "Default");
  const [activeImage, setActiveImage] = useState(product.gallery[0] ?? product.image);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setSelectedColor(product.colors[0] ?? "Default");
    setActiveImage(product.gallery[0] ?? product.image);
    setQuantity(1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [product]);

  const related = products
    .filter((p) => p.id !== product.id)
    .sort((a, b) => (a.category === product.category ? -1 : b.category === product.category ? 1 : 0))
    .slice(0, 4);

  const savings = product.oldPrice - product.price;

  return (
    <div key={product.id} className="animate-page-in mx-auto max-w-[1440px] px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs font-bold text-[#667085]">
        <button type="button" onClick={onBack} className="inline-flex items-center gap-1.5 text-[#074cbb] hover:underline">
          <Icon name="arrow-left" size={15} /> Back to shop
        </button>
        <span>/</span>
        <button type="button" onClick={() => onSelectCategory(product.category)} className="hover:text-[#074cbb] hover:underline">
          {product.category}
        </button>
        <span>/</span>
        <span className="text-[#101828]">{product.name}</span>
      </nav>

      <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <div className="relative aspect-[4/3.6] overflow-hidden rounded-[22px] bg-[#f3f6fa]">
            <SmartImage src={activeImage || product.image} alt={product.name} className="h-full w-full object-cover" eager />
            <span className="absolute left-4 top-4 bg-[#ffd800] px-3 py-1.5 text-xs font-black uppercase tracking-wide text-[#082d70]">
              {product.tag}
            </span>
          </div>

          {product.gallery.length > 1 && (
            <div className="mt-4 grid grid-cols-4 gap-3 sm:grid-cols-5">
              {product.gallery.map((img, i) => (
                <button
                  key={img + i}
                  type="button"
                  onClick={() => setActiveImage(img)}
                  aria-label={`Select gallery image ${i + 1}`}
                  className={`relative aspect-square overflow-hidden rounded-2xl border-2 bg-[#f3f6fa] transition-all ${
                    activeImage === img ? "border-[#074cbb] shadow-md" : "border-transparent opacity-75 hover:opacity-100"
                  }`}
                >
                  <img src={img} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col lg:col-span-5">
          <div className="flex items-center justify-between gap-3">
            <span className="rounded-full bg-[#e8f1fe] px-3 py-1 text-xs font-black uppercase tracking-wider text-[#074cbb]">
              {product.category}
            </span>
            <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#082d70]">
              <Icon name="star" size={16} className="fill-[#ffd800] text-[#ffd800]" />
              {product.rating} · {product.reviewCount} reviews
            </span>
          </div>

          <h1 className="mt-3 text-3xl font-black tracking-[-0.04em] text-[#101828] sm:text-4xl">{product.name}</h1>

          <div className="mt-4 flex items-baseline gap-3">
            <span className="text-4xl font-black text-[#074cbb]">{formatPrice(product.price)}</span>
            <span className="text-lg text-[#667085] line-through">{formatPrice(product.oldPrice)}</span>
            {savings > 0 && (
              <span className="rounded-full bg-[#ffd800] px-3 py-1 text-xs font-black text-[#082d70]">
                Save {formatPrice(savings)}
              </span>
            )}
          </div>

          <p className="mt-5 text-base leading-7 text-[#475467]">{product.description}</p>

          <div className="mt-6">
            <p className="text-xs font-black uppercase tracking-wider text-[#082d70]">
              Finish / Color: <span className="text-[#074cbb]">{selectedColor}</span>
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {product.colors.map((color) => (
                <button
                  key={color}
                  type="button"
                  onClick={() => setSelectedColor(color)}
                  className={`rounded-full border px-4 py-2 text-sm font-bold transition-colors ${
                    selectedColor === color
                      ? "border-[#074cbb] bg-[#074cbb] text-white"
                      : "border-[#d0d5dd] bg-white text-[#101828] hover:border-[#074cbb]"
                  }`}
                >
                  {color}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <div className="flex h-12 items-center rounded-full border border-[#d0d5dd] bg-[#f8fafc] px-1.5">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="grid size-9 place-items-center rounded-full text-[#101828] hover:bg-white"
              >
                <Icon name="minus" size={16} />
              </button>
              <span className="w-10 text-center text-sm font-black">{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                aria-label="Increase quantity"
                className="grid size-9 place-items-center rounded-full text-[#101828] hover:bg-white"
              >
                <Icon name="plus" size={16} />
              </button>
            </div>

            <AddToCartButton
              variant="dark"
              label={`Add to cart · ${formatPrice(product.price * quantity)}`}
              onClick={() => onAddToCart(product, selectedColor, quantity)}
              className="h-12 flex-1 rounded-full"
            />

            <button
              type="button"
              onClick={() => onToggleFavorite(product.name)}
              aria-label={`Favorite ${product.name}`}
              aria-pressed={favorite}
              className={`icon-button heart-button grid size-12 shrink-0 place-items-center rounded-full border border-[#d0d5dd] bg-white ${
                favorite ? "text-[#0067e8]" : "text-[#101828]"
              }`}
            >
              <Icon name="heart" size={20} />
            </button>
          </div>

          <button
            type="button"
            onClick={() => onBuyNow(product, selectedColor, quantity)}
            className="btn-lift mt-3 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#ffd800] px-6 text-sm font-black text-[#082d70]"
          >
            Buy now · Express checkout <Icon name="arrow" size={18} />
          </button>

          <div className="mt-7 space-y-4 rounded-[18px] border border-[#e4e7ec] bg-[#f8fafc] p-5">
            <h2 className="text-sm font-black uppercase tracking-wider text-[#082d70]">Product details</h2>
            <ul className="space-y-2 text-sm text-[#475467]">
              {product.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Icon name="check" size={17} className="mt-0.5 shrink-0 text-[#074cbb]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="grid gap-3 border-t border-[#e4e7ec] pt-4 text-xs sm:grid-cols-2">
              <div>
                <p className="font-bold uppercase tracking-wide text-[#667085]">Dimensions</p>
                <p className="mt-1 font-bold text-[#101828]">{product.dimensions}</p>
              </div>
              <div>
                <p className="font-bold uppercase tracking-wide text-[#667085]">Materials</p>
                <p className="mt-1 font-bold text-[#101828]">{product.material}</p>
              </div>
            </div>
            <div className="grid gap-3 border-t border-[#e4e7ec] pt-4 text-xs font-semibold text-[#082d70] sm:grid-cols-2">
              <div className="flex items-center gap-2">
                <Icon name="truck" size={16} className="text-[#074cbb]" />
                Free delivery over {formatPrice(75)}
              </div>
              <div className="flex items-center gap-2">
                <Icon name="shield" size={16} className="text-[#074cbb]" />
                30-day easy returns
              </div>
            </div>
          </div>
        </div>
      </div>

      <section className="mt-16 border-t border-[#eaecf0] pt-12">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.14em] text-[#0067e8]">Keep exploring</p>
            <h2 className="mt-1 text-2xl font-black tracking-[-0.03em] text-[#101828]">You might also like</h2>
          </div>
          <button type="button" onClick={onBack} className="btn-arrow inline-flex items-center gap-2 text-sm font-black text-[#074cbb]">
            All products <Icon name="arrow" size={16} />
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {related.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectProduct(item)}
              className="product-card group rounded-[18px] border border-[#eaecf0] bg-white p-3 text-left"
            >
              <div className="relative aspect-[4/4] overflow-hidden rounded-[14px] bg-[#f3f6fa]">
                <SmartImage src={item.image} alt={item.name} className="h-full w-full object-cover group-hover:scale-[1.03]" />
              </div>
              <p className="mt-3 text-xs font-bold uppercase tracking-wide text-[#667085]">{item.category}</p>
              <h3 className="mt-0.5 text-base font-black text-[#101828]">{item.name}</h3>
              <div className="mt-1.5 flex items-baseline gap-2">
                <span className="text-base font-black text-[#074cbb]">{formatPrice(item.price)}</span>
                <span className="text-xs text-[#667085] line-through">{formatPrice(item.oldPrice)}</span>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
