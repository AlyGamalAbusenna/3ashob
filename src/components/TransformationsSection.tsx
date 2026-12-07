import { AnimatePresence, motion } from 'motion/react';
import {
  ChevronDown,
  ChevronUp,
  Clock,
  Layers,
  MoveHorizontal,
  PlayCircle,
  Sparkles,
} from 'lucide-react';
import { useCallback, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { BEFORE_AFTER_SADAT, UI_COPY } from '../data/portfolioData';
import type { Language } from '../types/portfolio';
import { clampSliderPercent, computeSliderPercentFromClientX } from '../utils/portfolioLogic';

interface TransformationsSectionProps {
  lang: Language;
  onJumpToVideo: (videoId: string) => void;
}

/**
 * Interactive Before / After Draggable Center Comparison Slider
 * showcasing the user's real photos of Ahmed Zaki before makeup (1)
 * and transformed into President Anwar El-Sadat after makeup (2).
 */
export function TransformationsSection({
  lang,
  onJumpToVideo,
}: TransformationsSectionProps) {
  const [sliderPos, setSliderPos] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setSliderPos(computeSliderPercentFromClientX(clientX, rect.left, rect.width));
  }, []);

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    setIsDragging(true);
    updateFromClientX(event.clientX);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updateFromClientX(event.clientX);
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      setSliderPos((prev) => clampSliderPercent(prev - 5));
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      setSliderPos((prev) => clampSliderPercent(prev + 5));
    }
  };

  return (
    <section id="transformations" className="relative py-16 sm:py-22 scroll-mt-24">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Section Heading */}
        <div className="mb-10 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#D4AF37] mb-2">
              {UI_COPY.transformations.eyebrow[lang]}
            </p>
            <h2 className="text-3xl sm:text-5xl font-black text-[#FFFFFF] leading-tight mb-3">
              {UI_COPY.transformations.title[lang]}
            </h2>
            <p className="text-sm sm:text-base text-[#A4A096] leading-relaxed">
              {UI_COPY.transformations.subtitle[lang]}
            </p>
          </div>

          {/* Subtle Preset Controls */}
          <div className="inline-flex items-center gap-1.5 p-1 rounded-xl border border-white/10 bg-[#0E0E11] self-start lg:self-end">
            {[
              { value: 88, label: lang === 'ar' ? 'قبل' : 'Before' },
              { value: 50, label: '50%' },
              { value: 12, label: lang === 'ar' ? 'بعد' : 'After' },
            ].map((preset) => (
              <button
                key={preset.value}
                type="button"
                onClick={() => setSliderPos(preset.value)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  Math.abs(sliderPos - preset.value) < 6
                    ? 'bg-[#D4AF37] text-[#060607]'
                    : 'text-[#A4A096] hover:text-[#FFFFFF]'
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        {/* Main Gallery Stage: Interactive Slider + Craft Notes */}
        <div className="lux-glass-gold rounded-3xl p-5 sm:p-7 lg:p-8 shadow-[0_28px_80px_rgba(0,0,0,0.7)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Interactive Before/After Comparison Viewport */}
            <div className="lg:col-span-7">
              <div
                ref={containerRef}
                dir="ltr"
                role="slider"
                tabIndex={0}
                aria-label={BEFORE_AFTER_SADAT.dragHint[lang]}
                aria-valuemin={4}
                aria-valuemax={96}
                aria-valuenow={Math.round(sliderPos)}
                data-testid="before-after-slider"
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                onKeyDown={handleKeyDown}
                className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-[#D4AF37]/35 bg-[#060607] select-none touch-none cursor-ew-resize shadow-2xl focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
              >
                {/* Base Layer (Right Side): AFTER Makeup — President Anwar El-Sadat */}
                <img
                  src={BEFORE_AFTER_SADAT.afterImage}
                  alt={BEFORE_AFTER_SADAT.afterLabel[lang]}
                  draggable={false}
                  className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
                />

                {/* Top Clipped Layer (Left Side): BEFORE Makeup — Ahmed Zaki */}
                <div
                  className="absolute inset-0 overflow-hidden pointer-events-none"
                  style={{
                    clipPath: `inset(0 ${100 - sliderPos}% 0 0)`,
                  }}
                >
                  <img
                    src={BEFORE_AFTER_SADAT.beforeImage}
                    alt={BEFORE_AFTER_SADAT.beforeLabel[lang]}
                    draggable={false}
                    className="absolute inset-0 w-full h-full object-cover object-center"
                  />
                </div>

                {/* Subtle Top Corner Labels */}
                <span className="pointer-events-none absolute top-3.5 left-3.5 px-3 py-1 rounded-lg bg-black/75 backdrop-blur-md border border-white/15 text-[11px] sm:text-xs font-bold text-[#FFFFFF]">
                  {BEFORE_AFTER_SADAT.beforeLabel[lang]}
                </span>
                <span className="pointer-events-none absolute top-3.5 right-3.5 px-3 py-1 rounded-lg bg-black/80 backdrop-blur-md border border-[#D4AF37]/50 text-[11px] sm:text-xs font-bold text-[#F3DF9E]">
                  {BEFORE_AFTER_SADAT.afterLabel[lang]}
                </span>

                {/* Vertical Gold Divider Line & Tactile Center Handle */}
                <div
                  data-testid="before-after-handle"
                  className="pointer-events-none absolute top-0 bottom-0 -translate-x-1/2 flex items-center justify-center"
                  style={{ left: `${sliderPos}%` }}
                >
                  <div className="w-[2.5px] h-full bg-gradient-to-b from-[#FFFFFF] via-[#D4AF37] to-[#FFFFFF] shadow-[0_0_16px_rgba(212,175,55,0.85)]" />
                  <div className="absolute w-11 h-11 rounded-full bg-gradient-to-br from-[#F3DF9E] via-[#D4AF37] to-[#9F7C24] text-[#060607] border-2 border-[#FFFFFF] shadow-[0_0_26px_rgba(212,175,55,0.75)] flex items-center justify-center">
                    <MoveHorizontal className="w-5 h-5 stroke-[2.5]" />
                  </div>
                </div>

                {/* Subtle Bottom Drag Hint */}
                <div className="pointer-events-none absolute bottom-3 inset-x-0 flex justify-center">
                  <span className="px-3 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/12 text-[11px] font-semibold text-[#F7F5F0]/90">
                    {BEFORE_AFTER_SADAT.dragHint[lang]}
                  </span>
                </div>
              </div>
            </div>

            {/* Editorial Story & Expandable Technical Breakdown */}
            <div className="lg:col-span-5 flex flex-col">
              <div className="flex flex-wrap items-center gap-2.5 text-xs font-bold text-[#D4AF37] mb-2">
                <span>{BEFORE_AFTER_SADAT.actor[lang]}</span>
                <span className="text-white/25">•</span>
                <span className="text-[#F7F5F0]">{BEFORE_AFTER_SADAT.character[lang]}</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-black text-[#FFFFFF] mb-3">
                {BEFORE_AFTER_SADAT.filmTitle[lang]}{' '}
                <span className="text-[#D4AF37] font-bold">({BEFORE_AFTER_SADAT.year})</span>
              </h3>

              <p className="text-sm sm:text-[15px] leading-[1.85] text-[#D7D4CD] mb-5">
                {BEFORE_AFTER_SADAT.hook[lang]}
              </p>

              {/* Compact Craft Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
                <div className="rounded-2xl bg-[#070709]/85 border border-white/10 p-3.5">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#D4AF37] mb-1">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{UI_COPY.transformations.prepLabel[lang]}</span>
                  </div>
                  <p className="text-xs text-[#F7F5F0] leading-relaxed">
                    {BEFORE_AFTER_SADAT.prepDuration[lang]}
                  </p>
                </div>

                <div className="rounded-2xl bg-[#070709]/85 border border-white/10 p-3.5">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#D4AF37] mb-1">
                    <Layers className="w-3.5 h-3.5" />
                    <span>{UI_COPY.transformations.materialsLabel[lang]}</span>
                  </div>
                  <p className="text-xs text-[#F7F5F0] leading-relaxed">
                    {BEFORE_AFTER_SADAT.materialsUsed[lang]}
                  </p>
                </div>
              </div>

              {/* Expandable Technical Notes */}
              <button
                type="button"
                onClick={() => setDetailsOpen((prev) => !prev)}
                data-testid="toggle-transformation-details"
                aria-expanded={detailsOpen}
                className="w-full inline-flex items-center justify-between px-4 py-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-[#D4AF37]/50 text-xs sm:text-sm font-bold text-[#FFFFFF] transition-all mb-4"
              >
                <span className="inline-flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                  <span>
                    {detailsOpen
                      ? UI_COPY.transformations.hideChallenge[lang]
                      : UI_COPY.transformations.expandChallenge[lang]}
                  </span>
                </span>
                {detailsOpen ? (
                  <ChevronUp className="w-4 h-4 text-[#D4AF37]" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-[#D4AF37]" />
                )}
              </button>

              <AnimatePresence initial={false}>
                {detailsOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.28 }}
                    className="overflow-hidden mb-4"
                  >
                    <div className="rounded-2xl bg-[#070709]/90 border border-[#D4AF37]/25 p-4 space-y-3">
                      <p className="text-xs sm:text-sm leading-[1.85] text-[#ECEAE4]">
                        {BEFORE_AFTER_SADAT.challengeDetails[lang]}
                      </p>
                      <p className="text-xs leading-relaxed text-[#F3DF9E] pt-3 border-t border-white/10">
                        <strong className="font-bold">
                          {UI_COPY.transformations.btsLabel[lang]}:{' '}
                        </strong>
                        {BEFORE_AFTER_SADAT.btsFact[lang]}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Actions */}
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onJumpToVideo(BEFORE_AFTER_SADAT.relatedVideoId)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#F3DF9E] via-[#D4AF37] to-[#B58C26] text-[#060607] text-xs sm:text-sm font-bold shadow-[0_10px_26px_rgba(212,175,55,0.28)] hover:brightness-110 transition-all"
                >
                  <PlayCircle className="w-4 h-4" />
                  <span>{UI_COPY.transformations.watchInterviewBtn[lang]}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
