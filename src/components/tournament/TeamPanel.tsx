"use client";

import { useMemo, useState, useCallback } from "react";
import { getTeamQuestions } from "@/data/quizData";
import { AnswerRecord, QuizMode, TeamPlayResult } from "@/types/quiz";

interface TeamPanelProps {
  teamId: "A" | "B";
  mode: QuizMode;
  members: string[];
  started: boolean;
  onComplete: (result: TeamPlayResult) => void;
}

export default function TeamPanel({
  teamId,
  mode,
  members,
  started,
  onComplete,
}: TeamPanelProps) {
  const questions = useMemo(() => getTeamQuestions(mode), [mode]);

  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [records, setRecords] = useState<AnswerRecord[]>([]);
  const [done, setDone] = useState(false);

  const accent =
    teamId === "A"
      ? { ring: "ring-emerald-500/30", text: "text-emerald-700", chip: "bg-emerald-500/10 text-emerald-800 border-emerald-500/25" }
      : { ring: "ring-amber-500/30", text: "text-amber-700", chip: "bg-amber-500/10 text-amber-800 border-amber-500/25" };

  const question = questions[index];
  const currentMember = members[index % members.length];
  const isCorrect = selectedIndex === question?.correctIndex;
  const progress = ((index + (answered ? 1 : 0)) / questions.length) * 100;

  const handleSelect = useCallback(
    (i: number) => {
      if (answered || !started || done) return;
      const correct = i === question.correctIndex;
      setSelectedIndex(i);
      setAnswered(true);
      if (correct) setScore((s) => s + 1);
      setRecords((prev) => [
        ...prev,
        { questionNumber: index + 1, member: currentMember, correct },
      ]);
    },
    [answered, started, done, question, index, currentMember]
  );

  const handleNext = useCallback(() => {
    const isLast = index >= questions.length - 1;
    if (!isLast) {
      setIndex((i) => i + 1);
      setAnswered(false);
      setSelectedIndex(null);
      return;
    }
    setDone(true);
    onComplete({
      members,
      score: score + 0, // score already final
      records,
    });
  }, [index, questions.length, members, score, records, onComplete]);

  return (
    <section
      aria-label={`Papan Tim ${teamId}`}
      className={`flex min-h-0 flex-1 flex-col rounded-3xl bg-white/70 p-3 ring-2 sm:p-4 ${accent.ring}`}
    >
      {/* Header */}
      <div className="mb-2 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className={`app-title text-2xl ${accent.text}`}>Tim {teamId}</span>
        </div>
        <div className={`rounded-xl border px-3 py-1 text-center ${accent.chip}`}>
          <span className="block text-[10px] uppercase leading-none tracking-wider opacity-70">
            Skor
          </span>
          <span className="text-lg font-bold leading-tight">{score}</span>
        </div>
      </div>

      {done ? (
        <div className="flex flex-1 flex-col items-center justify-center gap-3 text-center">
          <div className="result-ring text-3xl">✓</div>
          <p className={`app-title text-xl ${accent.text}`}>Selesai!</p>
          <p className="text-sm text-emerald-900/55">
            Tim {teamId} menyelesaikan semua soal.
          </p>
          <p className="text-xs text-emerald-900/40">Menunggu tim lawan…</p>
        </div>
      ) : (
        <>
          <div className="mb-2 flex items-center justify-between text-xs">
            <span className="font-medium text-emerald-900/60">
              Soal {index + 1}/{questions.length}
            </span>
            <span className={`rounded-full border px-2 py-0.5 font-semibold ${accent.chip}`}>
              {currentMember}
            </span>
          </div>

          <div className="progress-bar mb-3">
            <div className="progress-fill" style={{ width: `${progress}%` }} />
          </div>

          <div className="flex min-h-0 flex-1 flex-col overflow-y-auto">
            <p className="text-sm font-semibold leading-snug text-emerald-900">
              {question.prompt}
            </p>

            {question.arabic && (
              <div className="arabic-display my-3 text-5xl">{question.arabic}</div>
            )}

            <div className="mt-2 grid grid-cols-1 gap-2">
              {question.options.map((option, i) => {
                let optionClass = "quiz-option py-2.5 text-sm";
                if (answered) {
                  if (i === question.correctIndex)
                    optionClass += " quiz-option-correct";
                  else if (i === selectedIndex)
                    optionClass += " quiz-option-wrong";
                } else if (selectedIndex === i) {
                  optionClass += " quiz-option-selected";
                }
                const isArabicOption = /[\u0600-\u06FF]/.test(option);

                return (
                  <button
                    key={i}
                    type="button"
                    onClick={() => handleSelect(i)}
                    disabled={answered || !started}
                    className={optionClass}
                  >
                    <span className={isArabicOption ? "font-arabic text-xl" : ""}>
                      {option}
                    </span>
                  </button>
                );
              })}
            </div>

            {answered && (
              <div className="mt-3">
                {isCorrect ? (
                  <div className="rounded-xl border border-green-200/60 bg-green-50/80 px-3 py-2 text-center text-sm font-semibold text-green-700">
                    ✓ Benar! +1 poin
                  </div>
                ) : (
                  <div className="rounded-xl border border-red-200/60 bg-red-50/80 px-3 py-2 text-center text-sm font-semibold text-red-600">
                    ✗ Jawaban salah
                  </div>
                )}
                <button
                  type="button"
                  onClick={handleNext}
                  className="btn btn-primary mt-3 w-full py-2.5 text-sm"
                >
                  {index >= questions.length - 1 ? "Selesai →" : "Lanjut →"}
                </button>
              </div>
            )}
          </div>
        </>
      )}
    </section>
  );
}
