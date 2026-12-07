export type Language = 'ar' | 'en';
export type PageView = 'home' | 'works';

export interface LocalizedText {
  ar: string;
  en: string;
}

export interface LegacyMilestone {
  id: string;
  index: string;
  era: LocalizedText;
  title: LocalizedText;
  shortHook: LocalizedText;
  summaryPoints: {
    ar: string[];
    en: string[];
  };
  expandedStory: LocalizedText;
  techniques: {
    ar: string[];
    en: string[];
  };
  archiveNote: LocalizedText;
}

export type FilmCategory = 'all' | 'biopics' | 'cinema' | 'drama';

export interface FilmWork {
  id: string;
  title: LocalizedText;
  year: string;
  category: Exclude<FilmCategory, 'all'>;
  categoryLabel: LocalizedText;
  creditRole: LocalizedText;
  director: LocalizedText;
  starring: LocalizedText;
  hook: LocalizedText;
  posterImage: string;
  featured: boolean;
  fullCredits: LocalizedText;
  prostheticBreakdown: LocalizedText;
  behindTheScenes: LocalizedText;
}

export type ArchiveFilterType =
  | 'all'
  | 'film'
  | 'series'
  | 'stage'
  | 'acting_producing';

export interface FullArchiveWork {
  id: string;
  title: string;
  year: string;
  typeAr: string;
  typeEn: string;
  kind: 'film' | 'series' | 'stage';
  department: 'makeup' | 'other' | 'acting' | 'producing';
  departmentAr: string;
  departmentEn: string;
  roleAr: string;
  posterImage: string;
}

export interface MediaVideo {
  id: string;
  title: LocalizedText;
  channel: LocalizedText;
  duration: string;
  category: LocalizedText;
  youtubeId: string;
  youtubeUrl: string;
  thumbnail: string;
  hook: LocalizedText;
  expandedNotes: LocalizedText;
}

export interface HonorItem {
  id: string;
  year: string;
  image: string;
  imagePosition?: string;
  title: LocalizedText;
  institution: LocalizedText;
  citation: LocalizedText;
}

export interface SessionState {
  language: Language;
  activeCategory: FilmCategory;
  activeVideoId: string;
  expandedMilestoneIds: string[];
}
