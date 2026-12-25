import { useEffect, useState } from 'react';
import {
  Bookmark,
  BookOpen,
  Check,
  ChevronDown,
  Feather,
  KeyRound,
  Lock,
  Phone,
  Printer,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Unlock,
  Volume2,
} from 'lucide-react';
import { PageEntry, getPageIdBySlug } from '../../data/pages';
import {
  HER_BOLI_PHRASES,
  LETTERS,
  LOCKED_RAW_LETTER,
  NICKNAMES_FOR_HER,
  REASSURANCES,
  ROMANTIC_NOTES,
  WHAT_SHE_CALLS_HIM,
} from '../../data/contentPools';
import { checkLockedLetterPassword } from '../../utils/timeAndMath';

interface CommonProps {
  page: PageEntry;
  isFavourite?: boolean;
  onToggleFavourite?: (pageId: number) => void;
  onTriggerConfetti: () => void;
  onPlayTone: (kind?: 'click' | 'chime' | 'success' | 'alert') => void;
  onNavigate: (pageId: number) => void;
}

const APPRECIATE_ITEMS = [
  'Helping Didi quietly at home and planning sister birthday surprises with full care',
  'Surviving school and coaching routines from Sep to Dec even when tired',
  'Saying "free ho jao I will wait" with real patience',
  'Handling 15–25 Nov exam season with quiet discipline and coming right back',
  'Checking in with "Khana kha lena" and "Eat dinner" (or threatening with a slipper)',
  'Trying to act cool even when blushing or annoyed',
  'Keeping our 5-year friendship as strong as day one',
  'Pinning the love-for-ushmi link and saying "Mera dil khush ho gya"',
  'Laughing at 67 and bone marrow jokes with "Mwhehehehhe"',
  'Sharing "Btw wanna eat donuts?" and always appreciating chilled Coke Zero',
  'Being small, short, adorable, and dangerously stubborn',
  'Saving my number as "gudboi" and making all effort feel worth it',
];

const GROUNDED_PROMISES = [
  {
    title: 'Zero Excuses Accountability',
    body: 'Jab meri galti hogi toh seedha maanunga — bina baat ghumaye, bina tumpe blame daale, aur bina tumhe eggshells pe chalwaye.',
  },
  {
    title: 'Remembering The Small Things',
    body: 'Tumhari pasand, tumhare jokes, tumhari choti choti baatein — hamesha dhyan rakhunga taake "yad bhi rh gya" sunta rahun.',
  },
  {
    title: 'Safe Space For Overthinking',
    body: 'Jab raat ko 2 baje dimagh shor machaye toh bina judge kiye sununga aur clear reassurance dunga.',
  },
  {
    title: 'Always Choosing You',
    body: 'Best friend pehle, girlfriend hamesha — mushkil din ho ya aasaan, haath nhi chhodunga.',
  },
  {
    title: 'Donuts & Chai Priority',
    body: 'Jab bhi "Btw wanna eat donuts?" aaye, jawab hamesha "Yessirr" hi milega.',
  },
  {
    title: 'Respecting Your Quiet Energy',
    body: 'Introverted days aur thakan wale evenings me kabhi zabardasti noise nhi karunga — bas sukoon ban ke saath rahunga.',
  },
];

