import React, { useRef } from 'react';
import { motion } from 'framer-motion';

/** Gentle 3D tilt that follows the pointer. Uses CSS variables, so no re-renders. */
export function Tilt({
  children,
  className = '',
  max = 7,
}: {
  children: React.ReactNode;
  className?: string;
  max?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const move = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el || e.pointerType === 'touch') return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty('--rx', `${-y * max}deg`);
    el.style.setProperty('--ry', `${x * max}deg`);
    el.style.setProperty('--mx', `${(x + 0.5) * 100}%`);
    el.style.setProperty('--my', `${(y + 0.5) * 100}%`);
  };
  const leave = () => {
    ref.current?.style.setProperty('--rx', '0deg');
    ref.current?.style.setProperty('--ry', '0deg');
  };
  return (
    <div ref={ref} onPointerMove={move} onPointerLeave={leave} className={`tilt ${className}`}>
      {children}
    </div>
  );
}

export function Reveal({
  children,
  delay = 0,
  className = '',
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 36, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** Tiny twinkling stars for the corners of selected photos and panels. */
export function Twinkles({ count = 7 }: { count?: number }) {
  return (
    <span aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
      {Array.from({ length: count }, (_, i) => (
        <span
          key={i}
          className="twinkle absolute text-[#ffe3a3]"
          style={{
            left: `${(i * 41 + 4) % 94}%`,
            top: i % 2 ? `${(i * 7) % 16}%` : `${80 + ((i * 5) % 14)}%`,
            fontSize: 9 + (i % 3) * 5,
            animationDelay: `${(i % 5) * 0.6}s`,
          }}
        >
          {i % 3 === 0 ? '❄' : '✦'}
        </span>
      ))}
    </span>
  );
}

const BULBS = ['#ff5a5f', '#ffd166', '#5fd38d', '#9fd3ff'];

export function LightString({ className = '' }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`lights ${className}`}>
      {Array.from({ length: 36 }, (_, i) => (
        <span
          key={i}
          style={
            {
              '--bulb': BULBS[i % BULBS.length],
              animationDelay: `${(i % 4) * 0.5}s`,
              marginTop: i % 2 ? 7 : 2,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}

/** Sparkling velvet curtain swag used between major sections. */
export function CurtainSwag() {
  return (
    <div aria-hidden="true" className="curtain-swag">
      <div className="curtain-rail" />
      <div className="curtain-drapes">
        {Array.from({ length: 8 }, (_, i) => (
          <div key={i} className="curtain-drape">
            <span className="twinkle" style={{ animationDelay: `${(i % 4) * 0.7}s` }}>
              ✦
            </span>
          </div>
        ))}
      </div>
      <LightString className="absolute inset-x-0 top-1" />
    </div>
  );
}
