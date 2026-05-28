import { useState, useEffect } from 'react';
import { ShieldCheck, Info, X } from 'lucide-react';

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('linkflow_cookie_consent');
    if (!consent) {
      // Small delayed effect
      const timer = setTimeout(() => {
        setVisible(true);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAcceptAll = () => {
    localStorage.setItem('linkflow_cookie_consent', 'all');
    setVisible(false);
  };

  const handleAcceptEssential = () => {
    localStorage.setItem('linkflow_cookie_consent', 'essential');
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      id="dsgvo-cookie-banner"
      className="fixed bottom-4 left-4 right-4 md:left-6 md:right-auto md:max-w-md bg-white border border-[#1f2a1d]/15 p-5 rounded-3xl shadow-2xl z-50 animate-fadeIn"
    >
      <div className="space-y-4">
        
        <div className="flex items-start gap-3">
          <div className="p-2 rounded-xl bg-[#e8ede7] text-[#336443] shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <h4 className="text-sm font-semibold text-[#1f2a1d]">DSGVO Cookie-Einstellung</h4>
            <p className="text-xs text-[#4b5b47] leading-relaxed">
              Wir nutzen funktionale Technologien zur Bereitstellung der Audio-Player &amp; Video-Hintergründe. Durch Klicken auf &bdquo;Alle akzeptieren&ldquo; stimmen Sie der vollumfänglichen Nutzung zu.
            </p>
          </div>
          <button
            onClick={() => setVisible(false)}
            className="text-gray-400 hover:text-gray-600 transition-colors"
            aria-label="Schließen"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center gap-2 pt-1">
          <button
            onClick={handleAcceptAll}
            className="flex-1 bg-[#1f2a1d] hover:bg-[#2a3827] text-white py-2 text-xs font-semibold rounded-full transition-colors cursor-pointer text-center"
          >
            Alle akzeptieren
          </button>
          <button
            onClick={handleAcceptEssential}
            className="flex-1 bg-gray-100 hover:bg-gray-200 text-[#4b5b47] py-2 text-xs font-semibold rounded-full transition-colors cursor-pointer text-center"
          >
            Nur Essenzielle
          </button>
        </div>

        <div className="text-[10px] text-center text-gray-400">
          <span className="hover:underline cursor-pointer">Cookie-Richtlinie</span>
          <span className="mx-1.5">•</span>
          <a href="#privacy" className="hover:underline">Datenschutzerklärung</a>
        </div>

      </div>
    </div>
  );
}
