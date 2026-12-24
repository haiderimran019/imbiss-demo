"use client";

import Link from "next/link";
import { useCallback, useState } from "react";
import { isWhatsAppNumberPlaceholder } from "@/lib/config";
import { formatRs, isValidPkPhone } from "@/lib/utils";
import { buildOrderMessage, buildWhatsAppUrl } from "@/lib/whatsapp";
import { MENU_NOTE } from "@/data/menu";
import { QtyStepper } from "./QtyStepper";
import { Sheet } from "./Sheet";
import { useStore } from "./StoreProvider";

type OrderType = "pickup" | "delivery";
type Errors = Partial<Record<"branch" | "name" | "phone" | "address", string>>;

const demoNote = isWhatsAppNumberPlaceholder
  ? "Demo mode: you choose who gets the message. Nothing goes to Imbiss."
  : "Demo mode: orders go to the demo number, not to Imbiss.";

const inputClass =
  "mt-1 w-full rounded-xl border-2 border-ink/15 bg-white px-3 py-2.5 text-base text-ink placeholder:text-ink/40 focus:border-ink focus:outline-none aria-[invalid=true]:border-red-700";

export function CartDrawer() {
  const { lines, subtotal, setQty, clear, branch, cartOpen, setCartOpen, setPickerOpen } = useStore();
  const [type, setType] = useState<OrderType>("pickup");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [sentUrl, setSentUrl] = useState<string | null>(null);

  const close = useCallback(() => {
    setCartOpen(false);
    setSentUrl(null);
  }, [setCartOpen]);

  function validate(): Errors {
    const e: Errors = {};
    if (!branch) e.branch = "Pick a branch first.";
    if (!name.trim()) e.name = "Please enter your name.";
    if (!isValidPkPhone(phone)) e.phone = "Enter a mobile number like 0300 1234567.";
    if (type === "delivery" && address.trim().length < 6) e.address = "Please enter your delivery address.";
    return e;
  }

  function sendOrder(e: React.FormEvent) {
    e.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0 || !branch) return;

    const message = buildOrderMessage({
      branchName: branch.name,
      type,
      lines: lines.map((l) => ({ name: l.name, option: l.option, qty: l.qty, unitPrice: l.unitPrice })),
      name: name.trim(),
      phone: phone.trim(),
      address: address.trim(),
      notes: notes.trim(),
    });
    const url = buildWhatsAppUrl(message);
    window.open(url, "_blank", "noopener,noreferrer");
    setSentUrl(url);
  }

  if (sentUrl) {
    return (
      <Sheet open={cartOpen} onClose={close} title="Order ready to send">
        <div className="py-6 text-center">
          <div className="text-6xl" aria-hidden>📲</div>
          <p className="mt-4 font-display text-2xl font-bold">Finish in WhatsApp</p>
          <p className="mx-auto mt-2 max-w-xs text-sm text-ink/70">
            Your order is ready as a message. {demoNote}
          </p>
          <a href={sentUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-sm font-semibold underline">
            WhatsApp did not open? Open it here
          </a>
          <div className="mt-6 flex flex-col gap-3">
            <button
              type="button"
              onClick={() => {
                clear();
                close();
              }}
              className="rounded-full bg-ink px-5 py-3 font-semibold text-cream"
            >
              Start a new order
            </button>
            <button type="button" onClick={() => setSentUrl(null)} className="rounded-full px-5 py-3 font-semibold underline">
              Back to cart
            </button>
          </div>
        </div>
      </Sheet>
    );
  }

  if (lines.length === 0) {
    return (
      <Sheet open={cartOpen} onClose={close} title="Your cart">
        <div className="py-10 text-center">
          <div className="text-6xl" aria-hidden>🍔</div>
          <p className="mt-4 font-display text-xl font-bold">Your cart is empty</p>
          <p className="mt-1 text-sm text-ink/70">Appetite high? Let&apos;s fix that.</p>
          <Link href="/menu" onClick={close} className="mt-6 inline-block rounded-full bg-ink px-6 py-3 font-semibold text-cream">
            Browse the menu
          </Link>
        </div>
      </Sheet>
    );
  }

  return (
    <Sheet
      open={cartOpen}
      onClose={close}
      title="Your cart"
      footer={
        <div>
          <div className="mb-3 flex items-baseline justify-between">
            <span className="font-semibold">Total</span>
            <span className="font-display text-2xl font-bold">{formatRs(subtotal)}</span>
          </div>
          <button
            type="submit"
            form="checkout-form"
            className="flex w-full items-center justify-center gap-2 rounded-full bg-[#1F7A4D] px-5 py-3.5 text-base font-bold text-white hover:bg-[#186640]"
          >
            <span aria-hidden>💬</span> Send order on WhatsApp
          </button>
          <p className="mt-2 text-center text-xs text-ink/70">{demoNote}</p>
        </div>
      }
    >
      {/* Branch */}
      <div className={`mb-4 flex items-center justify-between rounded-2xl p-3 ${errors.branch && !branch ? "bg-red-100" : "bg-ink/5"}`}>
        <div className="text-sm">
          <span className="text-ink/70">Ordering from</span>{" "}
          <strong>{branch ? branch.name : "No branch picked"}</strong>
          {errors.branch && !branch && (
            <p role="alert" className="font-medium text-red-800">
              {errors.branch}
            </p>
          )}
        </div>
        <button type="button" onClick={() => setPickerOpen(true)} className="text-sm font-semibold underline">
          {branch ? "Change" : "Pick"}
        </button>
      </div>

      {/* Line items */}
      <ul className="divide-y divide-ink/10">
        {lines.map((l) => {
          const label = l.option ? `${l.name} (${l.option})` : l.name;
          return (
            <li key={l.key} className="flex items-center gap-3 py-3">
              <div className="min-w-0 flex-1">
                <p className="font-semibold leading-tight">{l.name}</p>
                <p className="text-sm text-ink/70">
                  {l.option ? `${l.option} · ` : ""}
                  {formatRs(l.unitPrice)}
                </p>
              </div>
              <QtyStepper size="sm" qty={l.qty} onChange={(q) => setQty(l.key, q)} label={label} />
              <span className="w-20 text-right font-semibold tabular-nums">{formatRs(l.qty * l.unitPrice)}</span>
            </li>
          );
        })}
      </ul>
      <p className="mt-1 text-xs text-ink/60">{MENU_NOTE}</p>

      {/* Checkout form */}
      <form id="checkout-form" onSubmit={sendOrder} noValidate className="mt-6 space-y-4">
        <fieldset>
          <legend className="mb-2 font-display text-lg font-bold">Pickup or delivery?</legend>
          <div className="grid grid-cols-2 gap-2 rounded-full bg-ink/5 p-1">
            {(["pickup", "delivery"] as const).map((t) => (
              <label
                key={t}
                className={`cursor-pointer rounded-full py-2.5 text-center text-sm font-semibold transition has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ink ${
                  type === t ? "bg-ink text-cream" : "text-ink"
                }`}
              >
                <input type="radio" name="order-type" value={t} checked={type === t} onChange={() => setType(t)} className="sr-only" />
                {t === "pickup" ? "🛍️ Pickup" : "🛵 Delivery"}
              </label>
            ))}
          </div>
        </fieldset>

        <Field id="cust-name" label="Your name" error={errors.name}>
          <input id="cust-name" className={inputClass} value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" aria-invalid={!!errors.name} aria-describedby={errors.name ? "cust-name-err" : undefined} />
        </Field>

        <Field id="cust-phone" label="Phone number" error={errors.phone}>
          <input id="cust-phone" type="tel" inputMode="tel" placeholder="0300 1234567" className={inputClass} value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "cust-phone-err" : undefined} />
        </Field>

        {type === "delivery" && (
          <Field id="cust-address" label="Delivery address" error={errors.address}>
            <textarea id="cust-address" rows={2} className={inputClass} value={address} onChange={(e) => setAddress(e.target.value)} autoComplete="street-address" aria-invalid={!!errors.address} aria-describedby={errors.address ? "cust-address-err" : undefined} />
          </Field>
        )}

        <Field id="cust-notes" label="Notes (optional)">
          <textarea id="cust-notes" rows={2} placeholder="Extra spicy, no onions…" className={inputClass} value={notes} onChange={(e) => setNotes(e.target.value)} />
        </Field>
      </form>
    </Sheet>
  );
}

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-semibold">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-err`} className="mt-1 text-sm font-medium text-red-800">
          {error}
        </p>
      )}
    </div>
  );
}
