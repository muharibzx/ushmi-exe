export type WorshipCategory =
  | 'All'
  | 'Haircut'
  | 'Black & Jewelry'
  | 'Half-Face Mystery'
  | 'Mirror Selfie & Pose'
  | 'Camera Reversed'
  | 'Powerful Aura';

export const WORSHIP_CATEGORIES: WorshipCategory[] = [
  'All',
  'Haircut',
  'Black & Jewelry',
  'Half-Face Mystery',
  'Mirror Selfie & Pose',
  'Camera Reversed',
  'Powerful Aura',
];

export interface WorshipComplimentItem {
  id: number;
  category: Exclude<WorshipCategory, 'All'>;
  text: string;
}

export interface WorshipFlipCard {
  id: number;
  detailTag: string;
  frontCue: string;
  revealLine: string;
  hinglishNote: string;
}

export interface WorshipMeter {
  id: string;
  label: string;
  baseScore: number;
  displayMax: string;
  verdict: string;
}

export const WORSHIP_COMPLIMENTS: WorshipComplimentItem[] = [
  // Haircut (dark bob-style haircut with soft side sweep over forehead)
  {
    id: 1,
    category: 'Haircut',
    text: 'Yeh dark bob-style haircut tumpe itna unfairly suit krta hai k banda dekh ke sirf dekhta hi reh jaye madam.',
  },
  {
    id: 2,
    category: 'Haircut',
    text: 'Forehead pe girti hui woh soft si side sweep... sach bolun toh dil wahin haar gaya tha jab pehli baar dekha.',
  },
  {
    id: 3,
    category: 'Haircut',
    text: '“Me new haircut krwa k ayi hn” bol ke tumne koi normal update nhi diya tha, poora system hang kr diya tha.',
  },
  {
    id: 4,
    category: 'Haircut',
    text: 'Acha lga? Nahi yaar, bhttt zyada acha lga — dark bob aur yeh soft side sweep literally tumhare liye hi bane hain.',
  },
  {
    id: 5,
    category: 'Haircut',
    text: 'Itna effortless face-framing aur silky dark bob look — bina kisi try-hard filter ke bhi 100/10 lagti ho.',
  },
  {
    id: 6,
    category: 'Haircut',
    text: 'Jab woh side sweep halka sa maathe pe aati hai na Ushu, toh poori serious personality ek second me pighal jati hai.',
  },

  // Black & Jewelry (black outfit/high-neck look, delicate necklace, ring)
  {
    id: 7,
    category: 'Black & Jewelry',
    text: 'Black pehan ke itna khatarnak lagna legal hona chahiye? High-neck black outfit me tum dangerously pyaari lagti ho.',
  },
  {
    id: 8,
    category: 'Black & Jewelry',
    text: 'Black high-neck + tumhari natural grace — koi itna classy aur cute ek saath kaise lag skta hai baee.',
  },
  {
    id: 9,
    category: 'Black & Jewelry',
    text: 'Us black high-neck ke upar woh delicate sa necklace... itni subtle si detail ne poora frame luxury bana diya.',
  },
  {
    id: 10,
    category: 'Black & Jewelry',
    text: 'Haath me chhoti si ring aur gale me delicate necklace — choti choti details me bhi poori aesthetic queen lagti ho.',
  },
  {
    id: 11,
    category: 'Black & Jewelry',
    text: 'Black colour waise hi sab ka favourite hota hai, magar tumhare upar aake black khud upgrade ho jata hai.',
  },
  {
    id: 12,
    category: 'Black & Jewelry',
    text: 'Delicate necklace aur us ring pe nazar padte hi lagta hai har cheez tumne bina shor ke perfection pe rakhi hai.',
  },

  // Half-Face Mystery (phone covering half face, mystery vibe, eyes peeking)
  {
    id: 13,
    category: 'Half-Face Mystery',
    text: 'Phone se aadha chehra chhupa ke bhi poori duniya ka dhyan kheench lena — sirf Ushmi hi kr skti hai.',
  },
  {
    id: 14,
    category: 'Half-Face Mystery',
    text: 'Half-hidden face itna attractive lagta hai k banda sochta reh jaye — mystery aur cuteness ka dangerous combo.',
  },
  {
    id: 15,
    category: 'Half-Face Mystery',
    text: 'Phone ke upar se jab sirf tumhari aankhein peek krti hain na... kasam se wahi ek nazar kaafi hoti hai hosh udane ko.',
  },
  {
    id: 16,
    category: 'Half-Face Mystery',
    text: 'Aadha face chhupa hua ho phir bhi aankhon ki chamak aur vibe seedha dil tak pahunch jati hai babeee.',
  },
  {
    id: 17,
    category: 'Half-Face Mystery',
    text: 'Yeh half-face mystery vibe + black outfit dekh ke lagta hai kisi film ka sab se best aesthetic scene chal raha ho.',
  },
  {
    id: 18,
    category: 'Half-Face Mystery',
    text: 'Tumhara phone jab aadha chehra cover krta hai, toh jo hissa dikhta hai wahi sab se zyada yaad reh jata hai.',
  },

  // Mirror Selfie & Pose (grainy dark aesthetic mirror selfie, shy hand-on-cheek, tryna act cool)
  {
    id: 19,
    category: 'Mirror Selfie & Pose',
    text: 'Grainy dark aesthetic mirror selfie ho aur pose cool banane ki koshish ho — magar sach yeh hai k tum bohottt cute lag rahi ho.',
  },
  {
    id: 20,
    category: 'Mirror Selfie & Pose',
    text: 'Woh shy hand-on-cheek wala pose... tryna act cool madam, magar aapka soft side saaf pakda gaya hai.',
  },
  {
    id: 21,
    category: 'Mirror Selfie & Pose',
    text: 'Dark grainy aesthetic frame me bhi tum kisi moodboard ki real-life aesthetic queen lagti ho yk.',
  },
  {
    id: 22,
    category: 'Mirror Selfie & Pose',
    text: 'Ek haath gaal pe, doosre me phone, aur shakal pe “main bht nonchalant hn” wali koshish — 100% adorable trap hai yeh.',
  },
  {
    id: 23,
    category: 'Mirror Selfie & Pose',
    text: 'Sheesha bhi shayad blush krta hoga jab tum dark aesthetic pose bana ke mirror selfie leti ho.',
  },
  {
    id: 24,
    category: 'Mirror Selfie & Pose',
    text: 'Shy hand-on-cheek pose aur soft eyes — jitna marzi baddie ya cool act kr lo, mere liye sab se pyaari ho.',
  },

  // Camera Reversed (quality low phir bhi tum clear sab sa zyada)
  {
    id: 25,
    category: 'Camera Reversed',
    text: 'Camera quality jitni marzi low bol lo — quality low phir bhi tum clear sab sa zyada dikhti ho mujhe.',
  },
  {
    id: 26,
    category: 'Camera Reversed',
    text: '“Ignore the damn camera quality” kehti rehti ho, jabke us grain aur dim lighting ne tumhe aur zyada dreamy bana diya hai.',
  },
  {
    id: 27,
    category: 'Camera Reversed',
    text: '4K cameras fail hain tumhari is grainy mirror selfie ke aage — pixels kam hain magar charm 1000x zyada hai.',
  },
  {
    id: 28,
    category: 'Camera Reversed',
    text: 'Log ring-light aur filters lagate reh jate hain, aur madam low-quality grain me bhi sab se clear nazar aati hain.',
  },
  {
    id: 29,
    category: 'Camera Reversed',
    text: 'Focus lens pe nhi tumhari aura pe hona chahiye — is liye low quality me bhi sirf tumhi clear lagti ho.',
  },
  {
    id: 30,
    category: 'Camera Reversed',
    text: 'Agli baar camera quality ko blame mt krna madam — woh poora frame tumhari wajah se iconic lagta hai.',
  },

  // Powerful Aura (small, short, adorable, powerful aura)
  {
    id: 31,
    category: 'Powerful Aura',
    text: 'Choti si, short si, dangerously adorable — aur phir bhi pooray room aur mere dimagh pe powerful aura rakhti ho.',
  },
  {
    id: 32,
    category: 'Powerful Aura',
    text: 'Height choti ho toh kya hua, tumhari presence aur calm attitude itna bada hai k har koi notice krta hai.',
  },
  {
    id: 33,
    category: 'Powerful Aura',
    text: 'Small & short hone ke bawajood jab tum black outfit me khadi hoti ho toh poora aura main-character mode me hota hai.',
  },
  {
    id: 34,
    category: 'Powerful Aura',
    text: 'Itni cute shakal aur itni strong presence — yeh dono cheezein ek hi insaan me hona unfair advantage hai Ushu.',
  },
  {
    id: 35,
    category: 'Powerful Aura',
    text: 'Tryna act cool while being literally fun-sized perfection — gudboi roz dobara fida ho jata hai.',
  },
  {
    id: 36,
    category: 'Powerful Aura',
    text: 'Aesthetic queen sirf kapdon se nhi banti — tumhare andar ka sukoon, nazakat aur soft-but-strong aura sab kuch complete krta hai.',
  },
];