export function EditorialPage({ page, onPlayTone }: CommonProps) {
  const [checkedAppreciate, setCheckedAppreciate] = useState<number[]>([]);
  const isAppreciation =
    page.slug === 'unspoken-appreciation' || page.slug === 'why-favourite';

  const toggleAppreciate = (idx: number) => {
    onPlayTone('click');
    setCheckedAppreciate((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  return (
    <article className="space-y-8">
      <header className="space-y-3">
        <h1 className="font-heading text-3xl sm:text-5xl font-semibold tracking-tight text-[#59464B] text-balance">
          {page.title}
        </h1>
        <p className="font-letter text-lg sm:text-xl italic text-[#76656D] max-w-2xl">
          {page.subtitle}
        </p>
      </header>

      <div
        className={`${
          isAppreciation ? 'champagne-card' : 'ivory-card'
        } p-6 sm:p-8 space-y-5 leading-relaxed text-[#59464B]`}
      >
        {page.leadParagraphs.map((para, idx) => (
          <p
            key={idx}
            className={`text-[15px] sm:text-base max-w-[68ch] leading-7 text-[#59464B] ${
              idx === 0
                ? 'first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-heading first-letter:text-5xl first-letter:font-bold first-letter:text-[#805C68]'
                : 'text-[#76656D]'
            }`}
          >
            {para}
          </p>
        ))}

        {page.pullQuote && (
          <blockquote className="my-6 border-y border-[#C5A77B]/40 py-5 text-center font-letter text-2xl sm:text-3xl italic text-[#805C68]">
            {page.pullQuote}
          </blockquote>
        )}
      </div>

      {page.facts && page.facts.length > 0 && (
        <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {page.facts.map((fact) => (
            <div
              key={fact.label}
              className="ivory-card-subtle p-4 sm:p-5 flex flex-col justify-between"
            >
              <span className="text-xs font-medium text-[#805C68]">{fact.label}</span>
              <span className="mt-1.5 text-sm sm:text-base font-medium text-[#59464B]">
                {fact.value}
              </span>
            </div>
          ))}
        </section>
      )}

      {/* Why Favourite special: 24 Cards */}
      {page.slug === 'why-favourite' && (
        <section className="space-y-4">
          <h2 className="font-heading text-2xl font-semibold text-[#59464B]">
            24 Reasons You Hold The Top Spot
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {ROMANTIC_NOTES.slice(0, 24).map((note, idx) => (
              <div
                key={idx}
                className="misty-card p-4 flex items-start gap-3"
              >
                <span className="text-xs font-semibold tabular-nums text-[#805C68] pt-0.5 shrink-0">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <p className="text-sm text-[#59464B] leading-relaxed">{note}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Unlimited Appreciation special: Interactive Appreciate List */}
      {page.slug === 'unspoken-appreciation' && (
        <section className="champagne-card p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-heading text-2xl font-semibold text-[#59464B]">
              The Appreciate Checklist
            </h2>
            <span className="text-xs font-semibold tabular-nums text-[#805C68]">
              {checkedAppreciate.length} / {APPRECIATE_ITEMS.length} acknowledged
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {APPRECIATE_ITEMS.map((item, idx) => {
              const checked = checkedAppreciate.includes(idx);
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => toggleAppreciate(idx)}
                  className={`flex items-start gap-3 rounded-2xl border p-3.5 text-left text-sm transition-colors ${
                    checked
                      ? 'border-[#C5A77B] bg-[#FFFCF8] text-[#59464B] shadow-xs'
                      : 'border-[#E9D9D0] bg-[#FFFCF8]/70 text-[#76656D] hover:text-[#59464B] hover:border-[#B58B9A]'
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                      checked
                        ? 'border-[#805C68] bg-[#805C68] text-[#FFFCF8]'
                        : 'border-[#B58B9A]'
                    }`}
                  >
                    {checked && <Check className="h-3.5 w-3.5" />}
                  </span>
                  <span>{item}</span>
                </button>
              );
            })}
          </div>
        </section>
      )}
    </article>
  );
}

export function CharacterDbPage({ page, onPlayTone }: CommonProps) {
  const [hisBday, setHisBday] = useState<string>(() => {
    try {
      return localStorage.getItem('ushmi_his_bday') || '3 August (Unconfirmed Placeholder)';
    } catch {
      return '3 August (Unconfirmed Placeholder)';
    }
  });
  const [savedFlag, setSavedFlag] = useState(false);

  const savePlaceholder = () => {
    onPlayTone('success');
    try {
      localStorage.setItem('ushmi_his_bday', hisBday);
    } catch {
      // ignore storage errors
    }
    setSavedFlag(true);
    window.setTimeout(() => setSavedFlag(false), 1800);
  };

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
          <h2 className="font-heading text-2xl font-semibold text-[#59464B]">
            What He Calls Her
          </h2>
          <p className="text-xs text-[#76656D]">
            17 verified nicknames deployed by Muharib depending on mood & chaos level:
          </p>
          <div className="flex flex-wrap gap-2.5">
            {NICKNAMES_FOR_HER.map((nick) => (
              <span
                key={nick}
                className="text-xs font-medium text-[#805C68] border-b border-[#E9D9D0] pb-0.5 px-1"
              >
                {nick}
              </span>
            ))}
          </div>
        </div>

        <div className="misty-card p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-heading text-2xl font-semibold text-[#59464B]">
              What She Calls Him
            </h2>
            <span className="rounded-xl border border-[#C5A77B]/60 bg-[#FFFCF8] px-2.5 py-1 text-[11px] font-semibold text-[#805C68]">
              Contact Saved As: gudboi
            </span>
          </div>
          <p className="text-xs text-[#76656D]">
            Short bursts ranging from “gudboi” in her contacts to playful best friend and sudden softness:
          </p>
          <div className="flex flex-wrap gap-3">
            {WHAT_SHE_CALLS_HIM.map((nick) => (
              <span
                key={nick}
                className="text-sm font-medium text-[#59464B] border-b border-[#B58B9A]/50 pb-0.5 px-1"
              >
                {nick}
              </span>
            ))}
          </div>
          <p className="text-xs text-[#76656D] pt-2">
            Note: Saving him as “gudboi” + “What’s wrong baee” & “broo, na kr” are officially registered trademarks.
          </p>
        </div>
      </div>

      {page.facts && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {page.facts.map((f) => (
            <div key={f.label} className="ivory-card-subtle p-4">
              <div className="text-xs font-medium text-[#805C68]">{f.label}</div>
              <div className="mt-1 text-sm font-medium text-[#59464B]">{f.value}</div>
            </div>
          ))}
        </div>
      )}

      <div className="ivory-card p-6 space-y-3">
        <div className="text-xs font-medium text-[#B58B9A]">
          Editable Placeholder · Unconfirmed Detail
        </div>
        <label htmlFor="his-bday-input" className="block text-sm font-medium text-[#59464B]">
          Muharib’s Birthday (Editable Note — May be 3 Aug, unconfirmed)
        </label>
        <div className="flex flex-col sm:flex-row gap-2">
          <input
            id="his-bday-input"
            type="text"
            value={hisBday}
            onChange={(e) => setHisBday(e.target.value)}
            className="flex-1 rounded-2xl border border-[#E9D9D0] bg-[#F7F2EC] px-3.5 py-2.5 text-sm text-[#59464B] focus:border-[#805C68] focus:outline-none"
          />
          <button
            type="button"
            onClick={savePlaceholder}
            className="btn-rosewood min-h-[42px] rounded-2xl px-4 py-2 text-xs font-semibold"
          >
            {savedFlag ? 'Saved Locally' : 'Update Note'}
          </button>
        </div>
      </div>
    </div>
  );
}

export function HerBoliPage({ page, onPlayTone }: CommonProps) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const active = HER_BOLI_PHRASES[selectedIdx];

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <h1 className="font-heading text-3xl sm:text-5xl font-semibold text-[#59464B] text-balance">
          {page.title}
        </h1>
        <p className="font-letter text-lg italic text-[#76656D]">{page.subtitle}</p>
      </header>

      {/* Interactive Fake Chat Decoder */}
      <div className="ivory-card p-6 space-y-5">
        <div className="flex flex-wrap gap-2">
          {HER_BOLI_PHRASES.map((item, idx) => (
            <button
              key={item.phrase}
              type="button"
              onClick={() => {
                onPlayTone('click');
                setSelectedIdx(idx);
              }}
              className={`rounded-xl px-3 py-2 text-xs transition-colors ${
                idx === selectedIdx
                  ? 'bg-[#805C68] text-[#FFFCF8] font-semibold'
                  : 'border border-[#E9D9D0] bg-[#F7F2EC] text-[#76656D] hover:text-[#59464B] hover:border-[#B58B9A]'
              }`}
            >
              {item.phrase}
            </button>
          ))}
        </div>

        <div className="rounded-2xl border border-[#E9D9D0] bg-[#F7F2EC]/80 p-5 space-y-4">
          <div className="flex justify-start">
            <div className="max-w-md rounded-2xl rounded-tl-xs border border-[#E9D9D0] bg-[#FFFCF8] px-4 py-3 shadow-xs">
              <div className="text-[11px] font-medium text-[#B58B9A]">Ushmi</div>
              <div className="mt-1 text-base font-medium text-[#59464B]">{active.phrase}</div>
            </div>
          </div>

          <div className="flex justify-end">
            <div className="max-w-md rounded-2xl rounded-tr-xs bg-[#805C68] px-4 py-3 text-right shadow-xs">
              <div className="text-[11px] font-medium text-[#E9D9D0]">Muharib</div>
              <div className="mt-1 text-sm text-[#FFFCF8]">{active.muharibReply}</div>
            </div>
          </div>

          <div className="border-t border-[#E9D9D0] pt-3 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div>
              <span className="font-medium text-[#805C68]">Surface Text: </span>
              <span className="text-[#76656D]">{active.literal}</span>
            </div>
            <div>
              <span className="font-medium text-[#B58B9A]">Decoded Meaning: </span>
              <span className="text-[#59464B]">{active.realMeaning}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Quick extra Hinglish burst log */}
      <div className="ivory-card-subtle p-5 text-sm text-[#76656D] space-y-2">
        <div className="text-xs font-semibold text-[#805C68]">Other Confirmed Bursts</div>
        <p>
          “Wyydydyd” · “Yayyyyyyy” · “Hnjii” · “nhii” · “broo, na kr” · “Dw” · “Ok bro” ·
          “Kha lee” · “Kha liya ji”
        </p>
      </div>
    </div>
  );
}

