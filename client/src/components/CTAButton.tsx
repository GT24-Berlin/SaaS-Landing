/**
 * Lumen Depth — CTA primitives.
 * - CTAButton: amber-glow primary action. Defaults to the internal booking
 *   funnel (/buchung); set `external` + `href` to point elsewhere.
 * - GhostButton: restrained secondary action (transparent, thin border,
 *   fills subtly on hover). Used for "Software-Vorschau ansehen" → portal.
 */
import { BOOKING_URL } from "@/lib/site";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface CTAButtonProps {
  children: React.ReactNode;
  className?: string;
  size?: "md" | "lg";
  withArrow?: boolean;
  /** Target URL. Defaults to the internal booking funnel. */
  href?: string;
  /** Open in a new tab (external links). */
  external?: boolean;
}

export function CTAButton({
  children,
  className,
  size = "md",
  withArrow = true,
  href = BOOKING_URL,
  external = false,
}: CTAButtonProps) {
  const externalProps = external
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};
  return (
    <a
      href={href}
      {...externalProps}
      className={cn(
        "btn-glow group inline-flex items-center justify-center gap-2 rounded-full font-semibold font-display",
        size === "lg" ? "px-8 py-4 text-base" : "px-6 py-3 text-sm",
        className,
      )}
    >
      {children}
      {withArrow && (
        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
      )}
    </a>
  );
}

interface GhostButtonProps {
  children: React.ReactNode;
  className?: string;
  size?: "md" | "lg";
  href?: string;
  external?: boolean;
}

export function GhostButton({
  children,
  className,
  size = "md",
  href = "#",
  external = false,
}: GhostButtonProps) {
  const externalProps = external
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};
  return (
    <a
      href={href}
      {...externalProps}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 font-semibold text-white backdrop-blur transition-all duration-200 hover:bg-white/12 hover:border-white/30 active:scale-[0.97]",
        size === "lg" ? "px-7 py-4 text-base" : "px-6 py-3 text-sm",
        className,
      )}
    >
      {children}
    </a>
  );
}

export default CTAButton;
