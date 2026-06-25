# Gutachtery24 – Design-Konzept (Liquid Glass / Glassmorphism)

## Drei stilistische Ansätze

### 1. "Lumen Depth" – Tiefes Navy-Glas mit leuchtenden Akzenten
Frosted-Glass-Karten schweben über einem tiefen, langsam wandernden Navy→Teal-Verlauf mit leuchtenden Amber-CTAs. Premium, technologisch, vertrauenswürdig – ein „Cockpit"-Gefühl für Profis.
**Probability: 0.07**

### 2. "Aurora Clinical" – Helles, klinisch-klares Glas
Off-White-Hintergrund mit pastelligen Aurora-Schleiern, semi-transparente weiße Karten, sehr luftig und seriös wie eine Versicherungs-/Legal-Tech-Plattform.
**Probability: 0.04**

### 3. "Carbon Prism" – Dunkles technisches Raster mit prismatischen Reflexen
Dunkler Carbon-Hintergrund mit feinem technischem Raster, prismatische Glas-Kanten und scharfe geometrische Akzente – sehr „engineering/SaaS-Tool".
**Probability: 0.03**

---

## GEWÄHLTER ANSATZ: "Lumen Depth"

### Design Movement
Glassmorphism / "Liquid Glass" im Geiste von Apples visionOS-Materialsprache, kombiniert mit dem Cockpit-Vertrauen moderner Fintech/Legal-Tech-Dashboards (Linear, Arc, Mercury).

### Core Principles
1. **Tiefe statt Flachheit** – Mehrschichtige, weiche Schatten und gestapelte Glasebenen erzeugen physische Tiefe; nie harte Drop-Shadows.
2. **Ruhiges Leuchten** – Akzente leuchten gezielt (Amber-CTA-Glow, Teal-Highlights); der Rest bleibt ruhig und dunkel für maximalen Fokus.
3. **Lesbarkeit zuerst** – Trotz Glas: hoher Textkontrast, klare Hierarchie, großzügiger Zeilenabstand. Glas dient dem Inhalt, nicht umgekehrt.
4. **Bewegung als Atem** – Der Hintergrundverlauf „atmet" langsam; Sections faden sanft ein; nichts springt oder blinkt.

### Color Philosophy
Die Basis ist tiefes Navy (#0B2545 / #13315C) – es vermittelt Seriosität, Stabilität und Nacht-Cockpit-Fokus. Teal (#1B9AAA) ist die „lebendige Intelligenz" des Systems (Sync, Daten, KI). Amber (#F2A341) ist warm, menschlich und handlungsauffordernd – exklusiv für CTAs reserviert, damit jeder Klickpunkt sofort erkennbar ist. Weiß/Off-White trägt Lesetext auf Glasflächen.

### Layout Paradigm
Asymmetrische, gestaffelte Kompositionen statt zentriertem Stack. Hero mit versetztem Text-links/Visual-rechts. Feature-Deep-Dive im Zick-Zack. USP-Kacheln in unregelmäßigem Bento-ähnlichem Grid. Großzügiger Weißraum, klare vertikale Rhythmik.

### Signature Elements
1. **Schwebende Glas-Karten** mit 1px rgba(255,255,255,0.18)-Border, backdrop-blur und innerem Top-Highlight (subtiler Lichtreflex an der Oberkante).
2. **Amber-Glow-CTA** – Verlaufsbutton mit weichem leuchtenden Schein, der bei Hover sanft pulsiert/skaliert.
3. **„Atmender" Aurora-Verlauf** – langsam animierte radiale Navy→Teal-Blobs im Hintergrund.

### Interaction Philosophy
Interaktionen bestätigen ruhig und präzise: Buttons scale(0.97) beim Druck, Karten heben sich bei Hover leicht (translateY + verstärkter Glow). Keine verspielten Effekte – alles wirkt wertig und kontrolliert.

### Animation
Scroll-getriggerte Fade-In + leichtes translateY (16–24px), gestaffelt 60–80ms. Hintergrund-Blobs in 18–25s Endlos-Loop. Hover-Transitions 160–250ms mit ease-out cubic-bezier(0.23, 1, 0.32, 1). prefers-reduced-motion respektiert.

### Typography System
Display/Headlines: **Sora** (geometrisch, selbstbewusst, modern) in 600/700.
Body/UI: **Inter** (höchste Lesbarkeit) in 400/500.
Hero H1 ≥ 54px Desktop, kräftiges tracking-tight. Großzügige line-height (1.6) im Fließtext.

### Brand Essence
Das Betriebssystem für die Unfall-Schadenabwicklung – für Gutachter, Anwälte und Werkstätten, die weniger verwalten und mehr abschließen wollen. **Personality: präzise, souverän, entlastend.**

### Brand Voice
Klar, kompetent, auf Augenhöhe. Nutzenorientiert, keine Buzzwords. Bei Anwälten berufsrechtssensibel (kein „Mandate kaufen", sondern Infrastruktur/Effizienz).
Beispiel 1 (Headline): „Mehr Fälle. Weniger Verwaltung. Ein System."
Beispiel 2 (CTA-Kontext): „Sie sehen jeden Fall auf einen Blick – ohne Excel, ohne Telefonketten."

### Wordmark & Logo
Wortmarke „Gutachtery24" in Sora SemiBold; davor ein abstraktes Glas-Symbol: zwei sich überlappende, abgerundete Rauten/Schilde (steht für Schutz + Verbindung) mit Teal→Amber-Verlaufskante. Kein Standardfont-Schriftzug allein.

### Signature Brand Color
**Lumen Amber #F2A341** als unverwechselbare Handlungsfarbe, getragen vom tiefen Navy-Grund.

## Style Decisions
(Wird bei Bedarf nach Style-Review ergänzt.)
