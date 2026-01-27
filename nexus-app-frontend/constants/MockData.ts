// constants/MockData.ts

export interface Artist {
  id: string;
  name: string;
  agency: string;
  imageUrl: string;
}

export interface Post {
  id: string;
  artistName: string;
  username: string;
  content: string;
  likes: number;
  timestamp: string;
  userLevel: "Beginner" | "Expert" | "Professional";
}

export interface ArtistEvent {
  id: string;
  artistName: string;
  title: string; // Name of the event
  type: "Concert" | "Fan Meeting" | "Pop-up" | "Showcase";
  status: "Upcoming" | "Past" | "Ongoing";
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  location: string; // Venue name
  address: string; // Full physical address
  country: string; // Country name
  city: string; // City name
  imageUrl: string; // URL for the event poster
  entryRules?: string[]; // Official entry requirements (e.g. Bag policy)
  transport?: string; // How to get there (e.g. MRT exit info)
  schedule?: {
    // Official timeline
    doorsOpen: string;
    showStart: string;
  };
  timezone: string; // Timezone of the event location
}

export const ALL_ARTISTS: Artist[] = [
  // --- South Korea (10) ---
  {
    id: "kr1",
    name: "NewJeans",
    agency: "ADOR",
    imageUrl: "https://picsum.photos/seed/nj_p/200/200",
  },
  {
    id: "kr2",
    name: "BTS",
    agency: "BIGHIT",
    imageUrl: "https://picsum.photos/seed/bts_p/200/200",
  },
  {
    id: "kr3",
    name: "TWICE",
    agency: "JYP",
    imageUrl: "https://picsum.photos/seed/tw_p/200/200",
  },
  {
    id: "kr4",
    name: "BLACKPINK",
    agency: "YG",
    imageUrl: "https://picsum.photos/seed/bp_p/200/200",
  },
  {
    id: "kr5",
    name: "IVE",
    agency: "STARSHIP",
    imageUrl: "https://picsum.photos/seed/ive_p/200/200",
  },
  {
    id: "kr6",
    name: "Aespa",
    agency: "SM",
    imageUrl: "https://picsum.photos/seed/ae_p/200/200",
  },
  {
    id: "kr7",
    name: "LE SSERAFIM",
    agency: "SOURCE MUSIC",
    imageUrl: "https://picsum.photos/seed/ls_p/200/200",
  },
  {
    id: "kr8",
    name: "Stray Kids",
    agency: "JYP",
    imageUrl: "https://picsum.photos/seed/sk_p/200/200",
  },
  {
    id: "kr9",
    name: "SEVENTEEN",
    agency: "PLEDIS",
    imageUrl: "https://picsum.photos/seed/sv_p/200/200",
  },
  {
    id: "kr10",
    name: "IU",
    agency: "EDAM",
    imageUrl: "https://picsum.photos/seed/iu_p/200/200",
  },

  // --- Japan (10) ---
  {
    id: "jp1",
    name: "YOASOBI",
    agency: "Sony Music",
    imageUrl: "https://picsum.photos/seed/yoa_p/200/200",
  },
  {
    id: "jp2",
    name: "Fujii Kaze",
    agency: "Universal Music",
    imageUrl: "https://picsum.photos/seed/fk_p/200/200",
  },
  {
    id: "jp3",
    name: "Aimer",
    agency: "Sacra Music",
    imageUrl: "https://picsum.photos/seed/ai_p/200/200",
  },
  {
    id: "jp4",
    name: "Official HIGE DANdism",
    agency: "Pony Canyon",
    imageUrl: "https://picsum.photos/seed/hige_p/200/200",
  },
  {
    id: "jp5",
    name: "King Gnu",
    agency: "Ariola Japan",
    imageUrl: "https://picsum.photos/seed/kg_p/200/200",
  },
  {
    id: "jp6",
    name: "Vaundy",
    agency: "SDR",
    imageUrl: "https://picsum.photos/seed/vau_p/200/200",
  },
  {
    id: "jp7",
    name: "Kenshi Yonezu",
    agency: "SMEJ",
    imageUrl: "https://picsum.photos/seed/ky_p/200/200",
  },
  {
    id: "jp8",
    name: "Mrs. GREEN APPLE",
    agency: "EMI Records",
    imageUrl: "https://picsum.photos/seed/mga_p/200/200",
  },
  {
    id: "jp9",
    name: "ONE OK ROCK",
    agency: "Fueled by Ramen",
    imageUrl: "https://picsum.photos/seed/oor_p/200/200",
  },
  {
    id: "jp10",
    name: "LiSA",
    agency: "Aniplex",
    imageUrl: "https://picsum.photos/seed/lisa_p/200/200",
  },
];

