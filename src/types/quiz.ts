export type QuizMode = "baca" | "tulis";

export type QuestionType = "baca" | "tulis";

export interface Question {
  id: number;
  type: QuestionType;
  prompt: string;
  arabic?: string;
  options: string[];
  correctIndex: number;
  explanation?: string;
}

export interface QuizState {
  mode: QuizMode;
  currentIndex: number;
  score: number;
  lives: number;
  answered: boolean;
  selectedIndex: number | null;
  isCorrect: boolean | null;
  finished: boolean;
}