export const WORSHIP_FLIP_CARDS: WorshipFlipCard[] = [
  {
    id: 1,
    detailTag: 'Haircut Check · Dark Bob',
    frontCue: 'Dark bob-style haircut with soft side sweep over forehead',
    revealLine: 'Haircut suits you so unfairly k banda sirf dekhta reh jaye.',
    hinglishNote: 'Side sweep ne poora game hi khatam kr diya tha madam.',
  },
  {
    id: 2,
    detailTag: 'Outfit Alert · Monochrome',
    frontCue: 'Black high-neck look in dim mirror lighting',
    revealLine: 'Black on you is genuinely dangerous — effortless elegance + overload.',
    hinglishNote: 'Koi itna effortlessly classy kaise lag skta hai?',
  },
  {
    id: 3,
    detailTag: 'Fine Details · Jewelry',
    frontCue: 'Delicate necklace + minimal ring',
    revealLine: 'Bina loud show-off ke bhi har chhoti detail aesthetic perfection.',
    hinglishNote: 'Small details, maximum impact — pure aesthetic queen behavior.',
  },
  {
    id: 4,
    detailTag: 'Mystery Frame · 50% Covered',
    frontCue: 'Phone covering half face + eyes peeking softly',
    revealLine: 'Half-hidden face aur bhi zyada attractive lagta hai — woh aankhein sab bol deti hain.',
    hinglishNote: 'Mystery level 100, aur phir bhi dil seedha pighal jata hai.',
  },
  {
    id: 5,
    detailTag: 'Pose Caught · Soft Side',
    frontCue: 'Shy hand-on-cheek pose · “Tryna act cool”',
    revealLine: 'Cool act krne ke chakkar me pehle se 10x zyada cute lag rahi thin.',
    hinglishNote: 'Strict facade fail ho gaya madam, shy hand pose ne sab bata diya.',
  },
  {
    id: 6,
    detailTag: 'Camera Paradox · Low Res',
    frontCue: 'Grainy dark aesthetic mirror selfie (“ignore camera quality”)',
    revealLine: 'Quality low phir bhi tum clear sab sa zyada — pixels kabhi charm kam nhi kr skte.',
    hinglishNote: 'Har grainy frame tumhari wajah se museum piece lagta hai.',
  },
];

