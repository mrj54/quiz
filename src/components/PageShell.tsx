import BackgroundDecor from "@/components/BackgroundDecor";
import Footer from "@/components/Footer";

interface PageShellProps {
  children: React.ReactNode;
  header?: React.ReactNode;
}

export default function PageShell({ children, header }: PageShellProps) {
  return (
    <div className="page-background relative min-h-screen flex flex-col overflow-hidden">
      <BackgroundDecor />

      {header && (
        <header className="relative z-10 px-6 pt-6">{header}</header>
      )}

      <main className="relative z-10 flex flex-1 flex-col">{children}</main>

      <Footer />
    </div>
  );
}
