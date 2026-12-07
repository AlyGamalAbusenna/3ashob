import { useCallback, useEffect, useState } from 'react';
import {
  ExtendedWorksPage,
  FeaturedWorksSection,
} from './components/FilmographySection';
import { HeroSection } from './components/HeroSection';
import { HonorsSection, SiteFooter } from './components/HonorsAndFooter';
import { LegacySection } from './components/LegacySection';
import { MediaTheaterSection } from './components/MediaTheaterSection';
import { TopNavbar, type SectionId } from './components/NavbarAndRails';
import {
  FloatingScrollCinemaRail,
  SubtleSectionFlourish,
} from './components/ScrollCinemaMotifs';
import { TransformationsSection } from './components/TransformationsSection';
import { MEDIA_VIDEOS } from './data/portfolioData';
import type { PageView, SessionState } from './types/portfolio';
import {
  loadPersistedSession,
  savePersistedSession,
  toggleExpandedId,
} from './utils/portfolioLogic';

const VALID_VIDEO_IDS = MEDIA_VIDEOS.map((item) => item.id);
const HOME_SECTION_IDS: SectionId[] = [
  'hero',
  'legacy',
  'transformations',
  'works',
  'media',
  'honors',
];

export default function App() {
  const [session, setSession] = useState<SessionState>(() =>
    loadPersistedSession(
      typeof window !== 'undefined' ? window.localStorage : null,
      VALID_VIDEO_IDS
    )
  );
  const [pageView, setPageView] = useState<PageView>('home');
  const [activeSection, setActiveSection] = useState<SectionId>('hero');
  const [videoAutoPlaySignal, setVideoAutoPlaySignal] = useState(0);

  // Sync HTML lang/dir attributes
  useEffect(() => {
    document.documentElement.lang = session.language;
    document.documentElement.dir = session.language === 'ar' ? 'rtl' : 'ltr';
  }, [session.language]);

  // Persist session to localStorage
  useEffect(() => {
    savePersistedSession(
      typeof window !== 'undefined' ? window.localStorage : null,
      session
    );
  }, [session]);

  // Active section scroll spy when on Home view
  useEffect(() => {
    if (pageView !== 'home') return;

    const handleScroll = () => {
      const scrollMarker = window.scrollY + 180;
      let current: SectionId = 'hero';
      for (const id of HOME_SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollMarker) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [pageView]);

  const scrollToSectionElement = useCallback(
    (sectionId: SectionId, behavior: ScrollBehavior = 'smooth') => {
      if (sectionId === 'hero') {
        window.scrollTo({ top: 0, behavior });
        return;
      }
      const target = document.getElementById(sectionId);
      if (target) {
        const y = target.getBoundingClientRect().top + window.scrollY - 88;
        window.scrollTo({ top: Math.max(0, y), behavior });
      }
    },
    []
  );

  const handleNavigateSection = useCallback(
    (sectionId: SectionId) => {
      if (pageView !== 'home') {
        setPageView('home');
        setActiveSection(sectionId);
        window.setTimeout(() => {
          scrollToSectionElement(sectionId, 'instant');
        }, 40);
      } else {
        setActiveSection(sectionId);
        scrollToSectionElement(sectionId, 'smooth');
      }
    },
    [pageView, scrollToSectionElement]
  );

  const handleOpenExtendedWorks = useCallback(() => {
    setPageView('works');
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const handleBackToHome = useCallback(() => {
    setPageView('home');
    setActiveSection('works');
    window.setTimeout(() => {
      scrollToSectionElement('works', 'instant');
    }, 40);
  }, [scrollToSectionElement]);

  const handleToggleLanguage = () => {
    setSession((prev) => ({
      ...prev,
      language: prev.language === 'ar' ? 'en' : 'ar',
    }));
  };

  const handleToggleMilestone = (milestoneId: string) => {
    setSession((prev) => ({
      ...prev,
      expandedMilestoneIds: toggleExpandedId(prev.expandedMilestoneIds, milestoneId),
    }));
  };

  const handleSelectVideo = (videoId: string) => {
    setSession((prev) => ({
      ...prev,
      activeVideoId: videoId,
    }));
  };

  const handleJumpToVideo = (videoId: string) => {
    setSession((prev) => ({
      ...prev,
      activeVideoId: videoId,
    }));
    setVideoAutoPlaySignal((prev) => prev + 1);
    handleNavigateSection('media');
  };

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const lang = session.language;

  return (
    <div
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
      className="min-h-screen text-[#F7F5F0] font-ui relative"
    >
      {/* Floating Black & Gold Glass Navbar */}
      <TopNavbar
        lang={lang}
        pageView={pageView}
        activeSection={activeSection}
        onNavigateSection={handleNavigateSection}
        onToggleLanguage={handleToggleLanguage}
      />

      {/* Whisper-Subtle Scroll-Reactive Cinema Motifs (Zero text labels) */}
      <FloatingScrollCinemaRail lang={lang} />

      <main>
        {pageView === 'home' ? (
          <>
            <HeroSection
              lang={lang}
              onOpenExtendedWorks={handleOpenExtendedWorks}
              onNavigateMedia={() => handleNavigateSection('media')}
            />

            <SubtleSectionFlourish variant="clapper" />

            <LegacySection
              lang={lang}
              expandedIds={session.expandedMilestoneIds}
              onToggleExpand={handleToggleMilestone}
            />

            <SubtleSectionFlourish variant="brush" />

            <TransformationsSection
              lang={lang}
              onJumpToVideo={handleJumpToVideo}
            />

            <SubtleSectionFlourish variant="reel" />

            <FeaturedWorksSection
              lang={lang}
              onOpenExtendedWorks={handleOpenExtendedWorks}
            />

            <SubtleSectionFlourish variant="clapper" />

            <MediaTheaterSection
              lang={lang}
              activeVideoId={session.activeVideoId}
              autoPlaySignal={videoAutoPlaySignal}
              onSelectVideo={handleSelectVideo}
            />

            <HonorsSection lang={lang} />
          </>
        ) : (
          <ExtendedWorksPage
            lang={lang}
            onBackToHome={handleBackToHome}
          />
        )}
      </main>

      <SiteFooter lang={lang} onScrollTop={handleScrollTop} />
    </div>
  );
}
