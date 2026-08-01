"use client";

import { useState } from "react";
import PixelTitle from "@/components/PixelTitle";
import GameButton from "@/components/GameButton";

interface TeamSetupProps {
  kelas: string;
  onConfirm: (teamAMembers: string[], teamBMembers: string[]) => void;
}

interface TeamColumnProps {
  teamId: "A" | "B";
  members: string[];
  onChange: (members: string[]) => void;
}

function TeamColumn({ teamId, members, onChange }: TeamColumnProps) {
  const accent =
    teamId === "A"
      ? "border-emerald-500/40 bg-emerald-500/5"
      : "border-amber-500/40 bg-amber-500/5";

  const updateMember = (index: number, value: string) => {
    const next = [...members];
    next[index] = value;
    onChange(next);
  };

  const addMember = () => onChange([...members, ""]);

  const removeMember = (index: number) => {
    if (members.length <= 1) return;
    onChange(members.filter((_, i) => i !== index));
  };

  return (
    <div className={`glass-card border-2 p-5 ${accent}`}>
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-lg font-bold text-emerald-900">Tim {teamId}</h3>
        <span className="badge">{members.filter((m) => m.trim()).length} anggota</span>
      </div>

      <div className="flex flex-col gap-2.5">
        {members.map((member, index) => (
          <div key={index} className="flex items-center gap-2">
            <span className="w-6 shrink-0 text-center text-sm font-semibold text-emerald-700/60">
              {index + 1}
            </span>
            <input
              type="text"
              value={member}
              onChange={(e) => updateMember(index, e.target.value)}
              placeholder={`Nama anggota ${index + 1}`}
              className="w-full rounded-xl border border-emerald-900/10 bg-white/80 px-3 py-2.5 text-sm text-emerald-900 outline-none transition focus:border-emerald-500/60 focus:ring-2 focus:ring-emerald-500/20"
            />
            <button
              type="button"
              onClick={() => removeMember(index)}
              disabled={members.length <= 1}
              aria-label={`Hapus anggota ${index + 1}`}
              className="shrink-0 rounded-lg px-2 py-1 text-lg text-emerald-900/40 transition hover:text-red-500 disabled:opacity-30"
            >
              ×
            </button>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={addMember}
        className="mt-3 w-full rounded-xl border border-dashed border-emerald-500/40 py-2 text-sm font-medium text-emerald-600 transition hover:bg-emerald-500/5"
      >
        + Tambah anggota
      </button>
    </div>
  );
}

export default function TeamSetup({ kelas, onConfirm }: TeamSetupProps) {
  const [teamA, setTeamA] = useState<string[]>([""]);
  const [teamB, setTeamB] = useState<string[]>([""]);

  const cleanA = teamA.map((m) => m.trim()).filter(Boolean);
  const cleanB = teamB.map((m) => m.trim()).filter(Boolean);
  const ready = cleanA.length >= 1 && cleanB.length >= 1;

  return (
    <div className="animate-fade-up mx-auto flex w-full max-w-4xl flex-1 flex-col px-6 py-10">
      <div className="text-center">
        <PixelTitle
          line1={`Kelas ${kelas}`}
          line2="Susun Tim"
          subtitle="Langkah 2 dari 3"
          size="md"
        />
        <p className="mt-4 mb-8 text-emerald-900/55">
          Masukkan nama anggota untuk setiap tim. Anggota akan menjawab bergiliran.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <TeamColumn teamId="A" members={teamA} onChange={setTeamA} />
        <TeamColumn teamId="B" members={teamB} onChange={setTeamB} />
      </div>

      <div className="mt-8 flex flex-col items-center gap-2">
        {!ready && (
          <p className="text-sm text-emerald-900/45">
            Setiap tim harus punya minimal 1 anggota.
          </p>
        )}
        <GameButton
          size="lg"
          disabled={!ready}
          onClick={() => onConfirm(cleanA, cleanB)}
        >
          Lanjut Pilih Mode →
        </GameButton>
      </div>
    </div>
  );
}
