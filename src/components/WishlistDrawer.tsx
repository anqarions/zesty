import { useEffect, useState } from "react";
import { products, type Product } from "../data/catalog";
import { Icon } from "./Icons";

export function WishlistDrawer({
  open,
  favoriteNames,
  formatPrice,
  onToggleFavorite,
  onAddToCart,
  onOpenPage,
  onClose,
}: {
  open: boolean;
  favoriteNames: string[];
  formatPrice: (usd: number) => string;
  onToggleFavorite: (name: string) => void;
  onAddToCart: (product: Product) => void;
  onOpenPage: (product: Product) => void;
  onClose: () => void;
}) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const savedProducts = products.filter((p) => favoriteNames.includes(p.name));

  const copyMoodboard = () => {
    const summary = savedProducts.map((p) => `${p.name} (${formatPrice(p.price)})`).join(", ");
    navigator.clipboard?.writeText(`My zzestybd Moodboard: ${summary}`).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div
      className="animate-backdrop-in fixed inset-0 z-50 flex justify-end bg-[#061838]/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Saved moodboard"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="animate-drawer-in flex h-full w-full max-w-md flex-col bg-white shadow-[-20px_0_60px_rgba(6,24,56,0.28)]">
        <div className="flex items-center justify-between border-b border-[#eaecf0] px-6 py-4">
          <div className="flex items-center gap-2.5">
            <span className="grid size-9 place-items-center rounded-full bg-[#e8f1fe] text-[#074cbb]">
              <Icon name="heart" size={19} />
            </span>
            <div>
              <h2 className="text-lg font-black tracking-tight text-[#101828]">Saved Moodboard</h2>
              <p className="text-xs font-semibold text-[#667085]">
                {savedProducts.length} {savedProducts.length === 1 ? "saved item" : "saved items"}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close saved items"
            className="grid size-9 place-items-center rounded-full text-[#475467] hover:bg-[#f2f4f7]"
          >
            <Icon name="close" size={19} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {savedProducts.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <span className="grid size-16 place-items-center rounded-full bg-[#f3f6fa] text-[#074cbb]">
                <Icon name="heart" size={28} />
              </span>
              <h3 className="mt-4 text-lg font-black text-[#101828]">Build your moodboard</h3>
              <p className="mt-1 max-w-xs text-sm text-[#667085]">
                Tap the heart icon on any find to save ideas, compare looks, or share your list later.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="btn-lift mt-6 rounded-full bg-[#074cbb] px-6 py-3 text-sm font-black text-white"
              >
                Explore finds
              </button>
            </div>
          ) : (
            <div className="space-y-3.5">
              {savedProducts.map((item) => (
                <div key={item.id} className="flex gap-3.5 rounded-2xl border border-[#eaecf0] bg-white p-3">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenPage(item);
                    }}
                    className="size-20 shrink-0 overflow-hidden rounded-xl bg-[#f3f6fa]"
                  >
                    <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                  </button>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onOpenPage(item);
                        }}
                        className="truncate text-left text-sm font-black text-[#101828] hover:text-[#074cbb]"
                      >
                        {item.name}
                      </button>
                      <button
                        type="button"
                        onClick={() => onToggleFavorite(item.name)}
                        aria-label={`Remove ${item.name} from saved`}
                        className="rounded-lg p-1 text-[#98a2b3] hover:bg-[#fef2f2] hover:text-[#d92d20]"
                      >
                        <Icon name="close" size={15} />
                      </button>
                    </div>
                    <p className="text-xs font-semibold text-[#667085]">
                      {item.category} · <span className="font-black text-[#074cbb]">{formatPrice(item.price)}</span>
                    </p>
                    <div className="mt-auto flex items-center gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => onAddToCart(item)}
                        className="rounded-full bg-[#074cbb] px-3.5 py-1.5 text-xs font-black text-white hover:bg-[#063b90]"
                      >
                        + Add to cart
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {savedProducts.length > 0 && (
          <div className="border-t border-[#eaecf0] bg-[#f8fafc] px-6 py-4">
            <button
              type="button"
              onClick={copyMoodboard}
              className="btn-lift h-11 w-full rounded-full bg-[#ffd800] text-sm font-black text-[#082d70]"
            >
              {copied ? "Moodboard copied!" : "Copy moodboard list"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
