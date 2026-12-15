import type { ReactNode } from "react";

interface ContainerProps {
  children: ReactNode;
  className?: string;
}

export function Container({ children, className = "" }: ContainerProps) {
  return (
    <div
      className={`mx-auto w-full max-w-container px-16 md:px-24 ${className}`.trim()}
    >
      {children}
    </div>
  );
}
