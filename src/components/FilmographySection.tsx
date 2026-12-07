import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpLeft,
  ArrowUpRight,
  Calendar,
  Clapperboard,
  Film,
  Layers,
  Pause,
  Play,
  Search,
  Sparkles,
  UserCheck,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { FULL_FILMOGRAPHY_ARCHIVE } from '../data/fullFilmographyArchive';
import {
  ARCHIVE_FILTER_TABS,
  FILMOGRAPHY_WORKS,
  UI_COPY,
} from '../data/portfolioData';
import type {
  ArchiveFilterType,
  FilmWork,
  FullArchiveWork,
  Language,
} from '../types/portfolio';
import {
  filterFullArchive,
  findEnrichedWork,
  getFeaturedWorks,
} from '../utils/portfolioLogic';

type SelectedModalPayload =
  | { kind: 'curated'; work: FilmWork }
  | { kind: 'archive'; entry: FullArchiveWork; enriched: FilmWork | null };

function getCareerEraLabel(yearStr: string, lang: Language): string {
  const year = Number.parseInt(yearStr, 10);
  if (!Number.isFinite(year)) {
    return lang === 'ar' ? 'الأرشيف السينمائي المصري' : 'Egyptian Cinema Archive';
  }
  if (year < 1980) {
    return lang === 'ar'
      ? 'مرحلة التأسيس والكلاسيكيات (الستينيات والسبعينيات)'
      : 'Golden Era Foundations (1960s–1970s)';
  }
  if (year < 2000) {
    return lang === 'ar'
      ? 'حقبة النضج السينمائي (الثمانينيات والتسعينيات)'
      : 'Cinematic Mastery Era (1980s–1990s)';
  }
  if (year < 2012) {
    return lang === 'ar'
      ? 'عصر السير الذاتية والشخصيات التاريخية (الألفية الجديدة)'
      : 'Historical Biopics Era (2000s)';
  }
  return lang === 'ar'
    ? 'مرحلة الإشراف الفني والدراما المعاصرة (2012 – الحاضر)'
    : 'Contemporary Supervision & Drama (2012–Present)';
}

/**
 * Unified Work Detail Modal triggered when clicking ANY poster card
 * (either from the Home Featured Carousel OR any of the 237 archive posters).
 */
