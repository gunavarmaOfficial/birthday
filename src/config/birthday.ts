export interface PhotoMemory {
  id: string;
  src: string;
  alt: string;
  caption: string;
  date: string;
  location?: string;
  rotation: number;
  frameColor: string;
  sticker: "heart" | "star" | "sparkle" | "balloon";
}

export interface GreetingCardItem {
  id: string;
  title: string;
  from: string;
  previewHint: string;
  message: string;
  accentColor: string;
  bgGradient: string;
  sticker: string;
}

export interface SurpriseBoxItem {
  id: string;
  title: string;
  subtitle: string;
  boxColor: string;
  ribbonColor: string;
  photo: string;
  alt: string;
  memoryTitle: string;
  memoryMessage: string;
  date: string;
}

export interface BirthdayConfig {
  personName: string;
  welcome: {
    badge: string;
    headingPrefix: string;
    subtitle: string;
    ctaLabel: string;
    videoSrc: string;
  };
  giftScreen: {
    badge: string;
    heading: string;
    prompt: string;
    revealedTitle: string;
    revealedMessage: string;
    videoSrc: string;
    continueLabel: string;
  };
  scrapbook: {
    badge: string;
    heading: string;
    subtitle: string;
    photos: PhotoMemory[];
    continueLabel: string;
  };
  messagesScreen: {
    badge: string;
    heading: string;
    subtitle: string;
    cards: GreetingCardItem[];
    continueLabel: string;
  };
  cakeScreen: {
    badge: string;
    heading: string;
    wishPrompt: string;
    wishGrantedTitle: string;
    wishGrantedSubtitle: string;
    candleCount: number;
    blowButtonLabel: string;
    relightButtonLabel: string;
    continueLabel: string;
  };
  surpriseBoxesScreen: {
    badge: string;
    heading: string;
    subtitle: string;
    boxes: SurpriseBoxItem[];
    continueLabel: string;
  };
  finale: {
    badge: string;
    heading: string;
    subtitle: string;
    closingMessage: string;
    celebrateAgainLabel: string;
    backToMemoriesLabel: string;
  };
  music: {
    title: string;
    subtitle: string;
    audioSrc: string;
  };
}

const IMAGE_FILES = [
  "WhatsApp Image 2026-11-30 at 14.17.24.jpeg",
  "WhatsApp Image 2026-11-30 at 14.17.45.jpeg",
  "WhatsApp Image 2026-11-30 at 14.18.12.jpeg",
  "WhatsApp Image 2026-11-30 at 14.19.22.jpeg",
  "WhatsApp Image 2026-11-30 at 14.20.14.jpeg",
  "WhatsApp Image 2026-11-30 at 14.20.54.jpeg",
  "WhatsApp Image 2026-11-30 at 14.21.15.jpeg",
  "WhatsApp Image 2026-11-30 at 14.21.32.jpeg",
  "WhatsApp Image 2026-11-30 at 14.21.55.jpeg",
  "WhatsApp Image 2026-11-30 at 14.22.07.jpeg",
  "WhatsApp Image 2026-11-30 at 14.22.27.jpeg",
  "WhatsApp Image 2026-11-30 at 14.22.42.jpeg",
  "WhatsApp Image 2026-11-30 at 14.23.12.jpeg",
  "WhatsApp Image 2026-11-30 at 14.23.54.jpeg",
  "WhatsApp Image 2026-11-30 at 14.24.07.jpeg",
  "WhatsApp Image 2026-11-30 at 14.24.22.jpeg",
  "WhatsApp Image 2026-11-30 at 14.24.50.jpeg",
  "WhatsApp Image 2026-11-30 at 14.25.07.jpeg",
  "WhatsApp Image 2026-11-30 at 14.26.09.jpeg",
  "WhatsApp Image 2026-11-30 at 14.26.42.jpeg",
  "WhatsApp Image 2026-11-30 at 14.27.00.jpeg",
];

const FRAME_COLORS = [
  "#FFE4EE",
  "#E8E0FF",
  "#DCF0FF",
  "#FFE8D6",
  "#FFF2CC",
  "#E4F7E7",
];

