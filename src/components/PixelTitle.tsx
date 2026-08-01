interface PixelTitleProps {
  line1?: string;
  line2?: string;
}

export default function PixelTitle({
  line1 = "BTQ QUIZ",
  line2 = "GAME",
}: PixelTitleProps) {
  return (
    <div className="text-center select-none">
      <h1 className="pixel-title text-4xl sm:text-5xl md:text-6xl leading-tight">
        {line1}
      </h1>
      <h1 className="pixel-title text-4xl sm:text-5xl md:text-6xl leading-tight mt-1">
        {line2}
      </h1>
    </div>
  );
}
