import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildYouTubeEmbedUrl,
  calculateProgress,
  evaluateQuizAnswers,
  extractYouTubeId,
  filterLessons,
  getAdjacentLessons,
} from './curriculum';
import { LESSONS, QUIZ_QUESTIONS } from '../data/chemistryData';

test('extractYouTubeId parses standard watch and youtu.be short links', () => {
  assert.equal(extractYouTubeId('https://www.youtube.com/watch?v=GXP9d0HfD-U'), 'GXP9d0HfD-U');
  assert.equal(
    extractYouTubeId('https://youtu.be/BvO-1YTVkaU?si=o8ujr59FlxCIKSxi'),
    'BvO-1YTVkaU'
  );
  assert.equal(
    extractYouTubeId('https://youtu.be/VXbBy4p3tTU?si=w78rNGE7OTeA3mXD'),
    'VXbBy4p3tTU'
  );
  assert.equal(extractYouTubeId(''), null);
});

test('all 11 curriculum lessons resolve unique YouTube IDs, unique coverKeys, and zero emojis', () => {
  assert.equal(LESSONS.length, 11);
  const ids = new Set(LESSONS.map((l) => l.youtubeId));
  assert.equal(ids.size, 11);

  const coverKeys = new Set(LESSONS.map((l) => l.coverKey));
  assert.equal(coverKeys.size, 11);

  const emojiRegex = /\p{Extended_Pictographic}/u;
  for (const lesson of LESSONS) {
    assert.equal(emojiRegex.test(lesson.title), false, `Emoji found in title: ${lesson.title}`);
    assert.equal(
      emojiRegex.test(lesson.subtitle),
      false,
      `Emoji found in subtitle: ${lesson.subtitle}`
    );
  }

  assert.equal(
    buildYouTubeEmbedUrl('VXbBy4p3tTU'),
    'https://www.youtube-nocookie.com/embed/VXbBy4p3tTU?rel=0&modestbranding=1'
  );
});

test('filterLessons filters accurately by category and Arabic/formula query', () => {
  const workshops = filterLessons(LESSONS, 'workshops', '');
  assert.equal(workshops.length, 3);

  const alcoholsWorkshop = filterLessons(LESSONS, 'workshops', 'الكحولات');
  assert.equal(alcoholsWorkshop.length, 1);
  assert.equal(alcoholsWorkshop[0].id, 'workshop-3-part2');

  const benzeneSearch = filterLessons(LESSONS, 'all', 'البنزين');
  assert.equal(benzeneSearch.length, 1);
  assert.equal(benzeneSearch[0].id, 'benzene-part1');

  const markovnikovSearch = filterLessons(LESSONS, 'alkenes-benzene', 'ماركونيكوف');
  assert.equal(markovnikovSearch.length, 1);
  assert.equal(markovnikovSearch[0].id, 'lec-12');
});

test('calculateProgress handles deduplication and bounds', () => {
  assert.deepEqual(calculateProgress([], 11), {
    completedCount: 0,
    totalCount: 11,
    percentage: 0,
  });
  assert.deepEqual(calculateProgress(['lec-1', 'lec-1', 'lec-2', 'lec-3'], 11), {
    completedCount: 3,
    totalCount: 11,
    percentage: 27,
  });
});

test('getAdjacentLessons returns exact prev and next lessons', () => {
  const first = getAdjacentLessons(LESSONS, 'lec-1');
  assert.equal(first.prev, null);
  assert.equal(first.next?.id, 'lec-2');

  const last = getAdjacentLessons(LESSONS, 'workshop-3-part2');
  assert.equal(last.prev?.id, 'benzene-part1');
  assert.equal(last.next, null);
});

test('evaluateQuizAnswers computes answered and correct counts accurately', () => {
  const answers: Record<string, number> = {
    [QUIZ_QUESTIONS[0].id]: QUIZ_QUESTIONS[0].correctIndex,
    [QUIZ_QUESTIONS[1].id]: (QUIZ_QUESTIONS[1].correctIndex + 1) % 4,
  };
  const summary = evaluateQuizAnswers(QUIZ_QUESTIONS, answers);
  assert.equal(summary.answeredCount, 2);
  assert.equal(summary.correctCount, 1);
  assert.equal(summary.totalCount, QUIZ_QUESTIONS.length);
});