const STICKERS: Array<"heart" | "star" | "sparkle" | "balloon"> = [
  "heart",
  "star",
  "sparkle",
  "balloon",
];

const CAPTIONS = [
  "Radiant smile & pure joy",
  "A moment worth keeping forever",
  "Shining bright as always",
  "Sweetest memories together",
  "Grace, laughter, and sunshine",
  "Unforgettable chapter with you",
  "Smiles that light up the room",
  "Golden moments & happy vibes",
  "Every picture tells your story",
  "Pure magic in every frame",
  "Warmth and happiness all around",
  "Cheers to your beautiful spirit",
  "Captured with so much love",
  "Joyful days we treasure",
  "Always blooming, always bright",
  "Memories made to last",
  "Your happiest, brightest glow",
  "Celebrating you today & always",
  "Sweet moments & endless smiles",
  "Simply unforgettable",
  "Here is to many more adventures!",
];

export const birthdayConfig: BirthdayConfig = {
  personName: "Devaithalana",

  welcome: {
    badge: "Virtual Birthday Party",
    headingPrefix: "HAPPY BIRTHDAY,",
    subtitle: "Today is your special day. Let's make some beautiful memories!",
    ctaLabel: "LET'S CELEBRATE!",
    videoSrc: `/video/${encodeURIComponent("Gp muthu funny birthday wish for friend 😂 #shorts #gp.mp4")}`,
  },

  giftScreen: {
    badge: "Surprise #1",
    heading: "A Special Gift Just For Devaithalana",
    prompt: "Tap the gift box to untie the ribbon!",
    revealedTitle: "A Celebration Full of Love!",
    revealedMessage:
      "Wishing you a year overflowing with laughter, unforgettable adventures, and every single dream coming true, Devaithalana!",
    videoSrc: encodeURI("/video/happy birthday ha ha 😂😂.mp4"),
    continueLabel: "Continue the Surprise",
  },

  scrapbook: {
    badge: "Birthday Scrapbook · 21 Moments",
    heading: "Beautiful Photo Memories",
    subtitle:
      "Click any polaroid to zoom in and flip through all 21 favorite moments.",
    continueLabel: "Open Birthday Messages",
    photos: IMAGE_FILES.map((file, idx) => ({
      id: `mem-${idx + 1}`,
      src: `/images/${file}`,
      alt: `Devaithalana memory ${idx + 1}`,
      caption: CAPTIONS[idx] ?? `Beautiful memory #${idx + 1}`,
      date: `Memory #${String(idx + 1).padStart(2, "0")}`,
      location: "Devaithalana",
      rotation: idx % 2 === 0 ? -2.5 : 2.5,
      frameColor: FRAME_COLORS[idx % FRAME_COLORS.length],
      sticker: STICKERS[idx % STICKERS.length],
    })),
  },

  messagesScreen: {
    badge: "Greeting Cards",
    heading: "Beautiful Birthday Messages",
    subtitle: "Tap each colorful card to flip it open and read what's inside!",
    continueLabel: "Time for Birthday Cake!",
    cards: [
      {
        id: "msg-1",
        title: "To Your Joy",
        from: "Card #1 · Pastel Pink",
        previewHint: "Tap to open envelope",
        message:
          "Devaithalana, your smile has a way of turning ordinary days into my favorite memories. Never stop shining so brightly!",
        accentColor: "#FF6B9D",
        bgGradient: "from-[#FFE0EC] via-[#FFF0F6] to-[#FFD1E3]",
        sticker: "💖",
      },
      {
        id: "msg-2",
        title: "To New Adventures",
        from: "Card #2 · Lavender Dream",
        previewHint: "Tap to flip open",
        message:
          "Here is to exciting journeys, golden moments, and discovering places that bring you endless happiness this year.",
        accentColor: "#8B5CF6",
        bgGradient: "from-[#EDE4FF] via-[#F7F2FF] to-[#DFD0FF]",
        sticker: "✨",
      },
      {
        id: "msg-3",
        title: "To Your Kindness",
        from: "Card #3 · Baby Blue",
        previewHint: "Tap to read note",
        message:
          "Thank you for your warmth, your laughter, and for making everyone around you feel truly special and loved.",
        accentColor: "#3B9AE1",
        bgGradient: "from-[#DCF0FF] via-[#F0F8FF] to-[#C8E7FF]",
        sticker: "🎈",
      },
      {
        id: "msg-4",
        title: "To Every Dream",
        from: "Card #4 · Peach & Gold",
        previewHint: "Tap to unwrap wish",
        message:
          "May this new trip around the sun bring bold victories, peaceful mornings, and every single thing you've been wishing for!",
        accentColor: "#F59E0B",
        bgGradient: "from-[#FFE8D6] via-[#FFF6EB] to-[#FFE2B8]",
        sticker: "🌟",
      },
    ],
  },

  cakeScreen: {
    badge: "Birthday Cake Celebration",
    heading: "Make a Birthday Wish!",
    wishPrompt:
      "Close your eyes, Devaithalana—think of something wonderful and blow out the candles.",
    wishGrantedTitle: "May all your wishes come true!",
    wishGrantedSubtitle:
      "Your wish is officially floating up with the confetti and stars ✨",
    candleCount: 5,
    blowButtonLabel: "Blow Out Candles",
    relightButtonLabel: "Light Candles Again",
    continueLabel: "Open Mystery Boxes",
  },

  surpriseBoxesScreen: {
    badge: "Memory Surprise Boxes",
    heading: "Pick a Surprise Box!",
    subtitle:
      "Each colorful box holds a hidden memory—tap one to see what pops out!",
    continueLabel: "Go to Grand Finale",
    boxes: [
      {
        id: "box-1",
        title: "Golden Smile",
        subtitle: "Pink Ribbon Box",
        boxColor: "#FF8FAB",
        ribbonColor: "#FFE066",
        photo: `/images/${IMAGE_FILES[4]}`,
        alt: "Devaithalana memory surprise 1",
        memoryTitle: "Always Radiant",
        memoryMessage:
          "A moment that captures your brightest energy and effortless charm.",
        date: "Surprise #1",
      },
      {
        id: "box-2",
        title: "Sweetest Glow",
        subtitle: "Lavender Box",
        boxColor: "#B892FF",
        ribbonColor: "#FFCCD5",
        photo: `/images/${IMAGE_FILES[8]}`,
        alt: "Devaithalana memory surprise 2",
        memoryTitle: "Pure Joy",
        memoryMessage:
          "Wishing you a thousand more reasons to smile just like this!",
        date: "Surprise #2",
      },
      {
        id: "box-3",
        title: "Starlight Moment",
        subtitle: "Sky Blue Box",
        boxColor: "#7EC8E3",
        ribbonColor: "#FFD166",
        photo: `/images/${IMAGE_FILES[13]}`,
        alt: "Devaithalana memory surprise 3",
        memoryTitle: "Unforgettable",
        memoryMessage:
          "Every memory with you is one worth framing forever.",
        date: "Surprise #3",
      },
      {
        id: "box-4",
        title: "Birthday Toast",
        subtitle: "Peach Gold Box",
        boxColor: "#FFA07A",
        ribbonColor: "#FFF3B0",
        photo: `/images/${IMAGE_FILES[20]}`,
        alt: "Devaithalana memory surprise 4",
        memoryTitle: "Cheers to Devaithalana!",
        memoryMessage:
          "Raising a toast to your kindness, your dreams, and the brightest year ahead!",
        date: "Surprise #4",
      },
    ],
  },

  finale: {
    badge: "Grand Finale",
    heading: "ONCE AGAIN, HAPPY BIRTHDAY!",
    subtitle:
      "You deserve all the happiness, love, and beautiful moments in the world.",
    closingMessage:
      "Happy Birthday, Devaithalana! Thank you for making every single day brighter just by being you. Let's make this next year your best chapter yet!",
    celebrateAgainLabel: "Celebrate Again",
    backToMemoriesLabel: "Back to Memories",
  },

  music: {
    title: "Party Chime",
    subtitle: "Birthday melody",
    audioSrc: "/audio/birthday.mp3",
  },
};
