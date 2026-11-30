export interface PhotoMemory {
  id: string;
  src: string;
  alt: string;
  caption: string;
  date: string;
  rotation: number;
  frameColor: string;
  sticker: "heart" | "star" | "sparkle" | "teddy" | "puppy" | "flower";
}

export interface GiftSurpriseItem {
  id: string;
  title: string;
  subtitle: string;
  boxColor: string;
  ribbonColor: string;
  size: "sm" | "md" | "lg";
  kind: "photo" | "message" | "collection" | "special";
  revealTitle: string;
  revealText: string;
  photo?: string;
  collectionPhotos?: string[];
}

export interface BalloonSurpriseItem {
  id: string;
  color: string;
  highlight: string;
  label: string;
  kind: "photo" | "message" | "memory" | "heartfelt";
  title: string;
  text: string;
  photo?: string;
}

export interface BirthdayConfig {
  personName: string;
  senderName: string;
  welcome: {
    badge: string;
    headingPrefix: string;
    subtitle: string;
    ctaLabel: string;
    featuredPhoto: string;
  };
  gifts: {
    badge: string;
    heading: string;
    subtitle: string;
    items: GiftSurpriseItem[];
    continueLabel: string;
  };
  teddy: {
    badge: string;
    heading: string;
    hugMessage: string;
    giftRevealTitle: string;
    giftRevealMessage: string;
    heartRevealTitle: string;
    heartPhoto: string;
    continueLabel: string;
  };
  puppies: {
    badge: string;
    heading: string;
    subtitle: string;
    puppy1Title: string;
    puppy1Message: string;
    puppy2Title: string;
    puppy2Photo: string;
    puppy2Caption: string;
    puppy3Title: string;
    puppy3Secret: string;
    continueLabel: string;
  };
  balloons: {
    badge: string;
    heading: string;
    subtitle: string;
    items: BalloonSurpriseItem[];
    continueLabel: string;
  };
  letter: {
    badge: string;
    heading: string;
    openButtonLabel: string;
    closeButtonLabel: string;
    lines: string[];
    continueLabel: string;
  };
  cake: {
    badge: string;
    heading: string;
    lightButtonLabel: string;
    cutPrompt: string;
    dragHint: string;
    doneMessage: string;
    continueLabel: string;
  };
  scrapbook: {
    badge: string;
    heading: string;
    subtitle: string;
    photos: PhotoMemory[];
    continueLabel: string;
  };
  finale: {
    badge: string;
    headingPrefix: string;
    subtitle: string;
    celebrateAgainLabel: string;
    replayBirthdayLabel: string;
    backToMemoriesLabel: string;
  };
  music: {
    title: string;
    subtitle: string;
    audioSrc: string;
  };
}

const PHOTO_FILES = [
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
].map((name) => `/images/birthday-photos/${encodeURIComponent(name)}`);

const FRAME_COLORS = [
  "#FFE4EE",
  "#E8E0FF",
  "#DCF0FF",
  "#FFE8D6",
  "#FFF2CC",
  "#FFFDF7",
];

