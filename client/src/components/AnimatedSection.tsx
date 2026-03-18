import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { ReactNode } from "react";

interface AnimatedSectionProps {
  children: ReactNode;
  className?: string;
  style?: React.CSSProperties;
  delay?: number;
}

export function AnimatedSection({ children, className = "", style, delay = 0 }: AnimatedSectionProps) {
  const ref = useScrollAnimation();
  return (
    <div
      ref={ref}
      className={`animate-fade-up flex flex-col ${className}`}
      style={{ ...style, transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}