export function VoiceWavePage({ page, onPlayTone }: CommonProps) {
  const [pulseActive, setPulseActive] = useState(false);
  const bars = [26, 48, 72, 38, 86, 60, 92, 44, 78, 52, 84, 34, 66, 40, 56, 30];

  const handleToggleWave = () => {
    onPlayTone('chime');
    setPulseActive((prev) => !prev);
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
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-xs font-medium text-[#805C68]">
              Visual Soundwave Only · Zero Fake Recordings
            </div>
            <div className="mt-1 font-heading text-2xl text-[#59464B]">
              “Bish sing a song and send me, I’m bored”
            </div>
          </div>
          <button
            type="button"
            onClick={handleToggleWave}
            className="btn-rosewood flex min-h-[44px] items-center gap-2 rounded-2xl px-4 py-2 text-xs font-semibold"
          >
            <Volume2 className="h-4 w-4" />
            {pulseActive ? 'Pause Wave Visual' : 'Animate Soundwave'}
          </button>
        </div>

        {/* SVG Sound Wave Visualizer */}
        <div className="rounded-2xl border border-[#E9D9D0] bg-[#FFFCF8] p-6 flex items-end justify-center gap-1.5 sm:gap-2.5 h-36">
          {bars.map((h, i) => (
            <div
              key={i}
              className="w-2 sm:w-3 rounded-full bg-gradient-to-t from-[#805C68] via-[#B58B9A] to-[#C5A77B] transition-all duration-300"
              style={{
                height: pulseActive ? `${Math.max(20, (h + ((i * 19) % 35)) % 100)}%` : `${h}%`,
                opacity: pulseActive ? 0.95 : 0.65,
              }}
            />
          ))}
        </div>

        <div className="space-y-4 text-[15px] sm:text-base leading-7 text-[#59464B]">
          {page.leadParagraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>

        {page.pullQuote && (
          <blockquote className="border-y border-[#C5A77B]/40 py-4 text-center font-letter text-2xl italic text-[#805C68]">
            {page.pullQuote}
          </blockquote>
        )}
      </div>
    </div>
  );
}

export function CulinaryFilesPage({ page, onPlayTone }: CommonProps) {
  const [dishNote, setDishNote] = useState(
    'Add other future favourites here (Coke Zero, Donuts, Paratha + Chai & 4-Egg French Toast already confirmed!)'
  );
  const [orderReply, setOrderReply] = useState('');

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <h1 className="font-heading text-3xl sm:text-5xl font-semibold text-[#59464B] text-balance">
          {page.title}
        </h1>
        <p className="font-letter text-lg italic text-[#76656D]">{page.subtitle}</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="champagne-card p-5 space-y-2">
          <div className="text-xs font-medium text-[#805C68]">Confirmed Favourite Drink #01</div>
          <h2 className="font-heading text-2xl font-semibold text-[#59464B]">
            Coke Zero (Chilled)
          </h2>
          <p className="text-sm text-[#76656D]">
            Officially confirmed favourite drink! Donut date ho, bad day ho, ya late night study — ek chilled Coke Zero sab sort kr deti hai.
          </p>
        </div>
        <div className="misty-card p-5 space-y-2">
          <div className="text-xs font-medium text-[#805C68]">Instant Weakness #02</div>
          <h2 className="font-heading text-2xl font-semibold text-[#59464B]">
            Donuts (“Yessirr”)
          </h2>
          <p className="text-sm text-[#76656D]">
            “Btw wanna eat donuts?” → “Yessirr” / “Sure sure”. Best paired with Coke Zero and zero hesitation.
          </p>
        </div>
        <div className="ivory-card p-5 space-y-2">
          <div className="text-xs font-medium text-[#805C68]">Comfort Classic #03</div>
          <h2 className="font-heading text-2xl font-semibold text-[#59464B]">
            Paratha + Chai
          </h2>
          <p className="text-sm text-[#76656D]">
            Sukoon ka asli matlab. Shaam ki thakan, rainy evening, aur “tea dety rehna” rule ka permanent ilaj.
          </p>
        </div>
        <div className="ivory-card p-5 space-y-2">
          <div className="text-xs font-medium text-[#805C68]">Signature Dish #04</div>
          <h2 className="font-heading text-2xl font-semibold text-[#59464B]">
            4-Egg French Toast
          </h2>
          <p className="text-sm text-[#76656D]">
            Confirmed culinary feat. 4 poore ande ek French Toast batch me — physics ki kitaabon se bahar.
          </p>
        </div>
      </div>

      <div className="ivory-card p-6 space-y-4">
        <h3 className="font-heading text-xl font-semibold text-[#59464B]">
          Caring Check-In & Slipper Warning (“Khana kha lena”)
        </h3>
        <div className="flex flex-wrap gap-2">
          {[
            'Kha liya ji',
            'Abhi kha rahi hn bro',
            'Donuts + Coke Zero chahiye pehle',
            'Skip krne ka plan hai...',
          ].map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => {
                onPlayTone(opt.startsWith('Skip') ? 'alert' : 'click');
                setOrderReply(
                  opt === 'Kha liya ji'
                    ? 'Shabash madam! Ab thoda paani bhi pee lena aur phone charge kr lena.'
                    : opt === 'Abhi kha rahi hn bro'
                    ? 'Good girl! Jaldi finish kro, phir aaram se baat krte hain.'
                    : opt.startsWith('Skip')
                    ? 'SLIPPER THREAT ACTIVATED! Abe oyee khana skip kiya toh chappal udd ke aayegi — chup chap kha lo abhi!'
                    : 'Abe oyee pehle proper khana kha lena phir Donuts + chilled Coke Zero dono mil jayenge!'
                );
              }}
              className="btn-blush min-h-[42px] rounded-2xl px-4 py-2 text-xs font-medium"
            >
              {opt}
            </button>
          ))}
        </div>
        {orderReply && (
          <div className="rounded-2xl border border-[#C5A77B]/50 bg-[#EFE5E9]/70 p-4 text-sm text-[#59464B]">
            {orderReply}
          </div>
        )}

        <div className="border-t border-[#E9D9D0] pt-4 space-y-2">
          <label htmlFor="fav-dish-placeholder" className="block text-xs font-medium text-[#76656D]">
            [Placeholder for Other Unconfirmed Favourites — Editable]
          </label>
          <input
            id="fav-dish-placeholder"
            type="text"
            value={dishNote}
            onChange={(e) => setDishNote(e.target.value)}
            className="w-full rounded-2xl border border-[#E9D9D0] bg-[#F7F2EC] px-3.5 py-2.5 text-sm text-[#59464B] focus:border-[#805C68] focus:outline-none"
          />
        </div>
      </div>
    </div>
  );
}

