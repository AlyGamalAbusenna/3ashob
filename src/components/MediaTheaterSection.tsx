import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown, ChevronUp, ExternalLink, Play, Tv } from 'lucide-react';
import { useEffect, useState } from 'react';
import { MEDIA_VIDEOS, UI_COPY } from '../data/portfolioData';
import type { Language } from '../types/portfolio';

interface MediaTheaterSectionProps {
  lang: Language;
  activeVideoId: string;
  autoPlaySignal: number;
  onSelectVideo: (videoId: string) => void;
}

/**
 * TalataEkhwat-inspired split video theater styled in luxury black, champagne gold, and ivory white.
 */
export function MediaTheaterSection({
  lang,
  activeVideoId,
  autoPlaySignal,
  onSelectVideo,
}: MediaTheaterSectionProps) {
  const [isPlayingEmbed, setIsPlayingEmbed] = useState(false);
  const [notesExpanded, setNotesExpanded] = useState(false);

  const activeVideo =
    MEDIA_VIDEOS.find((v) => v.id === activeVideoId) ?? MEDIA_VIDEOS[0];

  useEffect(() => {
    if (autoPlaySignal > 0) {
      setIsPlayingEmbed(true);
    }
  }, [autoPlaySignal]);

  const handleSelectRow = (videoId: string) => {
    onSelectVideo(videoId);
    setIsPlayingEmbed(true);
    setNotesExpanded(false);
  };

  return (
    <section id="media" className="relative py-16 sm:py-22 scroll-mt-24">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Section Heading */}
        <div className="mb-10 max-w-2xl">
          <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#D4AF37] mb-2">
            {UI_COPY.media.eyebrow[lang]}
          </p>
          <h2 className="text-3xl sm:text-5xl font-black text-[#FFFFFF] leading-tight mb-3">
            {UI_COPY.media.title[lang]}
          </h2>
          <p className="text-sm sm:text-base text-[#A4A096] leading-relaxed">
            {UI_COPY.media.subtitle[lang]}
          </p>
        </div>

        {/* Unified Split Video Theater Card */}
        <div className="lux-glass-gold rounded-3xl p-4 sm:p-6 shadow-[0_28px_75px_rgba(0,0,0,0.72)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Main 16:9 YouTube Player */}
            <div className="lg:col-span-8 flex flex-col gap-4">
              <div
                data-testid="video-theater-stage"
                className="relative aspect-video w-full rounded-2xl overflow-hidden bg-black border border-white/12 shadow-2xl"
              >
                {isPlayingEmbed ? (
                  <iframe
                    key={activeVideo.youtubeId}
                    src={`https://www.youtube-nocookie.com/embed/${activeVideo.youtubeId}?autoplay=1&rel=0`}
                    title={activeVideo.title[lang]}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full border-0"
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => setIsPlayingEmbed(true)}
                    data-testid="video-play-btn"
                    aria-label={activeVideo.title[lang]}
                    className="group relative w-full h-full block text-start"
                  >
                    <img
                      src={activeVideo.thumbnail}
                      alt={activeVideo.title[lang]}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/25 group-hover:bg-black/15 transition-colors" />

                    {/* Champagne Gold Play Trigger */}
                    <span className="absolute inset-0 flex items-center justify-center">
                      <span className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br from-[#F3DF9E] via-[#D4AF37] to-[#9F7C24] group-hover:scale-110 transition-all flex items-center justify-center shadow-[0_0_45px_rgba(212,175,55,0.65)] border-2 border-[#FFFFFF]/80">
                        <Play className="w-7 h-7 sm:w-8 sm:h-8 text-[#060607] fill-[#060607] ms-1" />
                      </span>
                    </span>

                    {/* Clean Top Meta Badges */}
                    <div className="absolute top-3.5 inset-x-4 flex items-center justify-between gap-2">
                      <span className="px-3 py-1 rounded-lg bg-black/80 backdrop-blur-md border border-[#D4AF37]/35 text-[11px] font-bold text-[#F3DF9E]">
                        {activeVideo.category[lang]}
                      </span>
                      <span className="px-2.5 py-1 rounded-lg bg-black/80 border border-white/15 text-[11px] font-bold text-[#FFFFFF] tabular-nums">
                        {activeVideo.duration}
                      </span>
                    </div>
                  </button>
                )}
              </div>

              {/* Active Video Caption & Summary */}
              <div className="rounded-2xl bg-[#070709]/90 border border-white/10 p-4 sm:p-5">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-2">
                  <div>
                    <p className="text-xs font-bold text-[#D4AF37] inline-flex items-center gap-1.5 mb-1">
                      <Tv className="w-3.5 h-3.5" />
                      <span>
                        {activeVideo.channel[lang]} · {activeVideo.duration}
                      </span>
                    </p>
                    <h3 className="text-base sm:text-lg font-extrabold text-[#FFFFFF] leading-snug">
                      {activeVideo.title[lang]}
                    </h3>
                  </div>

                  <a
                    href={activeVideo.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-white/15 bg-white/[0.03] hover:border-[#D4AF37] text-xs font-bold text-[#FFFFFF] transition-colors shrink-0 self-start"
                  >
                    <span>{UI_COPY.media.watchOnYoutube[lang]}</span>
                    <ExternalLink className="w-3.5 h-3.5 text-[#D4AF37]" />
                  </a>
                </div>

                <p className="text-xs sm:text-sm text-[#B9B5AC] leading-relaxed mb-3">
                  {activeVideo.hook[lang]}
                </p>

                <button
                  type="button"
                  onClick={() => setNotesExpanded((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#F3DF9E] hover:text-[#FFFFFF] transition-colors"
                >
                  <span>
                    {notesExpanded
                      ? UI_COPY.media.collapseNotes[lang]
                      : UI_COPY.media.expandNotes[lang]}
                  </span>
                  {notesExpanded ? (
                    <ChevronUp className="w-3.5 h-3.5 text-[#D4AF37]" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5 text-[#D4AF37]" />
                  )}
                </button>

                <AnimatePresence initial={false}>
                  {notesExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <p className="pt-3 mt-3 border-t border-white/10 text-xs sm:text-sm leading-relaxed text-[#F7F5F0]">
                        {activeVideo.expandedNotes[lang]}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Vertical Playlist Sidebar ("فيديوهات") */}
            <div className="lg:col-span-4 flex flex-col bg-[#070709]/85 border border-white/10 rounded-2xl p-3.5 sm:p-4">
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/10 px-1">
                <h3 className="text-base font-black text-[#FFFFFF]">
                  {UI_COPY.media.playlistHeading[lang]}
                </h3>
                <span className="text-xs font-bold text-[#D4AF37] tabular-nums">
                  {MEDIA_VIDEOS.length}
                </span>
              </div>

              <div className="flex flex-col gap-2.5 max-h-[540px] overflow-y-auto pe-1">
                {MEDIA_VIDEOS.map((video) => {
                  const isActive = video.id === activeVideo.id;
                  return (
                    <button
                      key={video.id}
                      type="button"
                      onClick={() => handleSelectRow(video.id)}
                      data-testid={`video-item-${video.id}`}
                      className={`w-full text-start p-2.5 rounded-xl border transition-all flex items-center gap-3 ${
                        isActive
                          ? 'bg-[#D4AF37]/14 border-[#D4AF37]/75 shadow-[0_8px_22px_rgba(212,175,55,0.16)]'
                          : 'bg-white/[0.02] border-white/8 hover:border-[#D4AF37]/45 hover:bg-white/[0.05]'
                      }`}
                    >
                      <div className="relative w-28 sm:w-32 aspect-video rounded-lg overflow-hidden shrink-0 bg-black">
                        <img
                          src={video.thumbnail}
                          alt={video.title[lang]}
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                        <span className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-black/85 text-[10px] font-bold text-[#FFFFFF] tabular-nums">
                          {video.duration}
                        </span>
                        {isActive && (
                          <span className="absolute inset-0 bg-[#D4AF37]/25 flex items-center justify-center">
                            <Play className="w-5 h-5 text-[#FFFFFF] fill-[#FFFFFF]" />
                          </span>
                        )}
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="text-[11px] font-bold text-[#D4AF37] mb-0.5 truncate">
                          {isActive ? UI_COPY.media.nowPlaying[lang] : video.channel[lang]}
                        </p>
                        <p className="text-xs font-bold text-[#FFFFFF] leading-snug line-clamp-2">
                          {video.title[lang]}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
