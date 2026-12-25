import { useCallback, useEffect, useState } from 'react';
import { PAGES, getPageIdBySlug } from './data/pages';
import { StarfieldCanvas } from './components/StarfieldCanvas';
import { ConfettiBurst } from './components/ConfettiOverlay';
import { LayoutShell } from './components/LayoutShell';
import { BackgroundMusicPlayer } from './components/BackgroundMusicPlayer';
import {
  AppearanceAndSmilePage,
  BeMinePage,
  CharacterDbPage,
  CulinaryFilesPage,
  EditorialPage,
  GudboiBadgePage,
  HerBoliPage,
  InsideBanterPage,
  LetterLibraryPage,
  LetterPage,
  LockedLetterPage,
  VerbatimLetterPage,
  VoiceWavePage,
  WallpaperScenePage,
} from './components/PageViews/EditorialAndCharacterPages';
import { AppearanceWorshipPage } from './components/PageViews/AppearanceWorshipPage';
import { SareeWorshipPage } from './components/PageViews/SareeWorshipPage';
import {
  AwardPage,
  BlushingMeterPage,
  CertificatePage,
  ComplaintBoxPage,
  ComplimentFactoryPage,
  CourtPage,
  DailyComplimentPage,
  EgoMachinePage,
  FlipCardsPage,
  FlirtingMachinePage,
  ReasonsExplorerPage,
  RoastGeneratorPage,
  SystemWarningsPage,
} from './components/PageViews/GeneratorAndRoastPages';
import {
  CatchComplimentGame,
  EmergencyLovePage,
  FortuneTellerPage,
  LoveCalculatorPage,
  MemoryVaultPage,
  MidnightRoulettePage,
  MidnightTerminalPage,
  MoodBoosterPage,
  OpenWhenPage,
  PeriodCarePage,
  QuizPage,
  RainyChaiPage,
  RandomLovePage,
  SecretButtonPage,
  SecretRoomPage,
  StrangerGamePage,
  TreasureHuntPage,
  WordVaultPage,
} from './components/PageViews/GamesAndInteractivePages';
import {
  BatteryAndCameraPage,
  DashboardPage,
  DonutDatePage,
  FinalePage,
  HaircutRevealPage,
  MorningNightPage,
  NanoAnd67Page,
  NotificationChatPage,
  TimersPage,
  WelcomePage,
} from './components/PageViews/MilestoneAndFinalePages';
import { playSoftTone } from './utils/sound';
import { pickRandomIndex } from './utils/timeAndMath';
import { NOVEL_CHAPTERS } from './data/novelChapters';
import {
  clampNovelChapter,
  computeNovelStats,
  parseAppRoute,
  toggleNovelReadChapter,
} from './utils/novelState';
import { NovelSection, NovelTextSize } from './components/NovelSection';
import { GoldenFlowerSignature } from './components/BirthdayUniverse/GoldenFlowerSignature';
import { MegaBirthdayWishView } from './components/BirthdayUniverse/MegaBirthdayWishView';
import { FlowerGarden64View } from './components/BirthdayUniverse/FlowerGarden64View';
import { Reasons100View } from './components/BirthdayUniverse/Reasons100View';
import {
  BirthdayCakeView,
  BalloonPopGameView,
  LoveQuizExaminationView,
} from './components/BirthdayUniverse/BirthdayGamesAndActivities';
import {
  PoemsForUshmiView,
  WishesAroundTheWorldView,
  MusicPlaylistsView,
} from './components/BirthdayUniverse/PoemsAndWishesView';
import {
  WaxSealedEnvelopeView,
  GratitudeWallView,
  FutureDreamsView,
  LittleThingsView,
  BirthdayFortuneView,
  Compliments10View,
  AppreciationGardenView,
  LetterForDifficultDayView,
  NotesJarView,
  StarrySkyWishesView,
  BirthdayBucketListView,
  MemoryLaneView,
  LettersSeasonsView,
  BottleAndButterfliesView,
  BirthdayJournalView,
  HiddenGardenDoorView,
  FireworksFinaleView,
  FinalSurpriseGiftBoxView,
} from './components/BirthdayUniverse/KeepsakesAndSurprisesView';
import { BirthdayUniverseHub } from './components/BirthdayUniverse/BirthdayUniverseHub';

function getInitialRoute() {
  if (typeof window === 'undefined') {
    return { section: 'diary' as const, pageId: 1 };
  }
  return parseAppRoute(
    window.location.hash,
    window.location.search,
    PAGES,
    NOVEL_CHAPTERS.length
  );
}

