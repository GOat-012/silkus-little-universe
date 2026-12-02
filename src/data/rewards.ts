// Editable rewards & Love Wheel prizes for Silku's Little Universe.
// IMPORTANT: The Apology Letter is NEVER locked behind points.

export interface UnlockableReward {
  id: string;
  title: string;
  subtitle: string;
  pointsRequired: number;
  icon: "flower" | "mail" | "sparkles" | "calendar" | "image";
  revealTitle: string;
  revealMessage: string;
  featuredMemoryId?: string;
}

export const unlockableRewards: UnlockableReward[] = [
  {
    id: "virtual-bouquet",
    title: "Virtual Bouquet",
    subtitle: "Pyaare pastel phoolon ka ek chhota sa guldasta 🌸",
    pointsRequired: 20,
    icon: "flower",
    revealTitle: "Phool Tumhare Liye, Silku 💐",
    revealMessage:
      "Ye phool kabhi murjhayenge nahi, bilkul us care ki tarah jo main humesha tumhare liye rakhna chahta hoon. Har petal ek chhoti si thank-you hai tumhari presence ke liye.",
  },
  {
    id: "surprise-message",
    title: "Surprise Message",
    subtitle: "Ek chhota sa secret note jo dil se aaya hai ✨",
    pointsRequired: 40,
    icon: "sparkles",
    revealTitle: "Ek Chhota Sa Secret Note 💫",
    revealMessage:
      "Kabhi-kabhi main shabdon mein acche se bol nahi paata, par sach ye hai ki tumhari ek smile mera poora din halka aur roshan kar deti hai. You matter more than you know, Silku.",
  },
  {
    id: "special-love-letter",
    title: "Special Love Letter",
    subtitle: "Bonus sweet note (Apology letter alag se hamesha open hai) 💌",
    pointsRequired: 60,
    icon: "mail",
    revealTitle: "Sirf Tumhare Liye Ek Bonus Note ❤️",
    revealMessage:
      "25 January 2018 se aaj tak, jitni bhi chhoti-badi yaadein humne saath dekhi hain, woh sab mere liye anmol hain. Main bas chahta hoon ki aane wale saal aur bhi gentle, happy aur pyaar bhare hon.",
  },
  {
    id: "date-invitation",
    title: "Date Invitation",
    subtitle: "Ek simple, pyaari si date ka card 🎀",
    pointsRequired: 80,
    icon: "calendar",
    revealTitle: "Official Date Invite — Silku & Gautam ☕",
    revealMessage:
      "Valid whenever you smile! Koi rush nahi, koi stress nahi — bas tumhari pasand ki jagah, thodi si gupshup, aur dher saara sukoon. Kab chalein?",
  },
  {
    id: "special-photo-reveal",
    title: "Special Photo Reveal",
    subtitle: "Humari real photos mein se ek special frame ka spotlight 📸",
    pointsRequired: 100,
    icon: "image",
    featuredMemoryId: "memory-24",
    revealTitle: "A Special Frame From Our Universe 📸",
    revealMessage:
      "Ye tasveer yaad dilati hai ki khushi badi cheezon mein nahi, balki saath bitaye gaye chhote-chhote lamhon mein hoti hai. ❤️",
  },
];

export interface WheelSlice {
  id: string;
  label: string;
  shortLabel: string;
  color: string;
  textColor: string;
  rewardTitle: string;
  rewardMessage: string;
  type: "hug" | "compliment" | "letter" | "memory" | "date" | "bouquet";
}

export const loveWheelSlices: WheelSlice[] = [
  {
    id: "hug",
    label: "One virtual hug",
    shortLabel: "Virtual Hug 🤗",
    color: "#fbcfe8",
    textColor: "#831843",
    rewardTitle: "Ek Warm Virtual Hug! 🤗",
    rewardMessage:
      "Aankhein band karke feel karo — ek bada sa comforting hug sirf tumhare liye, Silku. Sab theek ho jaayega. ❤️",
    type: "hug",
  },
  {
    id: "compliment",
    label: "One special compliment",
    shortLabel: "Compliment ✨",
    color: "#e9d5ff",
    textColor: "#581c87",
    rewardTitle: "Ek Special Compliment Sirf Tumhare Liye ✨",
    rewardMessage:
      "Tumhari sabse khoobsurat baat sirf tumhari smile nahi hai — woh warmth hai jo tum apne aas-paas sabko feel karaati ho. You are genuinely special, Sonal.",
    type: "compliment",
  },
  {
    id: "letter",
    label: "One surprise letter",
    shortLabel: "Surprise Note 💌",
    color: "#fce7f3",
    textColor: "#9d174d",
    rewardTitle: "Ek Chhota Sa Surprise Note 💌",
    rewardMessage:
      "Chahe din kitna bhi busy ho, mere dil ke ek chhote se kone mein tumhara naam hamesha sabse pehle likha rehta hai.",
    type: "letter",
  },
  {
    id: "memory",
    label: "One favourite memory",
    shortLabel: "Memory Reveal 📸",
    color: "#f3e8ff",
    textColor: "#6b21a8",
    rewardTitle: "Humari Ek Pyari Si Memory 📸",
    rewardMessage:
      "Dekho ye real tasveer — bina kuch kahe bhi kitna kuch yaad dila deti hai na? ❤️",
    type: "memory",
  },
  {
    id: "date",
    label: "One date invitation",
    shortLabel: "Date Invite ☕",
    color: "#ffe4e6",
    textColor: "#881337",
    rewardTitle: "Ek Sweet Date Invitation ☕❤️",
    rewardMessage:
      "Is wheel ne decide kiya hai — ek cute si coffee/ice-cream walk hum dono par pending hai! Tum bas time batao.",
    type: "date",
  },
  {
    id: "bouquet",
    label: "One virtual bouquet",
    shortLabel: "Bouquet 💐",
    color: "#ede9fe",
    textColor: "#4c1d95",
    rewardTitle: "Phoolon Ka Virtual Bouquet 💐",
    rewardMessage:
      "Lavender, pink roses, aur thodi si sunshine — ek fresh virtual bouquet meri taraf se, Silku! 🌸",
    type: "bouquet",
  },
];
