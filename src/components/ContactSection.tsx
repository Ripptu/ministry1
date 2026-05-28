import { useState, FormEvent } from 'react';
import { Send, CheckCircle, Mail, MapPin, Phone, Check } from 'lucide-react';

export default function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Allgemeine Anfrage');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  
  const [newsEmail, setNewsEmail] = useState('');
  const [newsSuccess, setNewsSuccess] = useState(false);

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      return;
    }
    setLoading(true);
    
    // Simulate server POST
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setName('');
      setEmail('');
      setMessage('');
    }, 1200);
  };

  const handleNewsletterSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!newsEmail) return;
    
    // Simulate server POST
    setNewsSuccess(true);
    setTimeout(() => {
      setNewsEmail('');
    }, 3000);
  };

  return (
    <div className="w-full">
      {/* Contact Section: Clean bright styling to bridge dark sections */}
      <section id="kontakt" className="bg-white py-24 px-4 sm:px-6 md:px-10 lg:px-16 border-t border-black/5">
        <div className="max-w-7xl mx-auto">
          
          <div className="flex items-center gap-2 text-[#336443] mb-4">
            <Mail className="w-5 h-5 text-[#85AB8B]" />
            <span className="text-xs uppercase font-semibold tracking-widest text-[#3d5638]">Kontakt &amp; Austausch</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            {/* Form Side (7 cols) */}
            <div className="lg:col-span-7 bg-[#FAF9F5] p-6 sm:p-10 rounded-3xl border border-black/5 flex flex-col justify-between space-y-8">
              <div className="space-y-2">
                <h2 className="text-3xl font-semibold text-[#121418] tracking-tight">
                  Schreiben Sie uns
                </h2>
                <p className="text-sm text-[#4b5b47]">
                  Ob theologische Fragen, Seelsorgeanfragen oder einfache Anmerkungen – wir sind gerne für Sie da und antworten Ihnen zeitnah.
                </p>
              </div>

              {success ? (
                <div className="p-8 rounded-2xl bg-[#e8ede7]/80 border border-[#85AB8B] text-center space-y-4 animate-fadeIn">
                  <CheckCircle className="w-12 h-12 text-[#336443] mx-auto animate-pulse" />
                  <div className="space-y-1">
                    <h3 className="text-lg font-semibold text-[#1f2a1d]">Nachricht gesendet!</h3>
                    <p className="text-xs text-[#4b5b47]">
                      Vielen Dank für Ihre Offenheit. Wir nehmen uns Zeit für Ihr Anliegen und antworten Ihnen innerhalb der nächsten 48 Stunden.
                    </p>
                  </div>
                  <button
                    onClick={() => setSuccess(false)}
                    className="px-5 py-2.5 rounded-full bg-[#1f2a1d] hover:bg-[#2a3827] text-white text-xs font-semibold cursor-pointer"
                  >
                    Weitere Nachricht verfassen
                  </button>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-5">
                  
                  {/* Name / Email Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-semibold text-[#1f2a1d] uppercase font-mono">Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="z.B. Jonas Müller"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-4 py-3 bg-white text-sm text-[#1f2a1d] rounded-xl border border-gray-200 focus:outline-[#336443] transition-all"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[11px] font-semibold text-[#1f2a1d] uppercase font-mono">E-Mail-Adresse *</label>
                      <input
                        type="email"
                        required
                        placeholder="jonas@example.de"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-4 py-3 bg-white text-sm text-[#1f2a1d] rounded-xl border border-gray-200 focus:outline-[#336443] transition-all"
                      />
                    </div>
                  </div>

                  {/* Subject Dropdown */}
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-semibold text-[#1f2a1d] uppercase font-mono">Anliegen</label>
                    <div className="relative">
                      <select
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        className="w-full px-4 py-3 bg-white text-sm text-[#1f2a1d] rounded-xl border border-gray-200 focus:outline-[#336443] appearance-none cursor-pointer transition-all"
                      >
                        <option value="Allgemeine Anfrage">Allgemeine Anfrage/Gemeinschaft</option>
                        <option value="Fragen zu den Predigten">Fragen zu den Predigten</option>
                        <option value="Seelsorge-Gespräch">Seelsorge-Gespräch (Vertraulich)</option>
                        <option value="Unterstützer-Feedback">Unterstützer-Plan-Anfragen</option>
                      </select>
                      <span className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">▼</span>
                    </div>
                  </div>

                  {/* Message Box */}
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-semibold text-[#1f2a1d] uppercase font-mono">Ihre Nachricht *</label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Beschreiben Sie kurz Ihr Anliegen oder teilen Sie uns Ihre Gedanken mit..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full px-4 py-3 bg-white text-sm text-[#1f2a1d] rounded-xl border border-gray-200 focus:outline-[#336443] transition-all"
                    />
                  </div>

                  {/* DSGVO Consent check */}
                  <div className="flex items-start gap-2 pt-1">
                    <input
                      type="checkbox"
                      required
                      id="dsgvo-consent-contact"
                      className="mt-0.5 rounded text-[#336443] focus:ring-[#336443] cursor-pointer"
                    />
                    <label htmlFor="dsgvo-consent-contact" className="text-[11px] text-[#4b5b47] leading-tight cursor-pointer">
                      Ich stimme zu, dass meine Daten zur Bearbeitung dieses Anliegens gemäß DSGVO guidelines verarbeitet werden.
                    </label>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-[#1f2a1d] hover:bg-[#2a3827] text-white py-3.5 rounded-xl text-xs font-semibold tracking-wider uppercase transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {loading ? 'Verbindung wird aufgebaut...' : (
                      <>
                        <span>Nachricht absenden</span>
                        <Send className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>

                </form>
              )}
            </div>

            {/* Details Side (5 cols) */}
            <div className="lg:col-span-5 space-y-8">
              
              <div className="bg-[#FAF9F5] p-6 sm:p-8 rounded-3xl border border-black/5 space-y-6">
                <h3 className="text-xl font-semibold text-[#121418]">Kontakt &amp; Treffpunkt</h3>
                
                <div className="space-y-5">
                  
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-white border border-gray-200 flex items-center justify-center text-[#336443] shrink-0 shadow-xs">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div>
                      <h5 className="text-xs font-bold text-[#1f2a1d]">LinkFlow Ministry Haus</h5>
                      <p className="text-xs text-[#4b5b47]">Kirchstraße 14</p>
                      <p className="text-xs text-[#4b5b47]">53111 Bonn, Deutschland</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-white border border-gray-200 flex items-center justify-center text-[#336443] shrink-0 shadow-xs">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div>
                      <h5 className="text-xs font-bold text-[#1f2a1d]">Schreiben Sie uns direkt</h5>
                      <p className="text-xs text-[#336443] hover:underline cursor-pointer font-medium">office@linkflow-ministry.org</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-white border border-gray-200 flex items-center justify-center text-[#336443] shrink-0 shadow-xs">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <h5 className="text-xs font-bold text-[#1f2a1d]">Vertrauliches Seelsorge-Telefon</h5>
                      <p className="text-xs text-[#1f2a1d] font-semibold">+49 (0) 228 948123</p>
                      <p className="text-[10px] text-gray-400">Besetzt Di. &amp; Do. von 16:00 bis 19:00 Uhr</p>
                    </div>
                  </div>

                </div>
              </div>

              {/* Scripture card */}
              <div className="p-6 rounded-3xl bg-[#FAF9F5] border border-black/5 flex items-center justify-between gap-4">
                <div className="space-y-1.5">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#3d5638] font-bold">Impuls des Tages</span>
                  <blockquote className="text-xs text-[#4b5b47] italic">
                    &bdquo;Wo zwei oder drei versammelt sind in meinem Namen, da bin ich mitten unter ihnen.&ldquo;
                  </blockquote>
                  <cite className="block text-[10px] font-mono text-gray-400">— Matthäus 18:20</cite>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* 
        6. Newsletter (Hintergrund: #121418) - Fully complying with Vibe-Coding rules 
        Reduce-Form layout: Input and Button grouped next to each other on desktop screens.
      */}
      <section id="community" className="bg-[#121418] text-white py-24 px-4 sm:px-6 md:px-10 lg:px-16 border-t border-white/5">
        <div className="max-w-4xl mx-auto text-center space-y-10">
          
          <div className="space-y-4">
            <span className="text-xs uppercase font-bold tracking-widest text-[#85AB8B] block">Gemeinschaftskanal</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-white">
              Bleiben wir in Verbindung
            </h2>
            <p className="text-white/60 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
              Tragen Sie sich in unseren wöchentlichen Newsletter ein und erhalten Sie inspirierende Impulse, aktuelle Predigten und Neuigkeiten direkt in Ihr Postfach.
            </p>
          </div>

          <div className="max-w-2xl mx-auto bg-[#1A1D23] p-6 sm:p-8 rounded-3xl border border-white/10 shadow-2xl">
            {newsSuccess ? (
              <div className="p-5 bg-[#85AB8B]/10 rounded-2xl text-sm font-semibold text-[#85AB8B] flex items-center justify-center gap-2 animate-fadeIn">
                <Check className="w-5 h-5 text-[#85AB8B]" />
                <span>Erfolgreich eingetragen. Vielen Dank für Ihr Vertrauen!</span>
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="space-y-4">
                {/* Reduziertes Formular: Input + Button daneben auf Desktop */}
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="email"
                    required
                    placeholder="Ihre E-Mail-Adresse"
                    value={newsEmail}
                    onChange={(e) => setNewsEmail(e.target.value)}
                    className="flex-grow px-5 py-3.5 bg-[#121418] rounded-xl text-sm text-white placeholder-white/30 border border-white/10 focus:outline-none focus:border-[#85AB8B] transition-all"
                  />
                  <button
                    type="submit"
                    className="bg-[#85AB8B] hover:bg-[#97bfa1] text-[#121418] font-semibold text-sm px-8 py-3.5 rounded-xl transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer shrink-0"
                  >
                    Abonnieren
                  </button>
                </div>

                <div className="flex items-start gap-2.5 pt-1 text-left max-w-xl mx-auto">
                  <input
                    type="checkbox"
                    required
                    id="newsletter-dsgvo"
                    className="mt-0.5 rounded text-[#336443] focus:ring-1 focus:ring-[#85AB8B] cursor-pointer"
                  />
                  <label htmlFor="newsletter-dsgvo" className="text-[11px] text-white/50 leading-tight cursor-pointer">
                    Ich stimme dem Erhalt von wöchentlichen Glaubens-Impulsen und Neuigkeiten zu. Abmeldung ist jederzeit mit einem Klick möglich.
                  </label>
                </div>
              </form>
            )}
          </div>

        </div>
      </section>
    </div>
  );
}