function readStoredNumber(key: string): number | null {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    const num = Number(raw);
    return Number.isInteger(num) ? num : null;
  } catch {
    return null;
  }
}

function readStoredTextSize(): NovelTextSize {
  try {
    const raw = localStorage.getItem('ushmi_novel_text_size');
    if (raw === 'sm' || raw === 'md' || raw === 'lg') return raw;
    return 'md';
  } catch {
    return 'md';
  }
}

function readStoredIds(key: string, fallback: number[]): number[] {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'number') : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [initialRoute] = useState(() => getInitialRoute());
  const [activeSection, setActiveSection] = useState<'diary' | 'novel'>(() => initialRoute.section);
  const [novelView, setNovelView] = useState<'index' | 'chapter'>(() =>
    initialRoute.section === 'novel' ? initialRoute.novelView : 'index'
  );
  const [novelChapterNumber, setNovelChapterNumber] = useState<number>(() =>
    initialRoute.section === 'novel' ? initialRoute.novelChapterNumber : 1
  );
  const [novelReadChapters, setNovelReadChapters] = useState<number[]>(() =>
    readStoredIds('ushmi_novel_read_chapters', [])
  );
  const [novelBookmarkedChapter, setNovelBookmarkedChapter] = useState<number | null>(() => {
    const stored = readStoredNumber('ushmi_novel_bookmark');
    return stored !== null && stored >= 1 && stored <= NOVEL_CHAPTERS.length ? stored : null;
  });
  const [novelTextSize, setNovelTextSize] = useState<NovelTextSize>(() => readStoredTextSize());

  const [currentPageId, setCurrentPageId] = useState<number>(() =>
    initialRoute.section === 'diary' ? initialRoute.pageId : 1
  );
  const [visitedIds, setVisitedIds] = useState<number[]>(() => {
    const initialId = initialRoute.section === 'diary' ? initialRoute.pageId : 1;
    const stored = readStoredIds('ushmi_visited_pages', [1]);
    return stored.includes(initialId) ? stored : [...stored, initialId];
  });
  const [favouriteIds, setFavouriteIds] = useState<number[]>(() =>
    readStoredIds('ushmi_favourite_pages', [
      getPageIdBySlug('welcome', 1),
      getPageIdBySlug('donut-date', 28),
      getPageIdBySlug('dil-khush-ho-gya', 58),
      getPageIdBySlug('final-letter', 81),
    ])
  );
  const [emergencyCount, setEmergencyCount] = useState<number>(() => {
    try {
      return Number(localStorage.getItem('ushmi_emergency_count') || '0');
    } catch {
      return 0;
    }
  });
  const [soundEnabled, setSoundEnabled] = useState<boolean>(false);
  const [confettiTrigger, setConfettiTrigger] = useState<number>(0);

  const currentPage = PAGES.find((p) => p.id === currentPageId) || PAGES[0];
  const novelStats = computeNovelStats(
    NOVEL_CHAPTERS,
    novelReadChapters,
    novelBookmarkedChapter
  );

  const handlePlayTone = useCallback(
    (kind: 'click' | 'chime' | 'success' | 'alert' = 'click') => {
      playSoftTone(soundEnabled, kind);
    },
    [soundEnabled]
  );

  const triggerConfetti = useCallback(() => {
    setConfettiTrigger((c) => c + 1);
  }, []);

  const navigateTo = useCallback((pageId: number) => {
    const clamped = Math.max(1, Math.min(PAGES.length, pageId));
    const target = PAGES.find((p) => p.id === clamped) || PAGES[0];
    setActiveSection('diary');
    setCurrentPageId(clamped);

    if (typeof window !== 'undefined') {
      const nextHash = `#/page/${clamped}/${target.slug}`;
      if (window.location.hash !== nextHash) {
        window.history.pushState({ section: 'diary', pageId: clamped }, '', nextHash);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    setVisitedIds((prev) => {
      if (prev.includes(clamped)) return prev;
      const next = [...prev, clamped];
      try {
        localStorage.setItem('ushmi_visited_pages', JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const openNovel = useCallback((chapterNumber?: number) => {
    setActiveSection('novel');
    if (typeof chapterNumber === 'number') {
      const clamped = clampNovelChapter(chapterNumber, NOVEL_CHAPTERS.length);
      setNovelView('chapter');
      setNovelChapterNumber(clamped);
      if (typeof window !== 'undefined') {
        const nextHash = `#/novel/chapter/${clamped}`;
        if (window.location.hash !== nextHash) {
          window.history.pushState({ section: 'novel', chapter: clamped }, '', nextHash);
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } else {
      setNovelView('index');
      if (typeof window !== 'undefined') {
        const nextHash = '#/novel';
        if (window.location.hash !== nextHash) {
          window.history.pushState({ section: 'novel', view: 'index' }, '', nextHash);
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  }, []);

  const handleToggleNovelBookmark = useCallback((chapterNumber: number) => {
    const clamped = clampNovelChapter(chapterNumber, NOVEL_CHAPTERS.length);
    setNovelBookmarkedChapter((prev) => {
      const next = prev === clamped ? null : clamped;
      try {
        if (next === null) {
          localStorage.removeItem('ushmi_novel_bookmark');
        } else {
          localStorage.setItem('ushmi_novel_bookmark', String(next));
        }
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const handleClearNovelBookmark = useCallback(() => {
    setNovelBookmarkedChapter(null);
    try {
      localStorage.removeItem('ushmi_novel_bookmark');
    } catch {
      // ignore
    }
  }, []);

  const handleToggleNovelRead = useCallback((chapterNumber: number) => {
    setNovelReadChapters((prev) => {
      const next = toggleNovelReadChapter(prev, chapterNumber);
      try {
        localStorage.setItem('ushmi_novel_read_chapters', JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const handleChangeNovelTextSize = useCallback((size: NovelTextSize) => {
    setNovelTextSize(size);
    try {
      localStorage.setItem('ushmi_novel_text_size', size);
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    const onHashOrPop = () => {
      const route = parseAppRoute(
        window.location.hash,
        window.location.search,
        PAGES,
        NOVEL_CHAPTERS.length
      );
      if (route.section === 'novel') {
        setActiveSection('novel');
        setNovelView(route.novelView);
        setNovelChapterNumber(route.novelChapterNumber);
        return;
      }
      setActiveSection('diary');
      setCurrentPageId(route.pageId);
      setVisitedIds((prev) => (prev.includes(route.pageId) ? prev : [...prev, route.pageId]));
    };
    window.addEventListener('hashchange', onHashOrPop);
    window.addEventListener('popstate', onHashOrPop);
    return () => {
      window.removeEventListener('hashchange', onHashOrPop);
      window.removeEventListener('popstate', onHashOrPop);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (activeSection === 'novel') {
        if (novelView === 'chapter') {
          if (e.key === 'ArrowRight' && e.altKey && novelChapterNumber < NOVEL_CHAPTERS.length) {
            openNovel(novelChapterNumber + 1);
          } else if (e.key === 'ArrowLeft' && e.altKey && novelChapterNumber > 1) {
            openNovel(novelChapterNumber - 1);
          }
        }
        return;
      }
      if (currentPage.layoutType === 'catch-game') return;
      if (e.key === 'ArrowRight' && e.altKey && currentPageId < PAGES.length) {
        navigateTo(currentPageId + 1);
      } else if (e.key === 'ArrowLeft' && e.altKey && currentPageId > 1) {
        navigateTo(currentPageId - 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    activeSection,
    currentPage.layoutType,
    currentPageId,
    navigateTo,
    novelChapterNumber,
    novelView,
    openNovel,
  ]);

  const toggleFavourite = useCallback((pageId: number) => {
    setFavouriteIds((prev) => {
      const next = prev.includes(pageId)
        ? prev.filter((id) => id !== pageId)
        : [...prev, pageId];
      try {
        localStorage.setItem('ushmi_favourite_pages', JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const handleSurpriseMe = useCallback(() => {
    handlePlayTone('chime');
    const idx = pickRandomIndex(PAGES.length, currentPageId - 1);
    navigateTo(PAGES[idx].id);
  }, [currentPageId, handlePlayTone, navigateTo]);

  const incrementEmergency = useCallback(() => {
    setEmergencyCount((prev) => {
      const next = prev + 1;
      try {
        localStorage.setItem('ushmi_emergency_count', String(next));
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const renderPage = () => {
    const commonMilestone = {
      page: currentPage,
      visitedIds,
      favouriteIds,
      emergencyCount,
      isFavourite: favouriteIds.includes(currentPage.id),
      onToggleFavourite: toggleFavourite,
      onNavigate: navigateTo,
      onTriggerConfetti: triggerConfetti,
      onPlayTone: handlePlayTone,
    };

    const commonGame = {
      page: currentPage,
      emergencyCount,
      onIncrementEmergency: incrementEmergency,
      onTriggerConfetti: triggerConfetti,
      onPlayTone: handlePlayTone,
    };

    const commonGen = {
      page: currentPage,
      onTriggerConfetti: triggerConfetti,
      onPlayTone: handlePlayTone,
    };

    switch (currentPage.layoutType) {
      case 'welcome':
        return <WelcomePage {...commonMilestone} />;
      case 'dashboard':
        return <DashboardPage {...commonMilestone} />;
      case 'donut-date':
        return <DonutDatePage {...commonMilestone} />;
      case 'haircut-reveal':
        return <HaircutRevealPage {...commonMilestone} />;
      case 'nano-67':
        return <NanoAnd67Page {...commonMilestone} />;
      case 'battery-camera':
        return <BatteryAndCameraPage {...commonMilestone} />;
      case 'notification-chat':
        return <NotificationChatPage {...commonMilestone} />;
      case 'morning-night':
        return <MorningNightPage {...commonMilestone} />;
      case 'timers':
        return <TimersPage {...commonMilestone} />;
      case 'finale':
        return <FinalePage {...commonMilestone} />;

      case 'character-db':
        return <CharacterDbPage {...commonMilestone} />;
      case 'her-boli':
        return <HerBoliPage {...commonMilestone} />;
      case 'gudboi-badge':
        return <GudboiBadgePage {...commonMilestone} />;
      case 'wallpaper-scene':
        return <WallpaperScenePage {...commonMilestone} />;
      case 'inside-banter':
        return <InsideBanterPage {...commonMilestone} />;
      case 'be-mine':
        return <BeMinePage {...commonMilestone} />;
      case 'voice-wave':
        return <VoiceWavePage {...commonMilestone} />;
      case 'culinary-files':
        return <CulinaryFilesPage {...commonMilestone} />;
      case 'appearance-appreciation':
        return <AppearanceWorshipPage {...commonMilestone} />;
      case 'saree-wala-scene':
        return <SareeWorshipPage {...commonMilestone} />;
      case 'smile-department':
        return <AppearanceAndSmilePage {...commonMilestone} />;
      case 'letter':
      case 'reassurance-wall':
        return <LetterPage {...commonMilestone} />;
      case 'verbatim-letter':
        return <VerbatimLetterPage {...commonMilestone} />;
      case 'letter-library':
        return <LetterLibraryPage {...commonMilestone} />;
      case 'locked-letter':
        return <LockedLetterPage {...commonMilestone} />;

      case 'roast-generator':
        return <RoastGeneratorPage {...commonGen} />;
      case 'award':
        return <AwardPage {...commonGen} />;
      case 'certificate':
        return <CertificatePage {...commonGen} />;
      case 'flip-cards':
        return <FlipCardsPage {...commonGen} />;
      case 'complaint-box':
        return <ComplaintBoxPage {...commonGen} />;
      case 'court':
        return <CourtPage {...commonGen} />;
      case 'ego-machine':
        return <EgoMachinePage {...commonGen} />;
      case 'system-warnings':
        return <SystemWarningsPage {...commonGen} />;
      case 'compliment-factory':
        return <ComplimentFactoryPage {...commonGen} />;
      case 'reasons-explorer':
        return <ReasonsExplorerPage {...commonGen} />;
      case 'flirting-machine':
        return <FlirtingMachinePage {...commonGen} />;
      case 'blushing-meter':
        return <BlushingMeterPage {...commonGen} />;
      case 'daily-compliment':
        return <DailyComplimentPage {...commonGen} />;

      case 'random-love':
        return <RandomLovePage {...commonGame} />;
      case 'mood-booster':
        return <MoodBoosterPage {...commonGame} />;
      case 'roulette':
        return <MidnightRoulettePage {...commonGame} />;
      case 'quiz':
        return <QuizPage {...commonGame} />;
      case 'secret-button':
        return <SecretButtonPage {...commonGame} />;
      case 'fortune':
        return <FortuneTellerPage {...commonGame} />;
      case 'love-calculator':
        return <LoveCalculatorPage {...commonGame} />;
      case 'catch-game':
        return <CatchComplimentGame {...commonGame} />;
      case 'memory-vault':
        return <MemoryVaultPage {...commonGame} />;
      case 'secret-room':
        return <SecretRoomPage {...commonGame} />;
      case 'terminal':
        return <MidnightTerminalPage {...commonGame} />;
      case 'emergency-love':
        return <EmergencyLovePage {...commonGame} />;
      case 'period-care':
        return <PeriodCarePage {...commonGame} />;
      case 'rainy-chai':
        return <RainyChaiPage {...commonGame} />;
      case 'open-when':
        return <OpenWhenPage {...commonGame} />;
      case 'word-vault':
        return <WordVaultPage {...commonGame} />;
      case 'treasure-hunt':
        return <TreasureHuntPage {...commonGame} />;
      case 'stranger-game':
        return <StrangerGamePage {...commonGame} />;

      // CHAPTER 7: BIRTHDAY UNIVERSE & GARDEN OF FLOWERS
      case 'birthday-mega-wish':
        return (
          <MegaBirthdayWishView
            page={currentPage}
            onNavigate={navigateTo}
            onPlayTone={handlePlayTone}
            onTriggerConfetti={triggerConfetti}
          />
        );
      case 'birthday-garden-64':
        return (
          <FlowerGarden64View
            page={currentPage}
            onNavigate={navigateTo}
            onPlayTone={handlePlayTone}
            onTriggerConfetti={triggerConfetti}
          />
        );
      case 'birthday-reasons-100':
        return (
          <Reasons100View
            page={currentPage}
            onNavigate={navigateTo}
            onPlayTone={handlePlayTone}
            onTriggerConfetti={triggerConfetti}
          />
        );
      case 'birthday-cake':
        return (
          <BirthdayCakeView
            page={currentPage}
            onNavigate={navigateTo}
            onPlayTone={handlePlayTone}
            onTriggerConfetti={triggerConfetti}
          />
        );
      case 'birthday-balloons':
        return (
          <BalloonPopGameView
            page={currentPage}
            onNavigate={navigateTo}
            onPlayTone={handlePlayTone}
            onTriggerConfetti={triggerConfetti}
          />
        );
      case 'birthday-quiz':
        return (
          <LoveQuizExaminationView
            page={currentPage}
            onNavigate={navigateTo}
            onPlayTone={handlePlayTone}
            onTriggerConfetti={triggerConfetti}
          />
        );
      case 'birthday-poems':
        return (
          <PoemsForUshmiView
            page={currentPage}
            onNavigate={navigateTo}
            onPlayTone={handlePlayTone}
            onTriggerConfetti={triggerConfetti}
          />
        );
      case 'birthday-world-wishes':
        return (
          <WishesAroundTheWorldView
            page={currentPage}
            onNavigate={navigateTo}
            onPlayTone={handlePlayTone}
            onTriggerConfetti={triggerConfetti}
          />
        );
      case 'birthday-playlists':
        return (
          <MusicPlaylistsView
            page={currentPage}
            onNavigate={navigateTo}
            onPlayTone={handlePlayTone}
          />
        );
      case 'birthday-wax-envelope':
        return (
          <WaxSealedEnvelopeView
            page={currentPage}
            onNavigate={navigateTo}
            onPlayTone={handlePlayTone}
            onTriggerConfetti={triggerConfetti}
          />
        );
      case 'birthday-gratitude':
        return (
          <GratitudeWallView
            page={currentPage}
            onNavigate={navigateTo}
            onPlayTone={handlePlayTone}
          />
        );
      case 'birthday-dreams':
        return (
          <FutureDreamsView
            page={currentPage}
            onNavigate={navigateTo}
            onPlayTone={handlePlayTone}
          />
        );
      case 'birthday-little-things':
        return (
          <LittleThingsView
            page={currentPage}
            onNavigate={navigateTo}
            onPlayTone={handlePlayTone}
          />
        );
      case 'birthday-fortune':
        return (
          <BirthdayFortuneView
            page={currentPage}
            onNavigate={navigateTo}
            onPlayTone={handlePlayTone}
            onTriggerConfetti={triggerConfetti}
          />
        );
      case 'birthday-compliments':
        return (
          <Compliments10View
            page={currentPage}
            onNavigate={navigateTo}
            onPlayTone={handlePlayTone}
            onTriggerConfetti={triggerConfetti}
          />
        );
      case 'birthday-appreciation-garden':
        return (
          <AppreciationGardenView
            page={currentPage}
            onNavigate={navigateTo}
            onPlayTone={handlePlayTone}
          />
        );
      case 'birthday-difficult-day':
        return (
          <LetterForDifficultDayView
            page={currentPage}
            onNavigate={navigateTo}
            onPlayTone={handlePlayTone}
          />
        );
      case 'birthday-notes-jar':
        return (
          <NotesJarView
            page={currentPage}
            onNavigate={navigateTo}
            onPlayTone={handlePlayTone}
          />
        );
      case 'birthday-starry-sky':
        return (
          <StarrySkyWishesView
            page={currentPage}
            onNavigate={navigateTo}
            onPlayTone={handlePlayTone}
            onTriggerConfetti={triggerConfetti}
          />
        );
      case 'birthday-bucket-list':
        return (
          <BirthdayBucketListView
            page={currentPage}
            onNavigate={navigateTo}
            onPlayTone={handlePlayTone}
          />
        );
      case 'birthday-memory-lane':
        return (
          <MemoryLaneView
            page={currentPage}
            onNavigate={navigateTo}
            onPlayTone={handlePlayTone}
          />
        );
      case 'birthday-seasons':
        return (
          <LettersSeasonsView
            page={currentPage}
            onNavigate={navigateTo}
            onPlayTone={handlePlayTone}
          />
        );
      case 'birthday-bottle':
        return (
          <BottleAndButterfliesView
            page={currentPage}
            onNavigate={navigateTo}
            onPlayTone={handlePlayTone}
            onTriggerConfetti={triggerConfetti}
          />
        );
      case 'birthday-journal':
        return (
          <BirthdayJournalView
            page={currentPage}
            onNavigate={navigateTo}
            onPlayTone={handlePlayTone}
          />
        );
      case 'birthday-hidden-door':
        return (
          <HiddenGardenDoorView
            page={currentPage}
            onNavigate={navigateTo}
            onPlayTone={handlePlayTone}
            onTriggerConfetti={triggerConfetti}
          />
        );
      case 'birthday-fireworks':
        return (
          <FireworksFinaleView
            page={currentPage}
            onNavigate={navigateTo}
            onPlayTone={handlePlayTone}
            onTriggerConfetti={triggerConfetti}
          />
        );
      case 'birthday-final-surprise':
        return (
          <FinalSurpriseGiftBoxView
            page={currentPage}
            onNavigate={navigateTo}
            onPlayTone={handlePlayTone}
            onTriggerConfetti={triggerConfetti}
          />
        );
      case 'birthday-hub':
        return (
          <BirthdayUniverseHub
            page={currentPage}
            onNavigate={navigateTo}
            onPlayTone={handlePlayTone}
          />
        );

      case 'editorial':
      default:
        return <EditorialPage {...commonMilestone} />;
    }
  };

  return (
    <div className="ethereal-canvas relative min-h-screen text-[#59464B]">
      <StarfieldCanvas />
      <ConfettiBurst trigger={confettiTrigger} />
      <LayoutShell
        activeSection={activeSection}
        currentPage={currentPage}
        visitedIds={visitedIds}
        favouriteIds={favouriteIds}
        novelBookmarkedChapter={novelBookmarkedChapter}
        novelReadCount={novelStats.readCount}
        soundEnabled={soundEnabled}
        onToggleSound={() => setSoundEnabled((s) => !s)}
        onNavigate={navigateTo}
        onOpenNovel={openNovel}
        onToggleFavourite={toggleFavourite}
        onSurpriseMe={handleSurpriseMe}
      >
        {activeSection === 'novel' ? (
          <NovelSection
            view={novelView}
            chapterNumber={novelChapterNumber}
            readChapters={novelReadChapters}
            bookmarkedChapter={novelBookmarkedChapter}
            stats={novelStats}
            textSize={novelTextSize}
            onChangeTextSize={handleChangeNovelTextSize}
            onOpenIndex={() => openNovel()}
            onOpenChapter={(chNum) => openNovel(chNum)}
            onToggleBookmark={handleToggleNovelBookmark}
            onClearBookmark={handleClearNovelBookmark}
            onToggleRead={handleToggleNovelRead}
            onBackToDiary={() => navigateTo(getPageIdBySlug('dashboard', 4))}
            onPlayTone={handlePlayTone}
          />
        ) : (
          renderPage()
        )}
      </LayoutShell>
      <GoldenFlowerSignature onPlayTone={handlePlayTone} onTriggerConfetti={triggerConfetti} />
      <BackgroundMusicPlayer />
    </div>
  );
}
