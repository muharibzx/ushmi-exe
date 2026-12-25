import React, { useEffect, useRef, useState } from 'react';
import {
  Bookmark,
  BookOpen,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Home,
  Lock,
  Menu,
  Printer,
  Search,
  Shuffle,
  Sparkles,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { CHAPTERS, PAGES, PageEntry, getPageIdBySlug } from '../data/pages';
import { searchPages } from '../utils/timeAndMath';

const NAV_IDS = {
  welcome: getPageIdBySlug('welcome', 1),
  dashboard: getPageIdBySlug('dashboard', 4),
  letters: getPageIdBySlug('letter-library', 47),
  compliments: getPageIdBySlug('compliment-factory', 34),
  secretRoom: getPageIdBySlug('secret-room', 70),
  emergencyLove: getPageIdBySlug('emergency-love', 72),
  birthdayGarden: getPageIdBySlug('mega-birthday-wish', 95),
};

interface LayoutShellProps {
  activeSection: 'diary' | 'novel';
  currentPage: PageEntry;
  visitedIds: number[];
  favouriteIds: number[];
  novelBookmarkedChapter: number | null;
  novelReadCount: number;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onNavigate: (pageId: number) => void;
  onOpenNovel: (chapterNumber?: number) => void;
  onToggleFavourite: (pageId: number) => void;
  onSurpriseMe: () => void;
  children: React.ReactNode;
}

export function LayoutShell({
  activeSection,
  currentPage,
  visitedIds,
  favouriteIds,
  novelBookmarkedChapter,
  novelReadCount,
  soundEnabled,
  onToggleSound,
  onNavigate,
  onOpenNovel,
  onToggleFavourite,
  onSurpriseMe,
  children,
}: LayoutShellProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [favsOpen, setFavsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedChapter, setExpandedChapter] = useState<string>(currentPage.chapterId);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);

  const isFavourite = favouriteIds.includes(currentPage.id);
  const progressPct = Math.round((visitedIds.length / PAGES.length) * 100);
  const searchResults = searchPages(PAGES, searchQuery);
  const favouritePages = PAGES.filter((p) => favouriteIds.includes(p.id));

  const prevPage = currentPage.id > 1 ? currentPage.id - 1 : null;
  const nextPage = currentPage.id < PAGES.length ? currentPage.id + 1 : null;

  useEffect(() => {
    setExpandedChapter(currentPage.chapterId);
  }, [currentPage.chapterId]);

  useEffect(() => {
    if (!drawerOpen && !searchOpen && !favsOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (searchOpen) {
          setSearchOpen(false);
        } else if (favsOpen) {
          setFavsOpen(false);
        } else if (drawerOpen) {
          setDrawerOpen(false);
          menuButtonRef.current?.focus();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen, searchOpen, favsOpen]);

  const handleSelectPage = (id: number) => {
    onNavigate(id);
    setDrawerOpen(false);
    setSearchOpen(false);
    setFavsOpen(false);
  };

  const handleOpenNovelSection = () => {
    onOpenNovel();
    setDrawerOpen(false);
    setSearchOpen(false);
    setFavsOpen(false);
  };

  const handleCloseDrawer = () => {
    setDrawerOpen(false);
    menuButtonRef.current?.focus();
  };

  return (
    <div className="relative min-h-screen flex flex-col text-[#59464B]">
      {/* Compact Sticky Top Bar — Single Menu Trigger + Brand + Quick Nav + Actions */}
      <header className="sticky top-0 z-40 h-14 border-b border-[#E9D9D0] bg-[#FFFCF8]/90 backdrop-blur-md">
        <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between gap-4 px-4 lg:px-8">
          {/* Zone 1: Menu drawer trigger (all viewports) + Brand */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setDrawerOpen((open) => !open)}
              aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={drawerOpen}
              aria-controls="ushmi-nav-drawer"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E9D9D0] bg-[#FFFCF8] text-[#805C68] hover:border-[#B58B9A] hover:bg-[#EFE5E9]/70 transition-colors focus-visible:outline-2 focus-visible:outline-[#805C68]"
            >
              {drawerOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={() => handleSelectPage(1)}
              className="font-heading text-base sm:text-lg font-semibold tracking-tight text-[#59464B] hover:text-[#805C68] transition-colors whitespace-nowrap shrink-0"
            >
              USHMI.exe
            </button>
          </div>

          {/* Zone 2: Clean single-line navigation links */}
          <nav
            aria-label="Primary quick navigation"
            className="hidden md:flex items-center gap-5 lg:gap-6 text-sm font-medium text-[#76656D]"
          >
            <button
              type="button"
              onClick={() => handleSelectPage(NAV_IDS.dashboard)}
              className={`hover:text-[#59464B] transition-colors whitespace-nowrap shrink-0 pb-0.5 ${
                activeSection === 'diary' && currentPage.id === NAV_IDS.dashboard
                  ? 'text-[#805C68] border-b border-[#C5A77B] font-semibold'
                  : ''
              }`}
            >
              Dashboard
            </button>
            <button
              type="button"
              onClick={() => handleSelectPage(NAV_IDS.letters)}
              className={`hover:text-[#59464B] transition-colors whitespace-nowrap shrink-0 pb-0.5 ${
                activeSection === 'diary' && currentPage.chapterId === 'library'
                  ? 'text-[#805C68] border-b border-[#C5A77B] font-semibold'
                  : ''
              }`}
            >
              Letters
            </button>
            <button
              type="button"
              onClick={() => handleSelectPage(NAV_IDS.compliments)}
              className={`hover:text-[#59464B] transition-colors whitespace-nowrap shrink-0 pb-0.5 ${
                activeSection === 'diary' && currentPage.chapterId === 'flirting'
                  ? 'text-[#805C68] border-b border-[#C5A77B] font-semibold'
                  : ''
              }`}
            >
              Compliments
            </button>
            <button
              type="button"
              onClick={() => handleSelectPage(NAV_IDS.secretRoom)}
              className={`hover:text-[#59464B] transition-colors whitespace-nowrap shrink-0 pb-0.5 ${
                activeSection === 'diary' && currentPage.id === NAV_IDS.secretRoom
                  ? 'text-[#805C68] border-b border-[#C5A77B] font-semibold'
                  : ''
              }`}
            >
              Secret Room
            </button>
            <button
              type="button"
              onClick={handleOpenNovelSection}
              aria-current={activeSection === 'novel' ? 'page' : undefined}
              className={`hover:text-[#59464B] transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 pb-0.5 ${
                activeSection === 'novel'
                  ? 'text-[#805C68] border-b border-[#C5A77B] font-semibold'
                  : ''
              }`}
            >
              <BookOpen className="h-3.5 w-3.5 text-[#805C68]" />
              Novel
            </button>
            <button
              type="button"
              onClick={() => handleSelectPage(NAV_IDS.birthdayGarden)}
              className={`hover:text-[#59464B] transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 pb-0.5 ${
                activeSection === 'diary' && currentPage.chapterId === 'birthday-universe'
                  ? 'text-[#805C68] border-b border-[#C5A77B] font-semibold'
                  : ''
              }`}
            >
              <Sparkles className="h-3.5 w-3.5 text-[#C5A477]" />
              Birthday Garden
            </button>
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="hover:text-[#59464B] transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5"
            >
              <Search className="h-3.5 w-3.5 text-[#805C68]" />
              Search
            </button>
          </nav>

          {/* Zone 3: Compact utility cluster + single primary Rosewood action */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleOpenNovelSection}
              aria-current={activeSection === 'novel' ? 'page' : undefined}
              className={`md:hidden flex h-9 items-center gap-1.5 rounded-xl border px-2.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                activeSection === 'novel'
                  ? 'border-[#805C68] bg-[#805C68] text-[#FFFCF8]'
                  : 'border-[#E9D9D0] bg-[#FFFCF8] text-[#805C68] hover:border-[#B58B9A]'
              }`}
            >
              <BookOpen className="h-3.5 w-3.5" />
              Novel
            </button>
            <button
              type="button"
              onClick={onToggleSound}
              aria-label={soundEnabled ? 'Mute soft sound effects' : 'Enable soft sound effects'}
              title={soundEnabled ? 'Sound: ON' : 'Sound: OFF'}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#E9D9D0] bg-[#FFFCF8] text-[#76656D] hover:text-[#59464B] hover:border-[#B58B9A] transition-colors"
            >
              {soundEnabled ? (
                <Volume2 className="h-4 w-4 text-[#805C68]" />
              ) : (
                <VolumeX className="h-4 w-4" />
              )}
            </button>
            <button
              type="button"
              onClick={() => setFavsOpen(true)}
              aria-label={`Open saved keepsakes (${favouriteIds.length})`}
              className="flex h-9 items-center gap-1.5 rounded-xl border border-[#E9D9D0] bg-[#EFE5E9]/70 px-3 text-xs font-medium tabular-nums text-[#59464B] hover:border-[#B58B9A] transition-colors whitespace-nowrap shrink-0"
            >
              <Bookmark className="h-3.5 w-3.5 text-[#805C68]" />
              <span>{favouriteIds.length}</span>
            </button>
            <button
              type="button"
              onClick={() => handleSelectPage(NAV_IDS.emergencyLove)}
              className="btn-rosewood hidden sm:inline-flex h-9 items-center gap-1.5 rounded-xl px-4 text-xs font-medium whitespace-nowrap shrink-0"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#F7F2EC]" />
              Emergency Love
            </button>
          </div>
        </div>
      </header>

      {/* Full-Width / Full-Screen Main Content Canvas (No Permanent Sidebar) */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1">
        <main
          className={`flex-1 min-w-0 px-4 py-6 sm:px-8 lg:px-14 lg:py-10 lg:pb-14 ${
            activeSection === 'diary' ? 'pb-24' : 'pb-14'
          }`}
        >
          <div className="mx-auto max-w-5xl">
            {activeSection === 'diary' ? (
              <>
                {/* Clean unboxed breadcrumb & metadata line */}
                <div className="mb-6 flex items-center justify-between gap-2 border-b border-[#E9D9D0] pb-3.5">
                  <div className="flex min-w-0 items-center gap-1.5 sm:gap-2 text-xs text-[#76656D]">
                    <span className="tabular-nums font-semibold text-[#805C68] whitespace-nowrap">
                      Page {String(currentPage.id).padStart(2, '0')} / {PAGES.length}
                    </span>
                    <span aria-hidden="true" className="text-[#C5A77B]">·</span>
                    <span className="truncate text-[#59464B] font-medium">
                      {currentPage.chapterTitle}
                    </span>
                    <span aria-hidden="true" className="hidden sm:inline text-[#C5A77B]">·</span>
                    <span className="hidden sm:inline text-[#76656D]">/{currentPage.slug}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onToggleFavourite(currentPage.id)}
                      aria-pressed={isFavourite}
                      className={`flex min-h-[36px] items-center gap-1.5 rounded-xl border px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                        isFavourite
                          ? 'border-[#C5A77B] bg-[#EFE5E9] text-[#805C68]'
                          : 'border-[#E9D9D0] bg-[#FFFCF8] text-[#76656D] hover:text-[#59464B] hover:border-[#B58B9A]'
                      }`}
                    >
                      <Bookmark
                        className={`h-3.5 w-3.5 ${
                          isFavourite ? 'fill-[#805C68] text-[#805C68]' : 'text-[#B58B9A]'
                        }`}
                      />
                      {isFavourite ? 'Saved' : 'Save Page'}
                    </button>
                  </div>
                </div>

                {/* Active Page Content */}
                <div key={currentPage.id} className="animate-soft-enter">
                  {children}
                </div>

                {/* Bottom Prev / Home / Next Navigation */}
                <nav
                  aria-label="Page sequence navigation"
                  className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-[#E9D9D0] pt-6"
                >
                  <button
                    type="button"
                    disabled={!prevPage}
                    onClick={() => prevPage && handleSelectPage(prevPage)}
                    className="btn-blush flex min-h-[44px] items-center gap-2 rounded-2xl px-4 py-2 text-sm font-medium disabled:opacity-40 disabled:pointer-events-none"
                  >
                    <ChevronLeft className="h-4 w-4 text-[#805C68]" />
                    <span>{prevPage ? `Prev · ${String(prevPage).padStart(2, '0')}` : 'Start'}</span>
                  </button>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleSelectPage(NAV_IDS.dashboard)}
                      className="btn-blush flex min-h-[44px] items-center gap-1.5 rounded-2xl px-4 py-2 text-xs font-medium text-[#76656D] hover:text-[#59464B]"
                    >
                      <Home className="h-3.5 w-3.5 text-[#805C68]" />
                      Dashboard
                    </button>
                    <button
                      type="button"
                      onClick={onSurpriseMe}
                      className="btn-blush flex min-h-[44px] items-center gap-1.5 rounded-2xl px-4 py-2 text-xs font-medium text-[#805C68]"
                    >
                      <Shuffle className="h-3.5 w-3.5 text-[#C5A77B]" />
                      Surprise
                    </button>
                  </div>

                  <button
                    type="button"
                    disabled={!nextPage}
                    onClick={() => nextPage && handleSelectPage(nextPage)}
                    className="btn-rosewood flex min-h-[44px] items-center gap-2 rounded-2xl px-5 py-2 text-sm font-medium disabled:opacity-40 disabled:pointer-events-none"
                  >
                    <span>{nextPage ? `Next · ${String(nextPage).padStart(2, '0')}` : 'End of Diary'}</span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </nav>
              </>
            ) : (
              <div className="animate-soft-enter">{children}</div>
            )}
          </div>
        </main>
      </div>

      {/* Mobile Bottom Navigation Bar (Compact 56px height in Diary mode) */}
      {activeSection === 'diary' && (
        <nav
          aria-label="Mobile quick bar"
          className="lg:hidden fixed bottom-0 left-0 right-0 z-40 h-14 border-t border-[#E9D9D0] bg-[#FFFCF8]/92 backdrop-blur-md"
        >
          <div className="grid h-full grid-cols-5 items-center">
            <button
              type="button"
              onClick={() => prevPage && handleSelectPage(prevPage)}
              disabled={!prevPage}
              className="flex h-full flex-col items-center justify-center text-[10px] text-[#76656D] disabled:opacity-35"
            >
              <ChevronLeft className="h-4 w-4" />
              <span>Prev</span>
            </button>
            <button
              type="button"
              onClick={() => handleSelectPage(NAV_IDS.dashboard)}
              className="flex h-full flex-col items-center justify-center text-[10px] font-medium text-[#59464B]"
            >
              <Home className="h-4 w-4 text-[#805C68]" />
              <span>Hub</span>
            </button>
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="flex h-full flex-col items-center justify-center text-[10px] text-[#76656D]"
            >
              <Search className="h-4 w-4" />
              <span>Search</span>
            </button>
            <button
              type="button"
              onClick={onSurpriseMe}
              className="flex h-full flex-col items-center justify-center text-[10px] text-[#805C68]"
            >
              <Shuffle className="h-4 w-4" />
              <span>Surprise</span>
            </button>
            <button
              type="button"
              onClick={() => nextPage && handleSelectPage(nextPage)}
              disabled={!nextPage}
              className="flex h-full flex-col items-center justify-center text-[10px] font-semibold text-[#805C68] disabled:opacity-35"
            >
              <ChevronRight className="h-4 w-4" />
              <span>Next</span>
            </button>
          </div>
        </nav>
      )}

      {/* Unified Slide-Over Navigation Drawer Overlay (Desktop + Mobile) */}
      <div
        id="ushmi-nav-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="USHMI.exe full navigation drawer"
        aria-hidden={!drawerOpen}
        className={`fixed inset-0 z-50 flex transition-[opacity,visibility] duration-200 ${
          drawerOpen ? 'visible pointer-events-auto opacity-100' : 'invisible pointer-events-none opacity-0'
        }`}
      >
        {/* Outside tap backdrop */}
        <div
          data-testid="drawer-backdrop"
          onClick={handleCloseDrawer}
          className="fixed inset-0 bg-[#59464B]/40"
          aria-hidden="true"
        />

        {/* Slide-over Drawer Panel */}
        <div
          className={`relative z-10 flex h-full w-80 sm:w-96 max-w-[88vw] flex-col border-r border-[#E9D9D0] bg-[#FFFCF8] shadow-2xl transition-transform duration-200 ease-out ${
            drawerOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          {/* Drawer Header & Diary Progress */}
          <div className="border-b border-[#E9D9D0] p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-heading text-lg font-semibold text-[#59464B]">
                  USHMI.exe Directory
                </div>
                <div className="text-xs text-[#76656D] tabular-nums">
                  Diary Progress: {visitedIds.length} / {PAGES.length} ({progressPct}%)
                </div>
              </div>
              <button
                type="button"
                onClick={handleCloseDrawer}
                aria-label="Close navigation menu"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E9D9D0] bg-[#F7F2EC] text-[#76656D] hover:text-[#59464B] hover:border-[#B58B9A]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#EFE5E9]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#805C68] via-[#B58B9A] to-[#C5A77B] transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>

            {/* Quick Nav Grid inside Drawer */}
            <div className="grid grid-cols-2 gap-1.5 pt-1 text-xs">
              <button
                type="button"
                onClick={() => handleSelectPage(NAV_IDS.dashboard)}
                className="btn-blush flex items-center justify-center gap-1.5 rounded-xl px-2.5 py-2 font-medium"
              >
                <Home className="h-3.5 w-3.5 text-[#805C68]" />
                Dashboard
              </button>
              <button
                type="button"
                onClick={() => handleSelectPage(NAV_IDS.letters)}
                className="btn-blush flex items-center justify-center gap-1.5 rounded-xl px-2.5 py-2 font-medium"
              >
                Letters
              </button>
              <button
                type="button"
                onClick={() => handleSelectPage(NAV_IDS.compliments)}
                className="btn-blush flex items-center justify-center gap-1.5 rounded-xl px-2.5 py-2 font-medium"
              >
                Compliments
              </button>
              <button
                type="button"
                onClick={() => handleSelectPage(NAV_IDS.secretRoom)}
                className="btn-blush flex items-center justify-center gap-1.5 rounded-xl px-2.5 py-2 font-medium"
              >
                Secret Room
              </button>
              <button
                type="button"
                onClick={handleOpenNovelSection}
                className={`col-span-2 flex items-center justify-between rounded-xl border px-3 py-2 font-semibold transition-colors ${
                  activeSection === 'novel'
                    ? 'border-[#805C68] bg-[#805C68] text-[#FFFCF8]'
                    : 'border-[#C5A77B]/65 bg-[#EFE5E9]/70 text-[#59464B] hover:border-[#805C68]'
                }`}
              >
                <span className="flex items-center gap-1.5">
                  <BookOpen
                    className={`h-3.5 w-3.5 ${
                      activeSection === 'novel' ? 'text-[#FFFCF8]' : 'text-[#805C68]'
                    }`}
                  />
                  Novel
                </span>
                <span
                  className={`text-[11px] font-medium tabular-nums ${
                    activeSection === 'novel' ? 'text-[#E9D9D0]' : 'text-[#76656D]'
                  }`}
                >
                  {novelBookmarkedChapter
                    ? `Ch ${String(novelBookmarkedChapter).padStart(2, '0')} saved · ${novelReadCount}/46`
                    : `46 Chapters · ${novelReadCount}/46`}
                </span>
              </button>
              <button
                type="button"
                onClick={() => handleSelectPage(NAV_IDS.birthdayGarden)}
                className={`col-span-2 flex items-center justify-between rounded-xl border px-3 py-2 font-semibold transition-colors ${
                  activeSection === 'diary' && currentPage.chapterId === 'birthday-universe'
                    ? 'border-[#C5A477] bg-[#F8F1E7] text-[#493746]'
                    : 'border-[#C5A77B]/50 bg-[#FFF9F0]/80 text-[#493746] hover:border-[#C5A477]'
                }`}
              >
                <span className="flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5 text-[#C5A477]" />
                  Birthday Garden
                </span>
                <span className="text-[11px] font-medium text-[#76566A]">
                  28 Pages · Ch 07
                </span>
              </button>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  onSurpriseMe();
                  setDrawerOpen(false);
                }}
                className="btn-blush flex flex-1 items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-medium"
              >
                <Shuffle className="h-3.5 w-3.5 text-[#805C68]" />
                Surprise Page
              </button>
              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  setSearchOpen(true);
                }}
                aria-label="Search pages from drawer"
                className="btn-blush flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-medium"
              >
                <Search className="h-3.5 w-3.5 text-[#805C68]" />
                Search
              </button>
            </div>

            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  setFavsOpen(true);
                }}
                className="btn-blush flex items-center justify-center gap-1.5 rounded-xl px-2.5 py-2 text-xs font-medium whitespace-nowrap"
              >
                <Bookmark className="h-3.5 w-3.5 text-[#805C68] shrink-0" />
                Saved ({favouriteIds.length})
              </button>
              <button
                type="button"
                onClick={() => handleSelectPage(NAV_IDS.emergencyLove)}
                className="btn-rosewood flex items-center justify-center gap-1.5 rounded-xl px-2.5 py-2 text-xs font-medium whitespace-nowrap"
              >
                <Sparkles className="h-3.5 w-3.5 shrink-0" />
                Emergency Love
              </button>
            </div>
          </div>

          {/* All 6 Chapters & Pages */}
          <div className="flex-1 overflow-y-auto p-3 space-y-2">
            {CHAPTERS.map((chap) => {
              const chapPages = PAGES.filter((p) => p.chapterId === chap.id);
              const isOpen = expandedChapter === chap.id;
              return (
                <div
                  key={chap.id}
                  className="rounded-2xl border border-[#E9D9D0] bg-[#F7F2EC]/60"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setExpandedChapter(isOpen ? '' : chap.id)}
                    className="flex w-full items-center justify-between px-3.5 py-2.5 text-left"
                  >
                    <div>
                      <div className="text-[11px] font-medium text-[#76656D] tabular-nums">
                        Chapter {chap.number} · {chap.startPage}–{chap.endPage}
                      </div>
                      <div className="font-heading text-sm font-semibold text-[#59464B]">
                        {chap.title}
                      </div>
                    </div>
                    <ChevronDown
                      className={`h-4 w-4 text-[#76656D] transition-transform ${
                        isOpen ? 'rotate-180 text-[#805C68]' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="border-t border-[#E9D9D0]/70 px-2 py-1.5 space-y-0.5 bg-[#FFFCF8]/75 rounded-b-2xl">
                      {chapPages.map((p) => {
                        const active = p.id === currentPage.id;
                        const visited = visitedIds.includes(p.id);
                        return (
                          <button
                            key={p.id}
                            type="button"
                            onClick={() => handleSelectPage(p.id)}
                            className={`flex w-full items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-left text-xs transition-colors ${
                              active
                                ? 'bg-[#805C68] text-[#FFFCF8] font-medium shadow-xs'
                                : 'text-[#76656D] hover:bg-[#EFE5E9]/80 hover:text-[#59464B]'
                            }`}
                          >
                            <span className="flex items-center gap-2 truncate">
                              <span
                                className={`tabular-nums text-[11px] w-5 shrink-0 ${
                                  active ? 'text-[#E9D9D0]' : 'text-[#B58B9A]'
                                }`}
                              >
                                {String(p.id).padStart(2, '0')}
                              </span>
                              <span className="truncate">{p.title}</span>
                            </span>
                            <span className="flex items-center gap-1 shrink-0">
                              {p.isSecret && (
                                <Lock
                                  className={`h-3 w-3 ${
                                    active ? 'text-[#E9D9D0]' : 'text-[#C5A77B]'
                                  }`}
                                />
                              )}
                              {visited && !active && (
                                <span className="text-[10px] font-semibold text-[#805C68]">✓</span>
                              )}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Search Modal */}
      {searchOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Search pages"
          className="fixed inset-0 z-50 flex items-start justify-center bg-[#59464B]/35 p-4 pt-16 backdrop-blur-xs"
        >
          <div className="ivory-card w-full max-w-xl p-5 shadow-2xl">
            <div className="flex items-center justify-between gap-3 border-b border-[#E9D9D0] pb-3">
              <div className="flex flex-1 items-center gap-2.5">
                <Search className="h-4 w-4 text-[#805C68]" />
                <label htmlFor="page-search-input" className="sr-only">
                  Search any of the {PAGES.length} pages
                </label>
                <input
                  id="page-search-input"
                  autoFocus
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={`Search page title, number (1-${PAGES.length}), coke zero, wallpaper, gudboi, 67...`}
                  className="w-full bg-transparent text-sm text-[#59464B] placeholder:text-[#76656D]/70 focus:outline-none"
                />
              </div>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="flex h-9 w-9 items-center justify-center rounded-xl text-[#76656D] hover:bg-[#EFE5E9]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-3 max-h-80 overflow-y-auto space-y-1">
              {searchResults.length === 0 ? (
                <div className="py-8 text-center text-sm text-[#76656D]">
                  Kuch nhi mila is keyword pe broo — try “coke zero”, “wallpaper”, “gudboi”, “be mine”, or “67”.
                </div>
              ) : (
                searchResults.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => handleSelectPage(p.id)}
                    className="flex w-full items-start justify-between gap-3 rounded-2xl px-3 py-2.5 text-left hover:bg-[#EFE5E9]/70 transition-colors"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-semibold tabular-nums text-[#805C68]">
                          #{String(p.id).padStart(2, '0')}
                        </span>
                        <span className="truncate text-sm font-medium text-[#59464B]">
                          {p.title}
                        </span>
                      </div>
                      <p className="mt-0.5 truncate text-xs text-[#76656D]">{p.subtitle}</p>
                    </div>
                    <span className="shrink-0 text-[11px] text-[#B58B9A]">
                      {p.chapterTitle}
                    </span>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* Keepsakes / Favourites Drawer */}
      {favsOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Saved keepsakes and favourites"
          className="fixed inset-0 z-50 flex justify-end bg-[#59464B]/35 backdrop-blur-xs"
        >
          <div className="flex h-full w-full max-w-md flex-col border-l border-[#E9D9D0] bg-[#FFFCF8] p-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#E9D9D0] pb-4">
              <div>
                <h2 className="font-heading text-2xl font-semibold text-[#59464B]">
                  Keepsakes & Favourites
                </h2>
                <p className="text-xs text-[#76656D]">
                  {favouritePages.length} saved pages · stored locally in your browser
                </p>
              </div>
              <button
                type="button"
                onClick={() => setFavsOpen(false)}
                aria-label="Close keepsakes"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E9D9D0] text-[#76656D] hover:text-[#59464B]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 flex-1 overflow-y-auto space-y-2">
              {favouritePages.length === 0 ? (
                <div className="rounded-2xl border border-[#E9D9D0] bg-[#F7F2EC] p-6 text-center text-sm text-[#76656D]">
                  Abhi koi page save nhi kiya hai madam. Upar “Save Page” pe tap kr ke apne favourite pages yahan rakh skti ho.
                </div>
              ) : (
                favouritePages.map((p) => (
                  <div
                    key={p.id}
                    className="flex items-center justify-between gap-2 rounded-2xl border border-[#E9D9D0] bg-[#EFE5E9]/45 p-3"
                  >
                    <button
                      type="button"
                      onClick={() => handleSelectPage(p.id)}
                      className="min-w-0 flex-1 text-left"
                    >
                      <div className="text-[11px] font-medium text-[#805C68]">
                        Page {String(p.id).padStart(2, '0')} · {p.chapterTitle}
                      </div>
                      <div className="truncate text-sm font-medium text-[#59464B]">{p.title}</div>
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleFavourite(p.id)}
                      aria-label={`Remove ${p.title} from favourites`}
                      className="flex h-9 w-9 items-center justify-center rounded-xl text-[#805C68] hover:bg-[#E9D9D0]/60"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ))
              )}
            </div>

            <div className="mt-4 border-t border-[#E9D9D0] pt-4 flex items-center gap-2">
              <button
                type="button"
                onClick={() => window.print()}
                className="btn-blush flex flex-1 min-h-[42px] items-center justify-center gap-2 rounded-2xl px-4 py-2 text-xs font-medium"
              >
                <Printer className="h-3.5 w-3.5 text-[#805C68]" />
                Print Current Page
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
