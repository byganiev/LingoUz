import test from 'node:test';
import assert from 'node:assert/strict';
import {
  toUzbekScript,
  normalizeAnswer,
  evaluateChallengeAnswer,
  createGhostBank,
  selectGhostToken,
  returnGhostToken,
  recycleMistakeChallenge,
  diffCandidateWords,
  calculateSpeechSimilarity,
  getSerpentineNodeOffset,
  buildSerpentineSvgPath,
  recordWeakChallenge,
  buildPracticeLesson,
  isSequentialNodeUnlocked,
  isSequentialUnitUnlocked,
  isBossCheckpointUnit,
  buildBossCheckpointLesson,
  calculateRegeneratedHearts,
  HEART_REGEN_INTERVAL_MS,
} from './engine';

test('toUzbekScript accurately transliterates Uzbek Latin to Cyrillic', () => {
  assert.equal(toUzbekScript("O'zbekiston", 'lat'), "O'zbekiston");
  assert.equal(toUzbekScript("O'zbekiston", 'cyr'), 'Ўзбекистон');
  assert.equal(toUzbekScript("G'alaba va Baxt", 'cyr'), 'Ғалаба ва Бахт');
  assert.equal(toUzbekScript('Shirin choy', 'cyr'), 'Ширин чой');
  assert.equal(toUzbekScript('Ertalab', 'cyr'), 'Эрталаб');
});

test('normalizeAnswer and evaluateChallengeAnswer handle punctuation and script variations', () => {
  assert.equal(normalizeAnswer("  Assalomu   alaykum! "), 'assalomu alaykum');
  assert.equal(
    evaluateChallengeAnswer('I drink green tea.', 'I drink green tea', [], 'lat'),
    true
  );
  assert.equal(
    evaluateChallengeAnswer('Мен чой ичаман', 'Men choy ichaman', [], 'cyr'),
    true
  );
  assert.equal(
    evaluateChallengeAnswer('Wrong answer', 'I drink green tea', [], 'lat'),
    false
  );
});

test('Duolingo Ghost Slots preserve slot indices when selecting and returning tokens', () => {
  const bank0 = createGhostBank(['Men', 'kitob', "o'qiyman"]);
  assert.equal(bank0.length, 3);
  assert.equal(bank0[1].taken, false);

  const step1 = selectGhostToken(bank0, [], bank0[1].id);
  assert.equal(step1.bank[1].taken, true);
  assert.deepEqual(step1.selectedIds, [bank0[1].id]);

  // Selecting an already taken slot is a no-op
  const step1Dup = selectGhostToken(step1.bank, step1.selectedIds, bank0[1].id);
  assert.deepEqual(step1Dup.selectedIds, [bank0[1].id]);

  // Returning the token restores its original ghost slot
  const step2 = returnGhostToken(step1.bank, step1.selectedIds, bank0[1].id);
  assert.equal(step2.bank[1].taken, false);
  assert.deepEqual(step2.selectedIds, []);
});

test('recycleMistakeChallenge appends missed challenge once per step and diffCandidateWords flags wrong words', () => {
  const initialQueue = [
    { id: 'c1', prompt: 'Hello' },
    { id: 'c2', prompt: 'Thank you' },
  ];
  const updated = recycleMistakeChallenge(initialQueue, 0);
  assert.equal(updated.length, 3);
  assert.equal(updated[2].prompt, 'Hello');
  assert.equal(updated[2].id, 'c1-retry-2');

  // Calling again at the same currentIndex does not duplicate the retry
  const deduped = recycleMistakeChallenge(updated, 0);
  assert.equal(deduped.length, 3);

  const diffs = diffCandidateWords('Hello my water is Ali', 'Hello my name is Ali', 'lat');
  assert.equal(diffs.length, 5);
  assert.equal(diffs[0].isCorrect, true);
  assert.equal(diffs[2].word, 'water');
  assert.equal(diffs[2].isCorrect, false);
  assert.equal(diffs[2].expectedWord, 'name');
});

test('calculateSpeechSimilarity scores exact and close phonetic matches accurately', () => {
  const exact = calculateSpeechSimilarity('Good morning friend', 'Good morning friend');
  assert.equal(exact.score, 100);
  assert.equal(exact.passed, true);

  const typo = calculateSpeechSimilarity('Gud morning friend', 'Good morning friend');
  assert.equal(typo.passed, true);
  assert.ok(typo.score >= 66);

  const wrong = calculateSpeechSimilarity('apple banana', 'Good morning friend');
  assert.equal(wrong.passed, false);
});

