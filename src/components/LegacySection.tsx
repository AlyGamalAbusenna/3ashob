import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown, Sparkles } from 'lucide-react';
import {
  LEGACY_MILESTONES,
  REAL_PORTRAITS,
  UI_COPY,
} from '../data/portfolioData';
import type { Language } from '../types/portfolio';

interface LegacySectionProps {
  lang: Language;
  expandedIds: string[];
  onToggleExpand: (id: string) => void;
}

export function LegacySection({
  lang,
  expandedIds,
  onToggleExpand,
}: LegacySectionProps) {
  return (
    <section id="legacy" className="relative py-16 sm:py-22 scroll-mt-24">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Section Heading */}
        <div className="mb-10 max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#D4AF37] mb-2">
            {UI_COPY.legacy.eyebrow[lang]}
          </p>
          <h2 className="text-3xl sm:text-5xl font-bold text-[#FFFFFF] leading-tight">
            {UI_COPY.legacy.title[lang]}
          </h2>
        </div>

        {/* Biography Glass Card + Real Archival Photos */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch mb-14">
          <div className="lg:col-span-7 lux-glass-gold rounded-3xl p-6 sm:p-9 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <p className="text-base sm:text-[17px] leading-[1.95] text-[#F7F5F0]">
                {UI_COPY.legacy.bioParagraph1[lang]}
              </p>
              <p className="text-sm sm:text-[15.5px] leading-[1.9] text-[#B9B5AC]">
                {UI_COPY.legacy.bioParagraph2[lang]}
              </p>
            </div>

            <div className="rounded-2xl bg-[#070709]/90 border border-[#D4AF37]/25 p-5">
              <p className="font-signature text-lg sm:text-xl leading-relaxed text-[#F3DF9E]">
                {UI_COPY.hero.quote[lang]}
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5">
            <div className="relative rounded-3xl overflow-hidden border border-white/12 bg-[#0B0B0D] aspect-[16/10]">
              <img
                src={REAL_PORTRAITS.bio}
                alt={lang === 'ar' ? 'محمد عشوب في لقاء تليفزيوني' : 'Mohamed Ashoub in a televised interview'}
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#060607]/90 via-transparent to-transparent" />
              <div className="absolute bottom-3.5 inset-x-4 flex items-center justify-between">
                <span className="text-xs font-semibold text-[#FFFFFF]">
                  {lang === 'ar' ? 'محمد عبدالعزيز عشوب' : 'Mohamed Abdelaziz Ashoub'}
                </span>
                <span className="text-[11px] font-semibold text-[#D4AF37]">
                  {lang === 'ar' ? 'لقاء مصوّر' : 'Televised Portrait'}
                </span>
              </div>
            </div>

            <div className="relative rounded-3xl overflow-hidden border border-white/12 bg-[#0B0B0D] aspect-[16/9]">
              <img
                src={REAL_PORTRAITS.archiveBts}
                alt={lang === 'ar' ? 'صورة أرشيفية من كواليس السينما المصرية' : 'Archival Egyptian cinema BTS snapshot'}
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#060607]/90 via-transparent to-transparent" />
              <div className="absolute bottom-3.5 inset-x-4">
                <span className="text-xs font-medium text-[#E7E4DC]">
                  {lang === 'ar'
                    ? 'لقطة أرشيفية من كواليس السينما المصرية'
                    : 'Archival snapshot from Egyptian cinema behind the scenes'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* =============================================================
            ANIMATED GOLDEN CINEMA MILESTONES TIMELINE (CONCISE + EXTEND)
           ============================================================= */}
        <div className="relative" data-testid="milestones-timeline">
          {/* Animated Flowing Golden Timeline Rail (Desktop) */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-6 inset-x-12 h-[2px] bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent overflow-hidden"
          >
            <motion.div
              className="h-full w-1/3 bg-gradient-to-r from-transparent via-[#F3DF9E] to-transparent"
              animate={{ x: ['-100%', '400%'] }}
              transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
            {LEGACY_MILESTONES.map((milestone, idx) => {
              const isExpanded = expandedIds.includes(milestone.id);

              return (
                <motion.div
                  key={milestone.id}
                  initial={{ opacity: 0, y: 26 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.12,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="flex flex-col items-stretch"
                >
                  {/* Animated Chapter Node Beacon */}
                  <div className="flex items-center gap-3 mb-4 px-1">
                    <motion.div
                      animate={
                        isExpanded
                          ? { scale: [1, 1.12, 1], boxShadow: '0 0 24px rgba(212,175,55,0.65)' }
                          : { scale: 1 }
                      }
                      transition={{ duration: 0.45 }}
                      className={`relative z-10 w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-sm tabular-nums transition-colors border ${
                        isExpanded
                          ? 'bg-gradient-to-br from-[#F3DF9E] via-[#D4AF37] to-[#9F7C24] text-[#060607] border-[#F3DF9E]'
                          : 'bg-[#0C0C0F] text-[#F3DF9E] border-[#D4AF37]/40 shadow-[0_0_20px_rgba(212,175,55,0.14)]'
                      }`}
                    >
                      {milestone.index}
                    </motion.div>

                    <div className="flex flex-col">
                      <span className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#D4AF37] tabular-nums">
                        {milestone.era[lang]}
                      </span>
                      <span className="h-[1px] w-16 bg-gradient-to-l from-[#D4AF37]/60 to-transparent mt-1" />
                    </div>
                  </div>

                  {/* Interactive Kinetic Milestone Card — Concise Teaser by Default */}
                  <motion.article
                    layout
                    whileHover={{ y: -5 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 26 }}
                    className={`group relative overflow-hidden rounded-3xl p-6 flex flex-col transition-all duration-300 ${
                      isExpanded
                        ? 'lux-glass-gold border-[#D4AF37]/60 shadow-[0_24px_60px_rgba(212,175,55,0.12)]'
                        : 'lux-glass hover:border-[#D4AF37]/45 shadow-[0_18px_46px_rgba(0,0,0,0.55)]'
                    }`}
                  >
                    {/* Subtle Hover Spotlight Glow */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-20 -right-20 w-44 h-44 rounded-full bg-[#D4AF37]/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    />

                    {/* Title + Ultra-Concise 1-Line Teaser ONLY */}
                    <h3 className="text-xl font-bold text-[#FFFFFF] leading-snug mb-2.5 group-hover:text-[#F3DF9E] transition-colors">
                      {milestone.title[lang]}
                    </h3>

                    <p className="text-sm leading-relaxed text-[#C9C5BC] mb-5">
                      {milestone.shortHook[lang]}
                    </p>

                    {/* Smooth Spring Expandable Full Details */}
                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          key="expanded-body"
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="pt-4 mb-5 border-t border-[#D4AF37]/20 space-y-4">
                            <ul className="space-y-2 text-xs sm:text-sm leading-relaxed text-[#E7E4DC]">
                              {milestone.summaryPoints[lang].map((point) => (
                                <li key={point} className="flex items-start gap-2.5">
                                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#D4AF37] shrink-0" />
                                  <span>{point}</span>
                                </li>
                              ))}
                            </ul>

                            <p className="text-xs sm:text-sm leading-[1.85] text-[#C9C5BC] bg-[#070709]/80 rounded-2xl p-3.5 border border-white/8">
                              {milestone.expandedStory[lang]}
                            </p>

                            <div>
                              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#D4AF37] mb-2 inline-flex items-center gap-1.5">
                                <Sparkles className="w-3.5 h-3.5" />
                                <span>{UI_COPY.legacy.techniquesLabel[lang]}</span>
                              </p>
                              <div className="flex flex-wrap gap-1.5">
                                {milestone.techniques[lang].map((tech) => (
                                  <span
                                    key={tech}
                                    className="text-[11.5px] font-medium px-2.5 py-1 rounded-lg bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#F3DF9E]"
                                  >
                                    {tech}
                                  </span>
                                ))}
                              </div>
                            </div>

                            <p className="text-[11.5px] text-[#9A968D] leading-relaxed">
                              {milestone.archiveNote[lang]}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Sleek Animated Expand / Collapse Trigger */}
                    <button
                      type="button"
                      onClick={() => onToggleExpand(milestone.id)}
                      data-testid={`milestone-toggle-${milestone.id}`}
                      aria-expanded={isExpanded}
                      className={`mt-auto inline-flex items-center justify-between w-full px-4 py-2.5 rounded-xl border text-xs font-semibold transition-all ${
                        isExpanded
                          ? 'bg-[#D4AF37] text-[#060607] border-[#D4AF37]'
                          : 'bg-white/[0.04] hover:bg-[#D4AF37]/14 border-white/10 hover:border-[#D4AF37]/50 text-[#FFFFFF]'
                      }`}
                    >
                      <span>
                        {isExpanded
                          ? UI_COPY.legacy.collapseBtn[lang]
                          : UI_COPY.legacy.expandBtn[lang]}
                      </span>
                      <motion.span
                        animate={{ rotate: isExpanded ? 180 : 0 }}
                        transition={{ duration: 0.28 }}
                        className="flex items-center justify-center"
                      >
                        <ChevronDown
                          className={`w-4 h-4 ${isExpanded ? 'text-[#060607]' : 'text-[#D4AF37]'}`}
                        />
                      </motion.span>
                    </button>
                  </motion.article>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
