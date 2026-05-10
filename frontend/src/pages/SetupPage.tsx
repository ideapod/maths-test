import { useState } from 'react';

interface Props {
  onConfirm: (seconds: number) => void;
  onBack: () => void;
}

const PRESETS = [
  { label: '3 min', seconds: 180 },
  { label: '5 min', seconds: 300 },
  { label: '10 min', seconds: 600 },
];

export default function SetupPage({ onConfirm, onBack }: Props) {
  const [minutes, setMinutes] = useState(5);
  const [seconds, setSeconds] = useState(0);

  const totalSeconds = minutes * 60 + seconds;

  function applyPreset(s: number) {
    setMinutes(Math.floor(s / 60));
    setSeconds(s % 60);
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex flex-col items-center px-4 py-8">
      <button
        onClick={onBack}
        className="self-start text-white/80 text-sm mb-6 flex items-center gap-1"
      >
        ← Back
      </button>

      <div className="text-center mb-8">
        <div className="text-5xl mb-3">⏱️</div>
        <h1 className="text-3xl font-bold text-white mb-1">Set the timer</h1>
        <p className="text-indigo-100">How long for 20 questions?</p>
      </div>

      {/* Preset buttons */}
      <div className="flex gap-3 mb-8">
        {PRESETS.map((p) => (
          <button
            key={p.seconds}
            onClick={() => applyPreset(p.seconds)}
            className={`px-5 py-3 rounded-xl font-semibold text-sm transition-all ${
              totalSeconds === p.seconds
                ? 'bg-white text-indigo-600 shadow-lg'
                : 'bg-white/20 text-white'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      {/* Custom time picker */}
      <div className="bg-white/20 backdrop-blur rounded-2xl p-6 w-full max-w-xs mb-8">
        <p className="text-white text-center text-sm mb-4 font-medium">Or set a custom time</p>
        <div className="flex items-center justify-center gap-4">
          <div className="flex flex-col items-center">
            <button
              onClick={() => setMinutes((m) => Math.min(59, m + 1))}
              className="text-white text-2xl w-10 h-10 flex items-center justify-center"
            >
              ▲
            </button>
            <div className="text-white text-4xl font-bold w-16 text-center">
              {minutes.toString().padStart(2, '0')}
            </div>
            <button
              onClick={() => setMinutes((m) => Math.max(0, m - 1))}
              className="text-white text-2xl w-10 h-10 flex items-center justify-center"
            >
              ▼
            </button>
            <span className="text-indigo-100 text-xs mt-1">min</span>
          </div>

          <div className="text-white text-4xl font-bold mb-4">:</div>

          <div className="flex flex-col items-center">
            <button
              onClick={() => setSeconds((s) => (s + 10) % 60)}
              className="text-white text-2xl w-10 h-10 flex items-center justify-center"
            >
              ▲
            </button>
            <div className="text-white text-4xl font-bold w-16 text-center">
              {seconds.toString().padStart(2, '0')}
            </div>
            <button
              onClick={() => setSeconds((s) => Math.max(0, s - 10))}
              className="text-white text-2xl w-10 h-10 flex items-center justify-center"
            >
              ▼
            </button>
            <span className="text-indigo-100 text-xs mt-1">sec</span>
          </div>
        </div>
      </div>

      <button
        disabled={totalSeconds < 10}
        onClick={() => onConfirm(totalSeconds)}
        className="bg-white text-indigo-600 font-bold text-xl px-10 py-5 rounded-2xl shadow-lg active:scale-95 transition-transform w-full max-w-sm disabled:opacity-40"
      >
        Start! 🚀
      </button>
    </div>
  );
}
