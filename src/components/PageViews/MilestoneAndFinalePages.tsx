import { useEffect, useState } from 'react';
import {
  ArrowRight,
  BatteryCharging,
  Calendar,
  Camera,
  Coffee,
  Compass,
  Feather,
  Moon,
  Printer,
  Sparkles,
  Sun,
} from 'lucide-react';
import { CHAPTERS, PAGES, PageEntry, getPageIdBySlug } from '../../data/pages';
import { LETTERS } from '../../data/contentPools';
import {
  getAnniversaryStats,
  getBirthdayCountdown,
  getNextAnniversaryCountdown,
  getTargetBirthdayCountdown,
} from '../../utils/timeAndMath';

interface CommonProps {
  page: PageEntry;
  visitedIds: number[];
  favouriteIds: number[];
  emergencyCount: number;
  onNavigate: (pageId: number) => void;
  onTriggerConfetti: () => void;
  onPlayTone: (kind?: 'click' | 'chime' | 'success' | 'alert') => void;
}

const ALT_TITLES = [
  'ABEEEEH USHMIIII',
  'The Ushmi Universe',
  'A Website for My Favourite Headache',
  'One Girl, Unlimited Drama',
  'Muharib’s Little Universe',
];

export function WelcomePage({ page, onNavigate, onPlayTone, onTriggerConfetti }: CommonProps) {
  const [titleIdx, setTitleIdx] = useState(0);
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const birthdayTarget = getTargetBirthdayCountdown(now);
  const units = [
    { label: 'Days', value: String(birthdayTarget.days).padStart(2, '0') },
    { label: 'Hours', value: String(birthdayTarget.hours).padStart(2, '0') },
    { label: 'Minutes', value: String(birthdayTarget.minutes).padStart(2, '0') },
    { label: 'Seconds', value: String(birthdayTarget.seconds).padStart(2, '0') },
  ];

  return (
    <div className="space-y-8 py-2">
      {/* Live Birthday Countdown — First & Most Prominent on Landing */}
      <section
        aria-label="Countdown to Ushmi's Birthday"
        data-testid="birthday-countdown-panel"
        className="letter-paper relative overflow-hidden p-6 sm:p-10 text-center space-y-5"
      >
        <div className="space-y-1.5">
          <div className="text-xs font-semibold uppercase tracking-[0.2em] text-[#805C68]">
            Countdown to Ushmi&apos;s Birthday
          </div>
          <div className="font-heading text-2xl sm:text-4xl font-semibold text-[#59464B]">
            16 January 2027
          </div>
        </div>

        <div className="mx-auto h-px w-28 bg-gradient-to-r from-transparent via-[#C5A77B]/70 to-transparent" />

        {birthdayTarget.reached ? (
          <div className="py-4 space-y-2">
            <div className="font-heading text-3xl sm:text-5xl font-bold text-[#805C68]">
              Happy Birthday Ushmi!
            </div>
            <p className="font-letter text-lg sm:text-xl italic text-[#76656D]">
              16 January 2027 has arrived — wishing you every quiet joy and celebration today.
            </p>
          </div>
        ) : (
          <div className="mx-auto grid max-w-2xl grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
            {units.map((unit) => (
              <div
                key={unit.label}
                className="rounded-2xl border border-[#E9D9D0] bg-[#F7F2EC]/80 px-3 py-4 sm:py-5 flex flex-col items-center justify-center min-w-0"
              >
                <span
                  data-testid={`countdown-${unit.label.toLowerCase()}`}
                  className="font-heading text-4xl sm:text-5xl font-bold tabular-nums tracking-tight text-[#59464B] leading-none"
                >
                  {unit.value}
                </span>
                <span className="mt-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#805C68]">
                  {unit.label}
                </span>
              </div>
            ))}
          </div>
        )}
      </section>

      <div className="champagne-card relative overflow-hidden p-8 sm:p-12 text-center space-y-6">
        {/* Delicate CSS/SVG ethereal botanical & star ornament */}
        <svg
          aria-hidden="true"
          viewBox="0 0 220 44"
          className="mx-auto h-10 w-44 opacity-85"
        >
          <line x1="12" y1="22" x2="88" y2="22" stroke="#C5A77B" strokeWidth="1" strokeOpacity="0.65" />
          <line x1="132" y1="22" x2="208" y2="22" stroke="#C5A77B" strokeWidth="1" strokeOpacity="0.65" />
          <path
            d="M110 8 C111.5 17 115 20.5 124 22 C115 23.5 111.5 27 110 36 C108.5 27 105 23.5 96 22 C105 20.5 108.5 17 110 8 Z"
            fill="none"
            stroke="#805C68"
            strokeWidth="1.2"
          />
          <circle cx="110" cy="22" r="2.2" fill="#C5A77B" />
          <circle cx="88" cy="22" r="1.5" fill="#B58B9A" />
          <circle cx="132" cy="22" r="1.5" fill="#B58B9A" />
        </svg>

        <div className="text-xs font-semibold tracking-widest text-[#805C68]">
          26 JUNE 2021 — PRESENT · PERSONAL DIARY & ROMANTIC UNIVERSE
        </div>

        <h1 className="font-heading text-4xl sm:text-6xl font-bold tracking-tight text-[#59464B] text-balance">
          {ALT_TITLES[titleIdx]}
        </h1>

        <p className="mx-auto max-w-xl font-letter text-xl sm:text-2xl italic text-[#805C68]">
          Welcome to your very own little universe. Made by Muhammad specifically for one particular headache.
        </p>

        <div className="mx-auto max-w-2xl space-y-3 text-sm sm:text-base text-[#76656D] leading-relaxed">
          {page.leadParagraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => {
              onPlayTone('success');
              onTriggerConfetti();
              onNavigate(4);
            }}
            className="btn-rosewood flex min-h-[48px] items-center gap-2 rounded-2xl px-7 py-3 text-sm font-semibold"
          >
            Enter Constellation Hub
            <ArrowRight className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => {
              onPlayTone('click');
              onNavigate(2);
            }}
            className="btn-blush min-h-[48px] rounded-2xl px-5 py-3 text-sm font-medium"
          >
            Start Page By Page (02)
          </button>

          <button
            type="button"
            onClick={() => {
              onPlayTone('click');
              setTitleIdx((i) => (i + 1) % ALT_TITLES.length);
            }}
            className="btn-blush min-h-[48px] rounded-2xl px-4 py-3 text-xs font-medium text-[#805C68]"
          >
            Cycle Title ({titleIdx + 1}/{ALT_TITLES.length})
          </button>
        </div>
      </div>
    </div>
  );
}

