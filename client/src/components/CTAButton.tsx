/**
 * Lumen Depth — Amber-Glow primary CTA. Always points to the partner portal.
 */
import { PORTAL_URL } from "@/lib/site";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface CTAButtonProps {
  children: React.ReactNode;
  className?: string;
  size?: "md" | "lg";
  withArrow?: boolean;
}

export default function CTAButton({
  children,
  className,
  size = "md",
  withArrow = true,
}: CTAButtonProps) {
  return (
    <a
      href={PORTAL_URL}
      target="_blank"
      rel="noopener noreferrer"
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
