import { cn } from "@/utils/cn";

interface IktajMonogramProps {
  size?: number;
  className?: string;
}

export function IktajMonogram({ size = 48, className }: IktajMonogramProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("", className)}
      aria-label="IKTAJ GROUP Monogram"
    >
      {/* G — protective shield wrapping */}
      <path
        d="M75 20C80 20 85 25 85 30L85 70C85 75 80 80 75 80L50 80C30 80 15 65 15 50C15 35 30 20 50 20L75 20Z"
        stroke="#C5A23E"
        strokeWidth="2.5"
        fill="none"
        strokeLinejoin="miter"
      />
      {/* G crossbar */}
      <line x1="55" y1="50" x2="85" y2="50" stroke="#C5A23E" strokeWidth="2.5" />
      {/* I — central structural pillar */}
      <line x1="50" y1="28" x2="50" y2="72" stroke="#C5A23E" strokeWidth="3.5" />
      {/* I serifs */}
      <line x1="42" y1="28" x2="58" y2="28" stroke="#C5A23E" strokeWidth="2.5" />
      <line x1="42" y1="72" x2="58" y2="72" stroke="#C5A23E" strokeWidth="2.5" />
    </svg>
  );
}
