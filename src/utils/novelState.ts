import { NovelChapter } from '../data/novelChapters';

export type AppRouteState =
  | { section: 'diary'; pageId: number }
  | { section: 'novel'; novelView: 'index' | 'chapter'; novelChapterNumber: number };

export function clampNovelChapter(chapterNumber: number, total: number = 55): number {
  if (!Number.isFinite(chapterNumber)) return 1;
  return Math.max(1, Math.min(total, Math.floor(chapterNumber)));
}

export function getPrevNovelChapter(chapterNumber: number): number | null {
  return chapterNumber > 1 ? chapterNumber - 1 : null;
}

export function getNextNovelChapter(chapterNumber: number, total: number = 55): number | null {
  return chapterNumber < total ? chapterNumber + 1 : null;
}

export function toggleNovelReadChapter(
  readChapters: number[],
  chapterNumber: number,
  total: number = 55
): number[] {
  const normalized = clampNovelChapter(chapterNumber, total);
  if (readChapters.includes(normalized)) {
    return readChapters.filter((n) => n !== normalized);
  }
  return [...readChapters, normalized].sort((a, b) => a - b);
}

export interface NovelStats {
  totalChapters: number;
  publishedCount: number;
  comingSoonCount: number;
  readCount: number;
  progressPct: number;
  bookmarkedChapter: number | null;
}

export function computeNovelStats(
  chapters: NovelChapter[],
  readChapters: number[],
  bookmarkedChapter: number | null
): NovelStats {
  const totalChapters = chapters.length;
  const publishedCount = chapters.filter((c) => c.status === 'published').length;
  const comingSoonCount = totalChapters - publishedCount;
  const publishedMap = new Set(chapters.filter((c) => c.status === 'published').map((c) => c.number));
  const validRead = new Set(
    readChapters.filter((n) => Number.isInteger(n) && publishedMap.has(n))
  );
  const readCount = validRead.size;
  const progressPct = totalChapters > 0 ? Math.round((readCount / totalChapters) * 100) : 0;
  const normalizedBookmark =
    bookmarkedChapter !== null &&
    Number.isInteger(bookmarkedChapter) &&
    bookmarkedChapter >= 1 &&
    bookmarkedChapter <= totalChapters
      ? bookmarkedChapter
      : null;

  return {
    totalChapters,
    publishedCount,
    comingSoonCount,
    readCount,
    progressPct,
    bookmarkedChapter: normalizedBookmark,
  };
}

export function parseAppRoute(
  hash: string,
  search: string,
  diaryPages: { id: number; slug: string }[],
  totalNovelChapters: number = 55
): AppRouteState {
  const params = new URLSearchParams(search);
  if (params.get('section') === 'novel') {
    const chParam = Number(params.get('chapter'));
    if (Number.isFinite(chParam) && chParam >= 1 && chParam <= totalNovelChapters) {
      return {
        section: 'novel',
        novelView: 'chapter',
        novelChapterNumber: clampNovelChapter(chParam, totalNovelChapters),
      };
    }
    return { section: 'novel', novelView: 'index', novelChapterNumber: 1 };
  }

  const cleanHash = hash.trim();
  const novelChapterMatch = cleanHash.match(/^#\/novel\/chapter\/(\d+)/);
  if (novelChapterMatch) {
    return {
      section: 'novel',
      novelView: 'chapter',
      novelChapterNumber: clampNovelChapter(Number(novelChapterMatch[1]), totalNovelChapters),
    };
  }
  if (cleanHash === '#/novel' || cleanHash === '#/novel/') {
    return { section: 'novel', novelView: 'index', novelChapterNumber: 1 };
  }

  if (cleanHash === '#/birthday' || cleanHash === '#/garden') {
    return { section: 'diary', pageId: 95 };
  }

  if (params.get('autostart') === '1') {
    return { section: 'diary', pageId: 4 };
  }

  if (
    cleanHash === '#/photo-gallery-keepsakes' ||
    cleanHash === '#/photo-gallery' ||
    cleanHash.startsWith('#/page/116/photo-gallery')
  ) {
    return { section: 'diary', pageId: 116 };
  }

  const pageMatch = cleanHash.match(/^#\/page\/(\d+)/);
  if (pageMatch) {
    const id = Number(pageMatch[1]);
    if (id >= 1 && id <= diaryPages.length) {
      return { section: 'diary', pageId: id };
    }
  }

  const slugMatch = cleanHash.match(/^#\/([a-z0-9-]+)$/);
  if (slugMatch) {
    const bySlug = diaryPages.find((p) => p.slug === slugMatch[1]);
    if (bySlug) {
      return { section: 'diary', pageId: bySlug.id };
    }
  }

  return { section: 'diary', pageId: 1 };
}
