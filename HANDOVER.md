# Gutachtery24 Landingpage — Übergabe & offene Befüllpunkte

Die Landingpage, die Buchungsstrecke (`/buchung`) mit Stripe-Checkout und die
Rechtstext-Unterseiten sind fertig gebaut und getestet. Bewusst **nicht
erfunden** wurden alle echten Geschäfts-, Kontakt- und Rechtsdaten sowie
Kundenstimmen — diese sind im Code als `[[PLATZHALTER]]` markiert und müssen
vor dem Livegang ersetzt werden. Diese Datei fasst zusammen, was wo zu tun ist.

## 1. Stripe-Preise (Secrets, kein Code-Eingriff nötig)

Der Checkout verwendet die echten Stripe-Price-IDs automatisch, sobald sie als
Projekt-Secrets gesetzt sind. Ohne diese Secrets erzeugt der Checkout die
Position dynamisch (Fallback), bleibt also sofort testbar.

| Secret-Name | Paket |
| --- | --- |
| `STRIPE_PRICE_PARTNER_BASIS` | GT24 Partner Basis (129 €/Monat) |
| `STRIPE_PRICE_PARTNER_PRO` | GT24 Partner Pro (249 €/Monat) |
| `STRIPE_PRICE_PARTNER_ELITE` | GT24 Partner Elite (449 €/Monat) |
| `STRIPE_PRICE_VOICE_BASIS` | GT24 Voice Basis (219 €/Monat) |
| `STRIPE_PRICE_VOICE_PRO` | GT24 Voice Pro (379 €/Monat) |
| `STRIPE_PRICE_VOICE_ELITE` | GT24 Voice Elite (649 €/Monat) |

Werte im Format `price_...` in den Projekt-Secrets hinterlegen. Die variable
Komponente (pro Auftrag / pro Minute) ggf. als zusätzliche metered Prices in
Stripe anlegen — die Architektur ist darauf vorbereitet.

## 2. Kontaktdaten (Footer)

In `client/src/components/Footer.tsx` zu ersetzen:
`[[E-MAIL]]`, `[[TELEFON]]`, `[[ADRESSE / FIRMA]]`.

## 3. Kundenstimmen / O-Ton (Social Proof)

In `client/src/components/SocialProof.tsx` sind drei Zitat-Slots als
`[[O-TON_PARTNER_1..3]]` und `[[NAME / FUNKTION 1..3]]` markiert. Erst nach
ausdrücklicher Freigabe der jeweiligen Partner einsetzen. Die echten
Partner-Logos sind bereits live.

## 4. Rechtstexte (anwaltlich prüfen lassen)

Die Seiten `/impressum`, `/datenschutz` und `/agb` sind strukturierte Vorlagen.
Alle `[[...]]`-Felder (Firma, Anschrift, USt-IdNr., Registergericht/HRB-Nummer,
zuständige Aufsichtsbehörde, Hosting-Anbieter, Laufzeit/Kündigungsfrist,
Gerichtsstand, Datenschutzbeauftragter u. a.) müssen befüllt und vor
Veröffentlichung rechtlich geprüft werden. Die betroffenen Dateien:
`client/src/pages/Impressum.tsx`, `Datenschutz.tsx`, `AGB.tsx`.

## Status

- Alle Routen liefern HTTP 200: `/`, `/buchung`, `/buchung/erfolg`,
  `/impressum`, `/datenschutz`, `/agb`
- 14/14 Vitest-Tests grün, 0 TypeScript-Fehler
- Stripe-Test-Umgebung aktiv (Transaktionen simuliert, kein echtes Geld)
