import React, { useState } from 'react';
import { Sparkles, Globe, Music, Feather, ExternalLink } from 'lucide-react';
import {
  POEMS_FOR_USHMI,
  WORLD_WISHES_15,
  BIRTHDAY_PLAYLISTS,
} from '../../data/birthdayPack';

interface PoemsAndWishesViewProps {
  initialTab?: 'poems' | 'world' | 'music';
  page?: any;
  onNavigate?: (pageId: number) => void;
  onPlayTone?: (kind: 'click' | 'chime' | 'success' | 'alert') => void;
  onTriggerConfetti?: () => void;
}

export const PoemsAndWishesView: React.FC<PoemsAndWishesViewProps> = ({
  initialTab = 'poems',
  onPlayTone,
  onTriggerConfetti,
}) => {
  const [activeTab, setActiveTab] = useState<'poems' | 'world' | 'music'>(initialTab);
  const [activePoemIndex, setActivePoemIndex] = useState(0);

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      {/* Header Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-[#C5A477]/30 pb-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-[#73785B]">
            Poetry, World Wishes & Melodies · 16 January
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#493746]">
            Words & Songs for Ushmi
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setActiveTab('poems');
              onPlayTone?.('click');
            }}
            className={`flex items-center gap-2 rounded-2xl px-4 py-2 text-xs font-semibold transition-all ${
              activeTab === 'poems'
                ? 'bg-[#493746] text-[#FFF9F0] shadow-md'
                : 'bg-[#FFF9F0] text-[#76566A] border border-[#E8D5BB] hover:bg-[#E8D5BB]/50'
            }`}
          >
            <Feather className="h-3.5 w-3.5 text-[#C5A477]" />
            4 Poems for Ushmi
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveTab('world');
              onPlayTone?.('click');
            }}
            className={`flex items-center gap-2 rounded-2xl px-4 py-2 text-xs font-semibold transition-all ${
              activeTab === 'world'
                ? 'bg-[#493746] text-[#FFF9F0] shadow-md'
                : 'bg-[#FFF9F0] text-[#76566A] border border-[#E8D5BB] hover:bg-[#E8D5BB]/50'
            }`}
          >
            <Globe className="h-3.5 w-3.5 text-[#C5A477]" />
            Wishes in 15 Languages
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveTab('music');
              onPlayTone?.('click');
            }}
            className={`flex items-center gap-2 rounded-2xl px-4 py-2 text-xs font-semibold transition-all ${
              activeTab === 'music'
                ? 'bg-[#493746] text-[#FFF9F0] shadow-md'
                : 'bg-[#FFF9F0] text-[#76566A] border border-[#E8D5BB] hover:bg-[#E8D5BB]/50'
            }`}
          >
            <Music className="h-3.5 w-3.5 text-[#C5A477]" />
            Birthday Playlist Lounge
          </button>
        </div>
      </div>

      {/* 1. POEMS FOR USHMI */}
      {activeTab === 'poems' && (
        <div className="space-y-6 animate-soft-enter">
          {/* Poem Selector tabs */}
          <div className="flex flex-wrap gap-2">
            {POEMS_FOR_USHMI.map((poem, idx) => (
              <button
                key={poem.id}
                type="button"
                onClick={() => {
                  setActivePoemIndex(idx);
                  onPlayTone?.('click');
                }}
                className={`rounded-2xl px-4 py-2 text-xs font-semibold transition-all ${
                  activePoemIndex === idx
                    ? 'bg-[#C5A477] text-[#FFF9F0] shadow-md'
                    : 'bg-[#FFF9F0] text-[#76566A] border border-[#E8D5BB] hover:bg-[#E8D5BB]/50'
                }`}
              >
                Poem {idx + 1}: {poem.title}
              </button>
            ))}
          </div>

          {/* Active Poem Card */}
          {(() => {
            const p = POEMS_FOR_USHMI[activePoemIndex];
            return (
              <div className="rounded-3xl border-2 border-[#C5A477]/40 bg-gradient-to-b from-[#FFF9F0] via-[#FAF5EE] to-[#F8F1E7] p-8 sm:p-12 shadow-xl space-y-8 text-center max-w-3xl mx-auto">
                <div className="space-y-2 border-b border-[#E8D5BB] pb-6">
                  <span className="text-xs uppercase tracking-widest text-[#73785B] font-semibold">
                    Original Verse for Ushmi · {activePoemIndex + 1} of 4
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#493746]">
                    {p.title}
                  </h3>
                  <p className="font-caveat text-xl text-[#76566A]">{p.subtitle}</p>
                </div>

                <div className="space-y-6 font-lora text-base sm:text-lg leading-relaxed text-[#29212A] max-w-xl mx-auto">
                  {p.stanzas.map((stanza, sIdx) => (
                    <p key={sIdx} className="whitespace-pre-line bg-[#FFF9F0]/80 p-4 rounded-2xl border border-[#E8D5BB]/60 shadow-xs">
                      {stanza}
                    </p>
                  ))}
                </div>

                <div className="pt-4 border-t border-[#E8D5BB] flex items-center justify-between text-xs text-[#76566A]">
                  <span>Dedicated by Muharib</span>
                  <span className="text-[#C5A477]">❀ 16 January ❀</span>
                </div>
              </div>
            );
          })()}
        </div>
      )}

      {/* 2. WISHES IN 15 LANGUAGES */}
      {activeTab === 'world' && (
        <div className="rounded-3xl border border-[#C5A477]/40 bg-[#FFF9F0] p-6 sm:p-10 shadow-xl space-y-6 animate-soft-enter">
          <div className="border-b border-[#E8D5BB] pb-4">
            <h3 className="font-display text-xl sm:text-2xl font-bold text-[#493746]">
              Happy Birthday Wishes Across 15 Major World Languages
            </h3>
            <p className="text-xs text-[#76566A]">
              From South Asia to Europe, East Asia, and the Americas—all wishing Ushmi a golden birthday.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {WORLD_WISHES_15.map((w) => (
              <div
                key={w.id}
                className="rounded-2xl border border-[#E8D5BB] bg-[#F8F1E7]/70 p-4 space-y-2 hover:border-[#C5A477] transition-all hover:shadow-sm"
              >
                <div className="flex items-center justify-between text-[11px] text-[#76566A]">
                  <span className="font-bold text-[#C5A477]">#{w.id} {w.language}</span>
                  <span className="rounded-full bg-[#E8D5BB]/50 px-2 py-0.5 text-[10px] text-[#73785B]">
                    {w.region}
                  </span>
                </div>

                <div className="font-lora text-lg font-bold text-[#493746]" dir="auto">
                  {w.nativeScript}
                </div>

                <div className="text-xs font-medium text-[#805C68]">
                  "{w.transliteration}"
                </div>

                <div className="text-[11px] italic text-[#76566A] pt-1 border-t border-[#E8D5BB]/40">
                  {w.meaning}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 3. BIRTHDAY PLAYLIST LOUNGE */}
      {activeTab === 'music' && (
        <div className="space-y-6 animate-soft-enter">
          <div className="rounded-3xl border border-[#C5A477]/40 bg-[#FFF9F0] p-6 sm:p-8 shadow-xl">
            <h3 className="font-display text-2xl font-bold text-[#493746]">
              Birthday Playlist Lounge
            </h3>
            <p className="text-xs text-[#76566A] mt-1">
              Curated playlists reflecting Ushmi's favourite vibes. (Legal streaming links & tracklists; no autoplay to respect user preference).
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
              {BIRTHDAY_PLAYLISTS.map((pl) => (
                <div
                  key={pl.id}
                  className="rounded-2xl border border-[#E8D5BB] bg-[#F8F1E7]/60 p-5 space-y-4 hover:border-[#C5A477] transition-all"
                >
                  <div className="flex items-start justify-between gap-2 border-b border-[#E8D5BB] pb-3">
                    <div>
                      <h4 className="font-display text-lg font-bold text-[#493746]">
                        {pl.title}
                      </h4>
                      <p className="text-xs text-[#76566A]">{pl.subtitle}</p>
                    </div>
                    <span className="text-xl">🎵</span>
                  </div>

                  <div className="text-xs italic text-[#73785B] bg-[#FFF9F0] p-2.5 rounded-xl border border-[#E8D5BB]/40">
                    Vibe: {pl.vibe}
                  </div>

                  <div className="space-y-2">
                    {pl.songs.map((song, sIdx) => (
                      <div
                        key={sIdx}
                        className="flex items-center justify-between text-xs bg-[#FFF9F0]/80 p-2.5 rounded-xl border border-[#E8D5BB]/30"
                      >
                        <div>
                          <span className="font-semibold text-[#493746]">{song.title}</span>
                          <span className="text-[#76566A]"> · {song.artist}</span>
                        </div>
                        <span className="text-[10px] text-[#805C68] italic">{song.note}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-2">
                    <a
                      href="https://open.spotify.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs text-[#805C68] hover:text-[#493746] font-semibold underline"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Listen on Spotify / Preferred Player
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export const PoemsForUshmiView: React.FC<PoemsAndWishesViewProps> = (props) => (
  <PoemsAndWishesView initialTab="poems" {...props} />
);

export const WishesAroundTheWorldView: React.FC<PoemsAndWishesViewProps> = (props) => (
  <PoemsAndWishesView initialTab="world" {...props} />
);

export const MusicPlaylistsView: React.FC<PoemsAndWishesViewProps> = (props) => (
  <PoemsAndWishesView initialTab="music" {...props} />
);
