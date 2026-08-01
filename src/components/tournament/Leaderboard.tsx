import { LeaderboardEntry } from "@/types/quiz";

interface LeaderboardProps {
  entries: LeaderboardEntry[];
  title?: string;
}

const RANK_STYLES = [
  "border-amber-400/60 bg-amber-400/15 text-amber-800", // 1
  "border-slate-400/50 bg-slate-400/15 text-slate-700", // 2
  "border-orange-400/50 bg-orange-400/15 text-orange-800", // 3
];

export default function Leaderboard({ entries, title }: LeaderboardProps) {
  const sorted = [...entries].sort((a, b) => b.correct - a.correct);

  return (
    <div className="glass-card w-full p-5 sm:p-6">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="app-title text-xl text-emerald-900">
          {title ?? "Leaderboard Kelas"}
        </h3>
        <span className="badge">🏅 Skor Individu</span>
      </div>

      <ol className="flex flex-col gap-2">
        {sorted.map((entry, i) => {
          const rankStyle =
            i < 3 ? RANK_STYLES[i] : "border-emerald-900/10 bg-white/60 text-emerald-800";
          const teamChip =
            entry.team === "A"
              ? "bg-emerald-500/10 text-emerald-700"
              : "bg-amber-500/10 text-amber-700";

          return (
            <li
              key={`${entry.team}-${entry.member}-${i}`}
              className={`flex items-center gap-3 rounded-2xl border px-3 py-2.5 ${rankStyle}`}
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/70 text-sm font-bold">
                {i + 1}
              </span>
              <span className="flex-1 truncate font-semibold">{entry.member}</span>
              <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${teamChip}`}>
                Tim {entry.team}
              </span>
              <span className="w-16 text-right text-sm font-bold tabular-nums">
                {entry.correct}
                <span className="text-emerald-900/40">/{entry.total}</span>
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
