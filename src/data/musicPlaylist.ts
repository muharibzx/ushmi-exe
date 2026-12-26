export interface SongTrack {
  id: string;
  title: string;
  artist: string;
  channelHandle: string;
  videoId: string;
  durationHint?: string;
  tagline?: string;
}

/**
 * Official LNGSHOT (@lngshot4sho) soft & romantic background music playlist.
 * Exact order required:
 * 1. FaceTime
 * 2. Never Let Go
 * 3. Moonwalkin'
 * 4. Masterpiece
 * 5. Next 2 U
 * 6. My Side
 * 7. Vanilla Days
 */
export const LNGSHOT_PLAYLIST: SongTrack[] = [
  {
    id: 'facetime',
    title: 'FaceTime',
    artist: 'LNGSHOT',
    channelHandle: '@lngshot4sho',
    videoId: 'V5tRwughjgU',
    tagline: 'Soft R&B vibes · Late night FaceTime calls',
  },
  {
    id: 'never-let-go',
    title: 'Never Let Go',
    artist: 'LNGSHOT',
    channelHandle: '@lngshot4sho',
    videoId: 'UvdsWrRTt-M',
    tagline: 'Sweet devotion · Holding hands forever',
  },
  {
    id: 'moonwalkin',
    title: "Moonwalkin'",
    artist: 'LNGSHOT',
    channelHandle: '@lngshot4sho',
    videoId: 'xdAbB3sCQH0',
    tagline: 'Smooth groove · Dancing under the stars',
  },
  {
    id: 'masterpiece',
    title: 'Masterpiece',
    artist: 'LNGSHOT',
    channelHandle: '@lngshot4sho',
    videoId: 'Cu6JU-kNmOU',
    tagline: 'Unconditional praise · You are art',
  },
  {
    id: 'next-2-u',
    title: 'Next 2 U',
    artist: 'LNGSHOT',
    channelHandle: '@lngshot4sho',
    videoId: 'UiWzYvtDGqU',
    tagline: 'Close comfort · Right beside you',
  },
  {
    id: 'my-side',
    title: 'My Side',
    artist: 'LNGSHOT',
    channelHandle: '@lngshot4sho',
    videoId: 'Z7hPWfi5o2U',
    tagline: 'Home & loyalty · By each other’s side',
  },
  {
    id: 'vanilla-days',
    title: 'Vanilla Days',
    artist: 'LNGSHOT',
    channelHandle: '@lngshot4sho',
    videoId: 'was7cPFLhuQ',
    tagline: 'Sweet nostalgia · Peaceful vanilla afternoons',
  },
];

export const BILLIE_EILISH_PLAYLIST: SongTrack[] = [
  { id: 'ocean-eyes', title: 'Ocean Eyes', artist: 'Billie Eilish', channelHandle: '@BillieEilish', videoId: 'viimfQi_pUw', tagline: 'Gentle harmonies · Falling into your eyes' },
  { id: 'i-love-you', title: 'i love you', artist: 'Billie Eilish', channelHandle: '@BillieEilish', videoId: 'WiinVuzh4DA', tagline: 'Soft confession · Delicate acoustic emotions' },
  { id: 'birds-of-a-feather', title: 'BIRDS OF A FEATHER', artist: 'Billie Eilish', channelHandle: '@BillieEilish', videoId: 'V9PVRfjEBTI', tagline: 'Forever love · Flying together till the day that I die' },
  { id: 'wildflower', title: 'WILDFLOWER', artist: 'Billie Eilish', channelHandle: '@BillieEilish', videoId: 'l08Zw-RY__Q', tagline: 'Tender reflections · Soft vulnerability' },
  { id: 'what-was-i-made-for', title: 'What Was I Made For?', artist: 'Billie Eilish', channelHandle: '@BillieEilish', videoId: 'cW8VLC9nnTo', tagline: 'Quiet introspection · Finding warmth in feelings' },
];

export const BARE_MINIMUM_TRACK: SongTrack = {
  id: 'bazovyy-minimum',
  title: 'Базовый минимум (Bare Minimum)',
  artist: 'Sabi & Mia Boyka',
  channelHandle: '@miaboyka',
  videoId: 'ujA0Hlg5-_g',
  tagline: 'Russian soft pop · Knowing your worth & soft boundaries',
};

export const BACKGROUND_MUSIC_PLAYLIST: SongTrack[] = [
  ...LNGSHOT_PLAYLIST,
  ...BILLIE_EILISH_PLAYLIST,
  BARE_MINIMUM_TRACK,
];
