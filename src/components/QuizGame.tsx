"use client";

import { useCallback, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Hearts from "@/components/Hearts";
import GameButton from "@/components/GameButton";
import PixelTitle from "@/components/PixelTitle";
import { getQuestions } from "@/data/quizData";
import { QuizMode } from "@/types/quiz";

interface QuizGameProps {
  mode: QuizMode;
}

export default function QuizGame({ mode }: QuizGameProps) {
  const router = useRouter();
  const questions = useMemo(() => getQuestions(mode), [mode]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(4);
  const [answered, setAnswered] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [finished, setFinished] = useState(false);

  const question = questions[currentIndex];
  const isCorrect = selectedIndex === question?.correctIndex;
  const modeLabel = mode === "baca" ? "Membaca" : "Menulis";
  const progress = ((currentIndex + (answered ? 1 : 0)) / questions.length) * 100;

  const handleSelect = useCallback(
    (index: number) => {
      if (answered || finished) return;

      setSelectedIndex(index);
      setAnswered(true);

      if (index === question.correctIndex) {
        setScore((s) => s + 1);
      } else {
        setLives((l) => l - 1);
      }
    },
    [answered, finished, question]
  );

  const handleNext = useCallback(() => {
    const willFinish =
      currentIndex >= questions.length - 1 || (!isCorrect && lives <= 0);

    if (willFinish) {
      setFinished(true);
      return;
    }

    setCurrentIndex((i) => i + 1);
    setAnswered(false);
    setSelectedIndex(null);
  }, [currentIndex, isCorrect, lives, questions.length]);

  if (finished) {
    const won = lives > 0;
    const percentage = Math.round((score / questions.length) * 100);

    return (
      <div className="flex flex-1 flex-col items-center justify-center px-6 py-12">
        <div className="glass-card w-full max-w-md p-8 text-center">
          <div className="result-ring">{won ? "🎉" : "💪"}</div>

          <PixelTitle
            line1={won ? "Hebat!" : "Terus"}
            line2={won ? "Selesai" : "Belajar"}
            size="sm"
          />

          <p className="mt-4 text-emerald-900/60">
            {won
              ? "Kamu telah menyelesaikan quiz dengan baik!"
              : "Jangan menyerah, coba lagi!"}
          </p>

          <div className="mt-6 flex items-center justify-center gap-6">
            <div>
              <p className="text-3xl font-bold text-emerald-700">{score}</p>
              <p className="text-xs text-emerald-900/45">Benar</p>
            </div>
            <div className="h-10 w-px bg-emerald-900/10" />
            <div>
              <p className="text-3xl font-bold text-amber-600">{percentage}%</p>
              <p className="text-xs text-emerald-900/45">Akurasi</p>
            </div>
            <div className="h-10 w-px bg-emerald-900/10" />
            <div>
              <p className="text-3xl font-bold text-emerald-700">
                {questions.length}
              </p>
              <p className="text-xs text-emerald-900/45">Total</p>
            </div>
          </div>

          <p className="mt-4 text-sm text-emerald-900/45">
            Mode Quiz {modeLabel} Al-Quran
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <GameButton onClick={() => router.push(`/quiz/${mode}`)}>
              Main Lagi
            </GameButton>
            <GameButton href="/" variant="secondary">
              Beranda
            </GameButton>
          </div>
        </div>
      </div>
    );
  }

  if (!question) return null;

  const shouldShowExplanation = answered && !isCorrect;

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col px-6 py-6">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-emerald-600/70">
            Quiz {modeLabel}
          </p>
          <p className="mt-0.5 text-sm font-medium text-emerald-900/70">
            Soal {currentIndex + 1} dari {questions.length}
          </p>
        </div>
        <Hearts lives={lives} />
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
          {question.options.map((option, index) => {
            let optionClass = "quiz-option";
            if (answered) {
              if (index === question.correctIndex) {
                optionClass += " quiz-option-correct";
              } else if (index === selectedIndex) {
                optionClass += " quiz-option-wrong";
              }
            } else if (selectedIndex === index) {
              optionClass += " quiz-option-selected";
            }

            const isArabicOption =
              mode === "tulis" && /[\u0600-\u06FF]/.test(option);

            return (
              <button
                key={index}
                type="button"
                onClick={() => handleSelect(index)}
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
                  ✓ Benar! Bagus sekali!
                </p>
              </div>
            ) : (
              <div className="rounded-2xl border border-red-200/60 bg-red-50/80 px-4 py-3 text-center">
                <p className="font-semibold text-red-600">✗ Jawaban salah</p>
                {shouldShowExplanation && question.explanation && (
                  <p className="mt-1.5 text-sm text-red-600/70">
                    {question.explanation}
                  </p>
                )}
              </div>
            )}

            <div className="mt-6 flex justify-center">
              <GameButton onClick={handleNext}>
                {currentIndex >= questions.length - 1 ? "Lihat Hasil" : "Lanjut →"}
              </GameButton>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