test('getSerpentineNodeOffset and buildSerpentineSvgPath produce smooth S-curve snake coordinates', () => {
  const n0 = getSerpentineNodeOffset(0, 84);
  const n1 = getSerpentineNodeOffset(1, 84);
  const n2 = getSerpentineNodeOffset(2, 84);
  const n3 = getSerpentineNodeOffset(3, 84);
  const n4 = getSerpentineNodeOffset(4, 84);

  assert.equal(n0.xOffset, -52);
  assert.equal(n0.direction, 'left');
  assert.equal(n1.xOffset, 28);
  assert.equal(n2.xOffset, 84);
  assert.equal(n2.direction, 'right');
  assert.equal(n3.xOffset, 16);
  assert.equal(n3.direction, 'center');
  assert.equal(n4.xOffset, -78);
  assert.equal(n4.direction, 'left');

  const svgPath = buildSerpentineSvgPath(n0.xOffset, n1.xOffset, 320, 56);
  assert.ok(svgPath.startsWith(`M ${160 + n0.xOffset} 0 C`));
  assert.ok(svgPath.endsWith(`${160 + n1.xOffset} 56`));
});

test('recordWeakChallenge caps at 30 items and buildPracticeLesson uses weakChallenges or Unit 1 fallback', () => {
  let list: Array<{ id: string; prompt: string }> = [];
  for (let i = 1; i <= 35; i++) {
    list = recordWeakChallenge(list, { id: `ch-${i}`, prompt: `Prompt ${i}` }, 30);
  }
  assert.equal(list.length, 30);
  assert.equal(list[0].id, 'ch-35');

  // Retried challenge IDs normalize and move to front without duplicating
  const afterRetry = recordWeakChallenge(
    list,
    { id: 'ch-20-retry-4', prompt: 'Prompt 20' },
    30
  );
  assert.equal(afterRetry.length, 30);
  assert.equal(afterRetry[0].id, 'ch-20');

  const practiceFromWeak = buildPracticeLesson(afterRetry.slice(0, 3), null, 5);
  assert.equal(practiceFromWeak.isPractice, true);
  assert.equal(practiceFromWeak.xpReward, 10);
  assert.equal(practiceFromWeak.challenges.length, 3);

  const fallbackUnit = {
    id: 'u1',
    nodes: [
      {
        id: 'n1',
        type: 'lesson',
        challenges: [
          { id: 'u1-c1', prompt: 'Hello' },
          { id: 'u1-c2', prompt: 'Good morning' },
        ],
      },
    ],
  };
  const practiceFromFallback = buildPracticeLesson([], fallbackUnit, 5);
  assert.equal(practiceFromFallback.challenges.length, 2);
  assert.equal(practiceFromFallback.challenges[0].prompt, 'Hello');
});

test('isSequentialNodeUnlocked, isSequentialUnitUnlocked, and buildBossCheckpointLesson enforce sequential progression and 6th-unit Boss rewards', () => {
  const units = [
    {
      id: 'u1',
      number: 1,
      nodes: [
        { id: 'u1-n1', type: 'lesson', challenges: [{ id: 'c1', prompt: 'Hi' }] },
        { id: 'u1-n2', type: 'lesson', challenges: [{ id: 'c2', prompt: 'Bye' }] },
      ],
    },
    {
      id: 'u2',
      number: 2,
      nodes: [
        { id: 'u2-n1', type: 'lesson', challenges: [{ id: 'c3', prompt: 'Tea' }] },
        { id: 'u2-chest', type: 'chest', gemReward: 40 },
      ],
    },
    {
      id: 'u6',
      number: 6,
      isBoss: true,
      title: 'Unit 6 Boss',
      nodes: [
        { id: 'u6-n1', type: 'lesson', challenges: [{ id: 'c6-1', prompt: 'One' }] },
        { id: 'u6-boss', type: 'crown', isBoss: true, challenges: [{ id: 'c6-b', prompt: 'Boss Q' }] },
      ],
    },
  ];

  // Initially only Unit 1 Node 1 is unlocked
  assert.equal(isSequentialUnitUnlocked(units, [], 0, false), true);
  assert.equal(isSequentialNodeUnlocked(units, [], 0, 0, false), true);
  assert.equal(isSequentialNodeUnlocked(units, [], 0, 1, false), false);
  assert.equal(isSequentialUnitUnlocked(units, [], 1, false), false);

  // Completing u1-n1 unlocks u1-n2, but u2 is still locked
  assert.equal(isSequentialNodeUnlocked(units, ['u1-n1'], 0, 1, false), true);
  assert.equal(isSequentialUnitUnlocked(units, ['u1-n1'], 1, false), false);

  // Completing u1-n2 (final node of Unit 1) unlocks Unit 2 (u2-n1)
  assert.equal(isSequentialUnitUnlocked(units, ['u1-n1', 'u1-n2'], 1, false), true);
  assert.equal(isSequentialNodeUnlocked(units, ['u1-n1', 'u1-n2'], 1, 0, false), true);

  // Dev / Preview All Units override unlocks any unit/node
  assert.equal(isSequentialUnitUnlocked(units, [], 2, true), true);
  assert.equal(isSequentialNodeUnlocked(units, [], 2, 1, true), true);

  // Every 6th unit is a Boss Checkpoint and awards +50 Gems & +1 Special Crown
  assert.equal(isBossCheckpointUnit(units[0], 0), false);
  assert.equal(isBossCheckpointUnit(units[2], 5), true);
  const bossLesson = buildBossCheckpointLesson(units[2], units[2].nodes[1], units, 2);
  assert.equal(bossLesson.isBoss, true);
  assert.equal(bossLesson.gemReward, 50);
  assert.equal(bossLesson.crownBonus, 1);
  assert.ok(bossLesson.timeLimitSeconds >= 60);
  assert.ok(bossLesson.challenges.length >= 2);
});