const DASHBOARD_ID = getPageIdBySlug('dashboard', 4);
const DONUT_DATE_ID = getPageIdBySlug('donut-date', 28);

const FEATURED_SHORTCUTS = [
  { id: getPageIdBySlug('appearance-appreciation', 36), label: 'Appearance & Haircut Worship', note: 'Dark bob, black look & mirror selfie' },
  { id: getPageIdBySlug('saree-wala-scene', 37), label: 'Saree Wala Scene', note: 'Green saree, glasses, bangles & guard cat' },
  { id: getPageIdBySlug('locked-letter', 61), label: 'Locked Letter (Ushu)', note: 'Password-protected raw letter' },
  { id: getPageIdBySlug('compliment-factory', 34), label: 'Compliment Factory', note: '170+ flirty & sincere lines' },
  { id: getPageIdBySlug('wallpaper-wala-scene', 31), label: 'Wallpaper Wala Scene', note: '“You can think she’s my gf”' },
  { id: getPageIdBySlug('donut-date', 28), label: 'Donut + Coke Zero', note: 'Btw wanna eat donuts? Yessirr' },
  { id: getPageIdBySlug('gudboi-badge', 18), label: 'Gudboi File & Badge', note: 'Saved in her phone as gudboi' },
  { id: getPageIdBySlug('final-letter', 81), label: 'Final Letter', note: 'The grand finale climax' },
];

