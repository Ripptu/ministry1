import { X } from 'lucide-react';

type LegalType = 'impressum' | 'datenschutz' | null;

type Props = {
  activeModal: LegalType;
  onClose: () => void;
};

export default function LegalModals({ activeModal, onClose }: Props) {
  if (!activeModal) return null;

  return (
    <div
      id="legal-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1f2a1d]/75 backdrop-blur-md overflow-y-auto"
    >
      <div
        id="legal-modal-container"
        className="relative bg-[#f4f6f3] w-full max-w-3xl max-h-[85vh] rounded-3xl overflow-hidden shadow-2xl flex flex-col border border-[#1f2a1d]/10 animate-scaleUp"
      >
        
        {/* Modal Header */}
        <div className="px-6 py-4 bg-white border-b border-gray-100 flex items-center justify-between">
          <h3 className="text-lg font-bold text-[#1f2a1d]">
            {activeModal === 'impressum' ? 'Impressum (Angaben gemäß § 5 TMG)' : 'Datenschutzerklärung (DSGVO-Richtlinien)'}
          </h3>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-gray-100 text-[#1f2a1d] transition-colors cursor-pointer"
            aria-label="Schließen"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body scroll area */}
        <div className="p-6 md:p-8 overflow-y-auto space-y-6 text-[#4b5b47] text-xs sm:text-sm leading-relaxed">
          {activeModal === 'impressum' ? (
            <div className="space-y-4">
              <h4 className="text-base font-semibold text-[#1f2a1d]">Herausgeber &amp; Verantwortlicher</h4>
              <p>
                <strong>LinkFlow Ministry e.V.</strong><br />
                Gemeinnützig anerkannter Trägerverein<br />
                Kirchstraße 14<br />
                53111 Bonn, Deutschland
              </p>

              <h4 className="text-base font-semibold text-[#1f2a1d]">Vertreten durch den Vorstand</h4>
              <p>
                Pastor Michael Stein (Vorsitzender)<br />
                Dr. Johanna Berg (Stellvertretende Vorsitzende)<br />
                Christian Becker (Kassenwart)
              </p>

              <h4 className="text-base font-semibold text-[#1f2a1d]">Registereintrag</h4>
              <p>
                Eintragung im Vereinsregister.<br />
                Registergericht: Amtsgericht Bonn<br />
                Registernummer: VR 98741
              </p>

              <h4 className="text-base font-semibold text-[#1f2a1d]">Gemeinnützigkeit &amp; Steuern</h4>
              <p>
                Nach dem letzten Freistellungsbescheid des Finanzamtes Bonn (Steuernummer: 205/5718/1043) als ausschließlich kirchlichen und gemeinnützigen Zwecken dienend anerkannt und von der Körperschaftssteuer befreit.
              </p>

              <h4 className="text-base font-semibold text-[#1f2a1d]">Kontakt</h4>
              <p>
                Telefon: +49 (0) 228 948123<br />
                E-Mail: office@linkflow-ministry.org
              </p>

              <h4 className="text-base font-semibold text-[#1f2a1d]">Online-Streitbeilegung</h4>
              <p>
                Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit, die Sie unter <a href="https://ec.europa.eu/consumers/odr" target="_blank" rel="noopener noreferrer" className="underline text-[#336443] font-bold">https://ec.europa.eu/consumers/odr</a> finden. Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              <h4 className="text-base font-semibold text-[#1f2a1d]">1. Datenschutz auf einen Blick</h4>
              <p>
                Wir nehmen den Schutz Ihrer persönlichen Daten sehr ernst. Wir behandeln Ihre personenbezogenen Daten vertraulich und entsprechend den gesetzlichen Datenschutzvorschriften (DSGVO, BDSG) sowie dieser Datenschutzerklärung. Wir erfassen keinerlei Tracking-Daten ohne Ihre vorherige Cookie-Zustimmung.
              </p>

              <h4 className="text-base font-semibold text-[#1f2a1d]">2. Verantwortliche Stelle im Sinne der DSGVO</h4>
              <p>
                LinkFlow Ministry e.V.<br />
                Datenschutzbeauftragter: Br. Christian Becker<br />
                E-Mail: datenschutz@linkflow-ministry.org
              </p>

              <h4 className="text-base font-semibold text-[#1f2a1d]">3. Datenerfassung auf dieser Website</h4>
              <p>
                <strong>Kontaktformulare:</strong> Wenn Sie uns per Kontaktformular Anfragen zukommen lassen, werden Ihre Angaben aus dem Anfrageformular inklusive der von Ihnen dort angegebenen Kontaktdaten zwecks Bearbeitung der Anfrage und für den Fall von Anschlussfragen bei uns gespeichert. Diese Daten geben wir nicht ohne Ihre Einwilligung weiter.
              </p>
              <p>
                <strong>Newsletter:</strong> Wenn Sie das &bdquo;FlowSignal&ldquo; abonnieren, benötigen wir eine valide E-Mail-Adresse von Ihnen. Diese wird ausschließlich für den Newsletter-Versand verwendet und kann jederzeit über einen Link im Newsletter abbestellt werden.
              </p>

              <h4 className="text-base font-semibold text-[#1f2a1d]">4. SSL- bzw. TLS-Verschlüsselung</h4>
              <p>
                Diese Seite nutzt aus Sicherheitsgründen und zum Schutz der Übertragung vertraulicher Inhalte, wie zum Beispiel Anfragen, die Sie an uns als Seitenbetreiber senden, eine SSL- bzw. TLS-Verschlüsselung. Eine verschlüsselte Verbindung erkennen Sie daran, dass die Adresszeile des Browsers von &bdquo;http://&ldquo; auf &bdquo;https://&ldquo; wechselt und an dem Schloss-Symbol in Ihrer Browserzeile (SSL-Zertifikat aktiv).
              </p>

              <h4 className="text-base font-semibold text-[#1f2a1d]">5. Ihre Rechte (Auskunft, Löschung, Widerruf)</h4>
              <p>
                Sie haben im Rahmen der geltenden gesetzlichen Bestimmungen jederzeit das Recht auf unentgeltliche Auskunft über Ihre gespeicherten personenbezogenen Daten, deren Herkunft und Empfänger und den Zweck der Datenverarbeitung und ggf. ein Recht auf Berichtigung, Sperrung oder Löschung dieser Daten. Wenden Sie sich hierzu an uns unter office@linkflow-ministry.org.
              </p>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 bg-white border-t border-gray-100 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2 bg-[#1f2a1d] hover:bg-[#2a3827] text-white text-xs font-semibold rounded-full transition-colors cursor-pointer"
          >
            Verstanden &amp; Schließen
          </button>
        </div>

      </div>
    </div>
  );
}
