import { useState, useEffect, useRef } from 'react';
import { Play, Pause, Volume2, Search, Sparkles, BookOpen, Clock, User } from 'lucide-react';
import { Sermon } from '../types';

const INITIAL_SERMONS: Sermon[] = [
  {
    id: 'sermon-1',
    title: 'In der Stille wachsen',
    topic: 'Stille & Fokus',
    speaker: 'Pastor Michael Stein',
    date: '24. Mai 2026',
    duration: '25:10',
    audioUrl: '',
    bibleVerse: '1. Könige 19:12',
    description: 'Ein Impuls über den Fokus in einer lauten Welt. Wie wir inmitten des ständigen Nachrichtenstroms das sanfte Flüstern des Geistes hören.'
  },
  {
    id: 'sermon-2',
    title: 'Göttliche Signale im Alltag',
    topic: 'Klarheit & Tatkraft',
    speaker: 'Dr. Johanna Berg',
    date: '17. Mai 2026',
    duration: '32:40',
    audioUrl: '',
    bibleVerse: 'Jakobus 1:22',
    description: 'Eine theologische Brücke zwischen innerem Ruf und äußerem Handeln in einer abgelenkten Gesellschaft.'
  },
  {
    id: 'sermon-3',
    title: 'Gemeinschaft leben',
    topic: 'Nächstenliebe',
    speaker: 'Br. Christian Becker',
    date: '10. Mai 2026',
    duration: '24:50',
    audioUrl: '',
    bibleVerse: '1. Korinther 13:4-7',
    description: 'Praktische Impulse, um tägliche Belastungen loszulassen und liebevolle Beziehungsstrukturen aufzubauen.'
  }
];