export const WORSHIP_METERS: WorshipMeter[] = [
  {
    id: 'bob-sweep',
    label: 'Dark Bob + Side Sweep Impact',
    baseScore: 98,
    displayMax: '100+ / 100',
    verdict: 'Unfairly flattering — side sweep over forehead officially illegal.',
  },
  {
    id: 'black-highneck',
    label: 'Black High-Neck & Necklace/Ring Aura',
    baseScore: 99,
    displayMax: 'Dangerous / 100',
    verdict: 'Classy, sleek, aur dangerously aesthetic in black.',
  },
  {
    id: 'half-face-eyes',
    label: 'Phone Half-Face Mystery & Peeking Eyes',
    baseScore: 97,
    displayMax: '999 / 100',
    verdict: 'Aadha chehra chhupa ke bhi poora hosh uda dene wala frame.',
  },
  {
    id: 'shy-cool-paradox',
    label: 'Shy Hand-on-Cheek vs Tryna Act Cool',
    baseScore: 96,
    displayMax: 'Pure Cute',
    verdict: 'Cool banne ki full acting, par cute-o-meter phat gaya.',
  },
  {
    id: 'camera-clarity',
    label: 'Low-Res Grainy Cam Clarity Paradox',
    baseScore: 100,
    displayMax: 'Clearer Than 4K',
    verdict: 'Quality low phir bhi tum clear sab sa zyada dikhti ho.',
  },
];

export const MIRROR_OBSERVATION_TRAITS = [
  'Dark bob + side sweep',
  'Black high-neck look',
  'Delicate necklace & ring',
  'Half-face phone + peeking eyes',
  'Shy hand-on-cheek pose',
  'Grainy low-res clear queen',
];