export function DashboardPage({
  page,
  visitedIds,
  favouriteIds,
  onNavigate,
  onPlayTone,
}: CommonProps) {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const t = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(t);
  }, []);

  const anniv = getAnniversaryStats(now);
  const bday = getBirthdayCountdown(now);

  return (
    <div className="space-y-10">
      <header className="space-y-3">
        <h1 className="font-heading text-3xl sm:text-5xl font-semibold text-[#59464B] text-balance">
          {page.title}
        </h1>
        <p className="font-letter text-lg italic text-[#76656D]">{page.subtitle}</p>
      </header>

      {/* Live Key Metrics Row */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="ivory-card p-4">
          <div className="text-[11px] font-medium text-[#76656D] whitespace-nowrap truncate">
            Since 26 Jun 2021
          </div>
          <div className="mt-1 font-heading text-xl sm:text-2xl font-bold tabular-nums text-[#59464B] whitespace-nowrap">
            {anniv.totalDays.toLocaleString()} Days
          </div>
          <div className="mt-0.5 text-xs text-[#805C68] tabular-nums">
            {anniv.years}y · {anniv.months}m · {anniv.days}d
          </div>
        </div>

        <div className="ivory-card p-4">
          <div className="text-[11px] font-medium text-[#76656D] whitespace-nowrap truncate">
            16 Jan Birthday
          </div>
          <div className="mt-1 font-heading text-xl sm:text-2xl font-bold tabular-nums text-[#59464B] whitespace-nowrap">
            {bday.isToday ? 'TODAY!' : `${bday.calendarDays} Days`}
          </div>
          <div className="mt-0.5 text-xs text-[#76656D]">16 Jan · Year unknown</div>
        </div>

        <div className="ivory-card p-4">
          <div className="text-[11px] font-medium text-[#76656D] whitespace-nowrap truncate">
            Pages Explored
          </div>
          <div className="mt-1 font-heading text-xl sm:text-2xl font-bold tabular-nums text-[#59464B] whitespace-nowrap">
            {visitedIds.length} / {PAGES.length}
          </div>
          <div className="mt-0.5 text-xs text-[#805C68]">
            {Math.round((visitedIds.length / PAGES.length) * 100)}% complete
          </div>
        </div>

        <div className="ivory-card p-4">
          <div className="text-[11px] font-medium text-[#76656D] whitespace-nowrap truncate">
            Saved Keepsakes
          </div>
          <div className="mt-1 font-heading text-xl sm:text-2xl font-bold tabular-nums text-[#59464B] whitespace-nowrap">
            {favouriteIds.length}
          </div>
          <div className="mt-0.5 text-xs text-[#B58B9A]">Stored locally</div>
        </div>
      </section>

      {/* Featured Shortcuts */}
      <section className="space-y-3">
        <h2 className="font-heading text-2xl font-semibold text-[#59464B]">
          Featured Highlights
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {FEATURED_SHORTCUTS.map((sc) => (
            <button
              key={sc.id}
              type="button"
              onClick={() => {
                onPlayTone('click');
                onNavigate(sc.id);
              }}
              className="ivory-card-subtle p-4 text-left"
            >
              <div className="text-xs font-semibold text-[#805C68]">Page {sc.id}</div>
              <div className="mt-1 text-sm font-semibold text-[#59464B]">{sc.label}</div>
              <div className="mt-0.5 text-xs text-[#76656D]">{sc.note}</div>
            </button>
          ))}
        </div>
      </section>

      {/* 6 Chapters Overview */}
      <section className="space-y-4">
        <h2 className="font-heading text-2xl font-semibold text-[#59464B]">
          All 6 Chapters ({PAGES.length} Pages)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {CHAPTERS.map((ch) => {
            const chPages = PAGES.filter((p) => p.chapterId === ch.id);
            const chVisited = chPages.filter((p) => visitedIds.includes(p.id)).length;
            return (
              <div key={ch.id} className="ivory-card p-5 space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-xs font-medium text-[#805C68]">
                      Chapter {ch.number} · Pages {ch.startPage}–{ch.endPage}
                    </div>
                    <h3 className="mt-1 font-heading text-2xl font-semibold text-[#59464B]">
                      {ch.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#76656D]">{ch.subtitle}</p>
                  </div>
                  <span className="text-xs font-semibold tabular-nums text-[#805C68]">
                    {chVisited}/{chPages.length}
                  </span>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {chPages.map((p) => {
                    const isVisited = visitedIds.includes(p.id);
                    return (
                      <button
                        key={p.id}
                        type="button"
                        title={`Page ${p.id}: ${p.title}`}
                        onClick={() => {
                          onPlayTone('click');
                          onNavigate(p.id);
                        }}
                        className={`h-8 min-w-[32px] rounded-xl px-2 text-xs tabular-nums transition-colors ${
                          isVisited
                            ? 'bg-[#805C68] text-[#FFFCF8] font-semibold'
                            : 'bg-[#F7F2EC] border border-[#E9D9D0] text-[#76656D] hover:border-[#B58B9A] hover:text-[#59464B]'
                        }`}
                      >
                        {p.id}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

export function DonutDatePage({ page, onPlayTone, onTriggerConfetti }: CommonProps) {
  const [reply, setReply] = useState('');
  const [flavor, setFlavor] = useState('Classic Glazed');
  const [drink, setDrink] = useState('Chilled Coke Zero');

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <h1 className="font-heading text-3xl sm:text-5xl font-semibold text-[#59464B] text-balance">
          {page.title}
        </h1>
        <p className="font-letter text-lg italic text-[#76656D]">{page.subtitle}</p>
      </header>

      <div className="champagne-card p-6 sm:p-8 space-y-6">
        <div className="rounded-2xl border border-[#E9D9D0] bg-[#FFFCF8] p-5 space-y-2">
          <div className="text-xs font-medium text-[#805C68]">Ushmi sent a message:</div>
          <div className="font-letter text-3xl italic text-[#59464B]">“Btw wanna eat donuts?”</div>
          <p className="text-xs text-[#76656D]">
            Official Date Rule: “tea dety rehna” + her confirmed favourite drink (Coke Zero) mandatory!
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <div className="text-xs font-medium text-[#76656D]">Pick Donut Vibe:</div>
            <div className="flex flex-wrap gap-2">
              {['Classic Glazed', 'Double Chocolate', 'Mystery Box'].map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => {
                    onPlayTone('click');
                    setFlavor(f);
                  }}
                  className={`rounded-xl px-3.5 py-2 text-xs font-medium ${
                    flavor === f
                      ? 'bg-[#805C68] text-[#FFFCF8] font-semibold'
                      : 'border border-[#E9D9D0] bg-[#FFFCF8] text-[#76656D]'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <div className="text-xs font-medium text-[#76656D]">Confirmed Drink Pairing:</div>
            <div className="flex flex-wrap gap-2">
              {['Chilled Coke Zero', 'Chai (Paratha Mood)', 'Both Please'].map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => {
                    onPlayTone('click');
                    setDrink(d);
                  }}
                  className={`rounded-xl px-3.5 py-2 text-xs font-medium ${
                    drink === d
                      ? 'bg-[#805C68] text-[#FFFCF8] font-semibold'
                      : 'border border-[#E9D9D0] bg-[#FFFCF8] text-[#76656D]'
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          {['Yessirr!!', 'Sure sure, kab chalna hai?'].map((ans) => (
            <button
              key={ans}
              type="button"
              onClick={() => {
                onPlayTone('success');
                onTriggerConfetti();
                setReply(
                  `Confirmed: ${ans} (${flavor} + ${drink} reserved). Donut + Coke Zero bribery + “tea dety rehna” always beats attitude.`
                );
              }}
              className="btn-rosewood min-h-[44px] rounded-2xl px-5 py-2.5 text-sm font-semibold"
            >
              Reply: “{ans}”
            </button>
          ))}
        </div>

        {reply && (
          <div className="rounded-2xl border border-[#C5A77B] bg-[#FFFCF8] p-4 text-sm text-[#59464B]">
            {reply}
          </div>
        )}
      </div>
    </div>
  );
}

export function HaircutRevealPage({ page, onNavigate, onPlayTone, onTriggerConfetti }: CommonProps) {
  const [step, setStep] = useState(1);

  const steps = [
    { who: 'Ushmi', text: 'Me new haircut krwa k ayi hn' },
    { who: 'Muharib', text: 'Damnn new haircut bish???' },
    { who: 'Ushmi', text: 'yesssirr · “This time I had a bit of more hairs” · “tryna act cool”' },
    { who: 'Muharib', text: 'Acha lga · Bht · Sach me bht pyaari lag rahi ho madam' },
  ];

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <h1 className="font-heading text-3xl sm:text-5xl font-semibold text-[#59464B] text-balance">
          {page.title}
        </h1>
        <p className="font-letter text-lg italic text-[#76656D]">{page.subtitle}</p>
      </header>

      <div className="misty-card p-6 sm:p-8 space-y-5">
        <div className="space-y-3">
          {steps.slice(0, step).map((s, idx) => (
            <div
              key={idx}
              className={`flex ${s.who === 'Muharib' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-md rounded-2xl px-4 py-3 text-sm shadow-xs ${
                  s.who === 'Muharib'
                    ? 'bg-[#805C68] text-[#FFFCF8]'
                    : 'bg-[#FFFCF8] border border-[#E9D9D0] text-[#59464B]'
                }`}
              >
                <div
                  className={`text-[11px] font-medium mb-1 ${
                    s.who === 'Muharib' ? 'text-[#E9D9D0]' : 'text-[#805C68]'
                  }`}
                >
                  {s.who}
                </div>
                <div>{s.text}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {step < steps.length ? (
            <button
              type="button"
              onClick={() => {
                onPlayTone('chime');
                const next = step + 1;
                setStep(next);
                if (next === steps.length) onTriggerConfetti();
              }}
              className="btn-rosewood min-h-[44px] rounded-2xl px-5 py-2.5 text-sm font-semibold"
            >
              Reveal Next Message ({step}/{steps.length})
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setStep(1)}
              className="btn-blush min-h-[42px] rounded-2xl px-4 py-2 text-xs font-medium text-[#805C68]"
            >
              Replay Reveal
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              onPlayTone('chime');
              onNavigate(getPageIdBySlug('appearance-appreciation', 36));
            }}
            className="btn-blush min-h-[42px] rounded-2xl px-4 py-2 text-xs font-semibold text-[#59464B]"
          >
            Open Full Appearance & Haircut Worship →
          </button>
        </div>
      </div>
    </div>
  );
}

export function NanoAnd67Page({ page, onPlayTone }: CommonProps) {
  const [laughCount, setLaughCount] = useState(0);

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <h1 className="font-heading text-3xl sm:text-5xl font-semibold text-[#59464B] text-balance">
          {page.title}
        </h1>
        <p className="font-letter text-lg italic text-[#76656D]">{page.subtitle}</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="champagne-card p-6 space-y-3">
          <div className="text-xs font-semibold text-[#805C68]">File #01 · Nano Home</div>
          <h2 className="font-heading text-3xl text-[#59464B]">“Its my nano home”</h2>
          <p className="font-letter text-2xl italic text-[#805C68]">“It’s guduudud”</p>
          <p className="text-sm text-[#76656D]">
            Cozy home energy jahan aate hi alag hi sukoon milta hai. Context preserved without inventing extra lore.
          </p>
        </div>

        <div className="ivory-card p-6 space-y-4">
          <div className="text-xs font-semibold text-[#B58B9A]">File #02 · Classified Number</div>
          <h2 className="font-heading text-3xl text-[#59464B]">“67” · Mwhehehehhe</h2>
          <p className="text-sm text-[#76656D]">
            Official Lore Status: <span className="font-semibold text-[#805C68]">[MEANING UNKNOWN]</span>. Never invented, purely celebrated.
          </p>
          <button
            type="button"
            onClick={() => {
              onPlayTone('chime');
              setLaughCount((c) => c + 1);
            }}
            className="btn-rosewood min-h-[42px] rounded-2xl px-4 py-2 text-xs font-semibold"
          >
            Trigger Mwhehehehhe ({laughCount})
          </button>
        </div>
      </div>
    </div>
  );
}

export function BatteryAndCameraPage({ page, onPlayTone }: CommonProps) {
  const [battery, setBattery] = useState(4);
  const [instaReply, setInstaReply] = useState('');
  const [checks, setChecks] = useState<string[]>([]);
  const careItems = [
    'Khana kha lena (avoid slipper threat!)',
    'Phone charge kr lena',
    'Pani & medicine',
    'Sleep on time',
    'Rest eyes if tired (no 1-eye typing!)',
  ];

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <h1 className="font-heading text-3xl sm:text-5xl font-semibold text-[#59464B] text-balance">
          {page.title}
        </h1>
        <p className="font-letter text-lg italic text-[#76656D]">{page.subtitle}</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="ivory-card p-6 space-y-4">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-xs font-semibold text-[#805C68]">
              <BatteryCharging className="h-4 w-4 text-[#C5A77B]" />
              Ushmi’s Phone Battery
            </span>
            <span className="font-heading text-xl font-bold tabular-nums text-[#59464B]">
              {battery}%
            </span>
          </div>
          <p className="text-sm text-[#76656D]">
            {battery < 15
              ? 'CRITICAL: Phone marne wala hai aur charger 2 feet door pada hai madam.'
              : 'Good job! Ab aaram se baat ho skti hai bina cut off hue.'}
          </p>
          <button
            type="button"
            onClick={() => {
              onPlayTone('success');
              setBattery((b) => (b < 90 ? 100 : 4));
            }}
            className="btn-rosewood min-h-[42px] rounded-2xl px-4 py-2 text-xs font-semibold"
          >
            {battery < 15 ? 'Plug Charger Now' : 'Simulate 4% Ushmi Mode'}
          </button>
        </div>

        <div className="misty-card p-6 space-y-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#805C68]">
            <Camera className="h-4 w-4 text-[#B58B9A]" />
            Camera Quality & One-Eye Typing Lore
          </div>
          <p className="font-letter text-2xl italic text-[#59464B]">
            “Ignore the damn camera quality”
          </p>
          <p className="text-sm text-[#76656D]">
            Chahe camera pixels kam hon ya eye irritation me ek aankh band kr ke typing krni pade — tumhari dedication aur simplicity sab pe bhaari padti hai. (Bas thoda rest bhi kr lena!)
          </p>
        </div>
      </div>

      {/* Playful Deleted Insta Banter */}
      <div className="champagne-card p-6 space-y-4">
        <div className="text-xs font-semibold text-[#805C68]">
          Playful Social Archive · After Deleting Insta
        </div>
        <h2 className="font-heading text-2xl font-semibold text-[#59464B]">
          “Gimme a insta acc”
        </h2>
        <p className="text-sm text-[#76656D]">
          Jab madam khud account delete kr ke phir bolti hain “Gimme a insta acc” — your gudboi stays ready with backup patience.
        </p>
        <button
          type="button"
          onClick={() => {
            onPlayTone('chime');
            setInstaReply('Gudboi Response: Account bana ke de dunga madam, bas khana mat skip krna!');
          }}
          className="btn-blush min-h-[42px] rounded-2xl px-4 py-2 text-xs font-semibold"
        >
          Trigger Gudboi Reply
        </button>
        {instaReply && (
          <p className="text-sm font-medium text-[#805C68]">{instaReply}</p>
        )}
      </div>

      <div className="ivory-card p-6 space-y-3">
        <div className="text-xs font-semibold text-[#805C68]">Daily Caring Checklist</div>
        <div className="flex flex-wrap gap-2">
          {careItems.map((item) => {
            const active = checks.includes(item);
            return (
              <button
                key={item}
                type="button"
                onClick={() => {
                  onPlayTone('click');
                  setChecks((prev) =>
                    prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
                  );
                }}
                className={`rounded-2xl px-3.5 py-2 text-xs font-medium transition-colors ${
                  active
                    ? 'bg-[#805C68] text-[#FFFCF8] font-semibold'
                    : 'border border-[#E9D9D0] bg-[#F7F2EC] text-[#76656D]'
                }`}
              >
                {active ? `✓ ${item}` : item}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

const FAV_NOTIFICATIONS = [
  '“Miss u · Wyydydyd”',
  '“Hanjiiiii · Btw wanna eat donuts?” (with chilled Coke Zero)',
  '“Mera dil khush ho gya · ap itne sweet kyun ho”',
  '“Ushmi uth gyi?” · Seen in mind, replied 20 mins later',
];

export function NotificationChatPage({ page, onPlayTone }: CommonProps) {
  const [pingCount, setPingCount] = useState(0);

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <h1 className="font-heading text-3xl sm:text-5xl font-semibold text-[#59464B] text-balance">
          {page.title}
        </h1>
        <p className="font-letter text-lg italic text-[#76656D]">{page.subtitle}</p>
      </header>

      <div className="misty-card p-6 sm:p-8 space-y-5">
        <div className="rounded-2xl border border-[#C5A77B]/55 bg-[#FFFCF8] p-5 space-y-3 shadow-xs">
          <div className="flex items-center justify-between text-xs font-semibold text-[#805C68]">
            <span>USHMI · Notification for “gudboi”</span>
            <span className="text-[#B58B9A]">now</span>
          </div>
          <p className="font-letter text-2xl italic text-[#59464B]">
            {FAV_NOTIFICATIONS[pingCount % FAV_NOTIFICATIONS.length]}
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            onPlayTone('chime');
            setPingCount((c) => c + 1);
          }}
          className="btn-rosewood min-h-[44px] rounded-2xl px-5 py-2.5 text-sm font-semibold"
        >
          Preview Next Favourite Notification
        </button>
      </div>
    </div>
  );
}

export function MorningNightPage({ page, onPlayTone }: CommonProps) {
  const [phase, setPhase] = useState<'morning' | 'night' | 'inverted'>('morning');

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <h1 className="font-heading text-3xl sm:text-5xl font-semibold text-[#59464B] text-balance">
          {page.title}
        </h1>
        <p className="font-letter text-lg italic text-[#76656D]">{page.subtitle}</p>
      </header>

      <div className="misty-card p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              onPlayTone('click');
              setPhase('morning');
            }}
            className={`flex items-center gap-2 rounded-2xl px-4 py-2 text-xs font-semibold ${
              phase === 'morning'
                ? 'bg-[#805C68] text-[#FFFCF8]'
                : 'border border-[#E9D9D0] bg-[#FFFCF8] text-[#76656D]'
            }`}
          >
            <Sun className="h-4 w-4 text-[#C5A77B]" />
            Gudmorningggg
          </button>
          <button
            type="button"
            onClick={() => {
              onPlayTone('click');
              setPhase('inverted');
            }}
            className={`flex items-center gap-2 rounded-2xl px-4 py-2 text-xs font-semibold ${
              phase === 'inverted'
                ? 'bg-[#805C68] text-[#FFFCF8]'
                : 'border border-[#E9D9D0] bg-[#FFFCF8] text-[#76656D]'
            }`}
          >
            <Sparkles className="h-4 w-4 text-[#C5A77B]" />
            Night “Gudmorninggg”
          </button>
          <button
            type="button"
            onClick={() => {
              onPlayTone('click');
              setPhase('night');
            }}
            className={`flex items-center gap-2 rounded-2xl px-4 py-2 text-xs font-semibold ${
              phase === 'night'
                ? 'bg-[#B58B9A] text-[#FFFCF8]'
                : 'border border-[#E9D9D0] bg-[#FFFCF8] text-[#76656D]'
            }`}
          >
            <Moon className="h-4 w-4" />
            Good nighttttt
          </button>
        </div>

        {phase === 'morning' ? (
          <div className="space-y-3">
            <h2 className="font-heading text-3xl text-[#59464B]">
              “Gudmorningggg bishshshs — Ushmi uth gyi madam??”
            </h2>
            <p className="text-sm sm:text-base text-[#76656D] leading-relaxed">
              Subah ka stranger roleplay ho ya neend bhari awaaz me “Hanjiiiii”, din ki shuruat tumhare message se sab se achi hoti hai. Khana aur chai skip mat krna warna slipper threat active ho jayega!
            </p>
          </div>
        ) : phase === 'inverted' ? (
          <div className="space-y-3">
            <h2 className="font-heading text-3xl text-[#805C68]">
              “Gudmorninggg” (at 11:45 PM) · Seen & Replied In Mind
            </h2>
            <p className="text-sm sm:text-base text-[#76656D] leading-relaxed">
              Hamara time-zone poori tarah ulta chal skta hai — raat ko “Gudmorningggg” bolna aur dopahar me neend se uth ke “Ushmi uth gyi” sunna, phir seen message ka jawab dil me hi de dena. Pure chaos, zero regret.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            <h2 className="font-heading text-3xl text-[#805C68]">
              “Good nighttttt bishshshs · Ilyyyyy sooo muchhh · Dream of meeee · Take careeeee”
            </h2>
            <p className="text-sm sm:text-base text-[#76656D] leading-relaxed">
              Raat ko 2 baje overthink krne ke bajaye aaram se so jana. Tumhara gudboi yahin hai — kal subah phir yahin milunga.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export function TimersPage({ page }: CommonProps) {
  const [now, setNow] = useState(() => new Date());
  const [muharibBday, setMuharibBday] = useState(() => {
    try {
      return localStorage.getItem('ushmi_his_bday') || '3 August (Unconfirmed Placeholder)';
    } catch {
      return '3 August (Unconfirmed Placeholder)';
    }
  });

  useEffect(() => {
    const t = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(t);
  }, []);

  const anniv = getAnniversaryStats(now);
  const nextAnniv = getNextAnniversaryCountdown(now);
  const bday = getBirthdayCountdown(now);

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <h1 className="font-heading text-3xl sm:text-5xl font-semibold text-[#59464B] text-balance">
          {page.title}
        </h1>
        <p className="font-letter text-lg italic text-[#76656D]">{page.subtitle}</p>
      </header>

      {/* Pre-filled Anniversary Counter */}
      <div className="champagne-card p-6 sm:p-8 space-y-4">
        <div className="flex items-center gap-2 text-xs font-semibold text-[#805C68]">
          <Calendar className="h-4 w-4 text-[#C5A77B]" />
          Anniversary Counter · Starting 26 June 2021
        </div>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 text-center">
          {[
            { label: 'Years', val: anniv.years },
            { label: 'Months', val: anniv.months },
            { label: 'Days', val: anniv.days },
            { label: 'Hours', val: anniv.hours },
            { label: 'Minutes', val: anniv.minutes },
            { label: 'Seconds', val: anniv.seconds },
          ].map((u) => (
            <div key={u.label} className="rounded-2xl bg-[#FFFCF8] border border-[#E9D9D0] p-3">
              <div className="font-heading text-2xl sm:text-3xl font-bold tabular-nums text-[#59464B]">
                {String(u.val).padStart(2, '0')}
              </div>
              <div className="mt-1 text-[11px] text-[#76656D]">{u.label}</div>
            </div>
          ))}
        </div>
        <p className="text-xs font-medium text-[#805C68] tabular-nums">
          Total Elapsed: {anniv.totalDays.toLocaleString()} days ({anniv.totalHours.toLocaleString()} hours)
        </p>
      </div>

      {/* Countdowns */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="misty-card p-6 space-y-3">
          <div className="text-xs font-semibold text-[#805C68]">
            Ushmi’s Birthday Countdown · 16 January (Year Unknown)
          </div>
          {bday.isToday ? (
            <div className="font-heading text-3xl text-[#805C68]">Happy Birthday Ushmi!!</div>
          ) : (
            <div className="space-y-1">
              <div className="font-heading text-3xl font-bold tabular-nums text-[#59464B]">
                {bday.calendarDays} Calendar Days
              </div>
              <div className="text-sm font-medium tabular-nums text-[#805C68]">
                {bday.days}d : {String(bday.hours).padStart(2, '0')}h :{' '}
                {String(bday.minutes).padStart(2, '0')}m : {String(bday.seconds).padStart(2, '0')}s
              </div>
            </div>
          )}
          <p className="text-xs text-[#76656D]">Birth year kept respectful & uninvented.</p>
        </div>

        <div className="ivory-card p-6 space-y-3">
          <div className="text-xs font-semibold text-[#805C68]">
            Next Anniversary Countdown · 26 June {nextAnniv.targetYear}
          </div>
          {nextAnniv.isToday ? (
            <div className="font-heading text-3xl text-[#805C68]">Happy Anniversary!</div>
          ) : (
            <div className="space-y-1">
              <div className="font-heading text-3xl font-bold tabular-nums text-[#59464B]">
                {nextAnniv.calendarDays} Calendar Days
              </div>
              <div className="text-sm font-medium tabular-nums text-[#805C68]">
                {nextAnniv.days}d : {String(nextAnniv.hours).padStart(2, '0')}h :{' '}
                {String(nextAnniv.minutes).padStart(2, '0')}m :{' '}
                {String(nextAnniv.seconds).padStart(2, '0')}s
              </div>
            </div>
          )}
          <div className="pt-1">
            <label htmlFor="muharib-bday-timer" className="block text-[11px] text-[#76656D]">
              Muharib’s Birthday (Editable Placeholder)
            </label>
            <input
              id="muharib-bday-timer"
              type="text"
              value={muharibBday}
              onChange={(e) => {
                setMuharibBday(e.target.value);
                try {
                  localStorage.setItem('ushmi_his_bday', e.target.value);
                } catch {
                  // ignore
                }
              }}
              className="mt-1 w-full rounded-xl border border-[#E9D9D0] bg-[#F7F2EC] px-3 py-1.5 text-xs text-[#59464B]"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export function FinalePage({
  page,
  visitedIds,
  favouriteIds,
  emergencyCount,
  onNavigate,
  onTriggerConfetti,
  onPlayTone,
}: CommonProps) {
  const finalLetter = LETTERS[LETTERS.length - 1];
  const [typingMode, setTypingMode] = useState(false);
  const [visibleChars, setVisibleChars] = useState(0);
  const fullBody = finalLetter.paragraphs.join('\n\n');

  useEffect(() => {
    if (!typingMode) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setVisibleChars(fullBody.length);
      return;
    }
    if (visibleChars >= fullBody.length) return;
    const t = window.setTimeout(() => {
      setVisibleChars((c) => Math.min(fullBody.length, c + 4));
    }, 18);
    return () => window.clearTimeout(t);
  }, [typingMode, visibleChars, fullBody]);

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <h1 className="font-heading text-3xl sm:text-5xl font-semibold text-[#59464B] text-balance">
          {page.title}
        </h1>
        <p className="font-letter text-lg italic text-[#76656D]">{page.subtitle}</p>
      </header>

      {/* Keepsake Summary */}
      <div className="grid grid-cols-3 gap-3 text-center">
        <div className="ivory-card-subtle p-4">
          <div className="font-heading text-2xl font-bold tabular-nums text-[#59464B]">
            {visitedIds.length}/{PAGES.length}
          </div>
          <div className="text-xs text-[#76656D]">Pages Explored</div>
        </div>
        <div className="ivory-card-subtle p-4">
          <div className="font-heading text-2xl font-bold tabular-nums text-[#805C68]">
            {favouriteIds.length}
          </div>
          <div className="text-xs text-[#76656D]">Saved Keepsakes</div>
        </div>
        <div className="ivory-card-subtle p-4">
          <div className="font-heading text-2xl font-bold tabular-nums text-[#B58B9A]">
            {emergencyCount}
          </div>
          <div className="text-xs text-[#76656D]">Emergency Taps</div>
        </div>
      </div>

      {/* Final Climax Letter — Deeper Rosewood + Champagne Gold Glowing Text */}
      <div className="rosewood-finale p-6 sm:p-10 space-y-6 text-[#FFFCF8]">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#C5A77B]/35 pb-4">
          <span className="text-xs font-medium text-[#E9D9D0]">{finalLetter.tag}</span>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                onPlayTone('chime');
                if (typingMode) {
                  setTypingMode(false);
                } else {
                  setVisibleChars(0);
                  setTypingMode(true);
                }
              }}
              className="flex items-center gap-1.5 rounded-xl border border-[#C5A77B]/50 bg-[#59464B]/50 px-3.5 py-2 text-xs text-[#FFFCF8] hover:bg-[#59464B]"
            >
              <Feather className="h-3.5 w-3.5 text-[#C5A77B]" />
              {typingMode ? 'Show Full' : 'Typewriter'}
            </button>
            <button
              type="button"
              onClick={() => {
                onPlayTone('success');
                onTriggerConfetti();
              }}
              className="flex items-center gap-1.5 rounded-xl bg-[#C5A77B] px-4 py-2 text-xs font-semibold text-[#59464B] hover:bg-[#E9D9D0] transition-colors"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Celebrate
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="flex items-center gap-1.5 rounded-xl border border-[#E9D9D0]/35 bg-[#59464B]/40 px-3.5 py-2 text-xs text-[#FFFCF8] hover:bg-[#59464B]/70"
            >
              <Printer className="h-3.5 w-3.5" />
              Print Letter
            </button>
          </div>
        </div>

        <div className="space-y-5 font-letter text-xl sm:text-2xl leading-relaxed text-[#FFFCF8] max-w-[65ch]">
          <p className="italic text-[#E9D9D0]">{finalLetter.opening}</p>
          {typingMode ? (
            <div className="whitespace-pre-line">
              {fullBody.slice(0, visibleChars)}
              {visibleChars < fullBody.length && (
                <span className="inline-block w-0.5 h-5 bg-[#C5A77B] ml-0.5 align-middle animate-pulse" />
              )}
            </div>
          ) : (
            finalLetter.paragraphs.map((p, idx) => (
              <p
                key={idx}
                className={
                  idx === finalLetter.paragraphs.length - 1
                    ? 'pt-3 text-2xl sm:text-3xl font-semibold text-[#F7F2EC] animate-gold-glow'
                    : ''
                }
              >
                {p}
              </p>
            ))
          )}
          <p className="text-xs font-medium text-[#E9D9D0] pt-2">{finalLetter.signoff}</p>
        </div>

        <div className="border-t border-[#C5A77B]/30 pt-4 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => onNavigate(DASHBOARD_ID)}
            className="flex items-center gap-1.5 rounded-2xl border border-[#E9D9D0]/40 bg-[#FFFCF8]/10 px-4 py-2 text-xs text-[#FFFCF8] hover:bg-[#FFFCF8]/20 transition-colors"
          >
            <Compass className="h-3.5 w-3.5 text-[#C5A77B]" />
            Return to Dashboard
          </button>
          <button
            type="button"
            onClick={() => onNavigate(DONUT_DATE_ID)}
            className="flex items-center gap-1.5 rounded-2xl border border-[#C5A77B]/60 bg-[#FFFCF8] px-4 py-2 text-xs font-semibold text-[#59464B] hover:bg-[#EFE5E9] transition-colors"
          >
            <Coffee className="h-3.5 w-3.5 text-[#805C68]" />
            Claim Donut + Coke Zero Date
          </button>
        </div>
      </div>
    </div>
  );
}
