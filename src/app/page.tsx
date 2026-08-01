import Hearts from "@/components/Hearts";
import GameButton from "@/components/GameButton";
import PixelTitle from "@/components/PixelTitle";
import PixelDecorations from "@/components/PixelDecorations";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="grid-background min-h-screen flex flex-col relative overflow-hidden">
      <div className="absolute top-4 right-4 z-10">
        <Hearts lives={4} />
      </div>

      <PixelDecorations />

      <main className="flex-1 flex flex-col items-center justify-center px-4 py-12 relative z-10">
        <PixelTitle />
        <p className="mt-4 text-center text-gray-600 max-w-md text-sm sm:text-base">
          Game quiz interaktif untuk belajar{" "}
          <strong>Baca Tulis Al-Quran (BTQ)</strong>
        </p>
        <div className="mt-10">
          <GameButton href="/quiz">Let&apos;s go</GameButton>
        </div>
      </main>

      <Footer />
    </div>
  );
}
