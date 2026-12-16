import { useEffect, useState } from "react";
import { SHIPPING_COUNTRIES, type ShippingCountry } from "../data/currency";
import { Icon } from "./Icons";

export function LocationModal({
  open,
  currentLocation,
  onSave,
  onSelectCountry,
  onClose,
}: {
  open: boolean;
  currentLocation: string;
  onSave: (location: string) => void;
  onSelectCountry: (country: ShippingCountry) => void;
  onClose: () => void;
}) {
  const [value, setValue] = useState(currentLocation);

  useEffect(() => {
    setValue(currentLocation);
  }, [currentLocation, open]);

  if (!open) return null;

  return (
    <div
      className="animate-backdrop-in fixed inset-0 z-50 flex items-end justify-center bg-[#061838]/55 p-0 backdrop-blur-xs sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Delivery location"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="animate-modal-in mobile-sheet-in w-full max-w-md rounded-t-[24px] bg-white p-6 shadow-2xl sm:rounded-[22px]">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-black text-[#101828]">Choose delivery location</h2>
          <button type="button" onClick={onClose} aria-label="Close location modal" className="grid size-8 place-items-center rounded-full hover:bg-[#f2f4f7]">
            <Icon name="close" size={18} />
          </button>
        </div>
        <p className="mt-1 text-sm text-[#667085]">See accurate stock and same-day delivery estimates.</p>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (value.trim()) {
              onSave(value.trim());
              onClose();
            }
          }}
          className="mt-4 flex gap-2"
        >
          <input
            type="text"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="City, ZIP code"
            className="h-11 flex-1 rounded-xl border border-[#d0d5dd] px-3 text-sm font-medium outline-none focus:border-[#074cbb]"
          />
          <button type="submit" className="h-11 rounded-xl bg-[#074cbb] px-5 text-sm font-black text-white">
            Update
          </button>
        </form>

        <div className="mt-4">
          <p className="text-[11px] font-black uppercase tracking-wider text-[#667085]">We ship to 7 countries</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {SHIPPING_COUNTRIES.map((country) => (
              <button
                key={country.code}
                type="button"
                onClick={() => {
                  onSelectCountry(country);
                  onClose();
                }}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#d0d5dd] px-3 py-1.5 text-xs font-bold text-[#082d70] hover:border-[#074cbb] hover:bg-[#e8f1fe]"
              >
                <span>{country.flag}</span>
                <span>{country.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function AccountModal({
  open,
  userName,
  onSignIn,
  onSignOut,
  onClose,
}: {
  open: boolean;
  userName: string | null;
  onSignIn: (name: string) => void;
  onSignOut: () => void;
  onClose: () => void;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  if (!open) return null;

  return (
    <div
      className="animate-backdrop-in fixed inset-0 z-50 flex items-end justify-center bg-[#061838]/55 p-0 backdrop-blur-xs sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Account sign in"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="animate-modal-in mobile-sheet-in w-full max-w-md rounded-t-[24px] bg-white p-6 shadow-2xl sm:rounded-[22px]">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-black text-[#101828]">
            {userName ? `Welcome back, ${userName}` : "Sign in to zzestybd"}
          </h2>
          <button type="button" onClick={onClose} aria-label="Close sign in modal" className="grid size-8 place-items-center rounded-full hover:bg-[#f2f4f7]">
            <Icon name="close" size={18} />
          </button>
        </div>

        {userName ? (
          <div className="mt-4 space-y-4">
            <p className="text-sm text-[#475467]">
              You are signed in as <span className="font-bold text-[#101828]">{userName}</span>. Zesty member perks and saved items are active.
            </p>
            <button
              type="button"
              onClick={() => {
                onSignOut();
                onClose();
              }}
              className="h-11 w-full rounded-full border border-[#d0d5dd] text-sm font-black text-[#101828] hover:bg-[#f8fafc]"
            >
              Sign out
            </button>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (name.trim()) {
                onSignIn(name.trim());
                onClose();
              }
            }}
            className="mt-4 space-y-3"
          >
            <div>
              <label className="block text-xs font-bold text-[#344054]">Your name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Alex"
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
            <button type="submit" className="btn-lift h-11 w-full rounded-full bg-[#074cbb] text-sm font-black text-white">
              Sign in
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export function StoreLocatorModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  if (!open) return null;

  const stores = [
    { name: "Zesty Brooklyn Downtown", address: "412 Atlantic Ave, Brooklyn, NY 11217", hours: "Open until 9 PM · Pickup ready in 2 hrs" },
    { name: "Zesty Manhattan SoHo", address: "118 Mercer St, New York, NY 10012", hours: "Open until 8 PM · Pickup ready in 2 hrs" },
    { name: "Zesty Queens Astoria", address: "31-10 Steinway St, Astoria, NY 11103", hours: "Open until 9 PM · Pickup ready today" },
  ];

  return (
    <div
      className="animate-backdrop-in fixed inset-0 z-50 flex items-end justify-center bg-[#061838]/55 p-0 backdrop-blur-xs sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Find a store"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="animate-modal-in mobile-sheet-in w-full max-w-lg rounded-t-[24px] bg-white p-6 shadow-2xl sm:rounded-[22px]">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-black text-[#101828]">Zesty Pickup Stores</h2>
          <button type="button" onClick={onClose} aria-label="Close store locator" className="grid size-8 place-items-center rounded-full hover:bg-[#f2f4f7]">
            <Icon name="close" size={18} />
          </button>
        </div>
        <div className="mt-4 space-y-3">
          {stores.map((store) => (
            <div key={store.name} className="rounded-2xl border border-[#eaecf0] bg-[#f8fafc] p-4">
              <p className="text-sm font-black text-[#082d70]">{store.name}</p>
              <p className="mt-1 text-xs font-medium text-[#475467]">{store.address}</p>
              <p className="mt-1.5 text-xs font-bold text-[#074cbb]">{store.hours}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
