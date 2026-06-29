/**
 * Impressum — strukturierte Vorlage nach § 5 DDG (vormals § 5 TMG) und § 18 MStV.
 * Pflichtangaben sind als Platzhalter markiert und müssen vom Kunden befüllt werden.
 */
import LegalPage from "@/components/LegalPage";

const PH = ({ children }: { children: React.ReactNode }) => (
  <span className="ph">{children}</span>
);

export default function Impressum() {
  return (
    <LegalPage
      title="Impressum"
      subtitle="Angaben gemäß § 5 DDG (Digitale-Dienste-Gesetz) und § 18 Abs. 2 MStV."
    >
      <h2>Diensteanbieter</h2>
      <p>
        <PH>[[FIRMA / GESELLSCHAFT, z. B. Gutachtery24 GmbH]]</PH>
        <br />
        <PH>[[STRASSE UND HAUSNUMMER]]</PH>
        <br />
        <PH>[[PLZ ORT]]</PH>
        <br />
        <PH>[[LAND]]</PH>
      </p>

      <h2>Vertreten durch</h2>
      <p>
        <PH>[[VERTRETUNGSBERECHTIGTE PERSON(EN), z. B. Geschäftsführer Max Mustermann]]</PH>
      </p>

      <h2>Kontakt</h2>
      <p>
        Telefon: <PH>[[TELEFON]]</PH>
        <br />
        E-Mail: <PH>[[E-MAIL]]</PH>
      </p>

      <h2>Registereintrag</h2>
      <p>
        Eintragung im Handelsregister.
        <br />
        Registergericht: <PH>[[REGISTERGERICHT]]</PH>
        <br />
        Registernummer: <PH>[[HRB-NUMMER]]</PH>
      </p>

      <h2>Umsatzsteuer-Identifikationsnummer</h2>
      <p>
        Umsatzsteuer-Identifikationsnummer gemäß § 27 a Umsatzsteuergesetz:
        <br />
        <PH>[[USt-IdNr., z. B. DE123456789]]</PH>
      </p>

      <h2>Redaktionell verantwortlich (§ 18 Abs. 2 MStV)</h2>
      <p>
        <PH>[[NAME UND ANSCHRIFT DER VERANTWORTLICHEN PERSON]]</PH>
      </p>

      <h2>EU-Streitschlichtung</h2>
      <p>
        Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung
        (OS) bereit:{" "}
        <a href="https://ec.europa.eu/consumers/odr/" target="_blank" rel="noopener noreferrer">
          https://ec.europa.eu/consumers/odr/
        </a>
        . Unsere E-Mail-Adresse finden Sie oben im Impressum.
      </p>

      <h2>Verbraucherstreitbeilegung / Universalschlichtungsstelle</h2>
      <p>
        Wir sind <PH>[[nicht bereit / bereit]]</PH>, an einem Streitbeilegungsverfahren
        vor einer Verbraucherschlichtungsstelle teilzunehmen.
      </p>

      <h2>Haftung für Inhalte</h2>
      <p>
        Als Diensteanbieter sind wir gemäß § 7 Abs. 1 DDG für eigene Inhalte auf
        diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10
        DDG sind wir als Diensteanbieter jedoch nicht verpflichtet, übermittelte oder
        gespeicherte fremde Informationen zu überwachen oder nach Umständen zu
        forschen, die auf eine rechtswidrige Tätigkeit hinweisen.
      </p>

      <h2>Haftung für Links</h2>
      <p>
        Unser Angebot enthält ggf. Links zu externen Websites Dritter, auf deren
        Inhalte wir keinen Einfluss haben. Deshalb können wir für diese fremden
        Inhalte auch keine Gewähr übernehmen. Für die Inhalte der verlinkten Seiten
        ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich.
      </p>

      <h2>Urheberrecht</h2>
      <p>
        Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten
        unterliegen dem deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung,
        Verbreitung und jede Art der Verwertung außerhalb der Grenzen des
        Urheberrechtes bedürfen der schriftlichen Zustimmung des jeweiligen Autors
        bzw. Erstellers.
      </p>
    </LegalPage>
  );
}
