import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import { useRef } from 'react';
import type { Language } from '../types/portfolio';

/**
 * Refined, ultra-clean gold-line Clapperboard (no clunky text labels).
 * Top slate gently opens & closes in harmony with scroll motion.
 */
export function MinimalClapperIcon({
  size = 28,
  progress,
}: {
  size?: number;
  progress: ReturnType<typeof useScroll>['scrollYProgress'];
}) {
  const clapAngle = useTransform(
    progress,
    [0, 0.16, 0.3, 0.46, 0.62, 0.78, 0.92, 1],
    [-22, -2, -20, -2, -18, -3, -20, -2]
  );
  const smoothAngle = useSpring(clapAngle, { stiffness: 150, damping: 22 });

  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <motion.g
        style={{
          rotate: smoothAngle,
          originX: '8px',
          originY: '20px',
        }}
      >
        <rect
          x="8"
          y="12"
          width="32"
          height="7"
          rx="1.8"
          stroke="#D4AF37"
          strokeWidth="1.5"
          fill="#0B0B0D"
        />
        <path d="M15 12L12 19M23 12L20 19M31 12L28 19" stroke="#F3DF9E" strokeWidth="1.5" />
      </motion.g>
      <rect
        x="8"
        y="20"
        width="32"
        height="19"
        rx="2.5"
        stroke="#FFFFFF"
        strokeOpacity="0.65"
        strokeWidth="1.5"
        fill="#0B0B0D"
      />
      <circle cx="10.5" cy="20" r="1.8" fill="#D4AF37" />
      <line x1="13" y1="27" x2="35" y2="27" stroke="#D4AF37" strokeOpacity="0.45" strokeWidth="1.2" />
      <line x1="13" y1="33" x2="26" y2="33" stroke="#FFFFFF" strokeOpacity="0.3" strokeWidth="1.2" />
    </svg>
  );
}

/**
 * Refined, whisper-delicate Makeup Brush gliding smoothly with subtle golden shimmer dots.
 */
export function MinimalBrushIcon({
  size = 28,
  progress,
}: {
  size?: number;
  progress: ReturnType<typeof useScroll>['scrollYProgress'];
}) {
  const sweepRotate = useTransform(progress, [0, 0.33, 0.66, 1], [-16, 18, -12, 16]);
  const smoothRotate = useSpring(sweepRotate, { stiffness: 110, damping: 20 });
  const shimmerOpacity = useTransform(progress, [0, 0.25, 0.5, 0.75, 1], [0.35, 1, 0.45, 1, 0.5]);

  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      style={{ rotate: smoothRotate }}
      aria-hidden="true"
    >
      <motion.g style={{ opacity: shimmerOpacity }}>
        <circle cx="37" cy="10" r="1.5" fill="#F3DF9E" />
        <circle cx="41" cy="16" r="1" fill="#FFFFFF" />
      </motion.g>
      <path
        d="M9 39.5C8.2 38.7 8.6 36.8 10.2 35.2L23 22.4L26 25.4L13.2 38.2C11.6 39.8 9.8 40.3 9 39.5Z"
        stroke="#FFFFFF"
        strokeOpacity="0.72"
        strokeWidth="1.4"
        fill="#0B0B0D"
      />
      <path d="M22.5 21.9L26.6 17.8L30.4 21.6L26.3 25.7L22.5 21.9Z" fill="#D4AF37" />
      <path
        d="M26.8 17.6C28.8 13.8 32.5 10.8 37.2 10.6C37.5 15.2 34.7 19.4 30.6 21.4L26.8 17.6Z"
        fill="#F3DF9E"
        fillOpacity="0.88"
        stroke="#FFFFFF"
        strokeOpacity="0.6"
        strokeWidth="1.2"
      />
    </motion.svg>
  );
}

/**
 * Minimalist Cinema Film Reel turning gently as the user scrolls.
 */
export function MinimalFilmReelIcon({
  size = 26,
  progress,
}: {
  size?: number;
  progress: ReturnType<typeof useScroll>['scrollYProgress'];
}) {
  const spin = useTransform(progress, [0, 1], [0, 420]);
  const smoothSpin = useSpring(spin, { stiffness: 90, damping: 24 });

  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      style={{ rotate: smoothSpin }}
      aria-hidden="true"
    >
      <circle cx="24" cy="24" r="17" stroke="#D4AF37" strokeOpacity="0.85" strokeWidth="1.5" />
      <circle cx="24" cy="24" r="3.6" fill="#F3DF9E" />
      <circle cx="24" cy="13.5" r="3" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="1.3" />
      <circle cx="24" cy="34.5" r="3" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="1.3" />
      <circle cx="13.5" cy="24" r="3" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="1.3" />
      <circle cx="34.5" cy="24" r="3" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="1.3" />
    </motion.svg>
  );
}

/**
 * Whisper-subtle floating side scroll line with pure minimalist gold-line cinema icons
 * (ZERO text descriptions, ZERO bulky pill frames).
 */
export function FloatingScrollCinemaRail({ lang }: { lang: Language }) {
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  return (
    <aside
      data-testid="scroll-cinema-rail"
      aria-hidden="true"
      className={`fixed top-1/2 -translate-y-1/2 z-30 hidden xl:flex flex-col items-center gap-3.5 py-2 opacity-75 hover:opacity-100 transition-opacity ${
        lang === 'ar' ? 'left-4' : 'right-4'
      }`}
    >
      <MinimalClapperIcon size={24} progress={scrollYProgress} />

      <div className="relative h-28 w-[1.5px] rounded-full bg-white/12 overflow-hidden">
        <motion.div
          style={{ scaleY, originY: 0 }}
          className="absolute inset-0 bg-gradient-to-b from-[#FFFFFF] via-[#F3DF9E] to-[#D4AF37]"
        />
      </div>

      <MinimalBrushIcon size={24} progress={scrollYProgress} />

      <div className="h-3 w-px bg-[#D4AF37]/30" />

      <MinimalFilmReelIcon size={22} progress={scrollYProgress} />
    </aside>
  );
}

/**
 * Tasteful, airy fine-art section transition line with a single gliding golden cinema motif—
 * NO text labels, NO pill borders. Pure visual elegance.
 */
export function SubtleSectionFlourish({
  variant,
}: {
  variant: 'clapper' | 'brush' | 'reel';
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const glideX = useSpring(useTransform(scrollYProgress, [0, 1], [-46, 46]), {
    stiffness: 95,
    damping: 22,
  });
  const glowOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.25, 0.95, 0.25]);

  return (
    <div
      ref={ref}
      data-testid={`cinema-flourish-${variant}`}
      aria-hidden="true"
      className="relative max-w-[1160px] mx-auto px-6 py-4 flex items-center justify-center overflow-hidden select-none"
    >
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#D4AF37]/25 to-transparent" />
      <motion.div
        style={{ x: glideX, opacity: glowOpacity }}
        className="mx-3 flex items-center justify-center"
      >
        {variant === 'clapper' && <MinimalClapperIcon size={26} progress={scrollYProgress} />}
        {variant === 'brush' && <MinimalBrushIcon size={26} progress={scrollYProgress} />}
        {variant === 'reel' && <MinimalFilmReelIcon size={24} progress={scrollYProgress} />}
      </motion.div>
      <div className="h-px flex-1 bg-gradient-to-l from-transparent via-[#D4AF37]/25 to-transparent" />
    </div>
  );
}
