import React, { useState } from 'react';
import { Copy, Check, Sparkles, HeartHandshake, Scroll, Flower2 } from 'lucide-react';
import {
  BIRTHDAY_WISH_SHORT,
  BIRTHDAY_WISH_MEDIUM,
  BIRTHDAY_WISH_MEGA,
} from '../../data/birthdayPack';

interface MegaBirthdayWishViewProps {
  page?: any;
  onNavigate?: (pageId: number) => void;
  onPlayTone?: (kind: 'click' | 'chime' | 'success' | 'alert') => void;
  onTriggerConfetti?: () => void;
}

export const MegaBirthdayWishView: React.FC<MegaBirthdayWishViewProps> = ({
  onPlayTone,
  onTriggerConfetti,
}) => {
  const [activeTab, setActiveTab] = useState<'mega' | 'short' | 'medium'>('mega');
  const [copied, setCopied] = useState(false);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    onPlayTone?.('chime');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCelebration = () => {
    onPlayTone?.('success');
    onTriggerConfetti?.();
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-3xl border border-[#C5A477]/40 bg-gradient-to-br from-[#FFF9F0] via-[#F8F1E7] to-[#E8D5BB]/60 p-6 sm:p-10 shadow-xl">
        <div className="absolute top-0 right-0 -mr-10 -mt-10 w-44 h-44 rounded-full bg-[#E8D5BB]/40 blur-2xl pointer-events-none" />
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-[#C5A477]/30 pb-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-[#73785B]">
              <span>❀</span>
              <span>16 January 2027 · Special Edition</span>
            </div>
            <h1 className="mt-2 font-display text-2xl sm:text-4xl font-bold text-[#493746]">
              Mega Birthday Wish
            </h1>
            <p className="mt-1 text-sm text-[#76566A] font-lora italic">
              "Some people deserve more than a birthday wish. They deserve an entire little universe."
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCelebration}
              className="flex items-center gap-1.5 rounded-2xl border border-[#C5A477] bg-[#493746] px-4 py-2.5 text-xs font-medium text-[#FFF9F0] shadow-md hover:bg-[#76566A] transition-all hover:scale-105 active:scale-95"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#C5A477]" />
              Birthday Fireworks
            </button>
          </div>
        </div>

        {/* 3 Versions Navigation Tabs */}
        <div className="mt-6 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              setActiveTab('mega');
              onPlayTone?.('click');
            }}
            className={`flex items-center gap-2 rounded-2xl px-4 py-2 text-xs font-semibold transition-all ${
              activeTab === 'mega'
                ? 'bg-[#493746] text-[#FFF9F0] shadow-md'
                : 'bg-[#FFF9F0] text-[#76566A] hover:bg-[#E8D5BB]/50 border border-[#E8D5BB]'
            }`}
          >
            <Scroll className="h-3.5 w-3.5 text-[#C5A477]" />
            Mega-Long Letter (Full Tribute)
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveTab('short');
              onPlayTone?.('click');
            }}
            className={`flex items-center gap-2 rounded-2xl px-4 py-2 text-xs font-semibold transition-all ${
              activeTab === 'short'
                ? 'bg-[#493746] text-[#FFF9F0] shadow-md'
                : 'bg-[#FFF9F0] text-[#76566A] hover:bg-[#E8D5BB]/50 border border-[#E8D5BB]'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5 text-[#C5A477]" />
            Short Version (Verbatim)
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveTab('medium');
              onPlayTone?.('click');
            }}
            className={`flex items-center gap-2 rounded-2xl px-4 py-2 text-xs font-semibold transition-all ${
              activeTab === 'medium'
                ? 'bg-[#493746] text-[#FFF9F0] shadow-md'
                : 'bg-[#FFF9F0] text-[#76566A] hover:bg-[#E8D5BB]/50 border border-[#E8D5BB]'
            }`}
          >
            <HeartHandshake className="h-3.5 w-3.5 text-[#C5A477]" />
            Medium Version (5-Year Reflection)
          </button>
        </div>
      </div>

      {/* Content Rendering Based on Active Tab */}
      {activeTab === 'short' && (
        <div className="relative rounded-3xl border border-[#C5A477]/40 bg-[#FFF9F0] p-6 sm:p-10 shadow-lg space-y-6">
          <div className="flex items-center justify-between border-b border-[#E8D5BB] pb-4">
            <span className="text-xs uppercase tracking-wider font-semibold text-[#73785B]">
              Verbatim Birthday Message · Short Form
            </span>
            <button
              type="button"
              onClick={() => handleCopy(BIRTHDAY_WISH_SHORT)}
              className="flex items-center gap-1.5 rounded-xl border border-[#C5A477]/40 bg-[#F8F1E7] px-3 py-1.5 text-xs text-[#493746] hover:bg-[#E8D5BB] transition-colors"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? 'Copied' : 'Copy Text'}
            </button>
          </div>

          <div className="font-lora text-base sm:text-lg leading-relaxed text-[#29212A] bg-[#F8F1E7]/70 rounded-2xl p-6 sm:p-8 border border-[#E8D5BB]/60 shadow-inner">
            <p className="whitespace-pre-line">{BIRTHDAY_WISH_SHORT}</p>
          </div>

          <div className="flex justify-end pt-2">
            <span className="font-caveat text-xl text-[#76566A]">
              — with endless affection & birthday chaos, Muharib
            </span>
          </div>
        </div>
      )}

      {activeTab === 'medium' && (
        <div className="relative rounded-3xl border border-[#C5A477]/40 bg-[#FFF9F0] p-6 sm:p-10 shadow-lg space-y-6">
          <div className="flex items-center justify-between border-b border-[#E8D5BB] pb-4">
            <span className="text-xs uppercase tracking-wider font-semibold text-[#73785B]">
              Medium Birthday Wish · Five Years of Growing Up
            </span>
            <button
              type="button"
              onClick={() => handleCopy(BIRTHDAY_WISH_MEDIUM.join('\n\n'))}
              className="flex items-center gap-1.5 rounded-xl border border-[#C5A477]/40 bg-[#F8F1E7] px-3 py-1.5 text-xs text-[#493746] hover:bg-[#E8D5BB] transition-colors"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? 'Copied' : 'Copy Text'}
            </button>
          </div>

          <div className="font-lora text-base sm:text-lg leading-relaxed text-[#29212A] space-y-4">
            {BIRTHDAY_WISH_MEDIUM.map((p, idx) => (
              <p key={idx} className="bg-[#F8F1E7]/50 rounded-2xl p-4 sm:p-5 border border-[#E8D5BB]/40">
                {p}
              </p>
            ))}
          </div>

          <div className="flex justify-end pt-2">
            <span className="font-caveat text-xl text-[#76566A]">
              — Your Muharib (gudboi)
            </span>
          </div>
        </div>
      )}

      {activeTab === 'mega' && (
        <div className="relative rounded-3xl border-2 border-[#C5A477]/50 bg-gradient-to-b from-[#FFF9F0] via-[#FAF5EE] to-[#F8F1E7] p-6 sm:p-12 shadow-2xl space-y-10">
          <div className="text-center space-y-3 border-b-2 border-[#C5A477]/30 pb-8">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#E8D5BB]/60 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-[#73785B]">
              <Flower2 className="h-3.5 w-3.5 text-[#C5A477]" />
              {BIRTHDAY_WISH_MEGA.eyebrow}
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-[#493746] tracking-tight leading-snug">
              {BIRTHDAY_WISH_MEGA.title}
            </h2>
            <p className="font-caveat text-xl sm:text-2xl text-[#76566A]">
              Written for the one and only Ushmi on her birthday
            </p>
          </div>

          {/* Sections */}
          <div className="space-y-8 font-lora text-base sm:text-lg leading-relaxed text-[#29212A]">
            {BIRTHDAY_WISH_MEGA.sections.map((section, sIdx) => (
              <div
                key={sIdx}
                className="rounded-2xl border border-[#E8D5BB] bg-[#FFF9F0]/90 p-6 sm:p-8 shadow-sm transition-all hover:border-[#C5A477]/70"
              >
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#76566A] border-b border-[#E8D5BB]/60 pb-3 mb-4 flex items-center gap-2">
                  <span className="text-[#C5A477]">✦</span>
                  {section.heading}
                </h3>
                <div className="space-y-4">
                  {section.paragraphs.map((p, pIdx) => (
                    <p key={pIdx}>{p}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Footer note */}
          <div className="border-t-2 border-[#C5A477]/30 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-xs text-[#73785B] font-medium">
              Permanent Archive Entry · Page 95 / Birthday Universe
            </div>
            <button
              type="button"
              onClick={handleCelebration}
              className="flex items-center gap-2 rounded-2xl bg-[#493746] px-5 py-2.5 text-xs font-semibold text-[#FFF9F0] shadow-md hover:bg-[#76566A] transition-all hover:scale-105 active:scale-95"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#C5A477]" />
              Celebrate Again
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