export const MOCK_POSTS: Post[] = ALL_ARTISTS.flatMap((artist, index) => [
  {
    id: `p-${artist.id}-1`,
    artistName: artist.name,
    username: `${artist.name.replace(/\s/g, "")}_Lover`,
    content: `Just got my tickets for ${artist.name}! I'm literally crying right now. 😭✨`,
    likes: 1200 + index * 50,
    timestamp: "1h ago",
    userLevel: "Professional",
  },
  {
    id: `p-${artist.id}-2`,
    artistName: artist.name,
    username: "MusicExplorer",
    content: `Does anyone know if there will be exclusive merch for the ${artist.name} pop-up?`,
    likes: 450,
    timestamp: "3h ago",
    userLevel: "Expert",
  },
  {
    id: `p-${artist.id}-3`,
    artistName: artist.name,
    username: "NewbieFan",
    content: `First time seeing ${artist.name} live. Any tips for the venue?`,
    likes: 85,
    timestamp: "5h ago",
    userLevel: "Beginner",
  },
  {
    id: `p-${artist.id}-4`,
    artistName: artist.name,
    username: "GlobalStan",
    content: `The setlist predictions for the upcoming tour look amazing! Can't wait for the solo stages.`,
    likes: 3200,
    timestamp: "12h ago",
    userLevel: "Professional",
  },
  {
    id: `p-${artist.id}-5`,
    artistName: artist.name,
    username: "ConcertPhotog",
    content:
      "Sharing some high-res shots from the last showcase. They look incredible on stage!",
    likes: 5600,
    timestamp: "1d ago",
    userLevel: "Expert",
  },
]);

export const MOCK_EVENTS: ArtistEvent[] = ALL_ARTISTS.flatMap(
  (artist, index) => [
    {
      id: `e-${artist.id}-1`,
      artistName: artist.name,
      title: `${artist.name} World Tour 2026`,
      type: "Concert",
      status: "Upcoming",
      date: "2026-04-10",
      time: "19:00",
      timezone: "+08:00",
      location: "Madison Square Garden",
      address: "4 Pennsylvania Plaza, New York, NY",
      city: "New York",
      country: "USA",
      imageUrl: `https://picsum.photos/seed/ev${index}1/400/250`,
      // Added attributes
      schedule: { doorsOpen: "17:30", showStart: "19:00" },
      entryRules: [
        "No professional cameras",
        "Bag size limit: 12x6x12",
        "Mobile tickets only",
      ],
      transport: "Take A, C, or E train to 34th St - Penn Station.",
    },
    {
      id: `e-${artist.id}-2`,
      artistName: artist.name,
      title: `${artist.name} Fan Meeting`,
      type: "Fan Meeting",
      status: "Upcoming",
      date: "2026-05-15",
      time: "18:00",
      timezone: "+09:00",
      location: "Seoul Olympic Stadium",
      address: "25 Olympic-ro, Songpa-gu, Seoul",
      city: "Seoul",
      country: "South Korea",
      imageUrl: `https://picsum.photos/seed/ev${index}2/400/250`,
      // Added attributes
      schedule: { doorsOpen: "16:00", showStart: "18:00" },
      entryRules: [
        "Official lightsticks only",
        "No outside food",
        "Identification required",
      ],
      transport: "Subway Line 2 or 9 to Sports Complex Station, Exit 6 or 7.",
    },
    {
      id: `e-${artist.id}-3`,
      artistName: artist.name,
      title: "Official Pop-up Store",
      type: "Pop-up",
      status: "Ongoing",
      date: "2026-01-20",
      time: "11:00",
      timezone: "+09:00",
      location: "Shibuya 109",
      address: "2-29-1 Dogenzaka, Shibuya, Tokyo",
      city: "Tokyo",
      country: "Japan",
      imageUrl: `https://picsum.photos/seed/ev${index}3/400/250`,
      // Added attributes
      schedule: { doorsOpen: "11:00", showStart: "21:00 (Close)" },
      entryRules: [
        "Numbered tickets required",
        "Purchase limit: 3 items per person",
        "Credit card only",
      ],
      transport: "Directly connected to Shibuya Station (Hachiko Exit).",
    },
    {
      id: `e-${artist.id}-4`,
      artistName: artist.name,
      title: `${artist.name} Live in London`,
      type: "Concert",
      status: "Upcoming",
      date: "2026-07-22",
      time: "20:00",
      timezone: "+01:00",
      location: "The O2",
      address: "Peninsula Square, London",
      city: "London",
      country: "UK",
      imageUrl: `https://picsum.photos/seed/ev${index}4/400/250`,
      // Added attributes
      schedule: { doorsOpen: "18:30", showStart: "20:00" },
      entryRules: [
        "Small bags only",
        "No glass bottles",
        "Under 16s must be with adult",
      ],
      transport: "North Greenwich Station (Jubilee Line).",
    },
    {
      id: `e-${artist.id}-5`,
      artistName: artist.name,
      title: "Acoustic Showcase",
      type: "Showcase",
      status: "Past",
      date: "2025-12-01",
      time: "19:00",
      timezone: "+08:00",
      location: "Taipei Music Center",
      address: "No. 99, Sec. 8, Civic Blvd, Nangang Dist",
      city: "Taipei",
      country: "Taiwan",
      imageUrl: `https://picsum.photos/seed/ev${index}5/400/250`,
      // Added attributes
      schedule: { doorsOpen: "18:00", showStart: "19:00" },
      entryRules: [
        "No flash photography",
        "Keep your mask on (if applicable)",
        "Silent mode for phones",
      ],
      transport: "Take Blue Line to Kunyang Station, then 10 mins walk.",
    },
  ]
);
