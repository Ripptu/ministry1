import { useState } from 'react';
import { Calendar, MapPin, Heart, Check, Users, Flame, ChevronDown, ChevronUp } from 'lucide-react';

interface EventItem {
  id: string;
  title: string;
  dateStr: string;
  day: string;
  month: string;
  time: string;
  location: string;
  description: string;
}

const CONST_EVENTS: EventItem[] = [
  {
    id: 'evt-1',
    title: 'Community Dinner',
    dateStr: '15. Juni',
    day: '15',
    month: 'Juni',
    time: '19:00 Uhr',
    location: 'Pfarrhaus Garten, Kirchstraße 14',
    description: 'Ein entspanntes und offenes Zusammenkommen bei gutem Essen. Jeder bringt eine Kleinigkeit mit, wir teilen und genießen die Gemeinschaft in lockerer Atmosphäre.'
  },
  {
    id: 'evt-2',
    title: 'Workshop: Neue Horizonte',
    dateStr: '22. Juni',
    day: '22',
    month: 'Juni',
    time: '18:30 Uhr',
    location: 'Seminarraum Erdgeschoss & Live-Stream',
    description: 'Ein praxisnaher und interaktiver Workshop zur Entdeckung und Entfaltung persönlicher Gaben. Finden Sie neue Kraft und frische Impulse für Ihren alltäglichen Glauben.'
  },
  {
    id: 'evt-3',
    title: 'Gemeinsames Gebet & Worship',
    dateStr: '06. Juli',
    day: '06',
    month: 'Juli',
    time: '19:30 Uhr',
    location: 'Zentralhalle & Online Stream',
    description: 'Singen, beten, innehalten. Ein meditativer Abend, um in der Gegenwart Gottes zur Ruhe zu kommen und neuen Fokus für die Woche zu gewinnen.'
  }
];

