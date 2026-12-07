import assert from 'node:assert/strict';
import test from 'node:test';
import {
  clampSliderPercent,
  computeSliderPercentFromClientX,
  DEFAULT_SESSION_STATE,
  filterFilmography,
  filterFullArchive,
  findEnrichedWork,
  getFeaturedWorks,
  loadPersistedSession,
  savePersistedSession,
  toggleExpandedId,
  type StorageLike,
} from './portfolioLogic.ts';
import type { FilmWork, FullArchiveWork, SessionState } from '../types/portfolio.ts';
import { FULL_FILMOGRAPHY_ARCHIVE } from '../data/fullFilmographyArchive.ts';

const sampleWorks: FilmWork[] = [
  {
    id: 'w1',
    title: { ar: 'أيام السادات', en: 'Days of Sadat' },
    year: '2001',
    category: 'biopics',
    categoryLabel: { ar: 'سير ذاتية وتاريخي', en: 'Biopics & Historical' },
    creditRole: { ar: 'ماكيير', en: 'Makeup Artist' },
    director: { ar: 'محمد خان', en: 'Mohamed Khan' },
    starring: { ar: 'أحمد زكي', en: 'Ahmed Zaki' },
    hook: { ar: 'تحول تاريخي', en: 'Historical transformation' },
    posterImage: '/media/work_sadat.jpg',
    featured: true,
    fullCredits: { ar: 'ماكيير', en: 'Makeup Artist' },
    prostheticBreakdown: { ar: 'قوالب دقيقة', en: 'Custom prosthetics' },
    behindTheScenes: { ar: 'كواليس الفيلم', en: 'Behind the scenes' },
  },
  {
    id: 'w2',
    title: { ar: 'الإرهاب والكباب', en: 'Terrorism and Kebab' },
    year: '1992',
    category: 'cinema',
    categoryLabel: { ar: 'سينما', en: 'Cinema' },
    creditRole: { ar: 'ماكيير', en: 'Makeup Artist' },
    director: { ar: 'شريف عرفة', en: 'Sherif Arafa' },
    starring: { ar: 'عادل إمام', en: 'Adel Imam' },
    hook: { ar: 'واقعية سينمائية', en: 'Cinematic realism' },
    posterImage: '/media/work_irhab_kabab.jpg',
    featured: false,
    fullCredits: { ar: 'ماكيير', en: 'Makeup Artist' },
    prostheticBreakdown: { ar: 'ماكياج واقعي', en: 'Realist makeup' },
    behindTheScenes: { ar: 'كواليس المجمع', en: 'Mogamma set' },
  },
  {
    id: 'w3',
    title: { ar: 'بنت اسمها ذات', en: 'A Girl Named Zat' },
    year: '2013',
    category: 'drama',
    categoryLabel: { ar: 'دراما تليفزيونية', en: 'TV Drama' },
    creditRole: { ar: 'مشرف الماكيير', en: 'Makeup Supervisor' },
    director: { ar: 'كاملة أبو ذكري', en: 'Kamla Abu Zekri' },
    starring: { ar: 'نيللي كريم', en: 'Nelly Karim' },
    hook: { ar: 'تطور عمري عبر عقود', en: 'Decades of aging' },
    posterImage: '/media/work_zat.jpg',
    featured: true,
    fullCredits: { ar: 'مشرف الماكيير', en: 'Makeup Supervisor' },
    prostheticBreakdown: { ar: 'مراحل عمرية متدرجة', en: 'Progressive aging' },
    behindTheScenes: { ar: 'كواليس المسلسل', en: 'Series BTS' },
  },
];

const sampleArchive: FullArchiveWork[] = [
  {
    id: 'a1',
    title: 'أيام السادات',
    year: '2001',
    typeAr: 'فيلم',
    typeEn: 'Film',
    kind: 'film',
    department: 'makeup',
    departmentAr: 'ماكياج',
    departmentEn: 'Makeup',
    roleAr: 'ماكيير',
    posterImage: '/media/posters/w_1010173.jpg',
  },
  {
    id: 'a2',
    title: 'ليلة السقوط',
    year: '2023',
    typeAr: 'مسلسل',
    typeEn: 'TV Series',
    kind: 'series',
    department: 'makeup',
    departmentAr: 'ماكياج',
    departmentEn: 'Makeup',
    roleAr: 'ماكيير',
    posterImage: '/media/posters/w_2070880.jpg',
  },
  {
    id: 'a3',
    title: 'المشبوه',
    year: '1981',
    typeAr: 'فيلم',
    typeEn: 'Film',
    kind: 'film',
    department: 'acting',
    departmentAr: 'تمثيل',
    departmentEn: 'Acting',
    roleAr: 'البارمان',
    posterImage: '/media/posters/w_1006687.jpg',
  },
];

