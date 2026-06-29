/**
 * Allgemeine Geschäftsbedingungen (AGB) — strukturierte Vorlage für B2B-SaaS.
 * Konkrete Beträge, Fristen und Klauseln müssen rechtlich geprüft werden.
 */
import LegalPage from "@/components/LegalPage";

const PH = ({ children }: { children: React.ReactNode }) => (
  <span className="ph">{children}</span>
);

export default function AGB() {
  return (
    <LegalPage
      title="Allgemeine Geschäftsbedingungen"
      subtitle="AGB für die Nutzung der Software-as-a-Service-Leistungen von Gutachtery24 (B2B)."
    >
      <h2>§ 1 Geltungsbereich</h2>
      <p>
        Diese Allgemeinen Geschäftsbedingungen (nachfolgend „AGB") gelten für sämtliche
        Verträge über die Nutzung der von <PH>[[FIRMA]]</PH> (nachfolgend „Anbieter")
        bereitgestellten Software- und Plattformleistungen GT24 Partner und GT24 Voice
        (nachfolgend „Leistungen"). Die Leistungen richten sich ausschließlich an
        Unternehmer im Sinne des § 14 BGB.
      </p>

      <h2>§ 2 Leistungsgegenstand</h2>
      <p>
        Der Anbieter stellt eine cloudbasierte Software zur Organisation und
        Abwicklung von Unfall-Schadenfällen sowie optionale KI-gestützte
        Telefonie-Funktionen (GT24 Voice) zur Verfügung. Der konkrete Funktionsumfang
        richtet sich nach dem gewählten Paket gemäß der zum Vertragsschluss gültigen
        Leistungsbeschreibung. Gutachtery24 ist eine Software- und
        Infrastrukturlösung; es erfolgt keine Rechtsdienstleistung und keine
        Vermittlung konkreter Mandate.
      </p>

      <h2>§ 3 Vertragsschluss</h2>
      <p>
        Die Darstellung der Pakete stellt kein bindendes Angebot dar. Mit Absenden der
        Buchung über das Buchungsformular gibt der Kunde ein verbindliches Angebot ab.
        Der Vertrag kommt mit Bestätigung durch den Anbieter bzw. mit Bereitstellung
        des Zugangs zustande.
      </p>

      <h2>§ 4 Preise und Zahlungsbedingungen</h2>
      <p>
        Es gelten die im Buchungsprozess angegebenen Preise. Diese verstehen sich,
        sofern nicht anders angegeben, zzgl. der gesetzlichen Umsatzsteuer. Die
        monatliche Grundgebühr ist im Voraus fällig; variable, nutzungsabhängige
        Komponenten (z. B. <PH>[[pro Auftrag / pro Minute]]</PH>) werden periodisch
        abgerechnet. Die Zahlungsabwicklung erfolgt über den Dienstleister Stripe.
      </p>

      <h2>§ 5 Laufzeit und Kündigung</h2>
      <p>
        Der Vertrag wird auf <PH>[[LAUFZEIT, z. B. monatlich]]</PH> geschlossen und
        verlängert sich automatisch um die jeweilige Laufzeit, sofern er nicht mit
        einer Frist von <PH>[[KÜNDIGUNGSFRIST]]</PH> gekündigt wird. Das Recht zur
        außerordentlichen Kündigung aus wichtigem Grund bleibt unberührt.
        Kündigungen bedürfen der Textform.
      </p>

      <h2>§ 6 Pflichten des Kunden</h2>
      <p>
        Der Kunde ist für die Geheimhaltung seiner Zugangsdaten verantwortlich und
        stellt sicher, dass die über die Plattform verarbeiteten Daten rechtmäßig
        erhoben wurden. Soweit der Kunde berufsrechtlichen Pflichten unterliegt (z. B.
        Rechtsanwältinnen und Rechtsanwälte gemäß BRAO), ist er für deren Einhaltung
        bei der Nutzung der Plattform selbst verantwortlich.
      </p>

      <h2>§ 7 Verfügbarkeit</h2>
      <p>
        Der Anbieter bemüht sich um eine möglichst unterbrechungsfreie Verfügbarkeit
        der Leistungen. Geplante Wartungsarbeiten werden, soweit möglich, rechtzeitig
        angekündigt. Eine konkrete Verfügbarkeit (SLA) gilt nur, soweit ausdrücklich
        vereinbart (<PH>[[SLA-Details paketabhängig]]</PH>).
      </p>

      <h2>§ 8 Datenschutz und Auftragsverarbeitung</h2>
      <p>
        Soweit der Anbieter im Auftrag des Kunden personenbezogene Daten verarbeitet,
        schließen die Parteien einen Vertrag zur Auftragsverarbeitung gemäß Art. 28
        DSGVO. Im Übrigen gilt die <a href="/datenschutz">Datenschutzerklärung</a>.
      </p>

      <h2>§ 9 Haftung</h2>
      <p>
        Der Anbieter haftet unbeschränkt bei Vorsatz und grober Fahrlässigkeit sowie
        nach dem Produkthaftungsgesetz. Bei leicht fahrlässiger Verletzung wesentlicher
        Vertragspflichten ist die Haftung auf den vertragstypischen, vorhersehbaren
        Schaden begrenzt. Im Übrigen ist die Haftung ausgeschlossen.
      </p>

      <h2>§ 10 Schlussbestimmungen</h2>
      <p>
        Es gilt das Recht der Bundesrepublik Deutschland. Gerichtsstand ist, soweit
        zulässig, <PH>[[GERICHTSSTAND / SITZ]]</PH>. Sollten einzelne Bestimmungen
        unwirksam sein, bleibt die Wirksamkeit der übrigen Bestimmungen unberührt.
      </p>
    </LegalPage>
  );
}
