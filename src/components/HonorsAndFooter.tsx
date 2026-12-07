import { ArrowUp, Award } from 'lucide-react';
import { useState } from 'react';
import { HONORS_LIST, UI_COPY } from '../data/portfolioData';
import type { Language } from '../types/portfolio';
import { QueNeuBadge, SignatureLogo } from './SignatureLogo';

interface HonorsSectionProps {
  lang: Language;
}

/**
 * Accessible 3D Flip Cards for all documented Honors & Awards:
 * - Front: Real tribute photo of Mohamed Ashoub + year + Award Name ONLY (no walls of text, no hover/click hint note).
 * - Back: Smooth 3D rotateY(180deg) on hover, click/tap, or keyboard Enter/Space revealing full details.
 */
export function HonorsSection({ lang }: HonorsSectionProps) {
  const [flippedIds, setFlippedIds] = useState<string[]>([]);

  const toggleFlip = (id: string) => {
    setFlippedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section id="honors" className="relative py-16 sm:py-22 scroll-mt-24">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="mb-10 max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#D4AF37] mb-2">
            {UI_COPY.honors.eyebrow[lang]}
          </p>
          <h2 className="text-3xl sm:text-5xl font-bold text-[#FFFFFF] leading-tight mb-3">
            {UI_COPY.honors.title[lang]}
          </h2>
          <p className="text-sm sm:text-base text-[#A4A096] leading-relaxed">
            {UI_COPY.honors.subtitle[lang]}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {HONORS_LIST.map((honor) => {
            const isFlipped = flippedIds.includes(honor.id);

            return (
              <button
                key={honor.id}
                type="button"
                onClick={() => toggleFlip(honor.id)}
                aria-pressed={isFlipped}
                aria-label={`${honor.title[lang]} (${honor.year})`}
                data-testid={`honor-flip-card-${honor.id}`}
                className={`honor-flip-scene group block w-full h-[340px] sm:h-[360px] text-start rounded-3xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                  isFlipped ? 'is-flipped' : ''
                }`}
              >
                <div className="honor-flip-card">
                  {/* FRONT FACE: Real Tribute Photo + Year + Award Name ONLY */}
                  <div className="honor-flip-face rounded-3xl overflow-hidden border border-white/12 group-hover:border-[#D4AF37]/55 bg-[#0B0B0D] shadow-[0_20px_50px_rgba(0,0,0,0.65)] transition-colors">
                    <img
                      src={honor.image}
                      alt={honor.title[lang]}
                      className={`w-full h-full object-cover ${honor.imagePosition ?? 'object-top'} transition-transform duration-700 group-hover:scale-105`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#060607] via-[#060607]/45 to-transparent" />

                    <span className="absolute top-4 right-4 px-3 py-1 rounded-lg bg-black/75 backdrop-blur-md border border-[#D4AF37]/40 text-xs font-bold text-[#F3DF9E] tabular-nums">
                      {honor.year}
                    </span>

                    <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6">
                      <h3 className="text-lg sm:text-xl font-bold text-[#FFFFFF] leading-snug">
                        {honor.title[lang]}
                      </h3>
                    </div>
                  </div>

                  {/* BACK FACE: Full Award Details & Citation */}
                  <div className="honor-flip-face honor-flip-back rounded-3xl lux-glass-gold p-6 sm:p-7 flex flex-col justify-between shadow-[0_24px_60px_rgba(0,0,0,0.75)]">
                    <div>
                      <div className="flex items-center justify-between mb-5">
                        <span className="w-10 h-10 rounded-xl bg-[#D4AF37]/14 border border-[#D4AF37]/40 flex items-center justify-center text-[#F3DF9E]">
                          <Award className="w-5 h-5" />
                        </span>
                        <span className="text-2xl font-bold text-[#D4AF37]/80 tabular-nums">
                          {honor.year}
                        </span>
                      </div>

                      <h3 className="text-lg sm:text-xl font-bold text-[#FFFFFF] leading-snug mb-2">
                        {honor.title[lang]}
                      </h3>

                      <p className="text-xs font-semibold text-[#D4AF37] mb-4">
                        {honor.institution[lang]}
                      </p>

                      <p className="text-sm text-[#E5E2DA] leading-[1.85]">
                        {honor.citation[lang]}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#D4AF37]/20 flex items-center justify-between">
                      <span className="font-signature text-lg text-[#F3DF9E]">
                        {lang === 'ar' ? 'محمد عشوب' : 'Mohamed Ashoub'}
                      </span>
                      <span className="w-8 h-[1.5px] bg-[#D4AF37]/60" aria-hidden="true" />
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function SiteFooter({
  lang,
  onScrollTop,
}: {
  lang: Language;
  onScrollTop: () => void;
}) {
  return (
    <footer className="border-t border-[#D4AF37]/20 bg-[#050506]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-10 flex flex-col gap-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex flex-col gap-2.5">
            <SignatureLogo lang={lang} variant="nav" />
            <p className="text-xs text-[#A4A096] max-w-md leading-relaxed">
              {UI_COPY.honors.archiveCredit[lang]}
            </p>
          </div>

          <button
            type="button"
            onClick={onScrollTop}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-white/12 hover:border-[#D4AF37]/60 text-xs font-semibold text-[#D7D4CD] hover:text-[#FFFFFF] transition-colors"
          >
            <ArrowUp className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>{UI_COPY.honors.backToTop[lang]}</span>
          </button>
        </div>

        <div className="pt-5 border-t border-white/8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-xs text-[#7E7A71]">
            © {new Date().getFullYear()}{' '}
            {lang === 'ar'
              ? 'محمد عشوب — رائد فن الماكياج السينمائي والخدع البصرية.'
              : 'Mohamed Ashoub — Pioneer of Cinematic Makeup & Prosthetics.'}
          </p>
          <QueNeuBadge />
        </div>
      </div>
    </footer>
  );
}
