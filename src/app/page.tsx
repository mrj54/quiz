import GameButton from "@/components/GameButton";
import PixelTitle from "@/components/PixelTitle";
import PageShell from "@/components/PageShell";

export default function Home() {
  return (
    <PageShell>
      <div className="flex flex-1 flex-col items-center justify-center px-6 py-16 sm:py-24">
        <div className="animate-fade-up">
          <PixelTitle subtitle="Belajar dengan cara menyenangkan" />
        </div>

        <p className="animate-fade-up-delay-1 mt-6 max-w-lg text-center text-base leading-relaxed text-emerald-900/60 sm:text-lg">
          Platform quiz elegan untuk menguasai{" "}
          <strong className="font-semibold text-emerald-800">
            Baca Tulis Al-Quran (BTQ)
          </strong>{" "}
          — dari huruf hijaiyah hingga kata-kata suci.
        </p>

        <div className="animate-fade-up-delay-2 mt-10">
          <GameButton href="/quiz" size="lg">
            Mulai Quiz
          </GameButton>
        </div>
      </div>
    </PageShell>
  );
}