function WorkDetailModal({
  payload,
  lang,
  onClose,
}: {
  payload: SelectedModalPayload | null;
  lang: Language;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!payload) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [payload, onClose]);

  const enriched =
    payload?.kind === 'curated' ? payload.work : payload?.enriched ?? null;
  const archiveEntry = payload?.kind === 'archive' ? payload.entry : null;

  const posterSrc =
    payload?.kind === 'curated'
      ? payload.work.posterImage
      : archiveEntry?.posterImage || enriched?.posterImage || '';

  const displayTitle =
    payload?.kind === 'curated'
      ? payload.work.title[lang]
      : enriched && lang === 'en'
        ? enriched.title.en
        : archiveEntry?.title ?? '';

  const displayYear =
    payload?.kind === 'curated'
      ? payload.work.year
      : archiveEntry?.year ?? enriched?.year ?? '—';

  const displayRole =
    payload?.kind === 'curated'
      ? payload.work.creditRole[lang]
      : lang === 'ar'
        ? archiveEntry?.roleAr ?? enriched?.creditRole.ar ?? ''
        : enriched?.creditRole.en ?? archiveEntry?.departmentEn ?? '';

  const displayType =
    payload?.kind === 'curated'
      ? payload.work.categoryLabel[lang]
      : lang === 'ar'
        ? archiveEntry?.typeAr ?? ''
        : archiveEntry?.typeEn ?? '';

  const displayDepartment =
    archiveEntry
      ? lang === 'ar'
        ? archiveEntry.departmentAr
        : archiveEntry.departmentEn
      : lang === 'ar'
        ? 'ماكياج'
        : 'Makeup';

  return (
    <AnimatePresence>
      {payload && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="film-modal-title"
            data-testid="film-detail-modal"
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.24 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl rounded-3xl border border-[#D4AF37]/30 bg-[#0D0D10] overflow-hidden shadow-[0_32px_90px_rgba(0,0,0,0.85)] my-auto"
          >
            <button
              type="button"
              onClick={onClose}
              data-testid="close-film-modal-btn"
              aria-label={UI_COPY.filmography.closeModal[lang]}
              className={`absolute top-4 z-20 w-10 h-10 rounded-xl bg-black/80 border border-white/15 text-[#FFFFFF] hover:border-[#D4AF37] flex items-center justify-center transition-colors ${
                lang === 'ar' ? 'left-4' : 'right-4'
              }`}
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 sm:grid-cols-12">
              <div className="sm:col-span-5 bg-[#060607] flex items-center justify-center p-5">
                <div className="w-full max-w-[230px] sm:max-w-none aspect-[2/3] rounded-2xl overflow-hidden border border-[#D4AF37]/25 shadow-2xl">
                  <img
                    src={posterSrc}
                    alt={displayTitle}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="sm:col-span-7 p-6 sm:p-7 flex flex-col justify-between gap-5">
                <div className="space-y-4">
                  <div>
                    <span className="text-xs font-semibold text-[#D4AF37]">
                      {displayType} · {displayYear}
                    </span>
                    <h3
                      id="film-modal-title"
                      className="text-2xl sm:text-3xl font-bold text-[#FFFFFF] mt-1"
                    >
                      {displayTitle}
                    </h3>
                    {enriched && (
                      <p className="text-xs sm:text-sm text-[#A4A096] mt-1">
                        {enriched.fullCredits[lang]}
                      </p>
                    )}
                  </div>

                  {/* Verified Archival Credit Details */}
                  <div className="grid grid-cols-1 gap-2.5 text-xs sm:text-sm bg-[#070709] border border-white/10 rounded-2xl p-4">
                    <div className="flex items-start gap-2">
                      <UserCheck className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-[#D4AF37]">
                          {UI_COPY.filmography.creditRoleLabel[lang]}:{' '}
                        </strong>
                        <span className="text-[#FFFFFF]">{displayRole}</span>
                      </span>
                    </div>

                    <div className="flex items-start gap-2">
                      <Layers className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-[#A4A096]">
                          {UI_COPY.filmography.departmentLabel[lang]}:{' '}
                        </strong>
                        <span className="text-[#F7F5F0]">
                          {displayDepartment} ({displayType})
                        </span>
                      </span>
                    </div>

                    <div className="flex items-start gap-2">
                      <Calendar className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-[#A4A096]">
                          {UI_COPY.filmography.eraLabel[lang]}:{' '}
                        </strong>
                        <span className="text-[#F7F5F0]">
                          {getCareerEraLabel(displayYear, lang)}
                        </span>
                      </span>
                    </div>

                    {enriched && (
                      <>
                        <div className="flex items-start gap-2 pt-1 border-t border-white/8">
                          <Clapperboard className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                          <span>
                            <strong className="text-[#A4A096]">
                              {UI_COPY.filmography.directorLabel[lang]}:{' '}
                            </strong>
                            <span className="text-[#F7F5F0]">{enriched.director[lang]}</span>
                          </span>
                        </div>
                        <div className="flex items-start gap-2">
                          <Film className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                          <span>
                            <strong className="text-[#A4A096]">
                              {UI_COPY.filmography.starringLabel[lang]}:{' '}
                            </strong>
                            <span className="text-[#F7F5F0]">{enriched.starring[lang]}</span>
                          </span>
                        </div>
                      </>
                    )}
                  </div>

                  {enriched ? (
                    <>
                      <div className="space-y-1.5">
                        <p className="text-xs font-semibold text-[#D4AF37] inline-flex items-center gap-1.5">
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>{UI_COPY.filmography.prostheticsLabel[lang]}</span>
                        </p>
                        <p className="text-sm leading-relaxed text-[#ECEAE4]">
                          {enriched.prostheticBreakdown[lang]}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-white/10">
                        <p className="text-xs font-semibold text-[#A4A096] mb-1">
                          {UI_COPY.filmography.btsLabel[lang]}
                        </p>
                        <p className="text-xs sm:text-sm leading-relaxed text-[#C9C5BC]">
                          {enriched.behindTheScenes[lang]}
                        </p>
                      </div>
                    </>
                  ) : (
                    <div className="rounded-2xl bg-[#070709]/80 border border-[#D4AF37]/20 p-4 space-y-2">
                      <p className="text-xs font-semibold text-[#D4AF37] inline-flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>{UI_COPY.filmography.btsLabel[lang]}</span>
                      </p>
                      <p className="text-xs sm:text-sm leading-relaxed text-[#D7D4CD]">
                        {lang === 'ar'
                          ? `عمل موثّق ضمن السجل الفني الكامل لمحمد عشوب (${displayType} · إنتاج ${displayYear})، شارك فيه بصفة «${displayRole}» ضمن قسم ${displayDepartment}.`
                          : `Documented entry in Mohamed Ashoub’s complete filmography (${displayType} · ${displayYear}), credited in the ${displayDepartment} department.`}
                      </p>
                    </div>
                  )}
                </div>

                <div className="flex justify-end pt-2">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#F3DF9E] via-[#D4AF37] to-[#B58C26] text-[#060607] text-xs sm:text-sm font-bold hover:brightness-110 transition-all"
                  >
                    {UI_COPY.filmography.closeModal[lang]}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/**
 * Home Page Compact Moving Showcase Carousel:
 * Displays Mohamed Ashoub's 8 most iconic masterpieces smoothly gliding
 * one after another, with pause-on-hover + CTA to open the Full All-Poster Archive.
 */
export function FeaturedWorksSection({
  lang,
  onOpenExtendedWorks,
}: {
  lang: Language;
  onOpenExtendedWorks: () => void;
}) {
  const [selectedPayload, setSelectedPayload] = useState<SelectedModalPayload | null>(null);
  const [isPaused, setIsPaused] = useState(false);

  const featuredWorks = getFeaturedWorks(FILMOGRAPHY_WORKS);
  const marqueeItems = [...featuredWorks, ...featuredWorks];

  return (
    <section id="works" className="relative py-16 sm:py-22 scroll-mt-24 overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 mb-9">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#D4AF37] mb-2">
              {UI_COPY.filmography.eyebrow[lang]}
            </p>
            <h2 className="text-3xl sm:text-5xl font-bold text-[#FFFFFF] leading-tight mb-3">
              {UI_COPY.filmography.title[lang]}
            </h2>
            <p className="text-sm sm:text-base text-[#A4A096] leading-relaxed">
              {UI_COPY.filmography.subtitle[lang]}
            </p>
          </div>

          <div className="flex items-center gap-3 self-start lg:self-end">
            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-label={isPaused ? 'Resume motion' : 'Pause motion'}
              className="w-10 h-10 rounded-xl border border-white/15 bg-white/[0.04] hover:border-[#D4AF37] text-[#F7F5F0] flex items-center justify-center transition-colors"
            >
              {isPaused ? (
                <Play className="w-4 h-4 text-[#D4AF37]" />
              ) : (
                <Pause className="w-4 h-4 text-[#D4AF37]" />
              )}
            </button>

            <button
              type="button"
              onClick={onOpenExtendedWorks}
              data-testid="open-extended-works-btn"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#F3DF9E] via-[#D4AF37] to-[#B58C26] text-[#060607] text-xs sm:text-sm font-bold shadow-[0_12px_28px_rgba(212,175,55,0.25)] hover:brightness-110 transition-all"
            >
              <span>{UI_COPY.filmography.openExtendedBtn[lang]}</span>
              {lang === 'ar' ? (
                <ArrowUpLeft className="w-4 h-4 stroke-[2.5]" />
              ) : (
                <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Smooth Continuous Moving Poster Showcase Strip */}
      <div className="relative" dir="ltr">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 z-10 bg-gradient-to-r from-[#060607] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 z-10 bg-gradient-to-l from-[#060607] to-transparent"
        />

        <div
          data-testid="featured-works-marquee"
          className={`works-marquee-track gap-5 py-3 px-4 ${isPaused ? 'is-paused' : ''}`}
        >
          {marqueeItems.map((work, idx) => (
            <button
              key={`${work.id}-${idx}`}
              type="button"
              dir={lang === 'ar' ? 'rtl' : 'ltr'}
              onClick={() => setSelectedPayload({ kind: 'curated', work })}
              data-testid={idx < featuredWorks.length ? `featured-card-${work.id}` : undefined}
              className="group text-start cursor-pointer w-[210px] sm:w-[235px] shrink-0 rounded-2xl overflow-hidden lux-glass hover:border-[#D4AF37]/65 transition-all shadow-[0_18px_42px_rgba(0,0,0,0.65)] hover:-translate-y-1.5"
            >
              <div className="relative aspect-[2/3] w-full overflow-hidden bg-[#060607]">
                <img
                  src={work.posterImage}
                  alt={work.title[lang]}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#060607] via-[#060607]/25 to-transparent" />
                <span className="absolute top-3 right-3 px-2.5 py-1 rounded-lg bg-black/80 backdrop-blur-md border border-[#D4AF37]/35 text-[11px] font-bold text-[#F3DF9E] tabular-nums">
                  {work.year}
                </span>
                <div className="absolute bottom-0 inset-x-0 p-3.5">
                  <p className="text-[11px] font-semibold text-[#D4AF37] truncate mb-0.5">
                    {work.creditRole[lang]}
                  </p>
                  <h3 className="text-base font-bold text-[#FFFFFF] leading-snug group-hover:text-[#F3DF9E] transition-colors">
                    {work.title[lang]}
                  </h3>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      <WorkDetailModal
        payload={selectedPayload}
        lang={lang}
        onClose={() => setSelectedPayload(null)}
      />
    </section>
  );
}

const PAGE_BATCH_SIZE = 36;

/**
 * Unified ALL-POSTER Complete Filmography Archive Page:
 * Displays EVERY SINGLE ONE of Mohamed Ashoub's 237 documented works as a
 * clickable real-poster card. Clicking ANY poster card opens the Detail Modal.
 * Zero separate "highlights" section and zero external redirects.
 */
export function ExtendedWorksPage({
  lang,
  onBackToHome,
}: {
  lang: Language;
  onBackToHome: () => void;
}) {
  const [archiveFilter, setArchiveFilter] = useState<ArchiveFilterType>('all');
  const [archiveQuery, setArchiveQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(PAGE_BATCH_SIZE);
  const [selectedPayload, setSelectedPayload] = useState<SelectedModalPayload | null>(null);

  const filteredArchive = useMemo(
    () => filterFullArchive(FULL_FILMOGRAPHY_ARCHIVE, archiveFilter, archiveQuery),
    [archiveFilter, archiveQuery]
  );

  // Reset pagination batch whenever filter or search changes
  useEffect(() => {
    setVisibleCount(PAGE_BATCH_SIZE);
  }, [archiveFilter, archiveQuery]);

  const visibleEntries = useMemo(
    () => filteredArchive.slice(0, visibleCount),
    [filteredArchive, visibleCount]
  );

  const hasMore = visibleCount < filteredArchive.length;

  const handleOpenEntry = (entry: FullArchiveWork) => {
    const enriched = findEnrichedWork(entry, FILMOGRAPHY_WORKS);
    setSelectedPayload({ kind: 'archive', entry, enriched });
  };

  return (
    <section
      data-testid="extended-works-page"
      className="min-h-screen pt-28 pb-20 sm:pt-32"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Top Bar: Back Button + Complete Count */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <button
            type="button"
            onClick={onBackToHome}
            data-testid="back-to-home-btn"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-white/15 bg-white/[0.04] hover:border-[#D4AF37] text-xs sm:text-sm font-semibold text-[#FFFFFF] transition-all"
          >
            {lang === 'ar' ? (
              <ArrowRight className="w-4 h-4 text-[#D4AF37]" />
            ) : (
              <ArrowLeft className="w-4 h-4 text-[#D4AF37]" />
            )}
            <span>{UI_COPY.filmography.backToHome[lang]}</span>
          </button>

          <div
            data-testid="archive-total-counter"
            className="inline-flex items-center gap-3 px-4 py-2 rounded-xl border border-[#D4AF37]/30 bg-[#D4AF37]/10 text-xs sm:text-sm font-semibold text-[#F3DF9E] tabular-nums"
          >
            <span>
              {lang === 'ar'
                ? `${FULL_FILMOGRAPHY_ARCHIVE.length} عملاً موثقاً بالبوسترات (225 ماكياج)`
                : `${FULL_FILMOGRAPHY_ARCHIVE.length} Poster Credits (225 Makeup)`}
            </span>
          </div>
        </div>

        {/* Extended Page Header */}
        <div className="mb-8 max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#D4AF37] mb-2">
            {UI_COPY.filmography.eyebrow[lang]}
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold text-[#FFFFFF] leading-tight mb-3">
            {UI_COPY.filmography.extendedTitle[lang]}
          </h1>
          <p className="text-sm sm:text-base text-[#A4A096] leading-relaxed">
            {UI_COPY.filmography.extendedSubtitle[lang]}
          </p>
        </div>

        {/* Unified Filter & Search Bar */}
        <div className="lux-glass-gold rounded-2xl p-4 sm:p-5 mb-6 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label={UI_COPY.filmography.extendedTitle[lang]}
            className="flex flex-wrap gap-2"
          >
            {ARCHIVE_FILTER_TABS.map((tab) => {
              const isActive = archiveFilter === tab.id;
              const count = filterFullArchive(FULL_FILMOGRAPHY_ARCHIVE, tab.id).length;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  data-testid={`archive-tab-${tab.id}`}
                  onClick={() => setArchiveFilter(tab.id)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all border ${
                    isActive
                      ? 'bg-[#D4AF37] text-[#060607] border-[#D4AF37]'
                      : 'bg-white/[0.03] text-[#C9C5BC] border-white/10 hover:border-[#D4AF37]/50 hover:text-[#FFFFFF]'
                  }`}
                >
                  <span>{tab.label[lang]}</span>
                  <span
                    className={`text-[11px] px-1.5 py-0.5 rounded-md tabular-nums ${
                      isActive ? 'bg-black/20 text-[#060607]' : 'bg-white/[0.06] text-[#A4A096]'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-80 shrink-0">
            <Search
              className={`w-4 h-4 text-[#D4AF37] absolute top-1/2 -translate-y-1/2 pointer-events-none ${
                lang === 'ar' ? 'right-3.5' : 'left-3.5'
              }`}
            />
            <input
              type="text"
              value={archiveQuery}
              onChange={(e) => setArchiveQuery(e.target.value)}
              data-testid="archive-search-input"
              aria-label={UI_COPY.filmography.archiveSearchPlaceholder[lang]}
              placeholder={UI_COPY.filmography.archiveSearchPlaceholder[lang]}
              className={`w-full rounded-xl bg-[#070709] border border-white/12 focus:border-[#D4AF37] focus:outline-none py-2.5 text-xs sm:text-sm text-[#FFFFFF] placeholder:text-[#78746B] ${
                lang === 'ar' ? 'pr-10 pl-4' : 'pl-10 pr-4'
              }`}
            />
          </div>
        </div>

        {/* Live Filtered Count */}
        <div className="flex items-center justify-between mb-6 px-1">
          <span
            data-testid="archive-filtered-count"
            className="text-xs sm:text-sm font-semibold text-[#D4AF37] tabular-nums"
          >
            {lang === 'ar'
              ? `عرض ${visibleEntries.length} من أصل ${filteredArchive.length} عمل`
              : `Showing ${visibleEntries.length} of ${filteredArchive.length} works`}
          </span>
          {hasMore && (
            <button
              type="button"
              onClick={() => setVisibleCount(filteredArchive.length)}
              data-testid="archive-show-all-top-btn"
              className="text-xs font-semibold text-[#F3DF9E] hover:text-[#FFFFFF] underline underline-offset-4 transition-colors"
            >
              {UI_COPY.filmography.showAllBtn[lang]} ({filteredArchive.length})
            </button>
          )}
        </div>

        {/* Unified ALL-POSTER Archive Grid (All 237 Works) */}
        {filteredArchive.length === 0 ? (
          <div className="lux-glass rounded-3xl p-12 text-center text-sm text-[#A4A096]">
            {UI_COPY.filmography.noResults[lang]}
          </div>
        ) : (
          <>
            <div
              data-testid="full-archive-poster-grid"
              className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5"
            >
              {visibleEntries.map((entry) => (
                <button
                  key={entry.id}
                  type="button"
                  onClick={() => handleOpenEntry(entry)}
                  data-testid="archive-poster-card"
                  aria-label={`${entry.title} (${entry.year})`}
                  className="group text-start rounded-2xl overflow-hidden lux-glass hover:border-[#D4AF37]/60 transition-all duration-300 flex flex-col shadow-[0_14px_34px_rgba(0,0,0,0.55)] hover:-translate-y-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
                >
                  <div className="relative aspect-[2/3] w-full overflow-hidden bg-[#060607]">
                    <img
                      src={entry.posterImage}
                      alt={entry.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#060607] via-[#060607]/30 to-transparent" />
                    <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-md bg-black/80 backdrop-blur-md border border-[#D4AF37]/35 text-[11px] font-bold text-[#F3DF9E] tabular-nums">
                      {entry.year}
                    </span>
                    <div className="absolute bottom-0 inset-x-0 p-3">
                      <p className="text-[10.5px] font-semibold text-[#D4AF37] truncate mb-0.5">
                        {lang === 'ar'
                          ? `${entry.typeAr} · ${entry.roleAr}`
                          : `${entry.typeEn} · ${entry.departmentEn}`}
                      </p>
                      <h3 className="text-sm sm:text-[15px] font-bold text-[#FFFFFF] leading-snug line-clamp-2 group-hover:text-[#F3DF9E] transition-colors">
                        {entry.title}
                      </h3>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {/* Progressive Load More / Show All Controls */}
            {hasMore && (
              <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    setVisibleCount((prev) => Math.min(prev + PAGE_BATCH_SIZE, filteredArchive.length))
                  }
                  data-testid="archive-load-more-btn"
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#F3DF9E] via-[#D4AF37] to-[#B58C26] text-[#060607] text-xs sm:text-sm font-bold shadow-[0_10px_28px_rgba(212,175,55,0.22)] hover:brightness-110 transition-all"
                >
                  {UI_COPY.filmography.loadMoreBtn[lang]} (+
                  {Math.min(PAGE_BATCH_SIZE, filteredArchive.length - visibleCount)})
                </button>

                <button
                  type="button"
                  onClick={() => setVisibleCount(filteredArchive.length)}
                  data-testid="archive-show-all-btn"
                  className="px-5 py-3 rounded-xl border border-white/15 bg-white/[0.04] hover:border-[#D4AF37]/60 text-xs sm:text-sm font-semibold text-[#FFFFFF] transition-all"
                >
                  {UI_COPY.filmography.showAllBtn[lang]} ({filteredArchive.length})
                </button>
              </div>
            )}
          </>
        )}
      </div>

      <WorkDetailModal
        payload={selectedPayload}
        lang={lang}
        onClose={() => setSelectedPayload(null)}
      />
    </section>
  );
}
