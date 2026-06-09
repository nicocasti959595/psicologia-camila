import { topicsMarquee } from "@/lib/content";
import { BrandMark } from "./Icons";

export default function Marquee() {
  const row = [...topicsMarquee, ...topicsMarquee];
  return (
    <div className="relative border-y border-line bg-sand/70 py-4 overflow-hidden">
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-bone to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-bone to-transparent z-10" />
      <div className="flex w-max animate-marquee whitespace-nowrap">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-3 px-6 text-ink-soft">
            <BrandMark className="h-3.5 w-3.5 text-clay-deep" />
            <span className="text-sm font-medium uppercase tracking-[0.15em]">{t}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
