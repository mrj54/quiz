"use client";

import { useMemo, useState, useCallback } from "react";
import GameButton from "@/components/GameButton";
import { getQuestions } from "@/data/quizData";
import { MODES, QuizMode } from "@/types/quiz";

interface MatchPlayProps {
  mode: QuizMode;
  teamAMembers: string[];
  teamBMembers: string[];
  onFinish: (scoreA: number, scoreB: number) => void;
}

type Phase = "handoff" | "playing";

export default function MatchPlay({
  mode,
  teamAMembers,
  teamBMembers,
  onFinish,
}: MatchPlayProps) {
  const questionsA = useMemo(() => getQuestions(mode), [mode]);
  const questionsB = useMemo(() => getQuestions(mode), [mode]);
  const modeLabel = MODES.find((m) => m.id === mode)?.label ?? "";

  const [activeTeam, setActiveTeam] = useState<"A" | "B">("A");
  const [phase, setPhase] = useState<Phase>("handoff");
  const [index, setIndex] = useState(0);
  const [scoreA, setScoreA] = useState(0);
  const [scoreB, setScoreB] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const questions = activeTeam === "A" ? questionsA : questionsB;
  const members = activeTeam === "A" ? teamAMembers : teamBMembers;
  const question = questions[index];
  const currentMember = members[index % members.length];
  const isCorrect = selectedIndex === question?.correctIndex;
  const progress = ((index + (answered ? 1 : 0)) / questions.length) * 100;
  const currentScore = activeTeam === "A" ? scoreA : scoreB;

  const handleSelect = useCallback(
    (i: number) => {
      if (answered) return;
      setSelectedIndex(i);
      setAnswered(true);
      if (i === question.correctIndex) {
        if (activeTeam === "A") setScoreA((s) => s + 1);
        else setScoreB((s) => s + 1);
      }
    },
    [answered, question, activeTeam]
  );

  const handleNext = useCallback(() => {
    const isLast = index >= questions.length - 1;
    if (!isLast) {
      setIndex((i) => i + 1);
      setAnswered(false);
      setSelectedIndex(null);
      return;
    }

    // Team finished its 20 questions
    if (activeTeam === "A") {
      setActiveTeam("B");
      setPhase("handoff");
      setIndex(0);
      setAnswered(false);
      setSelectedIndex(null);
    } else {
      onFinish(scoreA, scoreB);
    }
  }, [index, questions.length, activeTeam, scoreA, scoreB, onFinish]);

  const startTurn = () => setPhase("playing");

  if (phase === "handoff") {
    const teamMembers = activeTeam === "A" ? teamAMembers : teamBMembers;
    return (
      <div className="animate-fade-up flex flex-1 flex-col items-center justify-center px-6 py-12">
        <div className="glass-card w-full max-w-md p-8 text-center">
          <span className="badge mb-4">
            {activeTeam === "A" ? "Giliran Pertama" : "Giliran Kedua"}
          </span>
          <h2 className="app-title title-accent text-4xl">Tim {activeTeam}</h2>
          <p className="mt-3 text-emerald-900/60">
            Bersiap menjawab 20 soal mode{" "}
            <strong className="text-emerald-800">{modeLabel}</strong>
          </p>

          <div className="mt-5 flex flex-wrap justify-center gap-2">
            {teamMembers.map((m, i) => (
              <span key={i} className="feature-pill">
                {m}
              </span>
            ))}
          </div>

          {activeTeam === "B" && (
            <p className="mt-5 text-sm text-emerald-900/45">
              Skor Tim A: <strong className="text-emerald-700">{scoreA}</strong>
            </p>
          )}

          <div className="mt-8">
            <GameButton size="lg" onClick={startTurn}>
              Mulai Giliran Tim {activeTeam} →
            </GameButton>
          </div>
        </div>
      </div>
    );
  }

  if (!question) return null;

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col px-6 py-6">
      <div className="mb-4 flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-emerald-600/70">
            Tim {activeTeam} · {modeLabel}
          </p>
          <p className="mt-0.5 text-sm font-medium text-emerald-900/70">
            Soal {index + 1} dari {questions.length}
          </p>
        </div>
        <div className="lives-badge flex flex-col items-end">
          <span className="text-xs uppercase tracking-wider text-emerald-700/60">
            Skor Tim {activeTeam}
          </span>
          <span className="text-lg font-bold text-emerald-800">{currentScore}</span>
        </div>
      </div>

      <div className="mb-4 rounded-2xl border border-emerald-500/20 bg-emerald-500/5 px-4 py-2.5 text-center">
        <span className="text-xs text-emerald-900/50">Giliran menjawab: </span>
        <span className="text-sm font-bold text-emerald-800">{currentMember}</span>
      </div>

      <div className="progress-bar mb-6">
        <div className="progress-fill" style={{ width: `${progress}%` }} />
      </div>

      <div className="game-panel flex-1 p-6 sm:p-8">
        <h2 className="text-lg font-semibold leading-snug text-emerald-900 sm:text-xl">
          {question.prompt}
        </h2>

        {question.arabic && (
          <div className="arabic-display my-8">{question.arabic}</div>
        )}

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {question.options.map((option, i) => {
            let optionClass = "quiz-option";
            if (answered) {
              if (i === question.correctIndex) optionClass += " quiz-option-correct";
              else if (i === selectedIndex) optionClass += " quiz-option-wrong";
            } else if (selectedIndex === i) {
              optionClass += " quiz-option-selected";
            }

            const isArabicOption = /[\u0600-\u06FF]/.test(option);

            return (
              <button
                key={i}
                type="button"
                onClick={() => handleSelect(i)}
                disabled={answered}
                className={optionClass}
              >
                <span className={isArabicOption ? "font-arabic text-2xl" : ""}>
                  {option}
                </span>
              </button>
            );
          })}
        </div>

        {answered && (
          <div className="mt-8">
            {isCorrect ? (
              <div className="rounded-2xl border border-green-200/60 bg-green-50/80 px-4 py-3 text-center">
                <p className="font-semibold text-green-700">
                  ✓ Benar! +1 poin untuk Tim {activeTeam}
                </p>
              </div>
            ) : (
              <div className="rounded-2xl border border-red-200/60 bg-red-50/80 px-4 py-3 text-center">
                <p className="font-semibold text-red-600">✗ Jawaban salah</p>
                {question.explanation && (
                  <p className="mt-1.5 text-sm text-red-600/70">
                    {question.explanation}
                  </p>
                )}
              </div>
            )}

            <div className="mt-6 flex justify-center">
              <GameButton onClick={handleNext}>
                {index >= questions.length - 1
                  ? activeTeam === "A"
                    ? "Giliran Tim B →"
                    : "Lihat Hasil"
                  : "Lanjut →"}
              </GameButton>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
