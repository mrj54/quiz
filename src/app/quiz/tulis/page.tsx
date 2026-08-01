import Link from "next/link";
import PageShell from "@/components/PageShell";
import QuizGame from "@/components/QuizGame";

export default function TulisQuizPage() {
  return (
    <PageShell
      header={
        <Link href="/quiz" className="link-back">
          ← Pilih Mode
        </Link>
      }
    >
      <QuizGame mode="tulis" />
    </PageShell>
  );
}
