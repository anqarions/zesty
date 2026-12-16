import { useEffect, useState } from "react";
import type { Product } from "../data/catalog";
import { AddToCartButton } from "./AnimatedControls";
import { Icon, SmartImage } from "./Icons";

export function ProductModal({
  product,
  favorite,
  formatPrice,
  onToggleFavorite,
  onAddToCart,
  onOpenFullPage,
  onClose,
}: {
  product: Product | null;
  favorite: boolean;
  formatPrice: (usd: number) => string;
  onToggleFavorite: (name: string) => void;
  onAddToCart: (product: Product, color: string, quantity: number) => void;
  onOpenFullPage: (product: Product) => void;
  onClose: () => void;
}) {
  const [selectedColor, setSelectedColor] = useState("");
  const [activeImage, setActiveImage] = useState("");
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (!product) return;
    setSelectedColor(product.colors[0] ?? "Default");
    setActiveImage(product.gallery[0] ?? product.image);
    setQuantity(1);
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [product, onClose]);

  if (!product) return null;

  const savings = product.oldPrice - product.price;

  return (
    <div
      className="animate-backdrop-in fixed inset-0 z-50 flex items-end justify-center bg-[#061838]/55 p-0 backdrop-blur-xs sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`${product.name} quick view`}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="animate-modal-in mobile-sheet-in relative grid max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-t-[26px] bg-white shadow-[0_28px_80px_rgba(6,24,56,0.38)] sm:rounded-[24px] md:grid-cols-2">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product popup"
          className="icon-button absolute right-4 top-4 z-20 grid size-10 place-items-center rounded-full bg-white/90 text-[#101828] shadow-sm hover:bg-white"
        >
          <Icon name="close" size={19} />
        </button>

        <div className="bg-[#f3f6fa] p-5 sm:p-6">
          <div className="relative aspect-[4/4.2] overflow-hidden rounded-[18px] bg-white">
            <SmartImage src={activeImage || product.image} alt={product.name} className="h-full w-full object-cover" eager />
            <span className="absolute left-3 top-3 bg-[#ffd800] px-2.5 py-1.5 text-[11px] font-black uppercase tracking-wide text-[#082d70]">
              {product.tag}
            </span>
          </div>

          {product.gallery.length > 1 && (
            <div className="mt-3 flex gap-2.5 overflow-x-auto pb-1">
              {product.gallery.map((img, i) => (
                <button
                  key={img + i}
                  type="button"
                  onClick={() => setActiveImage(img)}
                  aria-label={`View image ${i + 1}`}
                  className={`relative size-16 shrink-0 overflow-hidden rounded-xl border-2 bg-white transition-all ${
                    activeImage === img ? "border-[#074cbb] shadow-sm" : "border-transparent opacity-75 hover:opacity-100"
                  }`}
                >
                  <img src={img} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col p-6 sm:p-8">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0067e8]">
            <span>{product.category}</span>
            <span>·</span>
            <span className="inline-flex items-center gap-1 text-[#082d70]">
              <Icon name="star" size={14} className="fill-[#ffd800] text-[#ffd800]" />
              {product.rating} ({product.reviewCount})
            </span>
          </div>

          <h2 className="mt-2 text-2xl font-black tracking-[-0.03em] text-[#101828] sm:text-3xl">{product.name}</h2>

          <div className="mt-3 flex items-baseline gap-2.5">
            <span className="text-3xl font-black text-[#074cbb]">{formatPrice(product.price)}</span>
            <span className="text-base text-[#667085] line-through">{formatPrice(product.oldPrice)}</span>
            {savings > 0 && (
              <span className="rounded-full bg-[#e8f1fe] px-2.5 py-0.5 text-xs font-extrabold text-[#074cbb]">
                Save {formatPrice(savings)}
              </span>
            )}
          </div>

          <p className="mt-4 text-sm leading-6 text-[#475467]">{product.description}</p>

          <div className="mt-5">
            <p className="text-xs font-extrabold uppercase tracking-wide text-[#082d70]">
              Finish / Color: <span className="text-[#074cbb]">{selectedColor}</span>
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {product.colors.map((color) => (
                <button
                  key={color}
                  type="button"
                  onClick={() => setSelectedColor(color)}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-bold transition-colors ${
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

          <div className="mt-5 flex items-center gap-3">
            <div className="flex h-12 items-center rounded-full border border-[#d0d5dd] bg-[#f8fafc] px-1">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="grid size-9 place-items-center rounded-full text-[#101828] hover:bg-white"
              >
                <Icon name="minus" size={16} />
              </button>
              <span className="w-8 text-center text-sm font-black">{quantity}</span>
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
              onClick={() => {
                onAddToCart(product, selectedColor, quantity);
                window.setTimeout(onClose, 950);
              }}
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
              <Icon name="heart" size={19} />
            </button>
          </div>

          <ul className="mt-5 space-y-1.5 border-t border-[#eaecf0] pt-4 text-xs font-medium text-[#475467]">
            {product.highlights.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <Icon name="check" size={15} className="shrink-0 text-[#074cbb]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenFullPage(product);
            }}
            className="btn-arrow mt-auto inline-flex w-fit items-center gap-2 pt-5 text-sm font-black text-[#074cbb] hover:underline"
          >
            View full product page <Icon name="arrow" size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
