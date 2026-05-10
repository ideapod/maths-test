import { useState } from 'react';
import type { TestResult } from './types';
import { generateQuestions } from './utils/quiz';
import HomePage from './pages/HomePage';
import SetupPage from './pages/SetupPage';
import TestPage from './pages/TestPage';
import ResultsPage from './pages/ResultsPage';

type Screen = 'home' | 'setup' | 'test' | 'results';

const QUESTION_COUNT = 20;

export default function App() {
  const [screen, setScreen] = useState<Screen>('home');
  const [targetSeconds, setTargetSeconds] = useState(300);
  const [questions, setQuestions] = useState(() => generateQuestions(QUESTION_COUNT));
  const [lastResult, setLastResult] = useState<TestResult | null>(null);

  function startSetup() {
    setScreen('setup');
  }

  function startTest(seconds: number) {
    setTargetSeconds(seconds);
    setQuestions(generateQuestions(QUESTION_COUNT));
    setScreen('test');
  }

  function handleDone(result: TestResult) {
    setLastResult(result);
    setScreen('results');
  }

  function retry() {
    setQuestions(generateQuestions(QUESTION_COUNT));
    setScreen('test');
  }

  if (screen === 'home') return <HomePage onStart={startSetup} />;
  if (screen === 'setup') return <SetupPage onConfirm={startTest} onBack={() => setScreen('home')} />;
  if (screen === 'test') return <TestPage questions={questions} targetSeconds={targetSeconds} onDone={handleDone} />;
  if (screen === 'results' && lastResult) return <ResultsPage result={lastResult} onHome={() => setScreen('home')} onRetry={retry} />;
  return null;
}
