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


