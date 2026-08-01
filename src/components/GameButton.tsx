import Link from "next/link";

interface GameButtonProps {
  href?: string;
  onClick?: () => void;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  size?: "md" | "lg";
  type?: "button" | "submit";
  disabled?: boolean;
}

export default function GameButton({
  href,
  onClick,
  children,
  variant = "primary",
  size = "md",
  type = "button",
  disabled = false,
}: GameButtonProps) {
  const sizeClass = size === "lg" ? "px-10 py-4 text-base" : "px-8 py-3 text-sm";

  const variantClass = {
    primary: "btn-primary",
    secondary: "btn-secondary",
    ghost: "btn-ghost",
  }[variant];

  const className = `btn ${sizeClass} ${variantClass}`;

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
