import type { ReactNode } from "react";

export type SectionTone = "white" | "grey" | "blue";

interface SectionProps {
  children: ReactNode;
  tone?: SectionTone;
  id?: string;
  className?: string;
}

const toneClasses: Record<SectionTone, string> = {
  white: "bg-white text-grey-700",
  grey: "bg-grey-50 text-grey-700",
  blue: "bg-blue-900 text-blue-100",
};

export function Section({
  children,
  tone = "white",
  id,
  className = "",
}: SectionProps) {
  return (
    <section
      id={id}
      className={`py-64 md:py-96 ${toneClasses[tone]} ${className}`.trim()}
    >
      {children}
    </section>
  );
}
