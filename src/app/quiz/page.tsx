import Link from "next/link";
import PageShell from "@/components/PageShell";
import TournamentGame from "@/components/TournamentGame";

export default function QuizPage() {
  return (
    <PageShell
      header={
        <Link href="/" className="link-back">
          ← Beranda
        </Link>
      }
    >
      <TournamentGame />
    </PageShell>
  );
}
