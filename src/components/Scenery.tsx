/** Hand-drawn scenery and small surprises. */
import { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

function Pine({ x, y, s, fill = '#17553f' }: { x: number; y: number; s: number; fill?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-4" y="-6" width="8" height="14" fill="#7a4a2b" />
      <path d="M0 -86 L22 -52 H12 L32 -26 H19 L40 0 H-40 L-19 -26 H-32 L-12 -52 H-22Z" fill={fill} />
      <path d="M0 -86 L11 -69 Q4 -73 0 -67 Q-5 -74 -11 -69Z" fill="#fff" />
    </g>
  );
}

function Cabin({ x, y, wall }: { x: number; y: number; wall: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="-30" y="-34" width="60" height="34" fill={wall} />
      <path d="M-40 -32 L0 -66 L40 -32Z" fill="#fff" />
      <rect x="16" y="-64" width="9" height="20" fill="#8c2f2a" />
      <rect x="-21" y="-25" width="14" height="14" fill="#ffd66b" />
      <rect x="7" y="-22" width="13" height="22" fill="#5a3420" />
    </g>
  );
}

/** Snowy village along the bottom of the sky; the back hill drifts as you scroll. */
export function Village() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const drift = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [-14, 30]);
  return (
    <div ref={ref} aria-hidden="true" className="village">
      <motion.svg style={{ y: drift }} viewBox="0 0 1440 220" preserveAspectRatio="xMidYMax slice">
        <path d="M0 130 C200 60 420 80 620 135 S1050 70 1440 110 V220 H0Z" fill="#e4f3fc" />
        {[60, 105, 540, 1180, 1225, 1390].map((x, i) => (
          <Pine key={x} x={x} y={118 + (i % 3) * 9} s={0.55} fill="#3d7f6b" />
        ))}
      </motion.svg>
      <svg viewBox="0 0 1440 220" preserveAspectRatio="xMidYMax slice">
        <path d="M0 165 C240 120 430 190 720 178 S1180 130 1440 170 V220 H0Z" fill="#fff6e3" />
        <Cabin x={190} y={170} wall="#c0262f" />
        <Cabin x={272} y={178} wall="#2d6e8e" />
        <Cabin x={1270} y={168} wall="#c0262f" />
        <Pine x={130} y={172} s={0.95} />
        <Pine x={330} y={184} s={0.7} />
        <Pine x={1200} y={170} s={0.75} />
        <Pine x={1345} y={176} s={1.05} />
      </svg>
    </div>
  );
}

const ORNAMENTS = [
  { left: '43%', length: 30, size: 30, color: '#c0262f' },
  { left: '48%', length: 62, size: 22, color: '#f0b429' },
  { left: '91%', length: 46, size: 34, color: '#17553f' },
];

export function HangingOrnaments() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-16 z-20 hidden md:block">
      {ORNAMENTS.map((o) => (
        <div key={o.left} className="ornament" style={{ left: o.left }}>
          <i style={{ height: o.length }} />
          <b style={{ width: o.size, height: o.size, background: o.color }} />
        </div>
      ))}
    </div>
  );
}

/** Santa's sleigh crosses this strip as the page scrolls past it. */
export function Flyover() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const x = useTransform(scrollYProgress, [0.1, 0.9], reduced ? ['35vw', '35vw'] : ['-30vw', '100vw']);
  const y = useTransform(scrollYProgress, [0.1, 0.5, 0.9], reduced ? [0, 0, 0] : [26, -8, 14]);
  return (
    <div ref={ref} aria-hidden="true" className="relative h-32 overflow-hidden">
      <motion.svg style={{ x, y }} viewBox="0 0 320 90" className="absolute top-6 w-64 sm:w-80">
        <path d="M118 52 Q170 68 222 50" stroke="#7a4a2b" strokeWidth="2" fill="none" />
        <path d="M38 34 q4 28 34 28 h34 q16 -2 14 -20 q-10 8 -26 6 q-18 -2 -20 -22Z" fill="#c0262f" />
        <path d="M34 70 h82 q14 0 14 -12" stroke="#f0b429" strokeWidth="5" fill="none" strokeLinecap="round" />
        <circle cx="62" cy="34" r="17" fill="#17553f" />
        <circle cx="92" cy="32" r="11" fill="#c0262f" />
        <circle cx="94" cy="20" r="8" fill="#f2c7a5" />
        <path d="M84 17 q10 -18 22 -3 l-6 6 q-6 -7 -16 -3Z" fill="#c0262f" />
        <circle cx="107" cy="21" r="4" fill="#fff" />
        <path d="M88 24 q7 12 14 0Z" fill="#fff" />
        {[200, 262].map((rx) => (
          <g key={rx} transform={`translate(${rx} 44)`} fill="#8a5a34">
            <ellipse cx="0" cy="4" rx="21" ry="10" />
            <circle cx="22" cy="-8" r="8" />
            <path d="M-13 10 l-9 17 M-4 12 l-2 17 M8 12 l9 16 M16 9 l14 11" stroke="#8a5a34" strokeWidth="4" strokeLinecap="round" />
            <path d="M20 -15 l-4 -15 m2 8 l-8 -4 M25 -15 l8 -13 m-4 7 l9 -1" stroke="#7a4a2b" strokeWidth="2.5" fill="none" />
          </g>
        ))}
        <circle cx="292" cy="37" r="3.5" fill="#ff3b3b" />
      </motion.svg>
    </div>
  );
}

const PRESENTS = [
  { greeting: 'Frohe Weihnachten!', from: 'Germany', box: '#17553f', ribbon: '#f0b429' },
  { greeting: 'Feliz Navidad!', from: 'Mexico', box: '#f0b429', ribbon: '#c0262f' },
  { greeting: 'God Jul!', from: 'Sweden', box: '#2d6e8e', ribbon: '#fff6e3' },
];

/** Three presents to open, each holding a greeting. */
export function Presents() {
  const [open, setOpen] = useState<Set<number>>(new Set());
  return (
    <div className="flex flex-wrap items-end justify-center gap-10">
      {PRESENTS.map((p, i) => (
        <button
          key={p.from}
          className={`present ${open.has(i) ? 'is-open' : ''}`}
          style={{ '--box': p.box, '--ribbon': p.ribbon } as React.CSSProperties}
          aria-label={open.has(i) ? `${p.greeting} from ${p.from}` : `Open present ${i + 1}`}
          onClick={() =>
            setOpen((s) => {
              const next = new Set(s);
              if (!next.delete(i)) next.add(i);
              return next;
            })
          }
        >
          <span className="present-note">
            {p.greeting}
            <small>from {p.from}</small>
          </span>
          <span className="present-lid" />
          <span className="present-box" />
        </button>
      ))}
    </div>
  );
}
