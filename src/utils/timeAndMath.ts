export interface AnniversaryStats {
  years: number;
  months: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalDays: number;
  totalHours: number;
}

export interface BirthdayCountdown {
  isToday: boolean;
  calendarDays: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  targetYear: number;
}

export function getAnniversaryStats(now: Date = new Date()): AnniversaryStats {
  const start = new Date(2021, 5, 26, 0, 0, 0, 0); // 26 June 2021
  const todayMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0, 0);
  const diffMs = Math.max(0, now.getTime() - start.getTime());

  const totalSeconds = Math.floor(diffMs / 1000);
  const totalMinutes = Math.floor(totalSeconds / 60);
  const totalHours = Math.floor(totalMinutes / 60);
  const totalDays = Math.max(0, Math.round((todayMidnight.getTime() - start.getTime()) / 86400000));

  let years = now.getFullYear() - start.getFullYear();
  let months = now.getMonth() - start.getMonth();
  let days = now.getDate() - start.getDate();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const seconds = now.getSeconds();

  if (days < 0) {
    months -= 1;
    const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
    days += prevMonth.getDate();
  }

  if (months < 0) {
    years -= 1;
    months += 12;
  }

  if (years < 0) {
    years = 0;
    months = 0;
    days = 0;
  }

  return {
    years,
    months,
    days,
    hours,
    minutes,
    seconds,
    totalDays,
    totalHours,
  };
}

export function getBirthdayCountdown(now: Date = new Date()): BirthdayCountdown {
  const month = now.getMonth();
  const date = now.getDate();

  if (month === 0 && date === 16) {
    return {
      isToday: true,
      calendarDays: 0,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      targetYear: now.getFullYear(),
    };
  }

  let targetYear = now.getFullYear();
  if (month > 0 || (month === 0 && date > 16)) {
    targetYear += 1;
  }

  const todayMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0, 0);
  const target = new Date(targetYear, 0, 16, 0, 0, 0, 0);
  const calendarDays = Math.max(1, Math.round((target.getTime() - todayMidnight.getTime()) / 86400000));
  const diffMs = Math.max(0, target.getTime() - now.getTime());
  const totalSeconds = Math.floor(diffMs / 1000);

  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    isToday: false,
    calendarDays,
    days,
    hours,
    minutes,
    seconds,
    targetYear,
  };
}

export interface TargetBirthdayCountdown {
  reached: boolean;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export function getTargetBirthdayCountdown(now: Date = new Date()): TargetBirthdayCountdown {
  const target = new Date(2027, 0, 16, 0, 0, 0, 0); // 16 January 2027, 00:00 local time
  const diffMs = target.getTime() - now.getTime();

  if (diffMs <= 0) {
    return {
      reached: true,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    };
  }

  const totalSeconds = Math.floor(diffMs / 1000);
  return {
    reached: false,
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
  };
}

export function getNextAnniversaryCountdown(now: Date = new Date()): BirthdayCountdown {
  const month = now.getMonth();
  const date = now.getDate();

  if (month === 5 && date === 26) {
    return {
      isToday: true,
      calendarDays: 0,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      targetYear: now.getFullYear(),
    };
  }

  let targetYear = now.getFullYear();
  if (month > 5 || (month === 5 && date > 26)) {
    targetYear += 1;
  }

  const todayMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0, 0);
  const target = new Date(targetYear, 5, 26, 0, 0, 0, 0);
  const calendarDays = Math.max(1, Math.round((target.getTime() - todayMidnight.getTime()) / 86400000));
  const diffMs = Math.max(0, target.getTime() - now.getTime());
  const totalSeconds = Math.floor(diffMs / 1000);

  return {
    isToday: false,
    calendarDays,
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
    targetYear,
  };
}

