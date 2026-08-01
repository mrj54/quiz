import Link from "next/link";
import Hearts from "@/components/Hearts";
import PixelDecorations from "@/components/PixelDecorations";
import Footer from "@/components/Footer";
import QuizGame from "@/components/QuizGame";

export default async function TulisQuizPage() {
  return (
    <div className="grid-background min-h-screen flex flex-col relative overflow-hidden">
      <div className="absolute top-4 right-4 z-10">
        <Hearts lives={4} />
      </div>

      <PixelDecorations />

      <header className="relative z-10 pt-6 px-4 text-center">
        <Link
          href="/quiz"
          className="text-sm font-bold underline hover:text-[#ff6b6b] transition-colors"
        >
          ← Pilih Mode
        </Link>
      </header>

      <main className="flex-1 relative z-10">
        <QuizGame mode="tulis" />
      </main>

      <Footer />
    </div>
  );
}