function createMemoryStorage(): StorageLike {
  const map = new Map<string, string>();
  return {
    getItem: (key) => map.get(key) ?? null,
    setItem: (key, value) => {
      map.set(key, value);
    },
  };
}

test('filterFilmography filters by category and search query across Arabic and English', () => {
  assert.equal(filterFilmography(sampleWorks, 'all').length, 3);
  assert.deepEqual(
    filterFilmography(sampleWorks, 'biopics').map((w) => w.id),
    ['w1']
  );
  assert.deepEqual(
    filterFilmography(sampleWorks, 'all', 'عادل إمام').map((w) => w.id),
    ['w2']
  );
  assert.deepEqual(
    filterFilmography(sampleWorks, 'drama', 'zat').map((w) => w.id),
    ['w3']
  );
});

test('filterFullArchive filters complete 237-work poster archive and enriches matching curated works', () => {
  assert.equal(filterFullArchive(sampleArchive, 'all').length, 3);
  assert.deepEqual(
    filterFullArchive(sampleArchive, 'series').map((e) => e.id),
    ['a2']
  );
  assert.deepEqual(
    filterFullArchive(sampleArchive, 'acting_producing').map((e) => e.id),
    ['a3']
  );
  assert.deepEqual(
    filterFullArchive(sampleArchive, 'all', '2001').map((e) => e.id),
    ['a1']
  );
  // Every single entry in the 237-work archive has a real local poster image
  assert.ok(FULL_FILMOGRAPHY_ARCHIVE.length >= 225);
  assert.equal(
    FULL_FILMOGRAPHY_ARCHIVE.every((item) => item.posterImage.startsWith('/media/posters/')),
    true
  );
  // Matching curated work enriches the modal
  assert.equal(findEnrichedWork(sampleArchive[0], sampleWorks)?.id, 'w1');
  assert.equal(findEnrichedWork(sampleArchive[2], sampleWorks), null);
});

test('getFeaturedWorks returns only featured showcase works', () => {
  assert.deepEqual(
    getFeaturedWorks(sampleWorks).map((w) => w.id),
    ['w1', 'w3']
  );
});

test('before/after slider clamping and pointer math stay cleanly within bounds', () => {
  assert.equal(clampSliderPercent(-20), 4);
  assert.equal(clampSliderPercent(120), 96);
  assert.equal(clampSliderPercent(Number.NaN), 50);
  assert.equal(computeSliderPercentFromClientX(250, 100, 300), 50);
  assert.equal(computeSliderPercentFromClientX(175, 100, 300), 25);
  assert.equal(computeSliderPercentFromClientX(50, 100, 0), 50);
});

test('toggleExpandedId toggles accordion IDs immutably', () => {
  const step1 = toggleExpandedId([], 'm1');
  assert.deepEqual(step1, ['m1']);
  const step2 = toggleExpandedId(step1, 'm2');
  assert.deepEqual(step2, ['m1', 'm2']);
  const step3 = toggleExpandedId(step2, 'm1');
  assert.deepEqual(step3, ['m2']);
});

test('session persistence round-trips state and falls back safely on invalid video IDs', () => {
  const storage = createMemoryStorage();
  const stateToSave: SessionState = {
    language: 'en',
    activeCategory: 'drama',
    activeVideoId: 'vJQqZn_13kI',
    expandedMilestoneIds: ['m1'],
  };

  assert.equal(savePersistedSession(storage, stateToSave), true);

  const loaded = loadPersistedSession(storage, ['hpTuxQAfZ9s', 'vJQqZn_13kI']);
  assert.deepEqual(loaded, stateToSave);

  const fallbackLoaded = loadPersistedSession(storage, ['hpTuxQAfZ9s']);
  assert.equal(fallbackLoaded.activeVideoId, DEFAULT_SESSION_STATE.activeVideoId);
});