export function getDailyIndex(now: Date, poolLength: number): number {
  if (poolLength <= 0) return 0;
  const key = `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;
  let hash = 0;
  for (let i = 0; i < key.length; i++) {
    hash = (hash * 31 + key.charCodeAt(i)) >>> 0;
  }
  return hash % poolLength;
}

export interface FictionalLoveResult {
  percentage: number;
  verdict: string;
  disclaimer: string;
}

const KNOWN_NAMES = [
  'ushmi',
  'ushu',
  'ushuu',
  'ushmii',
  'ushuuu',
  'muharib',
  'muhammad',
  'ibrahim',
  'bish',
  'bbggg',
  'baee',
  'baree',
  'bae',
  'gudboi',
  'madam',
  'yara',
];

export function calculateFictionalLove(rawA: string, rawB: string): FictionalLoveResult {
  const a = rawA.trim().toLowerCase();
  const b = rawB.trim().toLowerCase();

  if (!a || !b) {
    return {
      percentage: 0,
      verdict: 'Pehle dono names likho na bro, khali dabba calculate nhi kr skta.',
      disclaimer: '[FICTIONAL / FOR FUN ONLY — NOT REAL SCIENCE]',
    };
  }

  const aKnown = KNOWN_NAMES.some((n) => a.includes(n));
  const bKnown = KNOWN_NAMES.some((n) => b.includes(n));

  if (aKnown && bKnown) {
    const seed = (a.length + b.length) % 7;
    const percentage = 100 + seed;
    return {
      percentage,
      verdict:
        'System math crashed. 5 saal + 4-egg french toast + donut bribery ne calculator tod diya. Officially stuck together.',
      disclaimer: '[FICTIONAL / FOR FUN ONLY — RIGGED BY MUHARIB]',
    };
  }

  let hash = 0;
  const combined = `${a}::${b}`;
  for (let i = 0; i < combined.length; i++) {
    hash = (hash * 37 + combined.charCodeAt(i)) >>> 0;
  }
  const percentage = 42 + (hash % 55);
  return {
    percentage,
    verdict:
      percentage > 80
        ? 'Theek thak compatibility hai, magar Ushmi & Muharib jitni dramatic nhi.'
        : 'System says: try donuts first, phir dekhna.',
    disclaimer: '[FICTIONAL / FOR FUN ONLY — PURELY RANDOMIZED]',
  };
}

export interface QuizScoreResult {
  score: number;
  total: number;
  rankTitle: string;
  commentary: string;
}

export function scoreQuiz(
  answers: Record<number, number>,
  correctIndices: number[]
): QuizScoreResult {
  const total = correctIndices.length;
  let score = 0;
  for (let i = 0; i < total; i++) {
    if (answers[i] === correctIndices[i]) {
      score += 1;
    }
  }

  if (score === total) {
    return {
      score,
      total,
      rankTitle: 'Certified USHMI.exe Lore Master',
      commentary: 'Mwhehehehhe full score!! Yad bhi rh gya sab kuch, respect madam.',
    };
  }
  if (score >= Math.ceil(total * 0.7)) {
    return {
      score,
      total,
      rankTitle: 'Senior Donut & Attitude Officer',
      commentary: 'Acha score hai bishshshs, bas thoda aur focus chahiye tha.',
    };
  }
  return {
    score,
    total,
    rankTitle: 'Temporary Stranger Mode',
    commentary: 'Abe oyee itna kam score?? Chalo donuts khilao aur dubara try kro.',
  };
}

export interface SearchablePage {
  id: number;
  title: string;
  subtitle: string;
  summary: string;
  keywords: string[];
  chapterTitle: string;
}

export function searchPages<T extends SearchablePage>(pages: T[], query: string): T[] {
  const q = query.trim().toLowerCase();
  if (!q) return pages;
  return pages.filter((p) => {
    if (String(p.id) === q || `page ${p.id}` === q) return true;
    const haystack = [p.title, p.subtitle, p.summary, p.chapterTitle, ...p.keywords]
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  });
}

export function pickRandomIndex(length: number, currentIndex?: number): number {
  if (length <= 1) return 0;
  let next = Math.floor(Math.random() * length);
  if (currentIndex !== undefined && next === currentIndex) {
    next = (next + 1) % length;
  }
  return next;
}

export interface LockedLetterCheckResult {
  unlocked: boolean;
  isEmpty: boolean;
  normalized: string;
  teaseMessage: string;
}

const LOCKED_LETTER_TEASES = [
  'Abee suno na, gudboi itna pyaar sa yahi bulata h — 4 letters, U se shuru! Dubara try kro.',
  'Oyee madam, tumhara chota wala naam bhool gyin?? Hints upar likhe hain, phir sa try kro!',
  'Galat jawab bishshshs! Hints dekho: 4 letters, starts with U, zero overthinking!',
  'Itna attitude?? 4 letters ka pyaara naam hai yaar, bina dare likho dubara!',
  'Mwhehehehhe nice try! Hint: U_H_ — itna aasaan hai baee, ek baar aur try kro!',
];

export function checkLockedLetterPassword(
  rawInput: string,
  wrongAttempts: number = 0
): LockedLetterCheckResult {
  const normalized = rawInput.trim().toLowerCase();
  if (!normalized) {
    return {
      unlocked: false,
      isEmpty: true,
      normalized,
      teaseMessage: 'Khali dabba mat submit kro madam — hint padh ke 4 letters wala naam likho!',
    };
  }
  if (normalized === 'ushu') {
    return {
      unlocked: true,
      isEmpty: false,
      normalized,
      teaseMessage: '',
    };
  }
  const idx = Math.abs(wrongAttempts) % LOCKED_LETTER_TEASES.length;
  return {
    unlocked: false,
    isEmpty: false,
    normalized,
    teaseMessage: LOCKED_LETTER_TEASES[idx],
  };
}

export function filterWorshipCompliments<T extends { category: string }>(
  items: T[],
  category: string
): T[] {
  if (!category || category === 'All') return items;
  const filtered = items.filter((item) => item.category === category);
  return filtered.length > 0 ? filtered : items;
}

export interface WorshipAuditSummary {
  totalScore: number;
  label: string;
  hinglishVerdict: string;
}

export function evaluateWorshipAudit(
  selectedTraits: string[],
  baseCount: number = 5
): WorshipAuditSummary {
  const count = selectedTraits.length;
  if (count === 0) {
    return {
      totalScore: 98,
      label: 'Baseline Aesthetic Queen (Fictional)',
      hinglishVerdict:
        'Bina kisi extra trait select kiye bhi mirror selfie aesthetics 98% pe hain — upar traits tap kr ke dekho!',
    };
  }
  const totalScore = Math.min(100, 94 + Math.min(6, count)) + count * 12;
  if (count >= baseCount) {
    return {
      totalScore,
      label: 'FULL SYSTEM MELTDOWN · DANGEROUSLY CUTE',
      hinglishVerdict:
        'Dark bob, black high-neck, delicate necklace + ring, shy hand-on-cheek aur peeking eyes ek saath — quality low phir bhi tum clear sab sa zyada aur banda totally gone.',
    };
  }
  return {
    totalScore,
    label: `Aesthetic Surge (${count} traits active)`,
    hinglishVerdict: `${selectedTraits.join(' + ')} — itna subtle aur dangerous combination sirf Ushu pe hi suit krta hai!`,
  };
}

export function evaluateSareeAudit(
  selectedTraits: string[],
  baseCount: number = 6
): WorshipAuditSummary {
  const count = selectedTraits.length;
  if (count === 0) {
    return {
      totalScore: 99,
      label: 'Baseline Royal Aura (Fictional)',
      hinglishVerdict:
        'Bina kuch select kiye bhi green saree + glasses ka aura 99% pe hai — upar traits tap kr ke guard cat ko test kro!',
    };
  }
  const totalScore = Math.min(100, 95 + Math.min(5, count)) + count * 14;
  if (count >= baseCount) {
    return {
      totalScore,
      label: 'GUARD CAT OVERLOAD · ROYAL SAREE PERFECTION',
      hinglishVerdict:
        'Green saree, gold-beige border, glasses, choti bindi, green bangles, round pendant, hand-behind-head pose aur neck pe guard cat — traditional perfection officially unbeatable!',
    };
  }
  return {
    totalScore,
    label: `Royal Surge (${count} traits active)`,
    hinglishVerdict: `${selectedTraits.join(' + ')} — itni royal aur dangerously smart look sirf tumhi pe jachti hai madam.`,
  };
}


