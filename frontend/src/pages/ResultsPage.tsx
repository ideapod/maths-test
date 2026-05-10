import type { TestResult } from '../types';
import { formatTime } from '../utils/quiz';

interface Props {
  result: TestResult;
  onHome: () => void;
  onRetry: () => void;
}

function emoji(score: number) {
  if (score === 100) return '🏆';
  if (score >= 90) return '⭐';
  if (score >= 70) return '😊';
  if (score >= 50) return '💪';
  return '📚';
}

function message(score: number) {
  if (score === 100) return 'Perfect score! Amazing!';
  if (score >= 90) return 'Nearly perfect — brilliant!';
  if (score >= 70) return 'Good work — keep it up!';
  if (score >= 50) return 'Getting there — keep practising!';
  return 'Keep practising — you\'ll get there!';
}

export default function ResultsPage({ result, onHome, onRetry }: Props) {
  const wrong = result.questions
    .map((q, i) => ({ q, answered: result.userAnswers[i] }))
    .filter(({ q, answered }) => answered !== q.answer);

  const correct = result.questions.length - wrong.length;
  const scoreColour =
    result.score >= 90
      ? 'text-emerald-400'
      : result.score >= 70
      ? 'text-yellow-400'
      : 'text-red-400';

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex flex-col items-center px-4 py-8">
      {/* Score card */}
      <div className="bg-white rounded-3xl p-8 w-full max-w-sm text-center mb-6 shadow-xl">
        <div className="text-6xl mb-3">{emoji(result.score)}</div>
        <div className={`text-7xl font-bold mb-1 ${scoreColour}`}>{result.score}%</div>
        <p className="text-gray-500 font-medium mb-4">{message(result.score)}</p>

        <div className="flex justify-around text-center border-t pt-4">
          <div>
            <div className="text-2xl font-bold text-gray-800">
              {correct}/{result.questions.length}
            </div>
            <div className="text-xs text-gray-400 uppercase tracking-wide">Correct</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-gray-800">
              {formatTime(result.elapsedSeconds)}
            </div>
            <div className="text-xs text-gray-400 uppercase tracking-wide">
              Time used
              {result.timeExpired && <span className="text-red-400 ml-1">(expired)</span>}
            </div>
          </div>
          <div>
            <div className="text-2xl font-bold text-gray-800">
              {formatTime(result.targetSeconds)}
            </div>
            <div className="text-xs text-gray-400 uppercase tracking-wide">Target</div>
          </div>
        </div>
      </div>

      {/* Wrong answers */}
      {wrong.length > 0 && (
        <div className="w-full max-w-sm mb-6">
          <h2 className="text-white font-semibold mb-3">
            ❌ {wrong.length} {wrong.length === 1 ? 'answer' : 'answers'} to review
          </h2>
          <div className="flex flex-col gap-2">
            {wrong.map(({ q, answered }, i) => (
              <div key={i} className="bg-white/20 backdrop-blur rounded-xl px-4 py-3 flex items-center justify-between">
                <span className="text-white font-medium text-lg">
                  {q.a} × {q.b} = ?
                </span>
                <div className="flex items-center gap-3">
                  {answered !== null && (
                    <span className="text-red-300 line-through text-base">{answered}</span>
                  )}
                  {answered === null && (
                    <span className="text-gray-300 text-sm italic">not reached</span>
                  )}
                  <span className="text-emerald-300 font-bold text-lg">{q.answer}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {wrong.length === 0 && (
        <div className="bg-white/20 backdrop-blur rounded-2xl px-6 py-4 text-white text-center mb-6 w-full max-w-sm">
          🎉 You got every single one right!
        </div>
      )}

      {/* Actions */}
      <div className="flex flex-col gap-3 w-full max-w-sm">
        <button
          onClick={onRetry}
          className="bg-white text-indigo-600 font-bold text-lg px-8 py-4 rounded-2xl shadow-lg active:scale-95 transition-transform"
        >
          Try again
        </button>
        <button
          onClick={onHome}
          className="bg-white/20 text-white font-semibold text-lg px-8 py-4 rounded-2xl active:scale-95 transition-transform"
        >
          Home
        </button>
      </div>
    </div>
  );
}
