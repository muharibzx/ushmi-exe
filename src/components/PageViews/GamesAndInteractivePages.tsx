import React, { useEffect, useRef, useState } from 'react';
import {
  Check,
  HeartHandshake,
  KeyRound,
  MailOpen,
  RotateCw,
  Search,
  Sparkles,
  Star,
  Terminal,
} from 'lucide-react';
import { PageEntry } from '../../data/pages';
import {
  COMPLIMENTS,
  HER_BOLI_PHRASES,
  NICKNAMES_FOR_HER,
  OPEN_WHEN_ITEMS,
  QUIZ_QUESTIONS,
  REASSURANCES,
  ROASTS,
  ROMANTIC_NOTES,
  ROULETTE_SLICES,
  STRANGER_DIALOGUE,
  WHAT_SHE_CALLS_HIM,
} from '../../data/contentPools';
import { calculateFictionalLove, pickRandomIndex, scoreQuiz } from '../../utils/timeAndMath';

interface CommonProps {
  page: PageEntry;
  emergencyCount: number;
  onIncrementEmergency: () => void;
  onTriggerConfetti: () => void;
  onPlayTone: (kind?: 'click' | 'chime' | 'success' | 'alert') => void;
}

export function RandomLovePage({ page, onPlayTone }: CommonProps) {
  const [capsule, setCapsule] = useState<{ kind: string; text: string }>({
    kind: 'Romantic',
    text: ROMANTIC_NOTES[0],
  });

  const rollCapsule = () => {
    onPlayTone('chime');
    const roll = Math.floor(Math.random() * 4);
    if (roll === 0) {
      setCapsule({
        kind: 'Compliment',
        text: COMPLIMENTS[pickRandomIndex(COMPLIMENTS.length)].text,
      });
    } else if (roll === 1) {
      setCapsule({
        kind: 'Affectionate Roast',
        text: ROASTS[pickRandomIndex(ROASTS.length)],
      });
    } else if (roll === 2) {
      setCapsule({
        kind: 'Reassurance',
        text: REASSURANCES[pickRandomIndex(REASSURANCES.length)],
      });
    } else {
      setCapsule({
        kind: 'Romantic Note',
        text: ROMANTIC_NOTES[pickRandomIndex(ROMANTIC_NOTES.length)],
      });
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

      <div className="misty-card p-6 sm:p-10 space-y-6">
        <div className="text-xs font-medium text-[#805C68]">Capsule Type: {capsule.kind}</div>
        <div className="min-h-[120px] flex items-center justify-center rounded-2xl border border-[#C5A77B]/45 bg-[#FFFCF8] p-6 text-center">
          <p className="font-letter text-2xl sm:text-3xl italic text-[#59464B]">{capsule.text}</p>
        </div>
        <button
          type="button"
          onClick={rollCapsule}
          className="btn-rosewood min-h-[44px] rounded-2xl px-6 py-2.5 text-sm font-semibold"
        >
          Dispense Surprise Capsule
        </button>
      </div>
    </div>
  );
}

const MOOD_RX: Record<string, { title: string; prescription: string; action: string }> = {
  Annoyed: {
    title: 'Mood: Easily Annoyed / Attitude High',
    prescription:
      'Sun yaar, abhi kisi ke saath behas krne ki zaroorat nhi. 5 minute phone side rakh, chilled Coke Zero ya thanda paani pee, aur haan — main yahin hn, gussa mujhpe nikal skti ho bina eggshells ke.',
    action: 'Recommended Remedy: 1x Donut + Coke Zero Bribe + Zero Arguing',
  },
  Tired: {
    title: 'Mood: Coaching + Home Routine Drained',
    prescription:
      'School, coaching, ghar pe Didi ki help — sab kr ke thak gyi ho madam. Aaj kuch extra prove nhi krna. Khana kha lena (slipper threat se bachne ke liye!), phone charge pe lagao, aur aaram se so jao.',
    action: 'Recommended Remedy: Rest Mode + "Take careeeee"',
  },
  Overthinking: {
    title: 'Mood: 2 AM Overthinking CEO',
    prescription:
      'Jo dimagh me worst-case movies chal rahi hain woh sach nhi hain. 5 saal se hum saath hain aur tumhara gudboi kahin nhi ja raha. Breathe slowly baee.',
    action: 'Recommended Remedy: Open the 2 AM Reassurance Wall',
  },
  Hungry: {
    title: 'Mood: Craving Mode Active',
    prescription:
      'Chilled Coke Zero + 4-egg French Toast ya Paratha + Chai ya Donuts ("Yessirr")! Khana skip mat krna warna Muharib ka slipper threat aur lecture dono start ho jayega.',
    action: 'Recommended Remedy: "Btw wanna eat donuts?" + Coke Zero',
  },
  Low: {
    title: 'Mood: Quietly Heavy / Bad Day',
    prescription:
      'December ke us din ki tarah agar aaj bhi din bhaari lag raha hai, toh bas chup chap baith jao. Kuch fix krne ki zaroorat nhi. Tum akeli nhi ho.',
    action: 'Recommended Remedy: Tap the Emergency Love Button',
  },
  Happy: {
    title: 'Mood: Mwhehehehhe / Good Energy',
    prescription:
      'Yayyyyyyy!! Jab tum khush hoti ho aur kehti ho "Mera dil khush ho gya", tab lagta hai poori duniya set hai. Chase Atlantic lagao aur enjoy kro!',
    action: 'Recommended Remedy: Spin The Midnight Roulette',
  },
};

export function MoodBoosterPage({ page, onPlayTone }: CommonProps) {
  const [mood, setMood] = useState<string>('Happy');
  const rx = MOOD_RX[mood];

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <h1 className="font-heading text-3xl sm:text-5xl font-semibold text-[#59464B] text-balance">
          {page.title}
        </h1>
        <p className="font-letter text-lg italic text-[#76656D]">{page.subtitle}</p>
      </header>

      <div className="flex flex-wrap gap-2">
        {Object.keys(MOOD_RX).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => {
              onPlayTone('click');
              setMood(m);
            }}
            className={`min-h-[42px] rounded-2xl px-4 py-2 text-xs font-medium transition-colors ${
              mood === m
                ? 'bg-[#805C68] text-[#FFFCF8] font-semibold'
                : 'border border-[#E9D9D0] bg-[#FFFCF8] text-[#76656D] hover:text-[#59464B] hover:border-[#B58B9A]'
            }`}
          >
            {m}
          </button>
        ))}
      </div>

      <div className="misty-card p-6 sm:p-8 space-y-4">
        <div className="text-xs font-semibold text-[#805C68]">{rx.title}</div>
        <p className="font-letter text-2xl italic leading-relaxed text-[#59464B]">
          {rx.prescription}
        </p>
        <div className="border-t border-[#E9D9D0] pt-3 text-xs font-medium text-[#76656D]">
          {rx.action}
        </div>
      </div>
    </div>
  );
}

