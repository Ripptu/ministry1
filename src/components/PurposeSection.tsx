import { useState } from 'react';
import { Compass, BookOpen, Heart, ArrowRight, Sparkles } from 'lucide-react';

const SCRIPTURES = [
  {
    verse: "So ist auch der Glaube, wenn er nicht Werke hat, in sich selbst tot.",
    reference: "Jakobus 2:17",
    reflection: "Wir glauben an eine Transformation, die im Herzen beginnt (Signal) und in die Tat übergeht (Aktion)."
  },
  {
    verse: "Ihr seid das Licht der Welt. Es kann eine Stadt, die auf einem Berge liegt, nicht verborgen bleiben.",
    reference: "Matthäus 5:14",
    reflection: "Hoffnung soll nicht nur ein Gedanke sein, sondern Realität im Alltag unserer Community."
  },
  {
    verse: "Alles, was ihr tut, geschehe in Liebe.",
    reference: "1. Korinther 16:14",
    reflection: "Liebe ist der Kanal, der unsere Absichten mit greifbarer Hilfe für die Welt verbindet."
  }
];

export default function PurposeSection() {
  const [verseIdx, setVerseIdx] = useState(0);

  return (
    <section id="vision" className="bg-[#FAF9F5] py-24 px-4 sm:px-6 md:px-10 lg:px-16 border-t border-black/5">
      <div className="max-w-7xl mx-auto space-y-20">
        
        {/* Core Vision Grid: Layout as requested: 2-column. Image left, Text right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Image with Border-Radius 16px (1rem) */}
          <div className="lg:col-span-5 relative group">
            <div className="absolute inset-0 bg-[#336443]/5 rounded-2xl -rotate-2 scale-102 transition-transform duration-500 group-hover:rotate-0" />
            <img
              id="vision-architecture-image"
              src="https://images.unsplash.com/photo-1548625361-155deee21623?auto=format&fit=crop&w=1000&q=80"
              alt="Geistliches Zuhause Vision Architektur"
              className="relative w-full aspect-[4/3] object-cover rounded-[16px] shadow-xl border border-black/5"
            />
            {/* Visual accent badge */}
            <div className="absolute -bottom-4 -right-4 bg-[#121418] text-white p-4 rounded-xl shadow-lg border border-white/10 hidden sm:flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#85AB8B]/20 flex items-center justify-center text-[#85AB8B]">
                <Sparkles className="w-4 h-4" />
              </div>
              <div className="text-left">
                <p className="text-[10px] text-white/40 uppercase tracking-widest font-semibold">Seit 2026</p>
                <p className="text-xs font-semibold">Moderner Glaube</p>
              </div>
            </div>
          </div>

          {/* Right Column: Title & Body copy as per User Request */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-2 text-[#336443] mb-2">
              <Compass className="w-5 h-5 animate-spin-slow text-[#85AB8B]" />
              <span className="text-xs uppercase font-semibold tracking-wider text-[#3d5638]">Unser Fundament</span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold leading-[1.1] text-[#121418] tracking-tight">
              Unsere Vision
            </h2>
            
            <p className="text-[#4b5b47] text-base sm:text-lg leading-relaxed max-w-2xl">
              Wir glauben an eine moderne Gestaltung des Glaubens, die mitten im Leben steht. Unser Ziel ist es, eine Brücke zu bauen – zwischen zeitlosen Werten und den Herausforderungen unserer Zeit. Wir laden Sie ein, Teil einer Gemeinschaft zu sein, die Vielfalt schätzt, tiefgründige Lehre sucht und gemeinsam positive Impulse in die Welt trägt.
            </p>

            <div className="pt-4">
              <a
                href="#lehren"
                className="inline-flex items-center gap-2 text-base font-semibold text-[#1f2a1d] hover:text-[#336443] border-b-2 border-[#85AB8B] pb-1 transition-all group"
              >
                Mehr über unser Fundament erfahren
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </div>

        {/* Additional Interactive Community Value/Scripture section underneath */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-10 border-t border-black/5">
          <div className="lg:col-span-7 space-y-4">
            <h3 className="text-xl font-semibold text-[#121418]">Werte, die uns verbinden</h3>
            <p className="text-xs sm:text-sm text-[#4b5b47] leading-relaxed">
              In einer immer lauteren Welt sehnen wir uns nach echter Stille und tieferem Sinn. Wir begegnen uns unvoreingenommen und gestalten Räume für ehrlichen Dialog und aktives Mitwirken im Alltag.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
              <div className="flex gap-3 items-start p-4 bg-white rounded-xl border border-black/5 shadow-xs">
                <div className="p-2 rounded-lg bg-[#FAF9F5] text-[#336443]">
                  <Heart className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-[#121418]">Offene Gemeinschaft</h4>
                  <p className="text-xs text-[#4b5b47] mt-1">Hier ist Raum für Ihre Fragen, Zweifel und Ihre individuelle Geschichte.</p>
                </div>
              </div>
              <div className="flex gap-3 items-start p-4 bg-white rounded-xl border border-black/5 shadow-xs">
                <div className="p-2 rounded-lg bg-[#FAF9F5] text-[#336443]">
                  <BookOpen className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-[#121418]">Tiefe Lehre</h4>
                  <p className="text-xs text-[#4b5b47] mt-1">Glaubensimpulse, die intellektuell ansprechen und das Herz berühren.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            {/* Scripture quote widget */}
            <div className="p-6 rounded-2xl bg-white border border-black/5 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs text-[#336443] font-semibold flex items-center gap-1">
                  <BookOpen className="w-3.5 h-3.5" /> Wort zum Tag
                </span>
                <div className="flex gap-1.5">
                  {SCRIPTURES.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setVerseIdx(idx)}
                      className={`w-2 h-2 rounded-full transition-all duration-300 ${
                        idx === verseIdx ? 'bg-[#336443] w-5' : 'bg-gray-200 hover:bg-gray-300'
                      }`}
                      aria-label={`Scripture verse ${idx + 1}`}
                    />
                  ))}
                </div>
              </div>

              <div className="min-h-[120px] flex flex-col justify-between">
                <div>
                  <blockquote className="text-base italic text-[#121418] font-normal leading-relaxed before:content-['\201C'] after:content-['\201D']">
                    {SCRIPTURES[verseIdx].verse}
                  </blockquote>
                  <p className="mt-2 text-xs font-semibold text-[#3d5638] text-right">— {SCRIPTURES[verseIdx].reference}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-gray-100">
                  <p className="text-xs text-[#4b5b47] leading-relaxed">
                    <span className="font-semibold text-[#121418]">Bedeutung:</span> {SCRIPTURES[verseIdx].reflection}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
