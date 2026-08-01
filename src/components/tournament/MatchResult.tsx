import GameButton from "@/components/GameButton";
import PixelTitle from "@/components/PixelTitle";
import Leaderboard from "@/components/tournament/Leaderboard";
import {
  LeaderboardEntry,
  MODES,
  QuizMode,
  QUESTIONS_PER_TEAM,
  TeamPlayResult,
} from "@/types/quiz";

interface MatchResultProps {
  kelas: string;
  mode: QuizMode;
  resultA: TeamPlayResult;
  resultB: TeamPlayResult;
  onReplay: () => void;
}

interface MemberBreakdown {
  member: string;
  wrongNumbers: number[];
  correct: number;
  total: number;
}

function buildBreakdown(result: TeamPlayResult): MemberBreakdown[] {
  return result.members.map((member) => {
    const own = result.records.filter((r) => r.member === member);
    return {
      member,
      wrongNumbers: own.filter((r) => !r.correct).map((r) => r.questionNumber),
      correct: own.filter((r) => r.correct).length,
      total: own.length,
    };
  });
}

function buildLeaderboard(
  result: TeamPlayResult,
  team: "A" | "B"
): LeaderboardEntry[] {
  return result.members.map((member) => {
    const own = result.records.filter((r) => r.member === member);
    return {
      member,
      team,
      correct: own.filter((r) => r.correct).length,
      total: own.length,
    };
  });
}

function TeamScoreCard({
  teamId,
  breakdown,
  score,
  winner,
  draw,
}: {
  teamId: "A" | "B";
  breakdown: MemberBreakdown[];
  score: number;
  winner: boolean;
  draw: boolean;
}) {
  const highlight =
    winner && !draw
      ? teamId === "A"
        ? "border-emerald-500 bg-emerald-500/10"
        : "border-amber-500 bg-amber-500/10"
      : "border-emerald-900/10 bg-white/60";
  const accentText = teamId === "A" ? "text-emerald-700" : "text-amber-700";

  return (
    <div className={`glass-card border-2 p-5 ${highlight}`}>
      <div className="mb-2 flex items-center justify-center gap-2">
        <h3 className={`text-xl font-bold ${accentText}`}>Tim {teamId}</h3>
        {winner && !draw && <span className="badge">Juara</span>}
      </div>
      <p className="app-title title-accent text-center text-5xl">{score}</p>
      <p className="mb-4 text-center text-xs text-emerald-900/45">
        dari {QUESTIONS_PER_TEAM} soal
      </p>

      <div className="flex flex-col gap-2">
        {breakdown.map((b, i) => (
          <div
            key={i}
            className="rounded-xl border border-emerald-900/10 bg-white/70 px-3 py-2"
          >
            <div className="flex items-center justify-between">
              <span className="font-semibold text-emerald-900">{b.member}</span>
              <span className="text-xs font-medium text-emerald-700/70">
                {b.correct}/{b.total} benar
              </span>
            </div>
            {b.wrongNumbers.length > 0 ? (
              <p className="mt-1 text-xs text-red-600/80">
                Salah di soal:{" "}
                <span className="font-semibold">
                  {b.wrongNumbers.join(", ")}
                </span>
              </p>
            ) : (
              <p className="mt-1 text-xs text-green-600/80">
                Sempurna, tidak ada yang salah ✓
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function MatchResult({
  kelas,
  mode,
  resultA,
  resultB,
  onReplay,
}: MatchResultProps) {
  const scoreA = resultA.score;
  const scoreB = resultB.score;
  const draw = scoreA === scoreB;
  const winner = draw ? null : scoreA > scoreB ? "A" : "B";
  const modeLabel = MODES.find((m) => m.id === mode)?.label ?? "";

  const breakdownA = buildBreakdown(resultA);
  const breakdownB = buildBreakdown(resultB);
  const leaderboard = [
    ...buildLeaderboard(resultA, "A"),
    ...buildLeaderboard(resultB, "B"),
  ];

  return (
    <div className="animate-fade-up mx-auto flex w-full max-w-4xl flex-1 flex-col items-center px-6 py-10">
      <div className="result-ring">{draw ? "🤝" : "🏆"}</div>

      <PixelTitle
        line1={draw ? "Hasil" : "Pemenang"}
        line2={draw ? "Seri!" : `Tim ${winner}`}
        subtitle={`Kelas ${kelas} · Mode ${modeLabel}`}
        size="md"
      />

      <p className="mt-4 mb-8 text-center text-emerald-900/60">
        {draw
          ? "Kedua tim bermain sama kuat. Pertandingan berakhir imbang!"
          : `Selamat kepada Tim ${winner} atas kemenangannya!`}
      </p>

      <div className="grid w-full grid-cols-1 gap-5 sm:grid-cols-2">
        <TeamScoreCard
          teamId="A"
          breakdown={breakdownA}
          score={scoreA}
          winner={winner === "A"}
          draw={draw}
        />
        <TeamScoreCard
          teamId="B"
          breakdown={breakdownB}
          score={scoreB}
          winner={winner === "B"}
          draw={draw}
        />
      </div>

      <div className="mt-6 w-full">
        <Leaderboard entries={leaderboard} title={`Leaderboard Kelas ${kelas}`} />
      </div>

      <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:justify-center">
        <GameButton onClick={onReplay}>Main Lagi</GameButton>
        <GameButton href="/" variant="secondary">
          Beranda
        </GameButton>
      </div>
    </div>
  );
}
