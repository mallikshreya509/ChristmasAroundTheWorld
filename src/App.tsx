import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Shuffle,
  RotateCcw,
  Globe,
  ArrowDown,
  Sparkles,
  X,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { COUNTRIES, FEATURED_COUNTRY_IDS } from './data/countries';
import { CountryTradition } from './types/christmas';
import { EarthGlobe } from './components/EarthGlobe';
import { CountryPanel } from './components/CountryPanel';
import { Snowfall } from './components/Snowfall';
import { CurtainIntro } from './components/CurtainIntro';
import { musicBox } from './utils/musicBox';

export default function App() {
  const [selectedCountry, setSelectedCountry] = useState<CountryTradition | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [resetTrigger, setResetTrigger] = useState(0);
  const [showAllCountries, setShowAllCountries] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(true);
  const isMusicPlayingRef = useRef(true);
  const globeSectionRef = useRef<HTMLElement>(null);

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

  const displayedTraditions = useMemo(() => {
    if (showAllCountries) return COUNTRIES;
    return COUNTRIES.filter((c) => FEATURED_COUNTRY_IDS.includes(c.id));
  }, [showAllCountries]);

  const handleSelectCountry = (country: CountryTradition) => {
    setSelectedCountry(country);
    setIsSearchOpen(false);
    setSearchQuery('');
    globeSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSurpriseMe = () => {
    const pool = selectedCountry
      ? COUNTRIES.filter((c) => c.id !== selectedCountry.id)
      : COUNTRIES;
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
    <div className="min-h-screen bg-[#16070B] text-[#F8F6F0]">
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

      {/* Minimal Fixed Top Navigation */}
      <header className="fixed inset-x-0 top-0 z-30 border-b border-[#F8F6F0]/12 bg-[#1B0A0F]/80 backdrop-blur-md">
        <div className="h-0.5 w-full bg-gradient-to-r from-[#8F1D21] via-[#F8F6F0]/80 to-[#8F1D21]" />
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 sm:px-8">
          <button
            onClick={handleResetView}
            className="flex items-center gap-2.5 text-left transition-opacity hover:opacity-85"
          >
            <Globe className="h-4 w-4 text-[#F5C76B]" />
            <span className="font-serif text-lg tracking-wide text-[#F8F6F0] sm:text-xl">
              Christmas Around the World
            </span>
          </button>

          <nav className="hidden items-center gap-8 text-xs tracking-[0.18em] text-[#F8F6F0]/75 uppercase md:flex">
            <button
              onClick={() => scrollToSection('explore')}
              className="transition-colors hover:text-[#F5C76B]"
            >
              Explore
            </button>
            <button
              onClick={() => scrollToSection('traditions')}
              className="transition-colors hover:text-[#F5C76B]"
            >
              Christmas Traditions
            </button>
            <button
              onClick={() => scrollToSection('about')}
              className="transition-colors hover:text-[#F5C76B]"
            >
              About
            </button>
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              onClick={handleToggleMusic}
              className={`flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs transition-colors ${
                isMusicPlaying
                  ? 'border-[#F5C76B]/60 bg-[#B83232]/85 text-[#F8F6F0]'
                  : 'border-[#F8F6F0]/20 bg-[#2A0E15]/60 text-[#F8F6F0]/85 hover:border-[#F8F6F0]/50'
              }`}
              aria-label={isMusicPlaying ? 'Mute Christmas music' : 'Play Christmas music'}
            >
              {isMusicPlaying ? (
                <Volume2 className="h-3.5 w-3.5 text-[#F5C76B]" />
              ) : (
                <VolumeX className="h-3.5 w-3.5" />
              )}
              <span className="hidden sm:inline">{isMusicPlaying ? 'Music On' : 'Music'}</span>
            </button>

            <button
              onClick={() => setIsSearchOpen(true)}
              className="flex items-center gap-2 rounded-full border border-[#F8F6F0]/20 bg-[#2A0E15]/60 px-3.5 py-1.5 text-xs text-[#F8F6F0]/85 transition-colors hover:border-[#F5C76B]/60 hover:text-[#F5C76B]"
              aria-label="Search countries"
            >
              <Search className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Search</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Interactive 3D Earth Section */}
      <section
        id="explore"
        ref={globeSectionRef}
        className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden pt-16"
      >
        {/* Subtle festive crimson-to-midnight radial backdrop */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 45%, rgba(130, 26, 32, 0.42) 0%, rgba(27, 10, 15, 0.96) 65%)',
          }}
        />

        {/* Interactive 3D Earth Canvas */}
        <div className="absolute inset-0 z-10">
          <EarthGlobe
            countries={COUNTRIES}
            selectedCountry={selectedCountry}
            onSelectCountry={handleSelectCountry}
            resetTrigger={resetTrigger}
          />
        </div>

        {/* Hero Typography Overlay (top-left editorial framing, never blocking globe center) */}
        <div className="pointer-events-none relative z-20 mx-auto w-full max-w-7xl px-6 pt-8 sm:px-8 sm:pt-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-lg"
          >
            {/* Santa Status Indicator */}
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#F5C76B]/30 bg-[#071426]/65 px-3.5 py-1 text-[11px] tracking-[0.18em] text-[#F5C76B] uppercase backdrop-blur-sm">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#F5C76B]" />
              <span>Santa is travelling the world!</span>
            </div>

            <h1 className="font-serif text-4xl leading-[1.08] font-medium tracking-tight text-[#F8F6F0] sm:text-5xl lg:text-[3.5rem]">
              One World. A Thousand Christmas Traditions.
            </h1>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#F8F6F0]/75 sm:text-base">
              Join Santa on a journey around the globe and discover how the world celebrates
              Christmas.
            </p>

            <div className="pointer-events-auto mt-6 flex flex-wrap items-center gap-3">
              <button
                onClick={handleSurpriseMe}
                className="inline-flex items-center gap-2 rounded-full bg-[#B83232] px-5 py-2.5 text-xs font-medium tracking-[0.14em] text-[#F8F6F0] uppercase shadow-lg transition-transform hover:scale-[1.02] hover:bg-[#d13b3b]"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#F5C76B]" />
                <span>Start Exploring</span>
              </button>
              <button
                onClick={() => scrollToSection('traditions')}
                className="inline-flex items-center gap-2 rounded-full border border-[#F8F6F0]/30 bg-[#F8F6F0]/10 px-5 py-2.5 text-xs tracking-[0.14em] text-[#F8F6F0] uppercase backdrop-blur-sm transition-colors hover:border-[#F8F6F0] hover:bg-[#F8F6F0] hover:text-[#1B0A0F]"
              >
                <span>Browse Countries</span>
                <ArrowDown className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.div>
        </div>

        {/* Bottom Subtle Controls & Instruction */}
        <div className="pointer-events-none relative z-20 mx-auto flex w-full max-w-7xl flex-col items-start justify-between gap-4 px-6 pb-8 sm:flex-row sm:items-end sm:px-8">
          <p className="text-xs tracking-[0.16em] text-[#F8F6F0]/55 uppercase">
            Select a country to discover its Christmas traditions.
          </p>

          <div className="pointer-events-auto flex flex-wrap items-center gap-2.5">
            <button
              onClick={handleSurpriseMe}
              className="inline-flex items-center gap-2 rounded-full border border-[#F5C76B]/35 bg-[#071426]/75 px-4 py-2 text-xs text-[#F5C76B] backdrop-blur-sm transition-colors hover:bg-[#F5C76B] hover:text-[#071426]"
            >
              <Shuffle className="h-3.5 w-3.5" />
              <span>Surprise Me</span>
            </button>
            <button
              onClick={handleResetView}
              className="inline-flex items-center gap-2 rounded-full border border-[#F8F6F0]/18 bg-[#071426]/75 px-4 py-2 text-xs text-[#F8F6F0]/80 backdrop-blur-sm transition-colors hover:border-[#F8F6F0]/40 hover:text-[#F8F6F0]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset View</span>
            </button>
          </div>
        </div>
      </section>

      {/* Editorial Featured Countries Section */}
      <section
        id="traditions"
        className="relative z-20 border-t border-[#F8F6F0]/12 bg-[#16070B] py-24"
      >
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="mb-14 flex flex-col justify-between gap-6 border-b border-[#F8F6F0]/10 pb-8 md:flex-row md:items-end">
            <div>
              <p className="mb-2 text-xs tracking-[0.24em] text-[#F5C76B] uppercase">
                Around the Globe
              </p>
              <h2 className="font-serif text-4xl font-medium tracking-tight text-[#F8F6F0] sm:text-5xl">
                Featured Christmas Traditions
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#F8F6F0]/65">
              From candlelit processions in Mexico to winter illuminations in Japan and summer
              seafood feasts in Australia, explore how cultures welcome the season.
            </p>
          </div>

          <div className="grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {displayedTraditions.map((country) => (
              <article
                key={country.id}
                onClick={() => handleSelectCountry(country)}
                className="group cursor-pointer"
              >
                <div className="mb-4 overflow-hidden border border-[#F8F6F0]/10 bg-[#102A43]/40">
                  <img
                    src={country.heroImage.url}
                    alt={country.heroImage.alt}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="mb-1.5 flex items-center justify-between">
                  <h3 className="font-serif text-2xl text-[#F8F6F0] transition-colors group-hover:text-[#F5C76B]">
                    <span className="mr-2">{country.flag}</span>
                    {country.countryName}
                  </h3>
                  <span className="text-[11px] tracking-[0.18em] text-[#F8F6F0]/45 uppercase">
                    {country.region}
                  </span>
                </div>
                <p className="mb-2 font-serif text-base italic text-[#F5C76B]/90">
                  {country.greeting.local}
                </p>
                <p className="text-sm leading-relaxed text-[#F8F6F0]/70">{country.introduction}</p>
              </article>
            ))}
          </div>

          <div className="mt-14 text-center">
            <button
              onClick={() => setShowAllCountries((prev) => !prev)}
              className="rounded-full border border-[#F5C76B]/35 px-6 py-2.5 text-xs tracking-[0.18em] text-[#F5C76B] uppercase transition-colors hover:bg-[#F5C76B] hover:text-[#071426]"
            >
              {showAllCountries
                ? 'Show Featured Countries'
                : `Explore All ${COUNTRIES.length} Countries`}
            </button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="relative z-20 border-t border-[#F8F6F0]/12 bg-[#230B11] py-20"
      >
        <div className="mx-auto max-w-3xl px-6 text-center sm:px-8">
          <p className="mb-3 text-xs tracking-[0.24em] text-[#F5C76B] uppercase">About</p>
          <h2 className="font-serif text-3xl font-medium text-[#F8F6F0] sm:text-4xl">
            A Quiet Celebration of Shared Wonder
          </h2>
          <p className="mt-5 text-sm leading-relaxed text-[#F8F6F0]/70 sm:text-base">
            Christmas Around the World is an interactive visual story created to honor the many
            different ways communities welcome December and the turn of the year. Traditions vary
            widely from region to region—some rooted in faith, others in winter folklore, food,
            music, and gathering with loved ones.
          </p>
          <div className="mt-10 border-t border-[#F8F6F0]/10 pt-6 text-xs text-[#F8F6F0]/45">
            Christmas Around the World • Interactive 3D Globe Experience
          </div>
        </div>
      </section>

      {/* Country Search Modal */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-start justify-center bg-[#071426]/80 px-4 pt-24 backdrop-blur-sm"
            onClick={() => setIsSearchOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg overflow-hidden border border-[#F5C76B]/25 bg-[#071426] shadow-2xl"
            >
              <div className="flex items-center gap-3 border-b border-[#F8F6F0]/10 px-5 py-4">
                <Search className="h-4 w-4 text-[#F5C76B]" />
                <input
                  type="text"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search a country, region, or greeting..."
                  className="w-full bg-transparent text-sm text-[#F8F6F0] placeholder-[#F8F6F0]/40 outline-none"
                />
                <button
                  onClick={() => setIsSearchOpen(false)}
                  className="text-[#F8F6F0]/50 hover:text-[#F8F6F0]"
                  aria-label="Close search"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="max-h-80 overflow-y-auto py-2">
                {filteredCountries.length > 0 ? (
                  filteredCountries.map((country) => (
                    <button
                      key={country.id}
                      onClick={() => handleSelectCountry(country)}
                      className="flex w-full items-center justify-between px-5 py-3 text-left transition-colors hover:bg-[#102A43]/70"
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-xl">{country.flag}</span>
                        <div>
                          <p className="font-serif text-lg text-[#F8F6F0]">{country.countryName}</p>
                          <p className="text-xs text-[#F5C76B]/80">{country.greeting.local}</p>
                        </div>
                      </div>
                      <span className="text-[11px] tracking-[0.16em] text-[#F8F6F0]/45 uppercase">
                        {country.region}
                      </span>
                    </button>
                  ))
                ) : (
                  <p className="px-5 py-8 text-center text-sm text-[#F8F6F0]/50">
                    No matching countries found.
                  </p>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Editorial Country Story Glass Panel */}
      <CountryPanel
        country={selectedCountry}
        allCountries={COUNTRIES}
        onClose={() => setSelectedCountry(null)}
        onSelectCountry={handleSelectCountry}
        onSelectAnother={handleSurpriseMe}
      />
    </div>
  );
}
