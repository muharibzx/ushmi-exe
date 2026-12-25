import { useMemo, useState } from 'react';
import { Crown, Eye, KeyRound, Layers, RefreshCw, Scissors, Sparkles } from 'lucide-react';
import { PageEntry, getPageIdBySlug } from '../../data/pages';
import {
  SAREE_CATEGORIES,
  SAREE_COMPLIMENTS,
  SAREE_FLIP_CARDS,
  SAREE_METERS,
  SAREE_TRAITS,
  SareeCategory,
} from '../../data/sareeWorship';
import {
  evaluateSareeAudit,
  filterWorshipCompliments,
  pickRandomIndex,
} from '../../utils/timeAndMath';

interface SareeWorshipProps {
  page: PageEntry;
  onNavigate: (pageId: number) => void;
  onTriggerConfetti: () => void;
  onPlayTone: (kind?: 'click' | 'chime' | 'success' | 'alert') => void;
}

const CAT_GUARD_QUOTES = [
  'Guard Cat Status: Neck pe full security duty active — bina tareef kiye aage jaana mana hai!',
  'Billu Note: Royal green saree queen ke paas sirf gudboi ko entry allowed hai madam.',
  'Cat Contrast Alert: Itni serious attitude pose aur gale pe choti si billi — cutest paradox ever.',
];

