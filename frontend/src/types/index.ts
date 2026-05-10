export interface Question {
  a: number;
  b: number;
  answer: number;
  choices: number[]; // 4 options, randomised, includes correct answer
}

export interface TestResult {
  id: string;
  date: string;           // ISO string
  targetSeconds: number;
  elapsedSeconds: number; // actual time used (capped at targetSeconds if expired)
  timeExpired: boolean;
  questions: Question[];
  userAnswers: (number | null)[]; // null = not reached before time expired
  score: number;          // 0–100 percentage
}