export function AppearanceAndSmilePage({ page, onPlayTone, onTriggerConfetti }: CommonProps) {
  const [smileCount, setSmileCount] = useState(0);
  const isSmile = page.layoutType === 'smile-department';

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <h1 className="font-heading text-3xl sm:text-5xl font-semibold text-[#59464B] text-balance">
          {page.title}
        </h1>
        <p className="font-letter text-lg italic text-[#76656D]">{page.subtitle}</p>
      </header>

      <div className="misty-card p-6 sm:p-8 space-y-5">
        {page.leadParagraphs.map((p, i) => (
          <p key={i} className="text-[15px] sm:text-base leading-7 text-[#59464B]">
            {p}
          </p>
        ))}

        {!isSmile ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="rounded-2xl border border-[#E9D9D0] bg-[#FFFCF8] p-4 space-y-1.5">
              <div className="text-xs font-medium text-[#805C68]">Confirmed Vibe #1</div>
              <div className="text-sm font-semibold text-[#59464B]">
                “Tryna act cool” & “Ignore the damn camera quality”
              </div>
              <p className="text-xs text-[#76656D]">
                Blurry lens ho ya cafe lighting — tumhara natural charm har baar jeet jata hai.
              </p>
            </div>
            <div className="rounded-2xl border border-[#C5A77B]/45 bg-[#FFFCF8] p-4 space-y-1.5">
              <div className="text-xs font-medium text-[#805C68]">Confirmed Vibe #2</div>
              <div className="text-sm font-semibold text-[#59464B]">
                Traditional Grace · Small, Short & Adorable
              </div>
              <p className="text-xs text-[#76656D]">
                “This time I had a bit of more hairs” — bina kisi fake detail ke, bas ekdam pyaari.
              </p>
            </div>
          </div>
        ) : (
          <div className="rounded-2xl border border-[#C5A77B]/50 bg-[#FFFCF8] p-6 text-center space-y-4">
            <div className="text-xs font-medium text-[#B58B9A]">
              Interactive Smile Trigger · No Fake Metrics
            </div>
            <p className="font-letter text-2xl sm:text-3xl italic text-[#59464B]">
              “Agar abhi serious shakal bana ke padh rahi ho toh please ek baar muskura do madam.”
            </p>
            <button
              type="button"
              onClick={() => {
                onPlayTone('success');
                onTriggerConfetti();
                setSmileCount((c) => c + 1);
              }}
              className="btn-rosewood min-h-[44px] rounded-2xl px-6 py-2.5 text-sm font-semibold"
            >
              Okay I Smiled ({smileCount})
            </button>
            {smileCount > 0 && (
              <p className="text-xs font-medium text-[#805C68]">
                Confirmed: Muharib’s day officially improved by 100%.
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export function LetterPage({ page, onPlayTone }: CommonProps) {
  const letter = LETTERS.find((l) => l.id === page.letterId) || LETTERS[0];
  const [expanded, setExpanded] = useState(true);
  const [showReassurances, setShowReassurances] = useState(false);
  const [typingMode, setTypingMode] = useState(false);
  const [visibleChars, setVisibleChars] = useState(0);

  const fullBody = letter.paragraphs.join('\n\n');

  useEffect(() => {
    setTypingMode(false);
    setVisibleChars(0);
  }, [page.id]);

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

  const startTypewriter = () => {
    onPlayTone('chime');
    setExpanded(true);
    setVisibleChars(0);
    setTypingMode(true);
  };

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <h1 className="font-heading text-3xl sm:text-5xl font-semibold text-[#59464B] text-balance">
          {page.title}
        </h1>
        <p className="font-letter text-lg italic text-[#76656D]">{page.subtitle}</p>
      </header>

      <div className="letter-paper p-6 sm:p-10 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E9D9D0] pb-4">
          <span className="text-xs font-medium text-[#805C68]">{letter.tag}</span>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={typingMode ? () => setTypingMode(false) : startTypewriter}
              className="flex items-center gap-1.5 rounded-xl border border-[#E9D9D0] bg-[#F7F2EC] px-3 py-1.5 text-xs font-medium text-[#805C68] hover:border-[#C5A77B]"
            >
              <Feather className="h-3.5 w-3.5 text-[#C5A77B]" />
              {typingMode ? 'Show Full Letter' : 'Typewriter Read'}
            </button>
            <button
              type="button"
              onClick={() => {
                onPlayTone('click');
                setExpanded((e) => !e);
              }}
              className="flex items-center gap-1.5 text-xs font-medium text-[#76656D] hover:text-[#59464B]"
            >
              <BookOpen className="h-3.5 w-3.5 text-[#805C68]" />
              {expanded ? 'Collapse Letter' : 'Open Letter'}
            </button>
          </div>
        </div>

        {expanded && (
          <div className="space-y-5 font-letter text-xl sm:text-2xl leading-relaxed text-[#59464B] max-w-[65ch]">
            <p className="italic text-[#805C68] font-medium">{letter.opening}</p>
            {typingMode ? (
              <div className="whitespace-pre-line">
                {fullBody.slice(0, visibleChars)}
                {visibleChars < fullBody.length && (
                  <span className="inline-block w-0.5 h-5 bg-[#805C68] ml-0.5 align-middle animate-pulse" />
                )}
              </div>
            ) : (
              letter.paragraphs.map((para, idx) => <p key={idx}>{para}</p>)
            )}
            {(!typingMode || visibleChars >= fullBody.length) && (
              <p className="pt-4 font-semibold italic text-[#805C68]">— {letter.signoff}</p>
            )}
          </div>
        )}
      </div>

      {/* Future Letter special: Promises Book */}
      {page.slug === 'future-letter' && (
        <section className="space-y-4">
          <h2 className="font-heading text-2xl font-semibold text-[#59464B]">
            The Promises Book (Grounded & Real)
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {GROUNDED_PROMISES.map((pr, idx) => (
              <div key={idx} className="champagne-card p-5 space-y-2">
                <div className="text-xs font-medium text-[#805C68]">
                  Promise {String(idx + 1).padStart(2, '0')}
                </div>
                <h3 className="font-heading text-xl font-semibold text-[#59464B]">{pr.title}</h3>
                <p className="text-sm text-[#76656D] leading-relaxed">{pr.body}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Page 47 special: 35 Reassurance Wall */}
      {page.layoutType === 'reassurance-wall' && (
        <section className="space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-heading text-2xl font-semibold text-[#59464B]">
              35 Midnight Reassurance Notes
            </h2>
            <button
              type="button"
              onClick={() => {
                onPlayTone('click');
                setShowReassurances((s) => !s);
              }}
              className="btn-blush rounded-2xl px-4 py-2 text-xs font-medium"
            >
              {showReassurances ? 'Hide Extra Cards' : 'Show All 35 Notes'}
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {(showReassurances ? REASSURANCES : REASSURANCES.slice(0, 8)).map((note, idx) => (
              <div key={idx} className="misty-card p-4 flex gap-3">
                <span className="text-xs font-semibold tabular-nums text-[#805C68] shrink-0 pt-0.5">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <p className="text-sm text-[#59464B] leading-relaxed">{note}</p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

export function VerbatimLetterPage({ page }: CommonProps) {
  return (
    <div className="space-y-8">
      <header className="space-y-3">
        {page.subtitle ? (
          <p className="text-xs sm:text-sm font-medium text-[#805C68] tracking-wide">
            {page.subtitle}
          </p>
        ) : null}
        <h1 className="font-heading text-3xl sm:text-5xl font-semibold text-[#59464B] text-balance">
          {page.title}
        </h1>
      </header>

      <div className="letter-paper p-6 sm:p-10">
        <div className="space-y-5 font-letter text-xl sm:text-2xl leading-relaxed text-[#59464B] max-w-[65ch]">
          {page.leadParagraphs.map((para, idx) => (
            <p key={idx} className="whitespace-pre-line">{para}</p>
          ))}
        </div>
      </div>
    </div>
  );
}

export function LetterLibraryPage({ page, onPlayTone, onNavigate }: CommonProps) {
  const [openId, setOpenId] = useState<string>(LETTERS[0].id);
  const lockedLetterId = getPageIdBySlug('locked-letter', 60);

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <h1 className="font-heading text-3xl sm:text-5xl font-semibold text-[#59464B] text-balance">
          {page.title}
        </h1>
        <p className="font-letter text-lg italic text-[#76656D]">{page.subtitle}</p>
      </header>

      <div className="champagne-card p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#805C68]">
            <Lock className="h-3.5 w-3.5 text-[#C5A77B]" />
            <span>Password-Protected Raw Letter · Page {lockedLetterId}</span>
          </div>
          <div className="font-heading text-xl font-semibold text-[#59464B]">
            Locked Letter: Dil Khol Ke
          </div>
          <p className="text-xs text-[#76656D]">
            Secret question: “What do I call you the most?” — unlock with your 4-letter nickname.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            onPlayTone('chime');
            onNavigate(lockedLetterId);
          }}
          className="btn-rosewood shrink-0 min-h-[42px] flex items-center justify-center gap-2 rounded-2xl px-4 py-2 text-xs font-semibold"
        >
          <KeyRound className="h-3.5 w-3.5" />
          Open Locked Letter
        </button>
      </div>

      <div className="space-y-3">
        {LETTERS.map((letter, idx) => {
          const isOpen = openId === letter.id;
          return (
            <div
              key={letter.id}
              className="letter-paper overflow-hidden transition-colors"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => {
                  onPlayTone('click');
                  setOpenId(isOpen ? '' : letter.id);
                }}
                className="flex w-full items-center justify-between gap-4 p-5 text-left hover:bg-[#EFE5E9]/45 transition-colors"
              >
                <div>
                  <div className="text-xs font-medium text-[#805C68]">
                    Letter {String(idx + 1).padStart(2, '0')} · {letter.tag}
                  </div>
                  <div className="mt-1 font-heading text-xl sm:text-2xl font-semibold text-[#59464B]">
                    {letter.title}
                  </div>
                </div>
                <ChevronDown
                  className={`h-5 w-5 text-[#76656D] shrink-0 transition-transform ${
                    isOpen ? 'rotate-180 text-[#805C68]' : ''
                  }`}
                />
              </button>

              {isOpen && (
                <div className="border-t border-[#E9D9D0] px-6 py-6 space-y-4 font-letter text-xl leading-relaxed text-[#59464B]">
                  <p className="italic text-[#805C68] font-medium">{letter.opening}</p>
                  {letter.paragraphs.map((p, i) => (
                    <p key={i} className="max-w-[65ch]">
                      {p}
                    </p>
                  ))}
                  <p className="pt-2 italic font-semibold text-[#805C68]">
                    <Sparkles className="inline h-3.5 w-3.5 mr-1.5 text-[#C5A77B]" />
                    {letter.signoff}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function GudboiBadgePage({ page, onPlayTone, onTriggerConfetti }: CommonProps) {
  const [verified, setVerified] = useState(false);

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <h1 className="font-heading text-3xl sm:text-5xl font-semibold text-[#59464B] text-balance">
          {page.title}
        </h1>
        <p className="font-letter text-lg italic text-[#76656D]">{page.subtitle}</p>
      </header>

      {/* Pure CSS/SVG Phone Contact Card Mockup — zero photos */}
      <div className="champagne-card p-6 sm:p-8 flex flex-col md:flex-row items-center gap-6">
        <div className="w-full max-w-[270px] shrink-0 rounded-[28px] border-2 border-[#C5A77B]/70 bg-[#FFFCF8] p-5 text-center space-y-4 shadow-sm">
          <div className="text-[10px] font-semibold tracking-widest text-[#B58B9A]">
            USHMI’S PHONE CONTACTS
          </div>
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border-2 border-[#C5A77B] bg-gradient-to-br from-[#EFE5E9] to-[#E9D9D0] font-heading text-3xl font-bold text-[#805C68]">
            G
          </div>
          <div>
            <div className="font-heading text-3xl font-bold text-[#59464B]">gudboi</div>
            <div className="mt-0.5 text-xs text-[#76656D]">Muhammad Ibrahim · Speed Dial #1</div>
          </div>
          <div className="flex items-center justify-center gap-2 border-t border-[#E9D9D0] pt-3 text-xs text-[#805C68]">
            <Phone className="h-3.5 w-3.5 text-[#C5A77B]" />
            <span>Status: Certified Good Boy</span>
          </div>
        </div>

        <div className="flex-1 space-y-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#805C68]">
            <ShieldCheck className="h-4 w-4 text-[#C5A77B]" />
            Official Contact Classification
          </div>
          {page.leadParagraphs.map((p, i) => (
            <p key={i} className="text-[15px] sm:text-base leading-7 text-[#59464B]">
              {p}
            </p>
          ))}
          <div className="pt-2">
            <button
              type="button"
              onClick={() => {
                onPlayTone('success');
                onTriggerConfetti();
                setVerified(true);
              }}
              className="btn-rosewood min-h-[44px] rounded-2xl px-5 py-2.5 text-sm font-semibold"
            >
              {verified ? 'Gudboi Status Renewed ✓' : 'Verify Official Gudboi Badge'}
            </button>
          </div>
          {verified && (
            <p className="font-letter text-xl italic text-[#805C68]">
              Confirmed: Donuts, Coke Zero, aur 2 AM replies ke liye gudboi hamesha available hai madam!
            </p>
          )}
        </div>
      </div>

      {page.facts && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {page.facts.map((f) => (
            <div key={f.label} className="ivory-card-subtle p-4">
              <div className="text-xs font-medium text-[#805C68]">{f.label}</div>
              <div className="mt-1 text-sm font-medium text-[#59464B]">{f.value}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const WALLPAPER_SCENES = [
  {
    step: '01 · The Lockscreen Flex',
    title: 'Ushmi’s Picture on His Phone Wallpaper',
    caption: 'Pure typographic lockscreen view — zero hidden folders, full pride.',
    dialogue:
      'Koi chhupane wala scene nhi tha — phone uthao aur lockscreen pe seedha madam Ushmi. Har notification ke saath sab se pehli shakal unhi ki.',
  },
  {
    step: '02 · Classroom & Science Teacher Scene',
    title: '“You can think she’s my gf.”',
    caption: 'When teachers and students noticed the lockscreen:',
    dialogue:
      'Teachers aur students ne phone wallpaper dekh liya. Science teacher wali baari aayi toh bina ghabraye, seedha confident jawab mila: “You can think she’s my gf.”',
  },
  {
    step: '03 · Zero Drama At Home',
    title: 'Father Already Knows Her',
    caption: 'Calm, open, and proud:',
    dialogue:
      'Aur sab se sukoon wali baat? Abba (father) already jaante hain! Koi dar nhi, koi fake stories nhi — bas seedhi aur izzat wali baat.',
  },
];

export function WallpaperScenePage({ page, onPlayTone, onTriggerConfetti }: CommonProps) {
  const [sceneIdx, setSceneIdx] = useState(0);
  const current = WALLPAPER_SCENES[sceneIdx];

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <h1 className="font-heading text-3xl sm:text-5xl font-semibold text-[#59464B] text-balance">
          {page.title}
        </h1>
        <p className="font-letter text-lg italic text-[#76656D]">{page.subtitle}</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
        {/* Typographic Lockscreen Concept Card — No images */}
        <div className="md:col-span-5 champagne-card p-6 flex flex-col justify-between text-center space-y-5">
          <div className="flex items-center justify-between text-[11px] font-medium text-[#805C68]">
            <span>LOCKSCREEN CONCEPT</span>
            <Smartphone className="h-4 w-4 text-[#C5A77B]" />
          </div>
          <div className="rounded-2xl border border-[#C5A77B]/50 bg-[#FFFCF8] p-6 space-y-3 shadow-xs">
            <div className="font-heading text-4xl font-bold tabular-nums text-[#59464B]">
              11:11
            </div>
            <div className="text-xs text-[#76656D]">Lockscreen Wallpaper Slot</div>
            <div className="mx-auto my-2 h-px w-16 bg-[#C5A77B]/50" />
            <div className="font-letter text-2xl italic font-semibold text-[#805C68]">
              [Ushmi’s Picture Here]
            </div>
            <p className="text-xs text-[#76656D]">
              Text-only tribute card (no photo gallery). Spotted in class without hesitation.
            </p>
          </div>
          <div className="text-xs font-medium text-[#805C68]">
            Verified by Classroom Witnesses & Science Teacher
          </div>
        </div>

        {/* Interactive 3-Scene Stepper */}
        <div className="md:col-span-7 misty-card p-6 sm:p-8 flex flex-col justify-between space-y-5">
          <div className="flex flex-wrap gap-2">
            {WALLPAPER_SCENES.map((sc, i) => (
              <button
                key={sc.step}
                type="button"
                onClick={() => {
                  onPlayTone('click');
                  setSceneIdx(i);
                }}
                className={`rounded-xl px-3 py-1.5 text-xs font-medium transition-colors ${
                  sceneIdx === i
                    ? 'bg-[#805C68] text-[#FFFCF8] font-semibold'
                    : 'border border-[#E9D9D0] bg-[#FFFCF8] text-[#76656D] hover:text-[#59464B]'
                }`}
              >
                {sc.step}
              </button>
            ))}
          </div>

          <div className="space-y-3">
            <div className="text-xs font-semibold text-[#805C68]">{current.caption}</div>
            <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-[#59464B]">
              {current.title}
            </h2>
            <p className="font-letter text-2xl italic leading-relaxed text-[#59464B]">
              {current.dialogue}
            </p>
          </div>

          <div className="flex items-center justify-between border-t border-[#E9D9D0] pt-4">
            <span className="text-xs text-[#76656D]">Scene {sceneIdx + 1} of 3</span>
            <button
              type="button"
              onClick={() => {
                const next = (sceneIdx + 1) % WALLPAPER_SCENES.length;
                setSceneIdx(next);
                if (next === 1) {
                  onPlayTone('success');
                  onTriggerConfetti();
                } else {
                  onPlayTone('click');
                }
              }}
              className="btn-rosewood min-h-[42px] rounded-2xl px-4 py-2 text-xs font-semibold"
            >
              Next Scene →
            </button>
          </div>
        </div>
      </div>

      {page.pullQuote && (
        <blockquote className="ivory-card-subtle border-y border-[#C5A77B]/40 p-5 text-center font-letter text-2xl italic text-[#805C68]">
          {page.pullQuote}
        </blockquote>
      )}
    </div>
  );
}

const BANTER_ITEMS = [
  {
    tag: 'Twin Energy',
    title: 'Same Brain Cells',
    body: 'Ek hi waqt pe same lame joke sochna, ek hi line type kr dena — twin brain cells officially ek hi server pe chalte hain.',
  },
  {
    tag: 'Fake Alter Egos',
    title: 'Emma & Abigail Jokes',
    body: 'Jab randomness peak pe hoti hai aur Emma ya Abigail ke naam beech me aa jate hain — 0 logic, 100% Mwhehehehhe.',
  },
  {
    tag: 'Weird Comedy',
    title: 'Bone Marrow & “67”',
    body: 'Koi normal insaan bone marrow aur 67 pe itna nhi hasta — magar hum dono ka humour department alag hi level pe kaam krta hai.',
  },
  {
    tag: 'Date Rule',
    title: '“Tea dety rehna” + Donuts + Coke Zero',
    body: 'Kisi bhi outing ya date ki pehli shart: fresh gossip/tea continuous supply honi chahiye, warna fine me extra donuts!',
  },
  {
    tag: 'Signature Slang',
    title: '“fork u”, “bish”, “bbggg”, “baree”, “bae”',
    body: 'Duniya ke liye yeh random spellings honge — hamari dictionary me yeh sab pyaar aur comfort ke codewords hain.',
  },
  {
    tag: 'Telepathy Bug',
    title: 'Seen Message → Replied In Mind',
    body: 'Madam message seen kr ke dil me poora paragraph reply kr deti hain aur phir lagta hai chat pe bhej diya hai.',
  },
];

export function InsideBanterPage({ page, onPlayTone }: CommonProps) {
  const [debateSide, setDebateSide] = useState<'ushmi' | 'muharib'>('ushmi');

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <h1 className="font-heading text-3xl sm:text-5xl font-semibold text-[#59464B] text-balance">
          {page.title}
        </h1>
        <p className="font-letter text-lg italic text-[#76656D]">{page.subtitle}</p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {BANTER_ITEMS.map((item) => (
          <div key={item.title} className="ivory-card p-5 space-y-2">
            <div className="text-xs font-semibold text-[#805C68]">{item.tag}</div>
            <h2 className="font-heading text-xl font-semibold text-[#59464B]">{item.title}</h2>
            <p className="text-sm text-[#76656D] leading-relaxed">{item.body}</p>
          </div>
        ))}
      </div>

      {/* Bare Minimum Effort Debate Toggle */}
      <div className="misty-card p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-xs font-semibold text-[#805C68]">Live Court Debate</div>
            <h3 className="font-heading text-2xl font-semibold text-[#59464B]">
              The “Bare Minimum Effort” Debate
            </h3>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => {
                onPlayTone('click');
                setDebateSide('ushmi');
              }}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold ${
                debateSide === 'ushmi'
                  ? 'bg-[#805C68] text-[#FFFCF8]'
                  : 'border border-[#E9D9D0] bg-[#FFFCF8] text-[#76656D]'
              }`}
            >
              Ushmi’s Argument
            </button>
            <button
              type="button"
              onClick={() => {
                onPlayTone('click');
                setDebateSide('muharib');
              }}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold ${
                debateSide === 'muharib'
                  ? 'bg-[#B58B9A] text-[#FFFCF8]'
                  : 'border border-[#E9D9D0] bg-[#FFFCF8] text-[#76656D]'
              }`}
            >
              Muharib’s Defence
            </button>
          </div>
        </div>

        <p className="font-letter text-2xl italic text-[#59464B]">
          {debateSide === 'ushmi'
            ? '“Bare minimum effort nhi chalta broo — standard high rakhna padta hai!”'
            : '“Madam poori 81-page ki website bana ke Coke Zero aur donuts ke saath pesh kr di hai — ab toh bare minimum wala case dismiss kr do!”'}
        </p>
      </div>
    </div>
  );
}

export function BeMinePage({ page, onPlayTone, onTriggerConfetti }: CommonProps) {
  const [replyChoice, setReplyChoice] = useState<'tomorrow' | 'think' | null>(null);
  const letter = LETTERS.find((l) => l.id === 'letter-17') || LETTERS[LETTERS.length - 1];

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <h1 className="font-heading text-3xl sm:text-5xl font-semibold text-[#59464B] text-balance">
          {page.title}
        </h1>
        <p className="font-letter text-lg italic text-[#76656D]">{page.subtitle}</p>
      </header>

      <div className="misty-card p-6 sm:p-8 space-y-5">
        <div className="text-xs font-semibold text-[#805C68]">
          [FICTIONALISED GENTLY · BASED ON 8 SEPTEMBER]
        </div>

        <div className="space-y-3">
          <div className="flex justify-end">
            <div className="max-w-sm rounded-2xl rounded-tr-xs bg-[#805C68] px-4 py-3 text-right text-sm text-[#FFFCF8] shadow-xs">
              <div className="text-[11px] text-[#E9D9D0] mb-1">Muharib (8 Sep)</div>
              <div>“be mine · am serious”</div>
            </div>
          </div>

          <div className="flex justify-start">
            <div className="max-w-sm rounded-2xl rounded-tl-xs border border-[#E9D9D0] bg-[#FFFCF8] px-4 py-3 text-sm text-[#59464B] shadow-xs">
              <div className="text-[11px] text-[#805C68] mb-1">Sleepy Ushmi</div>
              <div>
                {replyChoice === 'think'
                  ? '“Think about it tomorrow pakka... abhi neend aa rahi hai.”'
                  : '“CAN WE TOMORROW”'}
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              onPlayTone('success');
              onTriggerConfetti();
              setReplyChoice('tomorrow');
            }}
            className="btn-rosewood min-h-[42px] rounded-2xl px-4 py-2 text-xs font-semibold"
          >
            Replay “CAN WE TOMORROW”
          </button>
          <button
            type="button"
            onClick={() => {
              onPlayTone('chime');
              setReplyChoice('think');
            }}
            className="btn-blush min-h-[42px] rounded-2xl px-4 py-2 text-xs font-medium"
          >
            Tap Sleepy Think-About-It
          </button>
        </div>
      </div>

      <div className="letter-paper p-6 sm:p-8 space-y-4">
        <div className="text-xs font-semibold text-[#805C68]">{letter.tag}</div>
        <div className="space-y-4 font-letter text-xl sm:text-2xl leading-relaxed text-[#59464B] max-w-[65ch]">
          <p className="italic font-medium text-[#805C68]">{letter.opening}</p>
          {letter.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          <p className="pt-2 italic font-semibold text-[#805C68]">— {letter.signoff}</p>
        </div>
      </div>
    </div>
  );
}

const LOCKED_HINTS = [
  { label: 'Length', value: '4 letters' },
  { label: 'First Letter', value: 'Starts with U' },
  { label: 'Clue 03', value: 'Tumhara chota wala naam' },
  { label: 'Clue 04', value: 'Gudboi tumha yahi bulata h sab sa zyada pyaar sa' },
];

export function LockedLetterPage({
  page,
  isFavourite = false,
  onToggleFavourite,
  onPlayTone,
  onTriggerConfetti,
}: CommonProps) {
  const [passwordInput, setPasswordInput] = useState('');
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [wrongAttempts, setWrongAttempts] = useState(0);
  const [shakeTick, setShakeTick] = useState(0);
  const [teaseMessage, setTeaseMessage] = useState('');
  const [viewMode, setViewMode] = useState<'fade' | 'typewriter'>('fade');
  const [visibleChars, setVisibleChars] = useState(0);

  useEffect(() => {
    if (!isUnlocked || viewMode !== 'typewriter') return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setVisibleChars(LOCKED_RAW_LETTER.length);
      return;
    }
    if (visibleChars >= LOCKED_RAW_LETTER.length) return;
    const t = window.setTimeout(() => {
      setVisibleChars((c) => Math.min(LOCKED_RAW_LETTER.length, c + 5));
    }, 16);
    return () => window.clearTimeout(t);
  }, [isUnlocked, viewMode, visibleChars]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = checkLockedLetterPassword(passwordInput, wrongAttempts);
    if (res.unlocked) {
      onPlayTone('success');
      onTriggerConfetti();
      setIsUnlocked(true);
      setTeaseMessage('');
      setViewMode('fade');
      setVisibleChars(0);
      return;
    }
    onPlayTone('alert');
    setTeaseMessage(res.teaseMessage);
    setShakeTick((s) => s + 1);
    if (!res.isEmpty) {
      setWrongAttempts((a) => a + 1);
    }
  };

  const switchToTypewriter = () => {
    onPlayTone('chime');
    setVisibleChars(0);
    setViewMode('typewriter');
  };

  const switchToFade = () => {
    onPlayTone('click');
    setViewMode('fade');
  };

  const handleToggleKeepsake = () => {
    if (!onToggleFavourite) return;
    onPlayTone(isFavourite ? 'click' : 'success');
    if (!isFavourite) {
      onTriggerConfetti();
    }
    onToggleFavourite(page.id);
  };

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <h1 className="font-heading text-3xl sm:text-5xl font-semibold text-[#59464B] text-balance">
          {page.title}
        </h1>
        <p className="font-letter text-lg italic text-[#76656D]">{page.subtitle}</p>
      </header>

      {!isUnlocked ? (
        <section className="champagne-card p-6 sm:p-10 space-y-6">
          <div className="flex flex-col items-center text-center space-y-4">
            {/* Pure CSS/SVG Wax-Seal Lock Emblem */}
            <div className="relative flex h-20 w-20 items-center justify-center rounded-full border border-[#C5A77B]/70 bg-gradient-to-br from-[#FFFCF8] via-[#EFE5E9] to-[#E9D9D0] shadow-xs">
              <svg
                aria-hidden="true"
                viewBox="0 0 80 80"
                className="absolute inset-0 h-full w-full opacity-75"
              >
                <circle
                  cx="40"
                  cy="40"
                  r="35"
                  fill="none"
                  stroke="#C5A77B"
                  strokeWidth="1"
                  strokeDasharray="3 4"
                />
              </svg>
              <Lock className="relative h-7 w-7 text-[#805C68]" />
            </div>

            <div className="space-y-2 max-w-xl">
              <div className="text-xs font-semibold tracking-wider text-[#805C68]">
                SEALED ENVELOPE · SECRET VERIFICATION
              </div>
              <h2 className="font-heading text-2xl sm:text-4xl font-semibold text-[#59464B]">
                What do I call you the most?
              </h2>
              <p className="text-sm text-[#76656D]">
                {page.leadParagraphs[0]}
              </p>
            </div>
          </div>

          {/* 4 Hints Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {LOCKED_HINTS.map((hint) => (
              <div
                key={hint.label}
                className="rounded-2xl border border-[#E9D9D0] bg-[#FFFCF8]/90 px-4 py-3"
              >
                <div className="text-[11px] font-semibold text-[#805C68]">{hint.label}</div>
                <div className="mt-0.5 text-sm font-medium text-[#59464B]">{hint.value}</div>
              </div>
            ))}
          </div>

          <form
            key={shakeTick}
            onSubmit={handleSubmit}
            className={`space-y-4 ${shakeTick > 0 ? 'animate-gentle-shake' : ''}`}
          >
            <div className="space-y-2">
              <label
                htmlFor="locked-letter-password"
                className="block text-xs font-semibold text-[#59464B]"
              >
                Enter the 4-letter nickname (case-insensitive)
              </label>
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  id="locked-letter-password"
                  type="text"
                  autoComplete="off"
                  spellCheck={false}
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  placeholder="Type your 4-letter answer here..."
                  className="flex-1 rounded-2xl border border-[#B58B9A]/60 bg-[#FFFCF8] px-4 py-3 text-base text-[#59464B] placeholder:text-[#76656D]/60 focus:border-[#805C68] focus:outline-none"
                />
                <button
                  type="submit"
                  className="btn-rosewood min-h-[48px] flex items-center justify-center gap-2 rounded-2xl px-6 py-3 text-sm font-semibold"
                >
                  <KeyRound className="h-4 w-4" />
                  Unlock Letter
                </button>
              </div>
            </div>

            {teaseMessage && (
              <div
                role="alert"
                className="rounded-2xl border border-[#B58B9A]/60 bg-[#EFE5E9] px-4 py-3 text-sm font-medium text-[#59464B]"
              >
                {teaseMessage}
                {wrongAttempts > 1 && (
                  <span className="block mt-1 text-xs text-[#76656D]">
                    Unlimited attempts — no lockout, take your time madam.
                  </span>
                )}
              </div>
            )}
          </form>
        </section>
      ) : (
        <section className="letter-paper animate-ethereal-unseal p-6 sm:p-10 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E9D9D0] pb-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#805C68]">
              <Unlock className="h-4 w-4 text-[#C5A77B]" />
              <span>Sealed Letter · Unlocked For Ushu</span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={switchToFade}
                className={`rounded-xl px-3 py-1.5 text-xs font-medium transition-colors ${
                  viewMode === 'fade'
                    ? 'bg-[#805C68] text-[#FFFCF8] font-semibold'
                    : 'border border-[#E9D9D0] bg-[#F7F2EC] text-[#76656D] hover:text-[#59464B]'
                }`}
              >
                Fade View
              </button>
              <button
                type="button"
                onClick={switchToTypewriter}
                className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-medium transition-colors ${
                  viewMode === 'typewriter'
                    ? 'bg-[#805C68] text-[#FFFCF8] font-semibold'
                    : 'border border-[#E9D9D0] bg-[#F7F2EC] text-[#76656D] hover:text-[#59464B]'
                }`}
              >
                <Feather className="h-3.5 w-3.5 text-[#C5A77B]" />
                Typewriter Mode
              </button>
              <button
                type="button"
                onClick={handleToggleKeepsake}
                className={`flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  isFavourite
                    ? 'bg-[#805C68] text-[#FFFCF8]'
                    : 'border border-[#C5A77B]/65 bg-[#FFFCF8] text-[#805C68] hover:bg-[#EFE5E9]'
                }`}
              >
                <Bookmark className="h-3.5 w-3.5" />
                {isFavourite ? 'Saved in Keepsakes ✓' : 'Save to Keepsakes'}
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="flex items-center gap-1.5 rounded-xl border border-[#E9D9D0] bg-[#FFFCF8] px-3 py-1.5 text-xs font-medium text-[#76656D] hover:text-[#59464B]"
              >
                <Printer className="h-3.5 w-3.5" />
                Print
              </button>
              <button
                type="button"
                onClick={() => {
                  onPlayTone('click');
                  setIsUnlocked(false);
                  setPasswordInput('');
                  setTeaseMessage('');
                }}
                className="rounded-xl border border-[#E9D9D0] bg-[#F7F2EC] px-3 py-1.5 text-xs font-medium text-[#76656D] hover:text-[#59464B]"
              >
                Lock Again
              </button>
            </div>
          </div>

          <div
            data-testid="locked-letter-body"
            className="animate-fade-in-up font-letter text-xl sm:text-2xl leading-relaxed text-[#59464B] whitespace-pre-wrap"
          >
            {viewMode === 'typewriter' ? (
              <>
                {LOCKED_RAW_LETTER.slice(0, visibleChars)}
                {visibleChars < LOCKED_RAW_LETTER.length && (
                  <span className="inline-block w-0.5 h-5 bg-[#805C68] ml-0.5 align-middle animate-pulse" />
                )}
              </>
            ) : (
              LOCKED_RAW_LETTER
            )}
          </div>

          {viewMode === 'typewriter' && visibleChars < LOCKED_RAW_LETTER.length && (
            <div>
              <button
                type="button"
                onClick={() => setVisibleChars(LOCKED_RAW_LETTER.length)}
                className="text-xs font-medium text-[#805C68] underline"
              >
                Show Full Letter Instantly
              </button>
            </div>
          )}

          <div className="border-t border-[#E9D9D0] pt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#76656D]">
            <span className="font-letter text-base italic text-[#805C68]">
              — Written raw, unfiltered, and directly from your gudboi
            </span>
            <span>Exact unedited keepsake</span>
          </div>
        </section>
      )}
    </div>
  );
}

