import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Shuffle,
  RotateCcw,
  Globe,
  ArrowDown,
  X,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { COUNTRIES } from './data/countries';
import { CountryTradition } from './types/christmas';
import { CountryPanel, Passport } from './components/CountryPanel';
import { Flag } from './components/Flag';
import { CurtainSwag } from './components/Festive';
import { FactTree } from './components/FactTree';
import { StampAlbum } from './components/Stamps';
import { Flyover, HangingOrnaments, Presents, Village } from './components/Scenery';
import { Snowfall } from './components/Snowfall';
import { CurtainIntro } from './components/CurtainIntro';
import { musicBox } from './utils/musicBox';

const EarthGlobe = lazy(() =>
  import('./components/EarthGlobe').then((m) => ({ default: m.EarthGlobe }))
);

const VISITED_KEY = 'christmas-passport';

function loadVisited(): Set<string> {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(VISITED_KEY) ?? '[]');
    if (Array.isArray(saved)) {
      return new Set(COUNTRIES.map((c) => c.id).filter((id) => saved.includes(id)));
    }
  } catch {
    // storage unavailable: start a fresh passport
  }
  return new Set();
}

export default function App() {
  const [selectedCountry, setSelectedCountry] = useState<CountryTradition | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [resetTrigger, setResetTrigger] = useState(0);
  const [isMusicPlaying, setIsMusicPlaying] = useState(true);
  const isMusicPlayingRef = useRef(true);
  const globeSectionRef = useRef<HTMLElement>(null);
  const [visited, setVisited] = useState(loadVisited);

  useEffect(() => {
    try {
      localStorage.setItem(VISITED_KEY, JSON.stringify([...visited]));
    } catch {
      // ignore
    }
  }, [visited]);

  const closeCountry = useCallback(() => setSelectedCountry(null), []);

  useEffect(() => {
    isMusicPlayingRef.current = isMusicPlaying;
  }, [isMusicPlaying]);

  useEffect(() => {
    // Start music by default on homepage
    musicBox.start();

    // Ensure AudioContext unlocks on first user gesture if browser autoplay policy suspended it
    const unlockAudio = () => {
      if (isMusicPlayingRef.current) {
        musicBox.start();
      }
      window.removeEventListener('pointerdown', unlockAudio);
      window.removeEventListener('keydown', unlockAudio);
    };
    window.addEventListener('pointerdown', unlockAudio);
    window.addEventListener('keydown', unlockAudio);

    return () => {
      window.removeEventListener('pointerdown', unlockAudio);
      window.removeEventListener('keydown', unlockAudio);
      musicBox.stop();
    };
  }, []);

  const handleToggleMusic = () => {
    const playing = musicBox.toggle();
    setIsMusicPlaying(playing);
  };

  const filteredCountries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return COUNTRIES;
    return COUNTRIES.filter(
      (c) =>
        c.countryName.toLowerCase().includes(q) ||
        c.region.toLowerCase().includes(q) ||
        c.greeting.local.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const handleSelectCountry = (country: CountryTradition) => {
    setSelectedCountry(country);
    setVisited((v) => new Set(v).add(country.id));
    setIsSearchOpen(false);
    setSearchQuery('');
    globeSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSurpriseMe = () => {
    const others = COUNTRIES.filter((c) => c.id !== selectedCountry?.id);
    const fresh = others.filter((c) => !visited.has(c.id));
    const pool = fresh.length ? fresh : others;
    const random = pool[Math.floor(Math.random() * pool.length)];
    handleSelectCountry(random);
  };

  const handleResetView = () => {
    setSelectedCountry(null);
    setResetTrigger((prev) => prev + 1);
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-page">
      {/* Magical Curtain Unwrap Opening */}
      <CurtainIntro
        onOpen={() => undefined}
        isMusicPlaying={isMusicPlaying}
        onToggleMusic={handleToggleMusic}
        onStartMusic={() => {
          musicBox.start();
          setIsMusicPlaying(true);
        }}
      />

      {/* Gentle Full-Screen Snowfall */}
      <Snowfall />

      <header className="topbar">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-8">
          <button onClick={handleResetView} className="flex items-center gap-2 text-left">
            <Globe className="h-5 w-5 shrink-0 text-[var(--red)]" />
            <span className="font-display text-base leading-tight font-bold sm:text-xl">
              Christmas Around the World
            </span>
          </button>
          <nav className="hidden items-center gap-7 font-bold md:flex">
            {[
              ['explore', 'Globe'],
              ['traditions', 'Countries'],
              ['facts', 'Fun facts'],
              ['about', 'About'],
            ].map(([id, label]) => (
              <button key={id} onClick={() => scrollToSection(id)} className="nav-link">
                {label}
              </button>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <button
              onClick={handleToggleMusic}
              className={`chip-btn ${isMusicPlaying ? 'is-on' : ''}`}
              aria-label={isMusicPlaying ? 'Mute Christmas music' : 'Play Christmas music'}
            >
              {isMusicPlaying ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
              <span className="hidden sm:inline">{isMusicPlaying ? 'Music on' : 'Music'}</span>
            </button>
            <button onClick={() => setIsSearchOpen(true)} className="chip-btn" aria-label="Search countries">
              <Search className="h-4 w-4" />
              <span className="hidden sm:inline">Search</span>
            </button>
          </div>
        </div>
      </header>

      {/* The globe */}
      <section id="explore" ref={globeSectionRef} className="sky">
        <span aria-hidden="true" className="sun" />
        <HangingOrnaments />
        <div className="absolute inset-0 z-10">
          <Suspense fallback={null}>
            <EarthGlobe
              countries={COUNTRIES}
              selectedCountry={selectedCountry}
              onSelectCountry={handleSelectCountry}
              resetTrigger={resetTrigger}
            />
          </Suspense>
        </div>

        <div className="pointer-events-none relative z-20 mx-auto w-full max-w-7xl px-5 pt-8 sm:px-8 md:pt-24">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-md"
          >
            <h1 className="font-display text-[2rem] leading-[1.1] font-extrabold sm:text-5xl">
              One world.
              <br />A thousand Christmas traditions.
            </h1>
            <p className="mt-4 max-w-sm text-base leading-relaxed sm:text-lg">
              Climb aboard with Santa and find out how children around the world celebrate.
            </p>
            <div className="pointer-events-auto mt-5 flex flex-wrap items-center gap-3">
              <button onClick={handleSurpriseMe} className="btn btn-red">
                <span className="gift-hover" aria-hidden="true">🎁</span>
                Start exploring
              </button>
              <button onClick={() => scrollToSection('traditions')} className="btn btn-paper">
                Browse countries
                <ArrowDown className="h-4 w-4" />
              </button>
            </div>
            <p className="font-hand mt-6 hidden max-w-[15rem] -rotate-2 text-2xl leading-tight text-[var(--green)] md:block">
              Spin the Earth, tap a flag, or catch Santa!
            </p>
          </motion.div>
        </div>

        <div className="pointer-events-none relative z-20 mt-auto">
          <Village />
          <div className="pointer-events-auto absolute right-4 bottom-4 flex gap-2 sm:right-8">
            <button onClick={handleSurpriseMe} className="chip-btn">
              <Shuffle className="h-4 w-4" />
              Surprise me
            </button>
            <button onClick={handleResetView} className="chip-btn">
              <RotateCcw className="h-4 w-4" />
              Reset view
            </button>
          </div>
        </div>
      </section>

      {/* Stamp album */}
      <section id="traditions" className="paper relative z-20 pt-12 pb-6">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-lg">
              <h2 className="font-display text-3xl font-extrabold sm:text-4xl">
                Where shall we fly next?
              </h2>
              <p className="mt-2 text-lg">Pick a stamp. Every one you visit gets a postmark.</p>
            </div>
            <div className="w-full max-w-sm">
              <Passport visited={visited.size} total={COUNTRIES.length} />
            </div>
          </div>
          <StampAlbum countries={COUNTRIES} visited={visited} onSelect={handleSelectCountry} />
        </div>
        <Flyover />
      </section>

      {/* Fact tree */}
      <section id="facts" className="evergreen relative z-20 pb-20">
        <CurtainSwag />
        <div className="mx-auto max-w-5xl px-5 pt-10 pb-6">
          <h2 className="font-display text-3xl font-extrabold text-[var(--cream)] sm:text-4xl">
            Santa’s fact tree
          </h2>
          <p className="mt-2 text-lg text-[var(--cream)]">Tap a bauble to open its surprise.</p>
        </div>
        <FactTree countries={COUNTRIES} />
      </section>

      {/* About, as a letter */}
      <section id="about" className="redroom relative z-20 px-5 pt-20 pb-10">
        <div className="letter">
          <span className="seal" aria-hidden="true">★</span>
          <p className="font-hand text-3xl text-[var(--red)]">Dear explorer,</p>
          <h2 className="mt-3 font-display text-2xl font-extrabold sm:text-3xl">
            A quiet celebration of shared wonder
          </h2>
          <p className="mt-4 text-lg leading-relaxed">
            Christmas Around the World is an interactive visual story created to honor the many
            different ways communities welcome December and the turn of the year. Traditions vary
            widely from region to region—some rooted in faith, others in winter folklore, food,
            music, and gathering with loved ones.
          </p>
          <p className="font-hand mt-6 text-3xl">Happy exploring!</p>
        </div>
        <div className="mt-16">
          <Presents />
        </div>
        <p className="mt-10 text-center text-[var(--cream)]">Tap a present before you go.</p>
      </section>

      {/* Search */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-start justify-center bg-[#1b2a4a]/70 px-4 pt-24"
            onClick={() => setIsSearchOpen(false)}
          >
            <motion.div
              initial={{ y: -16, rotate: -1.5 }}
              animate={{ y: 0, rotate: 0 }}
              exit={{ y: -16 }}
              onClick={(e) => e.stopPropagation()}
              className="airmail w-full max-w-lg"
            >
              <div className="bg-[var(--cream)]">
                <div className="flex items-center gap-3 border-b-2 border-dashed border-[#1b2a4a]/25 px-5 py-4">
                  <Search className="h-5 w-5 text-[var(--red)]" />
                  <input
                    type="text"
                    autoFocus
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search a country, region, or greeting..."
                    className="w-full bg-transparent text-base outline-none placeholder:text-[#1b2a4a]/50"
                  />
                  <button onClick={() => setIsSearchOpen(false)} aria-label="Close search">
                    <X className="h-5 w-5" />
                  </button>
                </div>
                <div className="max-h-80 overflow-y-auto py-2">
                  {filteredCountries.length > 0 ? (
                    filteredCountries.map((country) => (
                      <button
                        key={country.id}
                        onClick={() => handleSelectCountry(country)}
                        className="flex w-full items-center justify-between gap-3 px-5 py-2.5 text-left hover:bg-[#bfe4f7]"
                      >
                        <span className="flex items-center gap-3">
                          <Flag country={country} className="w-8" />
                          <span>
                            <span className="block font-display text-lg font-bold">{country.countryName}</span>
                            <span className="block text-sm text-[var(--red)]">{country.greeting.local}</span>
                          </span>
                        </span>
                        <span className="text-sm opacity-70">{country.region}</span>
                      </button>
                    ))
                  ) : (
                    <p className="px-5 py-8 text-center">
                      No country found. Try a name like “Japan” or a region like “Europe”.
                    </p>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Country story */}
      <CountryPanel
        country={selectedCountry}
        allCountries={COUNTRIES}
        visited={visited}
        onClose={closeCountry}
        onSelectCountry={handleSelectCountry}
        onSelectAnother={handleSurpriseMe}
      />
    </div>
  );
}
