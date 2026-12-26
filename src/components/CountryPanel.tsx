import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  X,
  Sparkles,
  Globe,
  Calendar,
  ChevronRight,
  ChevronLeft,
  TreePine,
  Flame,
  Music,
  Gift,
  Star,
  Compass,
  BookOpen,
  Lamp,
  Bell,
  Volume2,
  VolumeX,
  Play,
  Pause,
} from 'lucide-react';
import { CountryTradition, FestiveFoodItem, TraditionIconType } from '../types/christmas';
import { FOOD_ART, FUN_FACTS, PHOTOS, Photo, photoUrl } from '../data/story';
import { Flag } from './Flag';
import { FunFacts } from './FunFacts';
import { Reveal, Tilt, Twinkles } from './Festive';
import { Stamp } from './Stamps';

interface CountryPanelProps {
  country: CountryTradition | null;
  allCountries: CountryTradition[];
  visited: Set<string>;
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

export const CountryPanel: React.FC<CountryPanelProps> = (props) => {
  const { country, onClose } = props;
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!country) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [country, onClose]);

  return (
    <AnimatePresence>
      {country && (
        <React.Fragment key="story">
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            aria-hidden="true"
            className="fixed inset-0 z-30 bg-[#040b16]/35"
          />
          <motion.aside
            key="panel"
            initial={reduced ? { opacity: 0 } : { opacity: 0, x: '60%', rotateY: -14 }}
            animate={{ opacity: 1, x: 0, rotateY: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, x: '60%' }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformPerspective: 1600 }}
            className="story-panel fixed inset-y-0 right-0 z-40 flex w-full flex-col md:w-[min(760px,64vw)]"
            aria-label={`Christmas in ${country.countryName}`}
          >
            {/* key remounts the story so each country starts fresh */}
            <Story key={country.id} {...props} country={country} />
          </motion.aside>
        </React.Fragment>
      )}
    </AnimatePresence>
  );
};

/** Gift-box loader shown until the country's first photo is ready. */
function Unwrapping({ country }: { country: CountryTradition }) {
  return (
    <motion.div
      key="loader"
      exit={{ opacity: 0, scale: 1.15 }}
      transition={{ duration: 0.3 }}
      className="absolute inset-0 z-30 flex flex-col items-center justify-center gap-4 bg-[var(--cream)]"
      role="status"
    >
      <span className="gift-wiggle text-7xl" aria-hidden="true">
        🎁
      </span>
      <Flag country={country} className="w-14" />
      <p className="font-display text-xl text-[var(--red)]">Unwrapping {country.countryName}…</p>
      <Twinkles count={14} />
    </motion.div>
  );
}

