import { type HTMLAttributes, forwardRef } from "react";
import { cn } from "@/utils/cn";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "gold" | "glass";
  hoverable?: boolean;
}

const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant = "default", hoverable = false, children, ...props }, ref) => {
    const baseStyles = [
      "relative rounded-[8px] p-6",
      "transition-all duration-500 luxury-ease",
    ].join(" ");

    const variants: Record<string, string> = {
      default: [
        "bg-surface/80 border border-border-line/60",
        "shadow-[inset_0_1px_0_0_rgba(255,255,255,0.03)]",
      ].join(" "),
      gold: [
        "bg-surface/80 border border-accent-gold/15",
        "shadow-[inset_0_1px_0_0_rgba(197,162,62,0.06),0_0_30px_-8px_rgba(197,162,62,0.12)]",
      ].join(" "),
      glass: [
        "glass",
        "shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)]",
      ].join(" "),
    };

    const hoverStyles = hoverable
      ? "hover:scale-[1.015] hover:border-accent-gold/25 hover:shadow-[0_0_35px_-4px_rgba(197,162,62,0.18)] cursor-pointer"
      : "";

    return (
      <div
        ref={ref}
        className={cn(baseStyles, variants[variant], hoverStyles, className)}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Card.displayName = "Card";

interface CardHeaderProps extends HTMLAttributes<HTMLDivElement> {}

const CardHeader = forwardRef<HTMLDivElement, CardHeaderProps>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("mb-4", className)} {...props} />
  )
);
CardHeader.displayName = "CardHeader";

interface CardTitleProps extends HTMLAttributes<HTMLHeadingElement> {}

const CardTitle = forwardRef<HTMLHeadingElement, CardTitleProps>(
  ({ className, ...props }, ref) => (
    <h3
      ref={ref}
      className={cn("font-display text-lg font-semibold text-text-primary tracking-tight", className)}
      {...props}
    />
  )
);
CardTitle.displayName = "CardTitle";

interface CardContentProps extends HTMLAttributes<HTMLDivElement> {}

const CardContent = forwardRef<HTMLDivElement, CardContentProps>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("", className)} {...props} />
  )
);
CardContent.displayName = "CardContent";

export { Card, CardHeader, CardTitle, CardContent, type CardProps };