const STICKERS: PhotoMemory["sticker"][] = [
  "teddy",
  "puppy",
  "heart",
  "star",
  "flower",
  "sparkle",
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
  senderName: "With endless love",

  welcome: {
    badge: "Birthday Celebration",
    headingPrefix: "HAPPY BIRTHDAY,",
    subtitle: "Today is your day! Are you ready for some surprises?",
    ctaLabel: "LET'S START THE PARTY!",
    featuredPhoto: PHOTO_FILES[0],
  },

  gifts: {
    badge: "Surprise #1 · Gift Boxes",
    heading: "Unwrap Your Birthday Gifts!",
    subtitle:
      "Each colorful box holds something special—tap all four to see what's inside.",
    continueLabel: "Meet the Birthday Puppies",
    items: [
      {
        id: "gift-1",
        title: "Pink Ribbon Box",
        subtitle: "A Special Photo",
        boxColor: "#FF8FAB",
        ribbonColor: "#FFE066",
        size: "lg",
        kind: "photo",
        revealTitle: "A Favorite Frame",
        revealText: "One of your brightest, happiest smiles—captured forever!",
        photo: PHOTO_FILES[1],
      },
      {
        id: "gift-2",
        title: "Lavender Box",
        subtitle: "Personal Message",
        boxColor: "#B892FF",
        ribbonColor: "#FFD6E8",
        size: "md",
        kind: "message",
        revealTitle: "Just For You",
        revealText:
          "Devaithalana, thank you for bringing so much warmth, kindness, and laughter into every single day. You are truly one of a kind!",
      },
      {
        id: "gift-3",
        title: "Sky Blue Box",
        subtitle: "Memory Trio",
        boxColor: "#7EC8E3",
        ribbonColor: "#FFF3B0",
        size: "md",
        kind: "collection",
        revealTitle: "Mini Memory Collection",
        revealText: "Three golden snapshots from our favorite chapters!",
        collectionPhotos: [PHOTO_FILES[2], PHOTO_FILES[3], PHOTO_FILES[4]],
      },
      {
        id: "gift-4",
        title: "Peach Gold Box",
        subtitle: "Special Surprise",
        boxColor: "#FFA07A",
        ribbonColor: "#FFFFFF",
        size: "sm",
        kind: "special",
        revealTitle: "Golden Birthday Voucher",
        revealText:
          "Redeemable anytime for your favorite treat, a cozy coffee date, and an entire day planned around whatever makes you happiest!",
        photo: PHOTO_FILES[5],
      },
    ],
  },

  teddy: {
    badge: "Surprise #2 · Teddy Bear",
    heading: "A Teddy Bear Birthday Surprise!",
    hugMessage: "Sending you the biggest teddy bear hug!",
    giftRevealTitle: "Teddy's Little Gift",
    giftRevealMessage:
      "Teddy brought you a pocketful of sunshine, warm hugs, and wishes for the sweetest year ahead, Devaithalana!",
    heartRevealTitle: "Inside Teddy's Heart",
    heartPhoto: PHOTO_FILES[6],
    continueLabel: "Meet the Birthday Puppies",
  },

  puppies: {
    badge: "Surprise #3 · Puppy Party",
    heading: "Cute Puppy Birthday Surprise!",
    subtitle:
      "Tap each adorable puppy to see them jump and reveal their birthday surprise!",
    puppy1Title: "Sunny Pup's Birthday Wish",
    puppy1Message:
      "Woof! Happy Birthday, Devaithalana! May your day be as playful, joyful, and full of tail-wags as a sunny morning!",
    puppy2Title: "Biscuit's Favorite Photo",
    puppy2Photo: PHOTO_FILES[7],
    puppy2Caption: "Biscuit picked this photo just for you!",
    puppy3Title: "Coco's Secret Surprise",
    puppy3Secret:
      "Secret unlocked: You are officially the most loved birthday girl in the room today—extra treats and cake are mandatory!",
    continueLabel: "Play Pop the Balloons",
  },

  balloons: {
    badge: "Surprise #4 · Balloon Pop Game",
    heading: "Pop the Balloons!",
    subtitle:
      "Pop all 10 floating balloons to discover hidden photos, memories, and birthday wishes.",
    continueLabel: "Open Your Birthday Letter",
    items: [
      {
        id: "b-1",
        color: "#FF8FAB",
        highlight: "#FFC2D1",
        label: "1",
        kind: "photo",
        title: "Golden Glow",
        text: "A radiant moment we love looking back on.",
        photo: PHOTO_FILES[8],
      },
      {
        id: "b-2",
        color: "#B892FF",
        highlight: "#E2D4FF",
        label: "2",
        kind: "message",
        title: "Sweet Birthday Wish",
        text: "May every morning this year greet you with peace, laughter, and something to look forward to.",
      },
      {
        id: "b-3",
        color: "#FFE066",
        highlight: "#FFF3B0",
        label: "3",
        kind: "memory",
        title: "Unforgettable Laughs",
        text: "Remembering all those moments we laughed until our cheeks hurt!",
        photo: PHOTO_FILES[9],
      },
      {
        id: "b-4",
        color: "#7EC8E3",
        highlight: "#C6EAFA",
        label: "4",
        kind: "photo",
        title: "Pure Happiness",
        text: "Keep this exact smile all year long, Devaithalana!",
        photo: PHOTO_FILES[10],
      },
      {
        id: "b-5",
        color: "#FFA07A",
        highlight: "#FFD4C2",
        label: "5",
        kind: "heartfelt",
        title: "Heartfelt Note",
        text: "You make the world gentler and brighter simply by being in it.",
      },
      {
        id: "b-6",
        color: "#FF6B6B",
        highlight: "#FFB3B3",
        label: "6",
        kind: "photo",
        title: "Sweetest Snapshot",
        text: "Another favorite memory tucked inside this red balloon!",
        photo: PHOTO_FILES[11],
      },
      {
        id: "b-7",
        color: "#FFFFFF",
        highlight: "#FFE4EE",
        label: "7",
        kind: "message",
        title: "Dream Big",
        text: "Here's to chasing every bold dream and celebrating every small win along the way.",
      },
      {
        id: "b-8",
        color: "#FF8FAB",
        highlight: "#FFC2D1",
        label: "8",
        kind: "photo",
        title: "Always Shining",
        text: "Captured in your element—graceful, warm, and joyful.",
        photo: PHOTO_FILES[12],
      },
      {
        id: "b-9",
        color: "#B892FF",
        highlight: "#E2D4FF",
        label: "9",
        kind: "memory",
        title: "Favorite Chapter",
        text: "No matter where the year takes you, these memories stay close.",
        photo: PHOTO_FILES[13],
      },
      {
        id: "b-10",
        color: "#FFE066",
        highlight: "#FFF3B0",
        label: "10",
        kind: "heartfelt",
        title: "Final Balloon Bonus!",
        text: "10 out of 10! You are cherished beyond words, Devaithalana!",
        photo: PHOTO_FILES[14],
      },
    ],
  },

  letter: {
    badge: "Surprise #5 · Birthday Letter",
    heading: "A Special Letter For You",
    openButtonLabel: "OPEN YOUR LETTER",
    closeButtonLabel: "Fold & Return to Envelope",
    continueLabel: "It's Cake Cutting Time!",
    lines: [
      "Dear Devaithalana,",
      "Today is all about you!",
      "I hope your birthday is filled with endless happiness, laughter, beautiful memories, and everything your heart wishes for.",
      "You deserve all the wonderful things in this world.",
      "Keep smiling, keep shining, and never stop being the amazing person you are.",
      "With lots of love,\nWith endless love",
    ],
  },

  cake: {
    badge: "Surprise #6 · Cake Cutting",
    heading: "It's Cake Cutting Time!",
    lightButtonLabel: "Light the Candles",
    cutPrompt: "Let's Cut the Cake!",
    dragHint: "Click or drag the cake knife across the cake to slice it!",
    doneMessage: "Make a wish! Happy Birthday!",
    continueLabel: "View Photo Scrapbook",
  },

  scrapbook: {
    badge: "Surprise #7 · Photo Memories",
    heading: "Birthday Photo Scrapbook",
    subtitle:
      "Click any hanging Polaroid to open the fullscreen lightbox and browse all 21 memories.",
    continueLabel: "Go to Grand Finale",
    photos: PHOTO_FILES.map((src, idx) => ({
      id: `mem-${idx + 1}`,
      src,
      alt: `Devaithalana birthday memory ${idx + 1}`,
      caption: CAPTIONS[idx] ?? `Memory #${idx + 1}`,
      date: `Memory ${String(idx + 1).padStart(2, "0")}`,
      rotation: idx % 2 === 0 ? -3 : 3,
      frameColor: FRAME_COLORS[idx % FRAME_COLORS.length],
      sticker: STICKERS[idx % STICKERS.length],
    })),
  },

  finale: {
    badge: "Grand Birthday Finale",
    headingPrefix: "HAPPY BIRTHDAY,",
    subtitle:
      "May your life always be filled with love, happiness, laughter, and beautiful memories.",
    celebrateAgainLabel: "Celebrate Again",
    replayBirthdayLabel: "Replay Birthday",
    backToMemoriesLabel: "Back to Memories",
  },

  music: {
    title: "Birthday Song",
    subtitle: "Party soundtrack",
    audioSrc: "/audio/background-music/birthday.mp3",
  },
};
