import PixelTitle from "@/components/PixelTitle";
import { MODES, QuizMode } from "@/types/quiz";

interface ModeSelectProps {
  onSelect: (mode: QuizMode) => void;
}

export default function ModeSelect({ onSelect }: ModeSelectProps) {
  return (
    <div className="animate-fade-up flex flex-1 flex-col items-center justify-center px-6 py-12">
      <PixelTitle line1="Pilih" line2="Mode" subtitle="Langkah 3 dari 3" size="md" />

      <p className="mt-4 mb-10 max-w-md text-center text-emerald-900/55">
        Satu mode dipakai untuk seluruh pertandingan (20 soal per tim)
      </p>

      <div className="grid w-full max-w-4xl grid-cols-1 gap-6 sm:grid-cols-3">
        {MODES.map((mode) => (
          <button
            key={mode.id}
            type="button"
            onClick={() => onSelect(mode.id)}
            className="mode-card group text-left"
          >
            <div className="mode-icon-wrap mode-icon-baca font-arabic">
              {mode.icon}
            </div>
            <span className="badge mb-3">Mode</span>
            <h2 className="relative text-lg font-semibold text-emerald-900">
              {mode.label}
            </h2>
            <p className="relative mt-2 text-sm leading-relaxed text-emerald-900/55">
              {mode.description}
            </p>
            <span className="relative mt-5 inline-flex items-center text-sm font-semibold text-emerald-600 transition-transform group-hover:translate-x-1">
              Pilih →
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
