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
  // Build all possible pairs and pick `count` of them randomly
  const all: [number, number][] = [];
  for (let a = 1; a <= 12; a++) {
    for (let b = 1; b <= 12; b++) {
      all.push([a, b]);
    }
  }
  const selected = shuffle(all).slice(0, count);

  return selected.map(([a, b]) => {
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
