import { type ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "@/utils/cn";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline" | "ghost" | "destructive";
  size?: "sm" | "md" | "lg";
}

const variantStyles: Record<string, string> = {
  primary: [
    "relative overflow-hidden",
    "bg-accent-gold text-bg-primary font-semibold",
    "border border-accent-gold/80",
    "shadow-[0_0_25px_-4px_rgba(197,162,62,0.3)]",
    "hover:shadow-[0_0_40px_-4px_rgba(197,162,62,0.45)]",
    "hover:brightness-110",
    "active:scale-[0.98]",
  ].join(" "),
  outline: [
    "bg-transparent text-accent-gold font-medium",
    "border border-accent-gold/30",
    "hover:border-accent-gold/60",
    "hover:bg-accent-gold/5",
    "hover:shadow-[0_0_30px_-4px_rgba(197,162,62,0.15)]",
    "active:scale-[0.98]",
  ].join(" "),
  ghost: [
    "bg-transparent text-text-secondary font-medium",
    "border border-transparent",
    "hover:text-text-primary",
    "hover:bg-surface/60",
    "active:scale-[0.98]",
  ].join(" "),
  destructive: [
    "bg-loss/10 text-loss font-semibold",
    "border border-loss/20",
    "hover:bg-loss/20",
    "hover:border-loss/40",
    "hover:shadow-[0_0_30px_-4px_rgba(255,10,62,0.2)]",
    "active:scale-[0.98]",
  ].join(" "),
};

const sizeStyles: Record<string, string> = {
  sm: "px-4 py-2 text-xs",
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-4 text-sm",
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center gap-2",
          "rounded-[6px] uppercase tracking-sacred",
          "transition-all duration-300 luxury-ease",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold/40 focus-visible:ring-offset-2 focus-visible:ring-offset-bg-primary",
          "disabled:pointer-events-none disabled:opacity-40",
          "cursor-pointer",
          variantStyles[variant],
          sizeStyles[size],
          className
        )}
        {...props}
      >
        {variant === "primary" && (
          <span className="absolute inset-0 gold-shimmer-bg pointer-events-none" />
        )}
        <span className="relative z-10 flex items-center gap-2">{children}</span>
      </button>
    );
  }
);

Button.displayName = "Button";

export { Button, type ButtonProps };
