import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import { ArrowUpLeft, ArrowUpRight, PlayCircle } from 'lucide-react';
import { useRef } from 'react';
import { REAL_PORTRAITS, UI_COPY } from '../data/portfolioData';
import type { Language } from '../types/portfolio';
import { SignatureLogo } from './SignatureLogo';

interface HeroSectionProps {
  lang: Language;
  onOpenExtendedWorks: () => void;
  onNavigateMedia: () => void;
}

export function HeroSection({
  lang,
  onOpenExtendedWorks,
  onNavigateMedia,
}: HeroSectionProps) {
  const heroRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const portraitY = useSpring(useTransform(scrollYProgress, [0, 1], [0, 32]), {
    stiffness: 110,
    damping: 22,
  });

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-[88vh] flex items-center pt-28 pb-10 sm:pt-32 sm:pb-14 overflow-hidden scroll-mt-24"
    >
      {/* Subtle Luxury Champagne-Gold Studio Spotlights */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 w-[540px] h-[540px] rounded-full bg-[#D4AF37]/10 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 left-1/5 w-[420px] h-[420px] rounded-full bg-white/[0.04] blur-[130px]"
      />

      <div className="relative z-10 max-w-[1200px] mx-auto w-full px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Primary Editorial Identity Column */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="text-xs sm:text-[13px] font-bold tracking-[0.1em] text-[#D4AF37] mb-3.5"
            >
              {UI_COPY.hero.kicker[lang]}
            </motion.p>

            {/* Distinctive Mohamed Ashoub Artist Signature */}
            <h1 className="mb-5">
              <SignatureLogo lang={lang} variant="hero" />
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.12 }}
              className="text-base sm:text-[17px] leading-[1.9] text-[#E6E2D8] max-w-2xl mb-5"
            >
              {UI_COPY.hero.intro[lang]}
            </motion.p>

            {/* Crisp White & Gold Quote */}
            <motion.blockquote
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className={`border-[#D4AF37] text-sm sm:text-[15.5px] leading-relaxed text-[#F3DF9E] font-medium max-w-xl mb-8 ${
                lang === 'ar' ? 'border-r-2 pr-4' : 'border-l-2 pl-4'
              }`}
            >
              {UI_COPY.hero.quote[lang]}
            </motion.blockquote>

            {/* Refined Black, Gold & White CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.26 }}
              className="flex flex-wrap items-center gap-3.5 mb-9"
            >
              <button
                type="button"
                onClick={onOpenExtendedWorks}
                data-testid="hero-all-works-btn"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#F3DF9E] via-[#D4AF37] to-[#B58C26] text-[#060607] text-sm font-black shadow-[0_14px_34px_rgba(212,175,55,0.28)] hover:brightness-110 transition-all"
              >
                <span>{UI_COPY.hero.primaryCta[lang]}</span>
                {lang === 'ar' ? (
                  <ArrowUpLeft className="w-4 h-4 stroke-[2.5]" />
                ) : (
                  <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                )}
              </button>

              <button
                type="button"
                onClick={onNavigateMedia}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-white/20 bg-white/[0.04] hover:border-[#D4AF37] hover:bg-white/[0.08] text-[#FFFFFF] text-sm font-bold transition-all"
              >
                <PlayCircle className="w-4 h-4 text-[#D4AF37]" />
                <span>{UI_COPY.hero.secondaryCta[lang]}</span>
              </button>
            </motion.div>

            {/* Hairline 4-Stat Strip */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.34 }}
              className="w-full grid grid-cols-2 sm:grid-cols-4 gap-5 pt-6 border-t border-white/12"
            >
              {UI_COPY.hero.stats.map((stat) => (
                <div key={stat.label.en} className="flex flex-col">
                  <span
                    dir="ltr"
                    className={`text-2xl sm:text-3xl font-black text-[#FFFFFF] tracking-tight ${
                      lang === 'ar' ? 'text-right' : 'text-left'
                    }`}
                  >
                    {stat.value}
                  </span>
                  <span className="text-xs sm:text-[13px] text-[#A4A096] font-medium mt-0.5">
                    {stat.label[lang]}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Isolated Tuxedo Studio Portrait — High-Art Black & Gold Presentation */}
          <div className="lg:col-span-5 flex items-end justify-center relative">
            <motion.div
              style={{ y: portraitY }}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-[400px] aspect-[3/4] flex items-end justify-center"
            >
              {/* Soft Golden Halo Arch Behind Isolated Portrait */}
              <div
                aria-hidden="true"
                className="absolute inset-x-6 top-6 bottom-8 rounded-t-full bg-gradient-to-b from-[#D4AF37]/20 via-[#F3DF9E]/8 to-transparent blur-2xl"
              />

              {/* Delicate Gold Fine-Art Arch Frame */}
              <div
                aria-hidden="true"
                className="absolute inset-x-4 top-3 bottom-0 rounded-t-[200px] border-t border-x border-[#D4AF37]/30 pointer-events-none"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-7 top-6 bottom-0 rounded-t-[185px] border-t border-x border-white/10 pointer-events-none"
              />

              {/* Background-Removed Tuxedo Portrait Seamlessly Integrated Into Obsidian */}
              <div className="relative w-[92%] h-[96%] rounded-t-[190px] overflow-hidden bg-[#060607]">
                <img
                  src={REAL_PORTRAITS.heroCutout}
                  alt={lang === 'ar' ? 'الفنان محمد عشوب' : 'Mohamed Ashoub'}
                  className="w-full h-full object-cover object-top"
                />
                {/* Seamless dark fade into the obsidian canvas */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#060607] via-[#060607]/65 to-transparent pointer-events-none"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 shadow-[inset_0_0_40px_rgba(6,6,7,0.85)] rounded-t-[190px] pointer-events-none"
                />
              </div>

              {/* Subtle Gold Baseline Hairline */}
              <div
                aria-hidden="true"
                className="absolute bottom-0 inset-x-2 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/60 to-transparent"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
