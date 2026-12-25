import React from 'react';
import { Sparkles, Flower2, Heart, Cake, BookOpen, Gift, Compass, Feather, Music, Star, Scroll } from 'lucide-react';

interface BirthdayUniverseHubProps {
  onNavigatePage?: (pageId: number) => void;
  onNavigate?: (pageId: number) => void;
  page?: any;
  onPlayTone?: (kind: 'click' | 'chime' | 'success' | 'alert') => void;
  onTriggerConfetti?: () => void;
}

export const BirthdayUniverseHub: React.FC<BirthdayUniverseHubProps> = ({
  onNavigatePage,
  onNavigate,
  onPlayTone,
  onTriggerConfetti,
}) => {
  const navigate = onNavigate || onNavigatePage || (() => {});
  const hubCards = [
    {
      pageId: 95,
      title: 'Mega Birthday Wish',
      subtitle: 'Short, Medium & Mega-Long Letter by Muharib',
      icon: '💌',
      tag: 'Tribute',
      color: 'from-[#FFF9F0] to-[#E8D5BB]/50',
    },
    {
      pageId: 96,
      title: 'Garden of 60+ Languages',
      subtitle: '64 Blooming Flowers with "I Love You" in Native Script',
      icon: '🌸',
      tag: '64 Languages',
      color: 'from-[#FFF9F0] to-[#E8D5BB]/60',
    },
    {
      pageId: 97,
      title: '100 Little Reasons',
      subtitle: '100 Flip Cards celebrating everything about Ushmi',
      icon: '❀',
      tag: '100 Cards',
      color: 'from-[#FFF9F0] to-[#F8F1E7]',
    },
    {
      pageId: 98,
      title: 'Birthday Cake Ceremony',
      subtitle: 'Make a silent wish & blow out the flickering candles',
      icon: '🎂',
      tag: 'Interactive',
      color: 'from-[#FFF9F0] to-[#E8D5BB]/50',
    },
    {
      pageId: 99,
      title: 'Balloon Pop Game',
      subtitle: '10 Balloons hiding 10 secret birthday notes',
      icon: '🎈',
      tag: 'Mini-Game',
      color: 'from-[#FFF9F0] to-[#F8F1E7]',
    },
    {
      pageId: 100,
      title: 'Ushmi Examination & Quiz',
      subtitle: '6 Theory Questions + 6 Would You Rather Scenarios',
      icon: '🎓',
      tag: 'Love Quiz',
      color: 'from-[#FFF9F0] to-[#E8D5BB]/50',
    },
    {
      pageId: 101,
      title: '4 Poems for Ushmi',
      subtitle: 'Original verse celebrating her grace, laughter & birthday',
      icon: '✒️',
      tag: 'Poetry',
      color: 'from-[#FFF9F0] to-[#F8F1E7]',
    },
    {
      pageId: 102,
      title: 'Wishes Around the World',
      subtitle: 'Happy Birthday across 15 world languages with native script',
      icon: '🌍',
      tag: '15 Languages',
      color: 'from-[#FFF9F0] to-[#E8D5BB]/50',
    },
    {
      pageId: 103,
      title: 'Birthday Playlist Lounge',
      subtitle: 'Chase Atlantic, cozy chai, and late-night drive vibes',
      icon: '🎧',
      tag: 'Music Lounge',
      color: 'from-[#FFF9F0] to-[#F8F1E7]',
    },
    {
      pageId: 104,
      title: 'Wax-Sealed Secret Envelope',
      subtitle: 'Break the antique gold seal to reveal the private note',
      icon: '✉️',
      tag: 'Wax Seal',
      color: 'from-[#FFF9F0] to-[#E8D5BB]/60',
    },
    {
      pageId: 105,
      title: 'Gratitude Wall',
      subtitle: '12 honest thank yous for being my favourite person',
      icon: '🌿',
      tag: '12 Cards',
      color: 'from-[#FFF9F0] to-[#F8F1E7]',
    },
    {
      pageId: 106,
      title: 'Future Dreams Garden',
      subtitle: '12 tomorrow scenes waiting for us in the years ahead',
      icon: '✨',
      tag: 'Tomorrow',
      color: 'from-[#FFF9F0] to-[#E8D5BB]/50',
    },
    {
      pageId: 107,
      title: 'Little Things About Ushmi',
      subtitle: 'Observations, tea vs coffee, glasses, and sleepy habits',
      icon: '☕',
      tag: 'Quirks & Lore',
      color: 'from-[#FFF9F0] to-[#F8F1E7]',
    },
    {
      pageId: 108,
      title: 'Birthday Fortune Generator',
      subtitle: 'Draw 10 sweet prophetic fortunes for your coming year',
      icon: '🔮',
      tag: 'Fortunes',
      color: 'from-[#FFF9F0] to-[#E8D5BB]/50',
    },
    {
      pageId: 109,
      title: 'Birthday Compliments',
      subtitle: 'Dispense 10 verified, unadulterated sweet compliments',
      icon: '👑',
      tag: 'Appreciation',
      color: 'from-[#FFF9F0] to-[#F8F1E7]',
    },
    {
      pageId: 110,
      title: 'Appreciation Garden',
      subtitle: '10 symbolic flowers paired with heartfelt wishes',
      icon: '🌺',
      tag: '10 Flowers',
      color: 'from-[#FFF9F0] to-[#E8D5BB]/50',
    },
    {
      pageId: 111,
      title: 'Letter for a Difficult Day',
      subtitle: 'A gentle shelter for when the outside world gets loud',
      icon: '🌧️',
      tag: 'Sanctuary',
      color: 'from-[#FFF9F0] to-[#F8F1E7]',
    },
    {
      pageId: 112,
      title: 'Little Notes Jar',
      subtitle: '8 mood notes (Overthinking at 2 AM, Hungry, Sleepy...)',
      icon: '🍯',
      tag: 'Mood Notes',
      color: 'from-[#FFF9F0] to-[#E8D5BB]/50',
    },
    {
      pageId: 113,
      title: 'Starry Sky Wishes',
      subtitle: 'Tap 8 stars in the night sky to illuminate wishes',
      icon: '⭐',
      tag: 'Night Sky',
      color: 'from-[#FFF9F0] to-[#F8F1E7]',
    },
    {
      pageId: 114,
      title: 'Birthday Bucket List',
      subtitle: '26 checkable activities saved in your browser',
      icon: '📝',
      tag: '26 Items',
      color: 'from-[#FFF9F0] to-[#E8D5BB]/50',
    },
    {
      pageId: 115,
      title: 'Memory Lane',
      subtitle: '6 milestone chapters tracing 2021 to 2027',
      icon: '📖',
      tag: 'Timeline',
      color: 'from-[#FFF9F0] to-[#F8F1E7]',
    },
    {
      pageId: 116,
      title: 'Letters Through Seasons',
      subtitle: 'Spring blossoms, Summer Coke Zero, Autumn rain, Winter warmth',
      icon: '🍃',
      tag: '4 Seasons',
      color: 'from-[#FFF9F0] to-[#F8F1E7]',
    },
    {
      pageId: 117,
      title: 'Message in a Bottle & Butterflies',
      subtitle: 'A corked bottle washed ashore with 6 butterfly wishes',
      icon: '🍾',
      tag: 'Keepsake',
      color: 'from-[#FFF9F0] to-[#E8D5BB]/50',
    },
    {
      pageId: 118,
      title: 'Birthday Keepsake Journal',
      subtitle: 'Your personal reflection book saved locally in browser',
      icon: '✍️',
      tag: 'Journal',
      color: 'from-[#FFF9F0] to-[#F8F1E7]',
    },
    {
      pageId: 119,
      title: 'Hidden Garden Door',
      subtitle: 'Knock 3 times to unlock the secret passage',
      icon: '🚪',
      tag: 'Secret Door',
      color: 'from-[#FFF9F0] to-[#E8D5BB]/50',
    },
    {
      pageId: 120,
      title: 'Fireworks Finale',
      subtitle: 'A grand celebration sky shower for sixteen January',
      icon: '🎆',
      tag: 'Fireworks',
      color: 'from-[#FFF9F0] to-[#F8F1E7]',
    },
    {
      pageId: 121,
      title: 'Final Surprise Gift Box',
      subtitle: 'The ribbon unravels to reveal the climax birthday decree',
      icon: '🎁',
      tag: 'Grand Finale',
      color: 'from-[#FFF9F0] to-[#E8D5BB]/60',
    },
  ];

  return (
    <div className="space-y-10 max-w-6xl mx-auto">
      {/* Master Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl border-2 border-[#C5A477] bg-gradient-to-br from-[#FFF9F0] via-[#FAF5EE] to-[#E8D5BB]/70 p-6 sm:p-12 shadow-2xl">
        <div className="relative z-10 space-y-4 max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#E8D5BB]/60 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-[#73785B]">
            <Flower2 className="h-3.5 w-3.5 text-[#C5A477]" />
            Birthday Website Content Pack · Complete Edition
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-[#493746] tracking-tight leading-tight">
            A Birthday Universe for Ushmi
          </h1>

          <p className="font-lora text-base sm:text-lg text-[#29212A] italic leading-relaxed">
            "Some people deserve more than a birthday wish. They deserve an entire little universe."
          </p>

          <p className="text-xs sm:text-sm text-[#76566A]">
            Designed by Muhammad Ibrahim (Muharib) for Ushmi on 16 January 2027. Featuring a 64-language blooming flower garden, 100 numbered reasons, birthday cake, balloons, games, poetry, playlists, and keepsakes.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => {
                onPlayTone?.('chime');
                navigate(95);
              }}
              className="flex items-center gap-2 rounded-2xl bg-[#493746] px-5 py-2.5 text-xs font-bold text-[#FFF9F0] shadow-md hover:bg-[#76566A] transition-all hover:scale-105 active:scale-95"
            >
              <span>💌</span>
              Start with Mega Wish
            </button>
            <button
              type="button"
              onClick={() => {
                onPlayTone?.('chime');
                navigate(96);
              }}
              className="flex items-center gap-2 rounded-2xl border border-[#C5A477] bg-[#FFF9F0] px-4 py-2.5 text-xs font-bold text-[#493746] hover:bg-[#E8D5BB]/60 transition-all"
            >
              <span>🌸</span>
              Enter 64-Language Garden
            </button>
            <button
              type="button"
              onClick={() => {
                onPlayTone?.('success');
                onTriggerConfetti?.();
              }}
              className="flex items-center gap-1.5 rounded-2xl border border-[#C5A477]/50 bg-[#F8F1E7] px-3.5 py-2.5 text-xs font-semibold text-[#805C68] hover:bg-[#E8D5BB]"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Celebrate!
            </button>
          </div>
        </div>
      </div>

      {/* Grid of All Birthday Universe Views */}
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-[#E8D5BB] pb-2">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-[#493746]">
            Birthday Universe Directory ({hubCards.length} Attractions)
          </h2>
          <span className="text-xs text-[#76566A]">Pages 95 to 121</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {hubCards.map((card) => (
            <div
              key={card.pageId}
              onClick={() => {
                onPlayTone?.('click');
                navigate(card.pageId);
              }}
              className={`rounded-2xl border border-[#C5A477]/40 bg-gradient-to-br ${card.color} p-4 flex flex-col justify-between cursor-pointer transition-all duration-300 hover:scale-[1.03] hover:shadow-md select-none group`}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-2xl">{card.icon}</span>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-[#73785B] bg-[#FFF9F0]/80 px-2 py-0.5 rounded-full border border-[#E8D5BB]/50">
                    {card.tag}
                  </span>
                </div>
                <h3 className="font-display text-sm font-bold text-[#493746] group-hover:text-[#805C68] transition-colors leading-snug">
                  {card.title}
                </h3>
                <p className="text-[11px] text-[#76566A] line-clamp-2">
                  {card.subtitle}
                </p>
              </div>

              <div className="pt-3 mt-2 border-t border-[#E8D5BB]/50 flex items-center justify-between text-[10px] text-[#805C68]">
                <span className="font-semibold tabular-nums">Page {card.pageId}</span>
                <span className="group-hover:translate-x-1 transition-transform">Explore →</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
