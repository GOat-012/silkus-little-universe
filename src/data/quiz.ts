// Editable quiz & game data for Silku's Little Universe.
// NOTE: Replace placeholder answers marked with [Editable] with your real personal answers
// whenever you want — no personal facts have been invented.

export interface KnowGautamQuestion {
  id: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  hint: string;
  feedbackCorrect: string;
  feedbackWrong: string;
}

export const knowGautamQuestions: KnowGautamQuestion[] = [
  {
    id: "q1",
    question: "Humari kahaani ka sabse special din kaunsa hai?",
    options: [
      "25 January 2018 ❤️",
      "14 February 2019",
      "1 January 2020",
      "15 August 2018",
    ],
    correctIndex: 0,
    hint: "Woh date jo humare dashboard counter ke bilkul start mein likhi hai.",
    feedbackCorrect: "Bilkul sahi, Silku! 25 January 2018 humesha dil ke paas rahega. ❤️",
    feedbackWrong: "Close! Correct date hai 25 January 2018 — jab humari kahaani shuru hui thi. ❤️",
  },
  {
    id: "q2",
    question: "Gautam tumhe sabse zyada kis pyare naam se bulata hai?",
    options: ["Chhoti", "Silku", "Barbie", "Moon"],
    correctIndex: 1,
    hint: "Is pure universe ka naam hi unke naam par hai.",
    feedbackCorrect: "Haanji! Silku — sabse pyara naam. 🥰",
    feedbackWrong: "Arre! Is universe ki star toh Silku hi hai na. ✨",
  },
  {
    id: "q3",
    question:
      "[Editable] Gautam ka sabse favourite mood jab woh tumhare saath hota hai kya hota hai?",
    options: [
      "Tumhari hasi sun kar khush rehna",
      "Chup-chaap phone chalana",
      "Jaldi ghar bhaagna",
      "Kisi se baat na karna",
    ],
    correctIndex: 0,
    hint: "Tumhari smile hi sabse bada magic hai.",
    feedbackCorrect: "100% sach! Tumhari ek smile din bana deti hai. ❤️",
    feedbackWrong: "Sach toh ye hai ki tumhari hasi dekh kar hi sab accha lagta hai. 💕",
  },
  {
    id: "q4",
    question:
      "[Editable] Jab Gautam se koi galti ho jaati hai, toh woh sabse zyada kya chahta hai?",
    options: [
      "Baat ko ignore kar dena",
      "Tumhari baat dhyan se sunna aur improve karna",
      "Bahane banana",
      "Bas sorry likh kar bhool jaana",
    ],
    correctIndex: 1,
    hint: "Apology letter mein bhi yahi likha hai.",
    feedbackCorrect: "Bilkul sahi — sirf sorry nahi, actions se dikhana zaroori hai. 🤍",
    feedbackWrong: "Nahi Silku, Gautam sach mein tumhari baat sunna aur behtar banna chahta hai. 💌",
  },
  {
    id: "q5",
    question:
      "[Editable] Agar humare paas ek din ke liye time machine hoti, toh Gautam kya choose karta?",
    options: [
      "School wale carefree din phir se jeena",
      "Exam hall mein wapas jaana",
      "Monday morning assembly miss karna",
      "Homework dubara likhna",
    ],
    correctIndex: 0,
    hint: "Woh hasi, woh masti, aur woh chhote-chhote school moments.",
    feedbackCorrect: "Yes! Woh school wale din aur tumhare saath woh carefree moments. 🎒❤️",
    feedbackWrong: "Exam hall kaun choose karega! School wale carefree din hi best the. 🎒",
  },
  {
    id: "q6",
    question:
      "[Editable] Gautam ke liye is poori website ka sabse bada reward kya hai?",
    options: [
      "High score banana",
      "Saare stars collect karna",
      "Sonal (Silku) ki ek pyaari si smile ❤️",
      "Game jeetna",
    ],
    correctIndex: 2,
    hint: "Final surprise mein bhi yahi line likhi hai.",
    feedbackCorrect: "Always you, Silku. My favourite reward will always be YOU. ❤️",
    feedbackWrong: "High scores toh sirf bahana hain — asli reward toh tum ho! ❤️",
  },
];

