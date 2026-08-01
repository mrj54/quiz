import Link from "next/link";
import PageShell from "@/components/PageShell";
import QuizGame from "@/components/QuizGame";

export default function BacaQuizPage() {
  return (
    <PageShell
      header={
        <Link href="/quiz" className="link-back">
          ← Pilih Mode
        </Link>
      }
    >
      <QuizGame mode="baca" />
    </PageShell>
  );
}
