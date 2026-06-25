/**
 * Renders an editable placeholder chip. Used wherever the brief requires the
 * client to insert real data (KPIs, testimonials, logos, contact details).
 * Kept intentionally visible (dashed amber) so nothing fake ships by accident.
 */
import { cn } from "@/lib/utils";

export default function Placeholder({
  label,
  className,
}: {
  label: string;
  className?: string;
}) {
  return <span className={cn("ph", className)} title="Platzhalter – mit echten Inhalten befüllen">{label}</span>;
}
