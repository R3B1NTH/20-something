export interface AdventDoor {
  day: number;
  dateLabel: string;
  category: string;
  title: string;
  message: string;
  keepsakeNote: string;
  toastPrompt?: string;
}

export interface ChapterEssay {
  id: string;
  period: string;
  title: string;
  paragraphs: string[];
  highlighted?: boolean;
}

export interface MemoryItem {
  id: string;
  title: string;
  subtitle: string;
  dateLabel: string;
  location: string;
  imageUrl?: string;
  imageAlt: string;
  story: string;
  accentTone: 'ruby' | 'emerald' | 'gold';
}

export interface BirthdayWish {
  id: string;
  author: string;
  relation: string;
  message: string;
  createdAt: string;
}

export const HERO_IMAGE_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrBmpIFQ5983zGc8vN2QlWK_fEc9AKgEueXojKUc6RQb2h0cyte49ZJehT16c7RzZ04w-s0ZGeLqFBhbxwc4P7GV0zpE2cdDEMkj3exb8kx14ReKcSBF4Sj9iecD3U-zZ16GKifmcg8ti-yaGxOGw3kU55bsH4-8nwO2NmAmW6XcdB8jvVhHA94WMEYpZVqMnyHO__adV_hnobtVvqUZXnza0m7r6Hv4yYogqH6MVjKcde_VpYIhvT8LroVbcYoTAJsZ';

export const CONSERVATORY_IMAGE_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrB9SKwtY2jkT8I7hJw4eeUkS1vF5SkgxCNXY0tksDDnJoBpXrFQ9KTVMm6ReTVOPesLV3TR8eJWlTV7O7ilGWmKPbYDAk1rw6AJoZjg7FD-CrzUQ0ehKlEkLeo5f6JeukTsOILmv2ydG2u-bI6Dkj0vbTANJ10RsU_SQtepLmGLgAJkfm5eD7vitDIkCmB29LMW_D8TYaYO9lfAHToCY_DYNfVwYOn1yv7x-WdHeOh5cDqJhqoDw_lCWh_vhOdSJTI';

export const MIDNIGHT_TOAST_IMAGE_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrDF9Nh8u8I2iE5jtiJcznK1GHBNLqAcJKIDTCqhdsrPoo5zhEnPphOqTLSQJxdPV-WRiCQhjFMJEQcnQMjc1Qhk_rK_Ge9Bh8EIpUtVgCKawsI5CAQV_0wlmCBsW3Ur0stYxedCAQcOU7NNaeHdR-pUk7g-Tld7N5igzUJ0NL0TtwOvVd3BuUA-9skRNDxkNDu-_Dbk5PvLLZzIauukJj67XY9bgkWrEs5x6MMoxXYJA7lbTUojoiZowPCY_KVkkMaP';

