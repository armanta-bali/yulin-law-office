// src/components/ui/Button.tsx
import { cn } from "./Container";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
}

export function Button({
  className,
  variant = "primary",
  size = "md",
  children,
  ...props
}: ButtonProps) {
  const variants = {
    primary:
      "bg-primary text-white hover:bg-primary-light focus-visible:ring-2 focus-visible:ring-primary-accent",
    secondary:
      "bg-neutral-100 text-primary hover:bg-neutral-200 focus-visible:ring-2 focus-visible:ring-neutral-300",
    outline:
      "border-2 border-primary text-primary hover:bg-primary hover:text-white focus-visible:ring-2 focus-visible:ring-primary",
    ghost:
      "text-primary hover:bg-neutral-100 focus-visible:ring-2 focus-visible:ring-neutral-300",
  };

  const sizes = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-4 py-2 text-base",
    lg: "px-6 py-3 text-lg",
  };

  return (
    <button
      className={cn(
        "inline-flex items-center justify-center font-medium rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed",
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
