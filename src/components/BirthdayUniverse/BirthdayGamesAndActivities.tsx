import React, { useState } from 'react';
import {
  Sparkles,
  Cake,
  Flame,
  RotateCcw,
  CheckCircle2,
  HelpCircle,
  Award,
} from 'lucide-react';
import {
  BALLOON_MESSAGES_10,
  LOVE_QUIZ_EXAM,
  WOULD_YOU_RATHER_6,
} from '../../data/birthdayPack';

interface BirthdayGamesProps {
  initialActivity?: 'cake' | 'balloons' | 'quiz';
  page?: any;
  onNavigate?: (pageId: number) => void;
  onPlayTone?: (kind: 'click' | 'chime' | 'success' | 'alert') => void;
  onTriggerConfetti?: () => void;
}

export const BirthdayGamesAndActivities: React.FC<BirthdayGamesProps> = ({
  initialActivity = 'cake',
  onPlayTone,
  onTriggerConfetti,
}) => {
  const [activeTab, setActiveTab] = useState<'cake' | 'balloons' | 'quiz'>(initialActivity);

  // 1. Birthday Cake States
  const [candlesBlown, setCandlesBlown] = useState(false);
  const [wishMade, setWishMade] = useState('');
  const [wishSubmitted, setWishSubmitted] = useState(false);

  const handleBlowCandles = () => {
    onPlayTone?.('chime');
    setCandlesBlown(true);
    setWishSubmitted(true);
    setTimeout(() => {
      onPlayTone?.('success');
      onTriggerConfetti?.();
    }, 400);
  };

  const handleRelightCandles = () => {
    onPlayTone?.('click');
    setCandlesBlown(false);
    setWishSubmitted(false);
  };

  // 2. Balloon Pop States
  const [poppedBalloonIds, setPoppedBalloonIds] = useState<number[]>([]);

  const handlePopBalloon = (id: number) => {
    if (poppedBalloonIds.includes(id)) return;
    onPlayTone?.('alert');
    setPoppedBalloonIds((prev) => {
      const next = [...prev, id];
      if (next.length === BALLOON_MESSAGES_10.length) {
        onPlayTone?.('success');
        onTriggerConfetti?.();
      }
      return next;
    });
  };

  const handleResetBalloons = () => {
    onPlayTone?.('click');
    setPoppedBalloonIds([]);
  };

  // 3. Quiz States
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [wyrSelections, setWyrSelections] = useState<Record<number, 'A' | 'B'>>({});
  const [showResults, setShowResults] = useState(false);

  const handleSelectQuizAnswer = (questionId: number, optionIdx: number) => {
    onPlayTone?.('click');
    setQuizAnswers((prev) => ({ ...prev, [questionId]: optionIdx }));
  };

  const handleSelectWyr = (id: number, option: 'A' | 'B') => {
    onPlayTone?.('click');
    setWyrSelections((prev) => ({ ...prev, [id]: option }));
  };

  const handleEvaluateQuiz = () => {
    onPlayTone?.('success');
    onTriggerConfetti?.();
    setShowResults(true);
  };

  const quizScore = LOVE_QUIZ_EXAM.reduce((acc, q) => {
    return quizAnswers[q.id] === q.correctIndex ? acc + 1 : acc;
  }, 0);

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      {/* Activity Navigation Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#C5A477]/30 pb-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-[#73785B]">
            Interactive Playground · 16 January
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#493746]">
            Birthday Games & Celebrations
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setActiveTab('cake');
              onPlayTone?.('click');
            }}
            className={`flex items-center gap-2 rounded-2xl px-4 py-2 text-xs font-semibold transition-all ${
              activeTab === 'cake'
                ? 'bg-[#493746] text-[#FFF9F0] shadow-md'
                : 'bg-[#FFF9F0] text-[#76566A] border border-[#E8D5BB] hover:bg-[#E8D5BB]/50'
            }`}
          >
            <Cake className="h-3.5 w-3.5 text-[#C5A477]" />
            Birthday Cake
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveTab('balloons');
              onPlayTone?.('click');
            }}
            className={`flex items-center gap-2 rounded-2xl px-4 py-2 text-xs font-semibold transition-all ${
              activeTab === 'balloons'
                ? 'bg-[#493746] text-[#FFF9F0] shadow-md'
                : 'bg-[#FFF9F0] text-[#76566A] border border-[#E8D5BB] hover:bg-[#E8D5BB]/50'
            }`}
          >
            <span>🎈</span>
            Balloon Pop Game
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveTab('quiz');
              onPlayTone?.('click');
            }}
            className={`flex items-center gap-2 rounded-2xl px-4 py-2 text-xs font-semibold transition-all ${
              activeTab === 'quiz'
                ? 'bg-[#493746] text-[#FFF9F0] shadow-md'
                : 'bg-[#FFF9F0] text-[#76566A] border border-[#E8D5BB] hover:bg-[#E8D5BB]/50'
            }`}
          >
            <HelpCircle className="h-3.5 w-3.5 text-[#C5A477]" />
            Love Quiz Exam
          </button>
        </div>
      </div>

      {/* 1. BIRTHDAY CAKE */}
      {activeTab === 'cake' && (
        <div className="rounded-3xl border-2 border-[#C5A477]/40 bg-gradient-to-br from-[#FFF9F0] via-[#FAF5EE] to-[#E8D5BB]/50 p-6 sm:p-12 shadow-xl text-center space-y-8 animate-soft-enter">
          <div className="space-y-2">
            <span className="inline-block rounded-full bg-[#E8D5BB]/60 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#73785B]">
              No Mic Required · Interactive Ceremony
            </span>
            <h3 className="font-display text-2xl sm:text-4xl font-extrabold text-[#493746]">
              Make a Birthday Wish, Ushmi
            </h3>
            <p className="text-sm text-[#76566A] font-lora italic max-w-lg mx-auto">
              Type a silent wish into the box below (or just hold it in your heart), then tap the button to blow out all the candles.
            </p>
          </div>

          {/* Cake Illustration with Flickering or Blown Flames */}
          <div className="relative mx-auto w-64 h-56 flex flex-col items-center justify-end">
            {/* Candles Row */}
            <div className="flex items-end justify-center gap-4 mb-2">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="flex flex-col items-center">
                  {!candlesBlown ? (
                    <div className="animate-sparkle text-[#C5A477] text-xl drop-shadow-md">
                      <Flame className="h-6 w-6 text-amber-500 fill-amber-400" />
                    </div>
                  ) : (
                    <div className="text-xs text-[#76566A] opacity-70 animate-float-gentle">
                      💨
                    </div>
                  )}
                  {/* Candle Stick */}
                  <div className="w-3 h-10 rounded-t-md bg-gradient-to-b from-[#FFF9F0] to-[#E8D5BB] border border-[#C5A477]/50 shadow-xs" />
                </div>
              ))}
            </div>

            {/* Cake Tiers */}
            <div className="w-48 h-14 rounded-2xl bg-gradient-to-r from-[#FFF9F0] via-[#F8F1E7] to-[#E8D5BB] border-2 border-[#C5A477] shadow-md flex items-center justify-center">
              <span className="font-caveat text-xl text-[#76566A]">Ushmi · 16 January</span>
            </div>
            <div className="w-60 h-16 -mt-2 rounded-2xl bg-gradient-to-r from-[#E8D5BB] via-[#FFF9F0] to-[#E8D5BB] border-2 border-[#C5A477] shadow-lg flex items-center justify-center">
              <span className="text-sm font-semibold text-[#493746] tracking-wider">
                ❀ 26 JUNE 2021 — FOREVER ❀
              </span>
            </div>
          </div>

          {/* Wish Input & Blow Button */}
          {!wishSubmitted ? (
            <div className="max-w-md mx-auto space-y-4">
              <input
                type="text"
                value={wishMade}
                onChange={(e) => setWishMade(e.target.value)}
                placeholder="Type your silent wish here (optional)..."
                className="w-full rounded-2xl border border-[#C5A477]/50 bg-[#FFF9F0] px-4 py-2.5 text-center text-sm text-[#493746] placeholder:text-[#76566A]/60 focus:outline-none focus:border-[#493746]"
              />
              <button
                type="button"
                onClick={handleBlowCandles}
                className="w-full flex items-center justify-center gap-2 rounded-2xl bg-[#493746] py-3 text-sm font-bold text-[#FFF9F0] shadow-lg hover:bg-[#76566A] transition-all hover:scale-105 active:scale-95"
              >
                <Sparkles className="h-4 w-4 text-[#C5A477]" />
                Blow Out The Candles!
              </button>
            </div>
          ) : (
            <div className="rounded-2xl border border-[#C5A477]/50 bg-[#F8F1E7] p-6 max-w-lg mx-auto space-y-3 animate-soft-enter">
              <div className="text-3xl">🎉</div>
              <h4 className="font-display text-xl font-bold text-[#493746]">
                The Candles are Blown!
              </h4>
              <p className="font-lora text-sm text-[#29212A] italic">
                {wishMade
                  ? `Your wish ("${wishMade}") has been sent into the quiet sky. May every single word come true.`
                  : 'Your quiet wish has been released into the universe. May this entire year be soft and gentle with you.'}
              </p>
              <div className="pt-2 flex justify-center gap-2">
                <button
                  type="button"
                  onClick={handleRelightCandles}
                  className="flex items-center gap-1.5 rounded-xl border border-[#C5A477] bg-[#FFF9F0] px-3.5 py-1.5 text-xs font-semibold text-[#493746] hover:bg-[#E8D5BB]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Relight Candles & Wish Again
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* 2. BALLOON POP GAME */}
      {activeTab === 'balloons' && (
        <div className="rounded-3xl border border-[#C5A477]/40 bg-[#FFF9F0] p-6 sm:p-10 shadow-xl space-y-6 animate-soft-enter">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-[#E8D5BB] pb-4">
            <div>
              <h3 className="font-display text-2xl font-bold text-[#493746]">
                Birthday Balloon Pop Game
              </h3>
              <p className="text-xs text-[#76566A]">
                Tap each balloon to pop it and reveal 10 secret birthday notes & wishes from Muharib.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-[#73785B]">
                Popped: {poppedBalloonIds.length} / {BALLOON_MESSAGES_10.length}
              </span>
              <button
                type="button"
                onClick={handleResetBalloons}
                className="flex items-center gap-1 rounded-xl border border-[#E8D5BB] bg-[#F8F1E7] px-2.5 py-1 text-xs text-[#76566A] hover:bg-[#E8D5BB]"
              >
                <RotateCcw className="h-3 w-3" />
                Reset
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {BALLOON_MESSAGES_10.map((b) => {
              const isPopped = poppedBalloonIds.includes(b.id);
              return (
                <div
                  key={b.id}
                  onClick={() => handlePopBalloon(b.id)}
                  className={`relative min-h-[160px] rounded-2xl border p-4 flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-300 shadow-sm ${
                    isPopped
                      ? 'border-[#C5A477]/40 bg-[#F8F1E7] shadow-inner'
                      : 'border-[#E8D5BB] bg-gradient-to-b from-[#FFF9F0] to-[#E8D5BB]/40 hover:scale-105 hover:shadow-md'
                  }`}
                >
                  {!isPopped ? (
                    <div className="space-y-2 select-none animate-float-gentle">
                      <div className="text-4xl">🎈</div>
                      <span className="text-xs font-semibold text-[#493746] block">
                        #{b.id} Pop Me!
                      </span>
                    </div>
                  ) : (
                    <div className="space-y-1.5 animate-soft-enter">
                      <span className="text-xs font-bold text-[#C5A477]">#{b.id} Revealed</span>
                      <p className="font-lora text-[11px] leading-snug text-[#29212A] italic">
                        {b.message}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 3. LOVE QUIZ & WOULD YOU RATHER */}
      {activeTab === 'quiz' && (
        <div className="rounded-3xl border border-[#C5A477]/40 bg-[#FFF9F0] p-6 sm:p-10 shadow-xl space-y-10 animate-soft-enter">
          <div className="border-b border-[#E8D5BB] pb-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#73785B]">
              Department of Banter & Chemistry
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#493746]">
              Extremely Important Ushmi Examination
            </h3>
            <p className="text-xs text-[#76566A] mt-1">
              Part 1: 6 Multiple Choice Questions · Part 2: 6 Would You Rather Scenarios
            </p>
          </div>

          {/* Part 1: Multiple Choice */}
          <div className="space-y-6">
            <h4 className="font-display text-lg font-bold text-[#76566A] flex items-center gap-2">
              <span className="text-[#C5A477]">Section A:</span> Theory of Ushmi (6 Questions)
            </h4>

            <div className="space-y-4">
              {LOVE_QUIZ_EXAM.map((q) => {
                const selected = quizAnswers[q.id];
                const isAnswered = typeof selected === 'number';

                return (
                  <div key={q.id} className="rounded-2xl border border-[#E8D5BB] bg-[#F8F1E7]/70 p-4 sm:p-5 space-y-3">
                    <div className="font-semibold text-sm text-[#493746]">
                      {q.id}. {q.question}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {q.options.map((opt, optIdx) => {
                        const isChosen = selected === optIdx;
                        const isCorrect = optIdx === q.correctIndex;

                        return (
                          <button
                            key={optIdx}
                            type="button"
                            onClick={() => handleSelectQuizAnswer(q.id, optIdx)}
                            className={`rounded-xl border p-2.5 text-left text-xs font-medium transition-all ${
                              isChosen
                                ? 'border-[#C5A477] bg-[#493746] text-[#FFF9F0]'
                                : 'border-[#E8D5BB] bg-[#FFF9F0] text-[#76566A] hover:bg-[#E8D5BB]/50'
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>

                    {isAnswered && (
                      <div className="text-[11px] text-[#73785B] bg-[#FFF9F0] rounded-xl p-2.5 border border-[#C5A477]/30 italic">
                        {q.explanation}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Part 2: Would You Rather */}
          <div className="space-y-6 border-t border-[#E8D5BB] pt-6">
            <h4 className="font-display text-lg font-bold text-[#76566A] flex items-center gap-2">
              <span className="text-[#C5A477]">Section B:</span> Would You Rather (6 Scenarios)
            </h4>

            <div className="space-y-4">
              {WOULD_YOU_RATHER_6.map((wyr) => {
                const pick = wyrSelections[wyr.id];

                return (
                  <div key={wyr.id} className="rounded-2xl border border-[#E8D5BB] bg-[#F8F1E7]/70 p-4 sm:p-5 space-y-3">
                    <div className="font-semibold text-sm text-[#493746]">
                      Scenario {wyr.id}: {wyr.prompt}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => handleSelectWyr(wyr.id, 'A')}
                        className={`rounded-xl border p-3 text-left text-xs font-medium transition-all ${
                          pick === 'A'
                            ? 'border-[#C5A477] bg-[#493746] text-[#FFF9F0]'
                            : 'border-[#E8D5BB] bg-[#FFF9F0] text-[#76566A] hover:bg-[#E8D5BB]/50'
                        }`}
                      >
                        Option A: {wyr.optionA}
                      </button>

                      <button
                        type="button"
                        onClick={() => handleSelectWyr(wyr.id, 'B')}
                        className={`rounded-xl border p-3 text-left text-xs font-medium transition-all ${
                          pick === 'B'
                            ? 'border-[#C5A477] bg-[#493746] text-[#FFF9F0]'
                            : 'border-[#E8D5BB] bg-[#FFF9F0] text-[#76566A] hover:bg-[#E8D5BB]/50'
                        }`}
                      >
                        Option B: {wyr.optionB}
                      </button>
                    </div>

                    {pick && (
                      <div className="text-[11px] text-[#805C68] bg-[#FFF9F0] rounded-xl p-2.5 border border-[#C5A477]/30 italic">
                        Muharib's reaction: {pick === 'A' ? wyr.muharibReactionA : wyr.muharibReactionB}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Evaluate & Score Button */}
          <div className="text-center pt-4">
            {!showResults ? (
              <button
                type="button"
                onClick={handleEvaluateQuiz}
                className="rounded-2xl bg-[#493746] px-8 py-3 text-sm font-bold text-[#FFF9F0] shadow-lg hover:bg-[#76566A] transition-all hover:scale-105 active:scale-95"
              >
                Submit Examination & View Diploma
              </button>
            ) : (
              <div className="rounded-3xl border-2 border-[#C5A477] bg-[#F8F1E7] p-6 max-w-lg mx-auto space-y-3 animate-soft-enter">
                <div className="flex justify-center text-[#C5A477]">
                  <Award className="h-10 w-10" />
                </div>
                <h4 className="font-display text-xl font-bold text-[#493746]">
                  Official Certification of Distinction
                </h4>
                <p className="text-xs font-semibold text-[#73785B]">
                  Quiz Score: {quizScore} / {LOVE_QUIZ_EXAM.length} Correct · 100% Chaos Verified
                </p>
                <p className="font-lora text-xs text-[#29212A] italic">
                  By decree of Muharib Ibrahim, Ushmi has officially passed the Extremely Important Examination with the highest honours in Cuteness, Stubbornness, and Coke Zero Appreciation.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export const BirthdayCakeView: React.FC<BirthdayGamesProps> = (props) => (
  <BirthdayGamesAndActivities initialActivity="cake" {...props} />
);

export const BalloonPopGameView: React.FC<BirthdayGamesProps> = (props) => (
  <BirthdayGamesAndActivities initialActivity="balloons" {...props} />
);

export const LoveQuizExaminationView: React.FC<BirthdayGamesProps> = (props) => (
  <BirthdayGamesAndActivities initialActivity="quiz" {...props} />
);
