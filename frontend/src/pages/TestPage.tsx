import { useEffect, useRef, useState } from 'react';
import type { Question, TestResult } from '../types';
import { calcScore, formatTime } from '../utils/quiz';
import { saveResult } from '../utils/storage';

interface Props {
  questions: Question[];
  targetSeconds: number;
  onDone: (result: TestResult) => void;
}

const CHOICE_COLOURS = [
  'bg-blue-500 active:bg-blue-600',
  'bg-emerald-500 active:bg-emerald-600',
  'bg-amber-500 active:bg-amber-600',
  'bg-rose-500 active:bg-rose-600',
];

export default function TestPage({ questions, targetSeconds, onDone }: Props) {
  const [current, setCurrent] = useState(0);
  const [userAnswers, setUserAnswers] = useState<(number | null)[]>(
    Array(questions.length).fill(null)
  );
  const [timeLeft, setTimeLeft] = useState(targetSeconds);
  const [selected, setSelected] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const startTime = useRef(Date.now());

  // Countdown timer
  useEffect(() => {
    if (timeLeft <= 0) {
      finish(userAnswers, true);
      return;
    }
    const id = setTimeout(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearTimeout(id);
  }, [timeLeft]);

  function finish(answers: (number | null)[], expired: boolean) {
    const elapsed = Math.min(
      Math.round((Date.now() - startTime.current) / 1000),
      targetSeconds
    );
    const result: TestResult = {
      id: crypto.randomUUID(),
      date: new Date().toISOString(),
      targetSeconds,
      elapsedSeconds: elapsed,
      timeExpired: expired,
      questions,
      userAnswers: answers,
      score: calcScore(questions, answers),
    };
    saveResult(result);
    onDone(result);
  }

  function handleChoice(choice: number) {
    if (showFeedback) return;
    const updated = [...userAnswers];
    updated[current] = choice;
    setUserAnswers(updated);
    setSelected(choice);
    setShowFeedback(true);

    // Advance after brief feedback pause
    setTimeout(() => {
      setShowFeedback(false);
      setSelected(null);
      if (current + 1 >= questions.length) {
        finish(updated, false);
      } else {
        setCurrent((c) => c + 1);
      }
    }, 700);
  }

  const q = questions[current];
  const timerPct = timeLeft / targetSeconds;
  const timerColour =
    timerPct > 0.4 ? 'bg-emerald-400' : timerPct > 0.2 ? 'bg-amber-400' : 'bg-red-400';

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex flex-col px-4 py-6">
      {/* Top bar */}
      <div className="flex items-center justify-between mb-3">
        <span className="text-white font-semibold text-sm">
          {current + 1} / {questions.length}
        </span>
        <div
          className={`text-white font-bold text-xl tabular-nums ${
            timeLeft <= 10 ? 'text-red-200 animate-pulse' : ''
          }`}
        >
          {formatTime(timeLeft)}
        </div>
      </div>

      {/* Timer bar */}
      <div className="h-2 bg-white/30 rounded-full mb-8 overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-1000 ${timerColour}`}
          style={{ width: `${timerPct * 100}%` }}
        />
      </div>

      {/* Progress dots */}
      <div className="flex gap-1 justify-center mb-8 flex-wrap px-2">
        {questions.map((_, i) => (
          <div
            key={i}
            className={`w-2.5 h-2.5 rounded-full ${
              i < current
                ? userAnswers[i] === questions[i].answer
                  ? 'bg-emerald-300'
                  : 'bg-red-300'
                : i === current
                ? 'bg-white'
                : 'bg-white/30'
            }`}
          />
        ))}
      </div>

      {/* Question */}
      <div className="flex-1 flex flex-col items-center justify-center">
        <div className="bg-white/20 backdrop-blur rounded-3xl p-8 mb-8 w-full max-w-sm text-center">
          <p className="text-indigo-100 text-sm mb-2 font-medium">What is</p>
          <p className="text-white text-6xl font-bold">
            {q.a} × {q.b}
          </p>
        </div>

        {/* Choices */}
        <div className="grid grid-cols-2 gap-4 w-full max-w-sm">
          {q.choices.map((choice, i) => {
            let extraStyle = '';
            if (showFeedback && choice === selected) {
              extraStyle =
                choice === q.answer
                  ? 'ring-4 ring-white scale-105'
                  : 'opacity-60 scale-95';
            }
            return (
              <button
                key={i}
                onClick={() => handleChoice(choice)}
                className={`${CHOICE_COLOURS[i]} text-white text-3xl font-bold py-6 rounded-2xl shadow-md transition-all duration-150 ${extraStyle}`}
              >
                {choice}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
