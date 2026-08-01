import GameButton from "@/components/GameButton";
import PixelTitle from "@/components/PixelTitle";
import { MODES, QuizMode, QUESTIONS_PER_TEAM } from "@/types/quiz";

interface MatchResultProps {
  kelas: string;
  mode: QuizMode;
  teamAMembers: string[];
  teamBMembers: string[];
  scoreA: number;
  scoreB: number;
  onReplay: () => void;
}

interface TeamScoreCardProps {
  teamId: "A" | "B";
  members: string[];
  score: number;
  winner: boolean;
  draw: boolean;
}

function TeamScoreCard({ teamId, members, score, winner, draw }: TeamScoreCardProps) {
  const highlight = winner
    ? "border-emerald-500 bg-emerald-500/10"
    : "border-emerald-900/10 bg-white/60";

  return (
    <div className={`glass-card border-2 p-6 text-center ${highlight}`}>
      <div className="mb-2 flex items-center justify-center gap-2">
        <h3 className="text-xl font-bold text-emerald-900">Tim {teamId}</h3>
        {winner && !draw && <span className="badge">Juara</span>}
      </div>
      <p className="app-title title-accent text-6xl">{score}</p>
      <p className="mb-4 text-xs text-emerald-900/45">
        dari {QUESTIONS_PER_TEAM} soal
      </p>
      <div className="flex flex-wrap justify-center gap-1.5">
        {members.map((m, i) => (
          <span key={i} className="feature-pill text-xs">
            {m}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function MatchResult({
  kelas,
  mode,
  teamAMembers,
  teamBMembers,
  scoreA,
  scoreB,
  onReplay,
}: MatchResultProps) {
  const draw = scoreA === scoreB;
  const winner = draw ? null : scoreA > scoreB ? "A" : "B";
  const modeLabel = MODES.find((m) => m.id === mode)?.label ?? "";

  return (
    <div className="animate-fade-up mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center px-6 py-12">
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
          members={teamAMembers}
          score={scoreA}
          winner={winner === "A"}
          draw={draw}
        />
        <TeamScoreCard
          teamId="B"
          members={teamBMembers}
          score={scoreB}
          winner={winner === "B"}
          draw={draw}
        />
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
