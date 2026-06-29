/**
 * Buchungsstrecke /buchung — 4 Schritte mit Fortschrittsanzeige.
 * Design: "Lumen Depth" Liquid Glass (konsistent zur Landingpage).
 *
 * Schritt 1: Produktlinie (GT24 Partner / GT24 Voice)
 * Schritt 2: Partnertyp + Paketwahl (Anwalts-Compliance-Logik)
 * Schritt 3: Kontaktdaten
 * Schritt 4: Zusammenfassung -> Stripe-Checkout
 */
import { useMemo, useState } from "react";
import { Link } from "wouter";
import { toast } from "sonner";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Loader2,
  ShieldCheck,
  Phone,
  LayoutDashboard,
  Star,
} from "lucide-react";
import { trpc } from "@/lib/trpc";
import { PORTAL_URL } from "@/lib/site";
import {
  PRODUCTS,
  formatEUR,
  type ProductLine,
  type PlanId,
} from "@shared/products";
import { cn } from "@/lib/utils";

type PartnerType = "gutachter" | "anwalt" | "werkstatt" | "sonstige";

const PARTNER_TYPES: { id: PartnerType; label: string }[] = [
  { id: "gutachter", label: "Kfz-Sachverständiger / Gutachter" },
  { id: "anwalt", label: "Verkehrsrechtsanwalt / Kanzlei" },
  { id: "werkstatt", label: "Werkstatt / Karosseriebetrieb" },
  { id: "sonstige", label: "Sonstige" },
];

const STEPS = ["Produkt", "Paket", "Kontakt", "Übersicht"];

const LOGO =
  "https://d2xsxph8kpxj0f.cloudfront.net/310419663029769262/3G47pHbTPZVGy9jB3MH6tt/logo-ZgawDHEw5kxVWJn4g8RKhG.webp";

