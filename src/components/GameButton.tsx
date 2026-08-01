import Link from "next/link";

interface GameButtonProps {
  href?: string;
  onClick?: () => void;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  type?: "button" | "submit";
  disabled?: boolean;
}

export default function GameButton({
  href,
  onClick,
  children,
  variant = "primary",
  type = "button",
  disabled = false,
}: GameButtonProps) {
  const baseClass =
    "inline-block px-10 py-3 text-lg font-bold text-black rounded-full border-4 border-black transition-transform hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100";
  const variantClass =
    variant === "primary"
      ? "bg-[#ff6b6b] shadow-[4px_4px_0_#000,inset_2px_2px_0_rgba(255,255,255,0.4)]"
      : "bg-[#ffd93d] shadow-[4px_4px_0_#000,inset_2px_2px_0_rgba(255,255,255,0.4)]";

  const className = `${baseClass} ${variantClass}`;

  if (href) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={className}
    >
      {children}
    </button>
  );
}