export function MidnightRoulettePage({ page, onPlayTone, onTriggerConfetti }: CommonProps) {
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [resultIdx, setResultIdx] = useState<number | null>(null);

  const spinWheel = () => {
    if (spinning) return;
    onPlayTone('click');
    setSpinning(true);
    const chosen = Math.floor(Math.random() * ROULETTE_SLICES.length);
    const sliceAngle = 360 / ROULETTE_SLICES.length;
    const extraTurns = 360 * 4;
    const targetRotation = rotation + extraTurns + (360 - chosen * sliceAngle);
    setRotation(targetRotation);

    window.setTimeout(() => {
      setSpinning(false);
      setResultIdx(chosen);
      onPlayTone('success');
      onTriggerConfetti();
    }, 950);
  };

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <h1 className="font-heading text-3xl sm:text-5xl font-semibold text-[#59464B] text-balance">
          {page.title}
        </h1>
        <p className="font-letter text-lg italic text-[#76656D]">{page.subtitle}</p>
      </header>

      <div className="ivory-card p-6 sm:p-8 flex flex-col items-center gap-6 text-center">
        <div className="relative flex items-center justify-center">
          {/* Champagne Pointer */}
          <div className="absolute -top-3 z-10 h-4 w-4 rotate-45 bg-[#C5A77B] border border-[#FFFCF8] shadow-xs" />
          {/* Ethereal SVG Wheel */}
          <svg
            viewBox="0 0 240 240"
            className="h-60 w-60 transition-transform duration-1000 ease-out drop-shadow-sm"
            style={{ transform: `rotate(${rotation}deg)` }}
            aria-label="Midnight Roulette Wheel"
          >
            {ROULETTE_SLICES.map((slice, i) => {
              const angle = (360 / ROULETTE_SLICES.length) * i;
              const rad1 = ((angle - 90) * Math.PI) / 180;
              const rad2 = ((angle + 360 / ROULETTE_SLICES.length - 90) * Math.PI) / 180;
              const x1 = 120 + 112 * Math.cos(rad1);
              const y1 = 120 + 112 * Math.sin(rad1);
              const x2 = 120 + 112 * Math.cos(rad2);
              const y2 = 120 + 112 * Math.sin(rad2);
              const fill = i % 3 === 0 ? '#FFFCF8' : i % 3 === 1 ? '#EFE5E9' : '#E9D9D0';
              return (
                <g key={slice.label}>
                  <path
                    d={`M120,120 L${x1},${y1} A112,112 0 0,1 ${x2},${y2} Z`}
                    fill={fill}
                    stroke="#C5A77B"
                    strokeWidth="1"
                  />
                </g>
              );
            })}
            <circle cx="120" cy="120" r="25" fill="#805C68" stroke="#C5A77B" strokeWidth="1.5" />
            <text
              x="120"
              y="124"
              textAnchor="middle"
              fill="#FFFCF8"
              fontSize="10"
              fontWeight="bold"
              fontFamily="DM Sans"
            >
              SPIN
            </text>
          </svg>
        </div>

        <button
          type="button"
          onClick={spinWheel}
          disabled={spinning}
          className="btn-rosewood flex min-h-[44px] items-center gap-2 rounded-2xl px-6 py-2.5 text-sm font-semibold disabled:opacity-60"
        >
          <RotateCw className={`h-4 w-4 ${spinning ? 'animate-spin' : ''}`} />
          {spinning ? 'Spinning Wheel...' : 'Spin Midnight Wheel'}
        </button>

        {resultIdx !== null && (
          <div className="champagne-card w-full max-w-lg p-5 space-y-2">
            <div className="text-xs font-semibold text-[#805C68]">
              Outcome: {ROULETTE_SLICES[resultIdx].label}
            </div>
            <p className="font-letter text-2xl italic text-[#59464B]">
              {ROULETTE_SLICES[resultIdx].detail}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export function QuizPage({ page, onPlayTone, onTriggerConfetti }: CommonProps) {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [customNote, setCustomNote] = useState('');

  const correctIndices = QUIZ_QUESTIONS.map((q) => q.correctIndex);
  const result = scoreQuiz(answers, correctIndices);

  const handleSubmit = () => {
    onPlayTone('success');
    setSubmitted(true);
    if (result.score >= Math.ceil(QUIZ_QUESTIONS.length * 0.7)) {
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

      <div className="space-y-4">
        {QUIZ_QUESTIONS.map((q, qIdx) => (
          <div key={qIdx} className="ivory-card p-5 space-y-3">
            <div className="text-xs font-medium text-[#805C68]">
              Question {String(qIdx + 1).padStart(2, '0')} of {QUIZ_QUESTIONS.length}
            </div>
            <h2 className="text-base font-semibold text-[#59464B]">{q.question}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {q.options.map((opt, oIdx) => {
                const selected = answers[qIdx] === oIdx;
                const isRight = submitted && q.correctIndex === oIdx;
                const isWrongSelected = submitted && selected && q.correctIndex !== oIdx;
                return (
                  <button
                    key={oIdx}
                    type="button"
                    disabled={submitted}
                    onClick={() => {
                      onPlayTone('click');
                      setAnswers((prev) => ({ ...prev, [qIdx]: oIdx }));
                    }}
                    className={`rounded-2xl border px-3.5 py-2.5 text-left text-xs sm:text-sm transition-colors ${
                      isRight
                        ? 'border-[#C5A77B] bg-[#EFE5E9] text-[#59464B] font-semibold'
                        : isWrongSelected
                        ? 'border-[#B58B9A] bg-[#E9D9D0]/60 text-[#76656D]'
                        : selected
                        ? 'border-[#805C68] bg-[#805C68] text-[#FFFCF8] font-medium'
                        : 'border-[#E9D9D0] bg-[#F7F2EC] text-[#59464B] hover:border-[#B58B9A]'
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
            {submitted && (
              <p className="text-xs font-medium text-[#805C68] pt-1">{q.reaction}</p>
            )}
          </div>
        ))}
      </div>

      {/* Editable Bonus Prompt */}
      <div className="ivory-card-subtle p-5 space-y-2">
        <label htmlFor="quiz-bonus" className="block text-xs font-medium text-[#805C68]">
          Editable Bonus Question Note (Add your own inside-joke quiz question)
        </label>
        <input
          id="quiz-bonus"
          type="text"
          value={customNote}
          onChange={(e) => setCustomNote(e.target.value)}
          placeholder="Optional: write a bonus question for Muharib to answer next time..."
          className="w-full rounded-2xl border border-[#E9D9D0] bg-[#FFFCF8] px-3.5 py-2.5 text-sm text-[#59464B]"
        />
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={handleSubmit}
          className="btn-rosewood min-h-[44px] rounded-2xl px-6 py-2.5 text-sm font-semibold"
        >
          Grade My Lore Score
        </button>
        {submitted && (
          <button
            type="button"
            onClick={() => {
              setAnswers({});
              setSubmitted(false);
            }}
            className="btn-blush min-h-[44px] rounded-2xl px-4 py-2 text-xs font-medium"
          >
            Retake Quiz
          </button>
        )}
      </div>

      {submitted && (
        <div className="champagne-card p-6 space-y-2">
          <div className="text-sm font-semibold text-[#805C68] tabular-nums">
            Score: {result.score} / {result.total} · {result.rankTitle}
          </div>
          <p className="font-letter text-2xl italic text-[#59464B]">{result.commentary}</p>
        </div>
      )}
    </div>
  );
}

const SECRET_STAGES = [
  {
    badge: 'LOCKED · DO NOT TOUCH',
    btnLabel: 'DO NOT PRESS',
    message: 'Do Not Press This Button. Seriously madam, haath peeche rakhna.',
  },
  {
    badge: 'WARNING 1 / 5 · SYSTEM ALERT',
    btnLabel: 'STOP IT MADAM',
    message: 'Abe oyee mana kiya tha na?? Mat dabao — gudboi warning de raha hai!',
  },
  {
    badge: 'WARNING 2 / 5 · ATTITUDE SPIKE',
    btnLabel: 'DON’T TEST ME',
    message: 'Seriously Ushmi, system hil raha hai... ek press pe alarm aur tez hoga.',
  },
  {
    badge: 'WARNING 3 / 5 · COKE ZERO AT RISK',
    btnLabel: 'LAST CHANCE',
    message: 'Warning madam... Donut + Coke Zero quota suspend hone wala hai!',
  },
  {
    badge: 'FINAL WARNING 4 / 5 · NEAR BREACH',
    btnLabel: 'OKAY FINE PRESS',
    message: 'Pata hai tum phir bhi dabayogi — ek aakhri baar dabao agar itna hi shauk hai!',
  },
];

export function SecretButtonPage({ page, onPlayTone, onTriggerConfetti }: CommonProps) {
  const [stage, setStage] = useState(0);
  const [totalPresses, setTotalPresses] = useState(0);
  const [pulseFlip, setPulseFlip] = useState(false);

  const handlePress = () => {
    setTotalPresses((c) => c + 1);
    setPulseFlip((f) => !f);

    if (stage < SECRET_STAGES.length - 1) {
      onPlayTone('alert');
      setStage((s) => s + 1);
    } else {
      onPlayTone('success');
      onTriggerConfetti();
      setStage(SECRET_STAGES.length);
    }
  };

  const currentStage = SECRET_STAGES[Math.min(stage, SECRET_STAGES.length - 1)];

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <h1 className="font-heading text-3xl sm:text-5xl font-semibold text-[#59464B] text-balance">
          {page.title}
        </h1>
        <p className="font-letter text-lg italic text-[#76656D]">{page.subtitle}</p>
      </header>

      <div className="misty-card p-6 sm:p-10 text-center space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E9D9D0] pb-3 text-xs font-semibold">
          <span className="text-[#805C68]">
            {stage < SECRET_STAGES.length ? currentStage.badge : 'SECRET UNLOCKED · CONFETTI DEPLOYED'}
          </span>
          <span className="tabular-nums text-[#76656D]">Button Presses: {totalPresses}</span>
        </div>

        {/* Escalation Progress Bar */}
        <div className="mx-auto flex max-w-xs items-center gap-1.5">
          {SECRET_STAGES.map((_, idx) => (
            <div
              key={idx}
              className={`h-2 flex-1 rounded-full transition-colors duration-200 ${
                stage > idx
                  ? 'bg-[#805C68]'
                  : stage === idx
                  ? 'bg-[#C5A77B]'
                  : 'bg-[#E9D9D0]'
              }`}
            />
          ))}
        </div>

        {stage < SECRET_STAGES.length ? (
          <div className="space-y-6 py-2">
            <div
              key={stage}
              className="mx-auto max-w-lg rounded-2xl border border-[#C5A77B]/60 bg-[#FFFCF8] p-5 shadow-xs animate-soft-enter"
            >
              <p className="font-letter text-2xl italic text-[#59464B]">{currentStage.message}</p>
            </div>

            <button
              type="button"
              onClick={handlePress}
              className={`mx-auto flex h-36 w-36 items-center justify-center rounded-full border-2 border-[#C5A77B] text-xs font-bold tracking-wide shadow-lg transition-all duration-200 active:scale-95 ${
                pulseFlip ? 'scale-105' : 'scale-100'
              } ${
                stage >= 3
                  ? 'bg-[#59464B] text-[#FFFCF8] hover:bg-[#805C68]'
                  : 'btn-rosewood hover:scale-105'
              }`}
            >
              {currentStage.btnLabel}
            </button>
          </div>
        ) : (
          <div className="space-y-5 animate-soft-enter py-2">
            <div className="mx-auto max-w-xl rounded-2xl border border-[#C5A77B] bg-[#FFFCF8] p-6 space-y-3 shadow-xs">
              <div className="text-xs font-semibold text-[#805C68]">Secret Payoff Unlocked</div>
              <p className="font-letter text-2xl sm:text-3xl italic text-[#59464B]">
                “Pata tha tum nhi manogi bishshshs! Sun yaar — jitni bhi ziddi ho, meri sab se pyaari ho. Ilyyyyy sooo muchhh.”
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  onPlayTone('success');
                  onTriggerConfetti();
                  setTotalPresses((c) => c + 1);
                }}
                className="btn-rosewood min-h-[42px] rounded-2xl px-5 py-2 text-xs font-semibold"
              >
                Celebrate Again
              </button>
              <button
                type="button"
                onClick={() => setStage(0)}
                className="btn-blush min-h-[42px] rounded-2xl px-4 py-2 text-xs font-medium"
              >
                Lock Button Again
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const FORTUNES = [
  'Aaj shaam kisi choti baat pe “Mera dil khush ho gya” bolne ka poora chance hai.',
  'Ek unexpected “Btw wanna eat donuts?” ya chai cravings aa skti hain.',
  'Aaj overthinking kam aur sleep thodi zyada hone wali hai (hopefully).',
  'Muharib aaj bina wajah koi lame joke ya sweet message bhejne wala hai.',
  '67 ki mystery aaj bhi unsolved rahegi, magar hansi zaroor aayegi.',
  'Aaj yaad rakhna: tum kisi ke liye sab se zaroori insaan ho.',
];

export function FortuneTellerPage({ page, onPlayTone }: CommonProps) {
  const [selectedStar, setSelectedStar] = useState<number | null>(null);

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <h1 className="font-heading text-3xl sm:text-5xl font-semibold text-[#59464B] text-balance">
          {page.title}
        </h1>
        <p className="font-letter text-lg italic text-[#76656D]">{page.subtitle}</p>
      </header>

      <div className="ivory-card p-6 sm:p-8 space-y-6 text-center">
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
          {FORTUNES.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => {
                onPlayTone('chime');
                setSelectedStar(idx);
              }}
              className={`flex flex-col items-center justify-center gap-2 rounded-2xl border p-4 transition-colors ${
                selectedStar === idx
                  ? 'border-[#C5A77B] bg-[#EFE5E9] text-[#805C68] font-semibold'
                  : 'border-[#E9D9D0] bg-[#F7F2EC] text-[#76656D] hover:text-[#59464B] hover:border-[#B58B9A]'
              }`}
            >
              <Star
                className={`h-5 w-5 ${
                  selectedStar === idx ? 'fill-[#C5A77B] text-[#C5A77B]' : 'text-[#B58B9A]'
                }`}
              />
              <span className="text-xs">Star 0{idx + 1}</span>
            </button>
          ))}
        </div>

        {selectedStar !== null && (
          <div className="champagne-card p-6 animate-soft-enter">
            <p className="font-letter text-2xl italic text-[#59464B]">{FORTUNES[selectedStar]}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export function LoveCalculatorPage({ page, onPlayTone, onTriggerConfetti }: CommonProps) {
  const [nameA, setNameA] = useState('Ushmi');
  const [nameB, setNameB] = useState('Muharib');
  const [result, setResult] = useState(() => calculateFictionalLove('Ushmi', 'Muharib'));

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    const res = calculateFictionalLove(nameA, nameB);
    setResult(res);
    if (res.percentage >= 100) {
      onPlayTone('success');
      onTriggerConfetti();
    } else {
      onPlayTone('click');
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

      <form onSubmit={handleCalculate} className="ivory-card p-6 sm:p-8 space-y-5">
        <div className="text-xs font-medium text-[#805C68]">{result.disclaimer}</div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="calc-a" className="block text-xs font-medium text-[#76656D] mb-1.5">
              Person One
            </label>
            <input
              id="calc-a"
              type="text"
              value={nameA}
              onChange={(e) => setNameA(e.target.value)}
              className="w-full rounded-2xl border border-[#E9D9D0] bg-[#F7F2EC] px-4 py-2.5 text-sm text-[#59464B]"
            />
          </div>
          <div>
            <label htmlFor="calc-b" className="block text-xs font-medium text-[#76656D] mb-1.5">
              Person Two
            </label>
            <input
              id="calc-b"
              type="text"
              value={nameB}
              onChange={(e) => setNameB(e.target.value)}
              className="w-full rounded-2xl border border-[#E9D9D0] bg-[#F7F2EC] px-4 py-2.5 text-sm text-[#59464B]"
            />
          </div>
        </div>

        <button
          type="submit"
          className="btn-rosewood min-h-[44px] rounded-2xl px-6 py-2.5 text-sm font-semibold"
        >
          Compute Compatibility
        </button>

        <div className="champagne-card p-6 text-center space-y-2">
          <div className="font-heading text-5xl font-bold tabular-nums text-[#805C68]">
            {result.percentage}%
          </div>
          <p className="font-letter text-2xl italic text-[#59464B]">{result.verdict}</p>
        </div>
      </form>
    </div>
  );
}

interface FallingItem {
  id: number;
  x: number;
  y: number;
  kind: 'donut' | 'coke' | 'star' | 'attitude';
  speed: number;
}

export function CatchComplimentGame({ page, onPlayTone, onTriggerConfetti }: CommonProps) {
  const [playing, setPlaying] = useState(false);
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState<number>(() => {
    try {
      return Number(localStorage.getItem('ushmi_catch_best') || '0');
    } catch {
      return 0;
    }
  });
  const [basketX, setBasketX] = useState(50);
  const [items, setItems] = useState<FallingItem[]>([]);
  const basketRef = useRef(50);

  useEffect(() => {
    basketRef.current = basketX;
  }, [basketX]);

  useEffect(() => {
    if (!playing) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        setBasketX((x) => Math.max(10, x - 9));
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        setBasketX((x) => Math.min(90, x + 9));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [playing]);

  useEffect(() => {
    if (!playing) return;
    let idCounter = 1;

    const spawnTimer = window.setInterval(() => {
      const r = Math.random();
      const kind: FallingItem['kind'] =
        r < 0.34 ? 'donut' : r < 0.58 ? 'coke' : r < 0.82 ? 'star' : 'attitude';
      setItems((prev) => [
        ...prev.slice(-14),
        {
          id: idCounter++,
          x: 10 + Math.random() * 80,
          y: 0,
          kind,
          speed: 2.2 + Math.random() * 1.4,
        },
      ]);
    }, 650);

    const tickTimer = window.setInterval(() => {
      setItems((prev) => {
        const next: FallingItem[] = [];
        for (const it of prev) {
          const ny = it.y + it.speed;
          if (ny >= 82 && ny <= 94 && Math.abs(it.x - basketRef.current) < 12) {
            if (it.kind === 'attitude') {
              onPlayTone('alert');
              setScore((s) => Math.max(0, s - 5));
            } else {
              onPlayTone('chime');
              const pts = it.kind === 'coke' ? 15 : it.kind === 'donut' ? 10 : 5;
              setScore((s) => {
                const updated = s + pts;
                if (updated > bestScore) {
                  setBestScore(updated);
                  try {
                    localStorage.setItem('ushmi_catch_best', String(updated));
                  } catch {
                    // ignore
                  }
                }
                return updated;
              });
            }
          } else if (ny < 98) {
            next.push({ ...it, y: ny });
          }
        }
        return next;
      });
    }, 45);

    return () => {
      window.clearInterval(spawnTimer);
      window.clearInterval(tickTimer);
    };
  }, [playing, bestScore, onPlayTone]);

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <h1 className="font-heading text-3xl sm:text-5xl font-semibold text-[#59464B] text-balance">
          {page.title}
        </h1>
        <p className="font-letter text-lg italic text-[#76656D]">{page.subtitle}</p>
      </header>

      <div className="ivory-card p-4 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium">
          <span className="text-[#59464B] tabular-nums">Score: {score}</span>
          <span className="text-[#805C68] tabular-nums">Best: {bestScore}</span>
          <button
            type="button"
            onClick={() => {
              if (!playing) {
                setScore(0);
                setItems([]);
              } else if (score >= 30) {
                onTriggerConfetti();
              }
              setPlaying((p) => !p);
            }}
            className="btn-rosewood rounded-xl px-4 py-1.5 font-semibold"
          >
            {playing ? 'Pause Game' : 'Start Catching'}
          </button>
        </div>

        <div
          data-testid="catch-game-arena"
          className="relative h-72 w-full overflow-hidden rounded-2xl border border-[#E9D9D0] bg-gradient-to-b from-[#FFFCF8] to-[#EFE5E9]"
        >
          {!playing && (
            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#FFFCF8]/92 p-4 text-center">
              <p className="font-heading text-2xl text-[#59464B]">
                Catch Coke Zero (+15), Donuts (+10) & Stars (+5) · Dodge “kuch ni” (-5)
              </p>
              <p className="mt-1 text-xs text-[#76656D]">
                Use Arrow Keys, A/D, or Left/Right touch buttons below.
              </p>
            </div>
          )}

          {items.map((it) => (
            <div
              key={it.id}
              className="absolute -translate-x-1/2 text-xs font-semibold px-2.5 py-1 rounded-full whitespace-nowrap"
              style={{
                left: `${it.x}%`,
                top: `${it.y}%`,
                backgroundColor:
                  it.kind === 'coke'
                    ? '#805C68'
                    : it.kind === 'donut'
                    ? '#E9D9D0'
                    : it.kind === 'star'
                    ? '#FFFCF8'
                    : '#EFE5E9',
                color: it.kind === 'coke' ? '#FFFCF8' : it.kind === 'attitude' ? '#805C68' : '#59464B',
                border:
                  it.kind === 'star'
                    ? '1px solid #C5A77B'
                    : '1px solid rgba(181, 139, 154, 0.45)',
              }}
            >
              {it.kind === 'coke'
                ? 'Coke Zero'
                : it.kind === 'donut'
                ? 'Donut'
                : it.kind === 'star'
                ? '★'
                : 'kuch ni'}
            </div>
          ))}

          {/* Basket */}
          <div
            className="absolute bottom-3 -translate-x-1/2 rounded-xl border border-[#C5A77B] bg-[#805C68] px-4 py-1.5 text-xs font-semibold text-[#FFFCF8] shadow-sm transition-all duration-75"
            style={{ left: `${basketX}%` }}
          >
            USHMI
          </div>
        </div>

        <div className="flex justify-center gap-4">
          <button
            type="button"
            onClick={() => setBasketX((x) => Math.max(10, x - 12))}
            className="btn-blush min-h-[44px] flex-1 max-w-[160px] rounded-2xl text-sm font-medium"
          >
            ← Move Left
          </button>
          <button
            type="button"
            onClick={() => setBasketX((x) => Math.min(90, x + 12))}
            className="btn-blush min-h-[44px] flex-1 max-w-[160px] rounded-2xl text-sm font-medium"
          >
            Move Right →
          </button>
        </div>
      </div>
    </div>
  );
}

const CONFIRMED_MEMORIES = [
  { tag: '26 June 2021', text: 'Anniversary milestone — girlfriend + closest best friend since.' },
  { tag: '8 September', text: '“be mine · am serious” → sleepy “CAN WE TOMORROW” / think about it.' },
  { tag: '17 Sep & 24 Sep', text: 'Bought Pro of a cool website; 24 Sep “for-ushmi1” → “INTERESTINGGGG”.' },
  { tag: 'October & Pin', text: 'Figma site loved; later she pinned “love-for-ushmi” link quietly.' },
  { tag: '15–25 November', text: 'Exams delete everything; proud waiting (“this isn’t goodbye”) → 25 Nov return.' },
  { tag: 'December', text: 'Bad day — “Send it wen it’s done” → “Mera dil khush ho gya” & “yad bhi rh gya”.' },
  { tag: 'Wallpaper Scene', text: 'Her pic on his lockscreen — “You can think she’s my gf” & father knows!' },
  { tag: 'Daily Lore', text: 'Saved as “gudboi” · Coke Zero + Donuts (“Yessirr”) · Chase Atlantic · Haircut “Acha lga Bht” · “67”.' },
];

export function MemoryVaultPage({ page, onPlayTone }: CommonProps) {
  const [noteInput, setNoteInput] = useState('');
  const [customNotes, setCustomNotes] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem('ushmi_custom_memories');
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const addMemory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteInput.trim()) return;
    onPlayTone('success');
    const next = [noteInput.trim(), ...customNotes];
    setCustomNotes(next);
    setNoteInput('');
    try {
      localStorage.setItem('ushmi_custom_memories', JSON.stringify(next));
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

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {CONFIRMED_MEMORIES.map((m) => (
          <div key={m.tag} className="champagne-card p-5 space-y-1.5">
            <div className="text-xs font-semibold text-[#805C68]">{m.tag}</div>
            <p className="text-sm text-[#59464B] leading-relaxed">{m.text}</p>
          </div>
        ))}
      </div>

      <form onSubmit={addMemory} className="ivory-card p-5 space-y-3">
        <label htmlFor="memory-add" className="block text-xs font-medium text-[#805C68]">
          Add Your Own Memory Note (Saved Locally)
        </label>
        <div className="flex flex-col sm:flex-row gap-2">
          <input
            id="memory-add"
            type="text"
            value={noteInput}
            onChange={(e) => setNoteInput(e.target.value)}
            placeholder="Write a real moment you want saved here..."
            className="flex-1 rounded-2xl border border-[#E9D9D0] bg-[#F7F2EC] px-3.5 py-2.5 text-sm text-[#59464B]"
          />
          <button
            type="submit"
            className="btn-rosewood min-h-[42px] rounded-2xl px-5 py-2 text-xs font-semibold"
          >
            Lock In Vault
          </button>
        </div>
        {customNotes.length > 0 && (
          <div className="space-y-2 pt-2">
            {customNotes.map((cn, i) => (
              <div key={i} className="rounded-xl bg-[#EFE5E9]/70 px-3.5 py-2 text-sm text-[#59464B]">
                {cn}
              </div>
            ))}
          </div>
        )}
      </form>
    </div>
  );
}

export function SecretRoomPage({ page, onPlayTone, onTriggerConfetti }: CommonProps) {
  const [pass, setPass] = useState('');
  const [unlocked, setUnlocked] = useState(false);
  const [err, setErr] = useState('');

  const attemptUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = pass.trim().toLowerCase();
    if (['67', 'guduudud', 'gudboi', 'coke zero', 'ushmi', 'muharib', 'donuts'].includes(clean)) {
      onPlayTone('success');
      onTriggerConfetti();
      setUnlocked(true);
      setErr('');
    } else {
      onPlayTone('alert');
      setErr('Galat key broo! Hint: try "gudboi", "coke zero", "67", or "guduudud".');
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

      {!unlocked ? (
        <form onSubmit={attemptUnlock} className="misty-card p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#805C68]">
            <KeyRound className="h-4 w-4 text-[#C5A77B]" />
            Secret Chamber Locked
          </div>
          <label htmlFor="secret-pass" className="block text-sm text-[#59464B]">
            Enter secret keyword (Hint: “67” or “guduudud”)
          </label>
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              id="secret-pass"
              type="text"
              value={pass}
              onChange={(e) => setPass(e.target.value)}
              placeholder="67"
              className="flex-1 rounded-2xl border border-[#E9D9D0] bg-[#FFFCF8] px-4 py-2.5 text-sm text-[#59464B]"
            />
            <button
              type="submit"
              className="btn-rosewood min-h-[44px] rounded-2xl px-5 py-2 text-sm font-semibold"
            >
              Unlock Room
            </button>
            <button
              type="button"
              onClick={() => {
                onPlayTone('success');
                onTriggerConfetti();
                setUnlocked(true);
              }}
              className="btn-blush min-h-[44px] rounded-2xl px-4 py-2 text-xs font-medium"
            >
              Use Hint Pass
            </button>
          </div>
          {err && <p className="text-xs font-medium text-[#805C68]">{err}</p>}
        </form>
      ) : (
        <div className="champagne-card p-6 sm:p-10 space-y-5 animate-soft-enter">
          <div className="text-xs font-semibold text-[#805C68]">Inner Sanctuary Unlocked</div>
          <h2 className="font-heading text-3xl text-[#59464B]">
            Sirf Hamari Khamosh Baat
          </h2>
          <p className="font-letter text-2xl italic leading-relaxed text-[#59464B]">
            Tumne shayad kabhi poori tarah realize nhi kiya k tumhara mere saath hona mere liye kitna bada anchor raha hai. Jab duniya tez bhaag rahi hoti hai, tumhari maujoodgi sab kuch shaant kr deti hai. Main hamesha koshish krunga k tumhare liye wahi sukoon ban ke rahun jo tum mere liye ho.
          </p>
          <p className="text-xs font-medium text-[#805C68]">
            — Stored quietly for Ushmi, by Muhammad
          </p>
        </div>
      )}
    </div>
  );
}

const TERMINAL_RESPONSES: Record<string, string> = {
  help: 'Commands: gudboi, cokezero, wallpaper, chase, bemine, exams, forku, donuts, 67, missu, ily, clear',
  gudboi: 'CONTACT VERIFIED: Saved in Ushmi’s phone as "gudboi". Always on duty.',
  cokezero: 'DRINK STATUS: Chilled Coke Zero confirmed favourite #1. Serving size: unlimited.',
  wallpaper: 'LOCKSCREEN FLEX: Science teacher asked -> "You can think she’s my gf." Abba already knows.',
  chase: 'SOUNDTRACK: December Chase Atlantic queue active + loud room dancing.',
  bemine: '08 SEP LOG: "be mine · am serious" -> Sleepy "CAN WE TOMORROW".',
  exams: '15-25 NOV LOG: Exams focus -> "this isn’t goodbye" -> 25 Nov return!',
  forku: 'STYLE ALERT: "fork u" detected -> Translation: "Mwhehehehhe don’t tease me".',
  missu: 'Muharib Diary: Miss u moreeee ushmiiiiiii. Kab aa rahi ho online?',
  '67': 'ENTRY 67: Meaning unknown. Initiating Mwhehehehhe laughter loop.',
  donuts: 'ORDER CONFIRMED: "Btw wanna eat donuts?" -> "Yessirr!!" + Coke Zero.',
  ily: 'Ilyyyyy sooo muchhh bishshshs. Dream of meeee Take careeeee.',
  haircut: 'LOG ENTRY: "Damnn new haircut bish???" -> "Acha lga Bht."',
  '2021': 'Origin Date Verified: 26 June 2021. Five years & counting.',
  check: 'CARING CHECK: Khana kha lena (no slipper threat!) · Pani pee lena · Phone charge kr lena.',
  guduudud: 'Nano Home Lore Accessed. Warmth level: 100%.',
};

export function MidnightTerminalPage({ page, onPlayTone }: CommonProps) {
  const [cmd, setCmd] = useState('');
  const [logs, setLogs] = useState<string[]>([
    'USHMI.exe Diary Console Ready. Type "help" or click a command below.',
  ]);

  const runCommand = (raw: string) => {
    const clean = raw.trim().toLowerCase();
    if (!clean) return;
    onPlayTone('click');
    if (clean === 'clear') {
      setLogs(['Console cleared. Type "help" for commands.']);
      return;
    }
    const out =
      TERMINAL_RESPONSES[clean] ||
      `Unknown command "${clean}". Type "help" — ya seedha "gudboi" / "cokezero" try kro!`;
    setLogs((prev) => [...prev, `> ${clean}`, out]);
  };

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <h1 className="font-heading text-3xl sm:text-5xl font-semibold text-[#59464B] text-balance">
          {page.title}
        </h1>
        <p className="font-letter text-lg italic text-[#76656D]">{page.subtitle}</p>
      </header>

      <div className="ivory-card p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap gap-2">
          {['help', 'gudboi', 'cokezero', 'wallpaper', 'chase', 'bemine', 'exams', 'forku', 'donuts', '67'].map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => runCommand(c)}
              className="btn-blush rounded-xl px-3 py-1.5 text-xs font-medium"
            >
              {c}
            </button>
          ))}
        </div>

        <div className="h-64 overflow-y-auto rounded-2xl border border-[#E9D9D0] bg-[#F7F2EC] p-4 space-y-2 text-xs sm:text-sm">
          {logs.map((line, i) => (
            <div
              key={i}
              className={line.startsWith('>') ? 'font-semibold text-[#805C68]' : 'text-[#59464B]'}
            >
              {line}
            </div>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            runCommand(cmd);
            setCmd('');
          }}
          className="flex gap-2"
        >
          <div className="flex flex-1 items-center gap-2 rounded-2xl border border-[#E9D9D0] bg-[#F7F2EC] px-3 py-2">
            <Terminal className="h-4 w-4 text-[#805C68]" />
            <label htmlFor="terminal-input" className="sr-only">
              Terminal command
            </label>
            <input
              id="terminal-input"
              type="text"
              value={cmd}
              onChange={(e) => setCmd(e.target.value)}
              placeholder="Type command (e.g. donuts)..."
              className="w-full bg-transparent text-sm text-[#59464B] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="btn-rosewood rounded-2xl px-4 py-2 text-xs font-semibold"
          >
            Run
          </button>
        </form>
      </div>
    </div>
  );
}

export function EmergencyLovePage({
  page,
  emergencyCount,
  onIncrementEmergency,
  onTriggerConfetti,
  onPlayTone,
}: CommonProps) {
  const [noteIdx, setNoteIdx] = useState(0);

  const handleEmergency = () => {
    onPlayTone('success');
    onTriggerConfetti();
    onIncrementEmergency();
    setNoteIdx((prev) => pickRandomIndex(REASSURANCES.length, prev));
  };

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <h1 className="font-heading text-3xl sm:text-5xl font-semibold text-[#59464B] text-balance">
          {page.title}
        </h1>
        <p className="font-letter text-lg italic text-[#76656D]">{page.subtitle}</p>
      </header>

      <div className="misty-card p-8 sm:p-10 text-center space-y-6">
        <div className="text-xs font-semibold text-[#805C68] tabular-nums">
          Emergency Love Presses Logged: {emergencyCount}
        </div>

        <button
          type="button"
          onClick={handleEmergency}
          className="btn-rosewood mx-auto flex min-h-[56px] items-center gap-2.5 rounded-2xl px-8 py-4 text-base font-semibold shadow-md"
        >
          <HeartHandshake className="h-5 w-5" />
          Send Emergency Reassurance
        </button>

        <div className="rounded-2xl border border-[#C5A77B]/50 bg-[#FFFCF8] p-6 max-w-xl mx-auto shadow-xs">
          <p className="font-letter text-2xl sm:text-3xl italic text-[#59464B]">
            {REASSURANCES[noteIdx]}
          </p>
        </div>
      </div>
    </div>
  );
}

const CARE_CHECKS = [
  'Garam paani ya chai piya?',
  'Khana thoda sa kha liya (zero skipping)?',
  'Heating pad / warm blanket ready?',
  'Phone charge pe laga ke aankhein thodi der band keen?',
  'Zero teasing mode confirmed from Muharib?',
];

export function PeriodCarePage({ page, onPlayTone }: CommonProps) {
  const [done, setDone] = useState<number[]>([]);

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <h1 className="font-heading text-3xl sm:text-5xl font-semibold text-[#59464B] text-balance">
          {page.title}
        </h1>
        <p className="font-letter text-lg italic text-[#76656D]">{page.subtitle}</p>
      </header>

      <div className="misty-card p-6 sm:p-8 space-y-5">
        <p className="text-sm text-[#76656D]">
          Gentle comfort reminders only (no medical claims — agar zyada dard ho toh doctor/medicine zaroor check krna).
        </p>

        <div className="space-y-2.5">
          {CARE_CHECKS.map((item, idx) => {
            const active = done.includes(idx);
            return (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  onPlayTone('click');
                  setDone((prev) =>
                    prev.includes(idx) ? prev.filter((x) => x !== idx) : [...prev, idx]
                  );
                }}
                className={`flex w-full items-center gap-3 rounded-2xl border p-3.5 text-left text-sm transition-colors ${
                  active
                    ? 'border-[#C5A77B] bg-[#FFFCF8] text-[#59464B] font-medium'
                    : 'border-[#E9D9D0] bg-[#FFFCF8]/65 text-[#76656D] hover:text-[#59464B]'
                }`}
              >
                <span
                  className={`flex h-5 w-5 items-center justify-center rounded-md border ${
                    active
                      ? 'border-[#805C68] bg-[#805C68] text-[#FFFCF8]'
                      : 'border-[#B58B9A]'
                  }`}
                >
                  {active && <Check className="h-3.5 w-3.5" />}
                </span>
                <span>{item}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function RainyChaiPage({ page, onPlayTone }: CommonProps) {
  const [sipCount, setSipCount] = useState(0);

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <h1 className="font-heading text-3xl sm:text-5xl font-semibold text-[#59464B] text-balance">
          {page.title}
        </h1>
        <p className="font-letter text-lg italic text-[#76656D]">{page.subtitle}</p>
      </header>

      <div className="misty-card p-6 sm:p-10 space-y-6">
        <div className="flex items-center justify-between border-b border-[#E9D9D0] pb-4">
          <span className="text-xs font-semibold text-[#805C68]">Evening Sanctuary · Paratha + Chai</span>
          <button
            type="button"
            onClick={() => {
              onPlayTone('chime');
              setSipCount((c) => c + 1);
            }}
            className="btn-rosewood rounded-2xl px-4 py-2 text-xs font-semibold"
          >
            Pour Cup #{sipCount + 1}
          </button>
        </div>

        <p className="font-letter text-2xl sm:text-3xl italic leading-relaxed text-[#59464B]">
          “Baarish wali shaam ho, garam paratha aur chai saamne ho, aur tum bas aaram se baith ke apni koi random kahani suna rahi ho — is se behtar sukoon kya hoga.”
        </p>
      </div>
    </div>
  );
}

export function OpenWhenPage({ page, onPlayTone }: CommonProps) {
  const [openedId, setOpenedId] = useState<string>(OPEN_WHEN_ITEMS[0].id);

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <h1 className="font-heading text-3xl sm:text-5xl font-semibold text-[#59464B] text-balance">
          {page.title}
        </h1>
        <p className="font-letter text-lg italic text-[#76656D]">{page.subtitle}</p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {OPEN_WHEN_ITEMS.map((item) => {
          const isOpen = openedId === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onPlayTone('chime');
                setOpenedId(item.id);
              }}
              className={`rounded-2xl border p-4 text-left transition-colors ${
                isOpen
                  ? 'border-[#C5A77B] bg-[#EFE5E9] text-[#59464B] shadow-xs'
                  : 'border-[#E9D9D0] bg-[#FFFCF8] text-[#76656D] hover:text-[#59464B] hover:border-[#B58B9A]'
              }`}
            >
              <MailOpen className={`h-4 w-4 mb-2 ${isOpen ? 'text-[#805C68]' : 'text-[#C5A77B]'}`} />
              <div className="text-sm font-semibold">{item.prompt}</div>
              <div className="mt-1 text-[11px] text-[#805C68]">{item.hinglishTag}</div>
            </button>
          );
        })}
      </div>

      {OPEN_WHEN_ITEMS.filter((x) => x.id === openedId).map((env) => (
        <div key={env.id} className="letter-paper p-6 sm:p-8 space-y-4">
          <div className="text-xs font-semibold text-[#805C68]">{env.prompt}</div>
          <div className="space-y-3 font-letter text-2xl italic leading-relaxed text-[#59464B]">
            {env.letter.map((line, i) => (
              <p key={i}>{line}</p>
            ))}
          </div>
          <div className="font-letter italic text-lg font-semibold text-[#805C68]">
            — {env.closing}
          </div>
        </div>
      ))}
    </div>
  );
}

export function WordVaultPage({ page }: CommonProps) {
  const [query, setQuery] = useState('');
  const allWords = [
    ...NICKNAMES_FOR_HER.map((w) => ({ word: w, group: 'Nickname For Her' })),
    ...WHAT_SHE_CALLS_HIM.map((w) => ({ word: w, group: 'What She Calls Him' })),
    ...HER_BOLI_PHRASES.map((p) => ({ word: p.phrase, group: `Her Boli · ${p.realMeaning}` })),
  ].filter((item) =>
    `${item.word} ${item.group}`.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <div className="space-y-6">
      <header className="space-y-3">
        <h1 className="font-heading text-3xl sm:text-5xl font-semibold text-[#59464B] text-balance">
          {page.title}
        </h1>
        <p className="font-letter text-lg italic text-[#76656D]">{page.subtitle}</p>
      </header>

      <div className="flex items-center gap-2 rounded-2xl border border-[#E9D9D0] bg-[#FFFCF8] px-3.5 py-2.5">
        <Search className="h-4 w-4 text-[#805C68]" />
        <label htmlFor="word-vault-search" className="sr-only">
          Search Word Vault
        </label>
        <input
          id="word-vault-search"
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search nicknames or Hinglish phrases..."
          className="w-full bg-transparent text-sm text-[#59464B] focus:outline-none"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {allWords.map((item, i) => (
          <div key={i} className="ivory-card-subtle p-4">
            <div className="text-sm font-semibold text-[#805C68]">{item.word}</div>
            <div className="mt-1 text-xs text-[#76656D]">{item.group}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

const CLUE_STARS = [
  { id: 1, x: 18, y: 28, clue: '26 June 2021 — Jahan se 5 saal ka safar shuru hua.' },
  { id: 2, x: 42, y: 18, clue: '4 Eggs in French Toast + Paratha & Chai.' },
  { id: 3, x: 68, y: 34, clue: 'Nano home “guduudud” & 67 “Mwhehehehhe”.' },
  { id: 4, x: 32, y: 68, clue: '“Damnn new haircut bish???” → “Acha lga Bht”.' },
  { id: 5, x: 76, y: 70, clue: '“Send it wen its done” → “Mera dil khush ho gya”.' },
];

export function TreasureHuntPage({ page, onPlayTone, onTriggerConfetti }: CommonProps) {
  const [found, setFound] = useState<number[]>([]);

  const tapStar = (id: number) => {
    if (found.includes(id)) return;
    const next = [...found, id];
    setFound(next);
    if (next.length === CLUE_STARS.length) {
      onPlayTone('success');
      onTriggerConfetti();
    } else {
      onPlayTone('chime');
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

      <div className="ivory-card p-5 sm:p-6 space-y-4">
        <div className="flex justify-between text-xs font-medium text-[#805C68]">
          <span>Clue Stars Found: {found.length} / {CLUE_STARS.length}</span>
          <span>Tap glowing nodes on map</span>
        </div>

        <div className="relative h-64 w-full rounded-2xl border border-[#E9D9D0] bg-gradient-to-br from-[#F7F2EC] via-[#FFFCF8] to-[#EFE5E9]">
          <svg aria-hidden="true" className="absolute inset-0 h-full w-full pointer-events-none">
            <polyline
              points="18%,28% 42%,18% 68%,34% 76%,70% 32%,68%"
              fill="none"
              stroke="rgba(197, 167, 123, 0.35)"
              strokeDasharray="4 4"
              strokeWidth="1.2"
            />
          </svg>
          {CLUE_STARS.map((s) => {
            const active = found.includes(s.id);
            return (
              <button
                key={s.id}
                type="button"
                aria-label={`Clue Star ${s.id}`}
                onClick={() => tapStar(s.id)}
                style={{ left: `${s.x}%`, top: `${s.y}%` }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border transition-transform hover:scale-110 ${
                  active
                    ? 'border-[#C5A77B] bg-[#805C68] text-[#FFFCF8] shadow-md'
                    : 'border-[#C5A77B]/70 bg-[#FFFCF8] text-[#805C68]'
                }`}
              >
                <Sparkles className="h-4 w-4" />
              </button>
            );
          })}
        </div>

        <div className="space-y-2">
          {CLUE_STARS.filter((s) => found.includes(s.id)).map((s) => (
            <div key={s.id} className="rounded-2xl bg-[#EFE5E9]/70 px-4 py-2.5 text-sm text-[#59464B]">
              <span className="font-semibold text-[#805C68] mr-2">Star 0{s.id}:</span>
              {s.clue}
            </div>
          ))}
        </div>

        {found.length === CLUE_STARS.length && (
          <div className="champagne-card p-5 text-center font-letter text-2xl italic text-[#59464B]">
            Treasure Unlocked: “Yad bhi rh gya” — Har ek sitara tumhare naam ka hai Ushmi!
          </div>
        )}
      </div>
    </div>
  );
}

export function StrangerGamePage({ page, onPlayTone, onTriggerConfetti }: CommonProps) {
  const [nodeId, setNodeId] = useState('start');
  const [score, setScore] = useState(0);
  const node = STRANGER_DIALOGUE[nodeId] || STRANGER_DIALOGUE.start;

  const choose = (nextId: string, pts: number) => {
    setScore((s) => s + pts);
    setNodeId(nextId);
    if (nextId === 'end_best') {
      onPlayTone('success');
      onTriggerConfetti();
    } else {
      onPlayTone('click');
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
        <div className="flex justify-between text-xs font-medium text-[#805C68]">
          <span>Speaker: {node.speaker}</span>
          <span>Sweetness Points: {score}</span>
        </div>

        <p className="font-letter text-2xl sm:text-3xl italic leading-snug text-[#59464B]">
          {node.line}
        </p>

        {node.choices.length > 0 ? (
          <div className="space-y-2.5">
            {node.choices.map((c) => (
              <button
                key={c.label}
                type="button"
                onClick={() => choose(c.nextId, c.points)}
                className="ivory-card-subtle block w-full px-4 py-3 text-left text-sm text-[#59464B] hover:border-[#805C68]"
              >
                {c.label}
              </button>
            ))}
          </div>
        ) : (
          <button
            type="button"
            onClick={() => {
              setNodeId('start');
              setScore(0);
            }}
            className="btn-rosewood min-h-[44px] rounded-2xl px-5 py-2.5 text-sm font-semibold"
          >
            Replay Morning Stranger Roleplay
          </button>
        )}
      </div>
    </div>
  );
}
