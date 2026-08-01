import PixelTitle from "@/components/PixelTitle";

interface KelasSelectProps {
  onSelect: (kelas: string) => void;
}

const KELAS_OPTIONS = ["A", "B", "C", "D"];

export default function KelasSelect({ onSelect }: KelasSelectProps) {
  return (
    <div className="animate-fade-up flex flex-1 flex-col items-center justify-center px-6 py-12">
      <PixelTitle line1="Pilih" line2="Kelas" subtitle="Langkah 1 dari 3" size="md" />

      <p className="mt-4 mb-10 max-w-md text-center text-emerald-900/55">
        Pilih kelas yang akan mengikuti pertandingan hari ini
      </p>

      <div className="grid w-full max-w-2xl grid-cols-2 gap-5 sm:grid-cols-4">
        {KELAS_OPTIONS.map((kelas) => (
          <button
            key={kelas}
            type="button"
            onClick={() => onSelect(kelas)}
            className="mode-card group flex flex-col items-center justify-center gap-3 py-10"
            aria-label={`Kelas ${kelas}`}
          >
            <span className="app-title title-accent relative text-5xl">{kelas}</span>
            <span className="relative text-sm font-semibold text-emerald-900/70">
              Kelas {kelas}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
