"use client";

import { useState, useCallback } from "react";
import GameButton from "@/components/GameButton";
import TeamPanel from "@/components/tournament/TeamPanel";
import { MODES, QuizMode, TeamPlayResult } from "@/types/quiz";

interface MatchPlayProps {
  mode: QuizMode;
  teamAMembers: string[];
  teamBMembers: string[];
  onFinish: (resultA: TeamPlayResult, resultB: TeamPlayResult) => void;
}

export default function MatchPlay({
  mode,
  teamAMembers,
  teamBMembers,
  onFinish,
}: MatchPlayProps) {
  const modeLabel = MODES.find((m) => m.id === mode)?.label ?? "";

  const [started, setStarted] = useState(false);
  const [resultA, setResultA] = useState<TeamPlayResult | null>(null);
  const [resultB, setResultB] = useState<TeamPlayResult | null>(null);

  const handleCompleteA = useCallback((r: TeamPlayResult) => setResultA(r), []);
  const handleCompleteB = useCallback((r: TeamPlayResult) => setResultB(r), []);

  const bothDone = resultA !== null && resultB !== null;

  if (!started) {
    return (
      <div className="animate-fade-up flex flex-1 flex-col items-center justify-center px-6 py-12">
        <div className="glass-card w-full max-w-lg p-8 text-center">
          <span className="badge mb-4">Layar Terbagi Dua</span>
          <h2 className="app-title title-accent text-4xl">Siap Bertanding?</h2>
          <p className="mt-3 text-emerald-900/60">
            Mode <strong className="text-emerald-800">{modeLabel}</strong> · setiap
            tim menjawab 20 soal secara bersamaan.
          </p>
          <p className="mt-2 text-sm text-emerald-900/45">
            Letakkan iPad secara landscape. Tim A menjawab di sisi kiri, Tim B di
            sisi kanan. Urutan soal &amp; jawaban tiap tim diacak berbeda agar tidak
            bisa saling menyontek.
          </p>

          <div className="mt-6 flex items-center justify-center gap-4 text-sm">
            <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/10 px-4 py-2">
              <span className="block text-xs uppercase tracking-wider text-emerald-700/70">
                Kiri
              </span>
              <span className="font-bold text-emerald-800">Tim A</span>
              <span className="ml-1 text-emerald-900/50">
                ({teamAMembers.length} anggota)
              </span>
            </div>
            <span className="app-title text-2xl text-emerald-900/30">VS</span>
            <div className="rounded-xl border border-amber-500/25 bg-amber-500/10 px-4 py-2">
              <span className="block text-xs uppercase tracking-wider text-amber-700/70">
                Kanan
              </span>
              <span className="font-bold text-amber-800">Tim B</span>
              <span className="ml-1 text-emerald-900/50">
                ({teamBMembers.length} anggota)
              </span>
            </div>
          </div>

          <div className="mt-8">
            <GameButton size="lg" onClick={() => setStarted(true)}>
              Mulai Pertandingan →
            </GameButton>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-3 py-3 sm:px-4 sm:py-4">
      <div className="mb-2 flex items-center justify-center gap-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-emerald-600/70">
          {modeLabel} · Pertandingan Serentak
        </span>
      </div>

      <div className="flex min-h-0 flex-1 flex-col gap-3 sm:flex-row">
        <TeamPanel
          teamId="A"
          mode={mode}
          members={teamAMembers}
          started={started}
          onComplete={handleCompleteA}
        />
        <div className="hidden w-px shrink-0 bg-emerald-900/10 sm:block" />
        <TeamPanel
          teamId="B"
          mode={mode}
          members={teamBMembers}
          started={started}
          onComplete={handleCompleteB}
        />
      </div>

      {bothDone && (
        <div className="mt-4 flex justify-center">
          <GameButton size="lg" onClick={() => onFinish(resultA!, resultB!)}>
            Lihat Hasil &amp; Leaderboard →
          </GameButton>
        </div>
      )}
    </div>
  );
}
