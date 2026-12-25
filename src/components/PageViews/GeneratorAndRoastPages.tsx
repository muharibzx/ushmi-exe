import React, { useState } from 'react';
import { Award, CheckCircle2, Flame, Gavel, Printer, RefreshCw, Sparkles, Terminal } from 'lucide-react';
import { PageEntry } from '../../data/pages';
import {
  COMPLIMENTS,
  COURT_CASES,
  FLIP_CARDS,
  NICKNAMES_FOR_HER,
  ROASTS,
  ROMANTIC_NOTES,
  SYSTEM_NOTIFICATIONS,
} from '../../data/contentPools';
import { getDailyIndex, pickRandomIndex } from '../../utils/timeAndMath';

interface CommonProps {
  page: PageEntry;
  onTriggerConfetti: () => void;
  onPlayTone: (kind?: 'click' | 'chime' | 'success' | 'alert') => void;
}

export function RoastGeneratorPage({ page, onPlayTone }: CommonProps) {
  const [index, setIndex] = useState(0);
  const [roastCount, setRoastCount] = useState(1);

  const nextRoast = () => {
    onPlayTone('click');
    setIndex((prev) => pickRandomIndex(ROASTS.length, prev));
    setRoastCount((c) => c + 1);
  };

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <h1 className="font-heading text-3xl sm:text-5xl font-semibold text-[#59464B] text-balance">
          {page.title}
        </h1>
        <p className="font-letter text-lg italic text-[#76656D]">{page.subtitle}</p>
      </header>

      <div className="ivory-card p-6 sm:p-10 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-[#76656D]">
          <span>Roast #{String(index + 1).padStart(2, '0')} of {ROASTS.length}</span>
          <span className="tabular-nums text-[#805C68]">Session Roasts Served: {roastCount}</span>
        </div>

        <div className="min-h-[130px] flex items-center justify-center rounded-2xl border border-[#E9D9D0] bg-[#EFE5E9]/55 p-6 text-center">
          <p className="font-letter text-2xl sm:text-3xl italic leading-snug text-[#59464B]">
            {ROASTS[index]}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-[#76656D]">
            Disclaimer: Har roast ke peeche 5 saal ka pyaar aur zero bad intentions hain.
          </p>
          <button
            type="button"
            onClick={nextRoast}
            className="btn-rosewood flex min-h-[44px] items-center gap-2 rounded-2xl px-5 py-2.5 text-sm font-semibold"
          >
            <Flame className="h-4 w-4 text-[#E9D9D0]" />
            Roast Me Again
          </button>
        </div>
      </div>
    </div>
  );
}

export function AwardPage({ page, onPlayTone, onTriggerConfetti }: CommonProps) {
  const [claimed, setClaimed] = useState(false);

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <h1 className="font-heading text-3xl sm:text-5xl font-semibold text-[#59464B] text-balance">
          {page.title}
        </h1>
        <p className="font-letter text-lg italic text-[#76656D]">{page.subtitle}</p>
      </header>

      <div className="champagne-card p-6 sm:p-10 text-center space-y-6">
        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full border border-[#C5A77B] bg-[#FFFCF8] shadow-sm">
          <Award className="h-12 w-12 text-[#805C68]" />
        </div>
        <div className="space-y-2 max-w-xl mx-auto">
          <div className="text-xs font-medium text-[#805C68]">
            5-Year Unbroken Streak · South Asia Division
          </div>
          <h2 className="font-heading text-3xl font-semibold text-[#59464B]">
            Lifetime Achievement in Peak Attitude & Overthinking
          </h2>
          <p className="text-sm text-[#76656D]">
            Presented to Ushmi (aka Bishshshs / Madam / Overthinking CEO) for converting “kuch ni” into a full theatrical production since 2021.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            onPlayTone('success');
            onTriggerConfetti();
            setClaimed(true);
          }}
          className="btn-rosewood min-h-[44px] rounded-2xl px-6 py-2.5 text-sm font-semibold"
        >
          {claimed ? 'Award Accepted (With Attitude)' : 'Accept Official Trophy'}
        </button>

        {claimed && (
          <p className="font-letter text-base italic text-[#805C68]">
            Acceptance speech logged: “broo, na kr... Mwhehehehhe.”
          </p>
        )}
      </div>
    </div>
  );
}

