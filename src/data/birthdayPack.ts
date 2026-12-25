export interface LanguageFlower {
  id: number;
  language: string;
  nativeScript: string;
  transliteration: string;
  meaning: string;
  flowerName: string;
  color: string;
}

export interface ReasonCard {
  id: number;
  title: string;
  reason: string;
  tag: string;
}

export interface PoemItem {
  id: string;
  title: string;
  subtitle: string;
  stanzas: string[];
}

export interface WorldWish {
  id: number;
  language: string;
  nativeScript: string;
  transliteration: string;
  meaning: string;
  region: string;
}

export interface BalloonMessage {
  id: number;
  color: string;
  cue: string;
  message: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface WouldYouRatherItem {
  id: number;
  prompt: string;
  optionA: string;
  optionB: string;
  muharibReactionA: string;
  muharibReactionB: string;
}

export interface PlaylistCategory {
  id: string;
  title: string;
  subtitle: string;
  vibe: string;
  songs: { title: string; artist: string; note: string }[];
}

export interface GratitudeCard {
  id: number;
  title: string;
  text: string;
  tag: string;
}

export interface FutureDreamCard {
  id: number;
  title: string;
  description: string;
  seasonOrDetail: string;
}

export interface LittleThingItem {
  id: number;
  trait: string;
  muharibObservation: string;
  verdict: string;
}

export interface BucketListItem {
  id: number;
  category: string;
  item: string;
  note: string;
}

export interface MemoryChapter {
  id: number;
  title: string;
  era: string;
  paragraphs: string[];
  keepsakeQuote: string;
}

// 64 Languages in Exact Prompt Order with Native Script
export const FLOWER_GARDEN_LANGUAGES: LanguageFlower[] = [
  { id: 1, language: 'English', nativeScript: 'I love you', transliteration: 'I love you', meaning: 'I love you', flowerName: 'White Rose', color: '#FFF9F0' },
  { id: 2, language: 'French', nativeScript: "Je t'aime", transliteration: "Je t'aime", meaning: 'I love you', flowerName: 'Fleur-de-lis', color: '#E8D5BB' },
  { id: 3, language: 'Spanish', nativeScript: 'Te quiero', transliteration: 'Te quiero', meaning: 'I care for / love you', flowerName: 'Dahlia', color: '#C5A477' },
  { id: 4, language: 'Portuguese', nativeScript: 'Eu te amo', transliteration: 'Eu te amo', meaning: 'I love you', flowerName: 'Orchid', color: '#E5D0CC' },
  { id: 5, language: 'Italian', nativeScript: 'Ti amo', transliteration: 'Ti amo', meaning: 'I love you deeply', flowerName: 'Lily', color: '#F8F1E7' },
  { id: 6, language: 'German', nativeScript: 'Ich liebe dich', transliteration: 'Ich liebe dich', meaning: 'I love you', flowerName: 'Edelweiss', color: '#E9E4DC' },
  { id: 7, language: 'Dutch', nativeScript: 'Ik hou van jou', transliteration: 'Ik hou van jou', meaning: 'I hold of you / love you', flowerName: 'Tulip', color: '#E6D7C3' },
  { id: 8, language: 'Swedish', nativeScript: 'Jag älskar dig', transliteration: 'Jag alskar dig', meaning: 'I love you', flowerName: 'Bluebell', color: '#D9DFE5' },
  { id: 9, language: 'Norwegian', nativeScript: 'Jeg elsker deg', transliteration: 'Jeg elsker deg', meaning: 'I love you', flowerName: 'Heather', color: '#DEC8D3' },
  { id: 10, language: 'Danish', nativeScript: 'Jeg elsker dig', transliteration: 'Jeg elsker dig', meaning: 'I love you', flowerName: 'Marguerite Daisy', color: '#FAF6ED' },
  { id: 11, language: 'Finnish', nativeScript: 'Rakastan sinua', transliteration: 'Rakastan sinua', meaning: 'I love you', flowerName: 'Lily of the Valley', color: '#F3EFEA' },
  { id: 12, language: 'Icelandic', nativeScript: 'Ég elska þig', transliteration: 'Eg elska thig', meaning: 'I love you', flowerName: 'Arctic Poppy', color: '#F4ECE1' },
  { id: 13, language: 'Greek', nativeScript: "Σ' αγαπώ", transliteration: "S'agapo", meaning: 'I love you with devotion', flowerName: 'Olive Blossom', color: '#D4DDD3' },
  { id: 14, language: 'Russian', nativeScript: 'Я тебя люблю', transliteration: 'Ya tebya lyublyu', meaning: 'I love you', flowerName: 'Chamomile', color: '#F9F5EC' },
  { id: 15, language: 'Ukrainian', nativeScript: 'Я тебе кохаю', transliteration: 'Ya tebe kokhayu', meaning: 'I cherish / love you', flowerName: 'Sunflower Petal', color: '#EBDCB9' },
  { id: 16, language: 'Polish', nativeScript: 'Kocham cię', transliteration: 'Kocham cie', meaning: 'I love you', flowerName: 'Red Poppy', color: '#E2C7C3' },
  { id: 17, language: 'Czech', nativeScript: 'Miluji tě', transliteration: 'Miluji te', meaning: 'I love you', flowerName: 'Linden Blossom', color: '#EFE7DA' },
  { id: 18, language: 'Romanian', nativeScript: 'Te iubesc', transliteration: 'Te iubesc', meaning: 'I love you', flowerName: 'Peony', color: '#E7D0D8' },
  { id: 19, language: 'Urdu', nativeScript: 'میں تم سے محبت کرتا ہوں', transliteration: 'Main tum se mohabbat karta hoon', meaning: 'I love you from the depths of my soul', flowerName: 'Motia Jasmine', color: '#FFFBF2' },
  { id: 20, language: 'Hindi', nativeScript: 'मैं तुमसे प्यार करता हूँ', transliteration: 'Main tumse pyaar karta hoon', meaning: 'I love you with all my heart', flowerName: 'Marigold', color: '#EAD7B7' },
  { id: 21, language: 'Punjabi', nativeScript: 'ਮੈਂ ਤੈਨੂੰ ਪਿਆਰ ਕਰਦਾ ਹਾਂ', transliteration: 'Main tainu pyaar karda haan', meaning: 'I love you truthfully', flowerName: 'Phulkari Rose', color: '#DEC8BA' },
  { id: 22, language: 'Bengali', nativeScript: 'আমি তোমাকে ভালোবাসি', transliteration: 'Ami tomake bhalobashi', meaning: 'I love you endlessly', flowerName: 'Shiuli Blossom', color: '#FBF5EE' },
  { id: 23, language: 'Tamil', nativeScript: 'நான் உன்னை காதலிக்கிறேன்', transliteration: 'Naan unnai kaadhalikkiren', meaning: 'I love you', flowerName: 'Kurunji Flower', color: '#D5CCD8' },
  { id: 24, language: 'Telugu', nativeScript: 'నేను నిన్ను ప్రేమిస్తున్నాను', transliteration: 'Nenu ninnu premistunnanu', meaning: 'I love you with devotion', flowerName: 'Lotus', color: '#E8D4DC' },
  { id: 25, language: 'Kannada', nativeScript: 'ನಾನು ನಿನ್ನನ್ನು ಪ್ರೀತಿಸುತ್ತೇನೆ', transliteration: 'Naanu ninnannu preetisuttene', meaning: 'I love you tenderly', flowerName: 'Sampige', color: '#EEDCB8' },
  { id: 26, language: 'Malayalam', nativeScript: 'ഞാൻ നിന്നെ സ്നേഹിക്കുന്നു', transliteration: 'Njaan ninne snehikkunnu', meaning: 'I love you gently', flowerName: 'Kanikonna', color: '#EAD9B6' },
  { id: 27, language: 'Gujarati', nativeScript: 'હું તને પ્રેમ કરું છું', transliteration: 'Hu tane prem karu chhu', meaning: 'I love you', flowerName: 'Mogra', color: '#FAF4E8' },
  { id: 28, language: 'Nepali', nativeScript: 'म तिमीलाई माया गर्छु', transliteration: 'Ma timilai maya garchhu', meaning: 'I love you truly', flowerName: 'Rhododendron', color: '#E3C3C7' },
  { id: 29, language: 'Sinhala', nativeScript: 'මම ඔයාට ආදරෙයි', transliteration: 'Mama oyata adarei', meaning: 'I love you sweetly', flowerName: 'Blue Water Lily', color: '#D4DBE6' },
  { id: 30, language: 'Pashto', nativeScript: 'زه تا سره مینه لرم', transliteration: 'Za ta sara meena laram', meaning: 'I hold love for you', flowerName: 'Mountain Tulip', color: '#EAD0CE' },
  { id: 31, language: 'Mandarin', nativeScript: '我爱你', transliteration: 'Wo ai ni', meaning: 'I love you', flowerName: 'Plum Blossom', color: '#E6CBD4' },
  { id: 32, language: 'Cantonese', nativeScript: '我愛你', transliteration: 'Ngo oi nei', meaning: 'I love you', flowerName: 'Bauhinia', color: '#DFC6D1' },
  { id: 33, language: 'Japanese', nativeScript: '愛してる', transliteration: 'Aishiteru', meaning: 'I love you deeply', flowerName: 'Sakura Petal', color: '#F7E7EC' },
  { id: 34, language: 'Korean', nativeScript: '사랑해', transliteration: 'Saranghae', meaning: 'I love you', flowerName: 'Rose of Sharon', color: '#E8D9DE' },
  { id: 35, language: 'Vietnamese', nativeScript: 'Anh yêu em', transliteration: 'Anh yeu em', meaning: 'I love you', flowerName: 'Lotus Blossom', color: '#E7CFD5' },
  { id: 36, language: 'Thai', nativeScript: 'ฉันรักคุณ', transliteration: 'Chan rak khun', meaning: 'I love you', flowerName: 'Ratchaphruek', color: '#ECE0C0' },
  { id: 37, language: 'Indonesian', nativeScript: 'Aku cinta kamu', transliteration: 'Aku cinta kamu', meaning: 'I love you', flowerName: 'Melati Putih', color: '#FCF8EE' },
  { id: 38, language: 'Malay', nativeScript: 'Saya cintakan awak', transliteration: 'Saya cintakan awak', meaning: 'I love you sincerely', flowerName: 'Bunga Raya', color: '#E6CAD0' },
  { id: 39, language: 'Filipino', nativeScript: 'Mahal kita', transliteration: 'Mahal kita', meaning: 'You are precious to me / I love you', flowerName: 'Sampaguita', color: '#FFF8EC' },
  { id: 40, language: 'Burmese', nativeScript: 'မင်းကိုချစ်တယ်', transliteration: 'Min ko chit deh', meaning: 'I love you', flowerName: 'Padauk', color: '#ECDDBA' },
  { id: 41, language: 'Khmer', nativeScript: 'ខ្ញុំស្រលាញ់អ្នក', transliteration: 'Khnhom sralanh anak', meaning: 'I love you', flowerName: 'Romduol', color: '#E9DEC3' },
  { id: 42, language: 'Mongolian', nativeScript: 'Би чамд хайртай', transliteration: 'Bi chamd khairtai', meaning: 'I love you', flowerName: 'Steppe Edelweiss', color: '#E5DFD7' },
  { id: 43, language: 'Arabic', nativeScript: 'أُحِبُّكِ', transliteration: 'Uhibbuki', meaning: 'I love you (to my cherished woman)', flowerName: 'Damask Rose', color: '#DFBFCA' },
  { id: 44, language: 'Hebrew', nativeScript: 'אני אוהב אותך', transliteration: 'Ani ohev otach', meaning: 'I love you', flowerName: 'Anemone', color: '#E5D2DC' },
  { id: 45, language: 'Persian', nativeScript: 'دوستت دارم', transliteration: 'Dooset daram', meaning: 'I hold you as my friend & love', flowerName: 'Shiraz Lily', color: '#F0E2CD' },
  { id: 46, language: 'Turkish', nativeScript: 'Seni seviyorum', transliteration: 'Seni seviyorum', meaning: 'I love you', flowerName: 'Ottoman Tulip', color: '#DEC0C7' },
  { id: 47, language: 'Kurdish', nativeScript: 'Ez ji te hez dikim', transliteration: 'Ez ji te hez dikim', meaning: 'I love you', flowerName: 'Wild Narcissus', color: '#F8F1DC' },
  { id: 48, language: 'Swahili', nativeScript: 'Nakupenda', transliteration: 'Nakupenda', meaning: 'I love you', flowerName: 'African Violet', color: '#D6C8DD' },
  { id: 49, language: 'Amharic', nativeScript: 'እወድሻለሁ', transliteration: 'Ewedihalehu', meaning: 'I love you dearly', flowerName: 'Adey Abeba', color: '#EFE0B8' },
  { id: 50, language: 'Somali', nativeScript: 'Waan ku jeclahay', transliteration: 'Waan ku jeclahay', meaning: 'I love you', flowerName: 'Frankincense Blossom', color: '#F4E7D7' },
  { id: 51, language: 'Hausa', nativeScript: 'Ina son ki', transliteration: 'Ina son ki', meaning: 'I want & love you', flowerName: 'Acacia Bloom', color: '#ECE1C4' },
  { id: 52, language: 'Yoruba', nativeScript: 'Mo nifẹ rẹ', transliteration: 'Mo nife re', meaning: 'I have love for you', flowerName: 'Hibiscus', color: '#E2C3C9' },
  { id: 53, language: 'Igbo', nativeScript: "A hụrụ m gị n'anya", transliteration: "A huru m gi n'anya", meaning: 'I see you with the eyes of love', flowerName: 'Flame Blossom', color: '#E8D0C2' },
  { id: 54, language: 'Zulu', nativeScript: 'Ngiyakuthanda', transliteration: 'Ngiyakuthanda', meaning: 'I love you', flowerName: 'Protea', color: '#E1C7D0' },
  { id: 55, language: 'Afrikaans', nativeScript: 'Ek is lief vir jou', transliteration: 'Ek is lief vir jou', meaning: 'I am in love with you', flowerName: 'Calla Lily', color: '#F9F4EB' },
  { id: 56, language: 'Hawaiian', nativeScript: 'Aloha au iā ʻoe', transliteration: 'Aloha au ia oe', meaning: 'My breath & love go to you', flowerName: 'Plumeria', color: '#FDF3DF' },
  { id: 57, language: 'Maori', nativeScript: 'Aroha ahau ki a koe', transliteration: 'Aroha ahau ki a koe', meaning: 'My deep compassion and love to you', flowerName: 'Kowhai Blossom', color: '#EAD7B2' },
  { id: 58, language: 'Samoan', nativeScript: 'Ou te alofa ia te oe', transliteration: 'Ou te alofa ia te oe', meaning: 'I love you', flowerName: 'Teuila Blossom', color: '#E5CAD0' },
  { id: 59, language: 'Fijian', nativeScript: 'Au domoni iko', transliteration: 'Au domoni iko', meaning: 'I adore / desire your love', flowerName: 'Tagimoucia', color: '#DEC2CB' },
  { id: 60, language: 'Quechua', nativeScript: 'Kuyayki', transliteration: 'Kuyayki', meaning: 'I love and cherish you', flowerName: 'Cantua Blossom', color: '#E2C7C4' },
  { id: 61, language: 'Guarani', nativeScript: 'Rohayhu', transliteration: 'Rohayhu', meaning: 'I love you through my soul', flowerName: 'Mburucuya Passionflower', color: '#DACDDF' },
  { id: 62, language: 'Nahuatl', nativeScript: 'Nimitztlazohtla', transliteration: 'Nimitztlazohtla', meaning: 'I hold you precious in my spirit', flowerName: 'Cempasúchil Petal', color: '#E7D1B1' },
  { id: 63, language: 'Haitian Creole', nativeScript: 'Mwen renmen ou', transliteration: 'Mwen renmen ou', meaning: 'I love you', flowerName: 'Bleuet Creole', color: '#CAD7E5' },
  { id: 64, language: 'Jamaican Patois', nativeScript: 'Mi luv yuh', transliteration: 'Mi luv yuh', meaning: 'I truly love you', flowerName: 'Lignum Vitae', color: '#CED5E3' },
];

// 100 Little Reasons Flip Cards (Card 100 is exact prompt mandate)
export const REASONS_100: ReasonCard[] = [
  { id: 1, title: 'Your Soft Smile', reason: 'Because when your smile arrives naturally, it instantly changes the weather of any day.', tag: 'Smile & Grace' },
  { id: 2, title: 'The Way You Say Gudmorningggg', reason: 'Because your morning notifications carry a special warmth that makes any morning feel safe.', tag: 'Everyday Ritual' },
  { id: 3, title: 'Your Thick Black Glasses', reason: 'Because they suit your face so effortlessly, giving you that brilliant vintage scholar look.', tag: 'Aesthetic' },
  { id: 4, title: 'Your Short Dark Hair', reason: 'Because whether neat or sleep-tangled, those bangs frame your face in the most charming way.', tag: 'Hair & Vibe' },
  { id: 5, title: 'The Green Saree Memory', reason: 'Because seeing you in that green saree with bangles and glasses proved you define elegance.', tag: 'Unforgettable' },
  { id: 6, title: 'Your Chipped Mug Habit', reason: 'Because you hold warm mugs with both palms like you are listening to them quietly.', tag: 'Gentle Moments' },
  { id: 7, title: 'The Fake Annoyed Face', reason: 'Because when you pretend to be irritated by me, your eyes always betray how much you care.', tag: 'Playful Banter' },
  { id: 8, title: 'Your "Brooooo" Defense', reason: 'Because calling me bro when you run out of arguments is your most hilarious signature defense.', tag: 'Banter' },
  { id: 9, title: 'Patience During Tough Days', reason: 'Because you stood beside me quietly when things were heavy without demanding I be perfect.', tag: 'Loyalty' },
  { id: 10, title: 'Your 4-Egg French Toast', reason: 'Because your culinary confidence is charming even when your recipes defy standard physics.', tag: 'Chaos Kitchen' },
  { id: 11, title: 'Coke Zero & Donuts Devotion', reason: 'Because watching you get excited over a simple donut and chilled drink is pure joy.', tag: 'Simple Joys' },
  { id: 12, title: 'Late-Night Deep Thoughts', reason: 'Because at 2 AM you suddenly unpack the deepest, most honest observations about life.', tag: 'Mind & Heart' },
  { id: 13, title: 'Your Beautiful Voice', reason: 'Because your soft tone calms whatever storm is running inside my head.', tag: 'Voice' },
  { id: 14, title: 'The 26 June 2021 Origin', reason: 'Because every year since that day has proven meeting you was the greatest chapter.', tag: 'History' },
  { id: 15, title: 'The 8 September Midnight', reason: 'Because your sleepy "can we tomorrow" reply remains the cutest answer in human history.', tag: 'Memories' },
  { id: 16, title: 'Your Loyalty', reason: 'Because when everyone else leaves the room, you are the one who stays quietly by the door.', tag: 'Character' },
  { id: 17, title: 'The Way You Laugh', reason: 'Because that real, unfiltered laugh makes everyone around you want to smile too.', tag: 'Laughter' },
  { id: 18, title: 'Your Honesty', reason: 'Because you never put on false masks or pretend to be someone you are not.', tag: 'Truth' },
  { id: 19, title: 'Your Protective Streak', reason: 'Because you protect the people you love with quiet, fierce dedication.', tag: 'Heart' },
  { id: 20, title: 'How You Look in Black', reason: 'Because simple dark outfits look like they were custom tailored for your quiet poise.', tag: 'Style' },
  { id: 21, title: 'Your Overthinking Mind', reason: 'Because even your 14-episode mental dramas show how deeply you care about everything.', tag: 'Overthinking' },
  { id: 22, title: 'The "Awein" Loophole', reason: 'Because one single word lets you escape any complex argument with complete innocence.', tag: 'Signature' },
  { id: 23, title: 'Helping Didi at Home', reason: 'Because you carry family responsibilities without complaining or showing off.', tag: 'Kindness' },
  { id: 24, title: 'Your Curiosity', reason: 'Because you ask unexpected questions that make ordinary conversations fascinating.', tag: 'Curiosity' },
  { id: 25, title: 'The Low-Battery Typing', reason: 'Because you will still reply with 2% battery left while refusing to reach for the charger.', tag: 'Habits' },
  { id: 26, title: 'Your Quiet Strength', reason: 'Because you handle coaching, home, and pressure with dignity even when exhausted.', tag: 'Resilience' },
  { id: 27, title: 'The Morning Stranger Joke', reason: 'Because pretending we are strangers who just met brings so much effortless laughter.', tag: 'Inside Jokes' },
  { id: 28, title: 'The Beauty Mark', reason: 'Because that tiny detail above your lip sits there like a silent mark of poetry.', tag: 'Details' },
  { id: 29, title: 'Your Music Taste', reason: 'Because your playlists have soul and tell stories without needing long explanations.', tag: 'Melody' },
  { id: 30, title: 'Chase Atlantic Evenings', reason: 'Because hearing you get excited about songs you love is completely contagious.', tag: 'Excitement' },
  { id: 31, title: 'Waiting for My Free Time', reason: 'Because when you say "free ho jao, I will wait," it is the most reassuring feeling.', tag: 'Devotion' },
  { id: 32, title: 'Your Cat-Sticker Defense', reason: 'Because slapping a cartoon cat sticker over a photo when feeling shy is top-tier cuteness.', tag: 'Playful' },
  { id: 33, title: 'The Warmth in Your Silence', reason: 'Because sitting quietly with you on a call feels fuller than talking with anyone else.', tag: 'Presence' },
  { id: 34, title: 'The Mystery of 67', reason: 'Because years later, neither of us remembers where it started, yet we still laugh every time.', tag: 'Lore' },
  { id: 35, title: 'Your Gentle Apologies', reason: 'Because when you say sorry, it comes from a pure place with zero ego.', tag: 'Grace' },
  { id: 36, title: 'Your Dreams for Tomorrow', reason: 'Because you have ambitions you hold close to your chest and work for quietly.', tag: 'Ambition' },
  { id: 37, title: 'Making Fun of My Long Paragraphs', reason: 'Because you roast my essays, yet I know you read every single line in secret.', tag: 'Banter' },
  { id: 38, title: 'The Way You Walk Into Rooms', reason: 'Because your presence does not demand attention; it simply commands warmth.', tag: 'Grace' },
  { id: 39, title: 'Your Secret Softness', reason: 'Because under that tough girl shell is the sweetest, gentlest soul.', tag: 'Soul' },
  { id: 40, title: 'Your Scent & Clean Vibe', reason: 'Because everything about your aura feels clean, comforting, and like coming home.', tag: 'Sanctuary' },
  { id: 41, title: 'Remembering Little Details', reason: 'Because you surprise me by remembering tiny things I mentioned months ago.', tag: 'Care' },
  { id: 42, title: 'Your Shy Reactions to Praise', reason: 'Because you immediately try to change the subject when you receive a genuine compliment.', tag: 'Cuteness' },
  { id: 43, title: 'Your Cozy At-Home Energy', reason: 'Because you do not need extravagant settings to make an evening memorable.', tag: 'Home' },
  { id: 44, title: 'Saving My Contact as "Gudboi"', reason: 'Because that nickname is my permanent unofficial medal of honour.', tag: 'Keepsake' },
  { id: 45, title: 'The Classroom Wallpaper Incident', reason: 'Because showing you off without hesitation was the easiest choice I ever made.', tag: 'Pride' },
  { id: 46, title: 'Your Expressive Eyes', reason: 'Because your eyes tell the whole story three seconds before you decide what to say.', tag: 'Eyes' },
  { id: 47, title: 'Patience With My Bad Jokes', reason: 'Because tolerating my terrible puns requires saint-like endurance.', tag: 'Patience' },
  { id: 48, title: 'Your Independent Spirit', reason: 'Because you have your own opinions, your own mind, and your own path.', tag: 'Individuality' },
  { id: 49, title: 'Loving Chai on Cold Evenings', reason: 'Because simple hot tea with you feels like an entire celebratory feast.', tag: 'Simplicity' },
  { id: 50, title: 'The 15 November Exam Break', reason: 'Because waiting for you during exams proved distance only sharpens devotion.', tag: 'Commitment' },
  { id: 51, title: 'The Way You Say "Hanjiiiii"', reason: 'Because that single greeting brings an instant wave of peace across the line.', tag: 'Comfort' },
  { id: 52, title: 'Your Unscripted Honesty', reason: 'Because you never give rehearsed answers; you speak what is real.', tag: 'Authenticity' },
  { id: 53, title: 'Forgiving My Mistakes', reason: 'Because your willingness to forgive and rebuild makes us stronger each year.', tag: 'Compassion' },
  { id: 54, title: 'Your Love for Simple Food', reason: 'Because a warm paratha or comfort dish makes your eyes light up like stars.', tag: 'Delight' },
  { id: 55, title: 'Quietly Checking the Site', reason: 'Because knowing you revisit these pages in the dark means the world to me.', tag: 'Connection' },
  { id: 56, title: 'Your Stubborn Determination', reason: 'Because when you set your mind to something, you see it through.', tag: 'Strength' },
  { id: 57, title: 'How You Look When Sleepy', reason: 'Because your sleepy voice is the softest, most unguarded sound in the universe.', tag: 'Tenderness' },
  { id: 58, title: 'Never Giving Up on Us', reason: 'Because we weathered five years of growing up together without letting go.', tag: 'Endurance' },
  { id: 59, title: 'Your Unapologetic Sarcasm', reason: 'Because your sharp comebacks keep me on my toes every single day.', tag: 'Wit' },
  { id: 60, title: 'The Way You Comfort Others', reason: 'Because you show up for friends with quiet, thoughtful actions.', tag: 'Kindness' },
  { id: 61, title: 'Your Small Height, Huge Heart', reason: 'Because all that stubborn courage and love fits into one petite frame.', tag: 'Heart' },
  { id: 62, title: 'The Shared Brain-Cell Moments', reason: 'Because blurting out the exact same stupid thought at the exact same second is our magic.', tag: 'Twin Souls' },
  { id: 63, title: 'Loving You Feels Natural', reason: 'Because loving you never feels like work; it feels like breathing.', tag: 'Simplicity' },
  { id: 64, title: 'Your Cute Sneeze', reason: 'Because even your sneezes sound like tiny cartoon sound effects.', tag: 'Adorability' },
  { id: 65, title: 'How You Defend What Matters', reason: 'Because your values are solid and unshakeable.', tag: 'Integrity' },
  { id: 66, title: 'Your Appreciation for Sincerity', reason: 'Because you value genuine effort far above empty expensive gestures.', tag: 'Values' },
  { id: 67, title: 'The Way You Look Across a Screen', reason: 'Because even through pixels, your warmth bridges any geographical distance.', tag: 'Presence' },
  { id: 68, title: 'Your Little Dance Moves', reason: 'Because dancing when no one is watching shows your pure, playful spirit.', tag: 'Joy' },
  { id: 69, title: 'Teaching Me How to Listen', reason: 'Because learning how to hear your silences has made me a better man.', tag: 'Growth' },
  { id: 70, title: 'Your Sense of Wonder', reason: 'Because you can still find delight in clouds, rainy skies, and quiet mornings.', tag: 'Wonder' },
  { id: 71, title: 'The Way You Hold Grudges for 5 Mins', reason: 'Because your anger dissolves the moment an inside joke or donut appears.', tag: 'Forgiveness' },
  { id: 72, title: 'Your Deep Empathy', reason: 'Because you genuinely feel what others are going through.', tag: 'Empathy' },
  { id: 73, title: 'Your Natural Glow', reason: 'Because you require zero filters or makeup to be breathtaking.', tag: 'Pure Beauty' },
  { id: 74, title: 'The Way You Care for Family', reason: 'Because the way you respect and support your elders is truly inspiring.', tag: 'Family' },
  { id: 75, title: 'Our Secret Inside Language', reason: 'Because we can communicate entire paragraphs with one word or emoji.', tag: 'Language' },
  { id: 76, title: 'Your Courage on Bad Days', reason: 'Because you pull yourself together and keep showing up for your life.', tag: 'Bravery' },
  { id: 77, title: 'The Sound of Your Sleepy Breathing', reason: 'Because hearing you safe and resting brings unmatched peace.', tag: 'Sanctuary' },
  { id: 78, title: 'Your Little Excitement Shakes', reason: 'Because when happy news arrives, your excitement is utterly adorable.', tag: 'Excitement' },
  { id: 79, title: 'Your Willingness to Learn', reason: 'Because you stay open to growing, evolving, and trying new things.', tag: 'Learning' },
  { id: 80, title: 'How Safe I Feel With You', reason: 'Because in your presence, I can lay down every defense and just be Muhammad.', tag: 'Safe Space' },
  { id: 81, title: 'Your Unforced Elegance', reason: 'Because whether in traditional sarees or oversized shirts, you carry effortless grace.', tag: 'Elegance' },
  { id: 82, title: 'The Pinned Website Link', reason: 'Because keeping love-for-ushmi pinned in your tabs showed your quiet appreciation.', tag: 'Touchstone' },
  { id: 83, title: 'Your Infectious Smile', reason: 'Because catching you smiling makes me smile instantly without thinking.', tag: 'Magic' },
  { id: 84, title: 'Your Thoughtful Warnings', reason: 'Because reminding me to rest and eat shows the gentle care behind your banter.', tag: 'Care' },
  { id: 85, title: 'Our Long-Distance Resilience', reason: 'Because miles could never loosen the thread tying us together.', tag: 'Unbreakable' },
  { id: 86, title: 'Your Silly Nicknames', reason: 'Because having you invent random names for me is an endless comedy special.', tag: 'Nicknames' },
  { id: 87, title: 'Your Humility', reason: 'Because you are remarkably gifted yet remain grounded and humble.', tag: 'Humility' },
  { id: 88, title: 'The Comfort of Your Texts', reason: 'Because seeing your name appear on my lockscreen will never stop being a thrill.', tag: 'Touch' },
  { id: 89, title: 'Your Respect for My Hard Work', reason: 'Because you celebrate my small victories like they were your own.', tag: 'Partnership' },
  { id: 90, title: 'The Quiet Morning Moments', reason: 'Because the early quiet hours feel specifically designed for thinking of you.', tag: 'Peace' },
  { id: 91, title: 'Your Adorable Annoyance', reason: 'Because when you threaten to slap me through the phone, I just want to tease you more.', tag: 'Playful' },
  { id: 92, title: 'Your Loyalty in the Dark', reason: 'Because you don’t disappear when life gets difficult or complicated.', tag: 'Solid Rock' },
  { id: 93, title: 'Your Beautiful Soul', reason: 'Because your inner kindness shines through everything you do.', tag: 'Soul' },
  { id: 94, title: 'The 16 January Date', reason: 'Because today marks the day the world became so much richer and brighter.', tag: 'Birthday' },
  { id: 95, title: 'Every Unwritten Tomorrow', reason: 'Because the thought of our future together makes every hard day worth fighting for.', tag: 'Future' },
  { id: 96, title: 'You Let Me Be Myself', reason: 'Because with you, I never have to perform or prove my worth.', tag: 'Freedom' },
  { id: 97, title: 'Your Unique Rhythm', reason: 'Because you march to your own drum and never apologize for who you are.', tag: 'Original' },
  { id: 98, title: 'You Are My Best Friend First', reason: 'Because our foundation was built on hours of laughing as friends.', tag: 'Foundation' },
  { id: 99, title: 'Simply Being Ushmi', reason: 'Because there is only one of you in all of creation, and you are extraordinary.', tag: 'One of One' },
  { id: 100, title: 'The Final & Only Truth', reason: 'Because you do not need a list of 100 reasons to deserve to be celebrated.', tag: 'The Truth' },
];

// Mega Birthday Wishes in 3 Versions
export const BIRTHDAY_WISH_SHORT =
  'Happyyyy Birthdayyyyy Ushmiiiiii!!! I hope your day is as beautiful, lovely, chaotic, funny, and special as you are. May this new year open doors you did not even know you were allowed to walk through. You deserve so much happiness, Ushu. Never forget how special you are and how much your presence can matter to people lucky enough to know you. Keep smiling, keep being your ridiculously adorable self, keep annoying everyone with your existence (affectionately). Have the most beautiful birthday everrrrr, babeeee. May life always be gentle with you and may your year be full of laughter, love, tiny victories, good food, and beautiful beginnings. Happy Birthday, Ushmiiii! <3';

export const BIRTHDAY_WISH_MEDIUM = [
  'Happyyyy Birthdayyyyy to the girl who turned an ordinary universe into something soft, hilarious, and unforgettable.',
  'Ushmi, 16 January is not just another date on a calendar. It is the day that brought the world your laughter, your stubborn little pout, your vintage glasses, your midnight overthinking, and that rare, honest kindness that touches everyone who knows you.',
  'May this year bring you absolute peace of mind. May your goals yield fruit, your doubts melt away, and your days be packed with sweet surprises, chilled drinks, warm chai, and tiny moments of pure happiness.',
  'Thank you for five years of friendship, loyalty, and banter. Thank you for being the person who makes coming home to my screen feel like a sanctuary. I am so endlessly proud of the woman you are becoming.',
  'Keep shining, keep teasing me without mercy, and remember that whatever tomorrow brings, you have someone in your corner who believes in you completely.',
  'Happy Birthday, meri pyari si Ushmi! <3',
];

export const BIRTHDAY_WISH_MEGA = {
  eyebrow: '16 JANUARY 2027 · OFFICIAL BIRTHDAY UNIVERSAL DECREE',
  title: 'A VERY, VERY, VERY HAPPY BIRTHDAY TO USHMIIIIII - A little letter from Muharib',
  sections: [
    {
      heading: 'I. The Arrival of a Softer World',
      paragraphs: [
        'Ushmiiii! The morning has finally arrived. Sixteen January.',
        'If anyone ever asked me why this date matters so much, I would tell them that certain people arrive in this world and quietly alter the gravity of everything around them. You did not arrive with loud drums or fireworks; you arrived with your quiet grace, your dark bob haircut, your thick glasses, and that unforgettable habit of looking at things with both curiosity and sharp amusement.',
        'Today is the celebration of your existence. Not just the years you have lived, but every single breath, every laughter that escaped your lips, every storm you survived with your head held high, and every moment where you chose kindness when you could easily have been bitter.',
      ],
    },
    {
      heading: 'II. Celebrating Your Ordinary & Extraordinary Magic',
      paragraphs: [
        'You have this ridiculous habit of asking, "Ap itne sweet kyun ho?" as if you are some normal person who does not warrant extra effort. Madam, let me set the record straight once and for all: you are anything but ordinary.',
        'You are the girl who can turn a 4-egg French toast into a high-drama kitchen experiment. You are the girl who holds a chipped blue mug with both palms and looks at the ceiling like it holds secrets. You are the girl who will type on 2% battery while refusing to plug in the charger because the charger is two feet too far away.',
        'And at the same time, you are the person who stood like an anchor during my most turbulent days. When life was noisy and difficult, your "free ho jao, I will wait" gave me the permission to breathe. That is not small. That is the kind of quiet devotion people search their entire lives to find.',
      ],
    },
    {
      heading: 'III. Your Dreams & The Doors Waiting to Open',
      paragraphs: [
        'May this year open doors you did not even know you were allowed to walk through.',
        'I know there are days when self-doubt knocks on your door. Days when coaching, responsibilities, or future plans feel heavy on your shoulders. But I want you to remember what I see when I look at you: I see an incredibly capable, sharp, resilient young woman whose best chapters are just beginning.',
        'Never shrink yourself to fit into someone else\'s tiny room. Take up space. Speak your mind. Pursue the things that make your heartbeat quicken with excitement. Whether it is your career, your personal peace, your creative passions, or simply learning how to rest without guilt—you deserve all of it.',
      ],
    },
    {
      heading: 'IV. Thank You for 5 Years of Friendship & Chaos',
      paragraphs: [
        'From 26 June 2021 to 16 January 2027, we have shared thousands of conversations. Some were serious; most were absolute nonsense. We have laughed over "67", debated Coke Zero vs Chai, survived exam season separations, and roleplayed as morning strangers.',
        'Thank you for being my favourite notification. Thank you for tolerating my endless essays, my lecturing habit, and my constant teasing. And thank you for giving me the honour of being your "gudboi". No title on earth means more to me than being the person you trust with your honest thoughts.',
        'If I could wrap up every flower from every corner of the world, every donut, and every peaceful sunrise into a single gift, it still would not be enough. So instead, I built you this universe.',
      ],
    },
    {
      heading: 'V. The Climax Wish',
      paragraphs: [
        'So eat your favourite food today. Put on that green saree or whatever makes you feel like royalty. Laugh until your stomach hurts. Let everyone celebrate you, and when the day winds down and you are finally sleepy in bed, know that someone across the miles is smiling just because you exist.',
        'HAPPIEST BIRTHDAYYYYYYYYYYYYY USHMIIIIIIIIIIII!',
        'With endless affection, birthday chaos, and approximately a million extra letters,',
        'Your Muharib',
      ],
    },
  ],
};

// 4 Poems for Ushmi
export const POEMS_FOR_USHMI: PoemItem[] = [
  {
    id: 'poem-1',
    title: 'A Garden Called Ushmi',
    subtitle: 'On the quiet architecture of her grace',
    stanzas: [
      'She carries daylight in the fold of her sleeve,\nIn the quiet promises she does not leave.\nNot like the summer that blazes and breaks,\nBut like the stillness a dawn sky makes.',
      'A pair of dark glasses, a turn of the head,\nA world in the pauses of what was not said.\nShe walks through the room without noise or demand,\nYet gravity gathers right into her hand.',
      'If kindness were measured in soil and stone,\nShe would have grown forests where wild seeds are sown.\nAnd so on this morning of sixteen and soft,\nHer name is the prayer that the quiet lifts aloft.',
    ],
  },
  {
    id: 'poem-2',
    title: 'Another Chapter',
    subtitle: 'From twenty-twenty-one to all our tomorrows',
    stanzas: [
      'Five years are not numbers that wither and fade,\nThey are bricks of the quietest shelter we made.\nA phone on the desk and a screen in the night,\nTwo strangers who learned how to make distance light.',
      'You were my best friend before you were more,\nThe calmest of oceans beside a rough shore.\nAnd now as the calendar numbers advance,\nI look at your laughter and take the whole chance.',
      'So step into twenty-seven with pride,\nWith dreams in your pockets and me at your side.\nFor every blank page that the future will write,\nIs brighter because you are holding the light.',
    ],
  },
  {
    id: 'poem-3',
    title: 'The Little Things',
    subtitle: 'Chipped mugs, donuts, and four-egg mornings',
    stanzas: [
      'The chip in the rim of the pale cobalt mug,\nThe morning she wakes with her shoulders unplugged.\nThe four-egg concoction she proudly defends,\nThe banter that starts and then never quite ends.',
      'The "awein" she whispers when logic runs dry,\nThe roll of her eyes as my essays fly by.\nThe green of her saree, the gold of the seam,\nThe girl who is better than anyone’s dream.',
      'They say love is grand in the words of a play,\nI say it is found in her ordinary day.\nIn cold Coke Zero and late afternoon,\nAnd singing along to an unpolished tune.',
    ],
  },
  {
    id: 'poem-4',
    title: 'Birthday Girl',
    subtitle: 'For the girl who owns sixteen January',
    stanzas: [
      'The city may wake to its traffic and haze,\nBut today is an altar of gratitude’s praise.\nFor sixteen January arrived in the cold,\nTo give us a story that never grows old.',
      'Blow out every candle that flickers and gleams,\nThey cannot outshine the soft truth of your dreams.\nKeep annoying the world with your beauty and wit,\nFor you are the spark that the universe lit.',
      'Stay fiercely yourself, unapologetic and sweet,\nWith laughter that sweeps all the dust off the street.\nHappy Birthday, my Ushmi, my comfort, my peace,\nMay the joy that you carry continue and increase.',
    ],
  },
];

// 15 Wishes Around the World
export const WORLD_WISHES_15: WorldWish[] = [
  { id: 1, language: 'Urdu', nativeScript: 'سالگرہ مبارک ہو، عشمی', transliteration: 'Salgirah Mubarak Ho, Ushmi', meaning: 'Blessed Birthday, Ushmi', region: 'South Asia' },
  { id: 2, language: 'Arabic', nativeScript: 'عِيد مِيلَاد سَعِيد يَا عُشْمِي', transliteration: 'Eid Milad Sa\'eed ya Ushmi', meaning: 'Happy Birthday, dear Ushmi', region: 'Middle East' },
  { id: 3, language: 'French', nativeScript: 'Joyeux Anniversaire, Ushmi', transliteration: 'Joyeux Anniversaire, Ushmi', meaning: 'Joyous Birthday, Ushmi', region: 'Europe' },
  { id: 4, language: 'Spanish', nativeScript: '¡Feliz Cumpleaños, Ushmi!', transliteration: 'Feliz Cumpleanos, Ushmi', meaning: 'Happy Birthday, Ushmi', region: 'Americas' },
  { id: 5, language: 'German', nativeScript: 'Alles Gute zum Geburtstag, Ushmi', transliteration: 'Alles Gute zum Geburtstag, Ushmi', meaning: 'All the best on your birthday', region: 'Europe' },
  { id: 6, language: 'Italian', nativeScript: 'Buon Compleanno, Ushmi', transliteration: 'Buon Compleanno, Ushmi', meaning: 'Good Birthday, Ushmi', region: 'Europe' },
  { id: 7, language: 'Portuguese', nativeScript: 'Feliz Aniversário, Ushmi', transliteration: 'Feliz Aniversario, Ushmi', meaning: 'Happy Anniversary / Birthday', region: 'South America' },
  { id: 8, language: 'Turkish', nativeScript: 'Doğum Günün Kutlu Olsun, Ushmi', transliteration: 'Dogum Gunun Kutlu Olsun, Ushmi', meaning: 'May your birthday be blessed', region: 'Eurasia' },
  { id: 9, language: 'Japanese', nativeScript: 'お誕生日おめでとう、ウシュミ', transliteration: 'Otanjoubi Omedetou, Ushmi', meaning: 'Congratulations on your birthday', region: 'East Asia' },
  { id: 10, language: 'Korean', nativeScript: '생일 축하해, 우슈미', transliteration: 'Saeng-il chukahaeyo, Ushmi', meaning: 'Happy Birthday, Ushmi', region: 'East Asia' },
  { id: 11, language: 'Chinese (Mandarin)', nativeScript: '生日快乐，乌什米', transliteration: 'Shēngrì kuàilè, Ushmi', meaning: 'Birthday joy and happiness', region: 'East Asia' },
  { id: 12, language: 'Bengali', nativeScript: 'শুভ জন্মদিন, উশমি', transliteration: 'Shubho Jonmodin, Ushmi', meaning: 'Auspicious Birthday, Ushmi', region: 'South Asia' },
  { id: 13, language: 'Punjabi', nativeScript: 'ਜਨਮਦਿਨ ਮੁਬਾਰਕ, ਉਸ਼ਮੀ', transliteration: 'Janamdin Mubarak, Ushmi', meaning: 'Happy Birthday, Ushmi', region: 'South Asia' },
  { id: 14, language: 'Russian', nativeScript: 'С днём рождения, Ушми', transliteration: 'S dnyom rozhdeniya, Ushmi', meaning: 'Happy Day of Birth, Ushmi', region: 'Eastern Europe' },
  { id: 15, language: 'English', nativeScript: 'Happiest Birthday, Ushmi!', transliteration: 'Happiest Birthday, Ushmi!', meaning: 'May your day be golden and full of peace', region: 'Worldwide' },
];

// Balloon Pop Game 10 Messages
export const BALLOON_MESSAGES_10: BalloonMessage[] = [
  { id: 1, color: '#C5A477', cue: 'Golden Balloon 01', message: 'Pop! Wishing you a year full of zero overthinking and infinite peaceful naps.' },
  { id: 2, color: '#E8D5BB', cue: 'Champagne Balloon 02', message: 'Pop! Official reminder that your smile is literally top-tier medicine.' },
  { id: 3, color: '#73785B', cue: 'Sage Leaf Balloon 03', message: 'Pop! May your tea always be hot and your donuts always be fresh and soft.' },
  { id: 4, color: '#76566A', cue: 'Dusty Plum Balloon 04', message: 'Pop! Even when you are being 100% annoying, you are still my favourite human.' },
  { id: 5, color: '#B58B9A', cue: 'Mauve Balloon 05', message: 'Pop! May life open doors for you that you never even thought possible.' },
  { id: 6, color: '#805C68', cue: 'Rosewood Balloon 06', message: 'Pop! Green saree review: still 100,000 / 10. Research permanently confirmed.' },
  { id: 7, color: '#D4AF37', cue: 'Antique Gold Balloon 07', message: 'Pop! You deserve gentleness from this world, always and without condition.' },
  { id: 8, color: '#6B7A68', cue: 'Garden Green Balloon 08', message: 'Pop! You are allowed to take rest without having to justify it to anyone.' },
  { id: 9, color: '#9B7283', cue: 'Blush Velvet Balloon 09', message: 'Pop! 5 years down, lifetime to go. I am never getting tired of you, Ushu.' },
  { id: 10, color: '#493746', cue: 'Deep Plum Finale Balloon 10', message: 'Pop! Final balloon decree: HAPPIEST BIRTHDAY TO THE ONE AND ONLY USHMI!' },
];

// Extremely Important Ushmi Examination (Quiz + Would You Rather)
export const LOVE_QUIZ_EXAM: QuizQuestion[] = [
  {
    id: 1,
    question: 'When Ushmi says "kuch ni" with a slight pause, what does it actually mean?',
    options: [
      'Literally nothing, all is peaceful',
      'A 14-episode mental drama is currently buffering and FBI investigation is required',
      'She wants an iced water',
      'She forgot what she was saying',
    ],
    correctIndex: 1,
    explanation: 'Correct! "Kuch ni" is the universal code for: Muharib, decode the signals immediately.',
  },
  {
    id: 2,
    question: 'What is the scientifically verified battery percentage at which Ushmi prefers to operate?',
    options: ['95% to 100%', '60% like a normal person', '3% with the charger two feet away while remaining unreached', 'She never lets her phone drop below 80%'],
    correctIndex: 2,
    explanation: 'Spot on! The charging cord is right there, but reaching it requires athletic dedication.',
  },
  {
    id: 3,
    question: 'How many eggs belong in a standard single-serving French toast according to Chef Ushmi?',
    options: ['1 egg', '2 eggs', '4 whole eggs for maximum chaos', 'Eggs are optional'],
    correctIndex: 2,
    explanation: '4 eggs! Gordon Ramsay has entered the chat and is currently weeping tears of confusion.',
  },
  {
    id: 4,
    question: 'What is Muharib\'s official phone contact name in Ushmi\'s phonebook?',
    options: ['Muhammad Ibrahim', 'Annoying Guy', 'gudboi', 'Unknown Caller'],
    correctIndex: 2,
    explanation: '"gudboi" — an unearned lifetime medal of distinction.',
  },
  {
    id: 5,
    question: 'What happens when someone mentions chilled Coke Zero and fresh donuts?',
    options: ['Ushmi politely declines', 'All existing attitude dissolves in 0.2 seconds', 'She asks for black coffee instead', 'She starts discussing healthy diets'],
    correctIndex: 1,
    explanation: 'Immediate peace treaty signed. Attitude meter drops to absolute zero.',
  },
  {
    id: 6,
    question: 'What is the true meaning behind the number "67"?',
    options: ['A secret math theorem', 'A classified date', 'Nobody knows, but laughing hysterically is mandatory', 'A bus route'],
    correctIndex: 2,
    explanation: 'Five years later, the mystery remains unsolved, but the laughter is permanent.',
  },
];

export const WOULD_YOU_RATHER_6: WouldYouRatherItem[] = [
  {
    id: 1,
    prompt: 'Would You Rather: Infinite free Coke Zero for life OR infinite free fresh donuts forever?',
    optionA: 'Infinite Chilled Coke Zero',
    optionB: 'Infinite Glazed Donuts',
    muharibReactionA: 'A solid tactical choice. Cold fizz beats everything on a hot afternoon.',
    muharibReactionB: 'Dangerous choice. Your mood swings would be completely eliminated by sugar.',
  },
  {
    id: 2,
    prompt: 'Would You Rather: A 3-hour lecture from Muharib about nothing OR wake up with 1% battery and no charger in sight?',
    optionA: 'Muharib\'s 3-hour philosophical lecture',
    optionB: '1% battery crisis',
    muharibReactionA: 'You chose wisely. At least you can fall asleep while I keep talking about life.',
    muharibReactionB: 'The sheer adrenaline of 1% battery! Typical Ushmi risk-taking behavior.',
  },
  {
    id: 3,
    prompt: 'Would You Rather: Wear the green saree every day for a week OR have your short dark bob permanently styled by a wind turbine?',
    optionA: 'Green Saree every single day',
    optionB: 'Wind turbine messy hair look',
    muharibReactionA: 'Approved by the Ministry of Muharib! 100,000/10 rating all seven days.',
    muharibReactionB: 'To be fair, your messy hair already looks cute, so you would still pull it off.',
  },
  {
    id: 4,
    prompt: 'Would You Rather: A quiet rainy evening with hot chai and Chase Atlantic OR a sunny cafe date with lots of pastries?',
    optionA: 'Rainy evening, hot chai & music',
    optionB: 'Sunny cafe with pastries',
    muharibReactionA: 'The quintessential Ushmi sanctuary. Cozy, warm, and zero outside noise.',
    muharibReactionB: 'Sitting in a cafe acting cool while eating four pastries is very on-brand.',
  },
  {
    id: 5,
    prompt: 'Would You Rather: Have Muharib agree with everything you say for 24 hours OR win every argument automatically for a whole month?',
    optionA: '24 hours of total agreement',
    optionB: '1 month of automatic argument victories',
    muharibReactionA: 'You would get suspicious within 10 minutes and ask "ap itne sweet kyun ho".',
    muharibReactionB: 'Let\'s be honest, you already win 90% of arguments by just saying "awein".',
  },
  {
    id: 6,
    prompt: 'Would You Rather: Sleep in until 2 PM undisturbed OR receive a surprise handwritten keepsake box delivered to your pillow?',
    optionA: 'Sleep in until 2 PM undisturbed',
    optionB: 'Surprise keepsake box on pillow',
    muharibReactionA: 'The sleep queen has spoken! Rest is non-negotiable.',
    muharibReactionB: 'You get both today, madam. Sleep well and enjoy your universe.',
  },
];

// Music & Playlist Categories
export const BIRTHDAY_PLAYLISTS: PlaylistCategory[] = [
  {
    id: 'chase-atlantic-night',
    title: 'Chase Atlantic Late-Night Drive',
    subtitle: 'The dark, moody bassline sanctuary',
    vibe: 'Moody, cinematic, windows down, neon fading to plum',
    songs: [
      { title: 'Swim', artist: 'Chase Atlantic', note: 'The December replay loop staple' },
      { title: 'Into It', artist: 'Chase Atlantic', note: 'Pure late-night headphone energy' },
      { title: 'Friends', artist: 'Chase Atlantic', note: 'Singing along in the dark' },
      { title: 'Slow Down', artist: 'Chase Atlantic', note: 'Heavy bass, quiet room' },
    ],
  },
  {
    id: 'cozy-chai-acoustic',
    title: 'Rainy Chai & Warm Blankets',
    subtitle: 'Gentle acoustic strings & soft morning light',
    vibe: 'Warm cardamom steam, oversized sweaters, no alarms',
    songs: [
      { title: 'Until I Found You', artist: 'Stephen Sanchez', note: 'Vintage golden love' },
      { title: 'Apocalypse', artist: 'Cigarettes After Sex', note: 'Slow reverbs and quiet thoughts' },
      { title: 'Here With Me', artist: 'd4vd', note: 'Soft declarations across distance' },
      { title: 'Golden Hour', artist: 'JVKE', note: 'Sunlight through window blinds' },
    ],
  },
  {
    id: 'indie-nostalgia',
    title: 'Warm Indie & Soft Hindi Classics',
    subtitle: 'Soulful chords for nostalgic hearts',
    vibe: 'Old friendship memories, monsoon roads, quiet comfort',
    songs: [
      { title: 'Kasoor', artist: 'Prateek Kuhad', note: 'The sweetness of soft questions' },
      { title: 'Iktara', artist: 'Amit Trivedi & Kavita Seth', note: 'Gentle awakening of heart' },
      { title: 'Baarishein', artist: 'Anuv Jain', note: 'When rain feels personal' },
      { title: 'Faasle', artist: 'Aditya Rikhari', note: 'Distance conquered by memory' },
    ],
  },
  {
    id: 'sweet-chaos-bop',
    title: 'Ushmi Chaos & Donut Run Anthems',
    subtitle: 'Upbeat tracks for when you feel like being menace',
    vibe: 'Dancing in the kitchen, teasing Muharib, pure mischief',
    songs: [
      { title: 'Levitating', artist: 'Dua Lipa', note: 'Instant energy booster' },
      { title: 'As It Was', artist: 'Harry Styles', note: 'Carefree kitchen bounce' },
      { title: 'Sunflower', artist: 'Post Malone & Swae Lee', note: 'Golden warmth & easy smile' },
      { title: 'Electric Love', artist: 'BØRNS', note: 'Electric celebration vibe' },
    ],
  },
];

// Gratitude Wall 12 Cards
export const GRATITUDE_WALL_12: GratitudeCard[] = [
  { id: 1, title: 'Thank You for Choosing Me', text: 'Out of all the people you could have let into your quiet world, you gave me space.', tag: 'Trust' },
  { id: 2, title: 'Thank You for Your Loyalty', text: 'Through good months and difficult seasons, you never wavered in your commitment.', tag: 'Steadfast' },
  { id: 3, title: 'Thank You for Honest Words', text: 'You never flatter or lie; when you speak, I know it comes from genuine truth.', tag: 'Authenticity' },
  { id: 4, title: 'Thank You for Your Laughter', text: 'Your laugh has pulled me out of my darkest funks more times than you will ever know.', tag: 'Medicine' },
  { id: 5, title: 'Thank You for Tolerating My Chaos', text: 'For listening to my essays, my opinions, and my constant teasing without walking away.', tag: 'Patience' },
  { id: 6, title: 'Thank You for Being Low-Maintenance', text: 'You value sincere company over lavish pretenses. That is pure gold in today\'s world.', tag: 'Grounded' },
  { id: 7, title: 'Thank You for Checking the Site', text: 'Knowing you revisit these digital keepsakes makes every line of code worth building.', tag: 'Appreciation' },
  { id: 8, title: 'Thank You for Staying Strong', text: 'For handling your family, studies, and life with quiet dignity even when tired.', tag: 'Respect' },
  { id: 9, title: 'Thank You for Forgiving Me', text: 'For giving me room to be human, make mistakes, apologize, and learn how to be better.', tag: 'Grace' },
  { id: 10, title: 'Thank You for the Little Inside Lore', text: 'For "67", "awein", "broooo", and all the jokes that belong only to us.', tag: 'Our World' },
  { id: 11, title: 'Thank You for Being My Safe Place', text: 'When the outside world is loud and exhausting, talking to you feels like sanctuary.', tag: 'Home' },
  { id: 12, title: 'Thank You for Existing', text: 'Simply because the universe is so much kinder, softer, and more beautiful with you in it.', tag: 'Everything' },
];

// Future Dreams 12 Cards
export const FUTURE_DREAMS_12: FutureDreamCard[] = [
  { id: 1, title: 'The Ordinary Morning Breakfast', description: 'Sitting across a wooden table with no screens in between. Fresh chai, warm parathas, and no rush.', seasonOrDetail: 'Early Morning' },
  { id: 2, title: 'The Donut Shop Exploration', description: 'Visiting the best bakery in town and letting you order whatever looks most ridiculous.', seasonOrDetail: 'Afternoon Adventure' },
  { id: 3, title: 'A Rainy Car Ride with Chase Atlantic', description: 'Driving down empty roads while rain taps the windshield and the bass resonates quietly.', seasonOrDetail: 'Monsoon Evening' },
  { id: 4, title: 'Your Professional Milestone Celebration', description: 'Being right there to cheer for you when you achieve that career goal you worked so hard for.', seasonOrDetail: 'Milestone Day' },
  { id: 5, title: 'Shopping for Books & Vintage Frames', description: 'Spending three hours in a quiet bookstore picking out vintage glasses and poetry collections.', seasonOrDetail: 'Quiet Saturday' },
  { id: 6, title: 'The Green Saree in Real Life', description: 'Seeing you walk into the room in that green saree in person without any potato phone camera in between.', seasonOrDetail: 'Formal Evening' },
  { id: 7, title: 'Cooking Without a Disaster', description: 'Attempting a recipe together where we actually manage not to burn the toast or use 4 extra eggs.', seasonOrDetail: 'Kitchen Date' },
  { id: 8, title: 'A Night Sky Full of Real Stars', description: 'Lying back on a grassy hill away from city light pollution and pointing out constellation shapes.', seasonOrDetail: 'Midnight Star-watch' },
  { id: 9, title: 'Building a Peaceful Home', description: 'A quiet apartment filled with bookshelves, plants, warm lighting, and zero unnecessary drama.', seasonOrDetail: 'Long-term Future' },
  { id: 10, title: 'Travelling to a Misty Hill Station', description: 'Walking along pine tree trails in cold mountain air with woolen coats and warm cups in hand.', seasonOrDetail: 'Autumn Journey' },
  { id: 11, title: 'Sitting Quietly Without Talking', description: 'Just reading or working in the same room, knowing the other person is right there in the room.', seasonOrDetail: 'Everyday Peace' },
  { id: 12, title: 'Growing Old and Still Teasing You', description: 'Still making fun of your "awein" excuse when we are eighty years old and drinking warm tea.', seasonOrDetail: 'Lifetime Promise' },
];

// Birthday Fortune Generator 10 Fortunes
export const BIRTHDAY_FORTUNES_10: string[] = [
  'Fortune #1: The coming year holds an unexpected door opening in your studies/career. Walk through it with your chin up.',
  'Fortune #2: A quiet worry that has lingered in your chest for months will soon turn out to be completely harmless.',
  'Fortune #3: You will experience a day so funny and carefree that your cheeks will hurt from laughing.',
  'Fortune #4: Someone you care about will quietly resolve a difficulty, bringing profound peace to your mind.',
  'Fortune #5: A warm surprise involving food and sweet memories will arrive when you least expect it.',
  'Fortune #6: Your natural intuition will protect you from unnecessary drama; trust your quiet gut feeling.',
  'Fortune #7: An ambition you thought was far away will take its first solid, tangible step into reality.',
  'Fortune #8: You will look in the mirror on a completely ordinary Tuesday and realize how effortlessly radiant you are.',
  'Fortune #9: The distance between what you wish for and what you hold will shrink dramatically this year.',
  'Fortune #10: Universal Decree: You are loved, you are remembered, and your story is unfolding with immense grace.',
];

// 10 Birthday Compliments
export const BIRTHDAY_COMPLIMENTS_10: string[] = [
  'Ushmi, your face has a timeless softness that modern trends could never replicate.',
  'You have that rare quality where simply sitting beside you makes people feel at ease.',
  'Your mind is sharp, observant, and far more brilliant than you give yourself credit for.',
  'The way your eyes catch light behind your glasses is a work of quiet art.',
  'You are loyal in a world where loyalty has become rare; that makes you priceless.',
  'Your laugh has this sudden, unguarded sparkle that can rescue any gloomy afternoon.',
  'You look breathtaking when you dress up, but you look even cuter when you are sleepy and messy.',
  'Your sense of humour is effortlessly funny without ever needing to be cruel or loud.',
  'You make ordinary things—a mug of tea, a text message, an inside joke—feel monumental.',
  'Out of all the people on this spinning planet, nobody wears your name better than you.',
];

// Appreciation Garden: 10 Symbolic Flowers & Wishes
export const APPRECIATION_FLOWERS_10 = [
  { id: 1, flower: 'White Jasmine', symbol: 'Peace & Serenity', wish: 'May your heart always find stillness when the outside world gets loud.' },
  { id: 2, flower: 'Damask Rose', symbol: 'Deep Devotion', wish: 'May you never doubt how deeply and sincerely you are cherished.' },
  { id: 3, flower: 'Golden Orchid', symbol: 'Unique Elegance', wish: 'May you always celebrate your individuality and walk with royal poise.' },
  { id: 4, flower: 'Lavender Bloom', symbol: 'Calm & Restful Sleep', wish: 'May your nights be free of overthinking and blessed with sweet dreams.' },
  { id: 5, flower: 'Sunflower', symbol: 'Joy & Tiny Victories', wish: 'May every morning give you at least one reason to smile from the chest out.' },
  { id: 6, flower: 'Lily of the Valley', symbol: 'Return of Happiness', wish: 'May any sadness from past seasons transform into wisdom and warmth.' },
  { id: 7, flower: 'Pink Peony', symbol: 'Prosperity & Health', wish: 'May your health, energy, and vitality flourish throughout this new year.' },
  { id: 8, flower: 'Wild Daisy', symbol: 'Innocence & Playfulness', wish: 'May you never lose that sweet, mischievous spark that makes you so fun.' },
  { id: 9, flower: 'Cornflower Blue', symbol: 'Loyalty & Steadfastness', wish: 'May you always be surrounded by people as honest and loyal as you are.' },
  { id: 10, flower: 'Golden Lotus', symbol: 'Resilience & Triumph', wish: 'May you rise above every obstacle and bloom with radiant, untouchable grace.' },
];

// Little Notes Jar: 8 Mood Notes
export const NOTES_JAR_8 = [
  { id: 1, trigger: 'Open When Overthinking at 2 AM', note: 'Hey. Put the phone down for ten seconds and take a slow breath. Those catastrophic scenarios your brain is scripting? 99% of them are just physical fatigue pretending to be reality. You are safe, you are capable, and Muharib is right here in your corner. Go to sleep, madam.' },
  { id: 2, trigger: 'Open When You Need a Quick Laugh', note: 'Remember the time you put 4 eggs into one French toast and acted like Gordon Ramsay was going to give you a Michelin star? Or the time you tried to act unbothered and then texted 2 minutes later? You are a walking comedy show, Ushu.' },
  { id: 3, trigger: 'Open When You Feel Stressed About Studies/Coaching', note: 'Listen to me: your worth is not defined by one exam, one lecture, or one exhausting day. You are hardworking, you have grit, and you will get to where you want to be. Work steady, but be gentle with yourself today.' },
  { id: 4, trigger: 'Open When You Feel Annoyed with Muharib', note: 'Alright, what did I do this time? Did I write a 500-word paragraph answering a yes/no question? Did I tease your glasses? Or did I just breathe too loud? Whatever it is, I apologize in advance. But also... you secretly love it. Don\'t lie.' },
  { id: 5, trigger: 'Open When You Miss Someone', note: 'Distance is only physical. Every joke we share, every memory from 2021 to now, lives permanently in these rooms. Close your eyes and hear me say: "Abe oyee sun yaar, main yahin hoon."' },
  { id: 6, trigger: 'Open When You Are Feeling Pretty', note: 'Good! Because you ARE pretty. Ridiculously, effortlessly, naturally pretty. Whether in the green saree or an oversized t-shirt with messy hair, you are 100,000/10. Now go conquer the day.' },
  { id: 7, trigger: 'Open When You Had a Bad Day', note: 'Send it when it\'s done. Remember that night? You don\'t have to be strong right now. Crawl under your blanket, drink some warm water, and let the world spin without you for an evening. Tomorrow is a brand new sunrise.' },
  { id: 8, trigger: 'Open on Your Birthday Morning', note: 'Happy Birthday, my favourite person! Today belongs exclusively to you. Smile wide, eat sweet things, and remember that you brought light into my world five years ago and haven\'t stopped since.' },
];

// Starry Sky: 8 Wishes
export const STARRY_SKY_8 = [
  { id: 1, title: 'Star of Peace', wish: 'May your chest always feel light, without that heavy knot of anxiety.' },
  { id: 2, title: 'Star of Laughter', wish: 'May your home be filled with spontaneous giggles that you cannot control.' },
  { id: 3, title: 'Star of Success', wish: 'May your hard work in coaching and studies bear golden, effortless fruit.' },
  { id: 4, title: 'Star of Health', wish: 'May your body be energized, strong, well-rested, and free from pain.' },
  { id: 5, title: 'Star of Protection', wish: 'May you be shielded from unkind words, fake intentions, and cold hearts.' },
  { id: 6, title: 'Star of Friendship', wish: 'May our bond keep deepening with every passing season and every shared joke.' },
  { id: 7, title: 'Star of Courage', wish: 'May you never hesitate to take the leap when your heart whispers "yes".' },
  { id: 8, title: 'Star of Eternity', wish: 'May the warmth you have given others return to you multiplied a thousandfold.' },
];

// Birthday Bucket List (26 Items)
export const BUCKET_LIST_26: BucketListItem[] = [
  { id: 1, category: 'Food & Drinks', item: 'Eat a fresh chocolate frosted donut without counting calories', note: 'Mandatory birthday requirement' },
  { id: 2, category: 'Food & Drinks', item: 'Enjoy a super chilled can of Coke Zero from a frosted glass', note: 'The ultimate refreshment' },
  { id: 3, category: 'Food & Drinks', item: 'Have hot masala chai while listening to rain outside the window', note: 'Soul food' },
  { id: 4, category: 'Self Care', item: 'Take an uninterrupted 2-hour afternoon nap wrapped in a heavy blanket', note: 'Guilt-free restoration' },
  { id: 5, category: 'Self Care', item: 'Do a full skin-care routine and admire yourself in the mirror for 3 whole minutes', note: 'Appreciate your glow' },
  { id: 6, category: 'Self Care', item: 'Put your phone on Do Not Disturb for an entire evening without feeling guilty', note: 'Digital peace' },
  { id: 7, category: 'Music & Vibes', item: 'Blast Chase Atlantic on max volume with headphones on in a dark room', note: 'The December experience' },
  { id: 8, category: 'Music & Vibes', item: 'Dance foolishly in your bedroom to an upbeat song with zero shame', note: 'Pure unedited joy' },
  { id: 9, category: 'Style & Beauty', item: 'Wear your favourite traditional outfit and take a picture for the archives', note: 'Green saree tier' },
  { id: 10, category: 'Style & Beauty', item: 'Keep your glasses crystal clean for a full 24 hours without smudges', note: 'Near impossible challenge' },
  { id: 11, category: 'Banter with Muharib', item: 'Say "broooo" at least 10 times in a single phone conversation', note: 'Signature vocabulary' },
  { id: 12, category: 'Banter with Muharib', item: 'Win an argument using only the single word "awein"', note: 'Masterclass in evasion' },
  { id: 13, category: 'Banter with Muharib', item: 'Threaten to slap Muharib through the screen when he makes a lame joke', note: 'Regular routine' },
  { id: 14, category: 'Exploration', item: 'Visit a cozy cafe you have never been to and order the most aesthetic drink', note: 'New scenery' },
  { id: 15, category: 'Exploration', item: 'Spend an hour in a stationery shop picking out notebooks you will barely write in', note: 'Classic girl hobby' },
  { id: 16, category: 'Memories', item: 'Revisit an old voice note or photo from 2021 and laugh at how far we came', note: '5 years of history' },
  { id: 17, category: 'Memories', item: 'Write down 3 things you are genuinely proud of achieving in the past year', note: 'Self-acknowledgement' },
  { id: 18, category: 'Kindness', item: 'Do something quietly sweet for Didi or your family without telling them beforehand', note: 'Family love' },
  { id: 19, category: 'Kindness', item: 'Compliment yourself in your journal and actually believe every word', note: 'Self-love' },
  { id: 20, category: 'Goals', item: 'Finish that one pending study topic and reward yourself with dessert', note: 'Coaching victory' },
  { id: 21, category: 'Goals', item: 'Set one brave, exciting goal for this year that gives you butterflies', note: 'Dreaming big' },
  { id: 22, category: 'Peace', item: 'Watch a sunset from start to finish without checking social media once', note: 'Golden hour stillness' },
  { id: 23, category: 'Peace', item: 'Forgive yourself for something you thought you should have handled better', note: 'Release the weight' },
  { id: 24, category: 'Connection', item: 'Have a 1-hour midnight conversation about future dreams with Muharib', note: 'Planning tomorrow' },
  { id: 25, category: 'Celebration', item: 'Blow out a real or digital candle and make a wish from the bottom of your heart', note: 'Birthday magic' },
  { id: 26, category: 'The Final Promise', item: 'Remember that you are cherished, celebrated, and deeply loved every day of the year', note: 'Permanent truth' },
];

// Memory Lane 6 Chapters
export const MEMORY_LANE_6: MemoryChapter[] = [
  {
    id: 1,
    title: 'Chapter 1: The Beginning (June 2021)',
    era: 'Summer 2021 · First Words',
    paragraphs: [
      'It began quietly, as the most enduring things usually do. No thunderclaps, no dramatic declarations—just a group chat, a screen glowing in the dark, and a girl whose dry wit cut through the noise.',
      '26 June 2021 became the anchor date. Back then, we were two kids figuring out how to converse across distances, testing boundaries with jokes, and realizing very quickly that neither of us was ordinary to the other.',
    ],
    keepsakeQuote: '"You weren\'t just someone I liked; you became the one person with whom everything felt real."',
  },
  {
    id: 2,
    title: 'Chapter 2: Random Conversations & The Unwritten Code',
    era: '2021–2023 · The Foundation of Friendship',
    paragraphs: [
      'We spent hours discussing absolutely nothing of global importance. What made a proper French toast, why 4 eggs was an excessive culinary decision, why Coke Zero was superior to normal cola, and how someone could be so stubborn about charging their phone.',
      'In those endless hours of banter, the foundation of friendship solidified. Before romance, before letters, before declarations—there was this indestructible camaraderie. We became twin brain cells, saying the same ridiculous line at the exact same second.',
    ],
    keepsakeQuote: '"Best friends who learned how to love each other without losing the laughter."',
  },
  {
    id: 3,
    title: 'Chapter 3: Little Traditions (Donuts, Chai & 67)',
    era: 'Everyday Lore · The Inside Universe',
    paragraphs: [
      'Every relationship has its currency. Ours was paid in chilled Coke Zero cans, warm bakery donuts, cups of cardamom chai, and the mysterious code of "67".',
      'Neither of us remembers who said it first, but whenever the silence needed breaking, "67" was deployed, followed immediately by that uncontrollable Mwhehehehhe laugh. These were the tiny rituals that built our sanctuary.',
    ],
    keepsakeQuote: '"Our inside jokes are our private nation, and nobody else has the passport."',
  },
  {
    id: 4,
    title: 'Chapter 4: The Silly Side & Mutual Roasting',
    era: 'The Art of Teasing · Defense & Comebacks',
    paragraphs: [
      'You are the only person who can call me "annoying" and make it sound like a compliment. You are the only person who can threaten violence through a chat box and have me smiling like an idiot.',
      'Your default answer "awein" became your legal shield against my long paragraphs. And my response was always to write another paragraph just to watch your fake annoyed expression.',
    ],
    keepsakeQuote: '"Teasing you isn\'t just a hobby; it is my favourite language of affection."',
  },
  {
    id: 5,
    title: 'Chapter 5: Weathering Storms & The 15 Nov Break',
    era: 'Autumn 2023–2025 · Loyalty Tested & Proven',
    paragraphs: [
      'It was not always sunshine and jokes. There were difficult seasons. Pressure from studies, exams, family expectations, and heavy personal days.',
      'When you asked for space during exams on 15 November, I promised this wasn\'t goodbye. And when you returned on 25 November, our trust was ironclad. You taught me what it meant to wait without resentment, and I learned that true love does not panic in the quiet.',
    ],
    keepsakeQuote: '"Distance only separates bodies; it cannot loosen a thread tied by five years of respect."',
  },
  {
    id: 6,
    title: 'Chapter 6: Today & Tomorrow (16 January 2027)',
    era: 'Present Day · The Living Keepsake',
    paragraphs: [
      'And now here we are. Sixteen January 2027. You have grown into an extraordinary, resilient, breathtaking young woman.',
      'This website, these letters, these 64 languages, these 100 reasons—they are simply the mirror showing you what I have seen every day since 2021. You are loved, you are valued, and your future is waiting with open arms.',
    ],
    keepsakeQuote: '"A world of flowers for one Ushmi. Happy Birthday. - Muharib"',
  },
];

// Letters Through the Seasons
export const LETTERS_SEASONS = [
  {
    season: 'Spring',
    title: 'When the Blossoms Return',
    theme: 'New Beginnings & Fresh Air',
    letter: 'Spring reminds me of your laughter when you are truly happy—fresh, sudden, and completely sweeping away whatever winter cold had settled in the room. May your new year bring this kind of effortless blossoming.',
  },
  {
    season: 'Summer',
    title: 'Warm Days & Chilled Drinks',
    theme: 'Energy, Light & Golden Hours',
    letter: 'Summer is the Coke Zero season, the late afternoon light hitting your glasses, the stubborn insistence on walking under shaded trees. May your days be vibrant and full of easy warmth.',
  },
  {
    season: 'Autumn',
    title: 'Falling Leaves & Quiet Thoughts',
    theme: 'Cozy Nostalgia & Deep Conversations',
    letter: 'Autumn belongs to our deep conversations. When the air turns crisp and evening arrives early, your words become softer and deeper. I cherish every single one of those hours.',
  },
  {
    season: 'Winter',
    title: 'January Cold & The Warmth of Your Birthday',
    theme: 'Sanctuary, Hot Chai & 16 January',
    letter: 'Winter is when you were born. When the world is coldest, your presence arrived to bring warmth, soft blankets, and celebrations. Sixteen January will always be the warmest day of winter for me.',
  },
];

// Message in a Bottle & Butterfly Wishes
export const BOTTLE_MESSAGE = {
  title: 'Message in a Corked Bottle',
  date: '16 January 2027',
  text: 'If this bottle drifted across five oceans and landed on your shore, it would carry only one message: You were never just a phase, a coincidence, or a chapter. You were the whole story I wanted to keep reading. Happy Birthday, Ushu.',
};

export const BUTTERFLY_WISHES_6 = [
  { id: 1, name: 'Golden Monarch', wish: 'May your steps always feel guided toward happiness.' },
  { id: 2, name: 'Misty Blue Swallowtail', wish: 'May your thoughts be quiet and your sleep deep.' },
  { id: 3, name: 'Emerald Glasswing', wish: 'May your health be vibrant and your energy boundless.' },
  { id: 4, name: 'Velvet Rosewing', wish: 'May you always know how deeply loved you are.' },
  { id: 5, name: 'Champagne Painted Lady', wish: 'May your laughter echo through every room you enter.' },
  { id: 6, name: 'Lavender Hairstreak', wish: 'May this year be the kindest chapter of your life.' },
];

// Rotating cute messages for Golden Flower button
export const ROTATING_FLOWER_MESSAGES = [
  'A garden built for Ushmi ❀',
  'Muharib was here ✦',
  'Tap for extra sparkle ✨',
  'Happy Birthday, Ushu! 🎂',
  '100,000 / 10 approved 🌸',
  'Green Saree Research verified 🌿',
  'Donuts + Coke Zero = Peace 🍩',
  'Keep smiling, babeee ✧',
  'No overthinking allowed today ⋆',
  '16 January forever 💌',
  'Your very own universe 🪐',
  'A world of flowers for one Ushmi ✿',
];
