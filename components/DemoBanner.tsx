import { DEMO_AUTHOR } from "@/lib/config";

export function DemoBanner() {
  return (
    <div className="bg-cheese px-4 py-1.5 text-center text-[11px] font-semibold leading-tight text-ink sm:text-xs" role="note">
      Concept demo made for Imbiss by {DEMO_AUTHOR}. Not an official Imbiss site.
    </div>
  );
}
