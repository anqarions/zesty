import { useEffect, useState } from "react";
import { SuccessCheckBadge } from "./AnimatedControls";
import { getCartTotals, type CartItem } from "./CartDrawer";
import { BrandLogo, Icon } from "./Icons";

export function CheckoutModal({
  open,
  items,
  promoCode,
  defaultCityZip,
  userName,
  formatPrice,
  onOrderComplete,
  onClose,
}: {
  open: boolean;
  items: CartItem[];
  promoCode: string;
  defaultCityZip: string;
  userName: string | null;
  formatPrice: (usd: number, exact?: boolean) => string;
  onOrderComplete: () => void;
  onClose: () => void;
}) {
  const [step, setStep] = useState<"delivery" | "payment" | "confirmed">("delivery");
  const [fulfillment, setFulfillment] = useState<"delivery" | "pickup">("delivery");
  const [fullName, setFullName] = useState(userName || "");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [cityZip, setCityZip] = useState(defaultCityZip);
  const [pickupStore, setPickupStore] = useState("Brooklyn Downtown — 412 Atlantic Ave");

  const [paymentMethod, setPaymentMethod] = useState<"card" | "express">("card");
  const [cardName, setCardName] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvc, setCardCvc] = useState("");
  const [error, setError] = useState("");
  const [orderId, setOrderId] = useState("");
  const [orderSnapshot, setOrderSnapshot] = useState<{ items: CartItem[]; total: number }>({ items: [], total: 0 });

  useEffect(() => {
    if (!open) return;
    setStep("delivery");
    setError("");
    setCityZip(defaultCityZip);
    if (userName && !fullName) setFullName(userName);
  }, [open, defaultCityZip, userName]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const { subtotal, discount, shipping: baseShipping, total: baseTotal } = getCartTotals(items, promoCode);
  const shipping = fulfillment === "pickup" ? 0 : baseShipping;
  const total = Math.round((Math.max(0, subtotal - discount) + shipping) * 100) / 100;

  const handleDeliveryNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !email.includes("@")) {
      setError("Please enter your full name and a valid email address.");
      return;
    }
    if (fulfillment === "delivery" && (!address.trim() || !cityZip.trim())) {
      setError("Please enter your delivery street address and city/ZIP.");
      return;
    }
    setError("");
    setStep("payment");
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (paymentMethod === "card") {
      const digits = cardNumber.replace(/\D/g, "");
      if (!cardName.trim() || digits.length < 12 || !cardExpiry.trim() || cardCvc.trim().length < 3) {
        setError("Please complete all card fields (demo validation).");
        return;
      }
    }
    setError("");
    const id = `ZST-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderId(id);
    setOrderSnapshot({ items: [...items], total });
    setStep("confirmed");
    onOrderComplete();
  };

  return (
    <div
      className="animate-backdrop-in fixed inset-0 z-50 flex items-end justify-center bg-[#061838]/60 p-0 backdrop-blur-xs sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Checkout"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget && step !== "confirmed") onClose();
      }}
    >
      <div className="animate-modal-in mobile-sheet-in relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-t-[26px] bg-white shadow-[0_28px_80px_rgba(6,24,56,0.38)] sm:rounded-[24px]">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#eaecf0] bg-white px-6 py-4">
          <div className="flex items-center gap-3">
            <span className="grid size-8 place-items-center rounded-full bg-[#ffd800] text-[#074cbb]">
              <BrandLogo size={20} />
            </span>
            <h2 className="text-lg font-black text-[#101828]">
              {step === "confirmed" ? "Order Confirmed" : "zzestybd Checkout"}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close checkout"
            className="grid size-9 place-items-center rounded-full text-[#475467] hover:bg-[#f2f4f7]"
          >
            <Icon name="close" size={19} />
          </button>
        </div>

        {step === "confirmed" ? (
          <div className="p-6 text-center sm:p-10">
            <SuccessCheckBadge size={68} />
            <p className="mt-4 text-xs font-black uppercase tracking-[0.14em] text-[#0067e8]">
              Thank you, {fullName}
            </p>
            <h3 className="mt-1 text-3xl font-black tracking-tight text-[#101828]">
              Order {orderId} placed!
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm text-[#475467]">
              {fulfillment === "pickup"
                ? `Your order will be ready for pickup today at ${pickupStore}. Confirmation sent to ${email}.`
                : `Estimated delivery in 2–4 business days to ${address}, ${cityZip}. Confirmation sent to ${email}.`}
            </p>

            <div className="mx-auto mt-6 max-w-md rounded-2xl border border-[#eaecf0] bg-[#f8fafc] p-4 text-left">
              <p className="text-xs font-black uppercase tracking-wider text-[#082d70]">Order receipt</p>
              <div className="mt-3 space-y-2 text-sm">
                {orderSnapshot.items.map((item) => (
                  <div key={`${item.id}-${item.color}`} className="flex justify-between">
                    <span className="text-[#475467]">
                      {item.quantity}× {item.name} ({item.color})
                    </span>
                    <span className="font-bold text-[#101828]">{formatPrice(item.price * item.quantity, true)}</span>
                  </div>
                ))}
                <div className="flex justify-between border-t border-[#e4e7ec] pt-2 font-black text-[#074cbb]">
                  <span>Total paid (Demo)</span>
                  <span>{formatPrice(orderSnapshot.total, true)}</span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="btn-lift mt-7 rounded-full bg-[#074cbb] px-8 py-3.5 text-sm font-black text-white"
            >
              Continue shopping
            </button>
          </div>
        ) : (
          <div className="grid gap-6 p-6 lg:grid-cols-12 lg:p-8">
            <div className="lg:col-span-7">
              <div className="mb-6 flex items-center gap-2 text-xs font-black uppercase tracking-wider">
                <span className={step === "delivery" ? "text-[#074cbb]" : "text-[#027a48]"}>1. Delivery</span>
                <span className="text-[#98a2b3]">/</span>
                <span className={step === "payment" ? "text-[#074cbb]" : "text-[#98a2b3]"}>2. Payment</span>
              </div>

              {error && (
                <div className="mb-4 rounded-xl border border-[#fecdca] bg-[#fef3f2] px-4 py-3 text-xs font-bold text-[#b42318]">
                  {error}
                </div>
              )}

              {step === "delivery" ? (
                <form onSubmit={handleDeliveryNext} className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setFulfillment("delivery")}
                      className={`rounded-2xl border p-3.5 text-left transition-colors ${
                        fulfillment === "delivery"
                          ? "border-[#074cbb] bg-[#e8f1fe] text-[#082d70]"
                          : "border-[#d0d5dd] bg-white text-[#475467]"
                      }`}
                    >
                      <p className="text-sm font-black">Home delivery</p>
                      <p className="mt-0.5 text-xs">Free over {formatPrice(75)}</p>
                    </button>
                    <button
                      type="button"
                      onClick={() => setFulfillment("pickup")}
                      className={`rounded-2xl border p-3.5 text-left transition-colors ${
                        fulfillment === "pickup"
                          ? "border-[#074cbb] bg-[#e8f1fe] text-[#082d70]"
                          : "border-[#d0d5dd] bg-white text-[#475467]"
                      }`}
                    >
                      <p className="text-sm font-black">Store pickup</p>
                      <p className="mt-0.5 text-xs">Ready today · Free</p>
                    </button>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-bold text-[#344054]">Full name</label>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Alex Rivera"
                        className="mt-1 h-11 w-full rounded-xl border border-[#d0d5dd] px-3 text-sm outline-none focus:border-[#074cbb]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#344054]">Email</label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="alex@example.com"
                        className="mt-1 h-11 w-full rounded-xl border border-[#d0d5dd] px-3 text-sm outline-none focus:border-[#074cbb]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#344054]">Phone (optional)</label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="(555) 234-5678"
                      className="mt-1 h-11 w-full rounded-xl border border-[#d0d5dd] px-3 text-sm outline-none focus:border-[#074cbb]"
                    />
                  </div>

                  {fulfillment === "delivery" ? (
                    <div className="grid gap-3 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-bold text-[#344054]">Street address</label>
                        <input
                          type="text"
                          required
                          value={address}
                          onChange={(e) => setAddress(e.target.value)}
                          placeholder="245 Bergen St, Apt 4B"
                          className="mt-1 h-11 w-full rounded-xl border border-[#d0d5dd] px-3 text-sm outline-none focus:border-[#074cbb]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-[#344054]">City & ZIP</label>
                        <input
                          type="text"
                          required
                          value={cityZip}
                          onChange={(e) => setCityZip(e.target.value)}
                          placeholder="Brooklyn, 11201"
                          className="mt-1 h-11 w-full rounded-xl border border-[#d0d5dd] px-3 text-sm outline-none focus:border-[#074cbb]"
                        />
                      </div>
                    </div>
                  ) : (
                    <div>
                      <label className="block text-xs font-bold text-[#344054]">Select pickup store</label>
                      <select
                        value={pickupStore}
                        onChange={(e) => setPickupStore(e.target.value)}
                        className="mt-1 h-11 w-full rounded-xl border border-[#d0d5dd] bg-white px-3 text-sm outline-none focus:border-[#074cbb]"
                      >
                        <option>Brooklyn Downtown — 412 Atlantic Ave</option>
                        <option>Manhattan SoHo — 118 Mercer St</option>
                        <option>Queens Astoria — 31-10 Steinway St</option>
                      </select>
                    </div>
                  )}

                  <button
                    type="submit"
                    className="btn-lift flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#074cbb] text-sm font-black text-white"
                  >
                    Continue to payment <Icon name="arrow" size={18} />
                  </button>
                </form>
              ) : (
                <form onSubmit={handlePlaceOrder} className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setPaymentMethod("card")}
                      className={`rounded-2xl border p-3.5 text-left ${
                        paymentMethod === "card"
                          ? "border-[#074cbb] bg-[#e8f1fe] text-[#082d70]"
                          : "border-[#d0d5dd] bg-white text-[#475467]"
                      }`}
                    >
                      <p className="text-sm font-black">Credit / Debit card</p>
                      <p className="mt-0.5 text-xs">Simulated demo checkout</p>
                    </button>
                    <button
                      type="button"
                      onClick={() => setPaymentMethod("express")}
                      className={`rounded-2xl border p-3.5 text-left ${
                        paymentMethod === "express"
                          ? "border-[#074cbb] bg-[#e8f1fe] text-[#082d70]"
                          : "border-[#d0d5dd] bg-white text-[#475467]"
                      }`}
                    >
                      <p className="text-sm font-black">
                        {fulfillment === "pickup" ? "Pay at pickup" : "Zesty Express Pay"}
                      </p>
                      <p className="mt-0.5 text-xs">One-tap demo order</p>
                    </button>
                  </div>

                  {paymentMethod === "card" && (
                    <div className="space-y-3 rounded-2xl border border-[#eaecf0] bg-[#f8fafc] p-4">
                      <div>
                        <label className="block text-xs font-bold text-[#344054]">Name on card</label>
                        <input
                          type="text"
                          value={cardName}
                          onChange={(e) => setCardName(e.target.value)}
                          placeholder="Alex Rivera"
                          className="mt-1 h-11 w-full rounded-xl border border-[#d0d5dd] bg-white px-3 text-sm outline-none focus:border-[#074cbb]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-[#344054]">Card number (demo)</label>
                        <input
                          type="text"
                          value={cardNumber}
                          onChange={(e) => setCardNumber(e.target.value)}
                          placeholder="4242 4242 4242 4242"
                          maxLength={19}
                          className="mt-1 h-11 w-full rounded-xl border border-[#d0d5dd] bg-white px-3 text-sm outline-none focus:border-[#074cbb]"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-bold text-[#344054]">Expiry</label>
                          <input
                            type="text"
                            value={cardExpiry}
                            onChange={(e) => setCardExpiry(e.target.value)}
                            placeholder="08/29"
                            maxLength={5}
                            className="mt-1 h-11 w-full rounded-xl border border-[#d0d5dd] bg-white px-3 text-sm outline-none focus:border-[#074cbb]"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-[#344054]">CVC</label>
                          <input
                            type="text"
                            value={cardCvc}
                            onChange={(e) => setCardCvc(e.target.value)}
                            placeholder="123"
                            maxLength={4}
                            className="mt-1 h-11 w-full rounded-xl border border-[#d0d5dd] bg-white px-3 text-sm outline-none focus:border-[#074cbb]"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => setStep("delivery")}
                      className="h-12 rounded-full border border-[#d0d5dd] px-5 text-sm font-bold text-[#101828]"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      className="btn-lift flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-[#ffd800] text-sm font-black text-[#082d70]"
                    >
                      Place order · {formatPrice(total, true)}
                    </button>
                  </div>
                </form>
              )}
            </div>

            <aside className="rounded-2xl border border-[#eaecf0] bg-[#f8fafc] p-5 lg:col-span-5">
              <h3 className="text-sm font-black uppercase tracking-wider text-[#082d70]">Order summary</h3>
              <div className="mt-4 max-h-60 space-y-3 overflow-y-auto pr-1">
                {items.map((item) => (
                  <div key={`${item.id}-${item.color}`} className="flex items-center gap-3">
                    <img src={item.image} alt={item.name} className="size-12 rounded-xl object-cover" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-black text-[#101828]">{item.name}</p>
                      <p className="text-[11px] text-[#667085]">
                        {item.color} · Qty {item.quantity}
                      </p>
                    </div>
                    <span className="text-xs font-black text-[#101828]">
                      {formatPrice(item.price * item.quantity, true)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-4 space-y-1.5 border-t border-[#e4e7ec] pt-4 text-sm">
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
                  <span>{fulfillment === "pickup" ? "Store pickup" : "Delivery"}</span>
                  <span className="font-bold text-[#101828]">
                    {shipping === 0 ? "FREE" : formatPrice(shipping, true)}
                  </span>
                </div>
                <div className="flex justify-between border-t border-[#e4e7ec] pt-2 text-base font-black text-[#101828]">
                  <span>Total</span>
                  <span className="text-[#074cbb]">{formatPrice(total, true)}</span>
                </div>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
