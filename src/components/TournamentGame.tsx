"use client";

import { useState } from "react";
import KelasSelect from "@/components/tournament/KelasSelect";
import TeamSetup from "@/components/tournament/TeamSetup";
import ModeSelect from "@/components/tournament/ModeSelect";
import MatchPlay from "@/components/tournament/MatchPlay";
import MatchResult from "@/components/tournament/MatchResult";
import { QuizMode, TeamPlayResult } from "@/types/quiz";

type Phase = "kelas" | "teams" | "mode" | "play" | "result";

export default function TournamentGame() {
  const [phase, setPhase] = useState<Phase>("kelas");
  const [kelas, setKelas] = useState("");
  const [teamAMembers, setTeamAMembers] = useState<string[]>([]);
  const [teamBMembers, setTeamBMembers] = useState<string[]>([]);
  const [mode, setMode] = useState<QuizMode>("hijaiyah");
  const [resultA, setResultA] = useState<TeamPlayResult | null>(null);
  const [resultB, setResultB] = useState<TeamPlayResult | null>(null);
  const [matchId, setMatchId] = useState(0);

  const handleKelas = (k: string) => {
    setKelas(k);
    setPhase("teams");
  };

  const handleTeams = (a: string[], b: string[]) => {
    setTeamAMembers(a);
    setTeamBMembers(b);
    setPhase("mode");
  };

  const handleMode = (m: QuizMode) => {
    setMode(m);
    setMatchId((id) => id + 1);
    setPhase("play");
  };

  const handleFinish = (a: TeamPlayResult, b: TeamPlayResult) => {
    setResultA(a);
    setResultB(b);
    setPhase("result");
  };

  const handleReplay = () => {
    setResultA(null);
    setResultB(null);
    setPhase("mode");
  };

  switch (phase) {
    case "kelas":
      return <KelasSelect onSelect={handleKelas} />;
    case "teams":
      return <TeamSetup kelas={kelas} onConfirm={handleTeams} />;
    case "mode":
      return <ModeSelect onSelect={handleMode} />;
    case "play":
      return (
        <MatchPlay
          key={`match-${matchId}`}
          mode={mode}
          teamAMembers={teamAMembers}
          teamBMembers={teamBMembers}
          onFinish={handleFinish}
        />
      );
    case "result":
      if (!resultA || !resultB) return null;
      return (
        <MatchResult
          kelas={kelas}
          mode={mode}
          resultA={resultA}
          resultB={resultB}
          onReplay={handleReplay}
        />
      );
  }
}