function Story({
  country,
  allCountries,
  visited,
  onClose,
  onSelectCountry,
  onSelectAnother,
}: CountryPanelProps & { country: CountryTradition }) {
  const [hero, ...scenes] = PHOTOS[country.id];
  const [ready, setReady] = useState(false);
  const [isReading, setIsReading] = useState(false);

  useEffect(() => {
    let alive = true;
    const img = new Image();
    img.src = photoUrl(hero.id);
    const minimum = new Promise((r) => window.setTimeout(r, 650));
    // never trap a child behind the loader on a slow connection
    const limit = new Promise((r) => window.setTimeout(r, 4000));
    void Promise.all([Promise.race([img.decode().catch(() => undefined), limit]), minimum]).then(
      () => alive && setReady(true)
    );
    return () => {
      alive = false;
      window.speechSynthesis?.cancel();
    };
  }, [hero.id]);

  const readStory = () => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    if (isReading) {
      setIsReading(false);
      return;
    }
    const story = new SpeechSynthesisUtterance(
      `Ho ho ho! ${country.countryName}! ${country.traditions
        .map((t) => `${t.title}. ${t.description}`)
        .join(' ')} ${country.culturalFact}`
    );
    story.rate = 0.92;
    story.pitch = 1.08;
    story.onend = () => setIsReading(false);
    story.onerror = () => setIsReading(false);
    setIsReading(true);
    window.speechSynthesis.speak(story);
  };

  const others = allCountries
    .filter((c) => c.id !== country.id)
    .sort((a, b) => Number(visited.has(a.id)) - Number(visited.has(b.id)));

  return (
    <>
      <div className="flex items-center justify-between gap-3 border-b border-[#1b2a4a]/15 px-5 py-3 sm:px-8">
        <div className="flex items-center gap-3 text-sm font-semibold text-[var(--red)]">
          <span>{country.region}</span>
          {country.dateNote && (
            <span className="chip">
              <Calendar className="h-3.5 w-3.5" /> {country.dateNote}
            </span>
          )}
        </div>
        <button onClick={onClose} aria-label="Return to the globe" className="round-btn">
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="relative min-h-0 flex-1">
        <AnimatePresence>{!ready && <Unwrapping country={country} />}</AnimatePresence>

        <div className="h-full overflow-x-hidden overflow-y-auto px-5 py-6 sm:px-8">
          <header className="mb-6">
            <div className="flex items-center gap-4">
              <Flag country={country} className="w-16 sm:w-20" />
              <h2 className="font-display text-4xl font-extrabold">
                {country.countryName}
              </h2>
            </div>
            <p className="mt-3 font-display text-2xl text-[var(--red)]">
              {country.greeting.local}
              {country.greeting.pronunciation && (
                <span className="ml-3 font-sans text-sm opacity-70">
                  say “{country.greeting.pronunciation}”
                </span>
              )}
            </p>
            <p className="mt-3 text-base leading-relaxed ">{country.introduction}</p>
            <button onClick={readStory} className="btn btn-paper mt-4">
              {isReading ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
              {isReading ? 'Stop reading' : 'Hear Santa read'}
            </button>
          </header>

          {ready && (
            <motion.figure
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="mb-10"
            >
              <Tilt max={6}>
                <div className="photo-frame relative">
                  <Picture photo={hero} eager />
                </div>
              </Tilt>
              <figcaption className="caption">{hero.caption}</figcaption>
            </motion.figure>
          )}

          <Section title="Three Christmas traditions">
            <ul className="space-y-7">
              {country.traditions.map((t, i) => {
                const Icon = TRADITION_ICONS[t.icon] ?? Sparkles;
                return (
                  <li key={t.title} className={`flex gap-4 ${i === 1 ? 'sm:pl-12' : ''}`}>
                    <span className="medallion" data-tone={i}>
                      <Icon className="h-6 w-6" />
                    </span>
                    <div className="max-w-md">
                      <h4 className="font-display text-xl font-bold">{t.title}</h4>
                      <p className="mt-1 text-base leading-relaxed">{t.description}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </Section>

          <Section title="Peek inside Christmas">
            <Gallery photos={scenes} />
          </Section>

          <Section title="Festive food">
            <div className="divide-y-2 divide-dashed divide-[#1b2a4a]/20">
              {country.festiveFoods.map((food) => (
                <Food key={food.name} food={food} />
              ))}
            </div>
          </Section>

          <Reveal className="mb-12">
            <div className="ribbon">
              <h3 className="font-hand text-3xl">Did you know?</h3>
              <p className="mt-1 text-lg leading-relaxed">{country.culturalFact}</p>
            </div>
          </Reveal>

          <Section title="Fun fact cards">
            <FunFacts facts={FUN_FACTS[country.id]} />
          </Section>

          <Section title="Explore more countries">
            <div className="flex gap-4 overflow-x-auto px-1 pt-2 pb-4">
              {others.map((other) => (
                <div key={other.id} className="w-36 shrink-0">
                  <Stamp country={other} visited={visited.has(other.id)} onClick={() => onSelectCountry(other)} />
                </div>
              ))}
            </div>
          </Section>
        </div>
      </div>

      <div className="border-t border-[#1b2a4a]/15 px-5 py-3 sm:px-8">
        <Passport visited={visited.size} total={allCountries.length} />
        <div className="mt-3 flex gap-3">
          <button onClick={onSelectAnother} className="btn btn-red flex-1">
            <span className="gift-hover" aria-hidden="true">🎁</span>
            Explore another country
            <ChevronRight className="h-4 w-4" />
          </button>
          <button onClick={onClose} className="btn btn-paper" aria-label="Return to globe">
            <Globe className="h-4 w-4" />
            <span className="hidden sm:inline">Globe</span>
          </button>
        </div>
      </div>
    </>
  );
}

export function Passport({ visited, total }: { visited: number; total: number }) {
  return (
    <div>
      <div className="flex justify-between text-sm ">
        <span>🛷 Santa’s passport</span>
        <span>
          {visited} of {total} countries explored
        </span>
      </div>
      <div
        className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-[#1b2a4a]/12"
        role="progressbar"
        aria-label="Countries explored"
        aria-valuenow={visited}
        aria-valuemin={0}
        aria-valuemax={total}
      >
        <div
          className="candy h-full rounded-full transition-[width] duration-700"
          style={{ width: `${(visited / total) * 100}%` }}
        />
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-10">
      <h3 className="mb-5 font-display text-2xl font-extrabold sm:text-3xl">{title}</h3>
      {children}
    </section>
  );
}

/** Shows the whole photo over a soft blurred copy, so captions always match what is visible. */
function Picture({ photo, eager = false }: { photo: Photo; eager?: boolean }) {
  return (
    <div className="relative aspect-[4/3] overflow-hidden sm:aspect-[16/11]">
      <img
        src={photoUrl(photo.id, true)}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full scale-125 object-cover opacity-60 blur-2xl"
      />
      <img
        src={photoUrl(photo.id)}
        alt={photo.alt}
        loading={eager ? 'eager' : 'lazy'}
        className="photo-zoom relative h-full w-full object-contain"
      />
    </div>
  );
}

function Gallery({ photos }: { photos: Photo[] }) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const reduced = useReducedMotion();
  const many = photos.length > 1;
  const photo = photos[index];
  const step = (n: number) => setIndex((i) => (i + n + photos.length) % photos.length);
  const touch = useRef(0);

  useEffect(() => {
    if (!playing) return;
    const t = window.setInterval(() => setIndex((i) => (i + 1) % photos.length), 5200);
    return () => window.clearInterval(t);
  }, [playing, photos.length]);

  return (
    <Reveal>
      <figure>
        <Tilt max={5}>
          <div
            className="photo-frame relative rounded-[2rem]"
            onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              const d = e.changedTouches[0].clientX - touch.current;
              if (many && Math.abs(d) > 50) step(d < 0 ? 1 : -1);
            }}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={photo.id}
                initial={{ opacity: 0, scale: reduced ? 1 : 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
              >
                <Picture photo={photo} />
              </motion.div>
            </AnimatePresence>
            {many && (
              <>
                <button onClick={() => step(-1)} aria-label="Previous picture" className="round-btn absolute top-1/2 left-3 z-20 -translate-y-1/2">
                  <ChevronLeft className="h-6 w-6" />
                </button>
                <button onClick={() => step(1)} aria-label="Next picture" className="round-btn absolute top-1/2 right-3 z-20 -translate-y-1/2">
                  <ChevronRight className="h-6 w-6" />
                </button>
                <button onClick={() => setPlaying((v) => !v)} className="btn btn-paper absolute top-3 right-3 z-20 !py-1.5">
                  {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                  {playing ? 'Pause' : 'Play story'}
                </button>
              </>
            )}
          </div>
        </Tilt>
        <figcaption className="caption" aria-live="polite">
          <strong className="mr-2 font-display text-[var(--red)]">{photo.title}</strong>
          {photo.caption}
        </figcaption>
      </figure>
      {many && (
        <div className="mt-3 flex gap-2 overflow-x-auto p-1">
          {photos.map((p, i) => (
            <button
              key={p.id}
              onClick={() => {
                setIndex(i);
                setPlaying(false);
              }}
              aria-label={`Show picture: ${p.title}`}
              aria-pressed={i === index}
              className={`h-14 w-20 shrink-0 overflow-hidden rounded-xl border-[3px] transition ${
                i === index ? 'border-[#ffd166]' : 'border-transparent opacity-60 hover:opacity-100'
              }`}
            >
              <img src={photoUrl(p.id, true)} alt="" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </Reveal>
  );
}

/** Photo files that really show the named dish; every other food gets an illustration. */
const FOOD_PHOTOS: Record<string, string> = {
  '/images/germanfood1.jpg': 'germanfood1',
  '/images/japanfood1.png': 'japanfood1',
  '/images/japanfood2.png': 'japanfood2',
};

function Food({ food }: { food: FestiveFoodItem }) {
  const photo = FOOD_PHOTOS[food.image];
  return (
    <article className="flex gap-4 py-5">
      {photo ? (
        <img src={photoUrl(photo, true)} alt={food.name} loading="lazy" className="plate object-cover" />
      ) : (
        <span className="plate" role="img" aria-label={`Drawing for ${food.name}`}>
          {FOOD_ART[food.name] ?? '🍽️'}
        </span>
      )}
      <div>
        <h4 className="font-display text-xl font-bold">{food.name}</h4>
        <p className="mt-1 leading-relaxed">{food.description}</p>
        <p className="font-hand mt-1 text-2xl leading-tight text-[var(--green)]">{food.context}</p>
      </div>
    </article>
  );
}
