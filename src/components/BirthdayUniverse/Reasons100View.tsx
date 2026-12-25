import React, { useState, useEffect, useMemo } from 'react';
import { Sparkles, Shuffle, ChevronRight, ChevronLeft, Eye, EyeOff, Search, CheckCircle2 } from 'lucide-react';
import { REASONS_100, ReasonCard } from '../../data/birthdayPack';

interface Reasons100ViewProps {
  page?: any;
  onNavigate?: (pageId: number) => void;
  onPlayTone?: (kind: 'click' | 'chime' | 'success' | 'alert') => void;
  onTriggerConfetti?: () => void;
}

export const Reasons100View: React.FC<Reasons100ViewProps> = ({
  onPlayTone,
  onTriggerConfetti,
}) => {
  const [flippedIds, setFlippedIds] = useState<number[]>([]);
  const [readIds, setReadIds] = useState<number[]>(() => {
    try {
      const stored = localStorage.getItem('ushmi_reasons_read');
      return stored ? JSON.parse(stored) : [1, 2, 3, 100];
    } catch {
      return [1, 2, 3, 100];
    }
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState<string>('All');
  const [spotlightCard, setSpotlightCard] = useState<ReasonCard | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem('ushmi_reasons_read', JSON.stringify(readIds));
    } catch {
      // ignore
    }
  }, [readIds]);

  const toggleFlip = (id: number) => {
    onPlayTone?.('click');
    setFlippedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
    setReadIds((prev) => {
      const next = prev.includes(id) ? prev : [...prev, id];
      if (next.length === REASONS_100.length && prev.length < REASONS_100.length) {
        onTriggerConfetti?.();
      }
      return next;
    });
  };

  const handleRevealAll = () => {
    onPlayTone?.('chime');
    if (flippedIds.length === REASONS_100.length) {
      setFlippedIds([]);
    } else {
      setFlippedIds(REASONS_100.map((r) => r.id));
      setReadIds(REASONS_100.map((r) => r.id));
    }
  };

  const handleRandom = () => {
    onPlayTone?.('chime');
    const pick = REASONS_100[Math.floor(Math.random() * REASONS_100.length)];
    setSpotlightCard(pick);
    if (!readIds.includes(pick.id)) {
      setReadIds((prev) => [...prev, pick.id]);
    }
  };

  const handleNextSpotlight = () => {
    onPlayTone?.('click');
    if (!spotlightCard) {
      setSpotlightCard(REASONS_100[0]);
      return;
    }
    const nextIdx = (spotlightCard.id % REASONS_100.length); // 1-indexed next is nextIdx
    const next = REASONS_100[nextIdx];
    setSpotlightCard(next);
    if (!readIds.includes(next.id)) {
      setReadIds((prev) => [...prev, next.id]);
    }
  };

  const handlePrevSpotlight = () => {
    onPlayTone?.('click');
    if (!spotlightCard) {
      setSpotlightCard(REASONS_100[0]);
      return;
    }
    const prevIdx = (spotlightCard.id - 2 + REASONS_100.length) % REASONS_100.length;
    const prev = REASONS_100[prevIdx];
    setSpotlightCard(prev);
    if (!readIds.includes(prev.id)) {
      setReadIds((p) => [...p, prev.id]);
    }
  };

  // Available unique tags
  const tags = useMemo(() => {
    const set = new Set<string>();
    REASONS_100.forEach((r) => set.add(r.tag));
    return ['All', ...Array.from(set)];
  }, []);

  const filteredCards = useMemo(() => {
    return REASONS_100.filter((r) => {
      const matchTag = selectedTag === 'All' || r.tag === selectedTag;
      const matchQuery =
        !searchQuery.trim() ||
        r.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        r.reason.toLowerCase().includes(searchQuery.toLowerCase()) ||
        String(r.id).includes(searchQuery);
      return matchTag && matchQuery;
    });
  }, [selectedTag, searchQuery]);

  const progressPct = Math.round((readIds.length / REASONS_100.length) * 100);

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-3xl border border-[#C5A477]/40 bg-gradient-to-br from-[#FFF9F0] via-[#F8F1E7] to-[#E8D5BB]/60 p-6 sm:p-10 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-[#C5A477]/30 pb-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-[#73785B]">
              <span>❀</span>
              <span>100 Keepsake Flip Cards · Birthday Archive</span>
            </div>
            <h1 className="mt-2 font-display text-2xl sm:text-4xl font-bold text-[#493746]">
              100 Little Reasons, One Very Special Ushmi
            </h1>
            <p className="mt-1 text-sm text-[#76566A] font-lora italic">
              "A hundred little truths discovered across five years of knowing you."
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleRandom}
              className="flex items-center gap-1.5 rounded-2xl border border-[#C5A477] bg-[#493746] px-4 py-2 text-xs font-medium text-[#FFF9F0] shadow-md hover:bg-[#76566A] transition-all"
            >
              <Shuffle className="h-3.5 w-3.5 text-[#C5A477]" />
              Spotlight Card
            </button>
            <button
              type="button"
              onClick={handleRevealAll}
              className="flex items-center gap-1.5 rounded-2xl border border-[#C5A477]/50 bg-[#FFF9F0] px-3.5 py-2 text-xs font-semibold text-[#493746] hover:bg-[#E8D5BB] transition-colors"
            >
              {flippedIds.length === REASONS_100.length ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
              {flippedIds.length === REASONS_100.length ? 'Flip to Front' : 'Reveal All'}
            </button>
          </div>
        </div>

        {/* Progress bar */}
        <div className="mt-5 space-y-1.5 max-w-md">
          <div className="flex justify-between text-xs text-[#76566A]">
            <span>Reasons Explored</span>
            <span className="font-semibold text-[#493746]">{readIds.length} / 100 ({progressPct}%)</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-[#E8D5BB]/60">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#73785B] via-[#C5A477] to-[#805C68] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Search & Tag Filter */}
        <div className="mt-6 flex flex-col sm:flex-row gap-3">
          <div className="flex-1 flex items-center gap-2 rounded-2xl border border-[#C5A477]/40 bg-[#FFF9F0] px-3.5 py-2">
            <Search className="h-4 w-4 text-[#76566A]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search reasons by keyword or number (1-100)..."
              className="w-full bg-transparent text-xs sm:text-sm text-[#493746] placeholder:text-[#76566A]/60 focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-1 overflow-x-auto pb-1 sm:pb-0">
            {tags.slice(0, 6).map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setSelectedTag(tag)}
                className={`rounded-xl px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                  selectedTag === tag
                    ? 'bg-[#493746] text-[#FFF9F0]'
                    : 'bg-[#FFF9F0] text-[#76566A] border border-[#E8D5BB] hover:bg-[#E8D5BB]/50'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Spotlight Card Carousel Mode if triggered */}
      {spotlightCard && (
        <div className="rounded-3xl border-2 border-[#C5A477] bg-gradient-to-b from-[#FFF9F0] to-[#FAF5EE] p-6 sm:p-10 shadow-2xl space-y-6 animate-soft-enter relative">
          <div className="flex items-center justify-between border-b border-[#E8D5BB] pb-3 text-xs text-[#73785B]">
            <span className="font-semibold uppercase tracking-wider">
              Spotlight Card #{spotlightCard.id} · {spotlightCard.tag}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrevSpotlight}
                className="p-1 rounded-lg hover:bg-[#E8D5BB] text-[#493746]"
                aria-label="Previous card"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleNextSpotlight}
                className="p-1 rounded-lg hover:bg-[#E8D5BB] text-[#493746]"
                aria-label="Next card"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="text-center py-4 space-y-4">
            <span className="text-3xl">🌸</span>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#493746]">
              {spotlightCard.title}
            </h3>
            <p className="font-lora text-lg sm:text-xl text-[#29212A] max-w-2xl mx-auto italic leading-relaxed">
              "{spotlightCard.reason}"
            </p>
          </div>

          <div className="flex justify-between items-center pt-2 border-t border-[#E8D5BB] text-xs text-[#76566A]">
            <span>Card {spotlightCard.id} of 100</span>
            <button
              type="button"
              onClick={() => setSpotlightCard(null)}
              className="text-[#805C68] hover:text-[#493746] font-semibold underline"
            >
              Close Spotlight
            </button>
          </div>
        </div>
      )}

      {/* 100 Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filteredCards.map((card) => {
          const isFlipped = flippedIds.includes(card.id);
          const isRead = readIds.includes(card.id);

          return (
            <div
              key={card.id}
              onClick={() => toggleFlip(card.id)}
              className={`group relative min-h-[190px] rounded-3xl border transition-all duration-300 cursor-pointer p-5 flex flex-col justify-between shadow-sm select-none ${
                card.id === 100
                  ? 'border-2 border-[#C5A477] bg-gradient-to-br from-[#FFF9F0] via-[#FAF5EE] to-[#E8D5BB] shadow-md hover:scale-105'
                  : isFlipped
                  ? 'border-[#C5A477]/60 bg-[#F8F1E7] hover:shadow-md'
                  : 'border-[#E8D5BB] bg-[#FFF9F0] hover:border-[#C5A477] hover:shadow-md'
              }`}
            >
              {/* Header inside card */}
              <div className="flex items-center justify-between text-xs text-[#76566A]">
                <span className="font-bold tabular-nums text-[#C5A477]">
                  #{String(card.id).padStart(2, '0')}
                </span>
                <span className="text-[10px] uppercase tracking-wider font-semibold text-[#73785B]">
                  {card.tag}
                </span>
              </div>

              {/* Body: Front or Back */}
              {isFlipped ? (
                <div className="my-auto py-2 animate-soft-enter">
                  <p className="font-lora text-xs sm:text-sm text-[#29212A] italic leading-relaxed">
                    "{card.reason}"
                  </p>
                </div>
              ) : (
                <div className="my-auto py-2 space-y-1">
                  <div className="text-xl">{card.id === 100 ? '👑' : '❀'}</div>
                  <h4 className="font-display text-sm sm:text-base font-bold text-[#493746] leading-snug">
                    {card.title}
                  </h4>
                </div>
              )}

              {/* Bottom footer */}
              <div className="pt-2 border-t border-[#E8D5BB]/50 flex items-center justify-between text-[10px] text-[#76566A]">
                <span className="text-[#805C68] group-hover:underline">
                  {isFlipped ? 'Flip to Title' : 'Click to Read'}
                </span>
                {isRead && <CheckCircle2 className="h-3 w-3 text-[#73785B]" />}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
