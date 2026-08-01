interface PixelTitleProps {
  line1?: string;
  line2?: string;
  subtitle?: string;
  size?: "lg" | "md" | "sm";
}

export default function PixelTitle({
  line1 = "BTQ Quiz",
  line2 = "Game",
  subtitle,
  size = "lg",
}: PixelTitleProps) {
  const sizeClass = {
    lg: "text-5xl sm:text-6xl md:text-7xl",
    md: "text-3xl sm:text-4xl md:text-5xl",
    sm: "text-2xl sm:text-3xl",
  }[size];

  return (
    <div className="text-center select-none">
      {subtitle && (
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-emerald-600/80">
          {subtitle}
        </p>
      )}
      <h1 className={`app-title ${sizeClass}`}>
        <span className="block">{line1}</span>
        <span className="block title-accent">{line2}</span>
      </h1>
    </div>
  );
}
