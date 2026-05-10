import type { TestResult } from '../types';

const KEY = 'maths-test-results';
const MAX_RESULTS = 10;

export function loadResults(): TestResult[] {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveResult(result: TestResult): void {
  const results = loadResults();
  results.unshift(result); // newest first
  localStorage.setItem(KEY, JSON.stringify(results.slice(0, MAX_RESULTS)));
}