export function SareeWorshipPage({
  page,
  onNavigate,
  onTriggerConfetti,
  onPlayTone,
}: SareeWorshipProps) {
  const [category, setCategory] = useState<SareeCategory>('All');
  const [lineIndex, setLineIndex] = useState<number>(0);
  const [servedCount, setServedCount] = useState<number>(1);
  const [flippedIds, setFlippedIds] = useState<number[]>([]);
  const [selectedTraits, setSelectedTraits] = useState<string[]>(SAREE_TRAITS.slice(0, 3));
  const [auditBoosted, setAuditBoosted] = useState<boolean>(false);
  const [catTapCount, setCatTapCount] = useState<number>(0);

  const filteredLines = useMemo(
    () => filterWorshipCompliments(SAREE_COMPLIMENTS, category),
    [category]
  );
  const safeIndex = lineIndex % filteredLines.length;
  const currentLine = filteredLines[safeIndex] || SAREE_COMPLIMENTS[0];

  const auditResult = useMemo(
    () => evaluateSareeAudit(selectedTraits, SAREE_TRAITS.length),
    [selectedTraits]
  );

  const allFlipped = flippedIds.length === SAREE_FLIP_CARDS.length;

  const handleCategoryChange = (nextCat: SareeCategory) => {
    onPlayTone('click');
    setCategory(nextCat);
    setLineIndex(0);
  };

  const handleGenerateNext = () => {
    onPlayTone('chime');
    setLineIndex((prev) => pickRandomIndex(filteredLines.length, prev % filteredLines.length));
    setServedCount((c) => c + 1);
  };

  const toggleFlipCard = (id: number) => {
    onPlayTone('click');
    setFlippedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleFlipAll = () => {
    onPlayTone(allFlipped ? 'click' : 'success');
    if (!allFlipped) onTriggerConfetti();
    setFlippedIds(allFlipped ? [] : SAREE_FLIP_CARDS.map((c) => c.id));
  };

  const toggleTrait = (trait: string) => {
    onPlayTone('click');
    setSelectedTraits((prev) =>
      prev.includes(trait) ? prev.filter((t) => t !== trait) : [...prev, trait]
    );
  };

  const handleRunAudit = () => {
    onPlayTone('success');
    onTriggerConfetti();
    setSelectedTraits([...SAREE_TRAITS]);
    setAuditBoosted(true);
  };

  return (
    <div className="space-y-10">
      <header className="space-y-3">
        <div className="text-xs font-semibold tracking-wider text-[#805C68]">
          TEXT DESCRIPTION ONLY · ZERO PHOTO GALLERY · TRADITIONAL ROYALTY ARCHIVE
        </div>
        <h1 className="font-heading text-3xl sm:text-5xl font-semibold tracking-tight text-[#59464B] text-balance">
          {page.title}
        </h1>
        <p className="font-letter text-lg sm:text-xl italic text-[#76656D] max-w-2xl">
          {page.subtitle}
        </p>
      </header>

      {/* Hero Editorial Essay + Archival Saree Style Card */}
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
            “Green saree me royal grace, glasses me smart danger, aur neck pe ek chota sa guard cat — unfair se bhi upar hai yeh look.”
          </blockquote>
        </div>

        {/* Pure CSS/SVG Archival Saree Card + Guard Cat Tease (Text Only, Zero Photos) */}
        <aside className="lg:col-span-5 misty-card p-6 flex flex-col justify-between space-y-4">
          <div className="flex items-center justify-between text-[11px] font-semibold text-[#805C68]">
            <span>SAREE ARCHIVE SPEC</span>
            <Crown className="h-4 w-4 text-[#C5A77B]" />
          </div>

          <div className="rounded-2xl border border-[#C5A77B]/60 bg-[#FFFCF8] p-5 space-y-3 shadow-xs">
            <div className="flex items-center justify-between text-[11px] text-[#B58B9A]">
              <span>Grainy Aesthetic Edit · Frame Notes</span>
              <span>Words Only</span>
            </div>
            <div className="h-px w-full bg-gradient-to-r from-transparent via-[#C5A77B]/50 to-transparent" />
            <ul className="space-y-2 text-xs sm:text-sm text-[#59464B]">
              <li>
                <span className="font-semibold text-[#805C68]">Attire:</span> Green saree with gold/beige embroidered border & dark green blouse
              </li>
              <li>
                <span className="font-semibold text-[#805C68]">Frame & Hair:</span> Glasses · short messy dark hair · soft serious expression
              </li>
              <li>
                <span className="font-semibold text-[#805C68]">Ornaments:</span> Small bindi · green bangles · long necklace with round pendant
              </li>
              <li>
                <span className="font-semibold text-[#805C68]">Pose & Edit:</span> Hand behind head confident attitude pose · small cat sticker at neck
              </li>
            </ul>

            {/* Minimal CSS/SVG Cat Guard Interactive Tease */}
            <div className="rounded-xl border border-[#E9D9D0] bg-[#EFE5E9]/65 p-3 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-2 text-xs font-semibold text-[#805C68]">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 28 24"
                    className="h-4 w-5 text-[#805C68]"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  >
                    <path d="M4 11 L7 4 L12 8 H16 L21 4 L24 11 C24 17 20 21 14 21 C8 21 4 17 4 11 Z" />
                    <circle cx="10.5" cy="13" r="1" fill="currentColor" />
                    <circle cx="17.5" cy="13" r="1" fill="currentColor" />
                  </svg>
                  Guard Cat Sticker Check
                </span>
                <button
                  type="button"
                  onClick={() => {
                    onPlayTone('chime');
                    setCatTapCount((c) => c + 1);
                  }}
                  className="rounded-xl bg-[#805C68] px-2.5 py-1 text-[11px] font-semibold text-[#FFFCF8]"
                >
                  Tap Guard Cat ({catTapCount})
                </button>
              </div>
              <p className="text-xs italic text-[#59464B]">
                {catTapCount === 0
                  ? 'Tiny cat sticker spotted guarding her neck — tap to check clearance!'
                  : CAT_GUARD_QUOTES[(catTapCount - 1) % CAT_GUARD_QUOTES.length]}
              </p>
            </div>
          </div>

          <div className="text-[11px] text-[#76656D] text-center">
            Text description only · Zero images uploaded or displayed
          </div>
        </aside>
      </section>

      {/* Interactive 1: Saree, Glasses & Bangles Compliment Generator */}
      <section className="ivory-card p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#805C68]">
              <Crown className="h-4 w-4 text-[#C5A77B]" />
              <span>Royal Saree Compliment Generator</span>
            </div>
            <h2 className="mt-1 font-heading text-2xl sm:text-3xl font-semibold text-[#59464B]">
              Saree, Glasses, Bangles & Guard Cat Lines
            </h2>
          </div>
          <span className="text-xs font-semibold tabular-nums text-[#805C68]">
            Served this visit: {servedCount}
          </span>
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter saree compliments">
          {SAREE_CATEGORIES.map((cat) => (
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
            data-testid="saree-generated-line"
            className="font-letter text-2xl sm:text-3xl italic leading-snug text-[#59464B] max-w-2xl mx-auto"
          >
            “{currentLine.text}”
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-[#76656D]">
            Royal green saree, smart glasses, green choodiyan, aur woh guard cat contrast — sab yahan capture hai.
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
              Guard Cat Approves
            </button>
          </div>
        </div>
      </section>

      {/* Interactive 2: Saree & Guard Cat Reveal 3D Flip Cards */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#805C68]">
              <Layers className="h-4 w-4 text-[#C5A77B]" />
              <span>Tap Any Saree Detail To Flip</span>
            </div>
            <h2 className="mt-1 font-heading text-2xl sm:text-3xl font-semibold text-[#59464B]">
              Saree, Glasses & Attitude Reveal Cards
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
          {SAREE_FLIP_CARDS.map((card) => {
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
                  <div className="backface-hidden absolute inset-0 ivory-card p-5 flex flex-col justify-between">
                    <span className="text-[11px] font-semibold text-[#805C68]">
                      {card.detailTag}
                    </span>
                    <p className="font-heading text-xl font-semibold text-[#59464B] leading-snug">
                      {card.frontCue}
                    </p>
                    <span className="text-xs text-[#76656D]">Tap to reveal reaction →</span>
                  </div>

                  <div className="backface-hidden rotate-y-180 absolute inset-0 misty-card p-5 flex flex-col justify-between">
                    <span className="text-[11px] font-semibold text-[#805C68]">
                      Muharib’s Reaction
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

      {/* Interactive 3: Fictional Saree & Cat Guard Audit Meters */}
      <section className="champagne-card p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#805C68]">
              <Eye className="h-4 w-4 text-[#C5A77B]" />
              <span>[FICTIONAL / FOR FUN ONLY — NOT REAL METRICS]</span>
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-[#59464B]">
              Royal Saree & Guard Cat Meters
            </h2>
            <p className="text-xs sm:text-sm text-[#76656D]">
              Toggle observed saree details or summon the full Guard Cat Audit.
            </p>
          </div>
          <button
            type="button"
            onClick={handleRunAudit}
            className="btn-rosewood min-h-[42px] rounded-2xl px-4 py-2 text-xs font-semibold"
          >
            {auditBoosted ? 'Audit Royal Overload ✓' : 'Run Saree & Cat Audit'}
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          {SAREE_TRAITS.map((trait) => {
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

        <div className="space-y-4">
          {SAREE_METERS.map((meter, idx) => {
            const widthPct = Math.min(
              100,
              Math.max(58, meter.baseScore - (SAREE_TRAITS.length - selectedTraits.length) * 3 + idx)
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

        <div
          data-testid="saree-audit-summary"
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

      {/* Cross-navigation */}
      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => {
            onPlayTone('click');
            onNavigate(getPageIdBySlug('appearance-appreciation', 36));
          }}
          className="btn-blush min-h-[42px] flex items-center gap-2 rounded-2xl px-4 py-2 text-xs font-semibold"
        >
          <Scissors className="h-3.5 w-3.5 text-[#805C68]" />
          Visit Mirror-Selfie & Haircut Worship (Page 36)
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
          Open Locked Letter: Ushu
        </button>
      </div>
    </div>
  );
}
