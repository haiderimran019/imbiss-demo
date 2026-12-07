import type { Metadata } from "next";
import { ClubView } from "@/components/ClubView";

export const metadata: Metadata = { title: "Imbiss Club" };

export default function ClubPage() {
  return (
    <div className="mx-auto max-w-md px-4 pb-16 pt-10">
      <p className="text-sm font-bold uppercase tracking-wider text-chipotle">Loyalty</p>
      <h1 className="font-display text-4xl font-bold">Imbiss Club</h1>
      <p className="mb-6 mt-2 text-ink/70">One stamp per burger. Fill the card and your 6th burger is free.</p>
      <ClubView />
    </div>
  );
}
