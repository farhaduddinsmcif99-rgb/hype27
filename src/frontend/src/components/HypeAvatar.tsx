// Circular avatar component with fallback initials and optional electric blue ring
import { cn } from "@/lib/utils";

interface HypeAvatarProps {
  src?: string;
  alt?: string;
  name?: string;
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  ring?: boolean;
  className?: string;
}

const sizes = {
  xs: "w-6 h-6 text-xs",
  sm: "w-8 h-8 text-xs",
  md: "w-10 h-10 text-sm",
  lg: "w-14 h-14 text-base",
  xl: "w-20 h-20 text-xl",
};

function getInitials(name: string) {
  return name
    .split(" ")
    .slice(0, 2)
    .map((n) => n[0]?.toUpperCase() ?? "")
    .join("");
}

export function HypeAvatar({
  src,
  alt,
  name,
  size = "md",
  ring = false,
  className,
}: HypeAvatarProps) {
  const sizeClass = sizes[size];
  const ringClass = ring
    ? "ring-2 ring-primary ring-offset-2 ring-offset-background"
    : "";

  if (src) {
    return (
      <img
        src={src}
        alt={alt ?? name ?? "avatar"}
        className={cn(
          "rounded-full object-cover flex-shrink-0",
          sizeClass,
          ringClass,
          className,
        )}
      />
    );
  }

  // Fallback: initials with gradient background
  const initials = name ? getInitials(name) : "?";
  return (
    <div
      className={cn(
        "rounded-full flex items-center justify-center flex-shrink-0 font-semibold",
        "bg-gradient-to-br from-primary/80 to-secondary/80 text-primary-foreground",
        sizeClass,
        ringClass,
        className,
      )}
      aria-label={alt ?? name ?? "avatar"}
    >
      {initials}
    </div>
  );
}
