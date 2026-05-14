// Glassmorphic card wrapper with padding variants
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface HypeCardProps {
  children: ReactNode;
  className?: string;
  padding?: "none" | "sm" | "md" | "lg";
  glow?: "electric" | "purple" | "none";
  onClick?: () => void;
}

const paddings = {
  none: "",
  sm: "p-3",
  md: "p-4",
  lg: "p-6",
};

const glows = {
  none: "",
  electric: "glow-electric",
  purple: "glow-purple",
};

export function HypeCard({
  children,
  className,
  padding = "md",
  glow = "none",
  onClick,
}: HypeCardProps) {
  return (
    <div
      onClick={onClick}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") onClick();
            }
          : undefined
      }
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      className={cn(
        "glass rounded-xl transition-smooth",
        paddings[padding],
        glows[glow],
        onClick && "cursor-pointer hover:bg-white/10",
        className,
      )}
    >
      {children}
    </div>
  );
}
