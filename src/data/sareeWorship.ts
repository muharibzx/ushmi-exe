export type SareeCategory =
  | 'All'
  | 'Green Saree & Border'
  | 'Glasses & Smart Look'
  | 'Bindi, Bangles & Pendant'
  | 'Pose & Messy Hair'
  | 'Cat Guard Contrast'
  | 'Traditional Royalty';

export const SAREE_CATEGORIES: SareeCategory[] = [
  'All',
  'Green Saree & Border',
  'Glasses & Smart Look',
  'Bindi, Bangles & Pendant',
  'Pose & Messy Hair',
  'Cat Guard Contrast',
  'Traditional Royalty',
];

export interface SareeComplimentItem {
  id: number;
  category: Exclude<SareeCategory, 'All'>;
  text: string;
}

export interface SareeFlipCard {
  id: number;
  detailTag: string;
  frontCue: string;
  revealLine: string;
  hinglishNote: string;
}

export interface SareeMeter {
  id: string;
  label: string;
  baseScore: number;
  displayMax: string;
  verdict: string;
}

export const SAREE_COMPLIMENTS: SareeComplimentItem[] = [
  // Green Saree & Gold/Beige Border + Dark Green Blouse
  {
    id: 1,
    category: 'Green Saree & Border',
    text: 'Green saree with gold-beige embroidered border aur dark green blouse... madam aapne poore internet aur mere dimagh pe qabza kr liya.',
  },
  {
    id: 2,
    category: 'Green Saree & Border',
    text: 'Saree on you looks genuinely royal — dark green blouse aur woh gold-beige border itna graceful lagta hai k nazar na hate.',
  },
  {
    id: 3,
    category: 'Green Saree & Border',
    text: 'Green colour kabhi itna dangerous nahi laga tha jab tak tumhe us embroidered saree aur dark green blouse me nahi dekha.',
  },
  {
    id: 4,
    category: 'Green Saree & Border',
    text: 'Woh gold-beige embroidery border aur deep green drape tumpe aise baitha hai jaise kisi classic painting se nikli ho.',
  },
  {
    id: 5,
    category: 'Green Saree & Border',
    text: 'Log mehenge filters dhoondte rehte hain, aur tum ek green saree me aakar poora level set kr deti ho madam.',
  },
  {
    id: 6,
    category: 'Green Saree & Border',
    text: 'Dark green blouse ke saath woh rich embroidered border — literally royal simplicity ki definition ho tum.',
  },

  // Glasses & Smart Dangerous Look
  {
    id: 7,
    category: 'Glasses & Smart Look',
    text: 'Saree ke saath glasses?? Yeh combination itna smart aur dangerous hai k banda behosh hone wala ho jaye.',
  },
  {
    id: 8,
    category: 'Glasses & Smart Look',
    text: 'Glasses pehan ke tum itni sharp aur dangerously attractive lagti ho k lagta hai abhi lecture bhi de dogi aur dil bhi jeet logi.',
  },
  {
    id: 9,
    category: 'Glasses & Smart Look',
    text: 'Traditional saree aur modern glasses ka yeh contrast — sirf Ushu hi isko itne effortlessly pull off kr skti hai.',
  },
  {
    id: 10,
    category: 'Glasses & Smart Look',
    text: 'Glasses ke peeche se woh soft serious expression... smart bhi, composed bhi, aur bohottt zyada pyaari bhi.',
  },
  {
    id: 11,
    category: 'Glasses & Smart Look',
    text: 'Koi itna scholarly aur royal ek hi frame me kaise lag skta hai? Glasses officially tumhare power-ups hain.',
  },
  {
    id: 12,
    category: 'Glasses & Smart Look',
    text: 'Serious look + glasses = poori classroom aur mere dimagh dono pe instant authority madam.',
  },

  // Bindi, Bangles & Round Pendant
  {
    id: 13,
    category: 'Bindi, Bangles & Pendant',
    text: 'Choti si bindi maathe pe... bas ek dot ne poora look itna soft aur ethereal bana diya k shabd kam pad gaye.',
  },
  {
    id: 14,
    category: 'Bindi, Bangles & Pendant',
    text: 'Haathon me green bangles aur gale me woh long necklace with round pendant — har detail khud me ek kavita lagti hai.',
  },
  {
    id: 15,
    category: 'Bindi, Bangles & Pendant',
    text: 'Small bindi, green choodiyan, aur long necklace ka round pendant — bina shor ke bhi 100/10 traditional grace.',
  },
  {
    id: 16,
    category: 'Bindi, Bangles & Pendant',
    text: 'Jab green saree ke saath matching green bangles dikhti hain na, toh choti choti cheezon se pyaar aur badh jata hai.',
  },
  {
    id: 17,
    category: 'Bindi, Bangles & Pendant',
    text: 'Woh long necklace aur uska round pendant dark green blouse pe itna classy lagta hai k lagta hai har cheez tumhare liye bani hai.',
  },
  {
    id: 18,
    category: 'Bindi, Bangles & Pendant',
    text: 'Ek choti si bindi aur kalaiyon me green bangles — tumhari nazakat dekh ke banda sirf muskura skta hai babeee.',
  },

  // Pose, Short Messy Dark Hair & Soft Serious Expression
  {
    id: 19,
    category: 'Pose & Messy Hair',
    text: 'Short messy dark hair aur hand behind head wala confident pose — attitude bhi full aur aesthetic bhi peak pe.',
  },
  {
    id: 20,
    category: 'Pose & Messy Hair',
    text: 'Haath sar ke peeche rakh ke woh confident pose dena aur halka sa soft serious expression... dangerously iconic lagti ho.',
  },
  {
    id: 21,
    category: 'Pose & Messy Hair',
    text: 'Short messy dark baalon me bhi tum itni effortless lagti ho k lagta hai kisi ko mehnat krne ki zaroorat hi nhi thi.',
  },
  {
    id: 22,
    category: 'Pose & Messy Hair',
    text: 'Soft serious expression rakh ke tum sochti ho strict lag rahi ho — jabke asliyat yeh hai k aankhein phir bhi softness bol rahi hain.',
  },
  {
    id: 23,
    category: 'Pose & Messy Hair',
    text: 'Hand behind head wala yeh boss-queen attitude pose dekh ke lagta hai poori duniya sirf side characters hai.',
  },
  {
    id: 24,
    category: 'Pose & Messy Hair',
    text: 'Messy dark short hair aur woh calm serious nazar — grain waale dark aesthetic edit me literally cinema lagti ho.',
  },

  // Cat Guard Sticker Contrast
  {
    id: 25,
    category: 'Cat Guard Contrast',
    text: 'Itni royal green saree aur glasses pehan ke bhi gale ke paas ek chota sa cat sticker lagaya hua hai — kya billu guard pe baitha hai madam?',
  },
  {
    id: 26,
    category: 'Cat Guard Contrast',
    text: 'Ek taraf serious royal saree attitude, doosri taraf neck pe small cat edit — yeh cute contrast mera poora dil le gaya.',
  },
  {
    id: 27,
    category: 'Cat Guard Contrast',
    text: 'Abee sunoo woh choti si billi tumhare neck pe bodyguard bani baithi hai kya? Security tight rakhi hai bishshshs!',
  },
  {
    id: 28,
    category: 'Cat Guard Contrast',
    text: 'Grainy aesthetic edit ke beech me ek tiny cat sticker — itni cute cheez aur sirf Ushmi hi soch skti thi.',
  },
  {
    id: 29,
    category: 'Cat Guard Contrast',
    text: 'Serious expression + guard cat at the neck = 100% lethal royal energy with 100% hidden marshmallow energy.',
  },
  {
    id: 30,
    category: 'Cat Guard Contrast',
    text: 'Woh guard cat bhi shayad bol raha hoga “bhai door se hi tareef kr lo, madam aaj full royal mode me hain.”',
  },

  // Traditional Royalty & Unfair Look
  {
    id: 31,
    category: 'Traditional Royalty',
    text: 'Tumhara yeh traditional look itna unfair hai yk — green saree, bindi, bangles, aur woh attitude pose sab pe bhaari hai.',
  },
  {
    id: 32,
    category: 'Traditional Royalty',
    text: 'Sach bolun toh saree me tum kisi purane daur ki rani lagti ho jo aaj bhi glasses laga ke sab ko roast kr skti hai.',
  },
  {
    id: 33,
    category: 'Traditional Royalty',
    text: 'Grainy low-light aesthetic ho ya high-resolution — traditional green saree me tumhari presence sab se zyada chamakti hai.',
  },
  {
    id: 34,
    category: 'Traditional Royalty',
    text: 'Small, short, glasses wali cutie jo green saree pehan ke seedha royal aura le aati hai — totally unfair advantage Ushu.',
  },
  {
    id: 35,
    category: 'Traditional Royalty',
    text: 'Ab jab bhi koi traditional aesthetic ka zikr krega, mere dimagh me bas green saree, small bindi, aur woh guard cat aayegi.',
  },
  {
    id: 36,
    category: 'Traditional Royalty',
    text: 'Itni dignity, itni nazakat, aur itni effortless khoobsurti — gudboi sirf “Mera dil khush ho gya” bol ke reh jata hai.',
  },
];

