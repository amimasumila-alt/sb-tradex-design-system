import { cn } from "@/utils/cn";

interface SbTradexLogoProps {
  className?: string;
}

export function SbTradexLogo({ className }: SbTradexLogoProps) {
  return (
    <div className={cn("flex flex-col items-center gap-1", className)}>
      <div className="flex items-baseline gap-0.5 font-display">
        <span className="text-2xl font-bold tracking-[0.08em] text-text-primary">
          SB
        </span>
        <span className="text-2xl font-bold tracking-[0.08em] text-text-primary ml-2">
          TRADE
        </span>
        {/* X with integrated upward vector */}
        <span className="relative text-2xl font-bold tracking-[0.08em] text-accent-gold">
          X
          <svg
            className="absolute -top-1.5 -right-1 w-3 h-3"
            viewBox="0 0 12 12"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M2 10L10 2M10 2L4 2M10 2L10 8"
              stroke="#C5A23E"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </div>
      <span className="text-[9px] uppercase tracking-wide-sacred text-text-muted font-medium">
        by IKTAJ GROUP
      </span>
    </div>
  );
}
