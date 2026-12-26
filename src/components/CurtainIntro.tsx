import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Volume2, VolumeX } from 'lucide-react';
import { LightString } from './Festive';

interface CurtainIntroProps {
  onOpen: () => void;
  isMusicPlaying: boolean;
  onToggleMusic: () => void;
  onStartMusic: () => void;
}

const SPARKLES = Array.from({ length: 28 }, (_, i) => ({
  id: i,
  left: `${(i * 37) % 98}%`,
  top: `${(i * 53) % 94}%`,
  delay: (i % 7) * 0.45,
  duration: 2.6 + (i % 5) * 0.7,
  size: i % 3 === 0 ? 6 : 4,
}));

export const CurtainIntro: React.FC<CurtainIntroProps> = ({
  onOpen,
  isMusicPlaying,
  onToggleMusic,
  onStartMusic,
}) => {
  const [isOpening, setIsOpening] = useState(false);
  const [isDone, setIsDone] = useState(false);

  const handleExplore = () => {
    if (isOpening) return;
    // Start music directly inside the user click gesture so browsers allow playback
    if (!isMusicPlaying) {
      onStartMusic();
    }
    setIsOpening(true);
    window.setTimeout(() => {
      onOpen();
    }, 350);
    window.setTimeout(() => {
      setIsDone(true);
    }, 1550);
  };

  if (isDone) return null;

  return (
    <AnimatePresence>
      <div
        onClick={handleExplore}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') handleExplore();
        }}
        className={`fixed inset-0 z-50 cursor-pointer overflow-hidden ${
          isOpening ? 'pointer-events-none' : ''
        }`}
        aria-label="Click anywhere on the curtain to unwrap Christmas Around the World"
      >
        {/* Left Velvet Curtain */}
        <motion.div
          initial={{ x: '0%' }}
          animate={{ x: isOpening ? '-102%' : '0%' }}
          transition={{ duration: 1.35, ease: [0.65, 0, 0.25, 1] }}
          className="absolute inset-y-0 left-0 w-1/2 border-r-2 border-[#F5C76B]/60 shadow-[20px_0_60px_rgba(0,0,0,0.75)]"
          style={{
            background:
              'repeating-linear-gradient(90deg, #4b0b10 0px, #6e1419 32px, #8f1d21 64px, #580d12 96px, #4b0b10 128px)',
          }}
        >
          {/* Subtle top velvet valance shadow */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-transparent to-black/60" />
          {/* Inner gold trim */}
          <div className="absolute inset-y-0 right-1 w-0.5 bg-gradient-to-b from-[#F5C76B]/20 via-[#F5C76B]/70 to-[#F5C76B]/20" />
        </motion.div>

        {/* Right Velvet Curtain */}
        <motion.div
          initial={{ x: '0%' }}
          animate={{ x: isOpening ? '102%' : '0%' }}
          transition={{ duration: 1.35, ease: [0.65, 0, 0.25, 1] }}
          className="absolute inset-y-0 right-0 w-1/2 border-l-2 border-[#F5C76B]/60 shadow-[-20px_0_60px_rgba(0,0,0,0.75)]"
          style={{
            background:
              'repeating-linear-gradient(90deg, #4b0b10 0px, #580d12 32px, #8f1d21 64px, #6e1419 96px, #4b0b10 128px)',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-transparent to-black/60" />
          <div className="absolute inset-y-0 left-1 w-0.5 bg-gradient-to-b from-[#F5C76B]/20 via-[#F5C76B]/70 to-[#F5C76B]/20" />
        </motion.div>

        {!isOpening && <LightString className="pointer-events-none absolute inset-x-0 top-3" />}

        {/* Festive Gold Sparkles Shimmering on the Curtain */}
        {!isOpening && (
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            {SPARKLES.map((s) => (
              <motion.span
                key={s.id}
                initial={{ opacity: 0.15, scale: 0.6 }}
                animate={{
                  opacity: [0.15, 0.95, 0.15],
                  scale: [0.6, 1.25, 0.6],
                }}
                transition={{
                  duration: s.duration,
                  delay: s.delay,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                style={{
                  left: s.left,
                  top: s.top,
                  width: s.size,
                  height: s.size,
                }}
                className="absolute rounded-full bg-[#F5C76B] shadow-[0_0_12px_rgba(245,199,107,0.9)]"
              />
            ))}
          </div>
        )}

        {/* Centered Title & Explore Trigger */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{
            opacity: isOpening ? 0 : 1,
            scale: isOpening ? 1.06 : 1,
          }}
          transition={{ duration: isOpening ? 0.45 : 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#F5C76B]/45 bg-[#2A0609]/70 px-4 py-1.5 text-[11px] tracking-[0.26em] text-[#F5C76B] uppercase backdrop-blur-sm">
            <Sparkles className="h-3 w-3" />
            <span>A Magical Holiday Journey</span>
          </div>

          <h1 className="max-w-3xl font-display text-5xl font-medium tracking-tight text-[#F8F6F0] drop-shadow-[0_4px_24px_rgba(0,0,0,0.7)] sm:text-6xl lg:text-7xl">
            Christmas Around the World
          </h1>

          <p className="mt-4 max-w-md text-sm leading-relaxed text-[#F8F6F0]/80 sm:text-base">
            Part the curtains to follow Santa across a glowing 3D Earth and uncover festive
            traditions from every corner of the globe.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleExplore();
              }}
              className="group inline-flex items-center gap-2.5 rounded-full border border-[#F5C76B]/70 bg-[#F8F6F0] px-8 py-3.5 text-xs font-semibold tracking-[0.2em] text-[#6B1116] uppercase shadow-[0_8px_30px_rgba(245,199,107,0.3)] transition-all hover:scale-105 hover:bg-[#F5C76B] hover:text-[#2A0609]"
            >
              <Sparkles className="h-4 w-4 transition-transform group-hover:rotate-12" />
              <span>Let&apos;s Explore</span>
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                onToggleMusic();
              }}
              className={`inline-flex items-center gap-2 rounded-full border px-5 py-3.5 text-xs font-medium tracking-[0.16em] uppercase backdrop-blur-sm transition-colors ${
                isMusicPlaying
                  ? 'border-[#F5C76B] bg-[#B83232]/85 text-[#F8F6F0]'
                  : 'border-[#F8F6F0]/35 bg-[#2A0609]/60 text-[#F8F6F0]/90 hover:border-[#F5C76B]/70 hover:text-[#F5C76B]'
              }`}
              aria-label={isMusicPlaying ? 'Mute Christmas music' : 'Play Christmas music'}
            >
              {isMusicPlaying ? (
                <Volume2 className="h-4 w-4 text-[#F5C76B]" />
              ) : (
                <VolumeX className="h-4 w-4" />
              )}
              <span>{isMusicPlaying ? 'Music On' : 'Play Music'}</span>
            </button>
          </div>

          <p className="mt-5 text-[11px] tracking-[0.2em] text-[#F5C76B]/80 uppercase">
            Click anywhere on the curtain to unwrap &amp; begin
          </p>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
