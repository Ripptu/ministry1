import { useState, useEffect } from 'react';
import { LogIn, UserPlus, Play, Sparkles, Menu, X } from 'lucide-react';
import BoomerangVideoBg from './BoomerangVideoBg';
import PurposeSection from './components/PurposeSection';
import MediaSection from './components/MediaSection';
import EventsSection from './components/EventsSection';
import ContactSection from './components/ContactSection';
import CookieBanner from './components/CookieBanner';
import LegalModals from './components/LegalModals';

const BG_VIDEO =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260511_131941_d136af49-e243-493a-be14-6ff3f24e09e6.mp4';

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [legalModal, setLegalModal] = useState<'impressum' | 'datenschutz' | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const navLinks = [
    { href: '#vision', label: 'Unsere Vision' },
    { href: '#lehren', label: 'Lehren & Inspiration' },
    { href: '#veranstaltungen', label: 'Gemeinsam unterwegs' },
    { href: '#community', label: 'Newsletter' },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Header Section */}
      <section id="hero-section" className="relative w-full min-h-screen sm:h-screen overflow-hidden">
        <BoomerangVideoBg src={BG_VIDEO} className="absolute inset-0 w-full h-full" />
        
        {/* Sticky Header with Backdrop Blur and Scroll transition */}
        <nav
          id="navbar"
          className={`fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-4 sm:px-6 md:px-10 py-4 sm:py-5 transition-all duration-300 ${
            isScrolled
              ? 'bg-[#121418]/90 backdrop-blur-[10px] border-b border-white/10 py-3 sm:py-4 shadow-xl'
              : 'bg-transparent'
          }`}
        >
          <div className="flex items-center gap-2">
            <span className="text-xl sm:text-2xl font-semibold tracking-tight text-white">
              LinkFlow<span className="text-[#85AB8B] font-light">Ministry</span>
            </span>
          </div>

          <div 
            className={`hidden lg:flex items-center gap-1 rounded-full pl-6 pr-1 py-1 shadow-sm border transition-all duration-300 ${
              isScrolled 
                ? 'bg-[#1A1D23]/75 border-white/10' 
                : 'bg-white/10 backdrop-blur-md border-white/20'
            }`}
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                id={`nav-link-desktop-${link.href.replace('#', '')}`}
                className="text-sm font-medium px-4 py-2 text-white/90 hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#community"
              id="btn-try-live"
              className="ml-2 bg-[#85AB8B] hover:bg-[#97bfa1] text-[#121418] text-sm font-semibold px-5 py-2.5 rounded-full transition-colors cursor-pointer"
            >
              Verbunden bleiben
            </a>
          </div>

          <div className="flex items-center gap-3 sm:gap-6 text-white">
            <a
              href="#community"
              id="nav-signup-desktop"
              className="hidden sm:flex items-center gap-2 text-sm font-medium text-white/90 hover:text-white transition-opacity"
            >
              <UserPlus className="w-4 h-4 text-[#85AB8B]" />
              Mitmachen
            </a>
            <button
              id="mobile-menu-toggle"
              onClick={() => setMenuOpen((v) => !v)}
              className="lg:hidden relative flex items-center justify-center w-10 h-10 rounded-full bg-white/10 backdrop-blur-md border border-white/25 text-white transition-all duration-300 hover:bg-white/20 cursor-pointer"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
            >
              <Menu
                className={`w-5 h-5 absolute transition-all duration-300 ${
                  menuOpen ? 'opacity-0 rotate-90 scale-50' : 'opacity-100 rotate-0 scale-100'
                }`}
              />
              <X
                className={`w-5 h-5 absolute transition-all duration-300 ${
                  menuOpen ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-90 scale-50'
                }`}
              />
            </button>
          </div>
        </nav>

        {/* Mobile menu overlay */}
        <div
          id="mobile-menu-overlay"
          className="lg:hidden fixed inset-0 z-30"
          style={{
            opacity: menuOpen ? 1 : 0,
            pointerEvents: menuOpen ? 'auto' : 'none',
            transition: 'opacity 300ms ease'
          }}
          onClick={() => setMenuOpen(false)}
        >
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
        </div>

        {/* Mobile menu drawer */}
        <div
          id="mobile-menu-drawer"
          className="lg:hidden fixed top-0 right-0 bottom-0 z-30 w-[85%] max-w-sm bg-[#121418] border-l border-white/10 shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            transform: menuOpen ? 'translateX(0)' : 'translateX(100%)'
          }}
        >
          <div className="flex flex-col h-full pt-24 px-8 pb-8 text-white">
            <div className="flex flex-col gap-1">
              {navLinks.map((link, i) => (
                <a
                  key={link.href}
                  href={link.href}
                  id={`nav-link-mobile-${link.href.replace('#', '')}`}
                  onClick={() => setMenuOpen(false)}
                  className="text-xl font-medium text-white/90 py-4 border-b border-white/10 hover:text-white transition-all"
                  style={{
                    transition: 'all 500ms ease',
                    transform: menuOpen ? 'translateX(0)' : 'translateX(32px)',
                    opacity: menuOpen ? 1 : 0,
                    transitionDelay: menuOpen ? `${150 + i * 70}ms` : '0ms'
                  }}
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div
              id="mobile-menu-actions"
              className="mt-8 flex flex-col gap-4"
              style={{
                transition: 'all 500ms ease',
                transform: menuOpen ? 'translateX(0)' : 'translateX(32px)',
                opacity: menuOpen ? 1 : 0,
                transitionDelay: menuOpen ? '400ms' : '0ms'
              }}
            >
              <a
                href="#community"
                id="nav-signup-mobile"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-2 text-sm font-medium text-white/85 hover:text-white"
              >
                <UserPlus className="w-4 h-4 text-[#85AB8B]" />
                Gemeinschaft beitreten
              </a>
              <a
                href="#community"
                onClick={() => setMenuOpen(false)}
                className="mt-4 bg-[#85AB8B] hover:bg-[#97bfa1] text-[#121418] text-sm font-semibold px-5 py-3 rounded-full transition-colors cursor-pointer text-center block"
              >
                Jetzt anmelden
              </a>
            </div>
          </div>
        </div>

        {/* Hero copy */}
        <div id="hero-content" className="relative z-10 flex flex-col items-center justify-center text-center pt-32 sm:pt-40 md:pt-44 px-4 sm:px-6 animate-fadeIn">
          <h1
            className="font-normal leading-[1.1] sm:leading-[0.95] text-white text-[2.25rem] sm:text-5xl md:text-6xl lg:text-[5rem] xl:text-[5.5rem] max-w-5xl"
            style={{ fontFamily: '"Neue Haas Grotesk Display Pro 55 Roman", "Neue Haas Grotesk Text Pro", "Helvetica Neue", Helvetica, Arial, sans-serif', letterSpacing: '-0.03em' }}
          >
            Finden Sie Ihr{' '}
            <span className="text-[#85AB8B] block sm:inline">
              geistliches Zuhause.
            </span>
          </h1>
          <p className="mt-6 sm:mt-8 text-white/80 text-sm sm:text-base md:text-lg leading-relaxed max-w-2xl px-2">
            Ein Ort für Inspiration, Wachstum und authentische Gemeinschaft. Entdecken Sie Lehren, die bewegen, und Menschen, die gemeinsam wachsen.
          </p>
          
          {/* Centered Buttons as per User Request */}
          <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center gap-4 justify-center">
            <a
              href="#vision"
              id="btn-hero-vision"
              className="w-full sm:w-auto bg-[#85AB8B] hover:bg-[#97bfa1] text-[#121418] font-semibold px-8 py-3.5 rounded-full transition-all duration-300 transform hover:scale-[1.03] shadow-lg text-center cursor-pointer"
            >
              Unsere Vision
            </a>
            <a
              href="#lehren"
              id="btn-hero-preachings"
              className="w-full sm:w-auto bg-white/10 hover:bg-white/20 text-white backdrop-blur-md border border-white/20 font-semibold px-8 py-3.5 rounded-full transition-all duration-300 transform hover:scale-[1.03] text-center cursor-pointer"
            >
              Predigten ansehen
            </a>
          </div>
        </div>

        {/* Bottom-left CTA block / Info Block */}
        <div className="absolute left-4 right-4 sm:right-auto sm:left-6 md:left-10 bottom-6 sm:bottom-8 md:bottom-10 z-10 max-w-sm">
          <div className="flex items-center gap-2 text-white/90 mb-2">
            <Sparkles className="w-4 h-4 text-[#85AB8B]" />
            <span className="text-sm font-semibold sm:font-medium tracking-wide">
              Gemeinschaft erleben
            </span>
          </div>
          <p className="text-white/70 text-xs leading-relaxed mb-4 max-w-xs font-normal">
            Jeden Sonntag um 11:00 Uhr und jeden Donnerstag beim Community Dinner um 19:00 Uhr. Wir freuen uns auf Sie!
          </p>
        </div>

        {/* Bottom-right video link */}
        <div className="hidden sm:flex absolute right-6 md:right-10 bottom-8 md:bottom-10 z-10 items-center gap-2 text-white/90 text-sm">
          <a href="#lehren" className="flex items-center justify-center w-6 h-6 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-all duration-300 hover:scale-110 cursor-pointer">
            <Play className="w-2.5 h-2.5 fill-white text-white ml-0.5" />
          </a>
          <span className="font-medium text-white/95">Über uns</span>
          <span className="text-white/60">2:15 Min</span>
        </div>
      </section>

      {/* New Professional Ministry Pages (Purpose, Preachings, Events, Contact) */}
      <PurposeSection />
      <MediaSection />
      <EventsSection />
      <ContactSection />

      {/* Premium Footer with Legal Links & DSGVO Status */}
      <footer className="bg-[#0B0D10] text-white/70 py-20 px-4 sm:px-6 md:px-10 lg:px-16 border-t border-white/5 font-sans">
        <div className="max-w-7xl mx-auto">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 border-b border-white/10 pb-12 mb-10 items-start">
            
            {/* Mission Section (6 cols) */}
            <div className="md:col-span-6 space-y-4">
              <div className="flex items-center gap-2">
                <span className="text-lg font-semibold tracking-tight text-white">
                  LinkFlow<span className="text-[#85AB8B] font-light">Ministry</span>
                </span>
              </div>
              <p className="text-xs sm:text-sm text-white/50 max-w-md leading-relaxed">
                Unsere Mission ist es, eine Brücke zu bauen zwischen zeitlosen geistlichen Werten und den echten Herausforderungen unserer modernen Gesellschaft. Wir laden Sie ein, Teil einer Gemeinschaft zu sein, die Tiefe schätzt und im Glauben lebendig wächst.
              </p>
            </div>

            {/* Sitemap/Navigation Section (3 cols) */}
            <div className="md:col-span-3 space-y-3">
              <h5 className="text-xs uppercase font-bold tracking-widest text-[#85AB8B] font-mono">Sitemap</h5>
              <ul className="space-y-2 text-xs">
                <li>
                  <a href="#vision" className="hover:text-[#85AB8B] transition-colors">Unsere Vision</a>
                </li>
                <li>
                  <a href="#lehren" className="hover:text-[#85AB8B] transition-colors">Lehren &amp; Impulse</a>
                </li>
                <li>
                  <a href="#veranstaltungen" className="hover:text-[#85AB8B] transition-colors">Gemeinsam unterwegs</a>
                </li>
                <li>
                  <a href="#community" className="hover:text-[#85AB8B] transition-colors">Verbindung aufbauen</a>
                </li>
              </ul>
            </div>

            {/* Values / Status Section (3 cols) */}
            <div className="md:col-span-3 space-y-3">
              <h5 className="text-xs uppercase font-bold tracking-widest text-white/40 font-mono">Gemeinschaftsstunde</h5>
              <p className="text-xs text-white/50 leading-relaxed">
                Jeden Sonntag um 11:00 Uhr in Bonn &amp; im Live-Stream. Alle Formate sind beitragsfrei und DSGVO-konform verschlüsselt.
              </p>
            </div>

          </div>

          {/* Legal / Copyright Bottom Row */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 text-[11px] text-white/40">
            <div>
              &copy; 2026 LinkFlow Ministry e.V. Alle Rechte vorbehalten.
            </div>

            <div className="flex items-center gap-4 font-mono">
              <button
                onClick={() => setLegalModal('impressum')}
                className="hover:text-[#85AB8B] transition-colors cursor-pointer outline-hidden font-semibold"
              >
                Impressum
              </button>
              <span className="text-white/10">•</span>
              <button
                onClick={() => setLegalModal('datenschutz')}
                className="hover:text-[#85AB8B] transition-colors cursor-pointer outline-hidden font-semibold"
              >
                Datenschutz
              </button>
            </div>
          </div>

        </div>
      </footer>

      {/* Regulatory Cookie Consent and Modals */}
      <CookieBanner />
      <LegalModals activeModal={legalModal} onClose={() => setLegalModal(null)} />
    </div>
  );
}

export default App;