export default function Booking() {
  const [step, setStep] = useState(0);
  const [product, setProduct] = useState<ProductLine | null>(null);
  const [partnerType, setPartnerType] = useState<PartnerType | null>(null);
  const [plan, setPlan] = useState<PlanId | null>(null);

  const [form, setForm] = useState({
    contactName: "",
    companyName: "",
    email: "",
    phone: "",
    region: "",
    message: "",
    accept: false,
  });

  const createCheckout = trpc.booking.createCheckout.useMutation();

  const selectedPlan = useMemo(() => {
    if (!product || !plan) return null;
    return PRODUCTS[product].plans.find((p) => p.id === plan) ?? null;
  }, [product, plan]);

  const isLawyer = partnerType === "anwalt";

  // ---- Step validation ----
  const canNext = useMemo(() => {
    if (step === 0) return !!product;
    if (step === 1) return !!partnerType && !!plan;
    if (step === 2)
      return (
        form.contactName.trim().length >= 2 &&
        /.+@.+\..+/.test(form.email) &&
        form.accept
      );
    return true;
  }, [step, product, partnerType, plan, form]);

  function next() {
    if (!canNext) return;
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
  }
  function back() {
    setStep((s) => Math.max(s - 1, 0));
  }

  async function submit() {
    if (!product || !plan || !partnerType) return;
    try {
      const res = await createCheckout.mutateAsync({
        product,
        plan,
        partnerType,
        contactName: form.contactName.trim(),
        companyName: form.companyName.trim() || undefined,
        email: form.email.trim(),
        phone: form.phone.trim() || undefined,
        region: form.region.trim() || undefined,
        message: form.message.trim() || undefined,
        origin: window.location.origin,
      });

      if (res.mode === "checkout" && res.checkoutUrl) {
        toast.success("Weiterleitung zur sicheren Zahlung …");
        window.location.href = res.checkoutUrl;
      } else {
        // Lead-only fallback (Stripe noch nicht final konfiguriert)
        toast.success("Anfrage erhalten – wir melden uns kurzfristig.");
        window.location.href = "/buchung/erfolg?lead=1";
      }
    } catch (e) {
      toast.error("Es ist ein Fehler aufgetreten. Bitte erneut versuchen.");
      console.error(e);
    }
  }

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <div className="aurora-bg" aria-hidden>
        <div className="aurora-blob teal" />
        <div className="aurora-blob amber" />
        <div className="aurora-blob teal2" />
      </div>

      {/* Lightweight header */}
      <header className="border-b border-white/10">
        <div className="container flex h-20 items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <img src={LOGO} alt="Gutachtery24" className="h-9 w-9 rounded-lg" />
            <span className="font-display text-lg font-bold text-white">
              Gutachtery<span className="text-teal-light">24</span>
            </span>
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm text-white/70 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" /> Zurück zur Übersicht
          </Link>
        </div>
      </header>

      <main className="container py-10 lg:py-14">
        <div className="mx-auto max-w-3xl">
          {/* Progress */}
          <Stepper step={step} />

          <div className="glass-strong mt-8 rounded-3xl p-6 sm:p-8 lg:p-10">
            {step === 0 && (
              <StepProduct product={product} onSelect={setProduct} />
            )}
            {step === 1 && (
              <StepPackage
                product={product!}
                partnerType={partnerType}
                plan={plan}
                isLawyer={isLawyer}
                onPartnerType={setPartnerType}
                onPlan={setPlan}
              />
            )}
            {step === 2 && (
              <StepContact form={form} setForm={setForm} isLawyer={isLawyer} />
            )}
            {step === 3 && (
              <StepSummary
                product={product!}
                planName={selectedPlan?.name ?? ""}
                monthly={selectedPlan?.monthlyAmount ?? 0}
                variableLabel={selectedPlan?.variableLabel ?? ""}
                partnerType={partnerType!}
                isLawyer={isLawyer}
                form={form}
              />
            )}

            {/* Nav buttons */}
            <div className="mt-8 flex items-center justify-between gap-4">
              <button
                onClick={back}
                disabled={step === 0}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-all",
                  step === 0
                    ? "pointer-events-none opacity-0"
                    : "border border-white/20 bg-white/5 text-white hover:bg-white/12",
                )}
              >
                <ArrowLeft className="h-4 w-4" /> Zurück
              </button>

              {step < STEPS.length - 1 ? (
                <button
                  onClick={next}
                  disabled={!canNext}
                  className={cn(
                    "btn-glow inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-semibold font-display",
                    !canNext && "pointer-events-none opacity-50",
                  )}
                >
                  Weiter <ArrowRight className="h-4 w-4" />
                </button>
              ) : (
                <button
                  onClick={submit}
                  disabled={createCheckout.isPending}
                  className="btn-glow inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-semibold font-display"
                >
                  {createCheckout.isPending ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" /> Wird vorbereitet …
                    </>
                  ) : (
                    <>
                      Zahlungspflichtig bestellen <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </button>
              )}
            </div>
          </div>

          {/* Trust footnote */}
          <p className="mt-6 flex items-center justify-center gap-2 text-center text-xs text-white/50">
            <ShieldCheck className="h-3.5 w-3.5 text-teal-light" />
            Zahlung über Stripe · SSL-verschlüsselt · monatlich kündbar
          </p>
          <p className="mt-2 text-center text-xs text-white/40">
            Lieber erst testen?{" "}
            <a
              href={PORTAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-teal-light underline-offset-2 hover:underline"
            >
              Software-Vorschau ansehen
            </a>
          </p>
        </div>
      </main>
    </div>
  );
}

/* ---------------- Sub-components ---------------- */

function Stepper({ step }: { step: number }) {
  return (
    <ol className="flex items-center justify-between gap-2">
      {STEPS.map((label, i) => {
        const done = i < step;
        const active = i === step;
        return (
          <li key={label} className="flex flex-1 items-center gap-2 last:flex-none">
            <div className="flex items-center gap-2.5">
              <span
                className={cn(
                  "flex h-9 w-9 shrink-0 items-center justify-center rounded-full border text-sm font-semibold transition-all",
                  done && "border-teal bg-teal text-white",
                  active && "border-amber bg-amber/15 text-amber-light",
                  !done && !active && "border-white/20 bg-white/5 text-white/50",
                )}
                style={
                  done ? { background: "#1b9aaa", borderColor: "#1b9aaa" } : undefined
                }
              >
                {done ? <Check className="h-4 w-4" /> : i + 1}
              </span>
              <span
                className={cn(
                  "hidden text-sm font-medium sm:block",
                  active ? "text-white" : "text-white/55",
                )}
              >
                {label}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <span
                className={cn(
                  "h-px flex-1 transition-colors",
                  i < step ? "bg-teal" : "bg-white/15",
                )}
                style={i < step ? { background: "#1b9aaa" } : undefined}
              />
            )}
          </li>
        );
      })}
    </ol>
  );
}

