// Editable School Days Diary chapters and hidden love notes.
// Unknown school events, teachers, or locations are intentionally NOT invented.

export interface DiaryChapter {
  id: string;
  chapterLabel: string;
  title: string;
  leadQuote?: string;
  paragraphs: string[];
  doodleType: "notebook" | "pencil" | "polaroid" | "paperplane" | "stars";
  featuredMemoryIds: string[];
  hiddenNote: {
    envelopeLabel: string;
    message: string;
  };
  editablePromptHint?: string;
}

export const schoolDiaryConfig = {
  title: "Back to Our School Days 🎒",
  subtitle: "Kaash woh school wale din phir se jee paate...",
  finalButtonLabel: "Chalo phir se school days jeete hain ❤️",
  finalRevealLines: [
    "Time machine toh nahi hai mere paas, Silku...",
    "Lekin tumhare saath waise hi chhote-chhote happy moments dobara create karne ka promise zaroor hai.",
  ],
  nextMemoriesButtonLabel: "Let's Make New Memories ❤️",
};

export const schoolDiaryChapters: DiaryChapter[] = [
  {
    id: "chapter-1",
    chapterLabel: "CHAPTER 1 — THE BEGINNING",
    title: "Jahan se humari kahaani shuru hui...",
    leadQuote:
      "25 January 2018... ek aisi date jo humari kahaani ka special hissa ban gayi.",
    paragraphs: [
      "Kabhi socha nahi tha ki ek chhoti si date itne saalon baad bhi dil mein itni pyaari si warmth le kar aayegi.",
      "Us din ke baad se zindagi ke chhote-chhote din bhi special lagne lage.",
    ],
    doodleType: "notebook",
    featuredMemoryIds: ["memory-02", "memory-04"],
    hiddenNote: {
      envelopeLabel: "Chhoti si slip #1 (Tap to open 💌)",
      message:
        "25 Jan 2018 — jab bhi is date ko dekhta hoon, ek pyaari si smile apne aap aa jaati hai. ❤️",
    },
  },
  {
    id: "chapter-2",
    chapterLabel: "CHAPTER 2 — SCHOOL WALE DIN",
    title: "Woh Masoom Si Masti",
    leadQuote:
      "Woh chhoti-chhoti baatein, woh hasi, woh masti aur woh carefree moments...",
    paragraphs: [
      "Us waqt shayad humein realise bhi nahi hota tha ki ye normal se moments ek din itni beautiful memories ban jayenge.",
      "Bina kisi badi tension ke bas hansna, chhoti baaton par khush ho jaana — kitna simple aur pyara waqt tha woh.",
    ],
    doodleType: "pencil",
    featuredMemoryIds: ["memory-05", "memory-09"],
    hiddenNote: {
      envelopeLabel: "Notebook ke beech chhupa note ✏️",
      message:
        "Gautam yahan tumhari koi real school memory line add kar sakta hai (src/data/schoolDiary.ts mein editable hai). 💕",
    },
    editablePromptHint: "Gautam can add real school memories here in src/data/schoolDiary.ts.",
  },
  {
    id: "chapter-3",
    chapterLabel: "CHAPTER 3 — OUR LITTLE WORLD",
    title: "Humari Chhoti Si Duniya",
    leadQuote:
      "Kuch moments bahut chhote hote hain, lekin unki memories humare dil mein hamesha rehti hain.",
    paragraphs: [
      "In real tasveeron ko dekho — har frame mein ek ehsaas hai, ek saath bitaya hua lamha hai.",
      "Chahe waqt kitna bhi aage badh jaaye, dil ke scrapbook mein ye pages hamesha fresh rahenge.",
    ],
    doodleType: "polaroid",
    featuredMemoryIds: ["memory-08", "memory-10", "memory-13", "memory-14"],
    hiddenNote: {
      envelopeLabel: "Polaroid ke peeche likha note 📸",
      message:
        "Har photo ke peeche ek hi feeling hai — tumhara saath hona sabse accha lagta hai. ❤️",
    },
  },
  {
    id: "chapter-4",
    chapterLabel: "CHAPTER 4 — IF WE COULD LIVE IT AGAIN",
    title: "Kaash Phir Se...",
    leadQuote:
      "Kabhi-kabhi dil karta hai ki hum phir se wahi school wale din jee paate...",
    paragraphs: [
      "Wahi hasi, wahi masti, wahi chhoti-chhoti khushiyan aur wahi carefree life.",
      "Past toh wapas nahi aa sakta, lekin shayad hum apni present life mein woh happiness dobara create kar sakte hain.",
    ],
    doodleType: "paperplane",
    featuredMemoryIds: ["memory-18", "memory-19"],
    hiddenNote: {
      envelopeLabel: "Paper plane message ✈️",
      message:
        "Chalo aaj bhi thoda sa waise hi bina soche muskurate hain, jaise pehle muskurate the. 🌸",
    },
  },
  {
    id: "chapter-5",
    chapterLabel: "CHAPTER 5 — OUR STORY IS STILL GOING",
    title: "Abhi Bahut Kuch Baaki Hai",
    leadQuote: "Humari kahaani abhi khatam nahi hui hai, Silku.",
    paragraphs: [
      "Abhi bahut saari memories create karni hain, bahut saari jagah jaana hai, bahut hasna hai aur bahut saare beautiful moments jeene hain.",
      "Main bas chahta hoon ki har naye chapter mein tumhara haath mere haath mein ho.",
    ],
    doodleType: "stars",
    featuredMemoryIds: ["memory-21", "memory-24"],
    hiddenNote: {
      envelopeLabel: "Diary ka aakhri secret note ✨",
      message:
        "Silku, tum mere liye sirf ek yaad nahi ho — tum mera aaj aur mera kal dono ho. ❤️",
    },
  },
];
