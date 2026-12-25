import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  Gift,
  Mail,
  HeartHandshake,
  Compass,
  Star,
  CheckSquare,
  Square,
  BookMarked,
  Sun,
  Flame,
  Send,
  Lock,
  Unlock,
} from 'lucide-react';
import {
  GRATITUDE_WALL_12,
  FUTURE_DREAMS_12,
  BIRTHDAY_FORTUNES_10,
  BIRTHDAY_COMPLIMENTS_10,
  APPRECIATION_FLOWERS_10,
  NOTES_JAR_8,
  STARRY_SKY_8,
  BUCKET_LIST_26,
  MEMORY_LANE_6,
  LETTERS_SEASONS,
  BOTTLE_MESSAGE,
  BUTTERFLY_WISHES_6,
} from '../../data/birthdayPack';

interface KeepsakesProps {
  initialSection?:
    | 'wax-envelope'
    | 'gratitude'
    | 'future-dreams'
    | 'fortune'
    | 'compliments'
    | 'appreciation'
    | 'difficult-day'
    | 'notes-jar'
    | 'starry-sky'
    | 'bucket-list'
    | 'memory-lane'
    | 'seasons'
    | 'bottle'
    | 'journal'
    | 'hidden-door'
    | 'fireworks'
    | 'final-surprise';
  page?: any;
  onNavigate?: (pageId: number) => void;
  onPlayTone?: (kind: 'click' | 'chime' | 'success' | 'alert') => void;
  onTriggerConfetti?: () => void;
}

