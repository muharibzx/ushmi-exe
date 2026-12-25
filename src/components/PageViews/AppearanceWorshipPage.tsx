import { useMemo, useState } from 'react';
import { Crown, Eye, KeyRound, Layers, RefreshCw, Scissors, Sparkles } from 'lucide-react';
import { PageEntry, getPageIdBySlug } from '../../data/pages';
import {
  MIRROR_OBSERVATION_TRAITS,
  WORSHIP_CATEGORIES,
  WORSHIP_COMPLIMENTS,
  WORSHIP_FLIP_CARDS,
  WORSHIP_METERS,
  WorshipCategory,
} from '../../data/appearanceWorship';
import { LETTERS } from '../../data/contentPools';
import {
  evaluateWorshipAudit,
  filterWorshipCompliments,
  pickRandomIndex,
} from '../../utils/timeAndMath';

interface AppearanceWorshipProps {
  page: PageEntry;
  onNavigate: (pageId: number) => void;
  onTriggerConfetti: () => void;
  onPlayTone: (kind?: 'click' | 'chime' | 'success' | 'alert') => void;
}

export function AppearanceWorshipPage({
  page,
  onNavigate,
  onTriggerConfetti,
  onPlayTone,
}: AppearanceWorshipProps) {
  const [category, setCategory] = useState<WorshipCategory>('All');
  const [lineIndex, setLineIndex] = useState<number>(0);
  const [generatedCount, setGeneratedCount] = useState<number>(1);
  const [flippedIds, setFlippedIds] = useState<number[]>([]);
  const [selectedTraits, setSelectedTraits] = useState<string[]>(
    MIRROR_OBSERVATION_TRAITS.slice(0, 3)
  );
  const [auditBoosted, setAuditBoosted] = useState<boolean>(false);

  const filteredLines = useMemo(
    () => filterWorshipCompliments(WORSHIP_COMPLIMENTS, category),
    [category]
  );

  const safeIndex = lineIndex % filteredLines.length;
  const currentLine = filteredLines[safeIndex] || WORSHIP_COMPLIMENTS[0];

  const auditResult = useMemo(
    () => evaluateWorshipAudit(selectedTraits, MIRROR_OBSERVATION_TRAITS.length),
    [selectedTraits]
  );

  const tributeLetter = LETTERS.find((l) => l.id === (page.letterId || 'letter-14'));

  const handleCategoryChange = (nextCat: WorshipCategory) => {
    onPlayTone('click');
    setCategory(nextCat);
    setLineIndex(0);
  };

  const handleGenerateNext = () => {
    onPlayTone('chime');
    setLineIndex((prev) => pickRandomIndex(filteredLines.length, prev % filteredLines.length));
    setGeneratedCount((c) => c + 1);
  };

  const toggleFlipCard = (id: number) => {
    onPlayTone('click');
    setFlippedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const allFlipped = flippedIds.length === WORSHIP_FLIP_CARDS.length;
  const toggleFlipAll = () => {
    onPlayTone(allFlipped ? 'click' : 'success');
    if (!allFlipped) onTriggerConfetti();
    setFlippedIds(allFlipped ? [] : WORSHIP_FLIP_CARDS.map((c) => c.id));
  };

  const toggleTrait = (trait: string) => {
    onPlayTone('click');
    setSelectedTraits((prev) =>
      prev.includes(trait) ? prev.filter((t) => t !== trait) : [...prev, trait]
    );
  };

  const handleRunFullAudit = () => {
    onPlayTone('success');
    onTriggerConfetti();
    setSelectedTraits([...MIRROR_OBSERVATION_TRAITS]);
    setAuditBoosted(true);
  };

  return (
    <div className="space-y-10">
      <header className="space-y-3">
        <div className="text-xs font-semibold tracking-wider text-[#805C68]">
          TEXT DESCRIPTION ONLY · ZERO PHOTO GALLERY · 100% VERIFIED MIRROR-SELFIE LORE
        </div>
        <h1 className="font-heading text-3xl sm:text-5xl font-semibold tracking-tight text-[#59464B] text-balance">
          {page.title}
        </h1>
        <p className="font-letter text-lg sm:text-xl italic text-[#76656D] max-w-2xl">
          {page.subtitle}
        </p>
      </header>

      {/* Hero Editorial Essay + Typographic Mirror-Selfie Frame Card */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <div className="lg:col-span-7 champagne-card p-6 sm:p-8 space-y-5 flex flex-col justify-between">
          <div className="space-y-4 text-[15px] sm:text-base leading-7 text-[#59464B]">
            {page.leadParagraphs.map((para, idx) => (
              <p
                key={idx}
                className={
                  idx === 0
                    ? 'first-letter:float-left first-letter:mr-1 first-letter:mt-1 first-letter:font-heading first-letter:text-5xl first-letter:font-bold first-letter:text-[#805C68]'
                    : 'text-[#76656D]'
                }
              >
                {para}
              </p>
            ))}
          </div>

          <blockquote className="border-t border-[#C5A77B]/40 pt-4 font-letter text-2xl italic text-[#805C68]">
            “Quality low phir bhi tum clear sab sa zyada — small, short, adorable aur phir bhi pooray frame pe powerful aura.”
          </blockquote>
        </div>

        {/* Pure CSS/SVG Archival Mirror Frame Card (Text-Only, No Photos) */}
        <aside className="lg:col-span-5 misty-card p-6 flex flex-col justify-between space-y-4">
          <div className="flex items-center justify-between text-[11px] font-semibold text-[#805C68]">
            <span>AESTHETIC MIRROR ARCHIVE</span>
            <Sparkles className="h-4 w-4 text-[#C5A77B]" />
          </div>

          <div className="rounded-2xl border border-[#C5A77B]/60 bg-[#FFFCF8] p-5 space-y-3 shadow-xs">
            <div className="flex items-center justify-between text-[11px] text-[#B58B9A]">
              <span>Grainy Dark Aesthetic · Frame Notes</span>
              <span>Text Tribute</span>
            </div>
            <div className="h-px w-full bg-gradient-to-r from-transparent via-[#C5A77B]/50 to-transparent" />
            <ul className="space-y-2 text-xs sm:text-sm text-[#59464B]">
              <li>
                <span className="font-semibold text-[#805C68]">Haircut:</span> Dark bob-style cut with soft side sweep over forehead
              </li>
              <li>
                <span className="font-semibold text-[#805C68]">Outfit & Jewelry:</span> Black high-neck look · delicate necklace & ring
              </li>
              <li>
                <span className="font-semibold text-[#805C68]">Frame & Pose:</span> Phone covering half face, eyes peeking, shy hand-on-cheek
              </li>
              <li>
                <span className="font-semibold text-[#805C68]">Energy:</span> Tryna act cool · small, short, dangerously adorable queen aura
              </li>
            </ul>
            <div className="rounded-xl border border-[#E9D9D0] bg-[#EFE5E9]/55 px-3 py-2 text-xs italic text-[#76656D]">
              Camera quality paradox: low-res grain on the lens, 100% crystal clear impact on Muharib.
            </div>
          </div>

          <div className="text-[11px] text-[#76656D] text-center">
            Words-only tribute card · Zero photos uploaded or stored
          </div>
        </aside>
      </section>

      {/* Interactive 1: Mirror Selfie & Haircut Worship Compliment Generator */}
      <section className="ivory-card p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#805C68]">
              <Scissors className="h-4 w-4 text-[#C5A77B]" />
              <span>Worship Compliment Generator</span>
            </div>
            <h2 className="mt-1 font-heading text-2xl sm:text-3xl font-semibold text-[#59464B]">
              Haircut, Black Outfit & Mirror-Selfie Lines
            </h2>
          </div>
          <span className="text-xs font-semibold tabular-nums text-[#805C68]">
            Served this visit: {generatedCount}
          </span>
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter worship compliments">
          {WORSHIP_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              aria-pressed={category === cat}
              onClick={() => handleCategoryChange(cat)}
              className={`rounded-xl px-3.5 py-2 text-xs font-medium transition-colors ${
                category === cat
                  ? 'bg-[#805C68] text-[#FFFCF8] font-semibold'
                  : 'border border-[#E9D9D0] bg-[#F7F2EC] text-[#76656D] hover:text-[#59464B] hover:border-[#B58B9A]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="rounded-2xl border border-[#C5A77B]/50 bg-[#FFFCF8] p-6 sm:p-8 text-center space-y-3">
          <div className="text-xs font-semibold text-[#B58B9A]">
            {currentLine.category} · Line {safeIndex + 1} of {filteredLines.length}
          </div>
          <p
            data-testid="worship-generated-line"
            className="font-letter text-2xl sm:text-3xl italic leading-snug text-[#59464B] max-w-2xl mx-auto"
          >
            “{currentLine.text}”
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-[#76656D]">
            Har line sirf tumhari bob-cut, black high-neck, delicate jewelry aur shy mirror-selfie vibe pe likhi hai.
          </p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleGenerateNext}
              className="btn-rosewood min-h-[44px] flex items-center gap-2 rounded-2xl px-5 py-2.5 text-sm font-semibold"
            >
              <RefreshCw className="h-4 w-4" />
              Generate Another Line
            </button>
            <button
              type="button"
              onClick={() => {
                onPlayTone('success');
                onTriggerConfetti();
              }}
              className="btn-blush min-h-[44px] flex items-center gap-1.5 rounded-2xl px-4 py-2.5 text-xs font-semibold"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#C5A77B]" />
              Okay I Blushed
            </button>
          </div>
        </div>
      </section>

      {/* Interactive 2: Reveal Compliments 3D Flip Cards */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#805C68]">
              <Layers className="h-4 w-4 text-[#C5A77B]" />
              <span>Tap Any Frame Detail To Flip</span>
            </div>
            <h2 className="mt-1 font-heading text-2xl sm:text-3xl font-semibold text-[#59464B]">
              Mirror-Selfie Detail Reveal Cards
            </h2>
          </div>
          <button
            type="button"
            onClick={toggleFlipAll}
            className="btn-blush min-h-[40px] rounded-2xl px-4 py-2 text-xs font-semibold"
          >
            {allFlipped ? 'Reset All Cards' : 'Reveal All Compliments'}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {WORSHIP_FLIP_CARDS.map((card) => {
            const isFlipped = flippedIds.includes(card.id);
            return (
              <button
                key={card.id}
                type="button"
                aria-pressed={isFlipped}
                onClick={() => toggleFlipCard(card.id)}
                className="perspective-1000 h-56 w-full text-left rounded-[22px] focus-visible:outline-2 focus-visible:outline-[#805C68]"
              >
                <div
                  className={`relative h-full w-full transition-transform duration-500 transform-style-3d ${
                    isFlipped ? 'rotate-y-180' : ''
                  }`}
                >
                  {/* Front */}
                  <div className="backface-hidden absolute inset-0 ivory-card p-5 flex flex-col justify-between">
                    <span className="text-[11px] font-semibold text-[#805C68]">
                      {card.detailTag}
                    </span>
                    <p className="font-heading text-xl font-semibold text-[#59464B] leading-snug">
                      {card.frontCue}
                    </p>
                    <span className="text-xs text-[#76656D]">Tap to reveal worship →</span>
                  </div>

                  {/* Back */}
                  <div className="backface-hidden rotate-y-180 absolute inset-0 misty-card p-5 flex flex-col justify-between">
                    <span className="text-[11px] font-semibold text-[#805C68]">
                      Muharib’s Honest Reaction
                    </span>
                    <p className="font-letter text-xl italic text-[#59464B] leading-snug">
                      “{card.revealLine}”
                    </p>
                    <span className="text-xs text-[#805C68]">{card.hinglishNote}</span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Interactive 3: Fictional Rating Meters & Worship Audit */}
      <section className="champagne-card p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#805C68]">
              <Eye className="h-4 w-4 text-[#C5A77B]" />
              <span>[FICTIONAL / FOR FUN ONLY — NOT SCIENTIFIC METRICS]</span>
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-[#59464B]">
              Aesthetic Queen Rating Meters
            </h2>
            <p className="text-xs sm:text-sm text-[#76656D]">
              Toggle observed mirror-selfie details below or run the full audit to test Muharib’s self-control.
            </p>
          </div>
          <button
            type="button"
            onClick={handleRunFullAudit}
            className="btn-rosewood min-h-[42px] rounded-2xl px-4 py-2 text-xs font-semibold"
          >
            {auditBoosted ? 'Audit Overloaded ✓' : 'Run Full Worship Audit'}
          </button>
        </div>

        {/* Selectable Traits */}
        <div className="flex flex-wrap gap-2">
          {MIRROR_OBSERVATION_TRAITS.map((trait) => {
            const active = selectedTraits.includes(trait);
            return (
              <button
                key={trait}
                type="button"
                aria-pressed={active}
                onClick={() => toggleTrait(trait)}
                className={`rounded-2xl px-3.5 py-2 text-xs font-medium transition-colors ${
                  active
                    ? 'bg-[#805C68] text-[#FFFCF8] font-semibold'
                    : 'border border-[#E9D9D0] bg-[#FFFCF8] text-[#76656D] hover:text-[#59464B]'
                }`}
              >
                {active ? `✓ ${trait}` : trait}
              </button>
            );
          })}
        </div>

        {/* 5 Fictional Meters */}
        <div className="space-y-4">
          {WORSHIP_METERS.map((meter, idx) => {
            const widthPct = Math.min(
              100,
              Math.max(55, meter.baseScore - (MIRROR_OBSERVATION_TRAITS.length - selectedTraits.length) * 3 + idx)
            );
            return (
              <div
                key={meter.id}
                className="rounded-2xl border border-[#E9D9D0] bg-[#FFFCF8]/90 p-4 space-y-2"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-[#59464B]">{meter.label}</span>
                  <span className="font-semibold tabular-nums text-[#805C68]">
                    {meter.displayMax}
                  </span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#EFE5E9]">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#805C68] via-[#B58B9A] to-[#C5A77B] transition-all duration-500"
                    style={{ width: `${widthPct}%` }}
                  />
                </div>
                <p className="text-xs text-[#76656D]">{meter.verdict}</p>
              </div>
            );
          })}
        </div>

        {/* Computed Fictional Audit Summary */}
        <div
          data-testid="worship-audit-summary"
          className="rounded-2xl border border-[#C5A77B]/65 bg-[#FFFCF8] p-5 space-y-2"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold text-[#805C68]">
              [FICTIONAL METER SCORE] · {auditResult.label}
            </span>
            <span className="font-heading text-2xl font-bold tabular-nums text-[#59464B]">
              {auditResult.totalScore} / 100
            </span>
          </div>
          <p className="font-letter text-xl italic text-[#59464B]">
            {auditResult.hinglishVerdict}
          </p>
        </div>
      </section>

      {/* Sincere Closing Tribute Note + Quick Links */}
      {tributeLetter && (
        <section className="letter-paper p-6 sm:p-8 space-y-4">
          <div className="text-xs font-semibold text-[#805C68]">{tributeLetter.tag}</div>
          <p className="font-letter text-xl sm:text-2xl italic text-[#805C68]">
            {tributeLetter.opening}
          </p>
          {tributeLetter.paragraphs.map((p, i) => (
            <p key={i} className="font-letter text-xl leading-relaxed text-[#59464B]">
              {p}
            </p>
          ))}
          <p className="font-letter text-xl italic font-semibold text-[#805C68]">
            — {tributeLetter.signoff}
          </p>
        </section>
      )}

      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => {
            onPlayTone('chime');
            onNavigate(getPageIdBySlug('saree-wala-scene', 37));
          }}
          className="btn-rosewood min-h-[42px] flex items-center gap-2 rounded-2xl px-4 py-2 text-xs font-semibold"
        >
          <Crown className="h-3.5 w-3.5" />
          Visit Saree Wala Scene (Page {getPageIdBySlug('saree-wala-scene', 37)})
        </button>
        <button
          type="button"
          onClick={() => {
            onPlayTone('click');
            onNavigate(getPageIdBySlug('haircut-reveal', 29));
          }}
          className="btn-blush min-h-[42px] flex items-center gap-2 rounded-2xl px-4 py-2 text-xs font-semibold"
        >
          <Scissors className="h-3.5 w-3.5 text-[#805C68]" />
          Visit Haircut Reveal Story (Page 29)
        </button>
        <button
          type="button"
          onClick={() => {
            onPlayTone('chime');
            onNavigate(getPageIdBySlug('locked-letter', 61));
          }}
          className="btn-blush min-h-[42px] flex items-center gap-2 rounded-2xl px-4 py-2 text-xs font-semibold"
        >
          <KeyRound className="h-3.5 w-3.5 text-[#805C68]" />
          Open Locked Letter: Ushu (Page {getPageIdBySlug('locked-letter', 61)})
        </button>
      </div>
    </div>
  );
}