function StepProduct({
  product,
  onSelect,
}: {
  product: ProductLine | null;
  onSelect: (p: ProductLine) => void;
}) {
  const cards: {
    id: ProductLine;
    icon: React.ReactNode;
    name: string;
    tagline: string;
  }[] = [
    {
      id: "partner",
      icon: <LayoutDashboard className="h-6 w-6" />,
      name: PRODUCTS.partner.name,
      tagline: PRODUCTS.partner.tagline,
    },
    {
      id: "voice",
      icon: <Phone className="h-6 w-6" />,
      name: PRODUCTS.voice.name,
      tagline: PRODUCTS.voice.tagline,
    },
  ];
  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-white">
        Wofür möchten Sie sich registrieren?
      </h1>
      <p className="mt-2 text-white/60">
        Wählen Sie das Produkt, das zu Ihrem Betrieb passt. Beides lässt sich
        später kombinieren.
      </p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {cards.map((c) => {
          const selected = product === c.id;
          return (
            <button
              key={c.id}
              onClick={() => onSelect(c.id)}
              className={cn(
                "group relative rounded-2xl border p-6 text-left transition-all duration-200",
                selected
                  ? "border-amber bg-amber/10"
                  : "border-white/15 bg-white/5 hover:border-white/30 hover:bg-white/10",
              )}
            >
              <div
                className={cn(
                  "flex h-12 w-12 items-center justify-center rounded-xl",
                  selected ? "bg-amber/20 text-amber-light" : "bg-teal/15 text-teal-light",
                )}
              >
                {c.icon}
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-white">
                {c.name}
              </h3>
              <p className="mt-1.5 text-sm text-white/60">{c.tagline}</p>
              {selected && (
                <span className="absolute right-4 top-4 flex h-6 w-6 items-center justify-center rounded-full bg-amber text-white">
                  <Check className="h-3.5 w-3.5" />
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function StepPackage({
  product,
  partnerType,
  plan,
  isLawyer,
  onPartnerType,
  onPlan,
}: {
  product: ProductLine;
  partnerType: PartnerType | null;
  plan: PlanId | null;
  isLawyer: boolean;
  onPartnerType: (t: PartnerType) => void;
  onPlan: (p: PlanId) => void;
}) {
  const plans = PRODUCTS[product].plans;
  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-white">
        Ihr Profil &amp; Paket
      </h1>
      <p className="mt-2 text-white/60">
        Damit wir Sie korrekt zuordnen und freischalten können.
      </p>

      {/* Partner type */}
      <div className="mt-6">
        <label className="mb-2 block text-sm font-semibold text-white/80">
          Ich bin …
        </label>
        <div className="grid gap-2.5 sm:grid-cols-2">
          {PARTNER_TYPES.map((t) => {
            const selected = partnerType === t.id;
            return (
              <button
                key={t.id}
                onClick={() => onPartnerType(t.id)}
                className={cn(
                  "rounded-xl border px-4 py-3 text-left text-sm font-medium transition-all",
                  selected
                    ? "border-teal bg-teal/15 text-white"
                    : "border-white/15 bg-white/5 text-white/70 hover:border-white/30",
                )}
              >
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Compliance notice for lawyers */}
      {isLawyer && (
        <div className="mt-4 flex gap-3 rounded-xl border border-teal/40 bg-teal/10 p-4">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-teal-light" />
          <p className="text-sm text-white/80">
            <strong className="text-white">Hinweis für Rechtsanwälte:</strong>{" "}
            Gutachtery24 ist eine reine Software- und Infrastrukturlösung
            (Case-Management, Termine, Erreichbarkeit). Es erfolgt{" "}
            <strong>keine Mandatsvermittlung</strong> und keine erfolgsabhängige
            Vergütung für die Zuführung von Mandaten. Die Nutzung ist mit den
            berufsrechtlichen Vorgaben (insb. § 49b BRAO) vereinbar.
          </p>
        </div>
      )}

      {/* Plans */}
      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        {plans.map((p) => {
          const selected = plan === p.id;
          return (
            <button
              key={p.id}
              onClick={() => onPlan(p.id)}
              className={cn(
                "relative flex flex-col rounded-2xl border p-5 text-left transition-all duration-200",
                selected
                  ? "border-amber bg-amber/10"
                  : "border-white/15 bg-white/5 hover:border-white/30 hover:bg-white/10",
                p.recommended && !selected && "border-teal/50",
              )}
            >
              {p.recommended && (
                <span className="mb-2 inline-flex w-fit items-center gap-1 rounded-full bg-teal/20 px-2.5 py-0.5 text-xs font-semibold text-teal-light">
                  <Star className="h-3 w-3" /> Empfehlung
                </span>
              )}
              <h3 className="font-display text-base font-bold text-white">
                {p.name}
              </h3>
              <div className="mt-2 flex items-baseline gap-1">
                <span className="font-display text-2xl font-bold text-white">
                  {formatEUR(p.monthlyAmount)}
                </span>
                <span className="text-sm text-white/50">/Monat</span>
              </div>
              <p className="mt-1 text-xs text-white/55">{p.variableLabel}</p>
              <ul className="mt-3 space-y-1.5 border-t border-white/10 pt-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-xs text-white/70">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-light" />
                    {f}
                  </li>
                ))}
              </ul>
              {selected && (
                <span className="absolute right-3 top-3 flex h-6 w-6 items-center justify-center rounded-full bg-amber text-white">
                  <Check className="h-3.5 w-3.5" />
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

type FormState = {
  contactName: string;
  companyName: string;
  email: string;
  phone: string;
  region: string;
  message: string;
  accept: boolean;
};

function StepContact({
  form,
  setForm,
  isLawyer,
}: {
  form: FormState;
  setForm: React.Dispatch<React.SetStateAction<FormState>>;
  isLawyer: boolean;
}) {
  const field =
    "w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder-white/35 outline-none transition-colors focus:border-teal focus:bg-white/8";
  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-white">Ihre Kontaktdaten</h1>
      <p className="mt-2 text-white/60">
        Für die Einrichtung Ihres {isLawyer ? "Kanzlei" : "Betriebs"}-Zugangs.
      </p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label className="mb-1.5 block text-sm font-medium text-white/80">
            Ansprechpartner*in <span className="text-amber-light">*</span>
          </label>
          <input
            className={field}
            value={form.contactName}
            onChange={(e) => setForm((f) => ({ ...f, contactName: e.target.value }))}
            placeholder="Vor- und Nachname"
          />
        </div>
        <div className="sm:col-span-2">
          <label className="mb-1.5 block text-sm font-medium text-white/80">
            {isLawyer ? "Kanzlei" : "Firma / Betrieb"}
          </label>
          <input
            className={field}
            value={form.companyName}
            onChange={(e) => setForm((f) => ({ ...f, companyName: e.target.value }))}
            placeholder={isLawyer ? "Name der Kanzlei" : "Name des Betriebs"}
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-white/80">
            E-Mail <span className="text-amber-light">*</span>
          </label>
          <input
            type="email"
            className={field}
            value={form.email}
            onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
            placeholder="name@beispiel.de"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-white/80">
            Telefon
          </label>
          <input
            className={field}
            value={form.phone}
            onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
            placeholder="030 1234567"
          />
        </div>
        <div className="sm:col-span-2">
          <label className="mb-1.5 block text-sm font-medium text-white/80">
            Einsatzregion / PLZ-Gebiet
          </label>
          <input
            className={field}
            value={form.region}
            onChange={(e) => setForm((f) => ({ ...f, region: e.target.value }))}
            placeholder="z. B. Berlin / 10–13"
          />
        </div>
        <div className="sm:col-span-2">
          <label className="mb-1.5 block text-sm font-medium text-white/80">
            Nachricht (optional)
          </label>
          <textarea
            className={cn(field, "min-h-[90px] resize-y")}
            value={form.message}
            onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
            placeholder="Besonderheiten, Fragen, gewünschter Starttermin …"
          />
        </div>
      </div>

      <label className="mt-5 flex cursor-pointer items-start gap-3 text-sm text-white/70">
        <input
          type="checkbox"
          checked={form.accept}
          onChange={(e) => setForm((f) => ({ ...f, accept: e.target.checked }))}
          className="mt-0.5 h-4 w-4 shrink-0 rounded border-white/30 bg-white/10 accent-[#f2a341]"
        />
        <span>
          Ich akzeptiere die{" "}
          <a href="#" className="text-teal-light hover:underline">
            AGB
          </a>{" "}
          und{" "}
          <a href="#" className="text-teal-light hover:underline">
            Datenschutzbestimmungen
          </a>{" "}
          und stimme der Kontaktaufnahme zu. <span className="text-amber-light">*</span>
        </span>
      </label>
    </div>
  );
}

function StepSummary({
  product,
  planName,
  monthly,
  variableLabel,
  partnerType,
  isLawyer,
  form,
}: {
  product: ProductLine;
  planName: string;
  monthly: number;
  variableLabel: string;
  partnerType: PartnerType;
  isLawyer: boolean;
  form: FormState;
}) {
  const typeLabel =
    PARTNER_TYPES.find((t) => t.id === partnerType)?.label ?? partnerType;
  const row = "flex items-center justify-between gap-4 py-2.5 text-sm";
  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-white">Übersicht &amp; Bestellung</h1>
      <p className="mt-2 text-white/60">
        Bitte prüfen Sie Ihre Angaben. Im nächsten Schritt erfolgt die sichere
        Zahlung über Stripe.
      </p>

      <div className="mt-6 rounded-2xl border border-white/12 bg-white/5">
        <div className="divide-y divide-white/10 px-5">
          <div className={row}>
            <span className="text-white/55">Produkt</span>
            <span className="font-medium text-white">{PRODUCTS[product].name}</span>
          </div>
          <div className={row}>
            <span className="text-white/55">Paket</span>
            <span className="font-medium text-white">{planName}</span>
          </div>
          <div className={row}>
            <span className="text-white/55">Profil</span>
            <span className="font-medium text-white">{typeLabel}</span>
          </div>
          <div className={row}>
            <span className="text-white/55">Ansprechpartner</span>
            <span className="font-medium text-white">{form.contactName}</span>
          </div>
          {form.companyName && (
            <div className={row}>
              <span className="text-white/55">{isLawyer ? "Kanzlei" : "Firma"}</span>
              <span className="font-medium text-white">{form.companyName}</span>
            </div>
          )}
          <div className={row}>
            <span className="text-white/55">E-Mail</span>
            <span className="font-medium text-white">{form.email}</span>
          </div>
        </div>
      </div>

      {/* Price box */}
      <div className="mt-4 rounded-2xl border border-amber/30 bg-amber/10 p-5">
        <div className="flex items-baseline justify-between">
          <span className="text-white/80">Monatliche Grundgebühr</span>
          <span className="font-display text-2xl font-bold text-white">
            {formatEUR(monthly)}
            <span className="text-sm font-normal text-white/55"> /Monat</span>
          </span>
        </div>
        <p className="mt-1.5 text-xs text-white/60">
          Zzgl. variabler Komponente: {variableLabel}. Alle Preise zzgl. USt.
          Monatlich kündbar.
        </p>
      </div>

      {isLawyer && (
        <p className="mt-4 text-xs leading-relaxed text-white/50">
          Hinweis: Reine Softwarenutzung ohne Mandatsvermittlung; keine
          erfolgsabhängige Vergütung (§ 49b BRAO).
        </p>
      )}
    </div>
  );
}