export const SAREE_FLIP_CARDS: SareeFlipCard[] = [
  {
    id: 1,
    detailTag: 'Royal Drape · Emerald & Gold',
    frontCue: 'Green saree with gold/beige embroidered border + dark green blouse',
    revealLine: 'Saree on you looks straight-up royal — poori frame me graceful overload.',
    hinglishNote: 'Traditional look itna unfair kaise ho skta hai madam?',
  },
  {
    id: 2,
    detailTag: 'Sharp Intelligence · Framed',
    frontCue: 'Glasses + soft serious expression',
    revealLine: 'Glasses make you look smart and dangerously attractive at the same time.',
    hinglishNote: 'Serious facade bhi cute lagta hai jab tum glasses se dekhti ho.',
  },
  {
    id: 3,
    detailTag: 'Classic Grace · Micro Details',
    frontCue: 'Small bindi + short messy dark hair',
    revealLine: 'Choti si bindi aur messy short baal — bina kisi effort ke peak aesthetic.',
    hinglishNote: 'Yeh ek choti bindi poore frame ki jaan ban gyi.',
  },
  {
    id: 4,
    detailTag: 'Ornaments · Green & Pendant',
    frontCue: 'Green bangles + long necklace with round pendant',
    revealLine: 'Matching green choodiyan aur round pendant — elegance level unmatched.',
    hinglishNote: 'Har ornament bilkul sahi jagah aur sahi andaaz me.',
  },
  {
    id: 5,
    detailTag: 'Boss Aura · Attitude Pose',
    frontCue: 'Hand behind head confident pose',
    revealLine: 'Confident attitude pose ne saabit kr diya k small hoke bhi aura sab se bada hai.',
    hinglishNote: 'Queen energy bina ek word bole bhi dikh rahi hai.',
  },
  {
    id: 6,
    detailTag: 'Playful Contrast · Bodyguard',
    frontCue: 'Grainy aesthetic edit with small cat sticker at neck',
    revealLine: 'Royal saree look ke saath chota sa billu sticker guarding your neck — peak cute contrast!',
    hinglishNote: 'Billu guard duty pe hai taake koi zyada nazar na lagaye Mwhehehehhe.',
  },
];

