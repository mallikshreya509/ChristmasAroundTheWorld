import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  X,
  Sparkles,
  UtensilsCrossed,
  Globe,
  Calendar,
  ChevronRight,
  TreePine,
  Flame,
  Music,
  Gift,
  Star,
  Compass,
  BookOpen,
  Lamp,
  Bell,
  MapPin,
  Volume2,
  VolumeX,
  ChevronLeft,
  Play,
  Pause,
} from 'lucide-react';
import { CountryTradition, TraditionIconType } from '../types/christmas';

interface CountryPanelProps {
  country: CountryTradition | null;
  allCountries: CountryTradition[];
  onClose: () => void;
  onSelectCountry: (country: CountryTradition) => void;
  onSelectAnother: () => void;
}

const TRADITION_ICONS: Record<TraditionIconType, React.FC<{ className?: string }>> = {
  sparkles: Sparkles,
  tree: TreePine,
  candle: Flame,
  music: Music,
  gift: Gift,
  star: Star,
  compass: Compass,
  book: BookOpen,
  lantern: Lamp,
  bell: Bell,
};

const COUNTRY_SCENES: Record<string, string[]> = {
  germany: ['/images/german1.jpg', '/images/german2.png', '/images/german3.jpg'],
  japan: ['/images/japan1.png', '/images/japan2.jpg', '/images/japan3.jpg', '/images/japan4.jpg', '/images/japan5.jpg'],
  india: ['/images/india1.png', '/images/india2.png'],
  mexico: ['/images/mexico1.png', '/images/mexico2.png', '/images/mexico3.jpg', '/images/mexico3.png'],
  finland: ['/images/finland1.png', '/images/finland2.jpg'],
  iceland: ['/images/iceland1.png', '/images/iceland2.png', '/images/iceland3.png'],
  australia: ['/images/austrelia1.png', '/images/austrelia2.png', '/images/Austrelia3.png'],
  uk: ['/images/uk1.png', '/images/uk2.png', '/images/uk3.jpg', '/images/uk4.jpg', '/images/uk5.jpg'],
  philippines: ['/images/philipines1.jpg', '/images/philipines2.png', '/images/philipines3.png', '/images/philipines4.png', '/images/philipines5.jpg'],
  italy: ['/images/italy1.jpg', '/images/italy2.png', '/images/italy3.png', '/images/italy4.png'],
  brazil: ['/images/brazil1.jpg', '/images/brazil2.jpg', '/images/Brazil3.jpg', '/images/brazil4.png', '/images/brazil5.png'],
  ethiopia: ['/images/Ethiopia1.jpg', '/images/ethiopia2.png', '/images/ethiopia3.jpg'],
  sweden: ['/images/sweden1.png', '/images/sweden2.png', '/images/swden3.png'],
  usa: ['/images/us1.jpg', '/images/us2.jpg', '/images/us3.jpg'],
};

const SCENE_CAPTIONS: Record<string, string[]> = {
  germany: ['Wander through twinkling market stalls and taste warm holiday treats.', 'Light one Advent candle each Sunday as Christmas draws near.', 'Families reveal their decorated tree on Christmas Eve.'],
  japan: ['Tokyo streets glow with winter illuminations.', 'Friends stroll beneath sparkling city lights.', 'The whole avenue becomes a bright winter wonderland.'],
  india: ['Colorful lights and stars brighten neighborhood celebrations.', 'Families and friends gather beneath glowing festive decorations.'],
  mexico: ['Join a candlelit Las Posadas neighborhood celebration.', 'Children take turns trying to break the piñata.', 'Music and lights fill the Christmas streets.', 'A nativity scene tells the Christmas story.'],
  finland: ['Snowy streets glow through the long winter evening.', 'Families find warmth together in a forest cabin.'],
  iceland: ['Look up for dancing northern lights above Iceland.', 'A tiny town glows beneath the winter sky.', 'Meet Iceland’s playful Yule Lads!'],
  australia: ['Christmas can mean sand, sunshine, and a Santa hat.', 'Summer parades bring everyone out to celebrate.', 'Even Santa enjoys a sunny holiday visit.'],
  uk: ['Pull a cracker and share a joke around the table.', 'Carols bring neighbors together in song.', 'London sparkles with Christmas lights.', 'Take a magical evening stroll beneath the lights.', 'A grand tree shines in a festive hall.'],
  philippines: ['Handmade parol star lanterns shine bright.', 'Discover colorful lanterns made by local artists.', 'The lantern festival fills the night with color.', 'Follow a glowing street of giant parol stars.', 'Look close at the beautiful star shapes.'],
  italy: ['Christmas lights glow along a quiet winter street.', 'Stroll through a festive Italian piazza.', 'A Christmas tree sparkles beside the Colosseum.', 'A giant tree lights up the town square.'],
  brazil: ['Christmas lights shine beside a tropical church.', 'Fireworks sparkle over the summer celebration.', 'A giant floating tree lights up the water.', 'Wave to the parade as it passes by!', 'Families share gifts and celebrate together.'],
  ethiopia: ['Families gather for Genna, celebrated on January 7.', 'Traditional games bring the community together.', 'Colorful clothes and joyful gatherings mark the day.'],
  sweden: ['A snowy Swedish tree glows in the window.', 'Join a candlelit St. Lucia procession.', 'Songs and candlelight brighten the winter night.'],
  usa: ['A neighborhood tree brings everyone together.', 'A giant city tree lights up the winter night.', 'Decorated trees sparkle across the country.'],
};

