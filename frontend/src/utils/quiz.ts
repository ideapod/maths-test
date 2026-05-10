import type { Question } from '../types';

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function generateDistractors(answer: number): number[] {
  const candidates = new Set<number>();

  // Nearby offsets — plausible wrong answers
  const offsets = [-12, -11, -6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6, 11, 12];
  for (const o of offsets) {
    const v = answer + o;
    if (v > 0 && v !== answer) candidates.add(v);
  }

  // Pull 3 unique distractors
  const pool = shuffle([...candidates]);
  return pool.slice(0, 3);
}

export function generateQuestions(count: number): Question[] {
  // Stratified: each times table (1–12) gets at least floor(count/12) questions,
  // with the remainder distributed one-per-table at random. This guarantees every
  // table appears rather than being skipped by chance in a naive random draw.
  const base = Math.floor(count / 12);
  const extra = count - base * 12;

  const tables = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
  const pairs: [number, number][] = [];

  tables.forEach((a, i) => {
    const take = base + (i < extra ? 1 : 0);
    const bs = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
    for (let j = 0; j < take; j++) pairs.push([a, bs[j]]);
  });

  return shuffle(pairs).map(([a, b]) => {
    const answer = a * b;
    const distractors = generateDistractors(answer);
    const choices = shuffle([answer, ...distractors]);
    return { a, b, answer, choices };
  });
}

export function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export function calcScore(questions: Question[], userAnswers: (number | null)[]): number {
  const correct = questions.filter((q, i) => userAnswers[i] === q.answer).length;
  return Math.round((correct / questions.length) * 100);
}
