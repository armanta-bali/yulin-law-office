// src/components/ui/Container.tsx
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import React from "react"; // ← Penting: import React untuk ElementType

// Utility: gabungkan className tanpa konflik Tailwind
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  as?: React.ElementType; // ← Ganti keyof JSX.IntrinsicElements dengan React.ElementType
}

export function Container({
  as: Component = "div",
  className,
  ...props
}: ContainerProps) {
  return (
    <Component
      className={cn("mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8", className)}
      {...props}
    />
  );
}
