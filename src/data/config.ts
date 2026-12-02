// Centralized configuration for Silku's Little Universe.
// Edit names, dates, messages, theme labels, and section text here.

export const universeConfig = {
  projectName: "Silku's Little Universe",
  coupleTitle: "OUR LITTLE UNIVERSE — Gautam ❤️ Sonal",
  partnerName: "Gautam",
  herName: "Sonal",
  herNickname: "Silku",
  relationshipStartDate: "2018-01-25",
  relationshipStartDisplay: "25 January 2018",
  timezone: "Asia/Kolkata",
  language: "Hinglish",

  theme: {
    primaryPink: "#ec4899",
    softPink: "#fbcfe8",
    lavender: "#e9d5ff",
    deepPlum: "#2e1c3b",
    softWhite: "#fff9fc",
  },

  welcome: {
    greeting: "Hey Silku... ❤️",
    subtitle: "Ek chhoti si duniya banayi hai maine, sirf tumhare liye.",
    byline: "Made with love by Gautam",
    ctaLabel: "Enter Our Little Universe ❤️",
  },

  dashboard: {
    heading: "Welcome to Our Little Universe, Silku ❤️",
    subtitle: "Yahan humari kahaani ke chhote-chhote pieces hain.",
    cards: [
      {
        id: "arcade",
        title: "Our Love Arcade",
        description: "7 cute mini-games jo sirf tumhari smile ke liye banaye hain.",
        badge: "7 Games",
        route: "/arcade",
        accent: "from-pink-100/90 to-rose-50/90",
      },
      {
        id: "memories",
        title: "Our Beautiful Memories",
        description: "Humari 27 real photographs — har ek frame mein ek ehsaas.",
        badge: "27 Photos",
        route: "/memories",
        accent: "from-purple-100/90 to-pink-50/90",
      },
      {
        id: "school-days",
        title: "Back to Our School Days",
        description: "Kaash woh school wale din phir se jee paate... humari diary.",
        badge: "5 Chapters",
        route: "/school-days",
        accent: "from-fuchsia-100/80 to-purple-50/90",
      },
      {
        id: "rewards",
        title: "Surprise & Rewards",
        description: "Game points se unlock hone wale surprises aur final reveal.",
        badge: "Surprises",
        route: "/rewards",
        accent: "from-violet-100/90 to-pink-50/90",
      },
      {
        id: "letter",
        title: "A Letter For You",
        description: "Dil se likha ek chhota sa letter — bina kisi shart ke.",
        badge: "Always Open",
        route: "/letter",
        accent: "from-pink-100/90 to-purple-100/80",
      },
    ],
  },

  memoryCategories: [
    { id: "all", label: "All Memories" },
    { id: "favourites-user", label: "Silku's Favourites ❤️" },
    { id: "school-days", label: "Our School Days" },
    { id: "favourite-moments", label: "Our Favourite Moments" },
    { id: "little-memories", label: "Little Memories" },
    { id: "forever-us", label: "Forever Us" },
  ] as const,

  finalEnding: {
    // Editable photo id from src/data/memories.ts for the final reveal
    featuredMemoryId: "memory-01",
    heading: "Silku ❤️",
    lines: [
      "Sometimes I wish I could go back to those school days and live every little moment again...",
      "But then I realise that I don't just want to relive our past. I want to create an even more beautiful future with you.",
    ],
    closingHighlight: "My favourite reward will always be YOU. ❤️",
    hugButtonText: "Ek aur hug? 🤗",
    hugResponseText:
      "Ek bada sa tight hug sirf tumhare liye, Silku! Chahe kitna bhi time beet jaaye, tum humesha meri sabse favourite jagah rahogi. 🤗❤️",
    whatsappHug: {
      phoneNumber: "919667308920",
      prefilledMessage:
        "Hey Gautam! 🤗❤️\n\nMujhe ek virtual hug nahi, ek real wala hug chahiye! 🥰\n\nAb jaldi se mujhe hug do. Tumhara hug pending hai! ❤️\n\nLove,\nTumhari Silku 💗",
    },
    dateButtonText: "Humari next date plan karein? ❤️",
    dateInvite: {
      title: "An Invitation Just For Silku 💌",
      message:
        "Koi fancy restaurant ya grand plan zaroori nahi — bas tum, main, thodi si hasi, aur ek peaceful evening jahan hum sirf ek doosre ki baatein sunein.",
      options: [
        "Coffee, momos aur lambi walk",
        "Ice cream aur sunset baat-cheet",
        "Movie date + tumhari favourite treat",
        "Jahan Silku ka dil kahe ❤️",
      ],
    },
  },

  puzzleDefaultMemoryId: "memory-01",
  puzzleSelectableMemoryIds: [
    "memory-01",
    "memory-08",
    "memory-21",
    "memory-22",
    "memory-23",
    "memory-24",
  ],
} as const;
