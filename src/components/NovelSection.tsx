import { useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Feather,
  Home,
  Sparkles,
} from 'lucide-react';
import {
  NOVEL_ARCS,
  NOVEL_CHAPTERS,
  NOVEL_META,
  NovelArcId,
  getNovelChapter,
} from '../data/novelChapters';
import {
  NovelStats,
  getNextNovelChapter,
  getPrevNovelChapter,
} from '../utils/novelState';

export type NovelTextSize = 'sm' | 'md' | 'lg';

interface NovelSectionProps {
  view: 'index' | 'chapter';
  chapterNumber: number;
  readChapters: number[];
  bookmarkedChapter: number | null;
  stats: NovelStats;
  textSize: NovelTextSize;
  onChangeTextSize: (size: NovelTextSize) => void;
  onOpenIndex: () => void;
  onOpenChapter: (chapterNumber: number) => void;
  onToggleBookmark: (chapterNumber: number) => void;
  onClearBookmark: () => void;
  onToggleRead: (chapterNumber: number) => void;
  onBackToDiary: () => void;
  onPlayTone: (kind?: 'click' | 'chime' | 'success' | 'alert') => void;
}

export function NovelSection({
  view,
  chapterNumber,
  readChapters,
  bookmarkedChapter,
  stats,
  textSize,
  onChangeTextSize,
  onOpenIndex,
  onOpenChapter,
  onToggleBookmark,
  onClearBookmark,
  onToggleRead,
  onBackToDiary,
  onPlayTone,
}: NovelSectionProps) {
  const [selectedFilter, setSelectedFilter] = useState<'all' | NovelArcId>('all');

  if (view === 'chapter') {
    const chapter = getNovelChapter(chapterNumber);
    const padded = String(chapter.number).padStart(2, '0');
    const prevCh = getPrevNovelChapter(chapter.number);
    const nextCh = getNextNovelChapter(chapter.number, NOVEL_CHAPTERS.length);
    const isBookmarked = bookmarkedChapter === chapter.number;
    const isRead = readChapters.includes(chapter.number);
    const isPublished = chapter.status === 'published' && chapter.paragraphs.length > 0;

    const textClass =
      textSize === 'sm'
        ? 'text-[15px] leading-7'
        : textSize === 'lg'
          ? 'text-lg sm:text-xl leading-9'
          : 'text-base sm:text-[17px] leading-8';

    return (
      <div className="space-y-8" data-testid="novel-chapter-view">
        {/* Top Novel Breadcrumb & Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E9D9D0] pb-3.5">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#76656D]">
            <button
              type="button"
              onClick={() => {
                onPlayTone('click');
                onOpenIndex();
              }}
              className="inline-flex items-center gap-1.5 font-semibold text-[#805C68] hover:text-[#59464B] transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              All {NOVEL_CHAPTERS.length} Chapters
            </button>
            <span aria-hidden="true" className="text-[#C5A77B]">·</span>
            <span className="tabular-nums font-semibold text-[#59464B]">
              Chapter {padded} / {NOVEL_CHAPTERS.length}
            </span>
            <span aria-hidden="true" className="text-[#C5A77B]">·</span>
            <span className="text-[#76656D]">{chapter.batchLabel}</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Reading Comfort Text Size */}
            <div
              role="group"
              aria-label="Reading text size"
              className="flex items-center rounded-xl border border-[#E9D9D0] bg-[#FFFCF8] p-0.5 text-[11px]"
            >
              {(['sm', 'md', 'lg'] as NovelTextSize[]).map((sz) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => {
                    onPlayTone('click');
                    onChangeTextSize(sz);
                  }}
                  aria-pressed={textSize === sz}
                  className={`rounded-lg px-2 py-1 font-medium uppercase transition-colors ${
                    textSize === sz
                      ? 'bg-[#805C68] text-[#FFFCF8]'
                      : 'text-[#76656D] hover:text-[#59464B]'
                  }`}
                >
                  {sz}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                onPlayTone('chime');
                onToggleBookmark(chapter.number);
              }}
              aria-pressed={isBookmarked}
              className={`flex min-h-[36px] items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                isBookmarked
                  ? 'border-[#C5A77B] bg-[#EFE5E9] text-[#805C68]'
                  : 'border-[#E9D9D0] bg-[#FFFCF8] text-[#76656D] hover:text-[#59464B] hover:border-[#B58B9A]'
              }`}
            >
              <Bookmark
                className={`h-3.5 w-3.5 ${
                  isBookmarked ? 'fill-[#805C68] text-[#805C68]' : 'text-[#B58B9A]'
                }`}
              />
              {isBookmarked ? 'Bookmarked' : 'Bookmark Chapter'}
            </button>

            <button
              type="button"
              onClick={() => {
                onPlayTone('success');
                onToggleRead(chapter.number);
              }}
              aria-pressed={isRead}
              className={`flex min-h-[36px] items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                isRead
                  ? 'border-[#805C68] bg-[#805C68] text-[#FFFCF8]'
                  : 'border-[#E9D9D0] bg-[#FFFCF8] text-[#76656D] hover:text-[#59464B] hover:border-[#B58B9A]'
              }`}
            >
              <Check className="h-3.5 w-3.5" />
              {isRead ? 'Read' : 'Mark Read'}
            </button>
          </div>
        </div>

        {/* Reading Paper Container */}
        <article className="letter-paper mx-auto max-w-3xl p-6 sm:p-12 space-y-7">
          <div className="space-y-3 text-center border-b border-[#E9D9D0] pb-6">
            {/* Delicate CSS/SVG chapter crest */}
            <svg
              aria-hidden="true"
              viewBox="0 0 180 32"
              className="mx-auto h-7 w-40 opacity-85"
            >
              <line x1="8" y1="16" x2="68" y2="16" stroke="#C5A77B" strokeWidth="1" strokeOpacity="0.65" />
              <line x1="112" y1="16" x2="172" y2="16" stroke="#C5A77B" strokeWidth="1" strokeOpacity="0.65" />
              <circle cx="90" cy="16" r="4.5" fill="none" stroke="#805C68" strokeWidth="1.2" />
              <circle cx="90" cy="16" r="1.8" fill="#C5A77B" />
            </svg>

            <div className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#805C68]">
              <span>DEVOTION LIKE BLOOD</span>
              <span aria-hidden="true" className="text-[#C5A77B]">·</span>
              <span>Chapter {padded} of {NOVEL_CHAPTERS.length}</span>
              <span aria-hidden="true" className="text-[#C5A77B]">·</span>
              <span>{chapter.batchLabel}</span>
            </div>

            <h1 className="font-heading text-3xl sm:text-5xl font-semibold text-[#59464B] text-balance">
              {!isPublished && chapter.title === 'Coming Soon'
                ? `Chapter ${padded} — Coming Soon`
                : chapter.title.startsWith(`Chapter ${padded}`)
                  ? chapter.title
                  : `Chapter ${padded}: ${chapter.title}`}
            </h1>

            <p className="font-letter text-lg italic text-[#76656D]">
              {chapter.subtitle || NOVEL_META.tagline}
            </p>
          </div>

          {isPublished ? (
            <div className="space-y-5 text-[#59464B]">
              {chapter.paragraphs.map((para, idx) => (
                <p
                  key={idx}
                  className={`${textClass} whitespace-pre-line ${
                    idx === 0
                      ? 'first-letter:float-left first-letter:mr-2.5 first-letter:mt-1 first-letter:font-heading first-letter:text-5xl first-letter:font-bold first-letter:text-[#805C68]'
                      : ''
                  }`}
                >
                  {para}
                </p>
              ))}
              {chapter.authorNote && (
                <aside className="mt-8 rounded-2xl border border-[#C5A77B]/45 bg-[#EFE5E9]/55 p-4 text-sm italic text-[#59464B]">
                  <span className="font-semibold not-italic text-[#805C68]">Author's Note: </span>
                  {chapter.authorNote}
                </aside>
              )}
            </div>
          ) : (
            <div
              data-testid="chapter-coming-soon"
              className="misty-card p-6 sm:p-10 text-center space-y-5"
            >
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-[#C5A77B]/55 bg-[#FFFCF8] text-[#805C68]">
                <Clock className="h-5 w-5" />
              </div>

              <div className="space-y-2">
                <div className="text-xs font-semibold uppercase tracking-[0.18em] text-[#805C68]">
                  Coming Soon · Chapter Slot {padded}
                </div>
                <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-[#59464B]">
                  {chapter.title === 'Coming Soon'
                    ? `Chapter ${padded} — Coming Soon`
                    : `${chapter.title} — Coming Soon`}
                </h2>
                <p className={`mx-auto max-w-lg text-[#76656D] ${textClass}`}>
                  This chapter slot is marked Coming Soon. {stats.publishedCount} of{' '}
                  {NOVEL_CHAPTERS.length} chapters are published and ready to read, with{' '}
                  {stats.comingSoonCount} Coming Soon slots reserved.
                </p>
              </div>

              <div className="mx-auto max-w-md rounded-2xl border border-[#E9D9D0] bg-[#FFFCF8]/90 p-4 text-xs text-[#76656D] space-y-1">
                <div className="font-semibold text-[#59464B]">Manuscript Metadata</div>
                <div>Novel: {NOVEL_META.title}</div>
                <div>Author: {NOVEL_META.author}</div>
                <div>Status: Coming Soon placeholder</div>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    onPlayTone('chime');
                    onToggleBookmark(chapter.number);
                  }}
                  className="btn-blush min-h-[42px] rounded-2xl px-4 py-2 text-xs font-medium text-[#805C68]"
                >
                  {isBookmarked ? `Bookmarked at Ch ${padded}` : `Bookmark Ch ${padded}`}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onPlayTone('click');
                    onOpenIndex();
                  }}
                  className="btn-rosewood min-h-[42px] rounded-2xl px-5 py-2 text-xs font-medium"
                >
                  Back to All {NOVEL_CHAPTERS.length} Chapters
                </button>
              </div>
            </div>
          )}
        </article>

        {/* Bottom Chapter Prev / Index / Next Navigation */}
        <nav
          aria-label="Novel chapter navigation"
          className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E9D9D0] pt-6"
        >
          <button
            type="button"
            disabled={!prevCh}
            onClick={() => {
              if (!prevCh) return;
              onPlayTone('click');
              onOpenChapter(prevCh);
            }}
            className="btn-blush flex min-h-[44px] items-center gap-2 rounded-2xl px-4 py-2 text-sm font-medium disabled:opacity-40 disabled:pointer-events-none"
          >
            <ChevronLeft className="h-4 w-4 text-[#805C68]" />
            <span>{prevCh ? `Prev · Ch ${String(prevCh).padStart(2, '0')}` : 'Start of Novel'}</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                onPlayTone('click');
                onOpenIndex();
              }}
              className="btn-blush flex min-h-[44px] items-center gap-1.5 rounded-2xl px-4 py-2 text-xs font-medium text-[#59464B]"
            >
              <BookOpen className="h-3.5 w-3.5 text-[#805C68]" />
              Chapters (1–{NOVEL_CHAPTERS.length})
            </button>
            <button
              type="button"
              onClick={() => {
                onPlayTone('click');
                onBackToDiary();
              }}
              className="btn-blush flex min-h-[44px] items-center gap-1.5 rounded-2xl px-4 py-2 text-xs font-medium text-[#76656D] hover:text-[#59464B]"
            >
              <Home className="h-3.5 w-3.5 text-[#805C68]" />
              Diary Hub
            </button>
          </div>

          <button
            type="button"
            disabled={!nextCh}
            onClick={() => {
              if (!nextCh) return;
              onPlayTone('click');
              onOpenChapter(nextCh);
            }}
            className="btn-rosewood flex min-h-[44px] items-center gap-2 rounded-2xl px-5 py-2 text-sm font-medium disabled:opacity-40 disabled:pointer-events-none"
          >
            <span>
              {nextCh
                ? `Next · Ch ${String(nextCh).padStart(2, '0')}`
                : `Chapter ${NOVEL_CHAPTERS.length} End`}
            </span>
            <ChevronRight className="h-4 w-4" />
          </button>
        </nav>
      </div>
    );
  }

  // Novel Index / 46-Chapter Overview
  const visibleChapters =
    selectedFilter === 'all'
      ? NOVEL_CHAPTERS
      : selectedFilter === 'published'
        ? NOVEL_CHAPTERS.filter((ch) => ch.status === 'published')
        : NOVEL_CHAPTERS.filter((ch) => ch.status === 'coming_soon');

  return (
    <div className="space-y-8" data-testid="novel-index-view">
      {/* Top Novel Context Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E9D9D0] pb-3.5">
        <div className="flex items-center gap-2 text-xs text-[#76656D]">
          <span className="font-semibold text-[#805C68]">Novel Section</span>
          <span aria-hidden="true" className="text-[#C5A77B]">·</span>
          <span className="font-medium text-[#59464B]">DEVOTION LIKE BLOOD</span>
          <span aria-hidden="true" className="text-[#C5A77B]">·</span>
          <span className="tabular-nums text-[#59464B] font-medium">
            {NOVEL_CHAPTERS.length} Chapters
          </span>
          <span aria-hidden="true" className="hidden sm:inline text-[#C5A77B]">·</span>
          <span className="hidden sm:inline text-[#76656D]">#/novel</span>
        </div>

        <button
          type="button"
          onClick={() => {
            onPlayTone('click');
            onBackToDiary();
          }}
          className="btn-blush flex min-h-[36px] items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-medium text-[#59464B]"
        >
          <Home className="h-3.5 w-3.5 text-[#805C68]" />
          Back to USHMI.exe (81 Pages)
        </button>
      </div>

      {/* Hero Book Cover Card (Dark CSS/Text recreation per user spec) */}
      <section
        className="relative overflow-hidden rounded-3xl border border-[#4a2632]/80 bg-gradient-to-b from-[#180f14] via-[#120a0f] to-[#0a0508] p-6 sm:p-12 text-[#FFF8F2] shadow-2xl shadow-rose-950/40"
        aria-label="Book Cover"
      >
        {/* Subtle ambient lighting & book texture lines */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#842032]/25 via-transparent to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 bottom-0 w-3 bg-gradient-to-r from-black/60 to-transparent border-r border-[#842032]/30"
        />

        <div className="relative mx-auto max-w-2xl text-center space-y-6">
          {/* Top author credit in refined gold lettering */}
          <div className="flex items-center justify-center gap-3">
            <span className="h-px w-8 sm:w-16 bg-gradient-to-r from-transparent to-[#C5A77B]/60" />
            <span className="text-[11px] sm:text-xs font-semibold tracking-[0.35em] text-[#C5A77B] uppercase">
              {NOVEL_META.author}
            </span>
            <span className="h-px w-8 sm:w-16 bg-gradient-to-l from-transparent to-[#C5A77B]/60" />
          </div>

          {/* Book Title */}
          <h1 className="font-heading text-4xl sm:text-6xl font-extrabold tracking-tight text-[#FFF8F2] drop-shadow-md">
            {NOVEL_META.title}
          </h1>

          {/* Minimalist Ornamental Filament */}
          <div className="flex items-center justify-center gap-2 text-[#C5A77B]/80">
            <span className="h-px w-12 bg-[#842032]/80" />
            <Sparkles className="h-3.5 w-3.5 text-[#C5A77B]" />
            <span className="h-px w-12 bg-[#842032]/80" />
          </div>

          {/* Tagline */}
          <p className="font-letter text-xl sm:text-2xl italic tracking-wide text-[#E8C0C8] drop-shadow-sm">
            "{NOVEL_META.tagline}"
          </p>

          {/* Manuscript metadata badge pill-free */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3 text-xs text-[#E9D9D0]/80">
            <span className="rounded-xl border border-[#842032]/50 bg-black/40 px-3 py-1 font-medium tracking-wide">
              {NOVEL_META.batchInfo}
            </span>
            <span className="rounded-xl border border-[#C5A77B]/40 bg-black/40 px-3 py-1 font-medium tracking-wide text-[#C5A77B]">
              {NOVEL_CHAPTERS.length} Chapters Total
            </span>
          </div>
        </div>
      </section>

      {/* Progress & Bookmark Tracker */}
      <section className="ivory-card p-5 sm:p-6 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
          <div>
            <div className="text-[11px] font-medium text-[#76656D]">Chapters Published</div>
            <div className="mt-1 font-heading text-2xl font-bold tabular-nums text-[#59464B]">
              {stats.publishedCount} / {stats.totalChapters}
            </div>
            <div className="text-xs text-[#805C68]">
              {stats.comingSoonCount > 0
                ? `${stats.comingSoonCount} Coming Soon slots`
                : `All ${NOVEL_CHAPTERS.length} chapters published · Complete`}
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-[#76656D]">Reading Progress</span>
              <span
                data-testid="novel-progress-text"
                className="font-semibold tabular-nums text-[#805C68]"
              >
                {stats.readCount} / {stats.totalChapters} ({stats.progressPct}%)
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-[#EFE5E9]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#805C68] via-[#B58B9A] to-[#C5A77B] transition-all duration-300"
                style={{ width: `${stats.progressPct}%` }}
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-start sm:justify-end gap-2">
            {bookmarkedChapter ? (
              <>
                <button
                  type="button"
                  onClick={() => {
                    onPlayTone('chime');
                    onOpenChapter(bookmarkedChapter);
                  }}
                  data-testid="resume-bookmark-btn"
                  className="btn-rosewood flex min-h-[42px] items-center gap-2 rounded-2xl px-4 py-2 text-xs font-semibold"
                >
                  <Bookmark className="h-3.5 w-3.5 fill-[#FFFCF8]" />
                  Resume · Ch {String(bookmarkedChapter).padStart(2, '0')}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onPlayTone('click');
                    onClearBookmark();
                  }}
                  aria-label="Clear novel bookmark"
                  className="btn-blush min-h-[42px] rounded-2xl px-3 py-2 text-xs font-medium text-[#76656D]"
                >
                  Clear
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => {
                  onPlayTone('click');
                  onOpenChapter(1);
                }}
                className="btn-rosewood flex min-h-[42px] items-center gap-2 rounded-2xl px-4 py-2 text-xs font-semibold"
              >
                <Feather className="h-3.5 w-3.5" />
                Read Chapter 01
              </button>
            )}
          </div>
        </div>
      </section>

      {/* 46-Chapter Directory */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-heading text-2xl font-semibold text-[#59464B]">
            Chapter Directory (1–{NOVEL_CHAPTERS.length})
          </h2>

          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter novel chapters">
            {NOVEL_ARCS.map((tab) => {
              const active = selectedFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    onPlayTone('click');
                    setSelectedFilter(tab.id as 'all' | NovelArcId);
                  }}
                  aria-pressed={active}
                  className={`rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? 'border-[#805C68] bg-[#805C68] text-[#FFFCF8]'
                      : 'border-[#E9D9D0] bg-[#FFFCF8] text-[#76656D] hover:border-[#B58B9A] hover:text-[#59464B]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5" data-testid="novel-chapter-grid">
          {visibleChapters.map((ch) => {
            const padded = String(ch.number).padStart(2, '0');
            const isBookmarked = bookmarkedChapter === ch.number;
            const isRead = readChapters.includes(ch.number);
            const isPublished = ch.status === 'published' && ch.paragraphs.length > 0;

            return (
              <button
                key={ch.number}
                type="button"
                onClick={() => {
                  onPlayTone('click');
                  onOpenChapter(ch.number);
                }}
                className={`ivory-card-subtle flex items-center justify-between gap-4 p-4 sm:p-5 text-left transition-all hover:border-[#B58B9A] ${
                  isBookmarked ? 'border-[#C5A77B] bg-[#EFE5E9]/45' : ''
                }`}
              >
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-heading text-lg font-semibold text-[#59464B] tabular-nums">
                      {!isPublished && ch.title === 'Coming Soon'
                        ? `Chapter ${padded} — Coming Soon`
                        : `Chapter ${padded}: ${ch.title}`}
                    </span>
                    {isBookmarked && (
                      <span className="inline-flex items-center gap-1 rounded-lg bg-[#C5A77B]/20 px-2 py-0.5 text-[11px] font-semibold text-[#805C68]">
                        <Bookmark className="h-3 w-3 fill-[#805C68]" />
                        Bookmarked
                      </span>
                    )}
                    {isRead && (
                      <span className="inline-flex items-center gap-1 rounded-lg bg-[#805C68]/12 px-2 py-0.5 text-[11px] font-semibold text-[#805C68]">
                        <Check className="h-3 w-3" />
                        Read
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-[#76656D]">
                    {isPublished ? `${ch.batchLabel || 'Published'} · Ready to read` : 'Coming Soon placeholder'}
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span
                    className={`rounded-xl px-2.5 py-1 text-[11px] font-semibold ${
                      isPublished
                        ? 'bg-[#805C68] text-[#FFFCF8]'
                        : 'border border-[#E9D9D0] bg-[#EFE5E9]/85 text-[#805C68]'
                    }`}
                  >
                    {isPublished ? 'Read Now' : 'Coming Soon'}
                  </span>
                  <ChevronRight className="h-4 w-4 text-[#B58B9A]" />
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