export const ADVENT_DOORS: AdventDoor[] = [
  {
    day: 1,
    dateLabel: '01 December 2026',
    category: 'Opening Note',
    title: 'First Light of December',
    message:
      'December has always belonged to you, Beryl. As the first winter chill settles in, twenty-five days begin—each one holding a quiet reminder of how deeply you are cherished.',
    keepsakeNote: 'Pour something warm tonight and let the countdown begin slowly.',
  },
  {
    day: 2,
    dateLabel: '02 December 2026',
    category: 'Character',
    title: 'Your Unhurried Grace',
    message:
      'There is a rare steadiness in the way you walk into a room—never loud, yet impossible to overlook. People leave conversations with you feeling more heard than when they arrived.',
    keepsakeNote: 'Carry that calm into every ambition waiting for you at twenty-two.',
  },
  {
    day: 3,
    dateLabel: '03 December 2026',
    category: 'Winter Ritual',
    title: 'Midnight Playlists & Tea',
    message:
      'For the late hours when the city goes quiet, the kettle hums, and your favorite records turn an ordinary Tuesday into a sanctuary.',
    keepsakeNote: 'Turn on the soundtrack in the top bar for a gentle winter chime.',
  },
  {
    day: 4,
    dateLabel: '04 December 2026',
    category: 'Memory',
    title: 'Golden Hour Laughter',
    message:
      'Some laughs live permanently in memory—the kind that start over nothing at all and leave everyone breathless long after the sun has dropped.',
    keepsakeNote: 'Save space this month for the people who make you laugh like that.',
  },
  {
    day: 5,
    dateLabel: '05 December 2026',
    category: 'Courage',
    title: 'Quiet Boldness',
    message:
      'At twenty-one you chose growth even when the path asked for patience. Your quiet courage has built the foundation for everything about to bloom.',
    keepsakeNote: 'Honor one brave decision you made this past year.',
  },
  {
    day: 6,
    dateLabel: '06 December 2026',
    category: 'Friendship',
    title: 'The Table You Set',
    message:
      'Whether it is a crowded dinner or a spontaneous coffee catch-up, you have a gift for turning shared moments into rituals people look forward to all week.',
    keepsakeNote: 'Text someone you miss today and put a date on the calendar.',
  },
  {
    day: 7,
    dateLabel: '07 December 2026',
    category: 'Aesthetic',
    title: 'Ruby, Pine & Champagne',
    message:
      'Velvet evenings, warm candlelight, and crisp winter air—twenty-two deserves an aesthetic as timeless and intentional as your own taste.',
    keepsakeNote: 'Wear something that makes you feel effortlessly luminous.',
  },
  {
    day: 8,
    dateLabel: '08 December 2026',
    category: 'Milestone',
    title: 'Eighteen Days Out',
    message:
      'Every chapter before this was rehearsal for the confidence you are stepping into now. Look back with fondness, then look straight ahead.',
    keepsakeNote: 'Write down one word that defines your hopes for 2027.',
  },
  {
    day: 9,
    dateLabel: '09 December 2026',
    category: 'Gratitude',
    title: 'The Small Kindnesses',
    message:
      'You remember details others miss—favorite snacks, quiet anniversaries, gentle check-ins. That thoughtfulness echoes back to you tenfold.',
    keepsakeNote: 'Let someone else take care of the little details for you today.',
  },
  {
    day: 10,
    dateLabel: '10 December 2026',
    category: 'Curiosity',
    title: 'Always Learning',
    message:
      'Your curiosity keeps life expansive. Every book, conversation, and new skill adds another luminous thread to who you are becoming.',
    keepsakeNote: 'Pick a new place, dish, or creative idea to explore before year-end.',
  },
  {
    day: 11,
    dateLabel: '11 December 2026',
    category: 'Evening Toast',
    title: 'Candlelight & Stories',
    message:
      'Halfway through the month, take a pause from the rush. The best celebrations are not hurried—they linger like amber light across glass.',
    keepsakeNote: 'Light a candle tonight and skip checking your phone for an hour.',
  },
  {
    day: 12,
    dateLabel: '12 December 2026',
    category: 'Resilience',
    title: 'Grace Under Pressure',
    message:
      'Even on days that stretched you thin, you kept your warmth intact. Strength does not mean never tiring—it means returning to yourself with kindness.',
    keepsakeNote: 'Rest is part of the celebration, never an afterthought.',
  },
  {
    day: 13,
    dateLabel: '13 December 2026',
    category: 'Perspective',
    title: 'Twenty-Two Suns',
    message:
      'Twenty-two trips around the sun—millions of small choices, friendships forged, horizons widened, and still so much wonder ahead.',
    keepsakeNote: 'Take a slow walk outside and notice the winter sky.',
  },
  {
    day: 14,
    dateLabel: '14 December 2026',
    category: 'Joy',
    title: 'Unfiltered Delight',
    message:
      'May twenty-two bring you mornings with nowhere to rush, playlists that hit every mood right, and surprises worth keeping forever.',
    keepsakeNote: 'Say yes to something delightfully spontaneous this week.',
  },
  {
    day: 15,
    dateLabel: '15 December 2026',
    category: 'Ten Days Left',
    title: 'The Final Stretch',
    message:
      'Ten days until December 25th. The anticipation is half the magic—let every little festive detail remind you that your day is almost here.',
    keepsakeNote: 'Add a favorite memory to the Memory Gallery below.',
  },
  {
    day: 16,
    dateLabel: '16 December 2026',
    category: 'Style',
    title: 'Signature Presence',
    message:
      'There is an artistry to how you curate your world—books stacked neatly, thoughtful playlists, warm tones, and effortless poise.',
    keepsakeNote: 'Capture a photo of today just as it is—no staging needed.',
  },
  {
    day: 17,
    dateLabel: '17 December 2026',
    category: 'Wisdom',
    title: 'Trust Your Compass',
    message:
      'Whenever you have trusted your intuition, it has guided you true. At twenty-two, trust that inner voice even faster.',
    keepsakeNote: 'Your instincts have earned your confidence.',
  },
  {
    day: 18,
    dateLabel: '18 December 2026',
    category: 'One Week',
    title: 'Seven Nights to Go',
    message:
      'One week until the candles are lit. Everyone who knows you is already smiling thinking about the year ahead for you.',
    keepsakeNote: 'Read Chapter Twenty-Two if you want a reminder of how far you have come.',
  },
  {
    day: 19,
    dateLabel: '19 December 2026',
    category: 'Warmth',
    title: 'Home Wherever You Are',
    message:
      'Home is not just an address—it is the feeling people get when you greet them at the door with genuine warmth.',
    keepsakeNote: 'You make ordinary spaces feel welcoming.',
  },
  {
    day: 20,
    dateLabel: '20 December 2026',
    category: 'Vision',
    title: 'Doors Ready to Open',
    message:
      'The opportunities waiting in your twenty-second year are ready for the discipline, heart, and brilliance you bring to every room.',
    keepsakeNote: 'Dream without shrinking the edges.',
  },
  {
    day: 21,
    dateLabel: '21 December 2026',
    category: 'Solstice',
    title: 'Longest Night, Brightest Promise',
    message:
      'On the winter solstice, remember that from here onward the light only grows—a fitting prelude to your birthday week.',
    keepsakeNote: 'Every season turns in your favor.',
  },
  {
    day: 22,
    dateLabel: '22 December 2026',
    category: 'The Number',
    title: 'Day Twenty-Two for Age Twenty-Two',
    message:
      'A double alignment: the 22nd of December on the threshold of 22. May this number follow you all year as a sign of harmony and momentum.',
    keepsakeNote: 'Make a private wish at 22:22 tonight.',
  },
  {
    day: 23,
    dateLabel: '23 December 2026',
    category: 'Celebration',
    title: 'Two Sleeps Away',
    message:
      'The wrapping paper, the music, the anticipation of Christmas and your birthday intertwined—nothing compares to the Eve of your Eve.',
    keepsakeNote: 'Choose your birthday soundtrack and let anticipation take over.',
  },
  {
    day: 24,
    dateLabel: '24 December 2026',
    category: 'Birthday Eve',
    title: 'Midnight Approaches',
    message:
      'Tonight at twelve, twenty-one closes gently like a well-loved book. Thank you for every memory written in its pages, Beryl.',
    keepsakeNote: 'Tomorrow belongs entirely to you.',
  },
  {
    day: 25,
    dateLabel: '25 December 2026',
    category: 'Grand Reveal',
    title: 'Happy 22nd Birthday, Beryl!',
    message:
      'December 25, 2026 has arrived. Happy 22nd Birthday, Beryl! May this year surround you with deep joy, radiant health, unforgettable travels, and love that meets you at every turn. Here is to Chapter Twenty-Two—luminous, bold, and unmistakably yours.',
    keepsakeNote: 'Head down to the Grand Reveal section to raise a golden toast.',
    toastPrompt: 'To Beryl at Twenty-Two — may every door this year open onto wonder.',
  },
];

