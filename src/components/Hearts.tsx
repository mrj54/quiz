interface HeartsProps {
  lives: number;
  maxLives?: number;
}

export default function Hearts({ lives, maxLives = 4 }: HeartsProps) {
  return (
    <div className="lives-badge flex items-center gap-2">
      <span className="text-xs font-medium uppercase tracking-wider text-emerald-700/70">
        Nyawa
      </span>
      <div className="flex gap-1.5">
        {Array.from({ length: maxLives }).map((_, i) => (
          <svg
            key={i}
            width="22"
            height="22"
            viewBox="0 0 24 24"
            className={`transition-all duration-300 ${
              i < lives ? "scale-100 opacity-100" : "scale-90 opacity-25"
            }`}
          >
            <path
              d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
              fill={i < lives ? "url(#heartGrad)" : "#d1d5db"}
            />
            <defs>
              <linearGradient id="heartGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ef4444" />
                <stop offset="100%" stopColor="#dc2626" />
              </linearGradient>
            </defs>
          </svg>
        ))}
      </div>
    </div>
  );
}
