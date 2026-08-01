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
    return (
      <div className="flex flex-col items-center justify-center flex-1 px-4 py-8">
        <PixelTitle line1={won ? "HEBAT!" : "GAME"} line2={won ? "SELESAI" : "OVER"} />
        <div className="mt-8 game-panel p-8 text-center max-w-md w-full">
          <p className="text-xl font-bold mb-2">
            {won ? "Kamu hebat!" : "Jangan menyerah!"}
          </p>
          <p className="text-lg mb-1">
            Skor: <span className="font-bold text-[#ff6b6b]">{score}</span> /{" "}
            {questions.length}
          </p>
          <p className="text-sm text-gray-600 mb-6">
            Mode: Quiz {modeLabel} Al-Quran
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <GameButton onClick={() => router.push(`/quiz?mode=${mode}`)}>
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
    <div className="flex flex-col flex-1 px-4 py-6 max-w-2xl mx-auto w-full">
      <div className="flex items-center justify-between mb-6">
        <div className="text-sm font-bold">
          Soal {currentIndex + 1}/{questions.length}
        </div>
        <Hearts lives={lives} />
      </div>

      <div className="game-panel p-6 sm:p-8 flex-1">
        <p className="text-sm font-bold text-[#ff6b6b] mb-2 uppercase tracking-wide">
          Quiz {modeLabel}
        </p>
        <h2 className="text-xl font-bold mb-6">{question.prompt}</h2>

        {question.arabic && (
          <div className="arabic-display mb-8">{question.arabic}</div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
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
          <div className="mt-6">
            {isCorrect ? (
              <p className="text-green-600 font-bold text-center">
                ✓ Benar! Bagus sekali!
              </p>
            ) : (
              <div className="text-center">
                <p className="text-red-600 font-bold">✗ Salah!</p>
                {shouldShowExplanation && question.explanation && (
                  <p className="text-sm text-gray-600 mt-2">
                    {question.explanation}
                  </p>
                )}
              </div>
            )}

            <div className="flex justify-center mt-6">
              <GameButton onClick={handleNext}>
                {currentIndex >= questions.length - 1 ? "Selesai" : "Lanjut →"}
              </GameButton>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
