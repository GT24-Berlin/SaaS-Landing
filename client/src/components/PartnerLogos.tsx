/**
 * PartnerLogos – Liquid Glass / Lumen Depth
 * Monochrome (off-white) partner logo row on a frosted glass strip.
 * Hover reveals each logo's original colors (image swap).
 * Style: deep navy base, teal micro-accents, restrained, premium.
 */
import { PARTNER_LOGOS } from "@/lib/site";

export default function PartnerLogos() {
  return (
    <div className="reveal mx-auto mt-10 max-w-3xl">
      <p className="text-center text-[11px] font-medium uppercase tracking-[0.22em] text-white/45">
        Vertraut von Partnern aus Gutachten, Recht &amp; Werkstatt
      </p>

      <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-5 backdrop-blur-xl shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)]">
        <ul className="grid grid-cols-2 items-center gap-x-6 gap-y-6 sm:grid-cols-4 sm:gap-x-8">
          {PARTNER_LOGOS.map((logo) => (
            <li key={logo.name} className="group relative flex items-center justify-center">
              <img
                src={logo.mono}
                alt={logo.name}
                loading="lazy"
                style={{ maxHeight: `${1.75 * (logo.scale ?? 1)}rem` }}
                className="w-auto object-contain opacity-70 transition-opacity duration-300 group-hover:opacity-0"
              />
              <img
                src={logo.color}
                alt=""
                aria-hidden="true"
                loading="lazy"
                style={{ maxHeight: `${1.75 * (logo.scale ?? 1)}rem` }}
                className="absolute inset-0 m-auto w-auto object-contain opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
