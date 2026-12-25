import React, { useState, useEffect, useMemo } from 'react';
import {
  Sparkles,
  BookOpen,
  RotateCcw,
  Search,
  Eye,
  CheckCircle2,
  X,
  Shuffle,
} from 'lucide-react';
import { FLOWER_GARDEN_LANGUAGES, LanguageFlower } from '../../data/birthdayPack';

interface FlowerGarden64ViewProps {
  page?: any;
  onNavigate?: (pageId: number) => void;
  onPlayTone?: (kind: 'click' | 'chime' | 'success' | 'alert') => void;
  onTriggerConfetti?: () => void;
}

export const FlowerGarden64View: React.FC<FlowerGarden64ViewProps> = ({
  onPlayTone,
  onTriggerConfetti,
}) => {
  const [bloomedIds, setBloomedIds] = useState<number[]>(() => {
    try {
      const stored = localStorage.getItem('ushmi_bloomed_flowers');
      return stored ? JSON.parse(stored) : [1, 2, 3, 19, 20]; // default initial blooms
    } catch {
      return [1, 2, 3, 19, 20];
    }
  });

  const [flippedIds, setFlippedIds] = useState<number[]>([]);
  const [journalOpen, setJournalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFlowerModal, setActiveFlowerModal] = useState<LanguageFlower | null>(null);

  // Save bloomed flowers to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('ushmi_bloomed_flowers', JSON.stringify(bloomedIds));
    } catch {
      // ignore
    }
  }, [bloomedIds]);

  const toggleBloom = (id: number) => {
    onPlayTone?.('chime');
    setBloomedIds((prev) => {
      const next = prev.includes(id) ? prev : [...prev, id];
      if (next.length === FLOWER_GARDEN_LANGUAGES.length && prev.length < FLOWER_GARDEN_LANGUAGES.length) {
        onTriggerConfetti?.();
      }
      return next;
    });
  };

  const toggleFlip = (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    onPlayTone?.('click');
    setFlippedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  // Button 1: Bloom the Garden (blooms all)
  const handleBloomAll = () => {
    onPlayTone?.('success');
    onTriggerConfetti?.();
    setBloomedIds(FLOWER_GARDEN_LANGUAGES.map((f) => f.id));
  };

  // Button 2: Discover a Language (finds an unbloomed flower and blooms it)
  const handleDiscoverLanguage = () => {
    const unbloomed = FLOWER_GARDEN_LANGUAGES.filter((f) => !bloomedIds.includes(f.id));
    if (unbloomed.length > 0) {
      const pick = unbloomed[Math.floor(Math.random() * unbloomed.length)];
      toggleBloom(pick.id);
      setActiveFlowerModal(pick);
    } else {
      // All are bloomed, pick random to highlight
      const pick = FLOWER_GARDEN_LANGUAGES[Math.floor(Math.random() * FLOWER_GARDEN_LANGUAGES.length)];
      setActiveFlowerModal(pick);
    }
  };

  // Button 3: Reveal All Petals (flips all bloomed to the transliteration & meaning side)
  const handleRevealAllPetals = () => {
    onPlayTone?.('chime');
    setFlippedIds(FLOWER_GARDEN_LANGUAGES.map((f) => f.id));
  };

  // Button 4: Surprise Me (picks a random flower and pops its detail modal)
  const handleSurpriseMe = () => {
    onPlayTone?.('chime');
    const pick = FLOWER_GARDEN_LANGUAGES[Math.floor(Math.random() * FLOWER_GARDEN_LANGUAGES.length)];
    if (!bloomedIds.includes(pick.id)) {
      setBloomedIds((prev) => [...prev, pick.id]);
    }
    setActiveFlowerModal(pick);
  };

  // Button 5: Reset
  const handleReset = () => {
    onPlayTone?.('alert');
    setBloomedIds([]);
    setFlippedIds([]);
  };

  const filteredFlowers = useMemo(() => {
    if (!searchQuery.trim()) return FLOWER_GARDEN_LANGUAGES;
    const q = searchQuery.toLowerCase();
    return FLOWER_GARDEN_LANGUAGES.filter(
      (f) =>
        f.language.toLowerCase().includes(q) ||
        f.nativeScript.toLowerCase().includes(q) ||
        f.transliteration.toLowerCase().includes(q) ||
        f.meaning.toLowerCase().includes(q) ||
        f.flowerName.toLowerCase().includes(q) ||
        String(f.id).includes(q)
    );
  }, [searchQuery]);

  const bloomPercentage = Math.round((bloomedIds.length / FLOWER_GARDEN_LANGUAGES.length) * 100);

  return (
    <div className="space-y-8 max-w-6xl mx-auto relative">
      {/* Falling Petals Background Simulation */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden opacity-25">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute animate-float-gentle text-[#C5A477] select-none text-2xl"
            style={{
              top: `${(i * 17) % 95}%`,
              left: `${(i * 23) % 92}%`,
              animationDelay: `${i * 0.7}s`,
              transform: `rotate(${i * 35}deg)`,
            }}
          >
            🌸
          </div>
        ))}
      </div>

      {/* Header Banner */}
      <div className="relative z-10 overflow-hidden rounded-3xl border border-[#C5A477]/40 bg-gradient-to-br from-[#FFF9F0] via-[#F8F1E7] to-[#E8D5BB]/60 p-6 sm:p-10 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-[#C5A477]/30 pb-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-[#73785B]">
              <span>❀</span>
              <span>A Garden Full of I Love Yous · 64 Languages</span>
            </div>
            <h1 className="mt-2 font-display text-2xl sm:text-4xl font-bold text-[#493746]">
              Garden of 60+ Languages
            </h1>
            <p className="mt-1 text-sm text-[#76566A] font-lora italic">
              "Because one language could never be wide enough to hold how much you are cherished."
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setJournalOpen(true)}
              className="flex items-center gap-1.5 rounded-2xl border border-[#C5A477] bg-[#493746] px-4 py-2.5 text-xs font-medium text-[#FFF9F0] shadow-md hover:bg-[#76566A] transition-all hover:scale-105 active:scale-95"
            >
              <BookOpen className="h-3.5 w-3.5 text-[#C5A477]" />
              Flower Journal ({bloomedIds.length}/{FLOWER_GARDEN_LANGUAGES.length})
            </button>
          </div>
        </div>

        {/* Progress & Stat line */}
        <div className="mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex-1 max-w-md">
            <div className="flex justify-between text-xs font-medium text-[#76566A] mb-1.5">
              <span>Garden Bloom Progress</span>
              <span className="font-semibold text-[#493746]">{bloomedIds.length} / {FLOWER_GARDEN_LANGUAGES.length} Flowers Bloomed ({bloomPercentage}%)</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-[#E8D5BB]/60">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#73785B] via-[#C5A477] to-[#805C68] transition-all duration-500"
                style={{ width: `${bloomPercentage}%` }}
              />
            </div>
          </div>

          {/* Action Buttons required by prompt: Bloom the Garden, Discover a Language, Reveal All Petals, Surprise Me, Reset */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleBloomAll}
              className="flex items-center gap-1.5 rounded-xl border border-[#C5A477]/50 bg-[#FFF9F0] px-3 py-1.5 text-xs font-semibold text-[#493746] hover:bg-[#E8D5BB]/60 transition-colors shadow-xs"
            >
              <Sparkles className="h-3 w-3 text-[#C5A477]" />
              Bloom the Garden
            </button>
            <button
              type="button"
              onClick={handleDiscoverLanguage}
              className="flex items-center gap-1.5 rounded-xl border border-[#C5A477]/50 bg-[#FFF9F0] px-3 py-1.5 text-xs font-semibold text-[#493746] hover:bg-[#E8D5BB]/60 transition-colors shadow-xs"
            >
              <Eye className="h-3 w-3 text-[#73785B]" />
              Discover a Language
            </button>
            <button
              type="button"
              onClick={handleRevealAllPetals}
              className="flex items-center gap-1.5 rounded-xl border border-[#C5A477]/50 bg-[#FFF9F0] px-3 py-1.5 text-xs font-semibold text-[#493746] hover:bg-[#E8D5BB]/60 transition-colors shadow-xs"
            >
              <span>🌸</span>
              Reveal All Petals
            </button>
            <button
              type="button"
              onClick={handleSurpriseMe}
              className="flex items-center gap-1.5 rounded-xl border border-[#C5A477]/50 bg-[#FFF9F0] px-3 py-1.5 text-xs font-semibold text-[#493746] hover:bg-[#E8D5BB]/60 transition-colors shadow-xs"
            >
              <Shuffle className="h-3 w-3 text-[#805C68]" />
              Surprise Me
            </button>
            <button
              type="button"
              onClick={handleReset}
              title="Reset unbloomed flowers"
              className="flex items-center gap-1 rounded-xl border border-[#E8D5BB] bg-[#FFF9F0] px-2.5 py-1.5 text-xs text-[#76566A] hover:bg-[#EFE5E9] transition-colors"
            >
              <RotateCcw className="h-3 w-3" />
              Reset
            </button>
          </div>
        </div>

        {/* Search bar inside header */}
        <div className="mt-5 flex items-center gap-2 rounded-2xl border border-[#C5A477]/40 bg-[#FFF9F0] px-3.5 py-2">
          <Search className="h-4 w-4 text-[#76566A]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search language, native script, flower or meaning (e.g. Urdu, Japanese, Spanish, Jasmine)..."
            className="w-full bg-transparent text-xs sm:text-sm text-[#493746] placeholder:text-[#76566A]/60 focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="text-xs text-[#76566A] hover:text-[#493746]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Flower Bed Grid (All 64 in specified order) */}
      <div className="relative z-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-4">
        {filteredFlowers.map((flower) => {
          const isBloomed = bloomedIds.includes(flower.id);
          const isFlipped = flippedIds.includes(flower.id);

          return (
            <div
              key={flower.id}
              onClick={() => {
                if (!isBloomed) toggleBloom(flower.id);
                else setActiveFlowerModal(flower);
              }}
              className={`group relative min-h-[170px] rounded-3xl border transition-all duration-300 cursor-pointer p-4 flex flex-col justify-between shadow-sm select-none ${
                isBloomed
                  ? 'border-[#C5A477]/50 bg-gradient-to-b from-[#FFF9F0] to-[#F8F1E7] hover:shadow-md hover:scale-[1.02]'
                  : 'border-[#E8D5BB]/70 bg-[#FFF9F0]/60 hover:bg-[#FFF9F0] hover:border-[#C5A477]'
              }`}
            >
              {/* Flower Number & Bloom status */}
              <div className="flex items-center justify-between text-[11px] text-[#76566A]">
                <span className="font-semibold tabular-nums text-[#C5A477]">
                  #{String(flower.id).padStart(2, '0')}
                </span>
                <span className="flex items-center gap-1 font-medium text-[10px]">
                  {isBloomed ? (
                    <span className="flex items-center gap-1 text-[#73785B]">
                      <CheckCircle2 className="h-3 w-3" />
                      Bloomed
                    </span>
                  ) : (
                    <span className="text-[#B58B9A] italic">Click to Bloom</span>
                  )}
                </span>
              </div>

              {/* Card Face: Front or Flipped */}
              {!isBloomed ? (
                /* Unbloomed Bud State */
                <div className="text-center py-4 space-y-1">
                  <div className="text-3xl transition-transform duration-300 group-hover:scale-125">
                    🌱
                  </div>
                  <div className="font-display text-sm font-semibold text-[#493746]">
                    {flower.language}
                  </div>
                  <div className="text-[10px] text-[#76566A]">{flower.flowerName} Bud</div>
                </div>
              ) : isFlipped ? (
                /* Back Face: Transliteration + Meaning */
                <div className="text-center py-2 space-y-1.5 animate-soft-enter">
                  <div className="text-xs uppercase font-semibold tracking-wider text-[#73785B]">
                    {flower.language}
                  </div>
                  <div className="font-lora text-sm font-bold text-[#493746]">
                    "{flower.transliteration}"
                  </div>
                  <div className="text-[11px] italic text-[#76566A]">{flower.meaning}</div>
                </div>
              ) : (
                /* Front Face: Native Script + Flower Name */
                <div className="text-center py-2 space-y-1.5 animate-soft-enter">
                  <div className="text-2xl select-none">🌸</div>
                  <div className="font-lora text-base sm:text-lg font-bold text-[#493746] tracking-wide" dir="auto">
                    {flower.nativeScript}
                  </div>
                  <div className="text-[11px] font-medium text-[#76566A]">
                    {flower.language} · {flower.flowerName}
                  </div>
                </div>
              )}

              {/* Bottom Flip / Detail Cue */}
              <div className="pt-2 border-t border-[#E8D5BB]/50 flex items-center justify-between text-[10px]">
                {isBloomed ? (
                  <>
                    <button
                      type="button"
                      onClick={(e) => toggleFlip(flower.id, e)}
                      className="text-[#805C68] hover:text-[#493746] font-medium underline"
                    >
                      {isFlipped ? 'Show Native' : 'Show Meaning'}
                    </button>
                    <span className="text-[#C5A477]">✿</span>
                  </>
                ) : (
                  <span className="text-[#76566A] mx-auto">Tap to unfold petal</span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Detail Modal for Selected Flower */}
      {activeFlowerModal && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#29212A]/50 p-4 backdrop-blur-xs"
        >
          <div className="relative w-full max-w-md rounded-3xl border-2 border-[#C5A477] bg-[#FFF9F0] p-6 sm:p-8 shadow-2xl space-y-6 animate-soft-enter">
            <button
              type="button"
              onClick={() => setActiveFlowerModal(null)}
              aria-label="Close modal"
              className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full text-[#76566A] hover:bg-[#E8D5BB]/60"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="text-center space-y-2">
              <span className="inline-block rounded-full bg-[#E8D5BB]/50 px-3 py-1 text-xs font-semibold text-[#73785B]">
                Flower #{activeFlowerModal.id} · {activeFlowerModal.flowerName}
              </span>
              <h2 className="font-display text-2xl font-bold text-[#493746]">
                {activeFlowerModal.language}
              </h2>
            </div>

            <div className="rounded-2xl border border-[#C5A477]/40 bg-[#F8F1E7] p-5 text-center space-y-3 shadow-inner">
              <div className="text-xs uppercase tracking-wider text-[#76566A]">Native Script</div>
              <div className="font-lora text-2xl sm:text-3xl font-bold text-[#493746]" dir="auto">
                {activeFlowerModal.nativeScript}
              </div>

              <div className="pt-2 border-t border-[#E8D5BB] text-xs uppercase tracking-wider text-[#76566A]">
                Transliteration & Meaning
              </div>
              <div className="font-lora text-base font-semibold text-[#805C68]">
                "{activeFlowerModal.transliteration}"
              </div>
              <div className="text-xs italic text-[#76566A]">
                Meaning: {activeFlowerModal.meaning}
              </div>
            </div>

            <p className="text-xs text-center text-[#76566A] font-lora italic">
              Collected into your Flower Journal. May your day bloom as beautifully as this petal.
            </p>

            <button
              type="button"
              onClick={() => setActiveFlowerModal(null)}
              className="w-full rounded-2xl bg-[#493746] py-3 text-xs font-semibold text-[#FFF9F0] shadow-md hover:bg-[#76566A] transition-colors"
            >
              Keep Exploring the Garden
            </button>
          </div>
        </div>
      )}

      {/* Flower Journal Drawer */}
      {journalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex justify-end bg-[#29212A]/40 backdrop-blur-xs"
        >
          <div className="flex h-full w-full max-w-lg flex-col border-l border-[#C5A477]/50 bg-[#FFF9F0] p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#E8D5BB] pb-4">
              <div>
                <h2 className="font-display text-xl font-bold text-[#493746]">
                  Ushmi's Flower Journal
                </h2>
                <p className="text-xs text-[#76566A]">
                  {bloomedIds.length} of {FLOWER_GARDEN_LANGUAGES.length} languages unlocked in your bouquet
                </p>
              </div>
              <button
                type="button"
                onClick={() => setJournalOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-xl text-[#76566A] hover:bg-[#E8D5BB]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 flex-1 overflow-y-auto space-y-2.5 pr-1">
              {FLOWER_GARDEN_LANGUAGES.map((flower) => {
                const isBloomed = bloomedIds.includes(flower.id);
                return (
                  <div
                    key={flower.id}
                    className={`flex items-start justify-between gap-3 rounded-2xl border p-3 transition-colors ${
                      isBloomed
                        ? 'border-[#C5A477]/40 bg-[#F8F1E7]/80'
                        : 'border-[#E8D5BB]/50 bg-[#FFF9F0]/40 opacity-60'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-semibold text-[#C5A477] tabular-nums">
                          #{String(flower.id).padStart(2, '0')}
                        </span>
                        <span className="text-sm font-semibold text-[#493746]">
                          {flower.language}
                        </span>
                        <span className="text-[10px] text-[#76566A]">({flower.flowerName})</span>
                      </div>
                      <div className="mt-1 font-lora text-xs font-medium text-[#805C68]" dir="auto">
                        {isBloomed ? `${flower.nativeScript} — "${flower.transliteration}"` : '🌸 Yet to bloom...'}
                      </div>
                    </div>

                    <span className="text-xs">
                      {isBloomed ? '✓' : '🔒'}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="mt-4 border-t border-[#E8D5BB] pt-4">
              <button
                type="button"
                onClick={() => setJournalOpen(false)}
                className="w-full rounded-2xl bg-[#493746] py-2.5 text-xs font-semibold text-[#FFF9F0] shadow-md hover:bg-[#76566A]"
              >
                Close Journal
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