export default function MediaSection() {
  const [sermons] = useState<Sermon[]>(INITIAL_SERMONS);
  const [selectedSermon, setSelectedSermon] = useState<Sermon>(INITIAL_SERMONS[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playProgress, setPlayProgress] = useState(40); // simulated percent
  const [volume, setVolume] = useState(85);
  const [searchQuery, setSearchQuery] = useState('');

  const progressIntervalRef = useRef<number | null>(null);

  useEffect(() => {
    if (isPlaying) {
      progressIntervalRef.current = window.setInterval(() => {
        setPlayProgress((prev) => {
          if (prev >= 100) {
            setIsPlaying(false);
            return 0;
          }
          return prev + 0.4;
        });
      }, 500);
    } else {
      if (progressIntervalRef.current) {
        clearInterval(progressIntervalRef.current);
      }
    }
    return () => {
      if (progressIntervalRef.current) {
        clearInterval(progressIntervalRef.current);
      }
    };
  }, [isPlaying]);

  const handleSermonSelect = (sermon: Sermon) => {
    setSelectedSermon(sermon);
    setPlayProgress(0);
    setIsPlaying(true);
  };

  const filteredSermons = sermons.filter((s) => {
    return (
      s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.speaker.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.description.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  return (
    <section id="lehren" className="bg-[#121418] text-white py-24 px-4 sm:px-6 md:px-10 lg:px-16 border-t border-white/5">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Header section with theme alignment */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-8">
          <div className="space-y-2">
            <span className="text-xs uppercase font-bold tracking-widest text-[#85AB8B]">Lehren &amp; Inspiration</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight">
              Aktuelle Impulse für Ihren Alltag.
            </h2>
            <p className="text-white/60 text-sm sm:text-base max-w-2xl">
              Entdecken Sie Predigten, Gedanken und Impulse, die geistliche Klarheit fördern und zu tatkräftiger Nächstenliebe inspirieren.
            </p>
          </div>

          {/* Clean dark search widget */}
          <div className="relative w-full max-w-xs">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-white/45" />
            <input
              type="text"
              placeholder="Impuls suchen..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-2 text-sm bg-[#1A1D23] text-white placeholder-white/40 rounded-full border border-white/10 focus:outline-none focus:border-[#85AB8B] transition-all w-full"
            />
          </div>
        </div>

        {/* 3-Spalten-Grid of Sermons as requested */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSermons.map((sermon) => {
            const isSelected = selectedSermon.id === sermon.id;
            return (
              <div
                key={sermon.id}
                onClick={() => handleSermonSelect(sermon)}
                className={`p-6 rounded-2xl bg-[#1A1D23] border transition-all duration-300 transform hover:scale-[1.02] cursor-pointer relative overflow-hidden flex flex-col justify-between min-h-[260px] ${
                  isSelected 
                    ? 'border-[#85AB8B] ring-1 ring-[#85AB8B]/20 shadow-xl' 
                    : 'border-white/5 hover:border-white/10'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs text-white/50">
                    <span className="font-mono text-[#85AB8B] bg-[#85AB8B]/10 px-2 py-0.5 rounded-full font-semibold">
                      {sermon.topic}
                    </span>
                    <span>{sermon.date}</span>
                  </div>

                  <h3 className="text-xl font-semibold text-white leading-snug">
                    {sermon.title}
                  </h3>

                  <p className="text-sm text-white/60 line-clamp-3">
                    {sermon.description}
                  </p>
                </div>

                <div className="pt-6 border-t border-white/5 flex items-center justify-between text-xs text-white/40">
                  <div className="flex items-center gap-1.5 font-medium">
                    <User className="w-3.5 h-3.5 text-[#85AB8B]" />
                    <span className="text-white/80">{sermon.speaker}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{sermon.duration} Min</span>
                  </div>
                </div>

                {/* Status indicator glow */}
                {isSelected && (
                  <div className="absolute top-0 right-0 w-2.5 h-2.5 bg-[#85AB8B] rounded-bl-xl" />
                )}
              </div>
            );
          })}
        </div>

        {/* Dynamic audio player container: embedded elegantly in the anthrazit background */}
        <div className="bg-[#1A1D23] max-w-4xl mx-auto rounded-3xl p-6 md:p-8 border border-white/10 shadow-2xl relative overflow-hidden">
          <div className="absolute -left-16 -top-16 w-32 h-32 bg-[#85AB8B]/5 rounded-full blur-3xl" />
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            
            {/* Playing metadata */}
            <div className="md:col-span-5 space-y-4">
              <span className="inline-flex items-center gap-2 text-[10px] uppercase font-bold tracking-widest text-[#85AB8B] bg-[#85AB8B]/10 px-2.5 py-1 rounded-md">
                <span className="w-2 h-2 rounded-full bg-[#85AB8B] animate-ping" />
                Aktuelle Wiedergabe
              </span>
              <div>
                <h4 className="text-lg font-semibold text-white">{selectedSermon.title}</h4>
                <p className="text-xs text-white/60 mt-1 flex items-center gap-2">
                  <span>{selectedSermon.speaker}</span>
                  <span>•</span>
                  <span>{selectedSermon.bibleVerse}</span>
                </p>
              </div>

              <div className="bg-[#121418] p-3 rounded-xl border border-white/5 space-y-1">
                <p className="text-[10px] font-mono tracking-wider text-[#85AB8B] uppercase">Bibeltext-Kontext</p>
                <p className="text-xs text-white/80 line-clamp-2 md:line-clamp-none italic leading-relaxed">
                  &bdquo;{selectedSermon.description}&ldquo;
                </p>
              </div>
            </div>

            {/* Simulated interactive wave and controllers */}
            <div className="md:col-span-7 space-y-4">
              
              {/* Sound wave visualizer */}
              <div className="h-10 flex items-end justify-between gap-[3px] bg-[#121418] rounded-xl px-4 py-2 border border-white/5">
                {Array.from({ length: 22 }).map((_, i) => {
                  const h = isPlaying
                    ? Math.sin(i * 0.35 + playProgress * 0.25) * 12 + 16
                    : 4;
                  return (
                    <div
                      key={i}
                      className="w-1.5 rounded-full bg-[#85AB8B]/80 transition-all duration-[200ms]"
                      style={{ height: `${Math.max(4, isPlaying ? h : 4)}px` }}
                    />
                  );
                })}
              </div>

              {/* Progress track */}
              <div className="space-y-1">
                <div
                  className="relative w-full h-1 bg-white/10 rounded-full cursor-pointer"
                  onClick={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const fraction = (e.clientX - rect.left) / rect.width;
                    setPlayProgress(fraction * 100);
                  }}
                >
                  <div
                    className="absolute top-0 left-0 h-full bg-[#85AB8B] rounded-full transition-all duration-300"
                    style={{ width: `${playProgress}%` }}
                  />
                  <div
                    className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-white border border-[#121418] rounded-full transition-all duration-300 shadow-md"
                    style={{ left: `calc(${playProgress}% - 6px)` }}
                  />
                </div>
                <div className="flex justify-between text-[10px] font-mono text-white/40">
                  <span>{Math.floor((playProgress / 100) * parseInt(selectedSermon.duration.split(':')[0]))}:20 Min</span>
                  <span>{selectedSermon.duration} Min</span>
                </div>
              </div>

              {/* Player control triggers */}
              <div className="flex items-center justify-between gap-4">
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="bg-[#85AB8B] hover:bg-[#97bfa1] text-[#121418] w-12 h-12 flex items-center justify-center rounded-full shadow-lg transition-transform transform hover:scale-105 active:scale-95 cursor-pointer"
                  aria-label={isPlaying ? 'Pause direct' : 'Play direct'}
                >
                  {isPlaying ? <Pause className="w-5 h-5 font-semibold" /> : <Play className="w-5 h-5 ml-0.5 fill-current" />}
                </button>

                {/* Volume bar */}
                <div className="flex items-center gap-2 flex-grow max-w-[150px]">
                  <Volume2 className="w-4 h-4 text-white/40" />
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={volume}
                    onChange={(e) => setVolume(Number(e.target.value))}
                    className="w-full accent-[#85AB8B] bg-white/25 rounded-full h-1 cursor-pointer"
                  />
                  <span className="text-[10px] font-mono text-white/50 w-6">{volume}%</span>
                </div>

                <span className="hidden sm:inline-block text-[10px] font-mono px-2 py-1 rounded bg-white/5 text-white/40 border border-white/10">
                  DIGITAL STREAM READY
                </span>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
