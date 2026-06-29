/**
 * Datenschutzerklärung — strukturierte Vorlage nach DSGVO.
 * Konkrete Verantwortliche, Dienstleister und Speicherfristen sind als Platzhalter
 * markiert und müssen rechtlich geprüft befüllt werden.
 */
import LegalPage from "@/components/LegalPage";

const PH = ({ children }: { children: React.ReactNode }) => (
  <span className="ph">{children}</span>
);

export default function Datenschutz() {
  return (
    <LegalPage
      title="Datenschutzerklärung"
      subtitle="Informationen zur Verarbeitung personenbezogener Daten gemäß Art. 13, 14 DSGVO."
    >
      <h2>1. Verantwortlicher</h2>
      <p>
        Verantwortlich für die Datenverarbeitung auf dieser Website ist:
        <br />
        <PH>[[FIRMA]]</PH>, <PH>[[ANSCHRIFT]]</PH>
        <br />
        E-Mail: <PH>[[E-MAIL]]</PH> · Telefon: <PH>[[TELEFON]]</PH>
      </p>

      <h2>2. Datenschutzbeauftragter</h2>
      <p>
        <PH>[[NAME / KONTAKT DES DSB – falls bestellt, sonst entfernen]]</PH>
      </p>

      <h2>3. Allgemeines zur Datenverarbeitung</h2>
      <p>
        Wir verarbeiten personenbezogene Daten unserer Nutzer grundsätzlich nur,
        soweit dies zur Bereitstellung einer funktionsfähigen Website sowie unserer
        Inhalte und Leistungen erforderlich ist. Rechtsgrundlagen sind insbesondere
        Art. 6 Abs. 1 lit. a (Einwilligung), lit. b (Vertrag), lit. c (rechtliche
        Verpflichtung) und lit. f (berechtigtes Interesse) DSGVO.
      </p>

      <h2>4. Hosting und Server-Logfiles</h2>
      <p>
        Diese Website wird bei <PH>[[HOSTING-ANBIETER / EU-REGION]]</PH> gehostet.
        Beim Aufruf erhebt der Provider automatisch Informationen in Server-Logfiles
        (z. B. IP-Adresse, Datum und Uhrzeit, abgerufene Seite, Browsertyp).
        Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Speicherdauer:{" "}
        <PH>[[z. B. 7 Tage]]</PH>.
      </p>

      <h2>5. Cookies und Reichweitenmessung</h2>
      <p>
        Wir verwenden technisch notwendige Cookies sowie – nur mit Ihrer Einwilligung –
        Cookies zur Reichweitenmessung (Analytics). Sie können Ihre Einwilligung über
        unseren Cookie-Banner jederzeit mit Wirkung für die Zukunft anpassen oder
        widerrufen. Eingesetzte Dienste: <PH>[[z. B. selbst-gehostetes Umami,
        weitere Tools]]</PH>.
      </p>

      <h2>6. Kontaktaufnahme und Buchungsformular</h2>
      <p>
        Wenn Sie über das Buchungsformular Kontakt aufnehmen oder ein Paket bestellen,
        verarbeiten wir die von Ihnen angegebenen Daten (Name, Firma/Kanzlei, E-Mail,
        Telefon, Partnertyp, ausgewähltes Paket) zur Bearbeitung Ihrer Anfrage und zur
        Vertragsanbahnung bzw. -durchführung (Art. 6 Abs. 1 lit. b DSGVO).
      </p>

      <h2>7. Zahlungsabwicklung (Stripe)</h2>
      <p>
        Für die Abwicklung von Zahlungen nutzen wir den Zahlungsdienstleister Stripe
        (Stripe Payments Europe, Ltd.). Bei einer Buchung werden die für die
        Zahlungsabwicklung erforderlichen Daten (u. a. Name, E-Mail, Zahlungsdaten)
        an Stripe übermittelt. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b und lit. f
        DSGVO. Weitere Informationen:{" "}
        <a href="https://stripe.com/de/privacy" target="_blank" rel="noopener noreferrer">
          stripe.com/de/privacy
        </a>
        . Zahlungsdaten wie vollständige Kartennummern werden ausschließlich bei
        Stripe und nicht bei uns gespeichert.
      </p>

      <h2>8. Empfänger und Auftragsverarbeiter</h2>
      <p>
        Eine Weitergabe Ihrer Daten erfolgt nur an Dienstleister, mit denen wir – wo
        erforderlich – Auftragsverarbeitungsverträge nach Art. 28 DSGVO geschlossen
        haben (z. B. Hosting, Zahlungsdienstleister). Eine darüber hinausgehende
        Weitergabe an Dritte erfolgt nicht ohne Ihre Einwilligung.
      </p>

      <h2>9. Speicherdauer</h2>
      <p>
        Wir speichern personenbezogene Daten nur so lange, wie dies für die genannten
        Zwecke erforderlich ist oder gesetzliche Aufbewahrungsfristen (z. B. handels-
        und steuerrechtlich) bestehen.
      </p>

      <h2>10. Ihre Rechte</h2>
      <p>Ihnen stehen als betroffene Person folgende Rechte zu:</p>
      <ul>
        <li>Auskunft (Art. 15 DSGVO)</li>
        <li>Berichtigung (Art. 16 DSGVO)</li>
        <li>Löschung (Art. 17 DSGVO)</li>
        <li>Einschränkung der Verarbeitung (Art. 18 DSGVO)</li>
        <li>Datenübertragbarkeit (Art. 20 DSGVO)</li>
        <li>Widerspruch gegen die Verarbeitung (Art. 21 DSGVO)</li>
        <li>Widerruf erteilter Einwilligungen (Art. 7 Abs. 3 DSGVO)</li>
      </ul>

      <h2>11. Beschwerderecht bei der Aufsichtsbehörde</h2>
      <p>
        Sie haben das Recht, sich bei einer Datenschutz-Aufsichtsbehörde zu
        beschweren. Zuständige Behörde: <PH>[[ZUSTÄNDIGE AUFSICHTSBEHÖRDE]]</PH>.
      </p>

      <h2>12. Aktualität</h2>
      <p>
        Diese Datenschutzerklärung ist aktuell gültig. Durch Weiterentwicklung
        unserer Website oder geänderte gesetzliche Vorgaben kann eine Anpassung
        erforderlich werden.
      </p>
    </LegalPage>
  );
}
