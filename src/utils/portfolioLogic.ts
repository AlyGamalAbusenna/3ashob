import type {
  ArchiveFilterType,
  FilmCategory,
  FilmWork,
  FullArchiveWork,
  Language,
  SessionState,
} from '../types/portfolio';

export const SESSION_STORAGE_KEY = 'mohamed_ashoub_portfolio_session_v3';

export const DEFAULT_SESSION_STATE: SessionState = {
  language: 'ar',
  activeCategory: 'all',
  activeVideoId: 'hpTuxQAfZ9s',
  expandedMilestoneIds: [],
};

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

export function filterFilmography(
  works: FilmWork[],
  category: FilmCategory,
  searchQuery = ''
): FilmWork[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();
  return works.filter((work) => {
    const matchesCategory = category === 'all' || work.category === category;
    if (!matchesCategory) {
      return false;
    }
    if (!normalizedQuery) {
      return true;
    }
    const haystack = [
      work.title.ar,
      work.title.en,
      work.year,
      work.starring.ar,
      work.starring.en,
      work.director.ar,
      work.director.en,
      work.creditRole.ar,
      work.creditRole.en,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(normalizedQuery);
  });
}

export function filterFullArchive(
  entries: FullArchiveWork[],
  filterType: ArchiveFilterType,
  searchQuery = ''
): FullArchiveWork[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();
  return entries.filter((entry) => {
    if (filterType === 'film' && entry.kind !== 'film') return false;
    if (filterType === 'series' && entry.kind !== 'series') return false;
    if (filterType === 'stage' && entry.kind !== 'stage') return false;
    if (
      filterType === 'acting_producing' &&
      entry.department !== 'acting' &&
      entry.department !== 'producing' &&
      entry.department !== 'other'
    ) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const haystack = [
      entry.title,
      entry.year,
      entry.typeAr,
      entry.typeEn,
      entry.departmentAr,
      entry.departmentEn,
      entry.roleAr,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });
}

function normalizeArabicTitle(value: string): string {
  return value
    .replace(/^(مسلسل|فيلم|مسرحية)\s+/u, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/[()«»]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}

export function findEnrichedWork(
  entry: FullArchiveWork,
  curatedWorks: FilmWork[]
): FilmWork | null {
  const normEntry = normalizeArabicTitle(entry.title);
  for (const work of curatedWorks) {
    const normCurated = normalizeArabicTitle(work.title.ar);
    if (
      work.year === entry.year &&
      (normEntry === normCurated ||
        normEntry.includes(normCurated) ||
        normCurated.includes(normEntry))
    ) {
      return work;
    }
  }
  return null;
}

export function getFeaturedWorks(works: FilmWork[]): FilmWork[] {
  return works.filter((work) => work.featured);
}

export function clampSliderPercent(value: number): number {
  if (!Number.isFinite(value)) {
    return 50;
  }
  return Math.max(4, Math.min(96, Math.round(value * 10) / 10));
}

export function computeSliderPercentFromClientX(
  clientX: number,
  rectLeft: number,
  rectWidth: number
): number {
  if (!Number.isFinite(rectWidth) || rectWidth <= 0) {
    return 50;
  }
  const rawPercent = ((clientX - rectLeft) / rectWidth) * 100;
  return clampSliderPercent(rawPercent);
}

export function toggleExpandedId(ids: string[], targetId: string): string[] {
  return ids.includes(targetId)
    ? ids.filter((id) => id !== targetId)
    : [...ids, targetId];
}

export function loadPersistedSession(
  storage: StorageLike | null | undefined,
  validVideoIds: string[]
): SessionState {
  if (!storage) {
    return { ...DEFAULT_SESSION_STATE };
  }
  try {
    const raw = storage.getItem(SESSION_STORAGE_KEY);
    if (!raw) {
      return { ...DEFAULT_SESSION_STATE };
    }
    const parsed = JSON.parse(raw) as Partial<SessionState>;
    const language: Language = parsed.language === 'en' ? 'en' : 'ar';
    const validCategories: FilmCategory[] = ['all', 'biopics', 'cinema', 'drama'];
    const activeCategory: FilmCategory = validCategories.includes(parsed.activeCategory as FilmCategory)
      ? (parsed.activeCategory as FilmCategory)
      : 'all';
    const activeVideoId =
      typeof parsed.activeVideoId === 'string' && validVideoIds.includes(parsed.activeVideoId)
        ? parsed.activeVideoId
        : DEFAULT_SESSION_STATE.activeVideoId;
    const expandedMilestoneIds = Array.isArray(parsed.expandedMilestoneIds)
      ? parsed.expandedMilestoneIds.filter((item): item is string => typeof item === 'string')
      : [];

    return {
      language,
      activeCategory,
      activeVideoId,
      expandedMilestoneIds,
    };
  } catch {
    return { ...DEFAULT_SESSION_STATE };
  }
}

export function savePersistedSession(
  storage: StorageLike | null | undefined,
  state: SessionState
): boolean {
  if (!storage) {
    return false;
  }
  try {
    storage.setItem(SESSION_STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}
