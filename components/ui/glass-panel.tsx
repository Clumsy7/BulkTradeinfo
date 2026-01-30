import { cn } from "@/lib/utils";
import React from "react";

interface GlassPanelProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  intensity?: "low" | "medium" | "high";
}

export function GlassPanel({
  children,
  className,
  intensity = "medium",
  ...props
}: GlassPanelProps) {
  const intensityStyles = {
    low: "bg-white/5 border-white/5 backdrop-blur-[2px]",
    medium: "bg-black/40 border-white/10 backdrop-blur-md shadow-xl",
    high: "bg-black/60 border-white/20 backdrop-blur-xl shadow-2xl",
  };

  return (
    <div
      className={cn(
        "rounded-2xl border transition-all duration-300",
        intensityStyles[intensity],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
