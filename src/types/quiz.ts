export type QuizMode = "hijaiyah" | "tajwid" | "tahsin";

export interface Question {
  id: number;
  prompt: string;
  arabic?: string;
  options: string[];
  correctIndex: number;
  explanation?: string;
}

export interface Team {
  id: "A" | "B";
  name: string;
  members: string[];
  score: number;
}

export interface AnswerRecord {
  questionNumber: number; // 1-indexed position in the team's sequence
  member: string; // member who answered (rotation order)
  correct: boolean;
}

export interface TeamPlayResult {
  members: string[];
  score: number;
  records: AnswerRecord[];
}

export interface LeaderboardEntry {
  member: string;
  team: "A" | "B";
  correct: number;
  total: number;
}

export interface ModeInfo {
  id: QuizMode;
  label: string;
  icon: string;
  description: string;
}

export const MODES: ModeInfo[] = [
  {
    id: "hijaiyah",
    label: "Huruf Hijaiyah",
    icon: "ا",
    description: "Kenali dan bedakan huruf-huruf hijaiyah.",
  },
  {
    id: "tajwid",
    label: "Tajwid",
    icon: "ۣ",
    description: "Hukum bacaan: nun mati, mad, idgham, dan lainnya.",
  },
  {
    id: "tahsin",
    label: "Tahsin",
    icon: "ﷺ",
    description: "Makhraj dan penyempurnaan bacaan Al-Quran.",
  },
];

export const QUESTIONS_PER_TEAM = 20;