test('calculateRegeneratedHearts restores +1 heart every 4 hours up to 5 and formats live countdown', () => {
  const baseTime = 1_700_000_000_000;
  const fourHours = HEART_REGEN_INTERVAL_MS;

  // Full hearts -> no countdown needed
  const full = calculateRegeneratedHearts(5, baseTime, baseTime + 1000, fourHours);
  assert.equal(full.hearts, 5);
  assert.equal(full.msUntilNextHeart, 0);
  assert.equal(full.nextLastHeartLostAt, null);

  // 1 hour elapsed with 3 hearts -> still 3 hearts, 3 hours remaining (03:00:00)
  const oneHourLater = calculateRegeneratedHearts(
    3,
    baseTime,
    baseTime + 60 * 60 * 1000,
    fourHours
  );
  assert.equal(oneHourLater.hearts, 3);
  assert.equal(oneHourLater.regeneratedCount, 0);
  assert.equal(oneHourLater.formattedCountdown, '03:00:00');

  // 9 hours elapsed with 2 hearts -> +2 hearts regenerated (now 4 hearts), 3 hours until 5th heart
  const nineHoursLater = calculateRegeneratedHearts(
    2,
    baseTime,
    baseTime + 9 * 60 * 60 * 1000,
    fourHours
  );
  assert.equal(nineHoursLater.hearts, 4);
  assert.equal(nineHoursLater.regeneratedCount, 2);
  assert.equal(nineHoursLater.formattedCountdown, '03:00:00');

  // 20 hours elapsed with 1 heart -> capped at 5 hearts
  const twentyHoursLater = calculateRegeneratedHearts(
    1,
    baseTime,
    baseTime + 20 * 60 * 60 * 1000,
    fourHours
  );
  assert.equal(twentyHoursLater.hearts, 5);
  assert.equal(twentyHoursLater.nextLastHeartLostAt, null);
  assert.equal(twentyHoursLater.msUntilNextHeart, 0);
});

test('resolveServerCatalogItem enforces server-side pricing for subscriptions, gem packs, and promo codes', async () => {
  const { resolveServerCatalogItem } = await import('../../server/index');

  const superYearly = resolveServerCatalogItem('super', 'yearly');
  assert.ok(superYearly);
  assert.equal(superYearly.itemType, 'subscription');
  assert.equal(superYearly.amountUzs, 300000);
  assert.equal(superYearly.gemsToGrant, 150);

  const superMonthlyPromo = resolveServerCatalogItem('super', 'monthly', 'LINGO20');
  assert.ok(superMonthlyPromo);
  assert.equal(superMonthlyPromo.amountUzs, 31200); // 39000 * 0.8

  const familyYearlyUzbek10 = resolveServerCatalogItem('family', 'yearly', 'UZBEK10');
  assert.ok(familyYearlyUzbek10);
  assert.equal(familyYearlyUzbek10.amountUzs, 529200); // 588000 * 0.9

  const gemPack750 = resolveServerCatalogItem('gems-750');
  assert.ok(gemPack750);
  assert.equal(gemPack750.itemType, 'gems');
  assert.equal(gemPack750.amountUzs, 19000);
  assert.equal(gemPack750.gemsToGrant, 850); // 750 + 100 bonus

  const invalidItem = resolveServerCatalogItem('invalid-item');
  assert.equal(invalidItem, null);
});






