import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { CountryTradition } from '../types/christmas';
import { FUN_FACTS } from '../data/story';
import { Flag } from './Flag';

// bauble positions on the tree, in percent (x, y), one row per tier
const SPOTS = [
  [50, 16],
  [42, 28], [58, 30],
  [36, 44], [51, 41], [65, 45],
  [28, 60], [43, 57], [58, 61], [72, 59],
  [21, 77], [38, 74], [62, 76], [79, 77],
];

/** Every bauble on the tree holds one country's fact. */
export function FactTree({ countries }: { countries: CountryTradition[] }) {
  const [index, setIndex] = useState(0);
  const [seen, setSeen] = useState<Set<number>>(() => new Set([0]));
  const show = (i: number) => {
    const n = (i + countries.length) % countries.length;
    setIndex(n);
    setSeen((s) => new Set(s).add(n));
  };
  const country = countries[index];
  const fact = FUN_FACTS[country.id][index % 3];
  const left = countries.length - seen.size;

  return (
    <div className="mx-auto grid max-w-5xl items-center gap-10 px-5 md:grid-cols-[6fr_5fr]">
      <div className="relative mx-auto aspect-[10/11] w-full max-w-md">
        <svg viewBox="0 0 400 440" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <rect x="180" y="376" width="40" height="48" fill="#7a4a2b" />
          <path
            d="M200 28 L268 132 H236 L316 232 H272 L366 310 H316 L396 386 Q200 418 4 386 L84 310 H34 L128 232 H84 L164 132 H132Z"
            fill="#2f8a62"
          />
          <path d="M132 140 q68 36 136 0 M92 240 q108 52 216 0 M52 318 q148 62 296 0" stroke="#f0b429" strokeWidth="4" fill="none" strokeDasharray="2 10" strokeLinecap="round" />
          <path d="M200 4 l9 20 22 3 -16 15 4 22 -19 -11 -19 11 4 -22 -16 -15 22 -3Z" fill="#f0b429" />
        </svg>
        {countries.map((c, i) => (
          <button
            key={c.id}
            onClick={() => show(i)}
            className={`bauble ${i === index ? 'is-on' : ''} ${seen.has(i) ? 'is-seen' : ''}`}
            style={{ left: `${SPOTS[i % SPOTS.length][0]}%`, top: `${SPOTS[i % SPOTS.length][1]}%` }}
            aria-label={`Fact about ${c.countryName}`}
            aria-pressed={i === index}
          >
            <Flag country={c} className="h-full w-full !rounded-full object-cover" />
          </button>
        ))}
      </div>

      <div>
        <div className="min-h-64" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.div
              key={country.id}
              initial={{ rotate: -9, opacity: 0, y: -16 }}
              animate={{ rotate: -2, opacity: 1, y: 0 }}
              exit={{ rotate: 5, opacity: 0, y: 12 }}
              transition={{ type: 'spring', stiffness: 260, damping: 18 }}
              className="gift-tag"
            >
              <span className="text-5xl" aria-hidden="true">{fact.art}</span>
              <p className="font-hand text-2xl text-[var(--red)]">From {country.countryName}</p>
              <p className="font-display text-2xl leading-snug">{fact.text}</p>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="mt-4 flex items-center gap-4">
          <button onClick={() => show(index - 1)} className="round-btn" aria-label="Previous fact">
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button onClick={() => show(index + 1)} className="round-btn" aria-label="Next fact">
            <ChevronRight className="h-6 w-6" />
          </button>
          <p className="text-[var(--cream)]">
            {left === 0 ? 'You opened every bauble!' : `${left} more ${left === 1 ? 'fact' : 'facts'} to find`}
          </p>
        </div>
      </div>
    </div>
  );
}