export const SAREE_METERS: SareeMeter[] = [
  {
    id: 'royal-drape',
    label: 'Green Saree & Gold/Beige Border Royalty',
    baseScore: 99,
    displayMax: 'Royal / 100',
    verdict: 'Dark green blouse + gold-beige embroidery = pure timeless royalty.',
  },
  {
    id: 'glasses-danger',
    label: 'Glasses Smart-Dangerous Factor',
    baseScore: 98,
    displayMax: '999 / 100',
    verdict: 'Academic topper + heart-stealer combo in one glance.',
  },
  {
    id: 'bindi-bangles-pendant',
    label: 'Small Bindi, Green Bangles & Round Pendant Grace',
    baseScore: 97,
    displayMax: 'Ethereal',
    verdict: 'Har traditional accessory ek doosre ko quietly complete kr rahi hai.',
  },
  {
    id: 'attitude-pose',
    label: 'Hand-Behind-Head Pose & Short Messy Hair',
    baseScore: 96,
    displayMax: 'Unfairly Cool',
    verdict: 'Soft serious look ke saath yeh attitude pose genuinely dangerous hai.',
  },
  {
    id: 'cat-guard',
    label: 'Neck Guard Cat Sticker Protection Level',
    baseScore: 100,
    displayMax: 'Cat Certified',
    verdict: 'Grainy edit + tiny cat sticker guarding the queen — cuteness overload!',
  },
];

export const SAREE_TRAITS = [
  'Green saree + gold/beige border',
  'Dark green blouse + round pendant',
  'Glasses + soft serious look',
  'Small bindi + green bangles',
  'Short messy dark hair + hand behind head',
  'Grainy edit + neck guard cat sticker',
];