export function CertificatePage({ page, onPlayTone, onTriggerConfetti }: CommonProps) {
  const [selectedName, setSelectedName] = useState('Ushmi (Madam)');
  const [stamped, setStamped] = useState(false);

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <h1 className="font-heading text-3xl sm:text-5xl font-semibold text-[#59464B] text-balance">
          {page.title}
        </h1>
        <p className="font-letter text-lg italic text-[#76656D]">{page.subtitle}</p>
      </header>

      <div className="flex flex-wrap gap-2">
        {['Ushmi (Madam)', 'Ushuuuu', 'Bishshshs', 'Overthinking CEO', ...NICKNAMES_FOR_HER.slice(0, 4)].map(
          (name) => (
            <button
              key={name}
              type="button"
              onClick={() => {
                onPlayTone('click');
                setSelectedName(name);
              }}
              className={`rounded-xl px-3 py-1.5 text-xs transition-colors ${
                selectedName === name
                  ? 'bg-[#805C68] text-[#FFFCF8] font-semibold'
                  : 'border border-[#E9D9D0] bg-[#FFFCF8] text-[#76656D] hover:text-[#59464B]'
              }`}
            >
              {name}
            </button>
          )
        )}
      </div>

      {/* Certificate Frame */}
      <div className="champagne-card p-6 sm:p-10 text-center space-y-6">
        <div className="text-xs font-semibold tracking-widest text-[#805C68]">
          MINISTRY OF DRAMATIC EXCELLENCE · USHMI.EXE
        </div>
        <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#59464B]">
          Certificate of Certified Drama Queen
        </h2>
        <p className="text-sm text-[#76656D]">This document officially certifies that</p>
        <div className="font-letter text-4xl sm:text-5xl italic font-semibold text-[#805C68]">
          {selectedName}
        </div>
        <p className="mx-auto max-w-lg text-sm leading-relaxed text-[#76656D]">
          has demonstrated unmatched talent in being easily annoyed, acting cool on low-res cameras, saying “awein” under pressure, and remaining dangerously adorable through all of it.
        </p>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#C5A77B]/40 pt-6 text-xs">
          <div className="text-left">
            <div className="text-[#76656D]">Issued By</div>
            <div className="font-letter text-xl italic text-[#59464B]">Muhammad Ibrahim (Muharib)</div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                onPlayTone('success');
                onTriggerConfetti();
                setStamped(true);
              }}
              className="btn-rosewood min-h-[40px] rounded-2xl px-4 py-2 text-xs font-semibold"
            >
              {stamped ? 'Stamped & Verified ✓' : 'Apply Royal Stamp'}
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="btn-blush flex min-h-[40px] items-center gap-1.5 rounded-2xl px-3.5 py-2 text-xs font-medium"
            >
              <Printer className="h-3.5 w-3.5 text-[#805C68]" />
              Print
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function FlipCardsPage({ page, onPlayTone }: CommonProps) {
  const [flippedIds, setFlippedIds] = useState<number[]>([]);

  const toggleFlip = (id: number) => {
    onPlayTone('click');
    setFlippedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <h1 className="font-heading text-3xl sm:text-5xl font-semibold text-[#59464B] text-balance">
          {page.title}
        </h1>
        <p className="font-letter text-lg italic text-[#76656D]">{page.subtitle}</p>
        <p className="text-xs text-[#805C68]">
          [FICTIONAL / PLAYFUL TRANSLATION] Tap any card to flip between surface attitude and inner reality.
        </p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {FLIP_CARDS.map((card) => {
          const isFlipped = flippedIds.includes(card.id);
          return (
            <button
              key={card.id}
              type="button"
              onClick={() => toggleFlip(card.id)}
              aria-pressed={isFlipped}
              className="perspective-1000 h-52 w-full text-left focus-visible:outline-2 focus-visible:outline-[#805C68] rounded-[22px]"
            >
              <div
                className={`relative h-full w-full transition-transform duration-500 transform-style-3d ${
                  isFlipped ? 'rotate-y-180' : ''
                }`}
              >
                {/* Front */}
                <div className="backface-hidden absolute inset-0 ivory-card p-6 flex flex-col justify-between">
                  <span className="text-xs font-medium text-[#805C68]">
                    Surface Attitude · Tap to Flip
                  </span>
                  <p className="font-heading text-2xl text-[#59464B]">{card.attitude}</p>
                  <span className="text-xs text-[#76656D]">Click to reveal reality →</span>
                </div>

                {/* Back */}
                <div className="backface-hidden rotate-y-180 absolute inset-0 misty-card p-6 flex flex-col justify-between">
                  <span className="text-xs font-medium text-[#805C68]">Decoded Reality</span>
                  <p className="font-letter text-2xl italic text-[#59464B]">{card.reality}</p>
                  <span className="text-xs text-[#76656D]">{card.note}</span>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

interface FiledComplaint {
  id: number;
  text: string;
  category: string;
  response: string;
}

export function ComplaintBoxPage({ page, onPlayTone }: CommonProps) {
  const [complaint, setComplaint] = useState('');
  const [category, setCategory] = useState('Too Much Teasing');
  const [errorMsg, setErrorMsg] = useState('');
  const [history, setHistory] = useState<FiledComplaint[]>(() => {
    try {
      const raw = localStorage.getItem('ushmi_complaints');
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!complaint.trim()) {
      setErrorMsg('Madam khali complaint box nhi chalta, kuch likho toh sahi.');
      onPlayTone('alert');
      return;
    }
    setErrorMsg('');
    onPlayTone('success');

    const responses: Record<string, string> = {
      'Too Much Teasing': 'Logged! Muharib ko 2 extra compliments + 1 donut fine lagaya gya hai.',
      'Late Reply': 'Accepted without excuses. Immediate "Sun yaar sorry" protocol deployed.',
      'Being Too Sweet (Suspicious)': 'System refuses to apologize for remembering things. Deal with it cutie.',
      'General Drama': 'Case assigned to High Court. Take 1 deep breath & chai meanwhile.',
    };

    const nextItem: FiledComplaint = {
      id: Date.now(),
      text: complaint.trim(),
      category,
      response: responses[category] || 'Complaint received with love.',
    };

    const updated = [nextItem, ...history].slice(0, 10);
    setHistory(updated);
    setComplaint('');
    try {
      localStorage.setItem('ushmi_complaints', JSON.stringify(updated));
    } catch {
      // ignore
    }
  };

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <h1 className="font-heading text-3xl sm:text-5xl font-semibold text-[#59464B] text-balance">
          {page.title}
        </h1>
        <p className="font-letter text-lg italic text-[#76656D]">{page.subtitle}</p>
      </header>

      <form onSubmit={handleSubmit} className="ivory-card p-6 space-y-4">
        <div className="space-y-2">
          <label htmlFor="complaint-cat" className="block text-xs font-medium text-[#76656D]">
            Complaint Category
          </label>
          <select
            id="complaint-cat"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full rounded-2xl border border-[#E9D9D0] bg-[#F7F2EC] px-3.5 py-2.5 text-sm text-[#59464B] focus:border-[#805C68] focus:outline-none"
          >
            <option>Too Much Teasing</option>
            <option>Late Reply</option>
            <option>Being Too Sweet (Suspicious)</option>
            <option>General Drama</option>
          </select>
        </div>

        <div className="space-y-2">
          <label htmlFor="complaint-input" className="block text-xs font-medium text-[#76656D]">
            Your Complaint Against Muharib
          </label>
          <textarea
            id="complaint-input"
            rows={3}
            value={complaint}
            onChange={(e) => setComplaint(e.target.value)}
            placeholder="Type here madam... (e.g. 'bohot tang krta hai broo')"
            className="w-full rounded-2xl border border-[#E9D9D0] bg-[#F7F2EC] px-3.5 py-2.5 text-sm text-[#59464B] placeholder:text-[#76656D]/60 focus:border-[#805C68] focus:outline-none"
          />
          {errorMsg && <p className="text-xs font-medium text-[#805C68]">{errorMsg}</p>}
        </div>

        <button
          type="submit"
          className="btn-rosewood min-h-[44px] rounded-2xl px-5 py-2.5 text-sm font-semibold"
        >
          Submit Official Complaint
        </button>
      </form>

      {history.length > 0 && (
        <div className="space-y-3">
          <h2 className="font-heading text-xl font-semibold text-[#59464B]">Filed Receipts</h2>
          {history.map((item) => (
            <div key={item.id} className="misty-card p-4 space-y-2">
              <div className="text-xs font-semibold text-[#805C68]">{item.category}</div>
              <p className="text-sm text-[#59464B]">“{item.text}”</p>
              <p className="text-xs text-[#76656D]">{item.response}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function CourtPage({ page, onPlayTone, onTriggerConfetti }: CommonProps) {
  const [caseIdx, setCaseIdx] = useState(0);
  const [verdictRevealed, setVerdictRevealed] = useState<Record<number, boolean>>({});
  const current = COURT_CASES[caseIdx];

  const dropGavel = () => {
    onPlayTone('success');
    onTriggerConfetti();
    setVerdictRevealed((prev) => ({ ...prev, [current.id]: true }));
  };

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <h1 className="font-heading text-3xl sm:text-5xl font-semibold text-[#59464B] text-balance">
          {page.title}
        </h1>
        <p className="font-letter text-lg italic text-[#76656D]">{page.subtitle}</p>
      </header>

      <div className="flex flex-wrap gap-2">
        {COURT_CASES.map((c, idx) => (
          <button
            key={c.id}
            type="button"
            onClick={() => {
              onPlayTone('click');
              setCaseIdx(idx);
            }}
            className={`rounded-xl px-3.5 py-1.5 text-xs transition-colors ${
              idx === caseIdx
                ? 'bg-[#805C68] text-[#FFFCF8] font-semibold'
                : 'border border-[#E9D9D0] bg-[#FFFCF8] text-[#76656D] hover:text-[#59464B]'
            }`}
          >
            Case #{c.id}
          </button>
        ))}
      </div>

      <div className="ivory-card p-6 sm:p-8 space-y-5">
        <div className="text-xs font-medium text-[#805C68]">
          [FICTIONAL COURTROOM] · Docket #2021-0{current.id}
        </div>
        <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-[#59464B]">
          Charge: {current.charge}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div className="rounded-2xl border border-[#E9D9D0] bg-[#F7F2EC] p-4">
            <div className="text-xs font-medium text-[#805C68]">Exhibit A (Evidence)</div>
            <p className="mt-1 text-[#59464B]">{current.evidence}</p>
          </div>
          <div className="rounded-2xl border border-[#E9D9D0] bg-[#F7F2EC] p-4">
            <div className="text-xs font-medium text-[#B58B9A]">Defendant Statement</div>
            <p className="mt-1 text-[#76656D]">{current.defense}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={dropGavel}
          className="btn-rosewood flex min-h-[44px] items-center gap-2 rounded-2xl px-5 py-2.5 text-sm font-semibold"
        >
          <Gavel className="h-4 w-4" />
          Drop Gavel & Reveal Verdict
        </button>

        {verdictRevealed[current.id] && (
          <div className="champagne-card p-5 space-y-2">
            <div className="text-sm font-semibold text-[#805C68]">
              Verdict: {current.verdict}
            </div>
            <p className="text-sm text-[#59464B]">Sentence: {current.sentence}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export function EgoMachinePage({ page, onPlayTone, onTriggerConfetti }: CommonProps) {
  const [ego, setEgo] = useState(45);

  const pump = () => {
    onPlayTone('click');
    if (ego >= 100) {
      onPlayTone('success');
      onTriggerConfetti();
      setEgo(25);
      return;
    }
    setEgo((v) => Math.min(110, v + 18));
  };

  const statusText =
    ego < 50
      ? 'Normal cute levels. Still needs gentle reminder k tu sab se pyaari hai.'
      : ego < 85
      ? 'Confidence rising! Haircut energy & "Acha lga Bht" vibes active.'
      : ego < 100
      ? 'Danger zone! Cool banne ki acting peak pe hai madam ki.'
      : 'OVERLOAD! Ego popped into pure giggles (Mwhehehehhe). Tap to reset!';

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <h1 className="font-heading text-3xl sm:text-5xl font-semibold text-[#59464B] text-balance">
          {page.title}
        </h1>
        <p className="font-letter text-lg italic text-[#76656D]">{page.subtitle}</p>
      </header>

      <div className="ivory-card p-6 sm:p-8 space-y-6">
        <div className="flex items-center justify-between text-sm font-medium">
          <span className="text-[#76656D]">Current Ego Pressure</span>
          <span className="tabular-nums text-[#805C68] font-semibold">{ego}%</span>
        </div>

        <div className="h-4 w-full overflow-hidden rounded-full bg-[#EFE5E9] border border-[#E9D9D0]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#805C68] via-[#B58B9A] to-[#C5A77B] transition-all duration-200"
            style={{ width: `${Math.min(100, ego)}%` }}
          />
        </div>

        <p className="font-letter text-2xl italic text-[#59464B]">{statusText}</p>

        <div className="flex gap-3">
          <button
            type="button"
            onClick={pump}
            className="btn-rosewood min-h-[44px] rounded-2xl px-5 py-2.5 text-sm font-semibold"
          >
            {ego >= 100 ? 'Reset Pressure' : 'Inject Compliment Fuel (+18%)'}
          </button>
        </div>
      </div>
    </div>
  );
}

export function SystemWarningsPage({ page, onPlayTone }: CommonProps) {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <h1 className="font-heading text-3xl sm:text-5xl font-semibold text-[#59464B] text-balance">
          {page.title}
        </h1>
        <p className="font-letter text-lg italic text-[#76656D]">{page.subtitle}</p>
      </header>

      <div className="ivory-card p-6 space-y-5">
        <div className="flex items-center justify-between border-b border-[#E9D9D0] pb-3">
          <span className="flex items-center gap-2 text-xs font-medium text-[#805C68]">
            <Terminal className="h-4 w-4 text-[#C5A77B]" />
            USHMI.exe Diary Alerts ({SYSTEM_NOTIFICATIONS.length} notes)
          </span>
          <button
            type="button"
            onClick={() => {
              onPlayTone('alert');
              setActiveIdx((prev) => (prev + 1) % SYSTEM_NOTIFICATIONS.length);
            }}
            className="btn-rosewood rounded-xl px-3.5 py-1.5 text-xs font-semibold"
          >
            Next Alert
          </button>
        </div>

        <div className="rounded-2xl border border-[#C5A77B]/50 bg-[#EFE5E9]/70 p-5 text-sm sm:text-base font-medium text-[#59464B]">
          {SYSTEM_NOTIFICATIONS[activeIdx]}
        </div>

        <div className="max-h-72 overflow-y-auto space-y-1.5 pt-2">
          {SYSTEM_NOTIFICATIONS.map((msg, i) => (
            <button
              key={i}
              type="button"
              onClick={() => {
                onPlayTone('click');
                setActiveIdx(i);
              }}
              className={`block w-full rounded-xl px-3 py-2 text-left text-xs transition-colors ${
                i === activeIdx
                  ? 'bg-[#805C68] text-[#FFFCF8] font-medium'
                  : 'text-[#76656D] hover:bg-[#EFE5E9]/70 hover:text-[#59464B]'
              }`}
            >
              <span className={`mr-2 tabular-nums ${i === activeIdx ? 'text-[#E9D9D0]' : 'text-[#B58B9A]'}`}>
                [{String(i + 1).padStart(2, '0')}]
              </span>
              {msg}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

const COMP_TABS = [
  'All',
  'Cuteness',
  'Voice & Smile',
  'Haircut & Vibe',
  'Overthinking & Attitude',
  'Being Remembered',
] as const;

export function ComplimentFactoryPage({ page, onPlayTone, onTriggerConfetti }: CommonProps) {
  const [category, setCategory] = useState<(typeof COMP_TABS)[number]>('All');
  const [index, setIndex] = useState(0);

  const pool =
    category === 'All'
      ? COMPLIMENTS
      : COMPLIMENTS.filter((c) => c.category === category);
  const safeItem = pool[index % pool.length] || COMPLIMENTS[0];

  const handleGenerate = () => {
    onPlayTone('chime');
    setIndex((prev) => pickRandomIndex(pool.length, prev % pool.length));
  };

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <h1 className="font-heading text-3xl sm:text-5xl font-semibold text-[#59464B] text-balance">
          {page.title}
        </h1>
        <p className="font-letter text-lg italic text-[#76656D]">{page.subtitle}</p>
      </header>

      <div className="flex flex-wrap gap-2">
        {COMP_TABS.map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => {
              onPlayTone('click');
              setCategory(tab);
              setIndex(0);
            }}
            className={`rounded-xl px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
              category === tab
                ? 'bg-[#805C68] text-[#FFFCF8] font-semibold'
                : 'border border-[#E9D9D0] bg-[#FFFCF8] text-[#76656D] hover:text-[#59464B] hover:border-[#B58B9A]'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Dusty Mauve + Champagne Sparkle Compliment Card */}
      <div className="misty-card p-6 sm:p-10 space-y-6">
        <div className="flex items-center justify-between text-xs font-medium text-[#805C68]">
          <span className="flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5 text-[#C5A77B] animate-sparkle" />
            {safeItem.category}
          </span>
          <span className="tabular-nums text-[#76656D]">
            Compliment #{safeItem.id} · Pool size {pool.length}
          </span>
        </div>

        <div className="min-h-[130px] flex items-center justify-center rounded-2xl border border-[#C5A77B]/45 bg-[#FFFCF8] p-6 text-center shadow-xs">
          <p className="font-letter text-2xl sm:text-3xl italic leading-snug text-[#59464B]">
            {safeItem.text}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              onPlayTone('success');
              onTriggerConfetti();
            }}
            className="btn-blush min-h-[42px] rounded-2xl px-4 py-2 text-xs font-medium"
          >
            “Mera dil khush ho gya”
          </button>

          <button
            type="button"
            onClick={handleGenerate}
            className="btn-rosewood flex min-h-[44px] items-center gap-2 rounded-2xl px-5 py-2.5 text-sm font-semibold"
          >
            <Sparkles className="h-4 w-4 text-[#E9D9D0]" />
            Generate Another
          </button>
        </div>
      </div>
    </div>
  );
}

export function ReasonsExplorerPage({ page, onPlayTone }: CommonProps) {
  const [filterText, setFilterText] = useState('');
  const filtered = ROMANTIC_NOTES.filter((r) =>
    r.toLowerCase().includes(filterText.trim().toLowerCase())
  );

  return (
    <div className="space-y-6">
      <header className="space-y-3">
        <h1 className="font-heading text-3xl sm:text-5xl font-semibold text-[#59464B] text-balance">
          {page.title}
        </h1>
        <p className="font-letter text-lg italic text-[#76656D]">{page.subtitle}</p>
      </header>

      <div className="flex items-center gap-3">
        <label htmlFor="reasons-filter" className="sr-only">
          Filter romantic reasons
        </label>
        <input
          id="reasons-filter"
          type="text"
          value={filterText}
          onChange={(e) => setFilterText(e.target.value)}
          placeholder="Filter 55 reasons (e.g. donuts, 5 saal, voice, smile)..."
          className="w-full rounded-2xl border border-[#E9D9D0] bg-[#FFFCF8] px-4 py-2.5 text-sm text-[#59464B] placeholder:text-[#76656D]/60 focus:border-[#805C68] focus:outline-none"
        />
        <span className="text-xs font-semibold tabular-nums text-[#805C68] shrink-0">
          {filtered.length} / {ROMANTIC_NOTES.length}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {filtered.map((note, idx) => (
          <div
            key={idx}
            onClick={() => onPlayTone('click')}
            className="misty-card p-4 flex items-start gap-3"
          >
            <span className="text-xs font-semibold tabular-nums text-[#805C68] shrink-0 pt-0.5">
              {String(idx + 1).padStart(2, '0')}
            </span>
            <p className="text-sm text-[#59464B] leading-relaxed">{note}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

const RAW_FLIRTS = [
  'Abe oyee sun yaar itni cute kyun hai tu sach bata??',
  'Madam aapko kisne itna special banne ki permission di?',
  'Sunoooo ek baat bolni thi — aaj kuch zyada hi yaad aa rahi ho bishshshs.',
  'Aapki overthinking aur mera pagalpan, what a dangerous combination.',
  'Tryna act cool jab ke mujhe pta hai abhi muskura rahi ho.',
  'Yk what tum genuinely bohot important ho mere liye.',
  'Ek baar Hanjiiiii bol do yaar, poora mood set ho jayega.',
  'Itni choti ho phir bhi poora dimagh gher ke bethi ho my loveee.',
];

const SMOOTH_FLIRTS = [
  '5 saal ho gye magar jab bhi tumhara message aata hai, dil thoda sa ruk hi jata hai.',
  'Tumhari smile aur tumhari awaaz — dono mil ke mera har kharab din jeet leti hain.',
  'Chahe traditional kapdon me ho ya kisi cafe me, tumhari presence sab se alag rehti hai.',
  'Mujhe tumse har roz dubara pyaar ho jata hai, bina kisi badi wajah ke.',
  'Tum meri woh aadat ho jo main zindagi bhar nhi chhodna chahta.',
  'Jab tum kehti ho ap itne sweet kyun ho, wajah hamesha tum hoti ho.',
];

export function FlirtingMachinePage({ page, onPlayTone }: CommonProps) {
  const [mode, setMode] = useState<'raw' | 'smooth'>('raw');
  const [idx, setIdx] = useState(0);
  const pool = mode === 'raw' ? RAW_FLIRTS : SMOOTH_FLIRTS;

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <h1 className="font-heading text-3xl sm:text-5xl font-semibold text-[#59464B] text-balance">
          {page.title}
        </h1>
        <p className="font-letter text-lg italic text-[#76656D]">{page.subtitle}</p>
      </header>

      <div className="misty-card p-6 sm:p-10 space-y-6">
        <div className="inline-flex rounded-2xl bg-[#FFFCF8] p-1 border border-[#E9D9D0]">
          <button
            type="button"
            onClick={() => {
              onPlayTone('click');
              setMode('raw');
              setIdx(0);
            }}
            className={`rounded-xl px-4 py-2 text-xs font-medium transition-colors ${
              mode === 'raw' ? 'bg-[#805C68] text-[#FFFCF8] font-semibold' : 'text-[#76656D]'
            }`}
          >
            Raw Hinglish Mode
          </button>
          <button
            type="button"
            onClick={() => {
              onPlayTone('click');
              setMode('smooth');
              setIdx(0);
            }}
            className={`rounded-xl px-4 py-2 text-xs font-medium transition-colors ${
              mode === 'smooth' ? 'bg-[#B58B9A] text-[#FFFCF8] font-semibold' : 'text-[#76656D]'
            }`}
          >
            Velvet Smooth Mode
          </button>
        </div>

        <div className="min-h-[120px] flex items-center justify-center rounded-2xl border border-[#C5A77B]/45 bg-[#FFFCF8] p-6 text-center">
          <p className="font-letter text-2xl sm:text-3xl italic text-[#59464B]">
            {pool[idx % pool.length]}
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            onPlayTone('chime');
            setIdx((prev) => pickRandomIndex(pool.length, prev));
          }}
          className="btn-rosewood flex min-h-[44px] items-center gap-2 rounded-2xl px-5 py-2.5 text-sm font-semibold"
        >
          <RefreshCw className="h-4 w-4" />
          Dispense Next Line
        </button>
      </div>
    </div>
  );
}

const BLUSH_TESTS = [
  { label: '“Damnn new haircut bish??? Acha lga Bht”', delta: 28 },
  { label: '“Yad bhi rh gya har choti baat jo tune kahi thi”', delta: 32 },
  { label: '“Tum meri sirf girlfriend nhi, best friend bhi ho”', delta: 24 },
  { label: '“Tryna act cool jab ke sab se adorable ho”', delta: 26 },
];

export function BlushingMeterPage({ page, onPlayTone, onTriggerConfetti }: CommonProps) {
  const [level, setLevel] = useState(15);

  const testLine = (delta: number) => {
    onPlayTone('chime');
    const next = Math.min(100, level + delta);
    setLevel(next);
    if (next === 100) {
      onTriggerConfetti();
    }
  };

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <h1 className="font-heading text-3xl sm:text-5xl font-semibold text-[#59464B] text-balance">
          {page.title}
        </h1>
        <p className="font-letter text-lg italic text-[#76656D]">{page.subtitle}</p>
      </header>

      <div className="misty-card p-6 sm:p-8 space-y-6">
        <div className="flex justify-between text-sm font-medium">
          <span className="text-[#76656D]">Cool Act Breakdown Level</span>
          <span className="tabular-nums text-[#805C68] font-semibold">{level}%</span>
        </div>
        <div className="h-3.5 w-full overflow-hidden rounded-full bg-[#FFFCF8] border border-[#E9D9D0]">
          <div
            className="h-full bg-gradient-to-r from-[#B58B9A] via-[#805C68] to-[#C5A77B] transition-all duration-300"
            style={{ width: `${level}%` }}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {BLUSH_TESTS.map((t) => (
            <button
              key={t.label}
              type="button"
              onClick={() => testLine(t.delta)}
              className="ivory-card-subtle p-4 text-left text-sm text-[#59464B] hover:border-[#805C68]"
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-medium text-[#805C68]">
            {level >= 100
              ? 'ALERT: Coolness failed! “Ap itne sweet kyun ho??” triggered!'
              : 'Tap lines above to test Ushmi’s straight-face defense.'}
          </span>
          <button
            type="button"
            onClick={() => setLevel(10)}
            className="text-xs text-[#76656D] underline hover:text-[#59464B]"
          >
            Reset Meter
          </button>
        </div>
      </div>
    </div>
  );
}

export function DailyComplimentPage({ page, onPlayTone, onTriggerConfetti }: CommonProps) {
  const [revealed, setRevealed] = useState(false);
  const dailyIdx = getDailyIndex(new Date(), COMPLIMENTS.length);
  const item = COMPLIMENTS[dailyIdx];

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <h1 className="font-heading text-3xl sm:text-5xl font-semibold text-[#59464B] text-balance">
          {page.title}
        </h1>
        <p className="font-letter text-lg italic text-[#76656D]">{page.subtitle}</p>
      </header>

      <div className="champagne-card p-6 sm:p-10 text-center space-y-6">
        <div className="text-xs font-medium text-[#805C68]">
          Locked For Today’s Date · Entry #{item.id}
        </div>
        {!revealed ? (
          <div className="space-y-4 py-4">
            <p className="text-sm text-[#76656D]">
              Aaj ke din ka special compliment sealed hai. Open krne ke liye tap kro.
            </p>
            <button
              type="button"
              onClick={() => {
                onPlayTone('success');
                onTriggerConfetti();
                setRevealed(true);
              }}
              className="btn-rosewood min-h-[44px] rounded-2xl px-6 py-2.5 text-sm font-semibold"
            >
              Unseal Today’s Compliment
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <p className="font-letter text-2xl sm:text-3xl italic text-[#59464B]">{item.text}</p>
            <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#805C68]">
              <CheckCircle2 className="h-4 w-4 text-[#C5A77B]" />
              Category: {item.category}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