export interface GuessMemoryRound {
  id: string;
  memoryId: string;
  prompt: string;
  // Editable options — Gautam can replace these with exact real memory captions anytime.
  options: [string, string, string, string];
  correctIndex: number;
  revealNote: string;
}

export const guessMemoryRounds: GuessMemoryRound[] = [
  {
    id: "gm-1",
    memoryId: "memory-01",
    prompt: "Is pyari si photo ke liye sabse best line kaunsi hogi? (Editable caption)",
    options: [
      "Ek aisa moment jahan sab kuch natural aur warm lagta hai ❤️",
      "Monday subah 6 baje ki neend",
      "Maths ke period ka dar",
      "Traffic jam mein phanse hue",
    ],
    correctIndex: 0,
    revealNote: "Kuch photos bina kisi filter ke bhi dil ko chhoo jaati hain. ✨",
  },
  {
    id: "gm-2",
    memoryId: "memory-08",
    prompt: "Is frame ko dekh kar sabse pehla khayal kya aata hai? (Editable caption)",
    options: [
      "Bas aise hi saath rehne ka sukoon 💕",
      "Assignment submission ki tension",
      "Alarm bajne ki awaaz",
      "Bus chhoot jaane ka darr",
    ],
    correctIndex: 0,
    revealNote: "Saath hona hi sabse khoobsurat ehsaas hota hai. 🌸",
  },
  {
    id: "gm-3",
    memoryId: "memory-13",
    prompt: "Is memory ke liye ek cute Hinglish caption chuno: (Editable caption)",
    options: [
      "Chhoti si memory, par smile bahut badi 😊",
      "Library mein bilkul silence",
      "Syllabus complete karne ki race",
      "Chai thandi ho gayi",
    ],
    correctIndex: 0,
    revealNote: "Chhote moments hi baad mein sabse bade treasures ban jaate hain. 💫",
  },
  {
    id: "gm-4",
    memoryId: "memory-21",
    prompt: "Is snapshot ka asli vibe kya kehta hai? (Editable caption)",
    options: [
      "Always better together — Silku & Gautam ❤️",
      "Sunday ki boring shaam",
      "Phone ki battery 1%",
      "Baarish mein chhata bhool gaye",
    ],
    correctIndex: 0,
    revealNote: "Har frame mein apni ek alag hi kahani chhupi hoti hai. 📸",
  },
  {
    id: "gm-5",
    memoryId: "memory-25",
    prompt: "Is photo ko dekh kar kaunsa mood match karta hai? (Editable caption)",
    options: [
      "Dil ke kareeb ek pyari si yaad ✨",
      "Subah uthne ka man nahi",
      "Umbrella ulta ho gaya",
      "Wi-Fi disconnect ho gaya",
    ],
    correctIndex: 0,
    revealNote: "Ye saari tasveerein humari chhoti si duniya ka hissa hain. 💜",
  },
];

export interface SchoolMiniQuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  note: string;
}

export const schoolDiaryQuiz: SchoolMiniQuizQuestion[] = [
  {
    id: "sq-1",
    question: "School ke dinon ki sabse khaas baat kya hoti thi?",
    options: [
      "Woh bina fikar ki hasi aur chhoti-chhoti khushiyan",
      "Sirf heavy school bags",
      "Roz ke tests",
    ],
    correctIndex: 0,
    note: "Sach mein... woh carefree moments aaj bhi sabse zyada yaad aate hain. 🎒",
  },
  {
    id: "sq-2",
    question: "25 January 2018 ke baad se kya badal gaya?",
    options: [
      "Normal se din humari kahaani ke special hisse ban gaye ❤️",
      "Kuch bhi khaas nahi hua",
      "Sirf calendar badla",
    ],
    correctIndex: 0,
    note: "Us din se ek chhoti si duniya shuru hui thi. ✨",
  },
  {
    id: "sq-3",
    question: "Past wapas nahi aa sakta, toh hum kya kar sakte hain?",
    options: [
      "Present mein wohi happiness phir se create kar sakte hain 💕",
      "Bas purani baatein soch kar udas ho sakte hain",
      "Kuch nahi kar sakte",
    ],
    correctIndex: 0,
    note: "Yahi toh promise hai — naye happy moments saath banana! 🌷",
  },
];
