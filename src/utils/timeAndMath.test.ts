import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getAnniversaryStats,
  getBirthdayCountdown,
  getNextAnniversaryCountdown,
  getTargetBirthdayCountdown,
  getDailyIndex,
  calculateFictionalLove,
  scoreQuiz,
  searchPages,
  checkLockedLetterPassword,
  filterWorshipCompliments,
  evaluateWorshipAudit,
  evaluateSareeAudit,
} from './timeAndMath';
import { PAGES, CHAPTERS } from '../data/pages';
import { BACKGROUND_MUSIC_PLAYLIST, LNGSHOT_PLAYLIST } from '../data/musicPlaylist';
import {
  COMPLIMENTS,
  ROASTS,
  ROMANTIC_NOTES,
  REASSURANCES,
  SYSTEM_NOTIFICATIONS,
  LETTERS,
  LOCKED_RAW_LETTER,
  QUIZ_QUESTIONS,
} from '../data/contentPools';
import {
  MIRROR_OBSERVATION_TRAITS,
  WORSHIP_COMPLIMENTS,
  WORSHIP_FLIP_CARDS,
  WORSHIP_METERS,
} from '../data/appearanceWorship';
import {
  SAREE_COMPLIMENTS,
  SAREE_FLIP_CARDS,
  SAREE_METERS,
  SAREE_TRAITS,
} from '../data/sareeWorship';
import { NOVEL_ARCS, NOVEL_CHAPTERS, NOVEL_META } from '../data/novelChapters';
import {
  computeNovelStats,
  getNextNovelChapter,
  getPrevNovelChapter,
  parseAppRoute,
  toggleNovelReadChapter,
} from './novelState';

test('anniversary counter computes exact elapsed time from 26 June 2021', () => {
  const sample = new Date(2026, 11, 16, 4, 10, 30); // Dec 16, 2026
  const stats = getAnniversaryStats(sample);
  assert.equal(stats.years, 5);
  assert.equal(stats.months, 5);
  assert.equal(stats.days, 20);
  assert.ok(stats.totalDays > 1990);
  assert.equal(stats.hours, 4);
  assert.equal(stats.minutes, 10);
});

test('birthday countdown targets Jan 16 with exact calendarDays and detects birthday day', () => {
  const dec16 = new Date(2026, 11, 16, 12, 0, 0);
  const cd = getBirthdayCountdown(dec16);
  assert.equal(cd.isToday, false);
  assert.equal(cd.targetYear, 2027);
  assert.equal(cd.calendarDays, 31); // Dec 16 -> Jan 16 is 31 calendar days
  assert.equal(cd.days, 30); // Dec 16 noon -> Jan 16 midnight = 30d 12h

  const jan15 = new Date(2027, 0, 15, 22, 0, 0);
  const tomorrowCd = getBirthdayCountdown(jan15);
  assert.equal(tomorrowCd.isToday, false);
  assert.equal(tomorrowCd.calendarDays, 1);

  const jan16 = new Date(2027, 0, 16, 9, 0, 0);
  const todayCd = getBirthdayCountdown(jan16);
  assert.equal(todayCd.isToday, true);
  assert.equal(todayCd.calendarDays, 0);
  assert.equal(todayCd.days, 0);
});

