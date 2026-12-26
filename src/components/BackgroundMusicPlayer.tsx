import React, { useEffect, useRef, useState } from 'react';
import {
  Music,
  Play,
  Pause,
  SkipForward,
  Volume2,
  VolumeX,
  Volume1,
  ChevronUp,
  ChevronDown,
  ListMusic,
  Disc3,
} from 'lucide-react';
import { BACKGROUND_MUSIC_PLAYLIST, SongTrack } from '../data/musicPlaylist';

declare global {
  interface Window {
    YT: any;
    onYouTubeIframeAPIReady: () => void;
  }
}

export function BackgroundMusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(25); // Soft/low volume default as requested
  const [isPlayerReady, setIsPlayerReady] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [showTracklist, setShowTracklist] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);

  const playerRef = useRef<any>(null);
  const isReadyRef = useRef(false);
  const isPlayingRef = useRef(false);
  const currentTrackIndexRef = useRef(0);
  const hasStartedRef = useRef(false);
  const hasInteractedRef = useRef(false);
  const volumeRef = useRef(25);
  const isMutedRef = useRef(false);
  const errorTimeoutRef = useRef<any>(null);

  currentTrackIndexRef.current = currentTrackIndex;
  isPlayingRef.current = isPlaying;
  volumeRef.current = volume;
  isMutedRef.current = isMuted;

  const currentTrack: SongTrack = BACKGROUND_MUSIC_PLAYLIST[currentTrackIndex];

  // Helper to load next track (loops back to 0 at the end)
  const handleNextTrack = (autoplay = true) => {
    const nextIndex = (currentTrackIndexRef.current + 1) % BACKGROUND_MUSIC_PLAYLIST.length;
    currentTrackIndexRef.current = nextIndex;
    setCurrentTrackIndex(nextIndex);

    if (playerRef.current && isReadyRef.current) {
      try {
        if (autoplay) {
          playerRef.current.loadVideoById(BACKGROUND_MUSIC_PLAYLIST[nextIndex].videoId);
          setIsPlaying(true);
        } else {
          playerRef.current.cueVideoById(BACKGROUND_MUSIC_PLAYLIST[nextIndex].videoId);
        }
      } catch (err) {
        console.warn('Error loading next track:', err);
      }
    }
  };

  const handleSelectTrack = (index: number) => {
    currentTrackIndexRef.current = index;
    setCurrentTrackIndex(index);
    hasStartedRef.current = true;
    setHasStarted(true);

    if (playerRef.current && isReadyRef.current) {
      try {
        playerRef.current.loadVideoById(BACKGROUND_MUSIC_PLAYLIST[index].videoId);
        setIsPlaying(true);
      } catch (err) {
        console.warn('Error selecting track:', err);
      }
    }
  };

  const togglePlay = () => {
    hasStartedRef.current = true;
    setHasStarted(true);
    hasInteractedRef.current = true;

    if (!playerRef.current || !isReadyRef.current) return;

    try {
      if (isPlaying) {
        playerRef.current.pauseVideo();
        setIsPlaying(false);
      } else {
        if (isMuted) {
          playerRef.current.unMute();
          setIsMuted(false);
        }
        playerRef.current.setVolume(volume);
        playerRef.current.playVideo();
        setIsPlaying(true);
      }
    } catch (err) {
      console.warn('Error toggling play/pause:', err);
    }
  };

  const toggleMute = () => {
    if (!playerRef.current || !isReadyRef.current) return;
    try {
      if (isMuted) {
        playerRef.current.unMute();
        playerRef.current.setVolume(volume);
        setIsMuted(false);
      } else {
        playerRef.current.mute();
        setIsMuted(true);
      }
    } catch (err) {
      console.warn('Error toggling mute:', err);
    }
  };

  const handleVolumeChange = (newVol: number) => {
    setVolume(newVol);
    volumeRef.current = newVol;

    if (!playerRef.current || !isReadyRef.current) return;
    try {
      if (newVol === 0) {
        playerRef.current.mute();
        setIsMuted(true);
      } else {
        if (isMuted) {
          playerRef.current.unMute();
          setIsMuted(false);
        }
        playerRef.current.setVolume(newVol);
      }
    } catch (err) {
      console.warn('Error changing volume:', err);
    }
  };

  // Initialize YouTube IFrame Player API
  useEffect(() => {
    let isCancelled = false;

    const initPlayer = () => {
      if (isCancelled || playerRef.current || !window.YT || !window.YT.Player) return;

      const container = document.getElementById('bg-music-yt-player');
      if (!container) return;

      playerRef.current = new window.YT.Player('bg-music-yt-player', {
        height: '200',
        width: '200',
        videoId: BACKGROUND_MUSIC_PLAYLIST[0].videoId,
        playerVars: {
          autoplay: 0,
          controls: 0,
          disablekb: 1,
          enablejsapi: 1,
          fs: 0,
          iv_load_policy: 3,
          modestbranding: 1,
          playsinline: 1,
          rel: 0,
          origin: typeof window !== 'undefined' ? window.location.origin : undefined,
        },
        events: {
          onReady: (event: any) => {
            if (isCancelled) return;
            isReadyRef.current = true;
            setIsPlayerReady(true);
            try {
              event.target.setVolume(volumeRef.current);
            } catch (e) {
              // Ignore initial volume error
            }

            // If user clicked or tapped anywhere while player was initializing, start playing now
            if (hasInteractedRef.current && !hasStartedRef.current) {
              hasStartedRef.current = true;
              setHasStarted(true);
              try {
                event.target.playVideo();
                setIsPlaying(true);
              } catch (e) {
                console.warn('Autoplay on ready blocked', e);
              }
            }
          },
          onStateChange: (event: any) => {
            if (isCancelled) return;
            // 1 = PLAYING, 2 = PAUSED, 0 = ENDED
            if (event.data === 1) {
              setIsPlaying(true);
              hasStartedRef.current = true;
              setHasStarted(true);
            } else if (event.data === 2) {
              setIsPlaying(false);
            } else if (event.data === 0) {
              // Song ended: auto-advance to next track and loop playlist
              handleNextTrack(true);
            }
          },
          onError: (err: any) => {
            console.warn('YouTube playback error:', err);
            setIsPlaying(false);
            if (errorTimeoutRef.current) {
              clearTimeout(errorTimeoutRef.current);
            }
            errorTimeoutRef.current = setTimeout(() => {
              handleNextTrack(false);
            }, 3000);
          },
        },
      });
    };

    if (window.YT && window.YT.Player) {
      initPlayer();
    } else {
      const existingScript = document.getElementById('yt-iframe-api');
      if (!existingScript) {
        const tag = document.createElement('script');
        tag.id = 'yt-iframe-api';
        tag.src = 'https://www.youtube.com/iframe_api';
        document.head.appendChild(tag);
      }

      const prevHandler = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        if (typeof prevHandler === 'function') {
          prevHandler();
        }
        initPlayer();
      };
    }

    return () => {
      isCancelled = true;
    };
  }, []);

  // Listen for user's first click or tap anywhere to start background music at low volume
  useEffect(() => {
    const handleFirstInteraction = () => {
      hasInteractedRef.current = true;

      if (!hasStartedRef.current && isReadyRef.current && playerRef.current) {
        hasStartedRef.current = true;
        setHasStarted(true);
        try {
          if (isMutedRef.current) {
            playerRef.current.unMute();
            setIsMuted(false);
          }
          playerRef.current.setVolume(volumeRef.current);
          playerRef.current.playVideo();
          setIsPlaying(true);
        } catch (err) {
          console.warn('Could not start playback on user interaction:', err);
        }
      }
    };

    window.addEventListener('click', handleFirstInteraction, { passive: true });
    window.addEventListener('touchstart', handleFirstInteraction, { passive: true });
    window.addEventListener('keydown', handleFirstInteraction, { passive: true });

    return () => {
      window.removeEventListener('click', handleFirstInteraction);
      window.removeEventListener('touchstart', handleFirstInteraction);
      window.removeEventListener('keydown', handleFirstInteraction);
    };
  }, []);

  return (
    <>
      {/* Hidden container for YouTube Iframe - off-screen without display:none to allow background playback */}
      <div
        style={{
          position: 'fixed',
          left: '-9999px',
          top: '-9999px',
          width: '200px',
          height: '200px',
          pointerEvents: 'none',
          opacity: 0.01,
          zIndex: -1,
        }}
        aria-hidden="true"
      >
        <div id="bg-music-yt-player" />
      </div>

      {/* Floating Ethereal Music Player widget */}
      <aside
        aria-label="Background music player"
        className="fixed bottom-16 left-3 sm:bottom-6 sm:left-6 z-40 max-w-[320px] transition-all duration-300"
      >
        <div className="rounded-2xl border border-[#E8D8CB] bg-[#FFFCF8]/95 p-3.5 shadow-lg shadow-[#805C68]/10 backdrop-blur-md text-[#59464B]">
          {/* Main player bar */}
          <div className="flex items-center gap-3">
            {/* Spinning disc / vinyl icon */}
            <button
              type="button"
              onClick={togglePlay}
              className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#C5A77B]/40 bg-[#F5ECE5] text-[#805C68] transition-transform hover:scale-105 active:scale-95 ${
                isPlaying ? 'ring-2 ring-[#C5A77B]/50' : ''
              }`}
              title={isPlaying ? 'Pause music' : 'Play music'}
              aria-label={isPlaying ? 'Pause music' : 'Play music'}
            >
              <Disc3
                className={`h-5 w-5 transition-transform ${
                  isPlaying ? 'animate-[spin_4s_linear_infinite] text-[#805C68]' : 'text-[#805C68]/70'
                }`}
              />
              <span className="sr-only">{isPlaying ? 'Pause' : 'Play'}</span>
            </button>

            {/* Song title and artist */}
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5">
                <span className="text-[10px] font-semibold tracking-wider uppercase text-[#C5A77B]">
                  {currentTrack.artist} · {currentTrackIndex + 1}/{BACKGROUND_MUSIC_PLAYLIST.length}
                </span>
                {isPlaying && (
                  <span className="flex items-center gap-0.5">
                    <span className="h-2 w-0.5 animate-[pulse_0.6s_ease-in-out_infinite] rounded-full bg-[#805C68]" />
                    <span className="h-3 w-0.5 animate-[pulse_0.8s_ease-in-out_infinite] rounded-full bg-[#C5A77B]" />
                    <span className="h-1.5 w-0.5 animate-[pulse_0.5s_ease-in-out_infinite] rounded-full bg-[#805C68]" />
                  </span>
                )}
              </div>
              <div
                className="truncate font-heading text-sm font-semibold text-[#59464B]"
                title={`${currentTrack.title} by ${currentTrack.artist}`}
              >
                {currentTrack.title}
              </div>
              {!hasStarted && (
                <p className="text-[10px] italic text-[#805C68]/75">
                  Tap anywhere to play softly
                </p>
              )}
            </div>

            {/* Quick action buttons */}
            <div className="flex items-center gap-1">
              {/* Play / Pause button */}
              <button
                type="button"
                onClick={togglePlay}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-[#805C68] text-white shadow-xs transition-colors hover:bg-[#6c4c56] active:scale-95"
                title={isPlaying ? 'Pause' : 'Play'}
                aria-label={isPlaying ? 'Pause' : 'Play'}
              >
                {isPlaying ? <Pause className="h-4 w-4 fill-current" /> : <Play className="h-4 w-4 fill-current ml-0.5" />}
              </button>

              {/* Next track button */}
              <button
                type="button"
                onClick={() => handleNextTrack(true)}
                className="flex h-8 w-8 items-center justify-center rounded-full text-[#805C68] hover:bg-[#F5ECE5] active:scale-95 transition-colors"
                title="Next song in playlist"
                aria-label="Next song in playlist"
              >
                <SkipForward className="h-4 w-4" />
              </button>

              {/* Expand / Collapse toggle */}
              <button
                type="button"
                onClick={() => setIsExpanded((prev) => !prev)}
                className="flex h-8 w-8 items-center justify-center rounded-full text-[#805C68] hover:bg-[#F5ECE5] transition-colors"
                title={isExpanded ? 'Collapse player' : 'Expand controls'}
                aria-label={isExpanded ? 'Collapse player' : 'Expand controls'}
              >
                {isExpanded ? <ChevronDown className="h-4 w-4" /> : <ChevronUp className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {/* Expanded panel with volume control & playlist */}
          {isExpanded && (
            <div className="mt-3.5 space-y-3 border-t border-[#E8D8CB]/60 pt-3">
              {/* Volume & Mute control row */}
              <div className="flex items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={toggleMute}
                    className="flex h-6 w-6 items-center justify-center text-[#805C68] hover:text-[#59464B]"
                    title={isMuted ? 'Unmute' : 'Mute'}
                    aria-label={isMuted ? 'Unmute' : 'Mute'}
                  >
                    {isMuted || volume === 0 ? (
                      <VolumeX className="h-4 w-4 text-[#805C68]/60" />
                    ) : volume < 50 ? (
                      <Volume1 className="h-4 w-4" />
                    ) : (
                      <Volume2 className="h-4 w-4" />
                    )}
                  </button>
                  <span className="w-8 text-[11px] font-medium text-[#805C68]">
                    {isMuted ? '0%' : `${volume}%`}
                  </span>
                </div>

                <div className="flex-1">
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={isMuted ? 0 : volume}
                    onChange={(e) => handleVolumeChange(Number(e.target.value))}
                    className="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-[#E8D8CB] accent-[#805C68]"
                    aria-label="Volume slider"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => setShowTracklist((prev) => !prev)}
                  className={`flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-medium transition-colors ${
                    showTracklist
                      ? 'bg-[#805C68] text-white'
                      : 'bg-[#F5ECE5] text-[#805C68] hover:bg-[#E8D8CB]'
                  }`}
                  title="Toggle playlist tracklist"
                  aria-label="Toggle playlist tracklist"
                >
                  <ListMusic className="h-3.5 w-3.5" />
                  <span>Tracks</span>
                </button>
              </div>

              {/* Track tagline */}
              {currentTrack.tagline && (
                <div className="rounded-lg bg-[#F5ECE5]/60 px-2.5 py-1.5 text-[11px] italic text-[#805C68]">
                  ✦ {currentTrack.tagline}
                </div>
              )}

              {/* Track list drawer */}
              {showTracklist && (
                <div className="max-h-44 space-y-1 overflow-y-auto rounded-xl border border-[#E8D8CB]/80 bg-[#FFF]/70 p-1.5 text-xs">
                  {BACKGROUND_MUSIC_PLAYLIST.map((track, idx) => {
                    const isSelected = idx === currentTrackIndex;
                    return (
                      <button
                        key={track.id}
                        type="button"
                        onClick={() => handleSelectTrack(idx)}
                        className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-left transition-colors ${
                          isSelected
                            ? 'bg-[#805C68] font-semibold text-white'
                            : 'text-[#59464B] hover:bg-[#F5ECE5]'
                        }`}
                      >
                        <div className="flex items-center gap-2 truncate">
                          <span
                            className={`text-[10px] ${
                              isSelected ? 'text-[#C5A77B]' : 'text-[#805C68]/60'
                            }`}
                          >
                            {idx + 1}.
                          </span>
                          <span className="truncate">{track.title}</span>
                        </div>
                        {isSelected && isPlaying && (
                          <span className="text-[10px] text-[#C5A77B]">Playing</span>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      </aside>
    </>
  );
}