export const CountryPanel: React.FC<CountryPanelProps> = ({
  country,
  allCountries,
  onClose,
  onSelectCountry,
  onSelectAnother,
}) => {
  const [heroError, setHeroError] = useState(false);
  const [isReading, setIsReading] = useState(false);
  const [activeScene, setActiveScene] = useState(0);
  const [isPlayingScenes, setIsPlayingScenes] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const sceneImages = country ? COUNTRY_SCENES[country.id] : undefined;
  const sceneIndex = sceneImages ? activeScene % sceneImages.length : 0;
  const sceneTraditionIndex = country ? sceneIndex % country.traditions.length : 0;

  useEffect(() => {
    setHeroError(false);
    setActiveScene(0);
    setIsPlayingScenes(false);
    setIsReading(false);
    window.speechSynthesis?.cancel();
  }, [country?.id]);

  useEffect(() => () => window.speechSynthesis?.cancel(), []);

  useEffect(() => {
    if (!isPlayingScenes || !sceneImages || prefersReducedMotion) return;
    const timer = window.setInterval(() => setActiveScene((index) => (index + 1) % sceneImages.length), 5200);
    return () => window.clearInterval(timer);
  }, [isPlayingScenes, sceneImages, prefersReducedMotion]);

  const readStory = () => {
    if (!country || !('speechSynthesis' in window)) return;
    if (isReading) {
      window.speechSynthesis.cancel();
      setIsReading(false);
      return;
    }
    const story = new SpeechSynthesisUtterance(
      `Ho ho ho! ${country.countryName}! ${country.traditions
        .map((tradition) => `${tradition.title}. ${tradition.description}`)
        .join(' ')} ${country.culturalFact}`
    );
    story.rate = 0.92;
    story.pitch = 1.08;
    story.onend = () => setIsReading(false);
    story.onerror = () => setIsReading(false);
    setIsReading(true);
    window.speechSynthesis.speak(story);
  };

  const otherCountries = country
    ? allCountries.filter((c) => c.id !== country.id).slice(0, 6)
    : [];

  return (
    <AnimatePresence>
      {country && (
        <>
          {/* Subtle dimming & blur backdrop keeping the 3D globe visible behind */}
          <motion.div
            key="panel-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.35 }}
            onClick={onClose}
            aria-hidden="true"
            className="fixed inset-0 z-30 bg-[#040B16]/45 backdrop-blur-[3px]"
          />

          {/* Translucent Dark Glass Editorial Story Panel */}
          <motion.aside
            key="country-panel"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: 56 }}
            animate={{ opacity: 1, x: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: 56 }}
            transition={{
              duration: prefersReducedMotion ? 0.15 : 0.48,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="fixed inset-y-0 right-0 z-40 flex w-full flex-col border-l border-[#F5C76B]/20 bg-[#071426]/88 shadow-[-24px_0_80px_rgba(0,0,0,0.65)] backdrop-blur-xl sm:w-[540px] lg:w-[660px]"
            aria-label={`Christmas travel story for ${country.countryName}`}
          >
            {/* Subtle Champagne-Gold Top Hairline */}
            <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#F5C76B]/60 to-transparent" />

            {/* Minimal Top Bar */}
            <div className="flex items-center justify-between border-b border-[#F8F6F0]/10 px-6 py-4 sm:px-8">
              <div className="flex items-center gap-2.5 text-[11px] tracking-[0.22em] text-[#F5C76B]/90 uppercase">
                <span>{country.region}</span>
                {country.dateNote && (
                  <>
                    <span className="text-[#F8F6F0]/25">•</span>
                    <span className="inline-flex items-center gap-1 text-[#F8F6F0]/75">
                      <Calendar className="h-3 w-3" />
                      {country.dateNote}
                    </span>
                  </>
                )}
              </div>

              <button
                onClick={onClose}
                aria-label="Return to 3D globe"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#F8F6F0]/15 text-[#F8F6F0]/75 transition-colors hover:border-[#F5C76B]/50 hover:text-[#F5C76B]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Story Content */}
            <div className="flex-1 overflow-y-auto px-6 py-8 sm:px-9">
              <AnimatePresence mode="wait">
                <motion.div
                  key={country.id}
                  initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                  transition={{ duration: prefersReducedMotion ? 0.12 : 0.36 }}
                >
                  {/* 1. Header: Flag, Refined Country Name & Introduction */}
                  <header className="mb-7">
                    <div className="mb-2 flex items-center gap-3.5">
                      <span
                        className="text-3xl leading-none"
                        role="img"
                        aria-label={`${country.countryName} flag`}
                      >
                        {country.flag}
                      </span>
                      <h2 className="font-serif text-4xl font-medium tracking-tight text-[#F8F6F0] sm:text-5xl">
                        {country.countryName}
                      </h2>
                    </div>

                    <p className="mb-4 font-serif text-xl italic text-[#F5C76B]/90">
                      {country.greeting.local}
                      {country.greeting.pronunciation && (
                        <span className="ml-2.5 font-sans text-xs not-italic text-[#F8F6F0]/50">
                          ({country.greeting.pronunciation})
                        </span>
                      )}
                    </p>

                    <p className="max-w-xl text-[15px] leading-relaxed text-[#F8F6F0]/80">
                      {country.introduction}
                    </p>
                  </header>

                  {/* Large Authentic Hero Photograph with Location & Edition Overlay */}
                  <div className="relative mb-10 overflow-hidden rounded-sm border border-[#F8F6F0]/12 bg-[#0D213B]">
                    {!heroError ? (
                      <motion.img
                        src={country.heroImage.url}
                        alt={country.heroImage.alt}
                        onError={() => setHeroError(true)}
                        initial={prefersReducedMotion ? {} : { scale: 1.04 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                        className="aspect-[16/10] w-full object-cover"
                      />
                    ) : (
                      <div className="flex aspect-[16/10] w-full flex-col items-center justify-center bg-[#102A43] p-6 text-center">
                        <span className="mb-2 text-4xl">{country.flag}</span>
                        <p className="font-serif text-xl text-[#F8F6F0]">
                          Christmas in {country.countryName}
                        </p>
                      </div>
                    )}

                    {/* Subtle Image Overlay */}
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#071426]/90 via-[#071426]/40 to-transparent px-4 py-3.5">
                      <div className="flex items-center justify-between gap-4 text-xs">
                        <span className="inline-flex items-center gap-1.5 text-[#F8F6F0]/90">
                          <MapPin className="h-3.5 w-3.5 text-[#F5C76B]" />
                          {country.heroImage.location}
                        </span>
                        <span className="rounded-full border border-[#F5C76B]/35 bg-[#071426]/65 px-2.5 py-0.5 text-[10px] tracking-[0.18em] text-[#F5C76B] uppercase">
                          {country.heroImage.edition}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* 2. Cinematic tradition scenes */}
                  <section className="mb-11">
                    <div className="mb-6 border-b border-[#F8F6F0]/10 pb-3">
                      <p className="mb-1 text-[11px] tracking-[0.24em] text-[#F5C76B] uppercase">Santa’s little story</p>
                      <h3 className="font-serif text-2xl font-medium text-[#F8F6F0] sm:text-3xl">Christmas, scene by scene</h3>
                    </div>
                    {sceneImages ? (
                      <div className="overflow-hidden rounded-2xl border border-[#F5C76B]/20 bg-[#091321] shadow-[0_24px_65px_rgba(0,0,0,.42)]">
                        <div className="group relative aspect-[16/10] overflow-hidden">
                          <AnimatePresence mode="wait">
                            <motion.img key={`${country.id}-${sceneIndex}`} src={sceneImages[sceneIndex]} alt={`${country.countryName}: ${SCENE_CAPTIONS[country.id]?.[sceneIndex] ?? country.traditions[sceneTraditionIndex].title}`} className="absolute inset-0 h-full w-full object-cover" initial={{ opacity: 0, scale: 1.12, x: 16 }} animate={{ opacity: 1, scale: [1.08, 1.01], x: [0, -8] }} exit={{ opacity: 0, scale: 1.04 }} transition={{ duration: prefersReducedMotion ? 0 : 5.1, ease: 'easeOut' }} />
                          </AnimatePresence>
                          <div className="absolute inset-0 bg-gradient-to-t from-[#071426] via-[#071426]/10 to-transparent" />
                          <button onClick={() => setIsPlayingScenes((playing) => !playing)} className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/35 px-3 py-2 text-xs text-white backdrop-blur-md" aria-label={isPlayingScenes ? 'Pause story scenes' : 'Play story scenes'}>
                            {isPlayingScenes ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}{isPlayingScenes ? 'Pause' : 'Play story'}
                          </button>
                          <button onClick={() => setActiveScene((sceneIndex - 1 + sceneImages.length) % sceneImages.length)} aria-label="Previous scene" className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/35 text-white opacity-0 backdrop-blur transition group-hover:opacity-100"><ChevronLeft className="h-5 w-5" /></button>
                          <button onClick={() => setActiveScene((sceneIndex + 1) % sceneImages.length)} aria-label="Next scene" className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/35 text-white opacity-0 backdrop-blur transition group-hover:opacity-100"><ChevronRight className="h-5 w-5" /></button>
                          <motion.div key={`caption-${sceneIndex}`} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="absolute inset-x-0 bottom-0 px-5 pb-5 pt-12 sm:px-7 sm:pb-7">
                            <p className="mb-1 text-[10px] tracking-[.22em] text-[#F5C76B] uppercase">Scene {sceneIndex + 1} of {sceneImages.length}</p>
                            <h4 className="font-serif text-2xl text-white sm:text-3xl">{country.traditions[sceneTraditionIndex].title}</h4>
                            <p className="mt-1 max-w-lg text-sm leading-relaxed text-white/85">{SCENE_CAPTIONS[country.id]?.[sceneIndex] ?? country.traditions[sceneTraditionIndex].description.split(/(?<=[.!?])\s+/).slice(0, 2).join(' ')}</p>
                          </motion.div>
                        </div>
                        <div className="flex gap-2 overflow-x-auto px-3 py-3" aria-label="Choose a story scene">
                          {sceneImages.map((image, index) => <button key={image} onClick={() => { setActiveScene(index); setIsPlayingScenes(false); }} aria-label={`Show scene ${index + 1}`} aria-pressed={sceneIndex === index} className={`relative h-12 w-16 shrink-0 overflow-hidden rounded-lg border-2 transition sm:h-14 sm:w-20 ${sceneIndex === index ? 'border-[#F5C76B]' : 'border-transparent opacity-60 hover:opacity-100'}`}><img src={image} alt="" className="h-full w-full object-cover" /></button>)}
                        </div>
                      </div>
                    ) : (
                      <div className="rounded-2xl border border-[#F5C76B]/20 bg-[#102A43]/45 p-5">
                        <div className="mb-4 flex gap-2">{country.traditions.map((tradition, index) => { const Icon = TRADITION_ICONS[tradition.icon] ?? Sparkles; return <button key={tradition.title} onClick={() => setActiveScene(index)} className={`flex h-9 w-9 items-center justify-center rounded-full border ${sceneTraditionIndex === index ? 'border-[#F5C76B] bg-[#B83232]/40 text-[#F5C76B]' : 'border-white/15 text-white/60'}`} aria-label={`Show ${tradition.title}`}><Icon className="h-4 w-4" /></button>; })}</div>
                        <AnimatePresence mode="wait"><motion.div key={sceneTraditionIndex} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="relative overflow-hidden rounded-xl"><img src={country.heroImage.url} alt={country.heroImage.alt} className="aspect-[16/9] w-full object-cover" /><div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" /><div className="absolute inset-x-0 bottom-0 p-4"><h4 className="font-serif text-xl text-white">{country.traditions[sceneTraditionIndex].title}</h4><p className="mt-1 text-sm text-white/85">{country.traditions[sceneTraditionIndex].description.split(/(?<=[.!?])\s+/).slice(0, 2).join(' ')}</p></div></motion.div></AnimatePresence>
                      </div>
                    )}
                  </section>

                  {/* 3. Taste of Christmas */}
                  <section className="mb-11">
                    <div className="mb-6 border-b border-[#F8F6F0]/10 pb-3">
                      <p className="mb-1 flex items-center gap-1.5 text-[11px] tracking-[0.24em] text-[#F5C76B] uppercase">
                        <UtensilsCrossed className="h-3 w-3" />
                        <span>Chapter II</span>
                      </p>
                      <h3 className="font-serif text-2xl font-medium text-[#F8F6F0] sm:text-3xl">
                        Taste of Christmas
                      </h3>
                    </div>

                    <div className="grid gap-6 sm:grid-cols-2">
                      {country.festiveFoods.map((food) => (
                        <article key={food.name} className="group flex flex-col">
                          <div className="mb-3 overflow-hidden rounded-sm border border-[#F8F6F0]/10 bg-[#102A43]/40">
                            <img
                              src={food.image}
                              alt={food.name}
                              loading="lazy"
                              className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                            />
                          </div>
                          <h4 className="font-serif text-xl text-[#F8F6F0]">{food.name}</h4>
                          <p className="mt-1 text-xs leading-relaxed text-[#F8F6F0]/75">
                            {food.description}
                          </p>
                          <p className="mt-2 text-[11px] italic text-[#F5C76B]/80">
                            {food.context}
                          </p>
                        </article>
                      ))}
                    </div>
                  </section>

                  {/* 4. Santa's Did You Know? Storyteller Highlight */}
                  <section className="mb-10 rounded-sm border border-[#F5C76B]/25 border-l-2 border-l-[#F5C76B] bg-[#102A43]/45 px-5 py-5">
                    <div className="flex items-start gap-4">
                      <motion.div
                        animate={prefersReducedMotion ? undefined : { y: [0, -5, 0], rotate: [0, -4, 4, 0] }}
                        transition={{ repeat: Infinity, duration: 2.8, ease: 'easeInOut' }}
                        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#F5C76B]/45 bg-[#B83232]/85 text-2xl shadow-[0_4px_16px_rgba(184,50,50,0.4)]"
                        aria-hidden="true"
                      >🎅</motion.div>
                      <div className="flex-1">
                        <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2 text-[11px] tracking-[0.22em] text-[#F5C76B] uppercase">
                            <Sparkles className="h-3.5 w-3.5" />
                            <span>Santa’s story • Did you know?</span>
                          </div>
                          <button onClick={readStory} className="inline-flex items-center gap-1.5 rounded-full border border-[#F5C76B]/30 px-2.5 py-1 text-[10px] tracking-wide text-[#F8F6F0]/80 transition hover:border-[#F5C76B]/70 hover:text-[#F5C76B]" aria-label={isReading ? 'Stop Santa reading' : 'Hear Santa read this story'}>
                            {isReading ? <VolumeX className="h-3 w-3" /> : <Volume2 className="h-3 w-3" />}
                            {isReading ? 'Stop' : 'Hear Santa'}
                          </button>
                        </div>
                        <p className="font-serif text-lg leading-snug text-[#F8F6F0]/95">&ldquo;{country.culturalFact}&rdquo;</p>
                      </div>
                    </div>
                  </section>

                  {/* 5. Explore More Countries Carousel */}
                  <section className="mb-4">
                    <div className="mb-3 flex items-center justify-between">
                      <h3 className="text-[11px] font-medium tracking-[0.22em] text-[#F8F6F0]/60 uppercase">
                        Explore More Countries
                      </h3>
                    </div>

                    <div className="flex gap-3 overflow-x-auto pb-2">
                      {otherCountries.map((other) => (
                        <button
                          key={other.id}
                          onClick={() => onSelectCountry(other)}
                          className="group w-36 shrink-0 overflow-hidden rounded-sm border border-[#F8F6F0]/12 bg-[#102A43]/35 text-left transition-colors hover:border-[#F5C76B]/50"
                        >
                          <div className="aspect-[16/10] w-full overflow-hidden">
                            <img
                              src={other.heroImage.url}
                              alt={other.countryName}
                              loading="lazy"
                              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                          </div>
                          <div className="px-2.5 py-2">
                            <p className="truncate font-serif text-sm text-[#F8F6F0] group-hover:text-[#F5C76B]">
                              <span className="mr-1.5">{other.flag}</span>
                              {other.countryName}
                            </p>
                          </div>
                        </button>
                      ))}
                    </div>
                  </section>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Footer Actions */}
            <div className="flex flex-col gap-2.5 border-t border-[#F8F6F0]/10 px-6 py-4 sm:flex-row sm:px-8">
              <button
                onClick={onSelectAnother}
                className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#B83232] px-5 py-2.5 text-xs font-medium tracking-[0.14em] text-[#F8F6F0] uppercase transition-colors hover:bg-[#cf3a3a]"
              >
                <span>Explore Another Country</span>
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
              <button
                onClick={onClose}
                className="flex items-center justify-center gap-2 rounded-full border border-[#F8F6F0]/20 bg-[#102A43]/40 px-5 py-2.5 text-xs tracking-[0.14em] text-[#F8F6F0]/85 uppercase transition-colors hover:border-[#F5C76B]/50 hover:text-[#F5C76B]"
              >
                <Globe className="h-3.5 w-3.5" />
                <span>Return to Globe</span>
              </button>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};
