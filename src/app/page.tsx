import GameButton from "@/components/GameButton";
import PixelTitle from "@/components/PixelTitle";
import PageShell from "@/components/PageShell";

export default function Home() {
  return (
    <PageShell>
      <div className="flex flex-1 flex-col items-center justify-center px-6 py-16 sm:py-24">
        <div className="animate-fade-up">
          <PixelTitle subtitle="Tanding antar kelompok" />
        </div>

        <p className="animate-fade-up-delay-1 mt-6 max-w-lg text-center text-base leading-relaxed text-emerald-900/60 sm:text-lg">
          Kuis{" "}
          <strong className="font-semibold text-emerald-800">
            Baca Tulis Al-Quran (BTQ)
          </strong>{" "}
          format pertandingan dua tim — Huruf Hijaiyah, Tajwid, dan Tahsin,
          20 soal per tim.
        </p>

        <div className="animate-fade-up-delay-2 mt-8 flex flex-wrap justify-center gap-3">
          <span className="feature-pill">Kelas A · B · C · D</span>
          <span className="feature-pill">Layar terbagi dua</span>
          <span className="feature-pill">Leaderboard kelas</span>
        </div>

        <div className="animate-fade-up-delay-3 mt-10">
          <GameButton href="/quiz" size="lg">
            Mulai Quiz
          </GameButton>
        </div>
      </div>
    </PageShell>
  );
}
