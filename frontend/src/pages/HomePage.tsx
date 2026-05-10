import { loadResults } from '../utils/storage';
import { formatTime } from '../utils/quiz';

interface Props {
  onStart: () => void;
}

export default function HomePage({ onStart }: Props) {
  const results = loadResults();

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex flex-col items-center px-4 py-8">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="text-6xl mb-3">🧮</div>
        <h1 className="text-4xl font-bold text-white mb-1">Times Tables</h1>
        <p className="text-indigo-100 text-lg">Weekly maths challenge</p>
      </div>

      {/* Start button */}
      <button
        onClick={onStart}
        className="bg-white text-indigo-600 font-bold text-xl px-10 py-5 rounded-2xl shadow-lg active:scale-95 transition-transform mb-10 w-full max-w-sm"
      >
        Start Test →
      </button>

      {/* History */}
      <div className="w-full max-w-sm">
        <h2 className="text-white font-semibold text-lg mb-3">
          {results.length === 0 ? 'No tests yet' : 'Recent tests'}
        </h2>
        <div className="flex flex-col gap-3">
          {results.map((r) => {
            const date = new Date(r.date);
            const label = date.toLocaleDateString('en-AU', {
              day: 'numeric',
              month: 'short',
              year: 'numeric',
            });
            const scoreColour =
              r.score >= 90
                ? 'text-emerald-400'
                : r.score >= 70
                ? 'text-yellow-300'
                : 'text-red-300';
            return (
              <div
                key={r.id}
                className="bg-white/20 backdrop-blur rounded-xl p-4 flex items-center justify-between"
              >
                <div>
                  <div className="text-white font-medium">{label}</div>
                  <div className="text-indigo-100 text-sm">
                    {formatTime(r.elapsedSeconds)} / {formatTime(r.targetSeconds)}
                    {r.timeExpired && (
                      <span className="ml-1 text-red-300">⏰ expired</span>
                    )}
                  </div>
                </div>
                <div className={`text-3xl font-bold ${scoreColour}`}>
                  {r.score}%
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
