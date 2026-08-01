import Link from "next/link";
import PixelTitle from "@/components/PixelTitle";
import PageShell from "@/components/PageShell";

export default function QuizPage() {
  return (
    <PageShell
      header={
        <Link href="/" className="link-back">
          ← Beranda
        </Link>
      }
    >
      <div className="flex flex-1 flex-col items-center justify-center px-6 py-12">
        <PixelTitle
          line1="Pilih"
          line2="Mode"
          subtitle="Sesuaikan dengan tujuan belajar"
          size="md"
        />

        <p className="mt-4 mb-12 max-w-md text-center text-emerald-900/55">
          Pilih mode quiz yang ingin kamu mainkan hari ini
        </p>

        <div className="grid w-full max-w-3xl grid-cols-1 gap-6 sm:grid-cols-2">
          <Link href="/quiz/baca" className="mode-card group">
            <div className="mode-icon-wrap mode-icon-baca">📖</div>
            <span className="badge mb-3">Membaca</span>
            <h2 className="relative text-xl font-semibold text-emerald-900">
              Quiz Membaca
            </h2>
            <p className="relative mt-2 text-sm leading-relaxed text-emerald-900/55">
              Kenali huruf hijaiyah dan latih bacaan kata-kata Al-Quran dengan
              benar.
            </p>
            <span className="relative mt-5 inline-flex items-center text-sm font-semibold text-emerald-600 transition-transform group-hover:translate-x-1">
              Mulai →
            </span>
          </Link>

          <Link href="/quiz/tulis" className="mode-card group">
            <div className="mode-icon-wrap mode-icon-tulis">✍️</div>
            <span className="badge mb-3">Menulis</span>
            <h2 className="relative text-xl font-semibold text-emerald-900">
              Quiz Menulis
            </h2>
            <p className="relative mt-2 text-sm leading-relaxed text-emerald-900/55">
              Tulis huruf Arab yang benar dari bacaan Latin — latihan
              penulisan BTQ.
            </p>
            <span className="relative mt-5 inline-flex items-center text-sm font-semibold text-emerald-600 transition-transform group-hover:translate-x-1">
              Mulai →
            </span>
          </Link>
        </div>
      </div>
    </PageShell>
  );
}