export const CHAPTER_ESSAYS: ChapterEssay[] = [
  {
    id: 'journey-so-far',
    period: '2004 — 2026',
    title: 'The Journey So Far',
    paragraphs: [
      'Twenty-two winters of quiet resilience, unforgettable late-night laughter, and the steady grace with which you have grown into yourself. Every season left behind something lasting—a lesson earned, a friendship deepened, a moment worth framing.',
      'From the earliest December mornings filled with wonder to the woman standing confidently on the threshold of twenty-two, your story has always been defined by warmth, curiosity, and unmistakable heart.',
    ],
    highlighted: false,
  },
  {
    id: 'best-yet-to-come',
    period: '2026 & Beyond',
    title: 'The Best Is Yet To Come',
    paragraphs: [
      'Age twenty-two arrives like an open conservatory bathed in winter candlelight—expansive, unhurried, and full of promise. This is the year to chase bold ambitions without losing your softness, and to celebrate small victories just as grandly as milestones.',
      'Wherever this chapter carries you next, may your table stay full, your laughter stay effortless, and your sense of wonder remain untouched.',
    ],
    highlighted: true,
  },
];

export const INITIAL_MEMORIES: MemoryItem[] = [
  {
    id: 'winter-conservatory',
    title: 'Winter Conservatory',
    subtitle: 'Quiet evening beneath glass & evergreen',
    dateLabel: 'December Evening',
    location: 'The Glasshouse',
    imageUrl: CONSERVATORY_IMAGE_URL,
    imageAlt: 'Warmly lit winter conservatory surrounded by pine branches and evening glow',
    story:
      'String lights glowing against dark winter glass, warm voices echoing softly between cedar and pine, and the unmistakable stillness that only December brings.',
    accentTone: 'emerald',
  },
  {
    id: 'midnight-toast',
    title: 'Midnight Toast',
    subtitle: 'Celebration with friends',
    dateLabel: '25.12 · 00:00',
    location: 'Candlelit Table',
    imageUrl: MIDNIGHT_TOAST_IMAGE_URL,
    imageAlt: 'Champagne glasses raised in a golden candlelit midnight toast',
    story:
      'Glasses catching amber candlelight as midnight turns—the clink of crystal, shared stories around the table, and a toast raised to twenty-two luminous years.',
    accentTone: 'gold',
  },
];