export const KeepsakesAndSurprisesView: React.FC<KeepsakesProps> = ({
  initialSection = 'final-surprise',
  onPlayTone,
  onTriggerConfetti,
}) => {
  const [section, setSection] = useState(initialSection);

  // Wax envelope state
  const [waxBroken, setWaxBroken] = useState(false);

  // Bucket list checked items stored in localStorage
  const [checkedBucketIds, setCheckedBucketIds] = useState<number[]>(() => {
    try {
      const stored = localStorage.getItem('ushmi_bucket_checked');
      return stored ? JSON.parse(stored) : [1, 2, 7];
    } catch {
      return [1, 2, 7];
    }
  });

  const toggleBucketItem = (id: number) => {
    onPlayTone?.('click');
    setCheckedBucketIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        localStorage.setItem('ushmi_bucket_checked', JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  // Journal entries stored in localStorage
  const [journalEntries, setJournalEntries] = useState<{ id: string; date: string; text: string }[]>(() => {
    try {
      const stored = localStorage.getItem('ushmi_birthday_journal');
      return stored ? JSON.parse(stored) : [
        {
          id: 'welcome-entry',
          date: '16 January 2027',
          text: 'Started my birthday exploring USHMI.exe and the Garden of 60+ Languages. Loving every little memory saved here.',
        },
      ];
    } catch {
      return [];
    }
  });
  const [newJournalText, setNewJournalText] = useState('');

  const handleAddJournalEntry = () => {
    if (!newJournalText.trim()) return;
    onPlayTone?.('chime');
    const entry = {
      id: String(Date.now()),
      date: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }),
      text: newJournalText.trim(),
    };
    const next = [entry, ...journalEntries];
    setJournalEntries(next);
    setNewJournalText('');
    try {
      localStorage.setItem('ushmi_birthday_journal', JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  // Hidden door knock count
  const [knockCount, setKnockCount] = useState(0);
  const [doorUnlocked, setDoorUnlocked] = useState(false);

  const handleKnock = () => {
    onPlayTone?.('click');
    const next = knockCount + 1;
    setKnockCount(next);
    if (next >= 3) {
      setDoorUnlocked(true);
      onPlayTone?.('success');
      onTriggerConfetti?.();
    }
  };

  // Final surprise box state
  const [giftOpened, setGiftOpened] = useState(false);

  // Fortune & Compliment generators
  const [currentFortuneIdx, setCurrentFortuneIdx] = useState(0);
  const [currentComplimentIdx, setCurrentComplimentIdx] = useState(0);

  // Selected mood note
  const [activeNoteIdx, setActiveNoteIdx] = useState<number | null>(null);

  // Starry sky clicked stars
  const [starClickedIds, setStarClickedIds] = useState<number[]>([]);

  const handleStarClick = (id: number) => {
    onPlayTone?.('chime');
    setStarClickedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      {/* Navigation Pills for Keepsakes and Surprises */}
      <div className="flex flex-wrap gap-2 border-b border-[#C5A477]/30 pb-4">
        {[
          { id: 'final-surprise', label: 'Final Surprise Gift', icon: '🎁' },
          { id: 'wax-envelope', label: 'Wax-Sealed Envelope', icon: '💌' },
          { id: 'gratitude', label: 'Gratitude Wall', icon: '🌿' },
          { id: 'future-dreams', label: 'Future Dreams', icon: '✨' },
          { id: 'notes-jar', label: 'Little Notes Jar', icon: '🍯' },
          { id: 'bucket-list', label: 'Birthday Bucket List', icon: '📝' },
          { id: 'starry-sky', label: 'Starry Sky Wishes', icon: '⭐' },
          { id: 'memory-lane', label: 'Memory Lane', icon: '📖' },
          { id: 'seasons', label: 'Letters Through Seasons', icon: '🍃' },
          { id: 'bottle', label: 'Message in a Bottle', icon: '🍾' },
          { id: 'journal', label: 'Birthday Journal', icon: '✍️' },
          { id: 'fortune', label: 'Fortune & Compliments', icon: '🔮' },
          { id: 'appreciation', label: 'Appreciation Garden', icon: '🌸' },
          { id: 'hidden-door', label: 'Hidden Garden Door', icon: '🚪' },
          { id: 'fireworks', label: 'Fireworks Finale', icon: '🎆' },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              setSection(item.id as any);
              onPlayTone?.('click');
            }}
            className={`flex items-center gap-1.5 rounded-2xl px-3.5 py-1.5 text-xs font-semibold transition-all ${
              section === item.id
                ? 'bg-[#493746] text-[#FFF9F0] shadow-md'
                : 'bg-[#FFF9F0] text-[#76566A] border border-[#E8D5BB] hover:bg-[#E8D5BB]/50'
            }`}
          >
            <span>{item.icon}</span>
            <span>{item.label}</span>
          </button>
        ))}
      </div>

      {/* 1. FINAL SURPRISE GIFT BOX */}
      {section === 'final-surprise' && (
        <div className="rounded-3xl border-2 border-[#C5A477] bg-gradient-to-b from-[#FFF9F0] via-[#FAF5EE] to-[#E8D5BB]/60 p-6 sm:p-12 shadow-2xl text-center space-y-8 animate-soft-enter">
          <div className="space-y-2">
            <span className="inline-block rounded-full bg-[#E8D5BB]/60 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#73785B]">
              The Climax Keepsake
            </span>
            <h3 className="font-display text-2xl sm:text-4xl font-extrabold text-[#493746]">
              A Birthday Surprise for Ushmi
            </h3>
            <p className="font-lora text-sm text-[#76566A] italic max-w-md mx-auto">
              Tap the ribbon on the gift box to unravel the final letter.
            </p>
          </div>

          {!giftOpened ? (
            <div className="py-8">
              <button
                type="button"
                onClick={() => {
                  onPlayTone?.('success');
                  onTriggerConfetti?.();
                  setGiftOpened(true);
                }}
                className="group relative inline-flex flex-col items-center justify-center p-8 rounded-3xl border-2 border-[#C5A477] bg-gradient-to-br from-[#FFF9F0] via-[#E8D5BB] to-[#C5A477]/80 shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95"
              >
                <div className="text-6xl sm:text-7xl group-hover:rotate-6 transition-transform select-none">
                  🎁
                </div>
                <span className="mt-4 font-display text-lg font-bold text-[#493746]">
                  Tap to Unravel the Ribbon
                </span>
                <span className="text-xs text-[#76566A]">Sealed specifically for 16 January</span>
              </button>
            </div>
          ) : (
            <div className="rounded-3xl border border-[#C5A477]/50 bg-[#FFF9F0] p-6 sm:p-10 shadow-lg text-left space-y-6 animate-soft-enter max-w-3xl mx-auto">
              <div className="flex items-center justify-between border-b border-[#E8D5BB] pb-3 text-xs text-[#73785B]">
                <span className="font-semibold uppercase tracking-wider">Unsealed Birthday Letter</span>
                <span>16 January 2027</span>
              </div>

              <div className="font-lora text-base sm:text-lg leading-relaxed text-[#29212A] space-y-4">
                <p>Dear Ushmi,</p>
                <p>
                  If you have wandered through all these pages, bloomed every flower, and popped every balloon, I hope you felt even a fraction of how deeply loved and appreciated you are.
                </p>
                <p>
                  You did not just make the last five years better; you gave them meaning. Through every joke, every quiet morning, every French toast disaster, and every phone call that drifted into the night, you have been my favourite constant.
                </p>
                <p>
                  Never doubt your worth, never doubt your beauty, and never hesitate to reach for the brightest stars in your sky.
                </p>
                <p className="pt-2 font-display text-xl sm:text-2xl font-bold text-[#493746]">
                  A world of flowers for one Ushmi. Happy Birthday. - Muharib
                </p>
              </div>

              <div className="pt-4 border-t border-[#E8D5BB] flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    onPlayTone?.('chime');
                    onTriggerConfetti?.();
                  }}
                  className="flex items-center gap-1.5 rounded-2xl bg-[#493746] px-4 py-2 text-xs font-semibold text-[#FFF9F0] hover:bg-[#76566A]"
                >
                  <Sparkles className="h-3.5 w-3.5 text-[#C5A477]" />
                  Re-celebrate
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* 2. WAX-SEALED ENVELOPE */}
      {section === 'wax-envelope' && (
        <div className="rounded-3xl border border-[#C5A477]/40 bg-[#FFF9F0] p-6 sm:p-10 shadow-xl space-y-6 animate-soft-enter text-center max-w-2xl mx-auto">
          <div className="space-y-1">
            <h3 className="font-display text-2xl font-bold text-[#493746]">
              Wax-Sealed Secret Envelope
            </h3>
            <p className="text-xs text-[#76566A]">
              An antique gold wax seal keeping an intimate birthday note private.
            </p>
          </div>

          {!waxBroken ? (
            <div className="py-6">
              <div className="mx-auto w-72 h-48 rounded-2xl border-2 border-[#C5A477] bg-[#E8D5BB]/50 shadow-md flex items-center justify-center relative">
                <button
                  type="button"
                  onClick={() => {
                    onPlayTone?.('chime');
                    onTriggerConfetti?.();
                    setWaxBroken(true);
                  }}
                  className="flex flex-col items-center justify-center w-24 h-24 rounded-full border-4 border-[#C5A477] bg-[#76566A] text-[#FFF9F0] shadow-xl hover:scale-110 active:scale-95 transition-transform"
                >
                  <span className="text-xs font-bold uppercase tracking-wider">Break</span>
                  <span className="text-xl">M · U</span>
                  <span className="text-[9px]">Wax Seal</span>
                </button>
              </div>
              <p className="mt-4 text-xs text-[#76566A] italic">Click the wax seal to unseal</p>
            </div>
          ) : (
            <div className="rounded-2xl border border-[#C5A477] bg-[#F8F1E7] p-6 text-left space-y-4 animate-soft-enter">
              <div className="flex justify-between items-center text-xs text-[#73785B] border-b border-[#E8D5BB] pb-2">
                <span>The Unsealed Parchment</span>
                <span>Confidential</span>
              </div>
              <p className="font-lora text-base leading-relaxed text-[#29212A]">
                "Ushmi, whenever the world gets heavy or you find yourself standing in self-doubt, come back to this envelope. You are the kind of person who leaves a permanent mark of softness in other people’s lives. Thank you for being mine to love, to tease, and to celebrate. Always."
              </p>
              <div className="text-right font-caveat text-xl text-[#76566A]">
                — Forever your Muharib
              </div>
            </div>
          )}
        </div>
      )}

      {/* 3. GRATITUDE WALL & FUTURE DREAMS */}
      {section === 'gratitude' && (
        <div className="rounded-3xl border border-[#C5A477]/40 bg-[#FFF9F0] p-6 sm:p-10 shadow-xl space-y-6 animate-soft-enter">
          <div className="border-b border-[#E8D5BB] pb-3">
            <h3 className="font-display text-2xl font-bold text-[#493746]">
              Gratitude Wall · 12 Cards for Ushmi
            </h3>
            <p className="text-xs text-[#76566A]">
              Twelve honest thank yous for the way you exist in my life.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {GRATITUDE_WALL_12.map((card) => (
              <div
                key={card.id}
                className="rounded-2xl border border-[#E8D5BB] bg-[#F8F1E7]/80 p-5 space-y-2 hover:border-[#C5A477] transition-all"
              >
                <div className="flex justify-between items-center text-xs text-[#76566A]">
                  <span className="font-bold text-[#C5A477]">#{card.id}</span>
                  <span className="text-[10px] font-semibold uppercase text-[#73785B]">{card.tag}</span>
                </div>
                <h4 className="font-display text-base font-bold text-[#493746]">{card.title}</h4>
                <p className="font-lora text-xs text-[#29212A] italic leading-relaxed">{card.text}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {section === 'future-dreams' && (
        <div className="rounded-3xl border border-[#C5A477]/40 bg-[#FFF9F0] p-6 sm:p-10 shadow-xl space-y-6 animate-soft-enter">
          <div className="border-b border-[#E8D5BB] pb-3">
            <h3 className="font-display text-2xl font-bold text-[#493746]">
              Future Dreams Garden · 12 Tomorrow Chapters
            </h3>
            <p className="text-xs text-[#76566A]">
              Simple, peaceful, and honest scenes waiting for us in the years ahead.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {FUTURE_DREAMS_12.map((card) => (
              <div
                key={card.id}
                className="rounded-2xl border border-[#E8D5BB] bg-[#F8F1E7]/80 p-5 space-y-2 hover:border-[#C5A477] transition-all"
              >
                <div className="flex justify-between items-center text-xs text-[#76566A]">
                  <span className="font-bold text-[#C5A477]">#{card.id}</span>
                  <span className="text-[10px] font-semibold text-[#73785B]">{card.seasonOrDetail}</span>
                </div>
                <h4 className="font-display text-base font-bold text-[#493746]">{card.title}</h4>
                <p className="font-lora text-xs text-[#29212A] leading-relaxed">{card.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 4. BIRTHDAY BUCKET LIST */}
      {section === 'bucket-list' && (
        <div className="rounded-3xl border border-[#C5A477]/40 bg-[#FFF9F0] p-6 sm:p-10 shadow-xl space-y-6 animate-soft-enter">
          <div className="border-b border-[#E8D5BB] pb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div>
              <h3 className="font-display text-2xl font-bold text-[#493746]">
                Birthday Year Bucket List (26 Items)
              </h3>
              <p className="text-xs text-[#76566A]">
                Check off things as you live them. Saved locally in your browser.
              </p>
            </div>
            <div className="text-xs font-semibold text-[#73785B]">
              Progress: {checkedBucketIds.length} / {BUCKET_LIST_26.length} Completed
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {BUCKET_LIST_26.map((item) => {
              const isDone = checkedBucketIds.includes(item.id);
              return (
                <div
                  key={item.id}
                  onClick={() => toggleBucketItem(item.id)}
                  className={`flex items-start gap-3 rounded-2xl border p-3.5 cursor-pointer transition-all ${
                    isDone
                      ? 'border-[#73785B] bg-[#F8F1E7] opacity-80'
                      : 'border-[#E8D5BB] bg-[#FFF9F0] hover:border-[#C5A477]'
                  }`}
                >
                  <button type="button" className="mt-0.5 text-[#805C68]">
                    {isDone ? <CheckSquare className="h-4 w-4" /> : <Square className="h-4 w-4" />}
                  </button>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className={`text-xs font-semibold ${isDone ? 'line-through text-[#76566A]' : 'text-[#493746]'}`}>
                        {item.id}. {item.item}
                      </span>
                      <span className="text-[10px] text-[#73785B] uppercase">{item.category}</span>
                    </div>
                    <p className="text-[11px] text-[#76566A] italic mt-0.5">{item.note}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 5. NOTES JAR & STARRY SKY */}
      {section === 'notes-jar' && (
        <div className="rounded-3xl border border-[#C5A477]/40 bg-[#FFF9F0] p-6 sm:p-10 shadow-xl space-y-6 animate-soft-enter">
          <div className="border-b border-[#E8D5BB] pb-3">
            <h3 className="font-display text-2xl font-bold text-[#493746]">
              Little Notes Jar · 8 Mood Notes
            </h3>
            <p className="text-xs text-[#76566A]">
              Whenever you need a specific reminder, open the jar note tailored for that exact mood.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {NOTES_JAR_8.map((note, idx) => (
              <div
                key={note.id}
                onClick={() => {
                  onPlayTone?.('click');
                  setActiveNoteIdx(activeNoteIdx === idx ? null : idx);
                }}
                className={`rounded-2xl border p-4 cursor-pointer transition-all flex flex-col justify-between ${
                  activeNoteIdx === idx
                    ? 'border-[#C5A477] bg-[#F8F1E7] shadow-md'
                    : 'border-[#E8D5BB] bg-[#FFF9F0] hover:border-[#C5A477]'
                }`}
              >
                <div className="space-y-1">
                  <span className="text-2xl">🍯</span>
                  <h4 className="font-display text-xs font-bold text-[#493746]">{note.trigger}</h4>
                </div>
                {activeNoteIdx === idx ? (
                  <p className="mt-3 font-lora text-[11px] italic leading-relaxed text-[#29212A] border-t border-[#E8D5BB] pt-2 animate-soft-enter">
                    "{note.note}"
                  </p>
                ) : (
                  <span className="text-[10px] text-[#805C68] mt-2 underline">Tap to Read Note</span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {section === 'starry-sky' && (
        <div className="rounded-3xl border-2 border-[#C5A477] bg-gradient-to-b from-[#29212A] to-[#493746] text-[#FFF9F0] p-6 sm:p-10 shadow-2xl space-y-6 animate-soft-enter">
          <div className="text-center space-y-1 border-b border-[#C5A477]/30 pb-4">
            <h3 className="font-display text-2xl font-bold text-[#E8D5BB]">
              Starry Sky Wishes
            </h3>
            <p className="text-xs text-[#E8D5BB]/70">
              Tap each glowing star in the night sky to unlock a personal wish for your year.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
            {STARRY_SKY_8.map((s) => {
              const isClicked = starClickedIds.includes(s.id);
              return (
                <div
                  key={s.id}
                  onClick={() => handleStarClick(s.id)}
                  className={`rounded-2xl border p-4 text-center cursor-pointer transition-all ${
                    isClicked
                      ? 'border-[#C5A477] bg-[#FFF9F0]/15 shadow-lg'
                      : 'border-[#C5A477]/30 bg-transparent hover:border-[#C5A477] hover:scale-105'
                  }`}
                >
                  <div className="text-2xl animate-sparkle">⭐</div>
                  <div className="font-display text-xs font-bold text-[#E8D5BB] mt-2">{s.title}</div>
                  {isClicked ? (
                    <p className="mt-2 font-lora text-[11px] text-[#FFF9F0] italic animate-soft-enter">
                      "{s.wish}"
                    </p>
                  ) : (
                    <span className="text-[9px] text-[#E8D5BB]/60 mt-1 block">Tap to Illuminate</span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 6. MEMORY LANE 6 CHAPTERS */}
      {section === 'memory-lane' && (
        <div className="rounded-3xl border border-[#C5A477]/40 bg-[#FFF9F0] p-6 sm:p-10 shadow-xl space-y-8 animate-soft-enter">
          <div className="border-b border-[#E8D5BB] pb-3">
            <h3 className="font-display text-2xl font-bold text-[#493746]">
              Memory Lane · 6 Milestone Chapters (2021–2027)
            </h3>
            <p className="text-xs text-[#76566A]">
              Five years of friendship, loyalty, exams, Coke Zero debates, and growth.
            </p>
          </div>

          <div className="space-y-6">
            {MEMORY_LANE_6.map((ch) => (
              <div key={ch.id} className="rounded-2xl border border-[#E8D5BB] bg-[#F8F1E7]/70 p-6 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 text-xs text-[#73785B]">
                  <span className="font-bold uppercase tracking-wider">{ch.title}</span>
                  <span className="italic">{ch.era}</span>
                </div>
                <div className="font-lora text-sm leading-relaxed text-[#29212A] space-y-2">
                  {ch.paragraphs.map((p, pIdx) => (
                    <p key={pIdx}>{p}</p>
                  ))}
                </div>
                <div className="pt-2 border-t border-[#E8D5BB]/50 text-xs font-semibold text-[#805C68] italic">
                  {ch.keepsakeQuote}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 7. SEASONS, BOTTLE, JOURNAL */}
      {section === 'seasons' && (
        <div className="rounded-3xl border border-[#C5A477]/40 bg-[#FFF9F0] p-6 sm:p-10 shadow-xl space-y-6 animate-soft-enter">
          <div className="border-b border-[#E8D5BB] pb-3">
            <h3 className="font-display text-2xl font-bold text-[#493746]">
              Letters Through the Four Seasons
            </h3>
            <p className="text-xs text-[#76566A]">
              How our friendship and love change their colors from Spring to Winter.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {LETTERS_SEASONS.map((s, idx) => (
              <div key={idx} className="rounded-2xl border border-[#E8D5BB] bg-[#F8F1E7]/80 p-5 space-y-2">
                <div className="flex justify-between items-center text-xs text-[#73785B]">
                  <span className="font-bold uppercase tracking-wider">{s.season}</span>
                  <span className="italic">{s.theme}</span>
                </div>
                <h4 className="font-display text-base font-bold text-[#493746]">{s.title}</h4>
                <p className="font-lora text-xs text-[#29212A] leading-relaxed italic">{s.letter}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {section === 'bottle' && (
        <div className="rounded-3xl border border-[#C5A477]/40 bg-[#FFF9F0] p-6 sm:p-10 shadow-xl space-y-8 animate-soft-enter text-center max-w-2xl mx-auto">
          <div className="space-y-1">
            <h3 className="font-display text-2xl font-bold text-[#493746]">
              Message in a Bottle & Butterfly Wishes
            </h3>
            <p className="text-xs text-[#76566A]">
              A keepsake letter washed ashore, accompanied by six gentle butterfly wishes.
            </p>
          </div>

          <div className="rounded-2xl border-2 border-[#C5A477] bg-[#F8F1E7] p-6 text-left space-y-3">
            <div className="flex justify-between items-center text-xs text-[#73785B] border-b border-[#E8D5BB] pb-2">
              <span className="font-bold">{BOTTLE_MESSAGE.title}</span>
              <span>{BOTTLE_MESSAGE.date}</span>
            </div>
            <p className="font-lora text-base leading-relaxed text-[#29212A] italic">
              "{BOTTLE_MESSAGE.text}"
            </p>
          </div>

          <div className="space-y-3 text-left">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#73785B]">
              Six Butterfly Wishes
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {BUTTERFLY_WISHES_6.map((b) => (
                <div key={b.id} className="rounded-xl border border-[#E8D5BB] bg-[#FFF9F0] p-3 text-xs">
                  <span className="font-semibold text-[#805C68]">🦋 {b.name}:</span>{' '}
                  <span className="italic text-[#76566A]">{b.wish}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {section === 'journal' && (
        <div className="rounded-3xl border border-[#C5A477]/40 bg-[#FFF9F0] p-6 sm:p-10 shadow-xl space-y-6 animate-soft-enter max-w-2xl mx-auto">
          <div className="border-b border-[#E8D5BB] pb-3">
            <h3 className="font-display text-2xl font-bold text-[#493746]">
              Birthday Keepsake Journal
            </h3>
            <p className="text-xs text-[#76566A]">
              Write and preserve your own birthday reflections. Saved locally in your browser.
            </p>
          </div>

          <div className="space-y-3">
            <textarea
              rows={3}
              value={newJournalText}
              onChange={(e) => setNewJournalText(e.target.value)}
              placeholder="Write a birthday thought, a memory, or how you are feeling today..."
              className="w-full rounded-2xl border border-[#C5A477]/40 bg-[#F8F1E7] p-4 text-xs sm:text-sm text-[#493746] focus:outline-none focus:border-[#493746]"
            />
            <div className="flex justify-end">
              <button
                type="button"
                onClick={handleAddJournalEntry}
                className="flex items-center gap-1.5 rounded-xl bg-[#493746] px-4 py-2 text-xs font-semibold text-[#FFF9F0] hover:bg-[#76566A]"
              >
                <Send className="h-3.5 w-3.5" />
                Save Reflection
              </button>
            </div>
          </div>

          <div className="space-y-3 pt-4 border-t border-[#E8D5BB]">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#73785B]">
              Saved Entries ({journalEntries.length})
            </h4>
            {journalEntries.map((entry) => (
              <div key={entry.id} className="rounded-2xl border border-[#E8D5BB] bg-[#F8F1E7]/70 p-4 space-y-1">
                <div className="text-[10px] text-[#76566A]">{entry.date}</div>
                <p className="font-lora text-xs sm:text-sm text-[#29212A]">{entry.text}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 9. FORTUNE & COMPLIMENTS */}
      {section === 'fortune' && (
        <div className="rounded-3xl border border-[#C5A477]/40 bg-[#FFF9F0] p-6 sm:p-10 shadow-xl space-y-8 animate-soft-enter text-center max-w-2xl mx-auto">
          {/* Fortune Generator */}
          <div className="space-y-4 border-b border-[#E8D5BB] pb-8">
            <span className="text-2xl">🔮</span>
            <h3 className="font-display text-2xl font-bold text-[#493746]">
              Birthday Fortune Generator
            </h3>
            <div className="rounded-2xl border border-[#C5A477]/50 bg-[#F8F1E7] p-6 shadow-inner">
              <p className="font-lora text-sm sm:text-base italic text-[#29212A]">
                "{BIRTHDAY_FORTUNES_10[currentFortuneIdx]}"
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                onPlayTone?.('chime');
                setCurrentFortuneIdx((prev) => (prev + 1) % BIRTHDAY_FORTUNES_10.length);
              }}
              className="rounded-2xl bg-[#493746] px-5 py-2 text-xs font-semibold text-[#FFF9F0] hover:bg-[#76566A]"
            >
              Draw Another Fortune
            </button>
          </div>

          {/* Compliment Generator */}
          <div className="space-y-4">
            <span className="text-2xl">🌸</span>
            <h3 className="font-display text-2xl font-bold text-[#493746]">
              Birthday Compliment Dispenser
            </h3>
            <div className="rounded-2xl border border-[#C5A477]/50 bg-[#F8F1E7] p-6 shadow-inner">
              <p className="font-lora text-sm sm:text-base italic text-[#805C68] font-semibold">
                "{BIRTHDAY_COMPLIMENTS_10[currentComplimentIdx]}"
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                onPlayTone?.('click');
                setCurrentComplimentIdx((prev) => (prev + 1) % BIRTHDAY_COMPLIMENTS_10.length);
              }}
              className="rounded-2xl bg-[#493746] px-5 py-2 text-xs font-semibold text-[#FFF9F0] hover:bg-[#76566A]"
            >
              Dispense Next Compliment
            </button>
          </div>
        </div>
      )}

      {/* 10. APPRECIATION GARDEN */}
      {section === 'appreciation' && (
        <div className="rounded-3xl border border-[#C5A477]/40 bg-[#FFF9F0] p-6 sm:p-10 shadow-xl space-y-6 animate-soft-enter">
          <div className="border-b border-[#E8D5BB] pb-3">
            <h3 className="font-display text-2xl font-bold text-[#493746]">
              Appreciation Garden · 10 Flowers & Wishes
            </h3>
            <p className="text-xs text-[#76566A]">
              Ten symbolic blooms selected to honour every side of your character.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {APPRECIATION_FLOWERS_10.map((f) => (
              <div key={f.id} className="rounded-2xl border border-[#E8D5BB] bg-[#F8F1E7]/80 p-4 space-y-1.5">
                <div className="flex justify-between items-center text-xs text-[#76566A]">
                  <span className="font-bold text-[#C5A477]">#{f.id}</span>
                  <span className="text-[10px] uppercase font-semibold text-[#73785B]">{f.symbol}</span>
                </div>
                <h4 className="font-display text-base font-bold text-[#493746]">{f.flower}</h4>
                <p className="font-lora text-xs text-[#29212A] italic leading-relaxed">{f.wish}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 11. HIDDEN GARDEN DOOR */}
      {section === 'hidden-door' && (
        <div className="rounded-3xl border border-[#C5A477]/40 bg-[#FFF9F0] p-6 sm:p-10 shadow-xl space-y-6 animate-soft-enter text-center max-w-md mx-auto">
          <div className="space-y-1">
            <h3 className="font-display text-2xl font-bold text-[#493746]">
              Hidden Garden Door
            </h3>
            <p className="text-xs text-[#76566A]">
              Tap the door 3 times to knock and unlock the secret passage.
            </p>
          </div>

          {!doorUnlocked ? (
            <div className="py-6 space-y-4">
              <button
                type="button"
                onClick={handleKnock}
                className="w-36 h-48 rounded-t-full border-4 border-[#C5A477] bg-[#E8D5BB]/50 mx-auto flex flex-col items-center justify-center hover:scale-105 active:scale-95 transition-transform shadow-md"
              >
                <Lock className="h-8 w-8 text-[#76566A]" />
                <span className="text-xs font-semibold text-[#493746] mt-2">
                  Knock ({knockCount}/3)
                </span>
              </button>
              <p className="text-xs text-[#76566A] italic">Knock 3 times gently</p>
            </div>
          ) : (
            <div className="rounded-2xl border border-[#C5A477] bg-[#F8F1E7] p-6 text-left space-y-3 animate-soft-enter">
              <div className="flex items-center gap-1.5 text-xs text-[#73785B] font-semibold">
                <Unlock className="h-4 w-4" />
                <span>The Door is Open</span>
              </div>
              <p className="font-lora text-sm leading-relaxed text-[#29212A] italic">
                "You found the secret door. Just a quiet reminder that behind every lock on this site and in my life, you are the person who holds the key. Happy Birthday, Ushmi."
              </p>
            </div>
          )}
        </div>
      )}

      {/* 12. FIREWORKS FINALE */}
      {section === 'fireworks' && (
        <div className="rounded-3xl border-2 border-[#C5A477] bg-gradient-to-b from-[#29212A] via-[#493746] to-[#29212A] text-[#FFF9F0] p-8 sm:p-12 shadow-2xl text-center space-y-8 animate-soft-enter">
          <div className="space-y-2">
            <span className="text-3xl">🎆</span>
            <h3 className="font-display text-3xl font-extrabold text-[#E8D5BB]">
              Grand Birthday Fireworks Celebration
            </h3>
            <p className="font-lora text-sm text-[#E8D5BB]/80 italic max-w-md mx-auto">
              Tap the celebration trigger to shower the sky in golden confetti and sparkling fireworks!
            </p>
          </div>

          <div className="py-6">
            <button
              type="button"
              onClick={() => {
                onPlayTone?.('success');
                onTriggerConfetti?.();
              }}
              className="rounded-3xl border-2 border-[#C5A477] bg-[#FFF9F0] px-8 py-4 font-display text-base font-bold text-[#493746] shadow-xl hover:bg-[#E8D5BB] transition-all hover:scale-105 active:scale-95"
            >
              Launch Grand Birthday Fireworks! ✨
            </button>
          </div>

          <div className="text-xs text-[#E8D5BB]/70 font-mono">
            USHMI.exe · 16 JANUARY 2027 · CELEBRATION UNIVERSE ACTIVE
          </div>
        </div>
      )}
    </div>
  );
};

export const WaxSealedEnvelopeView: React.FC<KeepsakesProps> = (props) => (
  <KeepsakesAndSurprisesView initialSection="wax-envelope" {...props} />
);

export const GratitudeWallView: React.FC<KeepsakesProps> = (props) => (
  <KeepsakesAndSurprisesView initialSection="gratitude" {...props} />
);

export const FutureDreamsView: React.FC<KeepsakesProps> = (props) => (
  <KeepsakesAndSurprisesView initialSection="future-dreams" {...props} />
);

export const LittleThingsView: React.FC<KeepsakesProps> = (props) => (
  <KeepsakesAndSurprisesView initialSection="notes-jar" {...props} />
);

export const BirthdayFortuneView: React.FC<KeepsakesProps> = (props) => (
  <KeepsakesAndSurprisesView initialSection="fortune" {...props} />
);

export const Compliments10View: React.FC<KeepsakesProps> = (props) => (
  <KeepsakesAndSurprisesView initialSection="fortune" {...props} />
);

export const AppreciationGardenView: React.FC<KeepsakesProps> = (props) => (
  <KeepsakesAndSurprisesView initialSection="appreciation" {...props} />
);

export const LetterForDifficultDayView: React.FC<KeepsakesProps> = (props) => (
  <KeepsakesAndSurprisesView initialSection="wax-envelope" {...props} />
);

export const NotesJarView: React.FC<KeepsakesProps> = (props) => (
  <KeepsakesAndSurprisesView initialSection="notes-jar" {...props} />
);

export const StarrySkyWishesView: React.FC<KeepsakesProps> = (props) => (
  <KeepsakesAndSurprisesView initialSection="starry-sky" {...props} />
);

export const BirthdayBucketListView: React.FC<KeepsakesProps> = (props) => (
  <KeepsakesAndSurprisesView initialSection="bucket-list" {...props} />
);

export const MemoryLaneView: React.FC<KeepsakesProps> = (props) => (
  <KeepsakesAndSurprisesView initialSection="memory-lane" {...props} />
);


export const LettersSeasonsView: React.FC<KeepsakesProps> = (props) => (
  <KeepsakesAndSurprisesView initialSection="seasons" {...props} />
);

export const BottleAndButterfliesView: React.FC<KeepsakesProps> = (props) => (
  <KeepsakesAndSurprisesView initialSection="bottle" {...props} />
);

export const BirthdayJournalView: React.FC<KeepsakesProps> = (props) => (
  <KeepsakesAndSurprisesView initialSection="journal" {...props} />
);

export const HiddenGardenDoorView: React.FC<KeepsakesProps> = (props) => (
  <KeepsakesAndSurprisesView initialSection="hidden-door" {...props} />
);

export const FireworksFinaleView: React.FC<KeepsakesProps> = (props) => (
  <KeepsakesAndSurprisesView initialSection="fireworks" {...props} />
);

export const FinalSurpriseGiftBoxView: React.FC<KeepsakesProps> = (props) => (
  <KeepsakesAndSurprisesView initialSection="final-surprise" {...props} />
);