test('target birthday countdown targets 16 January 2027 00:00 local time across boundaries and stops at zero when reached', () => {
  const dec17 = new Date(2026, 11, 17, 7, 39, 27);
  const res1 = getTargetBirthdayCountdown(dec17);
  assert.equal(res1.reached, false);
  assert.equal(res1.days, 29);
  assert.equal(res1.hours, 16);
  assert.equal(res1.minutes, 20);
  assert.equal(res1.seconds, 33);

  const yearBoundary = new Date(2026, 11, 31, 23, 59, 59);
  const resBoundary = getTargetBirthdayCountdown(yearBoundary);
  assert.deepEqual(resBoundary, { reached: false, days: 15, hours: 0, minutes: 0, seconds: 1 });

  const newYear = new Date(2027, 0, 1, 0, 0, 0);
  assert.deepEqual(getTargetBirthdayCountdown(newYear), {
    reached: false,
    days: 15,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  const midnight = new Date(2027, 0, 16, 0, 0, 0);
  assert.deepEqual(getTargetBirthdayCountdown(midnight), {
    reached: true,
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  const after = new Date(2027, 1, 1, 12, 0, 0);
  assert.deepEqual(getTargetBirthdayCountdown(after), {
    reached: true,
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
});

test('next anniversary countdown targets June 26', () => {
  const dec16 = new Date(2026, 11, 16, 0, 0, 0);
  const nextAnniv = getNextAnniversaryCountdown(dec16);
  assert.equal(nextAnniv.isToday, false);
  assert.equal(nextAnniv.targetYear, 2027);
  assert.ok(nextAnniv.days > 180);

  const june26 = new Date(2027, 5, 26, 10, 0, 0);
  assert.equal(getNextAnniversaryCountdown(june26).isToday, true);
});

test('daily index is deterministic for a given date', () => {
  const d = new Date(2026, 11, 16);
  const i1 = getDailyIndex(d, COMPLIMENTS.length);
  const i2 = getDailyIndex(d, COMPLIMENTS.length);
  assert.equal(i1, i2);
  assert.ok(i1 >= 0 && i1 < COMPLIMENTS.length);
});

test('fictional love calculator marks fictional disclaimer and handles Ushmi + Muharib', () => {
  const res = calculateFictionalLove('Ushmi', 'Muharib');
  assert.ok(res.percentage >= 100);
  assert.ok(res.disclaimer.includes('FICTIONAL'));

  const empty = calculateFictionalLove('', 'Muharib');
  assert.equal(empty.percentage, 0);
});

test('quiz scoring evaluates answers accurately', () => {
  const correctIndices = QUIZ_QUESTIONS.map((q) => q.correctIndex);
  const allRight: Record<number, number> = {};
  correctIndices.forEach((ans, i) => {
    allRight[i] = ans;
  });
  const perfect = scoreQuiz(allRight, correctIndices);
  assert.equal(perfect.score, QUIZ_QUESTIONS.length);
  assert.equal(perfect.total, QUIZ_QUESTIONS.length);
});

test('all 126 pages exist sequentially with unique slugs and valid chapters', () => {
  assert.equal(PAGES.length, 126);
  const ids = new Set<number>();
  const slugs = new Set<string>();
  const chapterIds = new Set(CHAPTERS.map((c) => c.id));

  PAGES.forEach((page, index) => {
    assert.equal(page.id, index + 1);
    assert.ok(!ids.has(page.id));
    assert.ok(!slugs.has(page.slug));
    assert.ok(chapterIds.has(page.chapterId));
    ids.add(page.id);
    slugs.add(page.slug);
  });

  // Page 90: Flirty Teasy Letter 2 – Tumhari Smile Aur Tumhari Adaein
  const page90 = PAGES[89];
  assert.equal(page90.id, 90);
  assert.equal(page90.slug, 'flirty-teasy-letter-2-tumhari-smile-aur-tumhari-adaein');
  assert.equal(page90.title, 'Flirty Teasy Letter 2 – Tumhari Smile Aur Tumhari Adaein');
  assert.equal(page90.layoutType, 'verbatim-letter');
  assert.equal(page90.leadParagraphs.length, 15);
  assert.equal(page90.leadParagraphs[0], 'Dear Ushmi,');
  assert.equal(page90.leadParagraphs[1], 'Ushmiiii, ek sawaal poochun? Tum itni pyari kyun hooooo? Like seriously, kabhi kabhi mujhe lagta hai tumne apni personality mein unnecessarily itni saari cute cheezein kyun add kar rakhi hain. Ek insaan mein itni saari qualities honi zaroori hain kya? Thora balance bhi hona chahiye na madam. Hum jaise normal logon ko bhi jeene do.');
  assert.equal(page90.leadParagraphs[14], 'Your Muharib');

  assert.deepEqual(parseAppRoute('#/page/90/' + page90.slug, '', PAGES, 55), {
    section: 'diary',
    pageId: 90,
  });

  // Page 91: Flirty Teasy Letter 3 – Tumhari Aankhein, Tumhari Ada, Aur Tumhari Woh Chhoti Si Shararat
  const page91 = PAGES[90];
  assert.equal(page91.id, 91);
  assert.equal(page91.slug, 'flirty-teasy-letter-3-tumhari-aankhein-tumhari-ada-aur-tumhari-woh-chhoti-si-shararat');
  assert.equal(page91.title, 'Flirty Teasy Letter 3 – Tumhari Aankhein, Tumhari Ada, Aur Tumhari Woh Chhoti Si Shararat');
  assert.equal(page91.layoutType, 'verbatim-letter');
  assert.equal(page91.leadParagraphs.length, 14);
  assert.equal(page91.leadParagraphs[0], 'Dear Ushmi,');
  assert.equal(page91.leadParagraphs[13], 'Your Muharib');

  assert.deepEqual(parseAppRoute('#/page/91/' + page91.slug, '', PAGES, 55), {
    section: 'diary',
    pageId: 91,
  });

  // Page 92: Flirty Teasy Letter 4 – Tumhein Tang Karna Meri Pasandida Aadat Hai
  const page92 = PAGES[91];
  assert.equal(page92.id, 92);
  assert.equal(page92.slug, 'flirty-teasy-letter-4-tumhein-tang-karna-meri-pasandida-aadat-hai');
  assert.equal(page92.title, 'Flirty Teasy Letter 4 – Tumhein Tang Karna Meri Pasandida Aadat Hai');
  assert.equal(page92.layoutType, 'verbatim-letter');
  assert.equal(page92.leadParagraphs.length, 15);
  assert.equal(page92.leadParagraphs[0], 'Dear Ushmi,');
  assert.equal(page92.leadParagraphs[14], 'Your Muharib');

  assert.deepEqual(parseAppRoute('#/page/92/' + page92.slug, '', PAGES, 55), {
    section: 'diary',
    pageId: 92,
  });

  // Page 93: Flirty Teasy Letter 5 – Ek Chhoti Si Good Night, Bas Tumhare Liye
  const page93 = PAGES[92];
  assert.equal(page93.id, 93);
  assert.equal(page93.slug, 'flirty-teasy-letter-5-ek-chhoti-si-good-night-bas-tumhare-liye');
  assert.equal(page93.title, 'Flirty Teasy Letter 5 – Ek Chhoti Si Good Night, Bas Tumhare Liye');
  assert.equal(page93.layoutType, 'verbatim-letter');
  assert.equal(page93.leadParagraphs.length, 13);
  assert.equal(page93.leadParagraphs[0], 'Dear Ushmi,');
  assert.equal(page93.leadParagraphs[12], 'Your Muharib');

  assert.deepEqual(parseAppRoute('#/page/93/' + page93.slug, '', PAGES, 55), {
    section: 'diary',
    pageId: 93,
  });

  // Page 94: Flirty Teasy Letter 6 – Sorry Bolna Bhi Ek Ada Hai, Madam Ko Manana Meri Zaroorat Hai
  const page94 = PAGES[93];
  assert.equal(page94.id, 94);
  assert.equal(page94.slug, 'flirty-teasy-letter-6-sorry-bolna-bhi-ek-ada-hai-madam-ko-manana-meri-zaroorat-hai');
  assert.equal(page94.title, 'Flirty Teasy Letter 6 – Sorry Bolna Bhi Ek Ada Hai, Madam Ko Manana Meri Zaroorat Hai');
  assert.equal(page94.layoutType, 'verbatim-letter');
  assert.equal(page94.leadParagraphs.length, 26);
  assert.equal(page94.leadParagraphs[0], 'Dear Ushmi,');
  assert.equal(page94.leadParagraphs[25], 'Your Muharib');

  assert.deepEqual(parseAppRoute('#/page/94/' + page94.slug, '', PAGES, 55), {
    section: 'diary',
    pageId: 94,
  });

  // Chapter 07 Birthday Universe Checks
  // Page 95: Mega Birthday Wish for Ushmi
  const page95 = PAGES[94];
  assert.equal(page95.id, 95);
  assert.equal(page95.slug, 'mega-birthday-wish');
  assert.equal(page95.chapterId, 'birthday-universe');
  assert.equal(page95.layoutType, 'birthday-mega-wish');

  // Page 96: A Garden Full of I Love Yous – 64 Languages
  const page96 = PAGES[95];
  assert.equal(page96.id, 96);
  assert.equal(page96.slug, 'garden-64-languages');
  assert.equal(page96.layoutType, 'birthday-garden-64');

  // Page 97: 100 Little Reasons, One Very Special Ushmi
  const page97 = PAGES[96];
  assert.equal(page97.id, 97);
  assert.equal(page97.slug, '100-reasons-ushmi');
  assert.equal(page97.layoutType, 'birthday-reasons-100');

  // Page 116: Letters Through Seasons (renumbered from old 117)
  const page116 = PAGES[115];
  assert.equal(page116.id, 116);
  assert.equal(page116.slug, 'letters-through-seasons');
  assert.equal(page116.layoutType, 'birthday-seasons');

  // Page 121: Final Surprise (renumbered from old 122)
  const page121 = PAGES[120];
  assert.equal(page121.id, 121);
  assert.equal(page121.slug, 'birthday-final-surprise');
  assert.equal(page121.layoutType, 'birthday-final-surprise');

  // Page 122: Birthday Hub (renumbered from old 123)
  const page122 = PAGES[121];
  assert.equal(page122.id, 122);
  assert.equal(page122.slug, 'birthday-universe-hub');
  assert.equal(page122.layoutType, 'birthday-hub');

  // Page 123: 3. Late Night Flirty — Neend Nahi Aa Rahi, Tumhari Yaad Aa Rahi Hai
  const page123 = PAGES[122];
  assert.equal(page123.id, 123);
  assert.equal(page123.slug, 'late-night-flirty-neend-nahi-aa-rahi-tumhari-yaad-aa-rahi-hai');
  assert.equal(page123.title, '3. Late Night Flirty — Neend Nahi Aa Rahi, Tumhari Yaad Aa Rahi Hai');
  assert.equal(
    page123.subtitle,
    'Six Flirty & Teasy Love Letters for Ushmi — Written by Muharib · Hinglish / Roman Urdu · Extra teasing, extra compliments, and lots of affection.'
  );
  assert.equal(page123.layoutType, 'verbatim-letter');
  assert.equal(page123.leadParagraphs.length, 20);
  assert.equal(page123.leadParagraphs[0], 'Dear Ushmi,');
  assert.equal(page123.leadParagraphs[1], 'Ushmiiiiiiii.');
  assert.equal(page123.leadParagraphs[19], 'Your Muharib');

  // Route aliases
  assert.deepEqual(parseAppRoute('#/birthday', '', PAGES, 55), {
    section: 'diary',
    pageId: 95,
  });
  assert.deepEqual(parseAppRoute('#/garden', '', PAGES, 55), {
    section: 'diary',
    pageId: 95,
  });
  assert.deepEqual(parseAppRoute('#/photo-gallery-keepsakes', '', PAGES, 55), {
    section: 'diary',
    pageId: 116,
  });
  assert.deepEqual(parseAppRoute('#/page/116/photo-gallery-keepsakes', '', PAGES, 55), {
    section: 'diary',
    pageId: 116,
  });
  assert.deepEqual(parseAppRoute('#/page/122/' + page122.slug, '', PAGES, 55), {
    section: 'diary',
    pageId: 122,
  });
  assert.deepEqual(parseAppRoute('#/page/123/' + page123.slug, '', PAGES, 55), {
    section: 'diary',
    pageId: 123,
  });

  // Page 124: 4. Playful Jealousy — Tum Sirf Meri Favourite Ho, Samajh Gayi
  const page124 = PAGES[123];
  assert.equal(page124.id, 124);
  assert.equal(page124.slug, 'playful-jealousy-tum-sirf-meri-favourite-ho-samajh-gayi');
  assert.equal(page124.title, '4. Playful Jealousy — Tum Sirf Meri Favourite Ho, Samajh Gayi');
  assert.equal(
    page124.subtitle,
    'Six Flirty & Teasy Love Letters for Ushmi — Written by Muharib · Hinglish / Roman Urdu · Extra teasing, extra compliments, and lots of affection.'
  );
  assert.equal(page124.layoutType, 'verbatim-letter');
  assert.equal(page124.leadParagraphs.length, 21);
  assert.equal(page124.leadParagraphs[0], 'Dear Ushmi,');
  assert.equal(
    page124.leadParagraphs[1],
    'Ushmiiii, ek important announcement karni hai. Please apni full attention idhar dena because yeh matter bohot serious hai. Main officially declare karta hoon ke tum meri favourite troublemaker ho. Aur is position par kisi aur ko appoint karne ki permission nahi hai.'
  );
  assert.equal(page124.leadParagraphs[20], 'Your Muharib');

  assert.deepEqual(parseAppRoute('#/page/124/' + page124.slug, '', PAGES, 55), {
    section: 'diary',
    pageId: 124,
  });

  // Page 125: 5. Compliment Bomb — Tumhein Dekh Kar Dil Karta Hai Bas Dekhta Rahoon
  const page125 = PAGES[124];
  assert.equal(page125.id, 125);
  assert.equal(page125.slug, 'compliment-bomb-tumhein-dekh-kar-dil-karta-hai-bas-dekhta-rahoon');
  assert.equal(page125.title, '5. Compliment Bomb — Tumhein Dekh Kar Dil Karta Hai Bas Dekhta Rahoon');
  assert.equal(
    page125.subtitle,
    'Six Flirty & Teasy Love Letters for Ushmi — Written by Muharib · Hinglish / Roman Urdu · Extra teasing, extra compliments, and lots of affection.'
  );
  assert.equal(page125.layoutType, 'verbatim-letter');
  assert.equal(page125.leadParagraphs.length, 23);
  assert.equal(page125.leadParagraphs[0], 'Dear Ushmi,');
  assert.equal(page125.leadParagraphs[1], 'USHMIIIIIIII.');
  assert.equal(page125.leadParagraphs[22], 'Your Muharib');

  assert.deepEqual(parseAppRoute('#/page/125/' + page125.slug, '', PAGES, 55), {
    section: 'diary',
    pageId: 125,
  });

  // Page 126: The Final Letter — Meri Prinxess Ke Naam (Complete)
  const page126 = PAGES[125];
  assert.equal(page126.id, 126);
  assert.equal(page126.slug, 'final-letter-meri-prinxess-ke-naam');
  assert.equal(page126.title, 'The Final Letter — Meri Prinxess Ke Naam');
  assert.equal(page126.layoutType, 'verbatim-letter');
  assert.equal(page126.leadParagraphs.length, 82);
  assert.equal(page126.leadParagraphs[0], 'Ushmiiii bishhhhhh');
  assert.equal(page126.leadParagraphs[4].endsWith('meri yaadon mein hamesha rahega.'), true);
  assert.equal(page126.leadParagraphs[5].startsWith('Aur ek baat suno meri prinxess.'), true);
  assert.equal(page126.leadParagraphs[12].endsWith('aur apne axtions sy dikhana xhahta hun.'), true);
  assert.equal(page126.leadParagraphs[13].startsWith('Thank you Ushmi. Thank you meri jaan.'), true);
  assert.equal(page126.leadParagraphs[19].endsWith('Prinxess ki requirements ko ignore nahi kiya ja sakta.'), true);
  assert.equal(page126.leadParagraphs[20].startsWith('Main tumhare saath sirf axhay waqt ki planning nahi karna xhahta.'), true);
  assert.equal(page126.leadParagraphs[26].endsWith('Normal tareeqay sy kaisay guzar sakta hai?'), true);
  assert.equal(page126.leadParagraphs[27].startsWith('Main xhahta hun tum apni zindagi mein bohot si beautiful memories banao.'), true);
  assert.equal(page126.leadParagraphs[33].endsWith('main usay bhi utni hi izzat dun.'), true);
  assert.equal(page126.leadParagraphs[34].startsWith('Ushmiiii meri jaan tumhare liye mere dil mein bohot saari apprexiation hai.'), true);
  assert.equal(page126.leadParagraphs[41].endsWith('apni health aur happiness bhi important hain.'), true);
  assert.equal(page126.leadParagraphs[42].startsWith('Mujhe tumhare saath woh life xhahiye'), true);
  assert.equal(page126.leadParagraphs[50].endsWith('apni nazron mein bhi valuable ho.'), true);
  assert.equal(page126.leadParagraphs[51].startsWith('Mujhe tumhari woh side bhi pasand hai'), true);
  assert.equal(page126.leadParagraphs[59].endsWith('kitna kuxh seekha aur kitna aagay aaye.'), true);
  assert.equal(page126.leadParagraphs[60].startsWith('Meri jaan tum meri zindagi mein ek bohot pyara hissa ho.'), true);
  assert.equal(page126.leadParagraphs[70].endsWith('prinxess treatment de.'), true);
  assert.equal(page126.leadParagraphs[71].startsWith('Aur ab meri baeeeeee.'), true);
  assert.equal(page126.leadParagraphs[81].endsWith('Muharib.'), true);
  assert.equal(/[cC]/.test(page126.leadParagraphs.join('\n')), false);

  assert.deepEqual(parseAppRoute('#/page/126/' + page126.slug, '', PAGES, 55), {
    section: 'diary',
    pageId: 126,
  });
});

test('searchPages filters across page numbers, titles, and new keywords', () => {
  const donutHits = searchPages(PAGES, 'coke zero');
  assert.ok(donutHits.some((p) => p.slug === 'donut-date'));
  const wallpaperHits = searchPages(PAGES, 'wallpaper');
  assert.ok(wallpaperHits.some((p) => p.slug === 'wallpaper-wala-scene'));
  const sareeHits = searchPages(PAGES, 'saree');
  assert.ok(sareeHits.some((p) => p.slug === 'saree-wala-scene'));
  assert.ok(sareeHits.some((p) => p.id === 82));
  const lockedHits = searchPages(PAGES, 'ushu');
  assert.ok(lockedHits.some((p) => p.slug === 'locked-letter'));
  const byNumber = searchPages(PAGES, '81');
  assert.ok(byNumber.some((p) => p.id === 81));
  const byNumber82 = searchPages(PAGES, '82');
  assert.ok(byNumber82.some((p) => p.id === 82));
  for (let num = 83; num <= 126; num++) {
    assert.ok(searchPages(PAGES, String(num)).some((p) => p.id === num));
  }
});

test('locked letter password accepts ushu case-insensitively with spaces and never locks out', () => {
  assert.equal(checkLockedLetterPassword('ushu').unlocked, true);
  assert.equal(checkLockedLetterPassword('USHU').unlocked, true);
  assert.equal(checkLockedLetterPassword('  UsHu  ').unlocked, true);

  const empty = checkLockedLetterPassword('   ', 0);
  assert.equal(empty.unlocked, false);
  assert.equal(empty.isEmpty, true);
  assert.ok(empty.teaseMessage.length > 0);

  const wrong0 = checkLockedLetterPassword('ushmi', 0);
  const wrong1 = checkLockedLetterPassword('gudboi', 1);
  const wrong99 = checkLockedLetterPassword('nope', 99);
  assert.equal(wrong0.unlocked, false);
  assert.equal(wrong1.unlocked, false);
  assert.equal(wrong99.unlocked, false);
  assert.notEqual(wrong0.teaseMessage, wrong1.teaseMessage);
  assert.ok(wrong99.teaseMessage.length > 0);
});

test('locked raw letter matches exact verbatim text', () => {
  assert.equal(LOCKED_RAW_LETTER.startsWith('Ushmiiii sun na aj bilkul sach bolna h'), true);
  assert.equal(LOCKED_RAW_LETTER.endsWith('ilyyyyy sooo muchhh bishshshs'), true);
  assert.ok(LOCKED_RAW_LETTER.includes('tum meri best friend ho 5 saal sa sath ho'));
});

test('appearance worship filtering and audit calculation behave deterministically', () => {
  assert.ok(WORSHIP_COMPLIMENTS.length >= 36);
  assert.ok(WORSHIP_FLIP_CARDS.length >= 6);
  assert.ok(WORSHIP_METERS.length >= 5);

  const haircutOnly = filterWorshipCompliments(WORSHIP_COMPLIMENTS, 'Haircut');
  assert.ok(haircutOnly.length >= 5);
  assert.ok(haircutOnly.every((item) => item.category === 'Haircut'));
  assert.equal(filterWorshipCompliments(WORSHIP_COMPLIMENTS, 'All').length, WORSHIP_COMPLIMENTS.length);

  const emptyAudit = evaluateWorshipAudit([], MIRROR_OBSERVATION_TRAITS.length);
  assert.equal(emptyAudit.totalScore, 98);
  const fullAudit = evaluateWorshipAudit(MIRROR_OBSERVATION_TRAITS, MIRROR_OBSERVATION_TRAITS.length);
  assert.ok(fullAudit.totalScore > 150);
  assert.ok(fullAudit.hinglishVerdict.includes('quality low phir bhi tum clear sab sa zyada'));
});

test('saree worship filtering and guard-cat audit calculation behave deterministically', () => {
  assert.ok(SAREE_COMPLIMENTS.length >= 36);
  assert.ok(SAREE_FLIP_CARDS.length >= 6);
  assert.ok(SAREE_METERS.length >= 5);

  const catOnly = filterWorshipCompliments(SAREE_COMPLIMENTS, 'Cat Guard Contrast');
  assert.ok(catOnly.length >= 5);
  assert.ok(catOnly.every((item) => item.category === 'Cat Guard Contrast'));

  const emptyAudit = evaluateSareeAudit([], SAREE_TRAITS.length);
  assert.equal(emptyAudit.totalScore, 99);
  const fullAudit = evaluateSareeAudit(SAREE_TRAITS, SAREE_TRAITS.length);
  assert.ok(fullAudit.totalScore > 160);
  assert.ok(fullAudit.label.includes('GUARD CAT OVERLOAD'));
});

test('novel has DEVOTION LIKE BLOOD with 55 chapters total: All 55 chapters published (55/55 complete novel) with zero heart emojis', () => {
  assert.equal(NOVEL_CHAPTERS.length, 55);
  assert.equal(NOVEL_META.title, 'DEVOTION LIKE BLOOD');
  assert.equal(NOVEL_META.author, 'MUHARIB');
  assert.equal(NOVEL_META.tagline, "I didn't fall. I drowned on purpose.");
  assert.equal(NOVEL_META.totalChapters, 55);
  assert.equal(NOVEL_META.batchInfo, '55 of 55 Published · Complete Novel');
  assert.deepEqual(
    NOVEL_ARCS.map((a) => a.id),
    ['all', 'published', 'coming_soon']
  );

  // Chapter 1: First Blood in the Group Chat
  assert.equal(NOVEL_CHAPTERS[0].number, 1);
  assert.equal(NOVEL_CHAPTERS[0].status, 'published');
  assert.equal(NOVEL_CHAPTERS[0].title, 'First Blood in the Group Chat');
  assert.ok(NOVEL_CHAPTERS[0].paragraphs.length >= 30);
  assert.ok(NOVEL_CHAPTERS[0].paragraphs[0].includes('The group is already loud when I join.'));

  // Chapter 45: Second Address
  assert.equal(NOVEL_CHAPTERS[44].number, 45);
  assert.equal(NOVEL_CHAPTERS[44].status, 'published');
  assert.equal(NOVEL_CHAPTERS[44].title, 'Second Address');
  assert.ok(NOVEL_CHAPTERS[44].paragraphs.length >= 70);
  assert.ok(NOVEL_CHAPTERS[44].paragraphs[0].includes('The idea arrives on a Thursday afternoon while I am staring at the same mug I have used every morning since I got back.'));

  // Chapter 46: Home Court
  assert.equal(NOVEL_CHAPTERS[45].number, 46);
  assert.equal(NOVEL_CHAPTERS[45].status, 'published');
  assert.equal(NOVEL_CHAPTERS[45].title, 'Home Court');
  assert.ok(NOVEL_CHAPTERS[45].paragraphs.length >= 70);
  assert.ok(NOVEL_CHAPTERS[45].paragraphs[0].includes('The mug has been on her counter for eleven days when the conversation finally turns.'));

  // Chapter 47: The Unedited Rooms
  assert.equal(NOVEL_CHAPTERS[46].number, 47);
  assert.equal(NOVEL_CHAPTERS[46].status, 'published');
  assert.equal(NOVEL_CHAPTERS[46].title, 'The Unedited Rooms');
  assert.equal(NOVEL_CHAPTERS[46].paragraphs.length, 59);
  assert.equal(NOVEL_CHAPTERS[46].paragraphs[0], 'The message comes three days after the last night of almost-spiraling.');
  assert.equal(NOVEL_CHAPTERS[46].paragraphs[58], 'and found a body to live in.');

  // Chapter 48: The Ordinary Architecture
  assert.equal(NOVEL_CHAPTERS[47].number, 48);
  assert.equal(NOVEL_CHAPTERS[47].status, 'published');
  assert.equal(NOVEL_CHAPTERS[47].title, 'The Ordinary Architecture');
  assert.equal(NOVEL_CHAPTERS[47].paragraphs.length, 58);
  assert.equal(NOVEL_CHAPTERS[47].paragraphs[0], 'Morning light finds her still in my bed.');
  assert.equal(NOVEL_CHAPTERS[47].paragraphs[57], 'like it might know how to stay.');

  // Chapter 49: The Shape of Staying
  assert.equal(NOVEL_CHAPTERS[48].number, 49);
  assert.equal(NOVEL_CHAPTERS[48].status, 'published');
  assert.equal(NOVEL_CHAPTERS[48].title, 'The Shape of Staying');
  assert.equal(NOVEL_CHAPTERS[48].paragraphs.length, 55);
  assert.equal(NOVEL_CHAPTERS[48].paragraphs[0], 'The third morning arrives softer than the first two.');
  assert.equal(NOVEL_CHAPTERS[48].paragraphs[54], 'and possibly for good.');

  // Chapter 50: Sixteen January
  assert.equal(NOVEL_CHAPTERS[49].number, 50);
  assert.equal(NOVEL_CHAPTERS[49].status, 'published');
  assert.equal(NOVEL_CHAPTERS[49].title, 'Sixteen January');
  assert.equal(NOVEL_CHAPTERS[49].paragraphs.length, 60);
  assert.equal(NOVEL_CHAPTERS[49].paragraphs[0], 'The morning of her birthday arrives the way the important ones do — quiet, exact, already carrying more weight than the light should be able to hold.');
  assert.equal(NOVEL_CHAPTERS[49].paragraphs[59], 'for good.');

  // Chapter 51: The Map on the Table
  assert.equal(NOVEL_CHAPTERS[50].number, 51);
  assert.equal(NOVEL_CHAPTERS[50].status, 'published');
  assert.equal(NOVEL_CHAPTERS[50].title, 'The Map on the Table');
  assert.equal(NOVEL_CHAPTERS[50].paragraphs.length, 59);
  assert.equal(NOVEL_CHAPTERS[50].paragraphs[0], 'The day after her birthday begins without ceremony.');
  assert.equal(NOVEL_CHAPTERS[50].paragraphs[58], 'to make room for something that might not need it anymore.');

  // Chapter 52: The Dates on the Screen
  assert.equal(NOVEL_CHAPTERS[51].number, 52);
  assert.equal(NOVEL_CHAPTERS[51].status, 'published');
  assert.equal(NOVEL_CHAPTERS[51].title, 'The Dates on the Screen');
  assert.equal(NOVEL_CHAPTERS[51].paragraphs.length, 57);
  assert.equal(NOVEL_CHAPTERS[51].paragraphs[0], 'Morning light finds the key still on the nightstand beside her glasses.');
  assert.equal(NOVEL_CHAPTERS[51].paragraphs[56], 'to prove it is real.');

  // Chapter 53: The Quiet Yes
  assert.equal(NOVEL_CHAPTERS[52].number, 53);
  assert.equal(NOVEL_CHAPTERS[52].status, 'published');
  assert.equal(NOVEL_CHAPTERS[52].title, 'The Quiet Yes');
  assert.equal(NOVEL_CHAPTERS[52].paragraphs.length, 62);
  assert.equal(NOVEL_CHAPTERS[52].paragraphs[0], 'The ninety days do not announce themselves when they end.');
  assert.equal(NOVEL_CHAPTERS[52].paragraphs[61], 'with the lights on.');

  // Chapter 54: The Lights On
  assert.equal(NOVEL_CHAPTERS[53].number, 54);
  assert.equal(NOVEL_CHAPTERS[53].status, 'published');
  assert.equal(NOVEL_CHAPTERS[53].title, 'The Lights On');
  assert.equal(NOVEL_CHAPTERS[53].paragraphs.length, 54);
  assert.equal(NOVEL_CHAPTERS[53].paragraphs[0], 'Morning arrives the way it has every day since the quiet yes — thin light across the bed, the neon reduced to a faint bruise along the ceiling, Ushmi already awake in one of my shirts with the thick black glasses on and the plain band catching the early gold on her finger.');
  assert.equal(NOVEL_CHAPTERS[53].paragraphs[53], 'at a time.');

  // Chapter 55: The Same Quiet
  assert.equal(NOVEL_CHAPTERS[54].number, 55);
  assert.equal(NOVEL_CHAPTERS[54].status, 'published');
  assert.equal(NOVEL_CHAPTERS[54].title, 'The Same Quiet');
  assert.equal(NOVEL_CHAPTERS[54].paragraphs.length, 67);
  assert.equal(NOVEL_CHAPTERS[54].paragraphs[0], 'Morning light finds us the way it has for months now — thin, honest, already belonging to both of us.');
  assert.equal(NOVEL_CHAPTERS[54].paragraphs[66], '— Muharib');

  // Unique sequential 1..55 check
  const seenNumbers = new Set<number>();
  const seenSlugs = new Set<string>();
  NOVEL_CHAPTERS.forEach((ch, idx) => {
    assert.equal(ch.number, idx + 1);
    assert.equal(ch.slug, `chapter-${String(idx + 1).padStart(2, '0')}`);
    assert.equal(seenNumbers.has(ch.number), false);
    assert.equal(seenSlugs.has(ch.slug), false);
    seenNumbers.add(ch.number);
    seenSlugs.add(ch.slug);
  });

  // Chapters 1-55 all published with verbatim body text (complete novel)
  for (let idx = 0; idx < 55; idx++) {
    const ch = NOVEL_CHAPTERS[idx];
    assert.equal(ch.number, idx + 1);
    assert.equal(ch.status, 'published');
    assert.ok(ch.paragraphs.length > 0);
  }

  // Routing checks
  const novelIndex = parseAppRoute('#/novel', '', PAGES, 55);
  assert.deepEqual(novelIndex, { section: 'novel', novelView: 'index', novelChapterNumber: 1 });

  const novelCh7 = parseAppRoute('#/novel/chapter/7', '', PAGES, 55);
  assert.deepEqual(novelCh7, { section: 'novel', novelView: 'chapter', novelChapterNumber: 7 });

  const novelCh47 = parseAppRoute('#/novel/chapter/47', '', PAGES, 55);
  assert.deepEqual(novelCh47, { section: 'novel', novelView: 'chapter', novelChapterNumber: 47 });

  const novelCh48 = parseAppRoute('#/novel/chapter/48', '', PAGES, 55);
  assert.deepEqual(novelCh48, { section: 'novel', novelView: 'chapter', novelChapterNumber: 48 });

  const novelCh49 = parseAppRoute('#/novel/chapter/49', '', PAGES, 55);
  assert.deepEqual(novelCh49, { section: 'novel', novelView: 'chapter', novelChapterNumber: 49 });

  const novelCh50 = parseAppRoute('#/novel/chapter/50', '', PAGES, 55);
  assert.deepEqual(novelCh50, { section: 'novel', novelView: 'chapter', novelChapterNumber: 50 });

  const novelCh51 = parseAppRoute('#/novel/chapter/51', '', PAGES, 55);
  assert.deepEqual(novelCh51, { section: 'novel', novelView: 'chapter', novelChapterNumber: 51 });

  const novelCh52 = parseAppRoute('#/novel/chapter/52', '', PAGES, 55);
  assert.deepEqual(novelCh52, { section: 'novel', novelView: 'chapter', novelChapterNumber: 52 });

  const novelCh53 = parseAppRoute('#/novel/chapter/53', '', PAGES, 55);
  assert.deepEqual(novelCh53, { section: 'novel', novelView: 'chapter', novelChapterNumber: 53 });

  const novelCh54 = parseAppRoute('#/novel/chapter/54', '', PAGES, 55);
  assert.deepEqual(novelCh54, { section: 'novel', novelView: 'chapter', novelChapterNumber: 54 });

  const novelCh55 = parseAppRoute('#/novel/chapter/55', '', PAGES, 55);
  assert.deepEqual(novelCh55, { section: 'novel', novelView: 'chapter', novelChapterNumber: 55 });

  const novelChClamp = parseAppRoute('#/novel/chapter/99', '', PAGES, 55);
  assert.deepEqual(novelChClamp, { section: 'novel', novelView: 'chapter', novelChapterNumber: 55 });

  const diaryPage = parseAppRoute('#/page/61/locked-letter', '', PAGES, 55);
  assert.deepEqual(diaryPage, { section: 'diary', pageId: 61 });

  assert.equal(getPrevNovelChapter(1), null);
  assert.equal(getPrevNovelChapter(2), 1);
  assert.equal(getNextNovelChapter(46, 55), 47);
  assert.equal(getNextNovelChapter(47, 55), 48);
  assert.equal(getNextNovelChapter(48, 55), 49);
  assert.equal(getNextNovelChapter(49, 55), 50);
  assert.equal(getNextNovelChapter(50, 55), 51);
  assert.equal(getNextNovelChapter(51, 55), 52);
  assert.equal(getNextNovelChapter(52, 55), 53);
  assert.equal(getNextNovelChapter(53, 55), 54);
  assert.equal(getNextNovelChapter(54, 55), 55);
  assert.equal(getNextNovelChapter(55, 55), null);

  const stats = computeNovelStats(NOVEL_CHAPTERS, [1, 2, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 99], 55);
  assert.equal(stats.totalChapters, 55);
  assert.equal(stats.publishedCount, 55);
  assert.equal(stats.comingSoonCount, 0);
  assert.equal(stats.readCount, 13);
  assert.equal(stats.progressPct, Math.round((13 / 55) * 100));
  assert.equal(stats.bookmarkedChapter, 55);

  // Check no heart emojis across all chapters
  for (const ch of NOVEL_CHAPTERS) {
    assert.doesNotMatch(ch.title, /[\u2764\uFE0F|\uD83D\uDC9C|\uD83D\uDC9D|\uD83D\uDC96|\uD83D\uDC97|\uD83D\uDC98|\uD83D\uDC99|\uD83D\uDC9A|\uD83D\uDC9B|\uD83E\uDDE1|\uD83E\uDD0E|\uD83E\uDD0D|\uD83D\uDC9E|\uD83D\uDC9F|\uD83D\uDC8C|\uD83D\uDC95|\uD83D\uDC93|\uD83D\uDC94]/u);
    for (const p of ch.paragraphs) {
      assert.doesNotMatch(p, /[\u2764\uFE0F|\uD83D\uDC9C|\uD83D\uDC9D|\uD83D\uDC96|\uD83D\uDC97|\uD83D\uDC98|\uD83D\uDC99|\uD83D\uDC9A|\uD83D\uDC9B|\uD83E\uDDE1|\uD83E\uDD0E|\uD83E\uDD0D|\uD83D\uDC9E|\uD83D\uDC9F|\uD83D\uDC8C|\uD83D\uDC95|\uD83D\uDC93|\uD83D\uDC94]/u);
    }
  }
});

test('content pools and pages meet or exceed every minimum quota and contain zero heart emojis', () => {
  assert.ok(COMPLIMENTS.length >= 150, `Expected >=150 compliments, got ${COMPLIMENTS.length}`);
  assert.ok(ROASTS.length >= 75, `Expected >=75 roasts, got ${ROASTS.length}`);
  assert.ok(ROMANTIC_NOTES.length >= 50, `Expected >=50 romantic notes, got ${ROMANTIC_NOTES.length}`);
  assert.ok(REASSURANCES.length >= 30, `Expected >=30 reassurances, got ${REASSURANCES.length}`);
  assert.ok(
    SYSTEM_NOTIFICATIONS.length >= 25,
    `Expected >=25 system notifications, got ${SYSTEM_NOTIFICATIONS.length}`
  );
  assert.ok(LETTERS.length >= 15, `Expected >=15 letters, got ${LETTERS.length}`);

  const allText = [
    ...COMPLIMENTS.map((c) => c.text),
    ...ROASTS,
    ...ROMANTIC_NOTES,
    ...REASSURANCES,
    ...SYSTEM_NOTIFICATIONS,
    ...WORSHIP_COMPLIMENTS.map((c) => c.text),
    ...WORSHIP_FLIP_CARDS.flatMap((c) => [c.detailTag, c.frontCue, c.revealLine, c.hinglishNote]),
    ...WORSHIP_METERS.flatMap((m) => [m.label, m.displayMax, m.verdict]),
    ...SAREE_COMPLIMENTS.map((c) => c.text),
    ...SAREE_FLIP_CARDS.flatMap((c) => [c.detailTag, c.frontCue, c.revealLine, c.hinglishNote]),
    ...SAREE_METERS.flatMap((m) => [m.label, m.displayMax, m.verdict]),
    NOVEL_META.eyebrow,
    NOVEL_META.title,
    NOVEL_META.author,
    NOVEL_META.tagline,
    NOVEL_META.batchInfo,
    NOVEL_META.statusNote,
    ...NOVEL_CHAPTERS.flatMap((c) => [
      c.title,
      c.arcLabel,
      ...(c.subtitle ? [c.subtitle] : []),
      ...c.paragraphs,
      ...(c.authorNote ? [c.authorNote] : []),
    ]),
    LOCKED_RAW_LETTER,
    ...LETTERS.flatMap((l) => [l.title, l.opening, ...l.paragraphs, l.signoff]),
    ...PAGES.slice(0, 81).flatMap((p) => [p.title, p.subtitle, p.summary, ...p.leadParagraphs]),
    ...PAGES.slice(82).flatMap((p) => [p.title, p.subtitle, p.summary, ...p.leadParagraphs]),
  ].join('\n');

  assert.equal(/[\u2764\uFE0F]|\u{1F499}|\u{1F49C}|\u{1F497}|\u{1F496}|\u{1F495}|\u{1F90D}|\u{1F5A4}/u.test(allText), false);
});

test('LNGSHOT playlist has official tracks in exact required order with valid YouTube IDs', () => {
  assert.equal(LNGSHOT_PLAYLIST.length, 7);
  const titles = LNGSHOT_PLAYLIST.map((t) => t.title);
  assert.deepEqual(titles, [
    'FaceTime',
    'Never Let Go',
    "Moonwalkin'",
    'Masterpiece',
    'Next 2 U',
    'My Side',
    'Vanilla Days',
  ]);
  for (const track of LNGSHOT_PLAYLIST) {
    assert.equal(track.artist, 'LNGSHOT');
    assert.equal(track.channelHandle, '@lngshot4sho');
    assert.ok(track.videoId && track.videoId.length >= 10);
  }
});


test('background music playlist has 13 tracks ending with Bare Minimum', () => {
  assert.equal(BACKGROUND_MUSIC_PLAYLIST.length, 13);
  assert.equal(BACKGROUND_MUSIC_PLAYLIST[12].title, 'Базовый минимум (Bare Minimum)');
  assert.equal(BACKGROUND_MUSIC_PLAYLIST[12].artist, 'Sabi & Mia Boyka');
});
