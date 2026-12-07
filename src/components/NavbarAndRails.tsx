import { AnimatePresence, motion } from 'motion/react';
import { Globe, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { UI_COPY } from '../data/portfolioData';
import type { Language, PageView } from '../types/portfolio';
import { SignatureLogo } from './SignatureLogo';

export type SectionId =
  | 'hero'
  | 'legacy'
  | 'transformations'
  | 'works'
  | 'media'
  | 'honors';

interface NavbarProps {
  lang: Language;
  pageView: PageView;
  activeSection: SectionId;
  onNavigateSection: (sectionId: SectionId) => void;
  onToggleLanguage: () => void;
}

export function TopNavbar({
  lang,
  pageView,
  activeSection,
  onNavigateSection,
  onToggleLanguage,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks: { id: SectionId; label: string }[] = [
    { id: 'hero', label: UI_COPY.nav.hero[lang] },
    { id: 'legacy', label: UI_COPY.nav.legacy[lang] },
    { id: 'transformations', label: UI_COPY.nav.transformations[lang] },
    { id: 'works', label: UI_COPY.nav.works[lang] },
    { id: 'media', label: UI_COPY.nav.media[lang] },
    { id: 'honors', label: UI_COPY.nav.honors[lang] },
  ];

  const handleLinkClick = (sectionId: SectionId) => {
    setMobileMenuOpen(false);
    onNavigateSection(sectionId);
  };

  return (
    <header className="fixed top-3.5 inset-x-0 z-50 px-3 sm:px-6 pointer-events-none">
      <div className="pointer-events-auto max-w-[1200px] mx-auto rounded-2xl lux-nav-pill px-4 sm:px-6 h-16 sm:h-[68px] flex items-center justify-between gap-3">
        {/* Brand Signature */}
        <button
          type="button"
          onClick={() => handleLinkClick('hero')}
          aria-label={lang === 'ar' ? 'محمد عشوب - الرئيسية' : 'Mohamed Ashoub - Home'}
          className="flex items-center shrink-0 focus:outline-none hover:opacity-90 transition-opacity"
        >
          <SignatureLogo lang={lang} variant="nav" />
        </button>

        {/* Clean Section Navigation Links */}
        <nav
          aria-label={lang === 'ar' ? 'أقسام الصفحة' : 'Page sections'}
          className="hidden lg:flex items-center gap-1"
        >
          {navLinks.map(({ id, label }) => {
            const isActive =
              (pageView === 'works' && id === 'works') ||
              (pageView === 'home' && activeSection === id);
            return (
              <a
                key={id}
                href={`#${id}`}
                data-testid={`nav-link-${id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(id);
                }}
                className={`relative px-3.5 py-2 rounded-xl text-[13.5px] font-bold transition-all ${
                  isActive
                    ? 'text-[#F3DF9E] bg-[#D4AF37]/12'
                    : 'text-[#C9C5BC] hover:text-[#FFFFFF] hover:bg-white/[0.05]'
                }`}
              >
                <span>{label}</span>
                {isActive && (
                  <span className="absolute bottom-1 inset-x-3 h-[1.5px] rounded-full bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right Utility: Language Toggle + Mobile Menu */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleLanguage}
            data-testid="language-toggle-btn"
            aria-label={lang === 'ar' ? 'Switch to English' : 'التبديل إلى العربية'}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#D4AF37]/35 bg-white/[0.03] hover:border-[#D4AF37] hover:bg-[#D4AF37]/10 text-xs font-bold text-[#F7F5F0] transition-all"
          >
            <Globe className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>{UI_COPY.nav.langToggle[lang]}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={lang === 'ar' ? 'القائمة' : 'Toggle menu'}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-white/12 bg-white/[0.04] text-[#FFFFFF]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-auto lg:hidden mt-2.5 max-w-[1200px] mx-auto rounded-2xl lux-nav-pill px-4 py-4 flex flex-col gap-1.5"
          >
            {navLinks.map(({ id, label }) => {
              const isActive =
                (pageView === 'works' && id === 'works') ||
                (pageView === 'home' && activeSection === id);
              return (
                <a
                  key={id}
                  href={`#${id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(id);
                  }}
                  className={`px-3.5 py-2.5 rounded-xl text-sm font-bold transition-colors ${
                    isActive
                      ? 'text-[#F3DF9E] bg-[#D4AF37]/14'
                      : 'text-[#E7E4DC] hover:bg-white/[0.05] hover:text-[#F3DF9E]'
                  }`}
                >
                  {label}
                </a>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
