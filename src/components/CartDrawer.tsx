import { useEffect, useState } from "react";
import { Icon } from "./Icons";

export interface CartItem {
  id: string;
  name: string;
  price: number;
  oldPrice: number;
  image: string;
  color: string;
  quantity: number;
}

export function getCartTotals(items: CartItem[], promoCode: string) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const cleanCode = promoCode.trim().toUpperCase();
  let discount = 0;
  if (cleanCode === "ZESTY20") {
    discount = Math.round(subtotal * 0.2 * 100) / 100;
  } else if (cleanCode === "SAVE10" && subtotal >= 30) {
    discount = 10;
  }
  const afterDiscount = Math.max(0, subtotal - discount);
  const freeShippingThreshold = 75;
  const shipping = items.length === 0 || afterDiscount >= freeShippingThreshold ? 0 : 8.95;
  const total = Math.round((afterDiscount + shipping) * 100) / 100;
  return { subtotal, discount, shipping, total, freeShippingThreshold, afterDiscount };
}

export function CartDrawer({
  open,
  items,
  promoCode,
  formatPrice,
  onApplyPromo,
  onUpdateQty,
  onRemove,
  onClear,
  onCheckout,
  onClose,
}: {
  open: boolean;
  items: CartItem[];
  promoCode: string;
  formatPrice: (usd: number, exact?: boolean) => string;
  onApplyPromo: (code: string) => void;
  onUpdateQty: (id: string, color: string, delta: number) => void;
  onRemove: (id: string, color: string) => void;
  onClear: () => void;
  onCheckout: () => void;
  onClose: () => void;
}) {
  const [promoInput, setPromoInput] = useState(promoCode);
  const [promoMessage, setPromoMessage] = useState("");

  useEffect(() => {
    setPromoInput(promoCode);
  }, [promoCode]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const { subtotal, discount, shipping, total, freeShippingThreshold, afterDiscount } = getCartTotals(items, promoCode);
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - afterDiscount);
  const progress = Math.min(100, Math.round((afterDiscount / freeShippingThreshold) * 100));
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const handlePromoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = promoInput.trim().toUpperCase();
    if (!clean) {
      onApplyPromo("");
      setPromoMessage("");
      return;
    }
    if (clean === "ZESTY20" || clean === "SAVE10") {
      onApplyPromo(clean);
      setPromoMessage(clean === "ZESTY20" ? "20% off applied!" : `${formatPrice(10)} off applied (min ${formatPrice(30)})!`);
    } else {
      setPromoMessage("Try ZESTY20 or SAVE10");
    }
  };

  return (
    <div
      className="animate-backdrop-in fixed inset-0 z-50 flex justify-end bg-[#061838]/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping cart"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="animate-drawer-in flex h-full w-full max-w-md flex-col bg-white shadow-[-20px_0_60px_rgba(6,24,56,0.28)]">
        <div className="flex items-center justify-between border-b border-[#eaecf0] px-6 py-4">
          <div className="flex items-center gap-2.5">
            <span className="grid size-9 place-items-center rounded-full bg-[#e8f1fe] text-[#074cbb]">
              <Icon name="bag" size={19} />
            </span>
            <div>
              <h2 className="text-lg font-black tracking-tight text-[#101828]">Your Cart</h2>
              <p className="text-xs font-semibold text-[#667085]">{totalCount} {totalCount === 1 ? "item" : "items"}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close cart"
            className="grid size-9 place-items-center rounded-full text-[#475467] hover:bg-[#f2f4f7]"
          >
            <Icon name="close" size={19} />
          </button>
        </div>

        <div className="border-b border-[#eaecf0] bg-[#f8fafc] px-6 py-3">
          <p className="text-xs font-bold text-[#082d70]">
            {remainingForFreeShipping === 0
              ? "You unlocked FREE delivery!"
              : `Add ${formatPrice(remainingForFreeShipping, true)} more for FREE delivery`}
          </p>
          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#e4e7ec]">
            <div
              className="h-full rounded-full bg-[#074cbb] transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <span className="grid size-16 place-items-center rounded-full bg-[#f3f6fa] text-[#074cbb]">
                <Icon name="bag" size={28} />
              </span>
              <h3 className="mt-4 text-lg font-black text-[#101828]">Your cart is empty</h3>
              <p className="mt-1 max-w-xs text-sm text-[#667085]">
                Explore furniture, kitchenware, and everyday essentials to get started.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="btn-lift mt-6 rounded-full bg-[#074cbb] px-6 py-3 text-sm font-black text-white"
              >
                Start shopping
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={`${item.id}-${item.color}`}
                  className="flex gap-3.5 rounded-2xl border border-[#eaecf0] bg-white p-3"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="size-20 shrink-0 rounded-xl bg-[#f3f6fa] object-cover"
                  />
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="truncate text-sm font-black text-[#101828]">{item.name}</h3>
                        <p className="text-xs font-semibold text-[#667085]">{item.color}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemove(item.id, item.color)}
                        aria-label={`Remove ${item.name}`}
                        className="rounded-lg p-1 text-[#98a2b3] hover:bg-[#fef2f2] hover:text-[#d92d20]"
                      >
                        <Icon name="trash" size={16} />
                      </button>
                    </div>

                    <div className="mt-auto flex items-center justify-between pt-2">
                      <div className="flex items-center rounded-full border border-[#d0d5dd] bg-[#f8fafc]">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, item.color, -1)}
                          aria-label={`Decrease ${item.name} quantity`}
                          className="grid size-7 place-items-center rounded-full text-[#101828] hover:bg-white"
                        >
                          <Icon name="minus" size={13} />
                        </button>
                        <span className="w-7 text-center text-xs font-black">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, item.color, 1)}
                          aria-label={`Increase ${item.name} quantity`}
                          className="grid size-7 place-items-center rounded-full text-[#101828] hover:bg-white"
                        >
                          <Icon name="plus" size={13} />
                        </button>
                      </div>

                      <div className="text-right">
                        <span className="text-sm font-black text-[#074cbb]">
                          {formatPrice(item.price * item.quantity, true)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              <button
                type="button"
                onClick={onClear}
                className="text-xs font-bold text-[#667085] hover:text-[#d92d20] hover:underline"
              >
                Clear cart
              </button>
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-[#eaecf0] bg-[#f8fafc] px-6 py-5">
            <form onSubmit={handlePromoSubmit} className="flex gap-2">
              <input
                type="text"
                value={promoInput}
                onChange={(e) => setPromoInput(e.target.value)}
                placeholder="Promo code (e.g. ZESTY20)"
                className="h-11 flex-1 rounded-xl border border-[#d0d5dd] bg-white px-3 text-base font-semibold text-[#101828] outline-none focus:border-[#074cbb] md:h-10 md:text-xs"
              />
              <button
                type="submit"
                className="h-10 rounded-xl bg-[#082d70] px-4 text-xs font-black text-white hover:bg-[#074cbb]"
              >
                Apply
              </button>
            </form>
            {promoMessage && (
              <p className="mt-1.5 text-xs font-bold text-[#074cbb]">{promoMessage}</p>
            )}

            <div className="mt-4 space-y-1.5 text-sm">
              <div className="flex justify-between text-[#475467]">
                <span>Subtotal</span>
                <span className="font-bold text-[#101828]">{formatPrice(subtotal, true)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-[#027a48]">
                  <span>Discount ({promoCode})</span>
                  <span className="font-bold">-{formatPrice(discount, true)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#475467]">
                <span>Delivery</span>
                <span className="font-bold text-[#101828]">
                  {shipping === 0 ? "FREE" : formatPrice(shipping, true)}
                </span>
              </div>
              <div className="flex justify-between border-t border-[#e4e7ec] pt-2 text-base font-black text-[#101828]">
                <span>Total</span>
                <span className="text-[#074cbb]">{formatPrice(total, true)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={onCheckout}
              className="btn-lift mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#ffd800] text-sm font-black text-[#082d70]"
            >
              Proceed to checkout <Icon name="arrow" size={18} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
