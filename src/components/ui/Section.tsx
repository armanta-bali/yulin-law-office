// src/components/ui/Section.tsx
import { cn } from "./Container";

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  variant?: "default" | "muted" | "primary";
}

export function Section({
  className,
  variant = "default",
  ...props
}: SectionProps) {
  const variants = {
    default: "bg-white",
    muted: "bg-neutral-50",
    primary: "bg-primary text-white",
  };

  return (
    <section
      className={cn("py-12 sm:py-16 lg:py-20", variants[variant], className)}
      {...props}
    />
  );
}
