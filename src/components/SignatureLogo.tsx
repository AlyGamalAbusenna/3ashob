import { motion } from 'motion/react';
import { QUENEU_LOGO_SRC } from '../data/portfolioData';
import type { Language } from '../types/portfolio';

interface SignatureLogoProps {
  lang: Language;
  variant?: 'nav' | 'hero';
  className?: string;
}

/**
 * Clean, regal Mohamed Ashoub calligraphic signature:
 * Pure Amiri display typography in crisp ivory-white & champagne gold
 * with a fine animated ink flourish underneath—no extraneous icons.
 */
export function SignatureLogo({
  lang,
  variant = 'nav',
  className = '',
}: SignatureLogoProps) {
  if (variant === 'hero') {
    return (
      <div className={`inline-flex flex-col ${className}`}>
        <span
          className={
            lang === 'ar'
              ? 'font-signature font-bold text-6xl sm:text-7xl lg:text-[5.4rem] leading-[1.12] tracking-normal text-[#FFFFFF] drop-shadow-[0_12px_36px_rgba(0,0,0,0.8)]'
              : 'font-signature font-bold text-5xl sm:text-6xl lg:text-7xl tracking-tight text-[#FFFFFF] drop-shadow-[0_12px_36px_rgba(0,0,0,0.8)]'
          }
        >
          {lang === 'ar' ? (
            <>
              محمد <span className="gold-shimmer-text">عشوب</span>
            </>
          ) : (
            <>
              Mohamed <span className="gold-shimmer-text">Ashoub</span>
            </>
          )}
        </span>

        {/* Delicate minimalist golden signature stroke */}
        <svg
          viewBox="0 0 320 20"
          fill="none"
          className="w-56 sm:w-72 lg:w-80 h-auto mt-2 overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="ashoub-ribbon-gold" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
              <stop offset="45%" stopColor="#F3DF9E" />
              <stop offset="80%" stopColor="#D4AF37" />
              <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
            </linearGradient>
          </defs>
          <motion.path
            d="M 4 11 C 56 18, 128 3, 202 10 C 246 14, 286 8, 316 10"
            stroke="url(#ashoub-ribbon-gold)"
            strokeWidth="2"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.12 }}
          />
        </svg>
      </div>
    );
  }

  // Clean Navbar Calligraphic Name (no box/icon next to name)
  return (
    <div className={`inline-flex flex-col leading-none ${className}`}>
      <span
        className={
          lang === 'ar'
            ? 'font-signature font-bold text-2xl sm:text-[1.7rem] text-[#FFFFFF] leading-none'
            : 'font-signature font-bold text-xl sm:text-2xl text-[#FFFFFF] tracking-tight leading-none'
        }
      >
        {lang === 'ar' ? (
          <>
            محمد <span className="text-[#D4AF37]">عشوب</span>
          </>
        ) : (
          <>
            Mohamed <span className="text-[#D4AF37]">Ashoub</span>
          </>
        )}
      </span>
      <span
        aria-hidden="true"
        className="mt-1 h-[1.5px] w-full bg-gradient-to-l from-[#D4AF37] via-[#F3DF9E]/70 to-transparent opacity-80"
      />
    </div>
  );
}

/**
 * Official QueNeu footer credit: transparent QueNeu logo mark on top
 * with "Powered by QueNeu" cleanly centered directly beneath it.
 */
export function QueNeuBadge({ className = '' }: { className?: string }) {
  return (
    <div
      dir="ltr"
      data-testid="queneu-badge"
      className={`inline-flex flex-col items-center gap-1.5 text-center ${className}`}
    >
      <img
        src={QUENEU_LOGO_SRC}
        alt="QueNeu"
        className="h-9 w-auto object-contain bg-transparent select-none drop-shadow-[0_4px_14px_rgba(212,175,55,0.22)]"
      />
      <span className="text-[11px] font-medium tracking-[0.08em] text-[#A4A096]">
        Powered by <span className="font-semibold text-[#F3DF9E]">QueNeu</span>
      </span>
    </div>
  );
}
