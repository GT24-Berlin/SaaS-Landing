
## Update 2: Echte Inhalte, Buchungsstrecke & Stripe

- [x] "Token"-Wording durchgängig durch "geschützter Fallbereich" ersetzt
- [x] Feature-Texte an echte Plattform angeglichen (Statusverteilung, Lanes Gutachter/Anwalt, Gutachten-Kennzahlen)
- [x] Einsparpotenzial-Section mit realen Modellwerten (-71/-76/-80/-80/-93 %) als animierte Vergleichsbalken
- [x] Partner-Logos (Unfallprofis, advosoft, reuterkiez, Unfallprofi24) monochrom aufbereitet
- [x] Logo-Leiste im Hero mit Hover-Farbeffekt, Platzhalter ersetzt
- [x] CTAs auf interne Buchungsseite /buchung umgestellt
- [x] Ghost-Button "Software-Vorschau ansehen" -> portal.gutachtery24.de (neuer Tab, UTM)
- [x] Preis-Section auf echte GT24-Partner-Pakete (129/249/449 €) umgebaut
- [x] Projekt auf Full-Stack (db, server, user) ausgebaut
- [x] Stripe-Feature aktiviert + stripe SDK installiert
- [x] bookings-Tabelle (nur Lead-/Geschäftsdaten + Stripe-IDs) angelegt
- [x] Zentraler Produktkatalog shared/products.ts (Partner & Voice, echte Preise, Platzhalter-Price-IDs)
- [x] Booking-Router: createCheckout (subscription) + status, mit price_data-Fallback
- [x] Stripe-Webhook unter /api/stripe/webhook (raw body vor json parser)
- [x] 4-Schritte-Buchungsseite /buchung mit Fortschrittsanzeige
- [x] Partnertyp-Auswahl + § 49b BRAO Compliance-Hinweis für Anwälte
- [x] Kontextsensitive Labels (Kanzlei/Büro/Werkstatt) je Partnertyp
- [x] Übersicht-Schritt + "Zahlungspflichtig bestellen" -> Stripe Checkout (end-to-end getestet)
- [x] Erfolgsseite /buchung/erfolg mit Statusabfrage
- [x] Vitest-Tests für Produktkatalog & Checkout-Logik (10 Tests grün)

## Offen (vom Kunden zu liefern – bewusst NICHT erfunden)
- [ ] HANDOVER: Echte Stripe-Price-IDs als Secrets setzen (STRIPE_PRICE_PARTNER_BASIS/PRO/ELITE, STRIPE_PRICE_VOICE_BASIS/PRO/ELITE)
- [ ] HANDOVER: Metered/Usage-Preise für variable Komponente (pro Auftrag / pro Minute) in Stripe anlegen
- [x] Rechtstexte: Impressum, Datenschutz, AGB als Unterseiten (Vorlagen mit Platzhaltern)
- [ ] HANDOVER: O-Ton-Referenzen in SocialProof (3 Slots) nach Freigabe befüllen
- [ ] HANDOVER: Kontaktdaten im Footer (E-Mail, Telefon, Adresse/Firma) eintragen
- [ ] HANDOVER: Rechtstext-Platzhalter ([[Firma]], [[Anschrift]], [[USt-IdNr.]] etc.) anwaltlich prüfen & befüllen

## Update 3: Rechtstext-Unterseiten

- [x] Wiederverwendbare LegalPage-Layout-Hülle (Glass, Aurora, Header, Footer-Light)
- [x] Impressum-Seite (§ 5 DDG / § 18 MStV) mit markierten Platzhaltern
- [x] Datenschutzerklärung (DSGVO, inkl. Stripe-Abschnitt) mit Platzhaltern
- [x] AGB-Seite (B2B-SaaS) mit Platzhaltern
- [x] Routen /impressum, /datenschutz, /agb in App.tsx verdrahtet
- [x] Footer-Links auf echte Routen umgestellt (statt Platzhalter-Toast)
- [x] legal-prose Typografie-Utility in index.css
## Update 4: Social Proof & Footer ehrlich gemacht

- [x] SocialProof.tsx neu: keine erfundenen Zitate/KPIs; faktische Trust-Kennzahlen (Modellrechnung), echte Partner-Logos, ehrlich markierte O-Ton-Platzhalter
- [x] Footer.tsx: Logo-Platzhalter durch echte monochrome PARTNER_LOGOS ersetzt
- [x] Hero.tsx: [[ANZAHL_PARTNER]] durch faktische Trust-Aussage ersetzt
- [x] Stale Vite-Cache-Fehler (BookingSuccess) per Server-Neustart behoben
- [x] Alle Routen liefern HTTP 200 (/, /buchung, /buchung/erfolg, /impressum, /datenschutz, /agb)
- [x] 10/10 Vitest-Tests grün

## Update 5: Stripe-Price-IDs env-basiert (keine [[Platzhalter]] mehr im Code)

- [x] resolveStripePriceId/priceEnvKey/isRealPriceId in shared/products.ts ergaenzt (Env-Konvention STRIPE_PRICE_<PRODUCT>_<PLAN>)
- [x] Booking-Router nutzt resolveStripePriceId(process.env); price_data-Fallback bleibt erhalten
- [x] Tote [[STRIPE_PRICE_ID_*]]-Felder (stripeBasePriceId/stripeMeteredPriceId) aus site.ts entfernt
- [x] Katalog-stripePriceId auf "" gesetzt (Env ist Source of Truth)
- [x] Vitest erweitert: 14/14 Tests gruen, 0 TS-Fehler
