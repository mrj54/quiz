interface HeartsProps {
  lives: number;
  maxLives?: number;
}

export default function Hearts({ lives, maxLives = 4 }: HeartsProps) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: maxLives }).map((_, i) => (
        <svg
          key={i}
          width="24"
          height="24"
          viewBox="0 0 16 16"
          className="pixel-art"
        >
          <rect
            x="6"
            y="2"
            width="4"
            height="2"
            fill={i < lives ? "#e74c3c" : "#ccc"}
          />
          <rect
            x="4"
            y="4"
            width="2"
            height="2"
            fill={i < lives ? "#e74c3c" : "#ccc"}
          />
          <rect
            x="10"
            y="4"
            width="2"
            height="2"
            fill={i < lives ? "#e74c3c" : "#ccc"}
          />
          <rect
            x="2"
            y="6"
            width="2"
            height="2"
            fill={i < lives ? "#e74c3c" : "#ccc"}
          />
          <rect
            x="12"
            y="6"
            width="2"
            height="2"
            fill={i < lives ? "#e74c3c" : "#ccc"}
          />
          <rect
            x="2"
            y="8"
            width="12"
            height="2"
            fill={i < lives ? "#e74c3c" : "#ccc"}
          />
          <rect
            x="4"
            y="10"
            width="8"
            height="2"
            fill={i < lives ? "#e74c3c" : "#ccc"}
          />
          <rect
            x="6"
            y="12"
            width="4"
            height="2"
            fill={i < lives ? "#e74c3c" : "#ccc"}
          />
        </svg>
      ))}
    </div>
  );
}
