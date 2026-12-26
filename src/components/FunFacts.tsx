import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { FunFact } from '../data/story';

const COLORS = [
  'from-[#c8323a] to-[#8c1620]',
  'from-[#1f7a55] to-[#0e4a33]',
  'from-[#2f6fb0] to-[#183f70]',
  'from-[#8a4fb5] to-[#512a75]',
];

export interface FactCard extends FunFact {
  label?: string;
}

export function FunFacts({ facts }: { facts: FactCard[] }) {
  const [[index, dir], setState] = useState<[number, number]>([0, 1]);
  const reduced = useReducedMotion();
  const i = index % facts.length;
  const go = (step: number) => setState([(i + step + facts.length) % facts.length, step]);
  const left = facts.length - 1 - i;
  const fact = facts[i];

  return (
    <div
      className="select-none"
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') go(1);
        if (e.key === 'ArrowLeft') go(-1);
      }}
    >
      <div className="relative h-60 [perspective:1100px] sm:h-52">
        <AnimatePresence mode="wait" initial={false} custom={dir}>
          <motion.div
            key={i}
            custom={dir}
            initial={reduced ? { opacity: 0 } : { opacity: 0, rotateY: 80 * dir, scale: 0.92 }}
            animate={{ opacity: 1, rotateY: 0, scale: 1 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, rotateY: -80 * dir, scale: 0.92 }}
            transition={{ duration: 0.28 }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            onDragEnd={(_, info) => {
              if (Math.abs(info.offset.x) > 60) go(info.offset.x < 0 ? 1 : -1);
            }}
            className={`absolute inset-0 flex cursor-grab flex-col items-center justify-center gap-3 rounded-2xl border-4 border-dashed border-white/50 bg-gradient-to-br px-6 text-center shadow-2xl ${COLORS[i % COLORS.length]}`}
          >
            <span className="fact-art" aria-hidden="true">
              {fact.art}
            </span>
            {fact.label && (
              <span className="text-xs font-bold tracking-widest text-[#ffe3a3] uppercase">
                {fact.label}
              </span>
            )}
            <p
              aria-live="polite"
              className="max-w-md font-display text-lg leading-snug font-medium text-white sm:text-2xl"
            >
              {fact.text}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-4 flex items-center justify-between gap-3">
        <button onClick={() => go(-1)} className="round-btn" aria-label="Previous fact">
          <ChevronLeft className="h-6 w-6" />
        </button>
        <div className="text-center">
          <div className="flex flex-wrap justify-center gap-1.5">
            {facts.map((f, n) => (
              <button
                key={f.text}
                onClick={() => setState([n, n > i ? 1 : -1])}
                aria-label={`Fact ${n + 1}`}
                className={`h-3 rounded-full transition-all ${
                  n === i ? 'w-7 bg-[#c0262f]' : n < i ? 'w-3 bg-[#c0262f]/45' : 'w-3 bg-[#1b2a4a]/25'
                }`}
              />
            ))}
          </div>
          <p className="mt-1.5 text-sm ">
            {left === 0 ? 'You found them all! 🎉' : `${left} more ${left === 1 ? 'fact' : 'facts'} to go`}
          </p>
        </div>
        <button onClick={() => go(1)} className="round-btn" aria-label="Next fact">
          <ChevronRight className="h-6 w-6" />
        </button>
      </div>
    </div>
  );
}
