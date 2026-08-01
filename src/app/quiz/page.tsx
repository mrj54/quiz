"use client";

import Link from "next/link";
import Hearts from "@/components/Hearts";
import PixelTitle from "@/components/PixelTitle";
import PixelDecorations from "@/components/PixelDecorations";
import Footer from "@/components/Footer";

export default function QuizPage() {
  return (
    <div className="grid-background min-h-screen flex flex-col relative overflow-hidden">
      <div className="absolute top-4 right-4 z-10">
        <Hearts lives={4} />
      </div>

      <PixelDecorations />

      <main className="flex-1 flex flex-col items-center justify-center px-4 py-12 relative z-10">
        <PixelTitle line1="PILIH" line2="MODE" />

        <p className="mt-4 text-center text-gray-600 mb-10">
          Pilih mode quiz yang ingin kamu mainkan
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl w-full">
          <Link href="/quiz/baca" className="mode-card group">
            <div className="mode-icon">📖</div>
            <h2 className="text-xl font-bold mb-2">Quiz Membaca</h2>
            <p className="text-sm text-gray-600">
              Kenali huruf hijaiyah dan baca kata-kata Al-Quran
            </p>
          </Link>

          <Link href="/quiz/tulis" className="mode-card group">
            <div className="mode-icon">✍️</div>
            <h2 className="text-xl font-bold mb-2">Quiz Menulis</h2>
            <p className="text-sm text-gray-600">
              Tulis huruf Arab yang benar dari bacaan Latin
            </p>
          </Link>
        </div>

        <Link
          href="/"
          className="mt-10 text-sm font-bold underline hover:text-[#ff6b6b] transition-colors"
        >
          ← Kembali ke Beranda
        </Link>
      </main>

      <Footer />
    </div>
  );
}
