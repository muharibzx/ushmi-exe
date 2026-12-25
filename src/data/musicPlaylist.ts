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