export default function EventsSection() {
  const [expandedEventId, setExpandedEventId] = useState<string | null>(null);
  const [selectedPlan, setSelectedPlan] = useState<string>('partner');
  const [customDonation, setCustomDonation] = useState<string>('25');

  const toggleDetails = (id: string) => {
    setExpandedEventId(prev => (prev === id ? null : id));
  };

  return (
    <section id="veranstaltungen" className="bg-[#FAF9F5] py-24 px-4 sm:px-6 md:px-10 lg:px-16 border-t border-black/5">
      <div className="max-w-7xl mx-auto space-y-24">
        
        {/* Row 1: Veranstaltungen (Gemeinsam unterwegs) */}
        <div className="space-y-10">
          <div className="flex items-center gap-2 text-[#336443]">
            <Calendar className="w-5 h-5 text-[#85AB8B]" />
            <span className="text-xs uppercase font-semibold tracking-wider text-[#3d5638]">Unser Kalender</span>
          </div>

          <div className="max-w-3xl">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold leading-[1.1] text-[#121418] tracking-tight">
              Gemeinsam unterwegs
            </h2>
            <p className="mt-3 text-[#4b5b47] text-base md:text-lg">
              Ob persönliche Begegnungen oder offene Community-Abende – finden Sie hier den passenden Format für Ihren nächsten Schritt.
            </p>
          </div>

          {/* Vertikale Liste mit feinen Trennlinien border-bottom: 1px solid rgba(0,0,0,0.1); */}
          <div className="border-t border-black/10 divide-y divide-black/10">
            {CONST_EVENTS.map((evt) => {
              const isExpanded = expandedEventId === evt.id;
              return (
                <div key={evt.id} className="py-6 transition-colors hover:bg-black/[0.01]">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    
                    {/* Date Block */}
                    <div className="flex items-center gap-4 min-w-[160px]">
                      <div className="w-12 h-12 rounded-xl bg-[#1f2a1d] text-[#85AB8B] flex flex-col items-center justify-center font-mono shadow-sm">
                        <span className="text-lg font-bold leading-none">{evt.day}</span>
                        <span className="text-[9px] uppercase tracking-wider font-semibold leading-none mt-1">{evt.month.substring(0, 3)}</span>
                      </div>
                      <span className="text-sm font-semibold text-[#1f2a1d] md:hidden">{evt.dateStr}</span>
                    </div>

                    {/* Titel & Info */}
                    <div className="flex-1 space-y-1">
                      <h3 className="text-lg sm:text-xl font-semibold text-[#121418]">
                        {evt.title}
                      </h3>
                      <p className="text-sm text-[#4b5b47] line-clamp-2 max-w-2xl">
                        {evt.description}
                      </p>
                    </div>

                    {/* Ghost Button for "Details" as requested */}
                    <div className="flex items-center gap-3 self-start md:self-center">
                      <button
                        onClick={() => toggleDetails(evt.id)}
                        className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full text-xs font-semibold text-[#1f2a1d] hover:bg-[#1f2a1d]/5 border border-[#1f2a1d]/20 transition-all cursor-pointer"
                      >
                        Details
                        {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                      </button>
                    </div>

                  </div>

                  {/* Expandable description panel */}
                  {isExpanded && (
                    <div className="mt-4 p-5 rounded-2xl bg-white border border-black/5 shadow-xs space-y-3 animate-fadeIn">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-gray-500">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-[#85AB8B]" />
                          <span className="font-semibold text-[#121418]">Uhrzeit: {evt.time}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-[#85AB8B]" />
                          <span className="font-semibold text-[#121418] truncate">Ort: {evt.location}</span>
                        </div>
                      </div>
                      <p className="text-sm text-[#4b5b47] leading-relaxed pt-2 border-t border-gray-100">
                        {evt.description}
                      </p>
                      <div className="pt-2">
                        <a
                          href="#community"
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#336443] hover:underline"
                        >
                          Anmeldung anfordern
                        </a>
                      </div>
                    </div>
                  )}

                </div>
              );
            })}
          </div>
        </div>

        {/* Row 2: Partnerschaft / Voluntary Support */}
        <div className="pt-12 border-t border-black/5">
          <div className="flex items-center gap-2 text-[#336443] mb-4">
            <Heart className="w-5 h-5 text-[#85AB8B]" />
            <span className="text-xs uppercase font-semibold tracking-wider text-[#3d5638]">Partnerschaft &amp; Glaube</span>
          </div>

          <div className="text-center max-w-2xl mx-auto space-y-4 mb-12">
            <h2 className="text-3xl sm:text-4xl font-semibold leading-tight text-[#121418] tracking-tight">
              Gemeinsam wachsen &amp; unterstützen
            </h2>
            <p className="text-[#4b5b47] text-sm sm:text-base leading-relaxed">
              Als gemeinnützige Ministry ist Royal Ministry vollständig beitrags- und spendenfinanziert. Jede Beteiligung hilft uns, Inhalte werbefrei zu streamen, Hilfsleistungen auszubauen und neue Räume zu schaffen.
            </p>
          </div>

          {/* Pricing Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto">
            
            {/* Free Tier */}
            <div
              onClick={() => setSelectedPlan('free')}
              className={`p-8 rounded-3xl bg-white border transition-all duration-300 transform cursor-pointer flex flex-col justify-between ${
                selectedPlan === 'free'
                  ? 'border-[#85AB8B] shadow-xl py-10 -translate-y-1'
                  : 'border-black/5 hover:border-black/10'
              }`}
            >
              <div className="space-y-6">
                <div className="space-y-2">
                  <span className="text-xs font-mono uppercase tracking-widest text-[#4b5b47]">Gemeinschaft</span>
                  <h3 className="text-2xl font-semibold text-[#1f2a1d]">Glaubens-Sämann</h3>
                  <p className="text-xs text-[#4b5b47]">Perfekt für den Einstieg, um unsere Community kennenzulernen.</p>
                </div>

                <div className="flex items-baseline gap-1 text-[#1f2a1d]">
                  <span className="text-4xl font-bold font-mono text-[#1f2a1d]">0€</span>
                  <span className="text-xs text-[#4b5b47] font-medium">/ dauerhaft frei</span>
                </div>

                <ul className="space-y-3.5 pt-4 border-t border-gray-100">
                  {[
                    'Zugriff auf alle Medien & Predigten',
                    'Teilnahme an offenen Abenden',
                    'Wöchentlicher Newsletter',
                    'Zugriff auf Zoom-Kreise'
                  ].map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs text-[#4b5b47]">
                      <Check className="w-4 h-4 text-[#85AB8B] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button className={`w-full py-3.5 rounded-full text-xs font-bold transition-all mt-8 ${
                selectedPlan === 'free' ? 'bg-[#1f2a1d] text-white' : 'bg-[#FAF9F5] text-[#1f2a1d]'
              }`}>
                Frei beitreten
              </button>
            </div>

            {/* Standard Tier */}
            <div
              onClick={() => setSelectedPlan('partner')}
              className={`p-8 rounded-3xl bg-white border transition-all duration-300 transform cursor-pointer flex flex-col justify-between relative overflow-hidden ${
                selectedPlan === 'partner'
                  ? 'border-[#336443] ring-1 ring-[#336443] shadow-2xl py-10 -translate-y-1'
                  : 'border-black/5 hover:border-white/10'
              }`}
            >
              <div className="absolute top-0 right-0 bg-[#336443] text-white text-[9px] uppercase font-mono tracking-wider px-4 py-1.5 rounded-bl-xl font-bold flex items-center gap-1">
                <Flame className="w-3 h-3 fill-white" /> EMPFEHLUNG
              </div>

              <div className="space-y-6">
                <div className="space-y-2">
                  <span className="text-xs font-mono uppercase tracking-widest text-[#3d5638]">Aktive Hilfe</span>
                  <h3 className="text-2xl font-semibold text-[#336443]">Flow-Partner</h3>
                  <p className="text-xs text-[#4b5b47]">Unser kraftvoller Träger-Tarif für engagierte Mitglieder.</p>
                </div>

                <div className="flex items-baseline gap-1 text-[#1f2a1d]">
                  <span className="text-4xl font-bold font-mono text-[#336443]">15€</span>
                  <span className="text-xs text-[#4b5b47] font-medium">/ Monat (Spende)</span>
                </div>

                <ul className="space-y-3.5 pt-4 border-t border-gray-100">
                  {[
                    'Inklusive aller Sämann-Vorteile',
                    'Stimmrecht bei Gemeinschaftsprojekten',
                    'Fester Spendenbeleg zur Steuererleichterung',
                    'Exklusives Studien-Material & Arbeitsblätter'
                  ].map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs text-[#4b5b47]">
                      <Check className="w-4 h-4 text-[#336443] shrink-0 mt-0.5" />
                      <span className="font-medium text-[#1f2a1d]">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button className="w-full py-3.5 rounded-full text-xs font-bold transition-all mt-8 bg-[#336443] text-white hover:bg-[#1f2a1d]">
                Partner werden
              </button>
            </div>

            {/* Premium Tier */}
            <div
              onClick={() => setSelectedPlan('patron')}
              className={`p-8 rounded-3xl bg-white border transition-all duration-300 transform cursor-pointer flex flex-col justify-between ${
                selectedPlan === 'patron'
                  ? 'border-[#85AB8B] shadow-xl py-10 -translate-y-1'
                  : 'border-black/5 hover:border-black/10'
              }`}
            >
              <div className="space-y-6">
                <div className="space-y-2">
                  <span className="text-xs font-mono uppercase tracking-widest text-[#4b5b47]">Visionär</span>
                  <h3 className="text-2xl font-semibold text-[#1f2a1d]">Unterstützer &amp; Patron</h3>
                  <p className="text-xs text-[#4b5b47]">Für Förderer, die den Sendekanal expandieren wollen.</p>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-1.5 bg-[#FAF9F5] p-1.5 rounded-lg border border-black/5">
                    <span className="text-xs font-mono text-gray-400">Betrag:</span>
                    <input
                      type="number"
                      value={customDonation}
                      onChange={(e) => setCustomDonation(e.target.value)}
                      onClick={(e) => e.stopPropagation()}
                      className="w-16 bg-white border border-gray-200 text-xs font-bold font-mono px-1 rounded text-center text-[#1f2a1d]"
                    />
                    <span className="text-xs font-mono text-gray-500">€/Monat</span>
                  </div>
                  <p className="text-[10px] text-gray-400">Spendenhöhe beliebig wählbar.</p>
                </div>

                <ul className="space-y-3.5 pt-4 border-t border-black/5">
                  {[
                    'Inklusive aller Partner-Vorteile',
                    '1:1 Seelsorge-Telefonat (vierteljährlich)',
                    'Medien-Equipment Patenschaft',
                    'Regelmäßiger persönlicher Bericht'
                  ].map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs text-[#4b5b47]">
                      <Check className="w-4 h-4 text-[#85AB8B] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button className={`w-full py-3.5 rounded-full text-xs font-bold transition-all mt-8 ${
                selectedPlan === 'patron' ? 'bg-[#1f2a1d] text-white' : 'bg-[#FAF9F5] text-[#1f2a1d]'
              }`}>
                Spendenauftrag erstellen
              </button>
            </div>

          </div>

          <div className="mt-10 text-center">
            <p className="text-xs text-[#4b5b47] flex items-center justify-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-[#336443]" />
              <span>SSL-verschlüsselt, beitragsfrei, offizieller Spendenbeleg (Gemeinnützigkeit anerkannt, DSGVO konform)</span>
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
