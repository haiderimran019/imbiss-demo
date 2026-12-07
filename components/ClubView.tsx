"use client";

import { useState } from "react";
import { LOYALTY_SLOTS } from "@/lib/config";
import { digitsOnly, isValidPkPhone, storageGet, storageSet } from "@/lib/utils";

const STAMPS_TO_REWARD = LOYALTY_SLOTS - 1; // the last slot is the free burger
const keyFor = (phone: string) => `imbiss-demo:club:${digitsOnly(phone).slice(-10)}`;

export function ClubView() {
  const [phoneInput, setPhoneInput] = useState("");
  const [phone, setPhone] = useState<string | null>(null);
  const [stamps, setStamps] = useState(0);
  const [error, setError] = useState("");
  const [justStamped, setJustStamped] = useState(-1);

  function lookUp(e: React.FormEvent) {
    e.preventDefault();
    if (!isValidPkPhone(phoneInput)) {
      setError("Enter a mobile number like 0300 1234567.");
      return;
    }
    setError("");
    setPhone(phoneInput.trim());
    setStamps(Math.min(STAMPS_TO_REWARD, Math.max(0, Number(storageGet(keyFor(phoneInput), 0)) || 0)));
  }

  function save(n: number) {
    setStamps(n);
    if (phone) storageSet(keyFor(phone), n);
  }

  if (!phone) {
    return (
      <form onSubmit={lookUp} noValidate className="rounded-3xl border border-ink/10 bg-paper p-6 text-ink shadow-sm">
        <label htmlFor="club-phone" className="font-display text-2xl font-bold">
          Enter your phone number
        </label>
        <p className="mt-1 text-sm text-ink/70">We&apos;ll pull up your stamp card. No sign-up, no password.</p>
        <input
          id="club-phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="0300 1234567"
          value={phoneInput}
          onChange={(e) => setPhoneInput(e.target.value)}
          aria-invalid={!!error}
          aria-describedby={error ? "club-phone-err" : undefined}
          className="mt-4 w-full rounded-xl border-2 border-ink/15 bg-white px-4 py-3 text-lg focus:border-ink focus:outline-none aria-[invalid=true]:border-red-700"
        />
        {error && (
          <p id="club-phone-err" className="mt-1 text-sm font-medium text-red-800">
            {error}
          </p>
        )}
        <button type="submit" className="mt-4 w-full rounded-full bg-ink px-5 py-3.5 font-bold text-cream hover:bg-teal-dark">
          Show my card
        </button>
      </form>
    );
  }

  const full = stamps >= STAMPS_TO_REWARD;
  const left = STAMPS_TO_REWARD - stamps;

  return (
    <div className="space-y-4">
      <div className="relative overflow-hidden rounded-3xl bg-teal-deep p-6 text-cream shadow-xl shadow-teal-dark/30">
        <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-cream/10" aria-hidden />
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-cheese">Imbiss Club</p>
            <p className="font-display text-2xl font-bold">Stamp card</p>
            <p className="text-sm text-cream/80">{phone}</p>
          </div>
          <span className="rounded-full bg-cheese px-3 py-1 text-xs font-bold text-ink">
            {stamps}/{STAMPS_TO_REWARD}
          </span>
        </div>

        <ol className="mt-6 grid grid-cols-3 gap-3" aria-label="Stamps">
          {Array.from({ length: LOYALTY_SLOTS }, (_, i) => {
            const isReward = i === LOYALTY_SLOTS - 1;
            const filled = isReward ? full : i < stamps;
            return (
              <li
                key={i}
                aria-label={isReward ? (full ? "Free burger unlocked" : "Free burger slot") : filled ? `Stamp ${i + 1}: collected` : `Stamp ${i + 1}: empty`}
                className={`grid aspect-square place-items-center rounded-full border-2 border-dashed text-3xl transition ${
                  !filled
                    ? "border-cream/45 text-cream/80"
                    : isReward
                      ? "border-transparent bg-chipotle text-paper"
                      : "border-transparent bg-cheese text-ink"
                } ${i === justStamped ? "animate-stamp" : ""}`}
              >
                {isReward ? (
                  <span className="flex flex-col items-center leading-none">
                    <span aria-hidden>🎁</span>
                    <span className="mt-1 text-[11px] font-bold">FREE</span>
                  </span>
                ) : filled ? (
                  <span aria-hidden>🍔</span>
                ) : (
                  <span className="text-base font-bold" aria-hidden>
                    {i + 1}
                  </span>
                )}
              </li>
            );
          })}
        </ol>

        <p className="mt-5 text-center font-semibold" aria-live="polite">
          {full ? "🎉 Your next burger is on us!" : `${left} more burger${left === 1 ? "" : "s"} until a free one.`}
        </p>
      </div>

      {full ? (
        <div className="rounded-3xl bg-cheese p-5 text-center text-ink">
          <p className="font-display text-2xl font-bold">Reward unlocked</p>
          <p className="mt-1 text-sm">Show this screen at the counter to claim your free burger.</p>
          <button
            type="button"
            onClick={() => {
              save(0);
              setJustStamped(-1);
            }}
            className="mt-4 rounded-full bg-ink px-6 py-3 font-bold text-cream"
          >
            Redeem &amp; start a new card
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => {
            setJustStamped(stamps === STAMPS_TO_REWARD - 1 ? LOYALTY_SLOTS - 1 : stamps);
            save(stamps + 1);
          }}
          className="w-full rounded-full border-2 border-dashed border-teal-dark/50 px-5 py-3.5 font-bold text-teal-dark hover:bg-teal-soft"
        >
          Simulate a visit (+1 stamp)
        </button>
      )}

      <div className="flex items-center justify-between gap-3 text-sm text-ink/70">
        <span>Demo: stamps are saved in this browser only.</span>
        <button type="button" onClick={() => setPhone(null)} className="font-semibold underline">
          Use another number
        </button>
      </div>
    </div>
  );
}
